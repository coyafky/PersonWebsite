/**
 * 首页区块配置（唯一编排来源）。
 *
 * 规格要求：新增 / 隐藏 / 排序区块**只改这个文件**，不碰其它区块实现。
 * 用类型化闭合 id + 显式 registry，不做动态求值、不加载任意模块。
 */

export const SECTION_IDS = [
  "hero",
  "pathways",
  "activity",
  "learning",
  "projects",
  "writing",
  "lab",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export type SectionConfig = {
  id: SectionId;
  enabled: boolean;
  /**
   * 视觉变体。目前每个区块只有一种实现，保留字段是为了将来换变体时
   * 不动数据结构（变体在 HomeRenderer 里用显式 switch 分发）。
   */
  variant?: "default";
};

/**
 * 首页当前顺序与开关。
 *
 * 约束（由 lib/home-sections.test.ts 校验）：
 * - id 不重复
 * - hero 恰好一个且必须启用
 * - 顺序在这里改，页面不用动
 */
export const homeSections: readonly SectionConfig[] = [
  { id: "hero", enabled: true },
  { id: "pathways", enabled: true },
  { id: "writing", enabled: true },
  { id: "lab", enabled: true },
  { id: "activity", enabled: true },
  // learning：笔记模块 2026-12-13 收敛为「专栏」，笔记内容整体归档，
  // 该区块的数据源（学习集合）已无公开内容 → 关闭。
  // 若要恢复笔记模块，先恢复 content/notes 的 published 状态再打开这里。
  { id: "learning", enabled: false },
  // projects：用户要求删除首页「从学习到实践」区块；保留组件与数据源，
  // 仅在首页配置中关闭。项目列表页 /projects 不受影响。
  { id: "projects", enabled: false },
  { id: "contact", enabled: true },
] as const;

/** 实际参与渲染的区块，保持配置顺序。 */
export function getEnabledSections(
  config: readonly SectionConfig[] = homeSections,
): SectionConfig[] {
  return config.filter((section) => section.enabled);
}
