# OpenUI 研究笔记与取舍

研究基线：`thesysdev/openui` 主分支（2026-12-21 查看时提交 `705ad35`），以及官方 Agent Skill `thesysdev/skills/skills/openui`。

## OpenUI 实际是什么

- 一个模型无关的生成式 UI 框架。模型写 **OpenUI Lang**，客户端用组件库解析并渲染。
- 组件通过 Zod schema 定义；系统提示词可以从组件库生成；解析器在流式输出中逐块校验，坏块丢弃，尽量保留可渲染部分。
- 自带 React、Vue、Svelte、Angular、SwiftUI、Jetpack Compose 等运行时，以及聊天界面、表单、状态、动作、查询、增量编辑。
- 官方 `openui` Skill 教编码代理如何搭建和调试 OpenUI 应用，不是文章编辑或 MDX 审阅 Skill。
- 它不依赖 OpenAI，只提供 OpenAI Responses / Completions 等适配器。

## 适合借鉴

1. **组件是契约**：先定义受支持的组件与属性，再让模型选择，而不是让模型输出任意 HTML/JS。
2. **受限词表优先**：组件越少、越贴合站点，生成越稳定；组件多不等于表达力强。
3. **验证在边界**：静态属性由 schema 检查；不通过就不要静默塞进正文。
4. **失败可回退**：Mermaid 有源码回退，MdxContent 的组件校验由 `mdx:check` 承担；视觉增强不能破坏文章可读性。

## 不适合直接搬进当前博客

- 当前文章是构建期 `next-mdx-remote/rsc` 渲染的 MDX，不需要运行时模型流、表单状态、动作或工具查询。
- 引入 `@openuidev/react-lang` / `react-ui` 会增加客户端运行时、依赖和与本站纸张风格不一致的样式体系。
- 静态文章的 SEO 和可访问性依赖稳定 HTML；让 UI 在客户端按模型回答临时生成，会把文章核心表达变成不可控输出。
- 只有未来需要在文章里嵌入模型生成的交互块（筛选器、计算器、可操作图表）时，才考虑用 `defineComponent` 包装本站组件，并先在 `/labs` 验证。

## 结论

本 Skill 借用 OpenUI 的组件契约、受限词表、校验和回退思想，输出仍然是仓库现有的静态 MDX 组件。
