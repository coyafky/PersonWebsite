---
title: "Ecommerce Product Page Production Skill 拆解实践"
date: "2026-12-20"
summary: "以 ecommerce-product-page-production 为案例，拆解它如何把商品事实、平台文案、9 张图片计划、生成请求、QA 和交付重试组织成完整产品页生产包。"
status: published
englishSummary: "A teardown of ecommerce-product-page-production, from product facts to platform copy, image plans, QA, delivery, and targeted retries."
contribution: analysis
origin: "T-Chen-CN/ecommerce-product-page-production-skill"
sourceUrl: "https://github.com/T-Chen-CN/ecommerce-product-page-production-skill/blob/main/SKILL.md"
scenario: "电商产品页生产 / 图片工作流"
input: "商品事实、平台要求、参考图和交付渠道"
process: "按 Intake、文案策略、图片计划、生成编辑、QA 交付五个节点解析原文"
output: "产品页文案、9 槽位图片生产计划、生成请求、QA 结果和交付重试记录"
contributionSummary: "我负责对公开 SKILL.md 做节点级解析并制作可维护图示；原始 Skill 及其参考文件归属上游作者。"
changes:
  - "没有修改或重新发布上游 SKILL.md"
  - "把原文工作流改写成节点、数据交接、分支和验收表"
  - "为本案例单独制作执行架构图和文件路线图"
evidence:
  - "已核对原文的用途边界、五步工作流、五份 references、操作说明和失败重试规则"
  - "原文要求不编造商品事实，缺失数据阻断安全生产时只问一个必要问题"
  - "原文默认 9 个图片槽位，并区分 edit 与 generate 的身份风险"
tags:
  - "AI Skill"
  - "电商"
  - "产品页"
  - "图片生产"
  - "工作流"
lang: zh
updated: "2026-12-20"
---

## 它解决什么问题

电商产品页生产经常被拆成几条互相脱节的任务：有人写 listing 文案，有人规划图片，有人调用生图服务，还有人负责验收和交付。缺少统一入口时，商品事实容易被补写，图片槽位容易漏项，失败图片也可能被当成成功结果发送出去。

`ecommerce-product-page-production` 的目标，是把这些重复工作组织成一个完整的产品页生产包。它服务于“规划、生成、QA 和交付完整产品页”，不把能力缩成单纯的商品文案生成。

