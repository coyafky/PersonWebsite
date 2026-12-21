---
name: blog-mdx-enricher
description: "通读 PersonalWebsite 的一篇现有博客，找出真正值得可视化的少数位置，并优先用已注册的 MDX 组件或 Markdown 结构降低阅读负担。用于审阅文章哪里适合加 Callout、Tabs、Accordion、CodeTabs、FileTree、Terminal、Mermaid、GitHubCard、LinkPreview、ImageCaptionGrid、ImageTextList，或把候选方案落进 MDX。"
---

# Blog MDX Enricher

这篇文章的职责是**增强已有文章的视觉解释**，不是重写文章、生成新观点、改封面或替换 AI 生图。先出候选审计，再在用户明确要求时应用到 MDX。

## 开始前读这些

以下路径都相对于 PersonalWebsite 项目根：

- `docs/agent/content-style-guide.md`，尤其是第 7 节图例规范。
- `docs/agent/mdx-components.md`，组件契约与按阅读问题选择的权威说明。
- `components/mdx/mdx-components.ts`，实际注册表。
- `lib/mdx-authoring.ts`，允许的组件与静态属性校验。
- 目标文章 `content/blog/<文件名>.mdx` 的完整 frontmatter、正文、已有组件、图片、表格和代码块。
- 准备使用没有完整 schema 的组件时，先读对应组件源码；不要猜属性。

`references/component-matrix.md` 是决策速查，`references/audit-template.md` 是审计输出格式，`references/openui-notes.md` 记录方法来源和边界。文档与实现冲突时以实现为准，并在审计里标注。

## 工作模式

- **audit（默认）**：只输出候选审计、推荐组件、插入或替换位置和理由。不改文件。
- **apply**：只有用户明确要求应用时才编辑目标 MDX。只应用已确认的块，不改文章事实、论点、链接和 frontmatter。

## 工作流

### 1. 完整阅读并标记关系密集段

读完文章，不要只看标题选组件。逐节记录：

| 位置 | 读者要回答的问题 | 关系类型 | 现在的表达 | 候选组件 | 预期阅读收益 |
|---|---|---|---|---|---|

关系类型按 `references/component-matrix.md` 判断。已有图片、表格、列表或组件已经解决同一阅读问题时，标记为保持原样，不重复叠加。

### 2. 过滤候选

一个候选只有同时满足以下条件才保留：

- 只用当前文字，读者需要回看、比较或在脑中重建关系；
- 它服务于文章的重要论点或关键理解步骤；
- 组件能减少阅读负担，而不是装饰或重复正文；
- 关系仍然由正文文字完整表达，视觉不是唯一载体。

默认每篇只保留最高价值的 1～3 个候选；没有合格候选时输出 0 个，并说明原因。不要为了展示组件数量而硬凑。

### 3. 选择组件或保持正文

按 `references/component-matrix.md` 选择。优先复用本站现有组件和 Markdown：

- 证据边界、限制、危险提醒：`Callout`
- 并行方案、视角或版本：`Tabs` + `Tab`
- 非核心补充或可展开细节：`Accordion`
- 同一示例的多语言或前后代码：`CodeTabs`
- 真实目录职责：`FileTree`
- 命令与输出：`Terminal`
- 真实流程、分支、状态、层级或时序：Mermaid 围栏，或 `Mermaid`
- 一组带说明的并列图片：`ImageCaptionGrid` + `ImageCaptionItem`
- 图片与解释列表：`ImageTextList` + `ImageTextItem`
- 已核验外部 GitHub 项目的静态快照：`GitHubCard`
- 已核验外部资料的标题、用途和来源上下文：`LinkPreview`
- 普通对比数据：Markdown 表格
- 简单先后步骤：有序或无序列表

### 4. 输出审计或应用

**audit** 使用 `references/audit-template.md`，至少包含：

- 文章路径和一句话总体判断；
- 1～3 个选中位置，每个给出标题锚点、读者问题、关系类型、推荐组件、当前表达、为什么值得改、插入或替换位置、可直接参考的 MDX 片段、风险与验证点；
- 明确列出“保持原样”的重要关系；
- 仍不确定或需要作者确认的内容。

**apply** 时：

- 组件前后留空行，正文标题从 `##` 开始，不写 `import`、`export`、事件处理器或任意 JavaScript。
- 只使用注册组件和静态字符串、布尔值、数组、对象属性；不编造外部链接、GitHub stars、事实、数字或图片路径。
- 保留已有组件；除非审计明确建议并获确认，不要替换或删除。
- 将现有正文改写为组件只做结构搬移时，不改变原意、限定条件和来源。

## 验收与限制

**apply** 后必须运行：

```bash
npm run mdx:check -- content/blog/<文件名>.mdx
npm run typecheck
npm run lint
npm run test
npm run content:audit
npm run build
```

涉及 Mermaid 或交互组件时，再用真实浏览器检查桌面端与移动端：实际 SVG 生成成功、无 `.mermaid-error`、无横向溢出、键盘焦点到达、无新增控制台错误。只用源码回退或 `mdx:check` 通过不能声称为浏览器渲染通过。

如果无法运行某项检查或缺少事实依据，直接在交付中标注限制。

## 边界

不把 OpenUI 运行时装进静态博客。只借用它的组件契约、受限词表、校验和可回退思路，见 `references/openui-notes.md`。
