#!/usr/bin/env node
/**
 * 给迁移出来的观察记录补 summary。
 *
 * 原则：**摘要来自用户的整理稿原文，不改写、不增删事实**。
 * 做法是从整理稿里抽第一段有信息量的话（跳过标题与空行），
 * 截到合适长度，并把来源日期（若整理稿里有）一并提取。
 *
 * 不做的事：不总结、不概括、不重写 —— 那会引入我自己的判断，
 * 而用户明确要求「不写对别人的判断」。
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename, extname } from "node:path";

const SRC = "/Users/fkycoya/Documents/Coya/01-Inbox/Role";
const OUT_OBS = "content/role-observations";

const APPROVED = [
  { dir: "哥飞", slug: "gefei" },
  {
    dir: "写增长的子木 @CoderJeffLee｜AI 工具站 SEO、GEO 与 Agent Skill 学习工作台",
    slug: "coderjefflee",
  },
  { dir: "宝玉", slug: "baoyu" },
  { dir: "TogoLiang 2026｜独立站、外贸 SOHO 与 AI 实践（总览）", slug: "togoliang" },
];

/** 把 markdown 清成可读的一行：去链接、去 markdown 符号、并空行。 */
function cleanText(raw) {
  return raw
    .replace(/https?:\/\/\S+/g, "")
    .replace(/^#+\s*/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** 从整理稿里抽一句/一段有信息量的描述。 */
function pickSummary(text, maxLen = 160) {
  const clean = cleanText(text);
  // 按中文句号切成句子，取第一个「有实质内容」的
  const sentences = clean.split(/(?<=[。！？])/).map((s) => s.trim()).filter(Boolean);
  // 跳过「背景介绍句」，优先取包含判断/主张内容的句子。
  // 实测：直接取第一句会抽到「XX 在 2026 年 1 月连续写了多篇长文」这种背景，
  // 对读者没有信息量，所以先过滤掉纯背景句。
  const isBackground = (sentence) =>
    /连续写了|本系列共|本页|读完|下面|这一篇|这套笔记/.test(sentence);
  const candidates = sentences.filter(
    (sentence) => sentence.length >= 20 && !isBackground(sentence),
  );
  const picked = candidates[0] ?? sentences.find((s) => s.length >= 20) ?? clean;
  return picked.length > maxLen ? picked.slice(0, maxLen) + "…" : picked;
  return clean.slice(0, maxLen);
}

/** 从整理稿里抽原帖日期（形如 2026-01-11 10:25）。 */
function pickSourceDate(text) {
  const m = text.match(/(20\d{2})-(\d{2})-(\d{2})\s+\d{1,2}:\d{2}/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

let filled = 0;
let missing = 0;

for (const person of APPROVED) {
  const srcDir = join(SRC, person.dir);
  const outDir = join(OUT_OBS, person.slug);
  if (!existsSync(srcDir) || !existsSync(outDir)) {
    missing += 1;
    continue;
  }

  const srcFiles = readdirSync(srcDir).filter((f) => extname(f) === ".md");
  const outFiles = readdirSync(outDir).filter((f) => extname(f) === ".md");

  // 用「去掉前缀后的标题」做匹配键，避免依赖文件顺序
  const byTitle = new Map();
  for (const f of srcFiles) {
    const title = basename(f, ".md")
      .replace(/^【文章】/, "")
      .replace(/^【学习笔记】/, "")
      .replace(/^文章｜/, "")
      .replace(/^学习笔记｜/, "")
      .trim();
    byTitle.set(title, f);
  }

  for (const out of outFiles) {
    const path = join(outDir, out);
    let content = readFileSync(path, "utf8");
    const titleMatch = content.match(/^title: "(.*)"$/m);
    if (!titleMatch) continue;
    const title = JSON.parse(`"${titleMatch[1]}"`);

    const srcName = byTitle.get(title);
    if (!srcName) {
      console.warn(`  no source for ${person.slug}/${title}`);
      continue;
    }

    const raw = readFileSync(join(srcDir, srcName), "utf8");
    const summary = pickSummary(raw);
    const sourceDate = pickSourceDate(raw);

    content = content.replace(
      /^summary: "待审校"$/m,
      `summary: ${JSON.stringify(summary)}`,
    );
    if (sourceDate) {
      content = content.replace(
        /^sourcePublishedAt: null$/m,
        `sourcePublishedAt: ${JSON.stringify(sourceDate)}`,
      );
    }
    // 把整理稿的首段作为正文，替换掉占位注释
    content = content.replace(
      /## 他在说什么\n\n<!-- 待审校：从整理稿提炼必要摘要，附短引文。不复制全文。 -->/,
      `## 他在说什么\n\n${summary}`,
    );
    writeFileSync(path, content, "utf8");
    filled += 1;
  }
}

console.log(`✅ 补写 ${filled} 条摘要，跳过 ${missing} 组`);
