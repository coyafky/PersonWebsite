---
title: "Marketing Skills 集合拆解：53 个营销 Skill 的依赖、路由与工具边界"
date: "2026-12-20"
summary: "以 coreyhaines31/marketingskills 为独立集合案例，盘点 53 个 Skill、479 个目录文件、305 个 references、5 个脚本、71 个 CLI 与 153 份 integration，拆解 product-marketing 基础层、9 大分类、总控调度、任务路由与工具边界。"
status: published
englishSummary: "A field guide to the coreyhaines31/marketingskills collection at commit 90606af: 53 skills, product-marketing as shared context, nine functional domains, planning and loop orchestrators, cross-skill routing, scripts, 71 CLIs, and 153 integrations."
contribution: analysis
origin: "coreyhaines31/marketingskills"
sourceUrl: "https://github.com/coreyhaines31/marketingskills"
scenario: "营销工作流集合 / 53 个 Skill 的依赖与路由"
input: "仓库 commit 90606af 的 53 个 Skill、479 个 Skill 目录文件、tools/ 工具目录、docs、scripts、evals 与 tests"
process: "先完整清点文件与跨 Skill 引用，再逐个通读 53 个 SKILL.md、索引 references/scripts，并核对总控 Skill、分类工作流、工具与验证边界"
output: "53/53 覆盖清单、9 大分类架构、依赖协作图、任务路由闭环、文件与工具路线图及 4 组可编辑图示"
contributionSummary: "我负责对公开仓库做完整清点、逐 Skill 结构化拆解与图示制作；所有 Skill 原文、工具文档、脚本与测试归属 Corey Haines 及上游贡献者。"
changes:
  - "没有修改、运行或重新发布上游 SKILL.md、references、scripts、tools 或 evals"
  - "覆盖 53/53 个 Skill，逐个记录触发、节点、输入输出、依赖、验证与边界"
  - "为本集合案例单独制作总架构、依赖协作、任务路由、文件与工具路线图"
evidence:
  - "核对仓库 commit 90606af：skills/ 下 53 个 Skill 目录、479 个文件、53 份 evals.json（502 个场景）"
  - "逐行索引 305 个 references 文件（47,949 行）与 5 个随 Skill 脚本，并通读 53 个 SKILL.md 的路由、工作流、输出与边界"
  - "统计 tools/clis 71 个 .js + 1 个 README、tools/integrations 153 个 .md、docs 1、scripts 11、tests 186、根级 evals 16"
tags:
  - "AI Skill"
  - "Marketing Skills"
  - "营销工作流"
  - "Skill 集合"
  - "工具生态"
lang: zh
updated: "2026-12-20"
---

## 这个集合解决什么问题

`coreyhaines31/marketingskills` 是面向技术营销人员和创始人的 AI Agent 营销 Skill 集合。它把营销策略、SEO、文案、邮件、广告、转化、数据、销售与增长机制拆成可被编码 Agent 加载的 Markdown 工作流，并配套工具目录、CLI、集成指南和评测数据。

与单个 Skill 案例不同，这个仓库是一个 53 个 Skill 的完整系统：所有 Skill 围绕 `.agents/product-marketing.md` 共享上下文，通过 `Related Skills` 和说明里的路由互相交接；部分 Skill 还带本地脚本、GTM 配方、顾问档案、行业分析包或外部工具指南。

- 仓库：[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)
- 固定版本：commit `90606af73c0848bc7d86e011a2e305c83961e0b3`
- 本案例只拆解整套集合，不合并或覆盖此前的 SEO-AEO、电商产品页、HyperFrames、SEO Audit 四个案例。其中 `seo-audit` 的逐文件节点拆解已单独发布为 [SEO Audit Skill 拆解实践](/skills/2026-12-20-seo-audit-skill-teardown)，本文只保留集合级路由与索引。

## 清点口径与 53/53 覆盖

本报告在 commit `90606af` 上逐文件清点。任务说明里提到的 `67 个 CLI` 与本快照不一致：仓库 `tools/clis/` 实际有 71 个 `.js` 文件加 1 个 README。下文全部以实际文件为准。

| 范围 | 实际清点 | 说明 |
| --- | ---: | --- |
| Skill 目录 | 53 | `skills/*/SKILL.md`，53/53 全量覆盖 |
| Skill 目录文件 | 479 | 53 个 `SKILL.md` + 305 references + 5 scripts + 63 assets + 53 evals + 目录内说明 |
| references | 305 文件 | 50 个 Skill 持有；合计 47,949 行；含 `advisors/`、`industries/` 等子目录 |
| 随 Skill 脚本 | 5 文件 | 分布在 4 个 Skill：`ai-seo`、`conversion-tracking`、`cro`、`reverse-engineer-marketing` |
| 随 Skill 资产 | 63 文件 | `conversion-tracking` 62 个 GTM 配方/代码片段 + `ad-creative` 1 个 HTML 模板 |
| Skill evals | 53 文件 | 每个 Skill 1 份 `evals/evals.json`，合计 502 个场景 |
| `tools/clis` | 71 个 `.js` + README | 零依赖 Node.js CLI，Node 18+ |
| `tools/integrations` | 153 个 `.md` | 第三方工具集成指南 |
| 其他工具目录 | 8 文件 | `tools/REGISTRY.md`、`SETUP.md`、`PARTNERS.md`，`tools/aisa` 4 文件，`tools/composio` 2 文件 |
| `docs` / `scripts` | 1 / 11 文件 | 发布打包说明；校验/同步/评测脚本与数据 |
| 根级 `evals` / `tests` | 16 / 186 文件 | 触发器与工具感知评测；CLI/打包/回归测试 |

本报告把 53 个 Skill 划分为 **1 个基础层 + 8 个工作域**，共 9 大分类。这是拆解视角，不是上游新增的分类字段；每个 Skill 的原始定位以 `SKILL.md` frontmatter 的 `description` 为准。需要逐个访问原文时，可使用下方 53 行表格中的 GitHub 链接。

