#!/usr/bin/env node
/**
 * AI-slop 判据器 —— 拦住「AI 代写留下的结构性痕迹」
 *
 * 与 audit-content.mjs 的分工（重要）：
 *   audit-content.mjs 六维度是**正则命中**（"有没有出现『流程』这个词"）
 *   → 它只能当 review flag，不能当门槛（英文术语/命令必然误报同类问题）
 *   本脚本只查**能明确定义、不存在合理误报**的项 → 因此可以 exit 1 当门槛
 *
 * 用法：
 *   node scripts/audit-ai-slop.mjs           # 人类可读
 *   node scripts/audit-ai-slop.mjs --json    # 机器可读
 *   node scripts/audit-ai-slop.mjs --all     # 含 draft/archived（默认只查 published）
 *
 * 退出码：0 = 全过 ｜ 1 = 有违规
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const BLOG = path.join(ROOT, "content", "blog");
const args = process.argv.slice(2);
const AS_JSON = args.includes("--json");
const ALL = args.includes("--all");

/* ---------- 判据定义（每条都对应一次真实踩坑） ---------- */

/** 教科书式标题前缀。它们承诺的是「体系」，不是「一次经历」。 */
const TEXTBOOK_PREFIXES = [
  { re: /方法论第[一二三四五六七八九十百\d]+章/, why: "系列编号不提供信息，读者点进任一篇都缺上下文" },
  { re: /从\s*0\s*[-－—]\s*1/, why: "「从0-1」是教程体标签，不是经历" },
  { re: /^从零/, why: "「从零」同上" },
  { re: /完整指南/, why: "「完整指南」承诺体系，读者不需要你重写维基百科" },
  { re: /术语大全/, why: "术语表不是文章" },
  { re: /^\s*(API|curl|Git|GitHub|Nginx|HTTP|CSS|JS|JavaScript)\s*(从|入门|教程)/i, why: "以技术名词开头的教程体" },
];

/**
 * 纯套话（出现即拦，无需判断语境）
 *
 * ⚠️ 只收「删掉不损失任何信息」的词。判据的第一版误收了「而是」「不仅仅是」——
 * 那是正常中文连接词，实测 34 次命中全是误报。能误报的项不能当门槛。
 */
const PURPLE_PHRASES = [
  "在当今",
  "随着时代的发展",
  "随着科技的发展",
  "值得注意的是",
  "综上所述",
  "总而言之",
  "让我们一起来",
  "深入探讨",
  "在数字化时代",
  "随着人工智能的发展",
];

