import { permanentRedirect } from "next/navigation";

/**
 * /about 已退场（2026-12-13）。
 *
 * 站点定位收缩为「博客 + 专栏 + 项目 + 工具」，个人品牌页不再保留。
 * 用 308 而非直接删目录：标签页与旧外链里存在 `/about#<slug>` 形式的引用，
 * 直接删目录会让它们 404，而不是把权重交给首页。
 *
 * 原页承载的能力清单 / 项目精选 / 工作经历已按方案处置：
 * - 项目精选 → 首页 FeaturedProjects 与 /projects 已覆盖
 * - 工作经历 → content/career 已归档留档
 */
export default function AboutRedirect() {
  permanentRedirect("/");
}