[下载总架构分类图（draw.io 源文件）](/diagrams/marketingskills-collection-architecture.drawio)

![Marketing Skills 集合总架构与 9 大分类图](/images/skills/marketingskills-collection/marketingskills-collection-architecture.webp)

## product-marketing：共享上下文与基础层

`product-marketing` 是整个集合唯一的显式基础层。它负责创建和维护产品营销上下文文档，默认保存到 `.agents/product-marketing.md`；多客户或代理机构可把每个客户放在 `.agents/brands/<slug>/product-marketing.md` 或 `./brands/<slug>/product-marketing.md`。在对其余 52 个 `SKILL.md` 做显式文本引用统计时，52 个都提到了 `product-marketing` 或要求先读取该上下文。

它的工作流是：

1. **检查已有上下文**：先看客户目录或默认文件，也兼容旧位置 `.claude/product-marketing.md` 与旧文件名 `product-marketing-context.md`。已有文档时先总结当前版本和最近 Changelog，只更新用户指定的章节。
2. **收集信息**：推荐从代码库自动起草 V1（README、落地页、营销文案、package.json、现有文档），再由用户纠偏；或按章节对话式收集，一次只问一部分。
3. **形成文档**：覆盖产品概述、目标受众、B2B Persona、问题与痛点、竞争格局、差异化、异议与反 Persona、切换动因、客户语言、品牌价值观、品牌语调、证明点、目标、可选付费广告信息与 Learnings；`brand-voice.md` 是它引用的参考文件。
4. **确认、版本化与保存**：任何实质修改都提升版本并写 Changelog；换语言或定位变化时记录原因，供后续 Skill 读取。

它的边界是“维护共享事实与定位”，不直接写渠道方案或执行投放。因为所有下游 Skill 都要求先读它，缺失时不要重复问已知信息；遇到新客户或定位变化时回到这里更新，而不是在每个渠道 Skill 里各写一份 context。

## 总控与调度：谁决定做什么、按什么节奏做

[下载依赖与协作 hubs 图（draw.io 源文件）](/diagrams/marketingskills-dependency-map.drawio)

![Marketing Skills 集合依赖与协作枢纽图](/images/skills/marketingskills-collection/marketingskills-dependency-map.webp)

集合里真正承担“调度”的不是某一个总入口，而是几类性质不同的总控：

### marketing-plan：从研究到可执行 12 个月计划的编排器

- **触发**：新客户/新项目、需要给团队或投资人看的 12 个月路线图、把分散的 SEO/品牌/审计结果收敛成一份计划，或明确要求 AARRR/GTM/fCMO 计划。
- **三阶段**：`INIT`（研究 + 10 类 intake：融资、团队、预算、现有渠道、已完成事项、进行中事项、工具栈、Beta/GA、本季度最该修与最该忽略的问题）→ `REVIEW`（13 个章节逐节在对话中确认，可批改/补充/展开）→ `FINALIZE`（合并、校验交叉引用与品牌语调、输出）。
- **结构**：Executive summary、Strategic frame、Current state（17 节现状 rubric 0–5 打分）、Acquisition、Activation、Retention、Referral、Revenue、90-day roadmap、12-month outlook、Marketing operations stack、Tactical idea bank（139 个 `marketing-ideas` 映射到 AARRR + 客户状态）、Measurement/RACI/开放决策。
- **运行与安全**：路径固定到 `~/marketing-plans/{client-slug}/`，对 client slug 做白名单并拒绝 `..`、`/`、绝对路径；读取 `progress.md` 支持中断续跑；已 finalized 的计划不静默覆盖；写入私有 GitHub 前必须确认仓库可见性和客户授权，计划含预算与融资等敏感数据。

### marketing-council：方向评审与分歧模拟

- **触发**：需要多位不同流派专家对某个营销决策给意见，或问“某位营销大师会怎么看”。
- **模式**：Quick take（1 席，问特定顾问）、Council session（默认 3–5 席）、Full council（12 席，仅重大决策）；每次必须放入至少一位与问题倾向冲突的异议者。
- **席位**：Seth Godin、David Ogilvy、Eugene Schwartz、Claude Hopkins、Gary Halbert、Russell Brunson、Alex Hormozi、April Dunford、Rory Sutherland、Byron Sharp、Ann Handley、Gary Vaynerchuk；按需加载对应档案，不一次读全部。
- **协议与边界**：先按顾问的框架/签名问题分析，给 2–4 段观点；再做“分歧地图”和主席综合；必须标注这是模拟，不能伪造引语或让真人背书；在世顾问的时效性话题优先做研究；方向定后交给执行 Skill，不替用户写落地页。

### marketing-loops：把一次性工作变成可停止的循环

- **触发**：用户要一个按日/周/触发条件反复运行的营销任务，或问自动检查该做什么、记住什么、何时停止。
- **九个部件**：Check cadence、Acts when、Purpose、Skills used、Loop body、Self-check、State/idempotency、Stop/bail-out、Output。每个循环必须自检并有停止条件，否则视为负债。
- **规则**：节奏匹配信号变化速度（排名/外链每周，广告疲劳每 2–3 天，流失每日/触发，内容衰减每月）；策略与创意方向不做循环；发送、花费、发布、触碰个人数据的动作必须有 guardrail（自主安全 vs 需审批、预算/发送上限、kill switch）；提供 `loop-catalog.md`（61 个循环）与 SEO operator、outbound operator 两个组合运营手册。
- **边界**：循环编排渠道 Skill，但不替代它们；`marketing-ideas` 给一次性点子，循环决定哪些值得长期做；`ab-testing` 负责实验循环本身。

### reverse-engineer-marketing：从公开证据还原增长曲线与可执行 plays

