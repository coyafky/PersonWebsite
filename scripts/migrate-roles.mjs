#!/usr/bin/env node
/**
 * 把 Obsidian 私人人物库投影成公开仓库的 role + observation。
 *
 * ⚠️ 这不是「复制文件」：
 * 私人库里是「整理稿」（零 frontmatter、零来源字段），公开仓库需要的是
 * 「角色档案 + 观察记录」（有 sourceUrl、observedAt、attribution）。
 * 所以必须做一次投影，且**正文不搬** —— 只取标题、来源链接与元数据，
 * summary 留空由人审校（规格 5.2：只保存必要摘要、短引文和原始链接）。
 *
 * 用法：
 *   node scripts/migrate-roles.mjs --dry-run      # 只打印将生成什么
 *   node scripts/migrate-roles.mjs --apply        # 真正写文件
 */
import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, basename, extname } from "node:path";

const SRC = "/Users/fkycoya/Documents/Coya/01-Inbox/Role";
const OUT_ROLES = "content/roles";
const OUT_OBS = "content/role-observations";

/** 用户只批准这 4 位公开。其余留私人库，不建公开页。 */
const APPROVED = [
  {
    dirName: "哥飞",
    slug: "gefei",
    displayName: "哥飞",
    headline: "出海建站与 SEO 流量",
    domains: ["digital-marketing", "ecommerce"],
  },
  {
    dirName: "写增长的子木 @CoderJeffLee｜AI 工具站 SEO、GEO 与 Agent Skill 学习工作台",
    slug: "coderjefflee",
    displayName: "写增长的子木",
    headline: "AI 工具站 SEO、GEO 与 Agent Skill",
    domains: ["digital-marketing", "ai-native"],
  },
  {
    dirName: "宝玉",
    slug: "baoyu",
    displayName: "宝玉",
    headline: "AI 工程、Agent 与翻译实践",
    domains: ["ai-native", "communication-learning"],
  },
  {
    dirName: "TogoLiang 2026｜独立站、外贸 SOHO 与 AI 实践（总览）",
    slug: "togoliang",
    displayName: "TogoLiang",
    headline: "独立站、外贸 SOHO 与 AI 实践",
    domains: ["international-trade", "ecommerce"],
  },
];

const args = new Set(process.argv.slice(2));
const APPLY = args.has("--apply");

function stripPrefix(name) {
  return name
    .replace(/^【文章】/, "")
    .replace(/^【学习笔记】/, "")
    .replace(/^文章｜/, "")
    .replace(/^学习笔记｜/, "")
    .replace(/^总览｜/, "")
    .trim();
}

function extractLinks(text) {
  return [...text.matchAll(/https?:\/\/[^\s)\]]+/g)].map((m) => m[0]);
}

function isOverview(name) {
  return /总览/.test(name);
}

