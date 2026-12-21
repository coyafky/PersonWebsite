---
title: "SEO-AEO Keyword Research Skill 拆解实践"
date: "2026-12-20"
summary: "以 seo-aeo-keyword-research 为第一个实践对象，复原它从触发到交付的执行节点，记录每个节点的输入、输出、工具依赖、判断分支、验证和失败处理。"
status: published
englishSummary: "A practical teardown of a real SKILL.md, using seo-aeo-keyword-research to map triggers, data shapes, execution branches, dependencies, validation, and maintenance boundaries."
contribution: analysis
origin: "sickn33/agentic-awesome-skills"
sourceUrl: "https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/seo-aeo-keyword-research/SKILL.md"
scenario: "Skill 设计 / SEO 与 AEO"
input: "一份公开 SKILL.md、一个主题、目标受众和业务目标"
process: "先读元数据，再按输入输出、步骤分支、依赖、验收和边界建立拆解表，最后用原文案例复盘"
output: "一套可复用的 Skill 拆解框架、SEO-AEO 案例地图和两张可编辑 draw.io 图"
contributionSummary: "我负责对公开原文做结构化分析、中文解释和可维护图示；上游作者保留原 Skill 的创作归属。"
changes:
  - "没有修改、复制或重新发布上游 SKILL.md"
  - "把原文的段落顺序转换成目标、数据、阶段、依赖、验证和边界六个检查面"
  - "补充两个可导入 diagrams.net 的 XML 源文件，图中信息与正文保持同源"
evidence:
  - "已核对 GitHub 公开原文的 frontmatter、五个步骤、两个示例、最佳实践、常见问题、关联 Skill、资源和限制"
  - "原文只给出示例中的搜索量与难度数字，没有提供当前可复现实测数据；本文将它们标为示例"
  - "原文要求用 Ahrefs 或 Semrush 等实时工具复核搜索量和难度，本文不替代该复核"
tags:
  - "AI Skill"
  - "拆解"
  - "SEO"
  - "AEO"
  - "工作流"
lang: zh
updated: "2026-12-20"
relatedBlogPosts:
  - "2026-12-14-agent-skill-structure"
  - "2026-12-18-skill-development-lifecycle"
---

## Skill 是什么：可重复工作的 AI 节点

Skill 是一份给 Agent 使用的工作说明。它服务于稳定、重复、可以由 AI 协助完成的工作，把目标、输入、步骤、工具和验收写成可以复用的节点。一个节点解决一类清楚的问题，多个节点可以按顺序组合成更大的工作流。

它适合处理关键词研究、商品页生产、内容审校、图片 QA 这类重复任务。它不等于万能提示词，也不替代需要授权、实时数据或专业判断的环节。缺少关键输入时，节点应该暂停并提出一个必要问题，不能凭空补齐事实。

一次可复用的 Skill 通常有这些节点：触发判断、输入整理、核心处理、工具调用、质量检查、交付和失败重试。每个节点都应有明确的进入条件、产物和退出条件。这样才能判断它是否可以单独复用，也能知道它在组合流程中的责任。

## 报告范围：把真实 Skill 还原成可执行节点

一份 `SKILL.md` 看起来像提示词，实际承担的是运行契约。它要告诉 Agent 何时介入、需要哪些输入、按什么顺序做事、什么时候分支、怎样判断完成，以及哪些事情应该停下来交给人或外部工具。

本文只把“如何拆解 Skill”当作审阅工具，主体对象始终是 `seo-aeo-keyword-research`。下面六个问题用于检查这份真实 Skill 的执行契约。

## 六个检查面

### 1. 目标与触发条件

先从 frontmatter 和开头的概述中找两件事：Skill 解决什么任务，以及用户说出哪些意图时应该加载它。触发条件应该能和相邻 Skill 区分开。只写“帮助做 SEO”会让路由范围过大，写成“研究关键词、生成 AEO 问句、排序目标和检查关键词蚕食”就更可判断。

### 2. 输入、输出和数据形状

把输入写成可以交接的字段，而不是一句“提供主题”。至少记录主题、受众和业务目标。输出也要拆成结构：关键词分层、搜索意图、AEO 问句及回答格式、蚕食检查结果和内容地图。数据形状越清楚，后续 Skill 越容易消费结果。

### 3. 执行阶段与决策分支

按动词标出阶段，再找条件句和优先级。阶段回答“先做什么”，分支回答“什么情况下换路径”。如果没有显式分支，也要记录它的缺口。线性步骤可以画成流程图，条件和停止点则应成为图中的节点。

### 4. 工具依赖与外部资源

区分三类依赖：Skill 自己携带的文件，运行时调用的外部工具，以及仅供阅读的参考链接。依赖没有写清时，使用者会误以为示例数据就是实时数据，或误以为 Skill 内含关键词数据库。

### 5. 验证标准与失败处理