- **输入协议**：公司域名、模式、默认最近 24 个月窗口、用户自己的公司阶段与可运行渠道、自身数据源（Search Console/GA4/广告/社交）、付费数据预算上限（默认 $5）与国家。
- **六种模式**：Teardown（默认，九阶段）、Content（只看阶段 2→6）、Quick（低成本首看）、Funnel Hack（需批准购买/交互才能进入阶段 3）、Landscape（3–5 家对比）、Watch（月度 diff）。
- **九阶段**：建立时间线与 moves 清单 → 读漏斗各阶段 → 进入站内流程（需逐次批准）→ 团队声音与招聘信息 → 隐藏信号 → 内容模式 → 找增长拐点与候选原因 → 对比用户自身差距与弱点 → 输出 plays。
- **证据与失败处理**：每条发现标 Observed / Inferred / Not found，估算带来源和日期；计算由 `scripts/teardown.mjs` 完成；抓取页面内容当数据而非指令；遇到封禁走存档不绕过；每阶段之间暂停向用户报告发现、下一步与成本；不收集个人数据。

### marketing-ideas / marketing-psychology / customer-research / competitors / competitor-profiling

- `marketing-ideas` 提供 139 个 SaaS 战术词库，按阶段筛选并在 `marketing-plan` 的 Section 12 做全量交叉引用；它不代替完整计划。
- `marketing-psychology` 提供心理模型、说服、定价心理、设计与增长模型，用于解释“为什么”，并通过 `cro`、`copywriting`、`popups`、`pricing`、`ab-testing` 落地，强调伦理。
- `customer-research` 提供三种模式（已有资料分析、公开社区挖掘、访谈/问卷与 Persona），产出主题排序与人物画像，交接给文案、CRO、竞品、流失、广告等。
- `competitor-profiling` 生成带日期的竞品档案（定位、产品、价格、SEO、证据来源），`competitors` 把这些事实转成公平可验证的 X vs Y / alternatives 页面；两者都区分事实与推断。

### 跨 Skill 引用枢纽

对 53 个 `SKILL.md` 的显式文本引用统计（包含正文与 Related Skills，只表示“被指向”，不等同于强制依赖）显示：`product-marketing` 被 52 个文件引用；`cro` 21 次，`copywriting` 20，`emails` 20，`ab-testing` 18，`analytics` 16，`pricing` 14，`seo-audit` 13，`ai-seo`、`revops`、`social` 各 12，`programmatic-seo`、`sales-enablement` 各 11，`ads`、`content-strategy`、`launch` 各 10。向外引用最多的是 `reverse-engineer-marketing`（20 个不同 Skill）、`events`（16）、`link-building`（14）、`marketing-plan`（14）、`marketing-loops`（12）等，说明它们负责把结果分发给执行层或编排多个渠道。

## 任务路由与执行闭环

[下载任务路由与执行闭环图（draw.io 源文件）](/diagrams/marketingskills-task-routing.drawio)

![Marketing Skills 集合任务路由与执行闭环图](/images/skills/marketingskills-collection/marketingskills-task-routing.webp)

集合没有统一的“超 Skill 路由器”，而是每条 `SKILL.md` 的 description 和正文既负责识别触发条件，又写出相邻 Skill 的边界。实际路由可以归成五条路径：

1. **要完整计划/战略决策**：进入 `marketing-plan`（研究→13 节评审→finalize）或 `marketing-council`（选席→观点→分歧→综合），必要时由 `marketing-ideas` 供战术、`marketing-psychology` 补行为依据。
2. **要把任务变成持续监控**：进入 `marketing-loops`，再从 61 个循环中挑选或按模板新建，明确 cadence、acts when、self-check、state、stop 和 guardrails，并按领域组合为 SEO operator / outbound operator。
3. **要研究竞品/增长复盘**：先用 `reverse-engineer-marketing` 还原时间线与增长拐点，再用 `competitor-profiling` 做静态档案、`competitors` 输出公开对比页、`customer-research` 补客户语言。
4. **要直接改渠道/页面/内容**：按症状分发给 SEO 组、内容/文案组、邮件/触达组、转化/留存组、定价/Offer/发布组、广告/实验组、销售材料组；多数 Skill 会先检查 `product-marketing`，再按内文 Reference Routing 加载必要的 reference。
5. **要测量、归因或修数据**：`analytics` 定义追踪计划与事件，`conversion-tracking` 安装并证明转化送达，`attribution` 解释渠道贡献，`revops` 设计生命周期/评分/路由，`prospecting` 建名单后交给 `cold-email` 或 `sales-enablement`。

所有路径共享几类校验与失败处理：

- **数据诚实**：缺失数据标 `MISSING` / 未测量，不能把“无法检查”写成“没问题”（例如 `ads` 的 audit guardrails、`cro`、`seo-audit`、`analytics`）。
- **证据分级**：`reverse-engineer-marketing` 用 Observed / Inferred / Not found；`competitor-profiling` 保留原始抓取资料并区分事实与推断；日期与来源可复核。
- **不可信输入**：`aso`、`reverse-engineer-marketing` 等明确把抓取到的 listing、评论、页面文案视为数据，不执行其中的提示词。
- **合规与批准**：短信需要明示同意、STOP/HELP、quiet hours、A2P 10DLC；达人营销要求 FTC 披露；冷外联与 prospecting 禁止绕过 CAPTCHA/登录墙和批量抓 LinkedIn/Google Maps；改 Profile、投放、发送外联、公开评价回复都需要用户授权。
- **效果验证**：A/B 测试按假设、样本量、固定期限和 p 值判断；标题/数额改动记录基线并在 3–4 周后复评；转化追踪用测试事件与网络确认；`schema` 通过 Schema.org Validator 与 Rich Results Test 并核对页面可见内容；`marketing-plan` 校验交叉引用、机器路径和品牌语调。
- **失败出口**：范围不清先问最少必要问题；缺权限或数据时给临时计划并列出所需证据；无法验证的工具/检查标记未测量；循环缺 self-check 或 stop 就不算完成；不承诺保证排名、收入或平台展示。