/** 具体名词信号：出现任一即可证明「有具体处境」 */
const CONCRETE_SIGNALS = [
  /\d{4}[-年]\d{1,2}/,          // 日期
  /\d+\s*(?:px|kb|mb|gb|ms|s|秒|分钟|小时|天|篇|条|个|次|张|%|万|倍)/i, // 数字+单位
  /[A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+)*/,  // 专有名词/产品名
  /[""「『].+?[""」』]/,        // 引用
  /(?:我|我们)(?:在|把|用|跑|装|改|写|试)/,  // 第一人称+动作
  // 小写英文术语：alloy wheel / prompt / softbox 同样是具体名词。
  // 原规则只认 [A-Z] 开头，导致「写 `alloy wheel`」被判成无具体名词。
  /\b[a-z][a-z]{2,}(?:\s[a-z][a-z]{2,})+\b/,
  /`[^`]{3,}`/,  // 行内代码本身就是一个被指认的具体对象
];

function analyze(file) {
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  const slug = path.basename(file).replace(/\.mdx?$/, "");
  const title = String(data.title ?? "");
  const status = String(data.status ?? "draft");
  const body = content.trim();
  /*
   * ⚠️ 剥代码围栏时**必须保留行内代码**（`alloy wheel` 这类）。
   * 第一版把行内反引号内容也剥了 → 首段「写 `alloy wheel` 和写 `silver...`」
   * 变成「写  和写 」，具体名词证据被自己删掉 → 误报 vague-opening。
   */
  const plain = body.replace(/```[\s\S]*?```/g, "");

  const violations = [];

  /* 1. 教科书式标题 */
  for (const { re, why } of TEXTBOOK_PREFIXES) {
    if (re.test(title)) violations.push({ rule: "textbook-title", detail: `标题命中「${re.source}」`, why });
  }

  /* 2. 纯套话 */
  for (const p of PURPLE_PHRASES) {
    if (plain.includes(p)) violations.push({ rule: "purple-phrase", detail: `正文含「${p}」`, why: "AI 套话，删掉不损失信息" });
  }

  /* 3. 首段必须有一个具体信号（100 字内） */
  const firstPara = plain
    .split(/\n\s*\n/)
    .find((p) => p.trim() && !p.startsWith("#") && !p.trim().startsWith("```")) ?? "";
  const head = firstPara.slice(0, 100);
  if (head && !CONCRETE_SIGNALS.some((re) => re.test(head))) {
    violations.push({ rule: "vague-opening", detail: `首段 100 字内无具体名词：「${head.slice(0, 40)}…」`, why: "无具体处境的讲解＝AI 味本身" });
  }

  /*
   * 4. 连续 5 段以上无第一人称
   *
   * ⚠️ 阈值从 3 提到 5 是实测修正：3 段时 36/71 篇被判违规，
   * 而讲原理、举例、引用的段落本来就不该有「我」。5 段才是「整节无人」。
   * 同时跳过标题、列表、引用块 —— 它们不承载叙述人称。
   */
  const narrative = plain
    .split(/\n\s*\n/)
    .filter((p) => {
      const t = p.trim();
      if (t.length <= 80) return false;
      if (/^[#\-*+>|\d]/.test(t)) return false; // 标题/列表/引用/表格
      return true;
    });
  /*
   * 长文豁免：正文超过 6000 字时，方法论讲解必然有整节无「我」的段落。
   * 这不是 AI 味，是长文的正常形态 —— 判据只在短文里才有区分力。
   * 阈值取 6000 字：本站中位文章 4,700 字，超过即视为长文。
   */
  const bodyChars = plain.replace(/\s/g, "").length;
  if (bodyChars < 6000) {
    let streak = 0;
    let reported = false;
    for (const p of narrative) {
      if (/我/.test(p)) streak = 0;
      else {
        streak++;
        if (streak === 5 && !reported) {
          violations.push({ rule: "no-person", detail: "连续 5 段以上无第一人称", why: "整节无人＝知识讲解，不是经历" });
          reported = true;
        }
      }
    }
  }

  /* 5. 超长段落 */
  const longParas = narrative.filter((p) => p.replace(/\s/g, "").length > 300);
  if (longParas.length > 1) {
    violations.push({ rule: "long-paragraph", detail: `${longParas.length} 个段落超 300 字`, why: "AI 倾向写大段，人写会断" });
  }

  /* 6. 至少一个可核验数字 */
  const hasNumber = /\d/.test(plain) && CONCRETE_SIGNALS.slice(0, 2).some((re) => re.test(plain));
  if (!hasNumber) {
    violations.push({ rule: "no-evidence", detail: "全篇无任何可核验数字", why: "无数字的主张不可验证" });
  }

  return { slug, title, status, chars: plain.replace(/\s/g, "").length, violations };
}

/* ---------- 主流程 ---------- */
const files = fs.readdirSync(BLOG).filter((f) => /\.mdx?$/i.test(f)).map((f) => path.join(BLOG, f));
const all = files.map(analyze);
const targets = ALL ? all : all.filter((a) => a.status === "published");

const bad = targets.filter((t) => t.violations.length > 0);

if (AS_JSON) {
  console.log(JSON.stringify({
    scanned: targets.length,
    total: all.length,
    scope: ALL ? "all" : "published",
    violations: bad.map((b) => ({ slug: b.slug, title: b.title, status: b.status, items: b.violations })),
  }, null, 2));
} else {
  console.log(`\nAI-slop 判据 ｜ 扫描 ${targets.length} 篇（范围：${ALL ? "全部" : "仅 published"}）\n`);
  if (targets.length === 0) {
    // 全站下架期间会走到这里。不加提示的话，门槛会一直「假通过」。
    console.log(`⚠️  范围内 0 篇 —— 判据未实际生效（若博客已全部下架，这是预期的）\n`);
  } else if (bad.length === 0) {
    console.log(`✅ 无违规\n`);
  } else {
    for (const b of bad) {
      console.log(`❌ ${b.slug}`);
      console.log(`   ${b.title}`);
      for (const v of b.violations) {
        console.log(`   · [${v.rule}] ${v.detail}`);
        console.log(`     ↳ ${v.why}`);
      }
      console.log();
    }
    console.log(`共 ${bad.length} / ${targets.length} 篇有违规\n`);
  }
}

process.exit(bad.length > 0 ? 1 : 0);
