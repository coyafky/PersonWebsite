/**
 * 首页各区块的公开视图类型。
 *
 * 放在 lib 而不是组件文件里，是为了让依赖方向保持单向：
 *   lib/home-activity → lib/home-types ← components/home/sections
 *
 * 这样 lib 下的模块永远不需要 import 组件（规格第 2 节：反向依赖禁止）。
 */

export type FeaturedProject = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  responsibility: string;
  /** 事实型状态措辞，例如「已在门店日常使用」。 */
  stage: string;
  boundary: string;
  /** 有真实封面才渲染图片，缺省走事实型数据图。 */
  cover?: string;
  coverAlt?: string;
  stack?: string[];
  impact?: string[];
};

export type FeaturedPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime?: string;
};

export type LabSkill = {
  slug: string;
  title: string;
  summary: string;
  /** original = 原创开发；adaptation = 第三方改造；analysis = 解析实测 */
  contribution: "original" | "adaptation" | "analysis";
  origin: string;
};

export type LabWork = {
  slug: string;
  title: string;
  image: string;
  model: string;
};

export type HomePathwayKey =
  | "skills"
  | "international-trade"
  | "gallery"
  | "writing";

export type HomePathway = {
  key: HomePathwayKey;
  sample: { title: string; href: string } | null;
};

export type { ActivityItem, LearningTopic } from "./home-activity.ts";