function dateOf(filePath) {
  const d = statSync(filePath).mtime;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function yamlStr(value) {
  return JSON.stringify(value);
}

const planned = [];

for (const person of APPROVED) {
  const dir = join(SRC, person.dirName);
  if (!existsSync(dir)) {
    console.error(`MISSING DIR: ${dir}`);
    continue;
  }
  const files = readdirSync(dir).filter((f) => extname(f) === ".md");
  const overviews = files.filter((f) => isOverview(f));
  const pieces = files.filter((f) => !isOverview(f));

  // 从总览里抽公开链接（x.com 主页那条）
  const allLinks = new Set();
  for (const f of files) {
    const text = readFileSync(join(dir, f), "utf8");
    for (const link of extractLinks(text)) allLinks.add(link);
  }
  // 只取「个人主页」形态：x.com/<handle>，后面不能跟 /status/。
  // 实测：正文里 /status/ 帖子链接占绝大多数，直接取第一个会拿到某条帖子
  // （dry-run 时踩到过），所以必须显式排除。
  // ⚠️ 实测坑：整理稿里的链接后面常直接跟中文标点（如 `，` `）` `。`），
  // 所以不能要求整串完全匹配，而要用「handle 后面紧接 /status 或边界」来判断。
  const counts = new Map();
  for (const link of allLinks) {
    const m = link.match(/^https?:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{2,20})(?:\/status\/|\b)/);
    if (m) counts.set(m[1], (counts.get(m[1]) ?? 0) + 1);
  }
  // 出现次数最多的 handle 就是本人主页
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  const profile = top ? `https://x.com/${top[0]}` : null;

  planned.push({
    role: {
      slug: person.slug,
      displayName: person.displayName,
      headline: person.headline,
      domains: person.domains,
      profileUrl: profile ?? null,
      sourceFileCount: files.length,
      overviewCount: overviews.length,
    },
    observations: pieces.map((f) => {
      const text = readFileSync(join(dir, f), "utf8");
      const links = extractLinks(text);
      const statusLink = links.find((l) => /\/status\//.test(l));
      return {
        title: stripPrefix(basename(f, ".md")),
        sourceUrl: statusLink ?? links[0] ?? null,
        observedAt: dateOf(join(dir, f)),
      };
    }),
  });
}

console.log(`\n=== 计划生成（${APPLY ? "APPLY" : "DRY-RUN"}）===\n`);
for (const p of planned) {
  console.log(`角色 ${p.role.slug}  (${p.role.displayName})`);
  console.log(`  领域: ${p.role.domains.join(", ")}`);
  console.log(`  主页: ${p.role.profileUrl ?? "（缺）"}`);
  console.log(`  源文件 ${p.role.sourceFileCount} 个 → ${p.observations.length} 条观察`);
  const noSrc = p.observations.filter((o) => !o.sourceUrl).length;
  if (noSrc) console.log(`  ⚠️ ${noSrc} 条缺来源链接（不会公开）`);
  console.log();
}

if (!APPLY) {
  console.log("dry-run 结束。加 --apply 真正写文件。");
  process.exit(0);
}

mkdirSync(OUT_ROLES, { recursive: true });
let written = 0;
let skipped = 0;

for (const p of planned) {
  const rolePath = join(OUT_ROLES, `${p.role.slug}.md`);
  const links = p.role.profileUrl
    ? `links:\n  - platform: ${/(?:x|twitter)\.com/.test(p.role.profileUrl) ? "x" : "other"}\n    url: ${yamlStr(p.role.profileUrl)}`
    : "links: []";

  const roleBody = `---
kind: role
status: draft
displayName: ${yamlStr(p.role.displayName)}
headline: ${yamlStr(p.role.headline)}
domains: [${p.role.domains.join(", ")}]
${links}
---

## 他是谁

${p.role.headline}。

## 为什么关注

<!-- 待补：只写「我为什么关注他的公开方法」，不要写对他的评价。 -->

## 说明

本页只记录他**公开发表**的内容与方法，附原始链接。
不收录私人信息，也不对本人作评价。
`;

  writeFileSync(rolePath, roleBody, "utf8");
  written += 1;

  const obsDir = join(OUT_OBS, p.role.slug);
  mkdirSync(obsDir, { recursive: true });

  for (const [index, obs] of p.observations.entries()) {
    if (!obs.sourceUrl) {
      skipped += 1;
      continue;
    }
    const key = String(index + 1).padStart(2, "0");
    const obsPath = join(obsDir, `${obs.observedAt}-${key}.md`);
    const obsBody = `---
kind: role-observation
status: draft
roleId: ${yamlStr(p.role.slug)}
title: ${yamlStr(obs.title)}
summary: "待审校"
sourceUrl: ${yamlStr(obs.sourceUrl)}
sourceKind: post
sourcePublishedAt: null
observedAt: ${yamlStr(obs.observedAt)}
attribution: "整理自其公开 X 帖"
domains: [${p.role.domains.join(", ")}]
verification: unverified
---

## 他在说什么

<!-- 待审校：从整理稿提炼必要摘要，附短引文。不复制全文。 -->

## 来源

原始链接见上方 sourceUrl。
`;
    writeFileSync(obsPath, obsBody, "utf8");
    written += 1;
  }
}

console.log(`\n✅ 写入 ${written} 个文件，跳过 ${skipped} 条缺来源的观察。`);
console.log("下一步：把这些文件的 status 改成 published 前，先审校 summary 与正文。");
