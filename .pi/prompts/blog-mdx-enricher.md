---
description: "审阅 PersonalWebsite 博客并推荐或应用合适的 MDX 视觉组件"
argument-hint: "[文章路径或 slug，默认 audit]"
---
请按项目技能 blog-mdx-enricher（`.claude/skills/blog-mdx-enricher/SKILL.md`）执行。先读 `docs/agent/content-style-guide.md`、`docs/agent/mdx-components.md`、`components/mdx/mdx-components.ts`、`lib/mdx-authoring.ts`，通读目标文章；默认只输出 audit 审计报告，不修改文件；只有用户明确要求 apply 时才改 MDX 并运行验收。

补充要求：$ARGUMENTS
