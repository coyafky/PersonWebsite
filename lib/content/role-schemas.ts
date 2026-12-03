/**
 * Role Tracker 的 schema。
 *
 * 与主内容 schema 分开放：人物的字段结构与 blog/notes 差别很大
 * （没有 date/summary 那套），硬塞进 baseContentSchema 只会互相污染。
 *
 * 合规约束（规格第 5 节）写进类型注释，避免后来的人当作普通内容处理。
 */
import { z } from "zod";
import { DOMAIN_SLUGS } from "../../config/content-domains.ts";
import { contentStatusSchema } from "./schemas.ts";

/** 公开来源平台。只收公开可访问的平台。 */
export const ROLE_PLATFORMS = [
  "x",
  "youtube",
  "blog",
  "github",
  "newsletter",
  "podcast",
  "other",
] as const;

export const roleLinkSchema = z.object({
  platform: z.enum(ROLE_PLATFORMS),
  url: z.string().url(),
  /** 链接的显示文字，可选 */
  label: z.string().optional(),
});

export const roleSchema = z.object({
  kind: z.literal("role"),
  slug: z.string(),
  filePath: z.string(),
  extension: z.enum([".md", ".mdx"]),
  body: z.string(),
  status: contentStatusSchema,
  /** 公开显示名。不填真名，只用他自己公开的名字。 */
  displayName: z.string(),
  /** 公开的一句话研究方向 */
  headline: z.string(),
  /** 所属领域，与内容共用同一套枚举 */
  domains: z.array(z.enum(DOMAIN_SLUGS)).default([]),
  /** 公开来源链接；至少一条才算可公开 */
  links: z.array(roleLinkSchema).default([]),
  /**
   * 我的关注理由。
   * ⚠️ 用户裁决：**不在这里写对人物的评价或评判**。
   * 这一栏只写「我为什么关注他的公开方法」，留空是允许的。
   */
  whyFollow: z.string().optional(),
  /** 首次记录日期 */
  since: z.string().optional(),
});

export const OBSERVATION_SOURCE_KINDS = [
  "article",
  "post",
  "video",
  "podcast",
  "repo",
  "other",
] as const;

export const ROLE_VERIFICATION = ["unverified", "verified", "broken"] as const;

export const roleObservationSchema = z.object({
  kind: z.literal("role-observation"),
  slug: z.string(),
  filePath: z.string(),
  extension: z.enum([".md", ".mdx"]),
  body: z.string(),
  status: contentStatusSchema,
  /** 归属人物：对应 content/roles/<roleId>.md 的 slug */
  roleId: z.string(),
  title: z.string(),
  summary: z.string(),
  /** 原始来源链接。**必填** —— 没有来源的观察不可公开。 */
  sourceUrl: z.string().url(),
  sourceKind: z.enum(OBSERVATION_SOURCE_KINDS),
  /** 原帖发布日期。不知道就 null，绝不编造。 */
  sourcePublishedAt: z.string().nullable().default(null),
  /** 我整理/记录的日期（不是原帖日期，两者独立） */
  observedAt: z.string(),
  /** 归属说明：明确标注这是原作者观点还是我的归纳 */
  attribution: z.string(),
  domains: z.array(z.enum(DOMAIN_SLUGS)).default([]),
  verification: z.enum(ROLE_VERIFICATION).default("unverified"),
});

export type Role = z.infer<typeof roleSchema>;
export type RoleObservation = z.infer<typeof roleObservationSchema>;