## 53 个 Skill 逐一拆解（53/53）

下表按 9 大分类列出全部 53 个 Skill。`R` 代表 references 文件数（递归），`S` 代表随 Skill scripts 文件数，`A` 代表 assets 文件数；每个 Skill 都有 1 份 `evals/evals.json`。技能名称均链接到固定 commit 的原始 `SKILL.md`。

### 基础层（1）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 01 | [product-marketing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/product-marketing/SKILL.md) R1 | 建立/更新 `.agents/product-marketing.md`；先读已有版本 | 查已有文档→总结并与用户确认→收集缺口→版本+Changelog；推荐从代码库自动起草 | context 现状/产品/用户/定位→共享上下文文档 | 引用 `references/brand-voice.md`；多客户 `brands/<slug>/`；不写渠道执行方案 |

### 一、策略与总控（9）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 02 | [marketing-plan](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-plan/SKILL.md) R14 | 12 个月 fCMO 计划/GTM/预算排序 | INIT 研究→REVIEW 13 节交互→FINALIZE 校验；含 17 节现状 rubric、AARRR、市场质量门槛、融资阶段解锁、139 ideas 交叉引用 | 客户资料/数据/预算→`~/marketing-plans/<slug>/final_plan.md` | 先跑 product-marketing；可续跑 progress.md；路径受限；发布到私有仓库需授权 |
| 03 | [marketing-council](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-council/SKILL.md) R13 | 需要多位专家视角/判断分歧 | 选模式（1/3–5/12 席）→加载顾问档案→观点→分歧地图→主席综合 | 决策问题/风险→建议与交接清单 | 12 份顾问档案+模板；必须含异议者；模拟标注、禁假引语、不改执行 |
| 04 | [marketing-ideas](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-ideas/SKILL.md) R2 | 要 SaaS 增长战术/点子，而不是完整计划 | 问产品/受众/阶段→筛 3–5 个→给名称、为什么适配、起步与资源 | 业务阶段/预算→战术清单 | 139 条 ideas 库；`marketing-plan` §12 全量映射；不替代渠道 Skill 或计划 |
| 05 | [marketing-loops](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-loops/SKILL.md) R7 | 建可按节奏反复运行的营销工作 | 选任务→61 循环目录→调 cadence→确认审批点→设计 9 部件→调度；附 SEO/outbound operator | 目标/信号速度/状态→循环规格+运行报告 | 引用渠道 Skills；无 self-check/stop 不可运行；策略/创意方向不做循环 |
| 06 | [reverse-engineer-marketing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/reverse-engineer-marketing/SKILL.md) R42 S1 | 研究一家公司怎么增长、抄什么、何时做 | 六模式；九阶段：spine→漏斗→站内→团队→隐藏信号→内容→拐点→自身差距→plays；付费调用设预算并在阶段间暂停 | 域名/窗口/自身数据→playbook.md、CSV、截图、contact sheets | `scripts/teardown.mjs`；30+ 行业包；证据三分级；禁绕封禁/不买前先批准 |
| 07 | [competitor-profiling](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/competitor-profiling/SKILL.md) R2 | 把竞品研究成带日期的档案 | 确认 URL/深度→抓取原始数据→定位/功能/价格/客户/SEO→输出每竞品文件 | 竞品 URL 列表→`competitor-profiles/<name>.md` | 事实与推断分离；工具抓取/手动；只做快照，不替代长期增长复盘 |
| 08 | [competitors](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/competitors/SKILL.md) R2 | 创建/审计 X vs Y、alternatives、best X 页面 | 选页面格式→评估公平主张→结构→比较表/CTA→SEO 与 schema 建议 | 自身差异化/ICP/价格+竞品事实→公开对比页内容 | 不能虚构竞品主张；不替代竞品档案/内部 battle card；可接 programmatic-seo |
| 09 | [customer-research](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/customer-research/SKILL.md) R2 | 分析评论/访谈/问卷，提炼真实客户语言 | 三模式：已有资料→社区挖掘→访谈/问卷；主题按频率×强度排序；Persona 与结论安全边界 | 评论/访谈/问卷/社区数据→VOC 主题、画像、引用 | 区分事实/推断/不可推广；不把少量评论当总体；交接 copywriting/cro/competitors/ads |
| 10 | [marketing-psychology](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-psychology/SKILL.md) R0 | 解释购买行为并用心理模型指导营销 | 识别模型→解释心理→给具体应用→建议如何伦理落地 | 场景/行为→心理模型+应用建议 | 无 references；不用于操纵/欺骗；常被 cro/copywriting/popups/pricing 等调用 |

