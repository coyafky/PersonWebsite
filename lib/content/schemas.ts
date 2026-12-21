import { z } from "zod";
// ⚠️ 必须带 .ts 扩展名。本仓库的 lib 内部导入统一这样写（见 reader.ts 的
// `from "./schemas.ts"`）—— 因为 test 脚本是 `node --test --experimental-strip-types`，
// Node 的 ESM 解析器不认无扩展名导入（Next/Turbopack 才认）。去掉扩展名会让
// reader.test.ts 直接 ERR_MODULE_NOT_FOUND。
import { normalizeTags } from "./tag-aliases.ts";
import {
  CONTENT_FORMATS,
  DOMAIN_SLUGS,
  MATURITY_STATES,
} from "../../config/content-domains.ts";

export const contentStatusSchema = z.enum(["draft", "published", "archived"]);

export const youtubeNoteSchema = z.object({
  slug: z.string().regex(/^\d{4}-\d{2}-\d{2}-[\w-]{11}$/),
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string().min(1),
  status: contentStatusSchema,
  topic: z.enum(["practice", "workflow", "engineering", "tools", "design", "business"]),
  channel: z.literal("Gary Chen AI"),
  sourceUrl: z.string().regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/),
  videoId: z.string().regex(/^[\w-]{11}$/),
  duration: z.string(),
  sourceFile: z.string(),
  tags: z.array(z.string()),
  originalTitle: z.string().optional(),
  updated: z.string().optional(),
  editorialVersion: z.string().optional(),
  body: z.string(),
});

export type YoutubeNote = z.infer<typeof youtubeNoteSchema>;

export const shopifyCourseNoteSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  date: z.string(),
  summary: z.string().min(1),
  status: contentStatusSchema,
  topic: z.string().min(1),
  order: z.number().int().positive(),
  sourceUrl: z.string().url().refine(url => new URL(url).hostname === "tenten.co"),
  sourceFile: z.string(),
  completeness: z.enum(["available", "missing"]),
  tags: z.array(z.string()),
  body: z.string(),
});
export type ShopifyCourseNote = z.infer<typeof shopifyCourseNoteSchema>;

const stringArraySchema = z.array(z.string()).default([]);

/**
 * 标签专用：读入即归一化（见 tag-aliases.ts）。
 *
 * 刻意**不复用** stringArraySchema —— 那个还被 highlights / stack / impact /
 * resumeBullets 共用，那些字段不该被标签规则改写。
 */
const tagArraySchema = stringArraySchema.transform((tags) => normalizeTags(tags));

/**
 * 领域 / 形态 / 成熟状态 / 显式关系 —— 全部**可选且有默认值**。
 *
 * 为什么默认值这么重要：仓库里已有 289 个内容文件没有这些字段，
 * 加默认值能让它们一个都不用改就继续通过校验（规格第 7 节要求
 * 「已有文件不需要全部迁移才可构建」）。
 *
 * 注意 `domains` 刻意**不做归一化 transform** —— 与 tags 不同，
 * domain 是受控枚举，非法值应该在校验期报错，而不是被静默改写。
 */
const domainArraySchema = z.array(z.enum(DOMAIN_SLUGS)).default([]);
const maturitySchema = z.enum(MATURITY_STATES).optional();
const formatSchema = z.enum(CONTENT_FORMATS).optional();

/** 显式关系：只允许「类型 + 稳定 id」，URL 由 resolver 统一计算，不在内容里写死。 */
export const relationRefSchema = z.object({
  kind: z.enum([
    "blog",
    "notes",
    "projects",
    "skills",
    "gallery",
    "role",
    "observation",
  ]),
  id: z.string(),
});

const relatedSchema = z.array(relationRefSchema).default([]);

const baseContentSchema = z.object({
  slug: z.string(),
  filePath: z.string(),
  extension: z.enum([".md", ".mdx"]),
  body: z.string(),
  title: z.string(),
  date: z.string(),
  summary: z.string(),
  status: contentStatusSchema,
  englishSummary: z.string().optional(),
  series: z.string().optional(),
  seriesOrder: z.number().optional(),
  /** 方向关联：一条内容可属于多个领域，不复制正文。 */
  domains: domainArraySchema,
  /** 成熟状态：不填就不显示，绝不伪造学习进度。 */
  maturity: maturitySchema,
  /** 内容形态。 */
  format: formatSchema,
  /** 显式关系，双向展示从同一份数据计算。 */
  related: relatedSchema,
});

export const blogSchema = baseContentSchema.extend({
  kind: z.literal("blog"),
  tags: tagArraySchema,
  lang: z.string(),
  updated: z.string().optional(),
  canonical: z.string().optional(),
  /**
   * 封面图根相对路径，约定落在文章自己的目录：
   * `/images/blog/<slug>/cover.webp`。
   *
   * 可选 —— 缺省时不渲染封面节点，照旧通过校验（新文章可以先不配图）。
   */
  cover: z.string().optional(),
  /** 封面替代文本。有 cover 时检查器要求非空（与正文图片 alt 规则一致）。 */
  coverAlt: z.string().optional(),
});

export const diarySchema = baseContentSchema.extend({
  kind: z.literal("diary"),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  updated: z.string().optional(),
  mood: z.string().optional(),
  // 来源可追溯：log=当日原始日志，weekly=从周记时间轴重建，memory=从记忆笔记重建
  source: z.enum(["log", "weekly", "memory"]).default("log"),
});

export const weeklySchema = baseContentSchema.extend({
  kind: z.literal("weekly"),
  week: z.string().regex(/^\d{4}-W\d{2}$/),
  highlights: stringArraySchema,
  tags: tagArraySchema,
  mood: z.string().optional(),
});