原文地址：[T-Chen-CN/ecommerce-product-page-production-skill 的 SKILL.md](https://github.com/T-Chen-CN/ecommerce-product-page-production-skill/blob/main/SKILL.md)。本文只做结构化解析，没有修改上游文件。

## 五个执行节点

### 1. Intake：接收事实和缺口

这个节点收集商品事实、平台上下文、参考图和缺失信息。它的职责是建立可信输入，不是替用户补齐规格。

- 输入：产品事实、平台或渠道要求、已有参考图、交付约束。
- 输出：可生产的事实清单、假设标记和阻断项。
- 工具依赖：读取工作流参考文件，必要时使用渠道信息。
- 判断分支：缺失数据会阻断安全生产时，只提出一个简洁问题；不阻断时继续并明确假设。
- 验证与失败处理：任何未核实的商品事实都不能进入最终交付。无法确认时停在 Intake。

### 2. Copy and strategy：平台化文案与策略

这个节点把可信事实转成平台需要的标题、卖点、描述和内容策略。它解决“文案与图片各写各的”问题，让后续图片计划能跟着页面目标走。

- 输入：已确认的商品事实、目标平台和受众。
- 输出：平台适配文案与生产策略。
- 工具依赖：`references/OUTPUT_SCHEMA.md` 规定结构，`AGENT_WORKFLOW.md` 规定流程上下文。
- 判断分支：只有文案需求时，应优先使用 listing-focused Skill；完整产品页生产才进入后续节点。
- 验证与失败处理：检查文案是否超出事实边界，若平台要求与事实冲突，回到 Intake 澄清。

### 3. Image plan：图片槽位与网关请求

原文默认规划 9 个图片槽位。节点职责是确定每张图解决的页面任务，并生成 image-provider-gateway 可消费的请求，而不是直接假设图片已经存在。

- 输入：商品事实、页面策略、参考图政策和平台展示要求。
- 输出：图片槽位清单、每槽位的生成或编辑请求。
- 工具依赖：`IMAGE_PRODUCTION.md`、`REFERENCE_IMAGE_POLICY.md` 和图片提供方网关。
- 判断分支：需要保持提供的产品身份时使用 `edit`，身份风险低时才使用 `generate`；槽位数量默认 9 个，用户另有要求时才调整。
- 验证与失败处理：槽位必须有明确用途和请求参数，缺少身份约束时不能进入批量生成。

### 4. Generate or edit：执行生产批次

这个节点执行图片生成或编辑。它不负责重新解释商品事实，也不把失败批次伪装成成功。参考图身份需要保留时，优先编辑流程。

- 输入：已确认的图片请求、参考图和生成模式。
- 输出：按槽位归档的成功资产与失败记录。
- 工具依赖：image-provider-gateway，必要时使用 Feishu 媒体恢复和交付通道说明。
- 判断分支：`edit` 用于保持参考产品身份，`generate` 只用于身份风险低的情况。
- 验证与失败处理：记录每个槽位状态。只重试失败或用户明确要求的槽位，不重复覆盖已成功资产。

### 5. QA and delivery：验收、交付和定向重试

最后一个节点把生产结果映射到 QA 预设，交付成功资产，并处理失败槽位。它解决“生成完成等于交付完成”的误判。

- 输入：成功与失败资产、QA 映射、交付渠道。
- 输出：QA 结果、成功资产交付、失败槽位重试计划。
- 工具依赖：`QA_MAPPING.md`、`AGENT_WORKFLOW.md` 和 Feishu 或其他聊天渠道。
- 判断分支：成功图片立即交付；只有失败或明确要求的槽位进入重试；可用时采用单卡多图，否则按顺序回退交付。
- 验证与失败处理：交付前确认资产状态、槽位归属和渠道结果。失败只保留在失败清单，不混入成功交付。

## 节点之间的数据交接

这份 Skill 的关键不在于“会生图”，而在于每个节点都有交接物。商品事实进入策略，策略进入槽位计划，槽位计划进入网关请求，生产结果进入 QA，QA 再决定交付或定向重试。

[下载执行架构图（draw.io 源文件）](/diagrams/ecommerce-product-page-execution.drawio)

![Ecommerce Product Page Production Skill 执行架构图](/images/skills/ecommerce-product-page-production/ecommerce-product-page-execution.webp)

```mermaid
flowchart LR
  A[商品事实与缺口] --> B[Intake]
  B --> C[平台文案与策略]
  C --> D[9 槽位图片计划]
  D --> E[generate 或 edit]
  E --> F[QA 映射]
  F --> G{成功？}
  G -- 是 --> H[交付成功资产]
  G -- 否 --> I[只重试失败槽位]
  I --> E
```

图：每个节点都产出下一节点需要的结构，失败从 QA 返回到生成节点，不回滚已成功的资产。

## 文件路线和维护边界

原文的 `SKILL.md` 负责触发条件、节点顺序、操作约束和停止条件。长流程放在 `references/`，避免把每次都要读的路由说明和按需资料混在一起。

- `references/AGENT_WORKFLOW.md` 负责端到端流程、Feishu 通道说明和重试处理。
- `references/IMAGE_PRODUCTION.md` 负责图片计划与生产指导。
- `references/OUTPUT_SCHEMA.md` 负责结构化输出格式。
- `references/QA_MAPPING.md` 负责 QA 预设与验证映射。
- `references/REFERENCE_IMAGE_POLICY.md` 负责参考图处理和身份保持。

这个 Skill 不提供商品事实数据库，也不保证平台排名或图片一定通过业务审核。动态数据、渠道权限和最终专业判断属于运行时边界。

[下载文件路线图（draw.io 源文件）](/diagrams/ecommerce-product-page-file-roadmap.drawio)

![Ecommerce Product Page Production Skill 文件路线图](/images/skills/ecommerce-product-page-production/ecommerce-product-page-file-roadmap.webp)

## 案例结论

这份 Skill 把电商产品页生产拆成五个可交接节点。它的安全边界有三条：不编造商品事实，参考图身份需要保持时走编辑流程，失败图片只做定向重试。这样，生图能力就被放进一个可以 QA、交付和复用的生产流程里。