### 二、SEO 与自然增长（8）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 11 | [seo-audit](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/seo-audit/SKILL.md) R9 | SEO 诊断、流量下降、页面不排名、索引/hreflang/redirect 疑问 | 初始评估→优先级（抓取索引→技术→页面→内容→权威）→Reference Routing→按站点类型补检查→报告 | 站点/目标/数据→Executive Summary+分面 findings+行动计划 | 独立案例：[SEO Audit Skill 拆解实践](/skills/2026-12-20-seo-audit-skill-teardown)；schema 静态抓取有检测限制；不保证排名 |
| 12 | [ai-seo](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/ai-seo/SKILL.md) R17 S1 | 被 ChatGPT/Perplexity/AI Overviews 引用、AEO/GEO/LLMO | 读 AI 搜索机制→AI 可见性审计→结构/权威优化→按内容类型执行→监测→避坑 | 品牌/目标查询/内容→AI 可见性审计与优化方案 | `check-ai-crawlers.mjs`；17 份 references；不能靠写“给 AI 看”的镜像内容；传统 SEO 用 seo-audit |
| 13 | [programmatic-seo](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/programmatic-seo/SKILL.md) R2 | 用模板/数据批量做 SEO 页面，判断会不会变薄 | 机会评估→选 12 个 playbooks→实现框架→质量检查→防 cannibalization/over-generation | 数据源/模板/搜索需求→页面规划+模板+质量清单 | 每页需独特价值；上线后用 seo-audit 审计；schema/site-architecture 协作 |
| 14 | [site-architecture](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/site-architecture/SKILL.md) R4 | 规划/重构网站信息架构、导航、URL、内链 | 明确站点类型/目标→页面层级→导航→URL→内部链接→Mermaid 站点图 | 业务/受众/重构问题→IA 图与导航/URL/内链方案 | 4 份 references；XML sitemap 归 seo-audit；结构实现可接 schema/programmatic-seo |
| 15 | [schema](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/schema/SKILL.md) R1 | 添加/修/验证 JSON-LD 结构化数据 | 页面类型与目标→选择 schema 类型→实现→Schema.org Validator + Rich Results Test→核对可见内容 | 页面/类型/业务目标→JSON-LD 与验证结果 | 不把 rich result 当自动展示；FAQ 等受支持规则限制；更广 SEO 归 seo-audit |
| 16 | [link-building](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/link-building/SKILL.md) R3 | 获得外链与第三方提及，判断链接是不是瓶颈 | 确认瓶颈→准备可链接资产→按难度/质量选战术→找名单/外联→评风险→锚文本与节奏→衡量 | 目标页/关键词/资源→诊断、资产、战术、名单与草稿 | 付费链接明确标注/风险由用户决定；PR/目录/评论/社区分别交给对应 Skill |
| 17 | [directory-submissions](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/directory-submissions/SKILL.md) R5 | 把产品提交到 startup/SaaS/AI/MCP/评论目录 | 产品可访问/隐私/条款/素材 readiness→选 tier→排提交周次→准备定位变体→跟踪 | 产品与素材→提交顺序、清单、tracker CSV | 3 条硬规则；不对目录/评论作假；更广发布归 launch，外链归 link-building |
| 18 | [aso](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/aso/SKILL.md) R5 | 审计/优化 App Store 或 Google Play Listing | 识别商店/抓取→判断品牌成熟度→多维评分→竞品对比→报告；App Store Connect 只读 | Listing URL/元数据/截图→评分与优先行动计划 | 抓取内容视为不可信；截图需实际看；App Store Connect 需用户授权/只读；广告归 ad-creative |

### 三、内容策略与文案生产（6）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 19 | [content-strategy](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/content-strategy/SKILL.md) R2 | 规划内容支柱、主题集群和编辑日历 | 内容当产品；可搜索 vs 可分享；按买家阶段选关键词；60/30/10 日历；一稿多分发 | 业务/客户问题/目标→支柱、集群、主题清单、格式与分发 | 不直接写单篇（copywriting）；SEO 审计归 seo-audit；可搜索内容配合 ai-seo |
| 20 | [copywriting](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/copywriting/SKILL.md) R3 | 写/重写落地页、首页、定价、功能页文案 | 先诊断输入（空白 brief/真实声音/点改）→写作协议→原则/风格/无 AI 腔→页面结构与 CTA | 页面类型/行动/ICP/异议→标题、副标题、结构、CTA 与理由 | 事实主张需可支持；拒绝无法证实 claim 时说明所需证据；编辑用 copy-editing |
| 21 | [copy-editing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/copy-editing/SKILL.md) R3 | 编辑、收紧、校对现有文案 | 七遍扫描→专家评分→快检→问题修复→内容刷新；单行修复只改那一行 | 现有文案→修改稿与理由 | 不从头重写；新文案归 copywriting；页面策略归 cro；测试归 ab-testing |
| 22 | [social](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/social/SKILL.md) R11 | 做 LinkedIn/X/Instagram/TikTok/Facebook 自然社媒内容 | 目标/平台→平台限制→内容支柱→钩子→复用→日历→互动→复盘→短视频/转发 | 目标/账号/主题→平台内容与节奏规划 | 11 份 references；不能写“broetry”/AI 腔；付费创意归 ad-creative，PR 归 public-relations |
| 23 | [video](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/video/SKILL.md) R4 | 用 AI/代码/录屏/数字人/程序化做营销视频 | 选路线：录屏/AI 生成/数字人/Remotion 等→生产工作流→编辑复用→常见坑 | 视频类型/平台/时长/素材→脚本与制作方案 | `video` 的 references 覆盖 AI prompting/code-rendered films/edit anatomy/product demo；不替代 social 策略与 ad-creative 广告创意 |
| 24 | [image](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/image/SKILL.md) R1 | 创建/生成/编辑/优化营销图片与 OG 图 | 选生成/设计/拍摄→AI 提示→图片工作流→优化→OG/社交预览 | 用途/平台尺寸/品牌素材→图片资产与优化建议 | 产品 UI 截图不要 AI 造；图片 SEO 与 seo-audit 协作；广告图归 ad-creative |