export const projectSchema = baseContentSchema.extend({
  kind: z.literal("projects"),
  role: z.string(),
  stack: stringArraySchema,
  links: z.record(z.string(), z.string()).default({}),
  impact: stringArraySchema,
  resumeBullets: stringArraySchema,
  cover: z.string().optional(),
  featured: z.boolean().default(false),
  period: z.string().optional(),
  /** 项目真实阶段，自由文本（例如 原型 / 试用中 / 日常在用）。没有就留空。 */
  stage: z.string().optional(),
  /**
   * 该项目「实现细节」博客的 slug 列表。**顺序即阅读顺序** ——
   * 这不是"最新文章"列表，而是作者安排的一条从总览读进实现的路径。
   */
  details: z.array(z.string()).default([]),
});

export const careerSchema = baseContentSchema.extend({
  kind: z.literal("career"),
  lang: z.string().optional(),
  tags: tagArraySchema.optional(),
});

export const learningSchema = baseContentSchema.extend({
  kind: z.literal("learning"),
  topic: z.string(),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  updated: z.string().optional(),
});

export const bookIndexSchema = baseContentSchema.extend({
  kind: z.literal("book-index"),
  book: z.string(),
  author: z.string(),
  genre: z.string(),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  cover: z.string().optional(),
  translator: z.string().optional(),
  finishedDate: z.string().optional(),
});

export const bookNoteSchema = baseContentSchema.extend({
  kind: z.literal("book-note"),
  book: z.string(),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  chapter: z.string().optional(),
});

export const courseIndexSchema = baseContentSchema.extend({
  kind: z.literal("course-index"),
  course: z.string(),
  platform: z.string(),
  instructor: z.string(),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  url: z.string().optional(),
});

export const courseNoteSchema = baseContentSchema.extend({
  kind: z.literal("course-note"),
  course: z.string(),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  chapter: z.string().optional(),
  /**
   * 课程内的阅读顺序（从小到大）。
   *
   * 课程笔记的 `date` 通常是同一批次的导入日期，全部相同 —— 用它排序等于没排序。
   * 所以这里单列一个字段：**有值就按它升序，没值退回按 date 倒序**。
   * 这样存量笔记（gpt-image-2 等）不用改，新课按讲次排好即可。
   */
  readingOrder: z.number().optional(),
});

export const skillSchema = baseContentSchema.extend({
  kind: z.literal("skills"),
  contribution: z.enum(["original", "adaptation", "analysis"]),
  origin: z.string(),
  sourceUrl: z.string().url().optional(),
  license: z.string().optional(),
  scenario: z.string(),
  input: z.string(),
  process: z.string(),
  output: z.string(),
  contributionSummary: z.string(),
  changes: stringArraySchema,
  evidence: stringArraySchema,
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  previewImages: z.array(z.string()).default([]),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  updated: z.string().optional(),
  relatedProjects: z.array(z.string()).default([]),
  relatedBlogPosts: z.array(z.string()).default([]),
});

export const gallerySchema = baseContentSchema.extend({
  kind: z.literal("gallery"),
  image: z.string(),
  /** 用于生成成品图的原生参考图，可传一张或多张。 */
  referenceImages: z.array(z.string()).default([]),
  /** 同一提示词生成的多张成品图，按顺序在 Gallery 卡片中轮播。 */
  carouselImages: z
    .array(
      z.object({
        src: z.string(),
        label: z.string(),
      }),
    )
    .default([]),
  model: z.string(),
  /** 原始关键词（作者当初记下的概念，很短，例如「明朝 汉服 复古胶片」） */
  prompt: z.string(),
  /**
   * 实际喂给模型、生成这张图的完整提示词。
   * 为什么要有它：短关键词复现不出图，画廊的立意是「每张图附完整提示词」——
   * 没有这一项，那个立意是空的。与 prompt 并存是为了保住来源可溯。
   */
  fullPrompt: z.string().optional(),
  negativePrompt: z.string().optional(),
  params: z.record(z.string(), z.string()).default({}),
  tags: tagArraySchema,
  lang: z.string().default("zh"),
  updated: z.string().optional(),
});

export const schemaByKind = {
  blog: blogSchema,
  diary: diarySchema,
  weekly: weeklySchema,
  projects: projectSchema,
  career: careerSchema,
  learning: learningSchema,
  "book-index": bookIndexSchema,
  "book-note": bookNoteSchema,
  "course-index": courseIndexSchema,
  "course-note": courseNoteSchema,
  skills: skillSchema,
  gallery: gallerySchema,
} as const;

export type ContentKind = keyof typeof schemaByKind;
export type ContentStatus = z.infer<typeof contentStatusSchema>;
export type BlogPost = z.infer<typeof blogSchema>;
export type DiaryPost = z.infer<typeof diarySchema>;
export type WeeklyPost = z.infer<typeof weeklySchema>;
export type ProjectPost = z.infer<typeof projectSchema>;
export type CareerPost = z.infer<typeof careerSchema>;
export type LearningPost = z.infer<typeof learningSchema>;
export type BookIndexPost = z.infer<typeof bookIndexSchema>;
export type BookNotePost = z.infer<typeof bookNoteSchema>;
export type CourseIndexPost = z.infer<typeof courseIndexSchema>;
export type CourseNotePost = z.infer<typeof courseNoteSchema>;
export type SkillPost = z.infer<typeof skillSchema>;
export type GalleryPost = z.infer<typeof gallerySchema>;
export type SiteContent =
  | BlogPost
  | DiaryPost
  | WeeklyPost
  | ProjectPost
  | CareerPost
  | LearningPost
  | BookIndexPost
  | BookNotePost
  | CourseIndexPost
  | CourseNotePost
  | SkillPost
  | GalleryPost;
