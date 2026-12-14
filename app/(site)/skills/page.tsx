import { permanentRedirect } from "next/navigation";

/**
 * /skills 已并入 /projects（2026-12-13）。
 *
 * 实验室（AI 工作流实践）与项目合并为一个入口，但**不合并集合**：
 * content/skills 的 schema 带 contribution / origin / license 等第三方归属字段，
 * 强行改写成 project schema 会丢掉归属声明。所以只合入口。
 *
 * 详情页 /skills/[slug] 仍然是真实页面（内容不搬迁，避免旧链接失效）。
 */
export default function SkillsRedirect() {
  permanentRedirect("/projects");
}