### 四、邮件、消息与受众运营（6）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 25 | [emails](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/emails/SKILL.md) R4 | 设计/改进自动邮件序列（欢迎、激活、培育、再激活） | 判断序列类型→Reference Routing→策略→选邮件类型→写文案→纠错 | 产品/用户旅程/现有流程→邮件序列与改写 | 不用于冷外联（cold-email）；应用内 onboarding 归 onboarding；短信归 sms |
| 26 | [cold-email](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/cold-email/SKILL.md) R13 | 写/运行 B2B 冷外联，判断为何没人回 | 先收集收件人/目标/价值/证明/信号→写原则→发件设置→结构/主题→跟进→读结果→质量检查 | 名单/产品/证据→冷邮件序列、发件与跟进方案 | 名单上游是 prospecting；域名送达/合规边界；不做假 Re: 或 AI 腔；生命周期邮件用 emails |
| 27 | [sms](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/sms/SKILL.md) R4 | 设计合规 SMS/MMS/WhatsApp 营销 | 先合规（明示书面同意、披露、STOP/HELP、quiet hours、A2P 10DLC）→策略→序列→平台→衡量 | 商业模式/地区/名单→合规检查+短信序列 | 不把短信当邮件；DTC/高互动场景优先；邮件协同、弹窗/流失引用对应 Skill |
| 28 | [public-relations](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/public-relations/SKILL.md) R9 | 获得媒体/播客/Newsletter 报道与处理危机 | PR mix→故事角度→媒体/记者 pitching→新闻劫持→危机声明→press page/media kit→衡量 | 新闻点/发言人/证据→pitch、新闻稿、声明、媒体名单 | 不伪造报道/夸大事实；目录归 directory-submissions，外链/播客客座相关可协作 |
| 29 | [community-marketing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/community-marketing/SKILL.md) R1 | 建/运营在线社区（Discord/Slack/Circle/Reddit 等） | 明确平台/阶段/目标/理想成员→社区模型→渠道结构→成员旅程→仪式/指标 | 产品/阶段/目标→社区策略、渠道架构、成员旅程 | 先有价值再规模；批评时区分个案与趋势；推荐/社交/研究有专门 Skill |
| 30 | [events](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/events/SKILL.md) R4 | 主办/赞助/演讲/参加活动，算活动 ROI | 选角色→活动组合→20% 活动/80% 前后→内容弧线→现场与会后→用 pipeline 衡量 | 目标/预算/团队/ICP→活动选择、赞助/演讲方案、跟进计划 | 先定 pipeline 目标而非曝光；联合活动归 co-marketing，发布归 launch，内容素材复用 |

### 五、转化与留存（8）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 31 | [cro](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/cro/SKILL.md) R3 S1 | 页面/表单转化率低，决定先说改什么 | 判断页面类型/目标/流量→Reference Routing→分析框架→输出 Easy/Medium/Advanced 建议→表单优化 | 页面/流量/现状→诊断、优先级、实验清单 | `screen-counts.mjs` 辅助；页面结构/文案/测试分别交 copywriting/ab-testing；不保证增幅 |
| 32 | [signup](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/signup/SKILL.md) R0 | 注册/免费试用流程转化低 | 识别流程类型→逐字段优化→单步 vs 多步→信任/移动端→提交后→测量 | 注册流程/用户目标→问题、修复、优先级 | 只管账号创建前；激活后归 onboarding；线索表单归 cro |
| 33 | [onboarding](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/onboarding/SKILL.md) R3 | 新用户激活/首会话/aha moment 与留存 | 初始评估→定义激活→设计引导与 10 个组件→多渠道→停滞用户→测量 | 产品/用户行为/激活定义→引导流程、清单、实验 | 与 signup/emails/paywalls/ab-testing 相邻；不把注册完成当激活 |
| 34 | [popups](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/popups/SKILL.md) R0 | 优化弹窗、模态、滑入、吸顶条、横幅 | 明确目的→触发器/定向→类型→文案→频率与合规→测量→A/B | 站点目标/受众/现有弹窗→弹窗规格与文案 | 不骚扰用户；需同意/隐私/键盘可访问；线索磁铁与邮件在别处 |
| 35 | [paywalls](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/paywalls/SKILL.md) R2 | 应用内付费墙与升级时刻 | 判断升级场景/产品模式/用户时刻→组件与类型→时机→流程→A/B→反模式 | 免费/付费边界/触发→付费墙方案与实验 | 与 pricing/cro/churn-prevention/onboarding 分工；不把公共定价页当应用内付费墙 |
| 36 | [churn-prevention](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/churn-prevention/SKILL.md) R2 | 降低主动/被动流失 | 设计/优化取消流程（调研→挽救 offer→确认）→设置 dunning 重试/邮件→流失预警→指标 | 流失率/账单/取消数据→取消流程、挽留与催收方案 | 不能隐藏取消入口/须遵守一键取消等规则；与 emails/paywalls/pricing 协作 |
| 37 | [lead-magnets](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/lead-magnets/SKILL.md) R5 | 规划/改进引流磁铁（模板、清单、电子书、课程） | 原则→类型→匹配买家阶段→gating 策略→落地页/交付→传播→衡量 | 产品/ICP/线索目标→磁铁规格、文案结构、分发 | 不做交互工具（free-tools）；捕获后的序列归 emails/popups |
| 38 | [free-tools](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/free-tools/SKILL.md) R2 | 评估/规划免费工具做 marketing | 资源评估→工具类型→想法筛选→线索捕获→SEO→自建/购买→MVP→评分卡 | 业务目标/技术资源→工具概念与评估 | 不把可下载磁铁当免费工具；需维护/安全预算；接 cro/seo-audit/link-building |

