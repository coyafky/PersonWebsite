import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  type BlogPost,
  type BookIndexPost,
  type BookNotePost,
  type CareerPost,
  type ContentKind,
  type CourseIndexPost,
  type CourseNotePost,
  type DiaryPost,
  type GalleryPost,
  type LearningPost,
  type ProjectPost,
  type SiteContent,
  type SkillPost,
  type WeeklyPost,
  contentStatusSchema,
  schemaByKind,
} from "./schemas.ts";

export const CONTENT_ROOT = path.join(process.cwd(), "content");
export const SUPPORTED_EXTENSIONS = new Set([".md", ".mdx"]);

export const statusProbeSchema = z.object({
  status: contentStatusSchema.default("draft"),
});

/**
 * kind → Post 的映射，供 `getContentBySlug` 使用。
 *
 * 内容模块合并到 `/notes` 之后**这张表不用改**：合并动的是「URL 与函数形态」，
 * 底层的 `ContentKind` 没动（learning / book-index / book-note / course-index /
 * course-note 都还在 schemaByKind 里），所以这里仍然是一对一的。
 * 内容模块那一侧的新类型映射见下面的 NoteIndexPost / NotePost。
 */
type CollectionMap = {
  blog: BlogPost;
  diary: DiaryPost;
  weekly: WeeklyPost;
  projects: ProjectPost;
  career: CareerPost;
  learning: LearningPost;
  "book-index": BookIndexPost;
  "book-note": BookNotePost;
  "course-index": CourseIndexPost;
  "course-note": CourseNotePost;
  gallery: GalleryPost;
  skills: SkillPost;
};

export async function fileExists(filePath: string) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export function byNewestDate<T extends { date: string }>(items: T[]) {
  return items.toSorted((a, b) => b.date.localeCompare(a.date));
}

/**
 * 课程笔记排序：**有 `readingOrder` 的按它升序排在最前，其余退回按日期倒序**。
 *
 * 为什么需要它：课程笔记的 `date` 往往是整批导入的同一天，用它排等于随机。
 * 而课程是有讲授顺序的 —— 第 1 讲必须排在第 2 讲前面。
 *
 * 混排规则（存量课程不受影响）：
 * - 两组都按各自规则排好后拼起来，有 readingOrder 的在前；
 * - 存量笔记（如 gpt-image-2）全都没有该字段 → 整体走原来的日期倒序，行为不变。
 */
export function byCourseReadingOrder<T extends { date: string; readingOrder?: number }>(
  items: T[],
) {
  const ordered = items
    .filter((item) => typeof item.readingOrder === "number")
    .toSorted((a, b) => (a.readingOrder as number) - (b.readingOrder as number));
  const rest = byNewestDate(
    items.filter((item) => typeof item.readingOrder !== "number"),
  );
  return [...ordered, ...rest];
}

/** 解码 URL 段。slug 与 tag 共用 —— 两者都会以未解码形态从动态段传进来。 */
export function decodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    // 字面 % 且非法转义（如 "100%完成"）→ 原样返回，不当成错误
    return slug;
  }
}

export function toSlug(fileName: string) {
  return fileName.replace(/\.(md|mdx)$/i, "");
}

export function formatValidationError(kind: ContentKind, slug: string, error: z.ZodError) {
  const details = error.issues
    .map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`)
    .join("; ");

  return `Invalid ${kind} content "${slug}": ${details}`;
}

async function readCollection(
  kind: ContentKind,
  subDirectory?: string,
): Promise<SiteContent[]> {
  const directory = subDirectory
    ? path.join(CONTENT_ROOT, kind, subDirectory)
    : path.join(CONTENT_ROOT, kind);

  if (!(await fileExists(directory))) {
    return [];
  }

  const entries = await fs.readdir(directory, { withFileTypes: true });
  const items = await Promise.all(
    entries
      .filter((entry) => entry.isFile())
      .filter((entry) => SUPPORTED_EXTENSIONS.has(path.extname(entry.name)))
      .map(async (entry) => {
        const filePath = path.join(directory, entry.name);
        const raw = await fs.readFile(filePath, "utf8");
        const parsed = matter(raw);
        const slug = toSlug(entry.name);
        const extension = path.extname(entry.name) as ".md" | ".mdx";
        const statusProbe = statusProbeSchema.safeParse(parsed.data);
        const status = statusProbe.success ? statusProbe.data.status : "draft";

        const result = schemaByKind[kind].safeParse({
          ...parsed.data,
          kind,
          slug,
          filePath,
          extension,
          body: parsed.content.trim(),
        });

        if (!result.success) {
          if (status === "published") {
            throw new Error(formatValidationError(kind, slug, result.error));
          }

          console.warn(formatValidationError(kind, slug, result.error));
          return null;
        }

        return result.data as SiteContent;
      }),
  );

  return byNewestDate(items.filter((item): item is SiteContent => item !== null));
}

export function publishedOnly<T extends SiteContent>(items: T[]) {
  return items.filter((item) => item.status === "published");
}

export function assertUniqueSlugs(items: SiteContent[], kind: ContentKind) {
  const seen = new Set<string>();

  for (const item of items) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate ${kind} slug: ${item.slug}`);
    }

    seen.add(item.slug);
  }
}

export async function getContentCollection(kind: ContentKind, includeDrafts = false) {
  const items = await readCollection(kind);
  assertUniqueSlugs(items, kind);
  return includeDrafts ? items : publishedOnly(items);
}

export async function getSkillPosts(includeDrafts = false): Promise<SkillPost[]> {
  const items = await getContentCollection("skills", includeDrafts);
  return items.filter((item): item is SkillPost => item.kind === "skills");
}

export async function getSkillPostBySlug(slug: string): Promise<SkillPost | null> {
  return getContentBySlug("skills", slug);
}

export async function getGalleryPosts(includeDrafts = false): Promise<GalleryPost[]> {
  const items = await getContentCollection("gallery", includeDrafts);
  return items.filter((item): item is GalleryPost => item.kind === "gallery");
}

export async function getGalleryPostBySlug(slug: string): Promise<GalleryPost | null> {
  return getContentBySlug("gallery", slug);
}

export async function getContentBySlug<K extends ContentKind>(kind: K, slug: string) {
  const items = (await getContentCollection(kind)) as CollectionMap[K][];
  const decoded = decodeSlug(slug);
  return items.find((item) => item.slug === decoded) ?? null;
}