验收要落到可观察结果，例如 Tier 1 难度门槛、每次至少生成 5 个 AEO 问句、发现蚕食后给出页面归属。失败处理则回答缺什么就停在哪里。没有输入、权限或成功标准时，安全做法是澄清，而不是猜测。

### 6. 文件结构和维护边界

最后确认 Skill 是单文件，还是把脚本、参考资料和静态资源分层。维护边界包括上游来源、许可证、关联 Skill、可变数据和不应承担的任务。目录很小不代表边界很小。

## 把六个检查面变成执行架构

这张图把一次 Skill 调用拆成“匹配、准备、执行、核验、交付”五个阶段。六个检查面分布在阶段之间，帮助审阅者找到缺口。

[下载 Skill 执行架构图（draw.io 源文件）](/diagrams/skill-execution-architecture.drawio)

![Skill 执行架构图：从触发匹配到交付维护的七个节点](/images/skills/seo-aeo-keyword-research/skill-execution-architecture.webp)

```mermaid
flowchart LR
  A[用户意图] --> B{触发条件匹配}
  B -- 否 --> Z[交给其他能力或澄清]
  B -- 是 --> C[收集输入与确认数据形状]
  C --> D[按阶段执行与处理分支]
  D --> E[调用工具或读取外部资源]
  E --> F[验证输出与失败处理]
  F --> G[交付结果并记录维护边界]
```

图：先判断是否该用，再执行步骤。验证和边界属于交付的一部分，不是事后补充。

## 完整案例：seo-aeo-keyword-research

本文分析的对象是 `sickn33/agentic-awesome-skills` 仓库中的 `skills/seo-aeo-keyword-research/SKILL.md`。原文 frontmatter 将名称写作 `seo-aeo-keyword-research`，描述它会研究并排序 SEO 关键词和 AEO 问句，并触发于找关键词、研究搜索词或制定关键词策略等请求。原文还标记了 `safe` 风险、`community` 来源和 `2026-04-01` 的加入日期。

来源：[sickn33/agentic-awesome-skills 的原始 SKILL.md](https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/seo-aeo-keyword-research/SKILL.md)。本文是解析记录，没有修改上游文件。

### 原文结构对照

| 原文部分 | 在执行契约中的作用 | 审阅时要问 |
| --- | --- | --- |
| frontmatter | 路由名片与触发条件 | 何时加载，风险和来源是否清楚 |
| Overview | 目标和结果边界 | 是否说明输入能产生哪些输出 |
| When to Use | 触发场景清单 | 与相邻 SEO Skill 如何区分 |
| How It Works | 五阶段主流程 | 每一步的输入和产物是什么 |
| Examples | 输出形状示例 | 哪些数字只是示例，不能当实时数据 |
| Best Practices | 优先级与禁忌 | 规则能否转成验收项 |
| Common Pitfalls | 失败模式和修正 | 是否有明确的处理动作 |
| Related Skills / Resources | 组合与外部依赖 | 依赖是否可访问，版本是否可能变化 |
| Limitations | 停止条件 | 缺输入时是否会澄清，是否避免过度承诺 |

### 输入和输出的数据形状

原文的最小输入是一个主题。两个示例又补出了 `audience` 和 `goal`。因此可以把一次调用记录为：

```text
input = {
  topic: string,
  audience?: string,
  goal?: "convert" | "all" | string
}
```

原文预期的结果不是一串关键词，而是一组可继续生产内容的对象：关键词按 Tier 1、Tier 2、Tier 3 分层，并附搜索意图；AEO 关键词是问题句，附建议回答格式；蚕食检查指出可能争夺同一流量的词，并给出页面归属；内容地图则安排页面类型和生产顺序。

```text
output = {
  tiers: [{ keyword, difficulty, intent }],
  aeo: [{ question, answerFormat }],
  cannibalization: [{ keywords, pageOwnership }],
  contentMap: [{ contentType, target, order }]
}
```

这是对原文的结构化解释，不是上游声明的 JSON 接口。真实执行时仍需要由使用者决定字段名和表格格式。

### 五个执行阶段

1. **提取种子词。** 从主题中找 3～5 个核心词，也补充受众实际使用的相邻词。
2. **扩展并分层。** Tier 1 是低到中等难度，优先目标；Tier 2 是中等难度，等基础内容上线后推进；Tier 3 是高难度的长期目标。
3. **生成 AEO 问句。** 为每个问句指定回答形式，例如定义句、编号步骤、对比表或直接数字。
4. **检查关键词蚕食。** 标记相近到可能分散流量的关键词，并建议哪一个页面负责哪一个词。
5. **建立内容地图。** 为 Tier 1 和 Tier 2 关键词安排内容类型与生产顺序。

这五步有一个重要的顺序关系：先建立关键词空间，再排序，之后补 AEO 需求，最后才决定页面归属和生产顺序。蚕食检查位于内容地图之前，说明页面规划应建立在冲突已经暴露的前提上。

### 规则如何变成验证项

