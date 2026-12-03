/**
 * Role Tracker 的读取层。
 *
 * 与主 reader 分开的原因：
 * - 人物与观察是两级结构（角色 → 若干观察），不是扁平的 content/<kind>/
 * - 它们的公开条件比普通内容更严：**没有来源链接的观察一律不公开**
 *
 * 只读 content/roles/ 与 content/role-observations/，不碰私人 Obsidian 库。
 */
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { DomainSlug } from "../../config/content-domains.ts";
import {
  roleObservationSchema,
  roleSchema,
  type Role,
  type RoleObservation,
} from "./role-schemas.ts";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const ROLES_DIR = path.join(CONTENT_ROOT, "roles");
const OBS_DIR = path.join(CONTENT_ROOT, "role-observations");
const SUPPORTED = new Set([".md", ".mdx"]);

async function exists(target: string): Promise<boolean> {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

async function listMarkdown(dir: string): Promise<string[]> {
  if (!(await exists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && SUPPORTED.has(path.extname(entry.name)))
    .map((entry) => path.join(dir, entry.name));
}

async function readFile(filePath: string) {
  const raw = await fs.readFile(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    data,
    body: content,
    filePath,
    extension: path.extname(filePath) as ".md" | ".mdx",
  };
}

function isPublic(status: string | undefined): boolean {
  return status === "published";
}

/** 全部已公开人物，按首次记录日期倒序；没有日期的排在后面。 */
export async function getRoles(): Promise<Role[]> {
  const files = await listMarkdown(ROLES_DIR);
  const roles: Role[] = [];

  for (const filePath of files) {
    const { data, body, extension } = await readFile(filePath);
    const slug = path.basename(filePath, extension);
    const parsed = roleSchema.safeParse({
      ...data,
      kind: "role",
      slug,
      filePath,
      extension,
      body,
    });
    if (!parsed.success) {
      // 校验失败只警告不中断构建 —— 与主 reader 的策略一致
      console.warn(`[role-reader] invalid role ${slug}:`, parsed.error.issues[0]?.message);
      continue;
    }
    if (!isPublic(parsed.data.status)) continue;
    // 合规：没有任何公开来源的人物不公开
    if (parsed.data.links.length === 0) {
      console.warn(`[role-reader] role ${slug} has no public link, skipped`);
      continue;
    }
    roles.push(parsed.data);
  }

  return roles.sort((a, b) => (b.since ?? "").localeCompare(a.since ?? ""));
}

export async function getRoleBySlug(slug: string): Promise<Role | null> {
  const roles = await getRoles();
  return roles.find((role) => role.slug === slug) ?? null;
}

/**
 * 全部已公开观察。
 *
 * 双保险：status 必须 published，且 sourceUrl 必须存在 ——
 * 规格第 5.2 节要求「只保存必要摘要、短引文和原始链接」，
 * 没有链接的观察无法溯源，不能公开。
 */
export async function getRoleObservations(): Promise<RoleObservation[]> {
  if (!(await exists(OBS_DIR))) return [];
  const dirs = await fs.readdir(OBS_DIR, { withFileTypes: true });
  const observations: RoleObservation[] = [];

  for (const dir of dirs) {
    if (!dir.isDirectory()) continue;
    const files = await listMarkdown(path.join(OBS_DIR, dir.name));

    for (const filePath of files) {
      const { data, body, extension } = await readFile(filePath);
      const slug = path.basename(filePath, extension);
      const parsed = roleObservationSchema.safeParse({
        ...data,
        kind: "role-observation",
        slug,
        filePath,
        extension,
        body,
      });
      if (!parsed.success) {
        console.warn(
          `[role-reader] invalid observation ${dir.name}/${slug}:`,
          parsed.error.issues[0]?.message,
        );
        continue;
      }
      if (!isPublic(parsed.data.status)) continue;
      if (!parsed.data.sourceUrl) {
        console.warn(`[role-reader] observation ${slug} has no sourceUrl, skipped`);
        continue;
      }
      observations.push(parsed.data);
    }
  }

  return observations.sort((a, b) => b.observedAt.localeCompare(a.observedAt));
}

export async function getObservationsForRole(
  roleId: string,
): Promise<RoleObservation[]> {
  const all = await getRoleObservations();
  return all.filter((observation) => observation.roleId === roleId);
}

/** 人物索引：带领域过滤的最小投影。 */
export type RoleListItem = {
  slug: string;
  displayName: string;
  headline: string;
  domains: DomainSlug[];
  linkCount: number;
  platforms: string[];
  observationCount: number;
  latestObservation: string | null;
};

export async function getRoleList(): Promise<RoleListItem[]> {
  const [roles, observations] = await Promise.all([
    getRoles(),
    getRoleObservations(),
  ]);

  return roles.map((role) => {
    const mine = observations.filter((item) => item.roleId === role.slug);
    return {
      slug: role.slug,
      displayName: role.displayName,
      headline: role.headline,
      domains: role.domains,
      linkCount: role.links.length,
      platforms: [...new Set(role.links.map((link) => link.platform))],
      observationCount: mine.length,
      latestObservation: mine[0]?.observedAt ?? null,
    };
  });
}