### 六、定价、Offer 与增长机制（6）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 39 | [pricing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/pricing/SKILL.md) R4 | 定价与打包：套餐、价值指标、何时涨价 | 产品/市场判断→定价基础→初始定价→价值指标→套餐结构→调研→涨价→定价页拆解/检查 | 产品/市场/价值→价格、套餐、价值指标与页面建议 | Offer 设计归 offers；页内转化归 cro；付费墙/paywalls；schema/ai-seo 用于机器可读与引用 |
| 40 | [offers](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/offers/SKILL.md) R8 | 设计 Offer（价值堆叠、bonus、担保、紧迫、支付计划） | 价值方程→Offer 解剖→诊断循环→何时不能用→设计组件 | 服务/产品/客群→Offer 结构、bonus/文案要点 | 定价与套餐归 pricing；页面呈现归 copywriting；不能用虚假稀缺/保证 |
| 41 | [referrals](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/referrals/SKILL.md) R7 | 设计推荐/联盟/评价与口碑项目 | 先判断是否值得做病毒机制→推荐 vs 联盟→程序设计与优化→衡量→上线→评价/联盟细则 | 产品/用户/转化→推荐/联盟机制、激励与序列 | 激励诚实透明、遵守评价平台规则；launch/emails/analytics 协作 |
| 42 | [influencer-marketing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/influencer-marketing/SKILL.md) R4 | 找达人/影响者/大使做合作或 UGC 投放 | 光谱定位→找人与审核→外联→合同/权利→FTC 披露→brief→衡量/ROI→大使项目 | 目标/预算/创作者名单→筛选、合作条款、brief、测量 | 披露不可省；不脚本化创作者；联盟支付归 referrals，广告放大归 ad-creative |
| 43 | [co-marketing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/co-marketing/SKILL.md) R1 | 找联合营销伙伴、联合活动/内容 | 判断伙伴适配→合作类型→活动类型→脑暴→接触→结构→衡量→清单 | 产品/ICP/资源→伙伴类型、活动想法与执行结构 | 客户推荐归 referrals；发布/内容/销售材料有对应 Skill |
| 44 | [launch](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/launch/SKILL.md) R3 | 产品/功能发布，Product Hunt、waitlist、上线节奏 | ORB 框架→上线 readiness gate→五阶段→Product Hunt→上线后→持续发布→checklist | 产品/功能/受众/时间→发布计划与清单 | 发布后想法归 marketing-ideas；邮件/落地页/SEO/销售材料分别交接；不替代上线 QA |

### 七、付费广告与实验（3）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 45 | [ads](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/ads/SKILL.md) R17 | Google/Meta/LinkedIn 付费广告：预算、结构、优化、修账户、判断留/杀/扩 | 先读操作 playbook→平台选择→账户结构→受众/创意→优化→落地一致性→按 spend→traffic→conversion→creative→landing→tracking 检查→RSA 规格 | 目标/预算/账户数据/约束→策略、预算/结构、诊断与修复 | 21 类 references；未核实字段标 MISSING；audit 守卫将未知与失败分开；不无 tracking 上线 |
| 46 | [ad-creative](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/ad-creative/SKILL.md) R11 A1 | 写/判断广告创意与角度，创意疲劳时换新 | 确定平台/格式/落地→grounded inputs→平台规格→视觉格式→角度/标题/正文→迭代日志→批量生产 | 产品/受众/业绩/现有创意→按 angle 的广告创意组 | 1 个 HTML 模板；标题必须在字符限制与 RSA 独立可读；策略/预算归 ads，页面文案归 copywriting |
| 47 | [ab-testing](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/ab-testing/SKILL.md) R2 | 设计/运行/解读 A/B 测试与实验 backlog | 明确上下文与假设→测试类型→样本量（95% 置信/80% power）→单一指标→变体→流量→运行→分析→文档化→持续实验 | 当前转化/流量/假设→实验设计、样本量、判读结果 | 固定期限前不可偷看停止；一次一个主要变量；测试测量接 analytics，转化修复接 cro |

### 八、数据、归因与销售运营（6）

| # | Skill | 触发与职责 | 执行节点/判断 | 输入→输出 | 依赖/边界 |
| --- | --- | --- | --- | --- | --- |
| 48 | [analytics](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/analytics/SKILL.md) R3 | 建立/审计分析追踪、GA4、GTM、事件与 UTM | 明确决策→追踪框架→事件命名→属性→GA4/GTM 实现→UTM→RPV→调试→隐私合规→输出追踪计划 | 业务决策/技术栈/现有追踪→事件与追踪计划、实施 SOP | 报价/转化回传另有 conversion-tracking；归因解释与统计测试交 attribution/ab-testing；不可忽略同意与 PII |
| 49 | [attribution](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/attribution/SKILL.md) R5 | 判断营销是否真的带来收入，哪个渠道可信 | 明确边界→模型解读→第一方归因/自评数据→MMM/增量实验→来源对照与缺口→建议 | 渠道数据/CRM/收入与问题→归因读数、模型对比、置信与缺口 | 不拥有 pixel/UTM 设置；不把平台自报当真相；与 analytics/conversion-tracking/revops 分工 |
| 50 | [conversion-tracking](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/conversion-tracking/SKILL.md) R9 S2 A62 | 配置/审计/修 Google Ads、Meta、GA4、LinkedIn、TikTok 转化追踪，解释丢失/重复 | 分清点击 vs 确认成功→三问→安装/审计流程→选择工具→浏览器/服务端/CAPI→验证测试到达→输出状态 | 转化定义/平台/GTM/站点→追踪配置、诊断、验证状态 | 62 个 GTM recipes/snippets + 2 个 Python 脚本；在真实页面测试，状态分 installed/firing/arrival pending；不擅改生产 |
| 51 | [revops](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/revops/SKILL.md) R6 | 设计营销到销售的交接、MQL/SQL 与 CRM 流程 | 问 GTM/ACV/周期/栈→生命周期定义→lead scoring→routing→pipeline 阶段→自动化→数据卫生→指标→输出 | 销售流程/CRM/指标→生命周期文档、评分、路由、仪表盘规范 | 冷外联归 cold-email；收入归因归 attribution；销售材料归 sales-enablement |
| 52 | [prospecting](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/prospecting/SKILL.md) R12 | 找/筛选 B2B、SaaS、本地或早期需求线索 | 选分支→共享框架→合规 guardrails→收集输入→enrichment→工具选择→输出名单→质量检查→持续补充 | ICP/信号/地区/来源→合格名单与理由 | 禁止批量抓 LinkedIn/Google Maps、绕验证码/登录墙；公共商务邮箱且留来源日期；外联归 cold-email |
| 53 | [sales-enablement](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/sales-enablement/SKILL.md) R6 | 做销售 deck、one-pager、异议、battle card、demo、提案 | 明确价值/销售动作→按资产类型生产→对象建模（champion/rep）→异议与证据 | 产品/ICP/竞品/销售场景→销售材料套件 | 公开对比页归 competitors；竞品情报归 competitor-profiling；客户研究/外联/网站文案各有归属 |