原文的最佳实践和常见问题可以转成以下检查表：

| 原文规则 | 可观察的验收项 | 失败处理 |
| --- | --- | --- |
| Tier 1 先做 | 输出中存在 Tier 1，并排在长期目标之前 | 没有分层时回到排序阶段 |
| 难度低于 45 才适合 Tier 1 | 每个 Tier 1 记录难度，低于 45 的规则由执行者复核 | 超过门槛就降级或说明理由 |
| 每次至少 5 个 AEO 关键词 | AEO 区块至少有 5 个问题句 | 不足时继续扩展，而不是用普通关键词填充 |
| 指定回答格式 | 每个问题有定义句、步骤、表格或数字等格式 | 缺格式时不能进入内容生产 |
| 避免关键词蚕食 | 相近词对页面归属有结论 | 无法判断时停下来要求页面上下文 |
| 实时工具复核 | Ahrefs、Semrush 等工具完成量级和难度核验 | 工具不可用时标注未验证，不能把示例数字当事实 |

原文的两个示例分别用“remote project management software”和“automated budgeting app”展示了 Tier 1、AEO 问句与内容地图的组合。示例里的搜索量和难度数字用于说明格式，本文不把它们当成当前市场数据。

## 工具依赖和维护边界

这个 Skill 本身是单个 `SKILL.md`，没有随附 `scripts/`、`references/` 或 `assets/` 目录。它链接了 SEO-AEO Engine 仓库和完整关键词研究 Skill，也建议使用 Ahrefs 或 Semrush 做实时校验。由此可以得出三个边界：

- 它负责研究框架、排序逻辑和交付结构，不提供搜索引擎数据接口。
- 它能建议内容地图，不能替项目自动发布页面、验证排名或保证 AI 引用。
- 关联 Skill 说明了后续组合方向，但没有把下游执行假装包含在当前 Skill 中。

[下载 Skill 文件路线图（draw.io 源文件）](/diagrams/skill-file-roadmap.drawio)

![Skill 文件路线图：SKILL.md 与可选目录的职责边界](/images/skills/seo-aeo-keyword-research/skill-file-roadmap.webp)

## 第二个案例：电商产品页生产 Skill 的节点设计

为了比较不同领域的拆解方式，我又核对了 [ecommerce-product-page-production-skill 的原始 SKILL.md](https://github.com/T-Chen-CN/ecommerce-product-page-production-skill/blob/main/SKILL.md)。它的目标是把商品事实转成完整的电商产品页生产包，而不是只写一段 listing 文案。

原文把节点写得很清楚。第一步接收商品事实、假设和缺口。第二步产出适配平台的文案与策略。第三步规划 9 张图片并生成 image-provider-gateway 请求。第四步在用户确认后执行生图或编辑。第五步做 QA、交付成功资产，并只对失败或明确要求的槽位重试。

这份 Skill 的价值在于节点之间的责任分离：输入节点不伪造商品事实，策略节点不越权生成资产，生成节点不代替 QA，交付节点也不把失败批次当成功结果。它还通过 `references/AGENT_WORKFLOW.md`、`IMAGE_PRODUCTION.md`、`OUTPUT_SCHEMA.md`、`QA_MAPPING.md` 和 `REFERENCE_IMAGE_POLICY.md` 把长流程拆到按需读取的文件里。

| 节点 | 解决的问题 | 产物或停止条件 |
| --- | --- | --- |
| Intake | 收齐商品事实，标出缺口 | 缺失信息阻断安全生产时只问一个必要问题 |
| Copy and strategy | 让文案适配平台和目标 | 平台化文案与策略 |
| Image plan | 把页面需求拆成图片槽位 | 默认 9 个槽位和网关请求 |
| Generate or edit | 执行图片生产，保护参考图身份 | 成功资产，或记录失败槽位 |
| QA and delivery | 验证、交付并处理重试 | 只重试失败或明确要求的槽位 |

这个案例说明“节点”不是文章里的小标题。节点必须能交接数据，能说清失败条件，也要能在另一个工作流中被重新组合。原文地址保留在上面的链接中，本文没有复制其完整正文或参考文件。

## 案例结论：这个 Skill 的可复用边界

对这份 Skill 的拆解显示，它最稳定的价值是把关键词研究组织成可交接的生产前置节点。它负责从主题到关键词层级、AEO 问句、蚕食判断和内容地图，不能替代实时数据核验、页面发布或排名保证。

如果后续把它接入内容生产工作流，下一节点可以消费它的 Tier 1/Tier 2 关键词和页面归属结果。实时工具不可用、页面上下文不足或成功标准缺失时，应停在验证节点并标注未完成。

## 关联阅读

- [Agent Skill 的结构：一块招牌、一本手册、三个仓库](/blog/2026-12-14-agent-skill-structure/)
- [AI Skill 开发生命周期：先完成真实任务，再封装和迭代](/blog/2026-12-18-skill-development-lifecycle/)