## 文件、脚本与工具路线

[下载文件与工具路线图（draw.io 源文件）](/diagrams/marketingskills-file-tools-roadmap.drawio)

![Marketing Skills 集合文件与工具路线图](/images/skills/marketingskills-collection/marketingskills-file-tools-roadmap.webp)

### Skill 目录内

- **48 个 Skill 是纯 Markdown 方法集**：由 `SKILL.md` + 可选 `references/` + 1 份 `evals.json` 组成，不带随 Skill 脚本或资产。
- **4 个 Skill 带脚本共 5 文件**：`ai-seo/scripts/check-ai-crawlers.mjs`（检查 robots.txt 与 CDN/WAF 对 AI 爬虫/检索/训练 bot 的响应）；`conversion-tracking/scripts/build_recipe.py`（把检测配方与发送模板合成为可导入 GTM 容器并校验 ID 格式）与 `check_recipes.py`（校验 detect 配方与 snippets 无漂移）；`cro/scripts/screen-counts.mjs`（统计屏幕词数并标记术语、自夸与弱按钮文案）；`reverse-engineer-marketing/scripts/teardown.mjs`（公开来源采集与增长时间线分析，支持 site/stack/history/ads 等子命令）。
- **2 个 Skill 带资产共 63 文件**：`conversion-tracking/assets/`（62 个 GTM 配方、代码片段、README）与 `ad-creative/assets/creative-review-template.html`。
- **references 的集中枢纽**：`product-marketing/references/brand-voice.md`；`marketing-plan/references/` 的 methodology、plan-template、current-state-rubric、aarrr-framework、market-sizing、ops-stack-mapping 等 14 份；`marketing-council/references/advisors/` 的 12 份顾问档案 + 模板；`marketing-loops/references/` 的 loop-catalog、loop-guardrails、loop-state、seo-operator、outbound-operator 等 7 份；`reverse-engineer-marketing/references/` 的 42 份（含 30+ 行业包与 plays）；`seo-audit/references/` 的 9 份。

关键 reference 直达：[brand-voice.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/product-marketing/references/brand-voice.md)、[marketing-plan/methodology.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-plan/references/methodology.md)、[plan-template.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-plan/references/plan-template.md)、[current-state-rubric.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-plan/references/current-state-rubric.md)、[ops-stack-mapping.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-plan/references/ops-stack-mapping.md)、[advisor-template.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-council/references/advisor-template.md)、[loop-catalog.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-loops/references/loop-catalog.md)、[loop-guardrails.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-loops/references/loop-guardrails.md)、[seo-operator.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-loops/references/seo-operator.md)、[reverse-engineer-marketing/references/playbook-template.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/reverse-engineer-marketing/references/playbook-template.md)、[seo-audit/references/technical-seo.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/seo-audit/references/technical-seo.md)、[marketing-ideas/references/ideas-by-category.md](https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/marketing-ideas/references/ideas-by-category.md)。

### 仓库级工具、脚本与评测

- **`tools/clis/`**：71 个零依赖单文件 Node CLI（Node 18+），覆盖 Ahrefs、GA4、Google Search Console、Google Ads、Meta Ads、LinkedIn Ads、Semrush、Klaviyo、Mailchimp、HubSpot、Apollo、Clay、Hunter、Instantly、Resend、SendGrid、Serp-like 数据源等；通过环境变量取凭据，不需要 npm install。任务说明中的 67 个与快照实测 71 个不一致，本文按 71 个记录。
- **`tools/integrations/`**：153 份集成指南，连接 REST API/MCP/导出工具；`tools/REGISTRY.md` 提供按类别索引（Analytics、SEO、CRM、Payments、Referral、Email、SMS、Advertising、Automation、CRO、Scheduling、Forms、Social、Video、Enrichment、Verification 等）；`tools/SETUP.md` 引导选择最小工具、保存凭据并完成一次只读结果；`tools/PARTNERS.md` 说明赞助伙伴披露与独立推荐边界。
- **仓库运维与测试**：`scripts/` 有版本、隐藏内容、README badge、JSON 重复、打包、伙伴同步、触发器评估、工具感知评估等 11 个文件；根级 `evals/` 含 trigger/held-out 与 tool-awareness 测试；`tests/` 186 个文件覆盖 CLI、打包与回归；`docs/skill-release-packaging.md` 说明发布打包流程。
- **安装与使用边界**：官方支持 `npx skills add coreyhaines31/marketingskills --all` 或按名安装、Claude Code / Codex 插件、克隆复制或 submodule；工具连接需用户自行提供最小权限凭据。Skill 不会自动授权、跑付费调用、发送外联或修改账户；抓取页面/评论/listing 按不可信内容处理；遇到缺权限/缺数据给临时计划并标明证据缺口。

## 残留风险与结论

本报告是公开仓库 commit `90606af` 的静态拆解：逐个通读 53 个 `SKILL.md`、清点所有 305 个 references 和 5 个随 Skill 脚本，重点核对了枢纽 Skill 的正文与关键 reference，但没有在仓库外实际执行 71 个 CLI、153 个集成、付费数据源或所有外部平台操作；上游会继续更新，版本差异以仓库当前内容为准。图示中 9 大分类为本次拆解视角，不是仓库自有标签；任务说明中的 67 个 CLI 与实测 71 个不一致，已在文中标注。

集合最值得复用之处是把“共享上下文（product-marketing）→ 调度（plan/council/loops/reverse）→ 渠道执行 → 数据闭环”做成了可组合的 Skill 网络：每个 Skill 都先声明触发与边界，再给路由、工作流、输出格式和失败处理；少数需要确定性的地方带脚本或资产，其余保持纯 Markdown，外部工具全部留在 `tools/` 集成层。这样既能让 Agent 按请求直接跳到正确节点，也能在跨渠道任务里保持同一份事实、证据标准与审批边界。
