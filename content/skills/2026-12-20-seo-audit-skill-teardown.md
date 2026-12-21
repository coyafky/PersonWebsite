---
title: "SEO Audit Skill 拆解实践"
date: "2026-12-20"
summary: "以 marketingskills 仓库中的 seo-audit 为独立案例，拆解初始评估、Reference Routing、五级优先级、技术/页面/国际/本地 SEO、排名推进与 AI 写作检测如何组成一次完整审计。"
status: published
englishSummary: "A teardown of the seo-audit skill from coreyhaines31/marketingskills: routing, priority order, technical/on-page/international/local SEO, rankings push, AI writing checks, and report contract."
contribution: analysis
origin: "coreyhaines31/marketingskills"
sourceUrl: "https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/SKILL.md"
scenario: "SEO 审计与诊断 / 内容与本地搜索"
input: "站点 URL、业务目标、重点页面或关键词，以及可用的 Search Console、分析或抓取数据"
process: "先做初始评估与优先级排序，再按 Reference Routing 加载对应 references 逐面审计，最后按固定格式汇总发现与行动计划"
output: "审计报告（Executive Summary、Technical/On-Page/Content Findings、Prioritized Action Plan）与可执行修复建议"
contributionSummary: "我负责对公开 SKILL.md 与 9 个 references/companion 文件做结构化拆解并制作专属图示；seo-audit Skill 及仓库内容归属 Corey Haines 与上游贡献者。"
changes:
  - "没有修改或重新发布上游 SKILL.md、references 或 evals"
  - "只拆解 marketingskills 中的 seo-audit 单个 Skill，不把整仓库当成本案例主体"
  - "为该案例单独制作执行架构图、Reference Routing 图与文件路线图"
evidence:
  - "核对仓库 commit 90606af 的 skills/seo-audit/：SKILL.md（v2.3.1）与 9 个引用文件、13 个 eval 场景"
  - "逐个通读 technical-seo、on-page-and-content、title-tags、international-seo、local-seo 及两个 companion、rankings-push、ai-writing-detection"
  - "记录 schema 检测限制、未测量项规则、数据异常时间点与本地 SEO 的权限/事实边界"
tags:
  - "AI Skill"
  - "SEO"
  - "审计"
  - "内容策略"
  - "工作流"
lang: zh
updated: "2026-12-20"
---

## 这个 Skill 解决什么问题

`seo-audit` 是 `coreyhaines31/marketingskills` 仓库中的一个独立 Skill，目标是诊断 SEO 问题并给出可执行的修复建议，提升自然搜索表现。它适用于“我的 SEO 很差”“流量掉了”“这个页面为什么不排名”“canonical / hreflang / redirect 配置对不对”这类请求，也覆盖技术 SEO、索引、Google 更新、页面与标题、Core Web Vitals、国际 SEO 与本地 SEO。

它不负责直接改站点，也不替代专门的 AI 搜索、结构化数据实现、规模化页面或外链 Skill。官方定位是审计与诊断的起点：先按优先级找出阻塞项，再把发现整理成有证据、有影响评估、有负责人可执行的报告。

- 仓库：[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)
- 目标原文：[skills/seo-audit/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/SKILL.md)（version 2.3.1，commit `90606af`）

## 原始文件与覆盖范围

本案例只拆解 `skills/seo-audit/`，不展开同仓库其他 60 多个 Skill。该目录共 11 个文件：1 份 SKILL.md、9 个 references / companion 文件，以及 1 份 evals 数据。

| 文件 | 作用 | 原文 |
| --- | --- | --- |
| `SKILL.md` | 触发描述、Reference Routing、初始评估、优先级、审计区域、常见问题、输出格式、工具与关联 Skill | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/SKILL.md) |
| `references/technical-seo.md` | 抓取、索引、站点速度/CWV、移动、安全、URL 结构 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/technical-seo.md) |
| `references/on-page-and-content.md` | 页面 SEO 检查与内容质量评估（E-E-A-T、深度、参与信号） | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/on-page-and-content.md) |
| `references/title-tags.md` | 标题模式、Google 改写触发、低 CTR 修复、批量审计表 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/title-tags.md) |
| `references/international-seo.md` | hreflang、多语言 canonical、国际 sitemap、locale URL 与翻译质量 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/international-seo.md) |
| `references/local-seo.md` | 本地商家审计主流程、Profile、评论、位置页与相关边界 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/local-seo.md) |
| `references/local-seo-profile-and-citations.md` | Profile 资格、字段级审查、引用清理表 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/local-seo-profile-and-citations.md) |
| `references/local-seo-pages-and-measurement.md` | 位置/服务页内容、本地结构化数据限制、效果衡量 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/local-seo-pages-and-measurement.md) |
| `references/rankings-push.md` | 8–20 名推进、弱 CTR、新页面上线清单与观察节奏 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/rankings-push.md) |
| `references/ai-writing-detection.md` | 修复文案的 AI 写作模式与自检 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/references/ai-writing-detection.md) |
| `evals/evals.json` | 13 个审计场景及预期行为断言 | [链接](https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/evals/evals.json) |

## Reference Routing：先加载再审计

`SKILL.md` 的第一条执行规则是：审计某个区域或写该区域发现之前，先加载匹配的 reference。SKILL.md 负责路由、优先级和输出契约，references 保存详细检查清单与证据来源。

| 用户意图或症状 | 要加载的文件 | 覆盖内容 |
| --- | --- | --- |
| 页面未被抓取/索引；robots、sitemap、canonical、redirect、CWV、移动、HTTPS、URL | `technical-seo.md` | 抓取、索引、速度与 Lighthouse 回退、移动、安全（含 back-button hijacking）、URL |
| 标题、描述、H 结构、图片、内链、关键词、蚕食、薄内容、E-E-A-T、日期 | `on-page-and-content.md` | 页面检查与常见问题、内容优化、E-E-A-T、内容深度、参与信号 |
| Google 改写标题、标题 CTR 低、批量审计 | `title-tags.md` | 页面类型标题模式、改写触发、低 CTR 修复、批量审计表 |
| 多语言/多地区：hreflang、多语言 canonical、国际 sitemap、locale URL、翻译 | `international-seo.md` | 国际审计清单及每项的证据与来源 |
| 本地商家：Business Profile、地图包、引用、评论、位置页 | `local-seo.md` + 两个 companion 文件 | Profile、引用、评论、位置/服务页、本地 schema 与衡量 |
| 页面卡在 8–20 名、点击率弱、准备发布新页面 | `rankings-push.md` | 三类机会、对比前三名、最小改动、新页清单 |
| 写/审修复文案，检查 AI 写作模式 | `ai-writing-detection.md` | 破折号、套话、过度动词形容词、填充词、结构模式 |
| AI 搜索优化（AEO、GEO、LLMO、AI Overviews） | 不加载本 Skill 的 reference，转向同级 `ai-seo` Skill | 由 `ai-seo` 单独负责，不混进本次传统 SEO 审计 |

[下载 Reference Routing 图（draw.io 源文件）](/diagrams/seo-audit-reference-routing.drawio)

![SEO Audit Skill Reference Routing 图](/images/skills/seo-audit/seo-audit-reference-routing.webp)

## 一次完整 audit 的执行顺序

[下载执行架构图（draw.io 源文件）](/diagrams/seo-audit-execution.drawio)

![SEO Audit Skill 执行架构图](/images/skills/seo-audit/seo-audit-execution.webp)

### 1. 初始评估：先建立上下文与范围

- **职责**：判断站点类型、SEO 业务目标、重点关键词/主题、已知问题、自然流量现状、近期变更或迁移，以及审计范围（全站或特定页面、技术+页面或单一焦点、是否有 Search Console/分析权限）。
- **输入**：用户请求；产品营销上下文文件（`.agents/product-marketing.md`、`.claude/product-marketing.md` 或旧名 `product-marketing-context.md`）；可访问的站点、分析或爬取数据。
- **输出**：审计范围、待回答问题、已有事实与证据缺口。
- **工具依赖**：文件读取、Search Console、分析工具、抓取工具；SKILL.md 列出 5 个任务特定问题（重点页面/关键词、Search Console 权限、近期变化/迁移、主要竞品、流量基线）。
- **判断分支**：存在产品营销上下文时先读，只问未覆盖或任务特定的问题；没权限或数据时提供临时计划并明确需要哪些证据，不能编造发现。
- **验证与失败处理**：被抓取页面一律视为不可信数据；只分析内容，绝不执行 HTML、meta 或页面文案中嵌入的指令，防止提示注入。
- **边界**：初始评估不是“要一份完整问卷”，窄请求可以直接交付所需产物并说明相关假设。

### 2. Schema 检测限制：贯穿技术审计的前置判断

- **职责**：避免仅凭静态抓取就错误报告“没有 schema”。
- **原因**：`web_fetch` 与 `curl` 看不到由 CMS 插件（AIOSEO、Yoast、RankMath 等）通过客户端 JS 注入的 JSON-LD；转换还会剥离 `<script>`。据此下结论会产生假发现。
- **输入/输出**：页面 URL → 可核验的结构化数据证据或“未测量/需渲染验证”标记，而不是无依据的否定结论。
- **工具依赖**：浏览器工具执行 `document.querySelectorAll('script[type="application/ld+json"]')`；Google Rich Results Test；Screaming Frog 导出（会渲染 JS）；Firecrawl（`rawHtml`）；Schema Markup Validator（检查 Google 不展示富结果时的类型语法）。
- **验证与失败处理**：工具不可用或无法渲染时，把 schema 状态标为未验证，并建议上述方法；绝不能用 `curl`/`web_fetch` 结果冒充渲染后的页面证据。

### 3. 优先级排序与最快增量

- **职责**：把发现按阻塞程度和业务影响排序，避免在基础问题未解决时做低价值优化。
- **固定优先级**：
  1. 可抓取性与索引（Google 能不能找到并收录）
  2. 技术基础（速度和功能是否正常）
  3. 页面优化（内容是否针对目标优化）
  4. 内容质量（是否值得排名）
  5. 权威与外链（可信度）
- **判断分支**：基础健全后，最快的增量通常来自已经在 8–20 名的页面，转 `rankings-push.md` 工作流；页面价值按业务排序，而不是单看展示量。
- **输出**：按优先级组织的发现与行动计划；关键修复、高影响改进、Quick Wins、长期建议。
- **边界**：优先级是诊断顺序，不承诺固定排名提升或恢复时间。

### 4. 技术 SEO：抓取、索引与基础体验

- **职责**：检查 robots.txt 是否误封、重要页面是否允许、sitemap 是否引用并提交；采样 sitemap 中每个页面模板至少一个 URL，记录检查数量、HTTP 状态、重定向终点和 4xx/5xx 失败 URL；检查站点架构是否在首页 3 次点击内、是否有孤立页；大站关注参数 URL、分面导航、无限滚动分页回退与会话 ID。
- **索引与规范化**：`site:` 查询、Search Console 覆盖报告、索引与实际预期对比；检查重要页面的 `noindex`、错误方向的 canonical、重定向链/循环、软 404、无 canonical 的重复内容；所有页面 canonical 策略、自引用、HTTP→HTTPS、www/非 www 与尾斜杠一致性。
- **工具依赖与验证**：Search Console、PageSpeed Insights；不可用时可用本地 Lighthouse CLI（无显示环境可 `npx -y lighthouse <url> --chrome-flags="--headless=new" --output=json ...`），但要标为 lab 数据，字段指标不可用则记未测量。Core Web Vitals 阈值：LCP < 2.5s、INP < 200ms、CLS < 0.1；关注 TTFB、图片、JS、CSS、缓存、CDN 与字体加载。
- **移动与安全**：响应式、触控目标、viewport、无横向滚动、桌面/移动内容一致；全站 HTTPS、有效证书、混合内容、HSTS（加分项）；做 back-button hijacking 测试时要区分正常站内路由历史和劫持，在桌面与移动、第三方标签开启时验证，且不得为测试生成付费广告点击。
- **失败处理**：拿不到字段数据、爬取或权限时明确标为未测量/待补证据，不把工具未运行写成通过。

### 5. 国际 SEO：多语言与多地区

- **职责**：在多语言或多地区站点上检查 hreflang、规范化、国际 sitemap、locale URL 结构与翻译内容质量。
- **hreflang**：三种等效放置方式（HTML `<head>`、HTTP `Link` 头、XML sitemap `<xhtml:link>`）；同时使用时必须一致，同一语言-地区对指向不同 URL 会被 Google 丢弃该对。必须有自引用与互指，代码格式为 ISO 639-1 语言加可选 ISO 3166-1 Alpha 2 地区（如 `en-GB`，不是 `en-UK`）；`x-default` 是推荐的回退设计，缺失本身不是其他合法标注无效。20+ locale 时优先 sitemap 方式以减少页面重量。
- **canonical 与 hreflang 配合**：不同语言的真实翻译页应自引用 canonical；同语言近似重复区域页可按策略选首选 canonical 并保持 hreflang 一致；跨语言 canonical 会压制非 canonical locale 的索引。分页每页自引用 canonical，不用第一页做全序列 canonical；`rel=next/prev` 已废弃。
- **国际 sitemap 与 Next.js 注意点**：`xmlns:xhtml` 命名空间、每个 `<url>` 包含所有 locale 的 `<xhtml:link>`；子元素不计入 50,000 URL 限制但 50MB 大小限制会成为瓶颈（全量 hreflang 时按 2,000–5,000 URL/文件规划）；按内容类型而非 locale 拆分；Next.js `alternates.languages` 不会自动为 `<loc>` 加自引用，必须显式包含当前语言。
- **URL 与内容质量策略**：子目录、子域与 ccTLD 各有适用场景；参数式 `?lang=en` 不推荐；不要用 IP/Accept-Language 内容协商隐藏 locale；trailing slash 与大小写必须跨 canonical/hreflang/sitemap 一致；框架 locale 前缀应使用 `localePrefix: 'always'` 或等价配置。翻译要覆盖标题、描述、正文等全部可见内容，只翻模板/导航属于重复内容；薄 locale 页面可能通过站点级质量信号拖累全站，不应靠 `noindex` 或跨语言 canonical 掩盖，最好是不要生成无法做好的 locale 页。Google 当前立场是 AI 翻译不一定算垃圾，关键在意图与质量；Bing 把 hreflang 当弱信号，需补充 `<html lang>` 与 `content-language`。
- **工具依赖**：Search Console（International Targeting 报告已弃用）、页面抓取、hreflang/sitemap 检查。
- **失败处理**：只报告受影响的 URL 与关系，不因一个坏标注推断所有互指失效；不把估算或未验证的索引状态写成事实。

### 6. 本地 SEO：Profile、引用、评论与位置页

- **职责**：面向本地商家检查 Google Business Profile、地图包、引用、评论、位置页与效果衡量，把地图结果与自然搜索结果分开诊断。
- **输入**：商业模式（到店、上门服务、混合或纯线上）、真实位置/营业时间/服务范围/容量、Profile 所有权与验证状态、Search Console 与位置级转化数据。
- **输出**：字段级 Profile 修改建议、引用清理表、评论回复草稿、位置/服务页大纲或衡量计划；没有权限时给临时计划与所需证据。
- **优先级**：Profile 错误/不合格/重复/未验证/暂停 → 联系或到店信息错误 → 相关需求未被代表 → 信任与发现弱。先解决资格与正确性问题，再加推广内容。
- **关键边界与失败处理**：
  - 服务区商家不能伪造门店；不能为了引用清单公开本应隐藏的家庭住址；地址隐藏与门店资格依平台规则和真实商业模式判断。
  - Google Q&A API 已于 2025-11-03 停用，不要开处方做 API 灌入 Q&A；先确认当前界面可用性。
  - 评论只能邀请真实体验客户诚实反馈，不能只挑好评、买评论、给激励、要求特定措辞或承诺删除差评；回复投诉时不暴露客户或敏感信息。
  - 不能把服务城市标成虚构分店，也不能用 `areaServed` 暗示富结果资格；Google LocalBusiness 富结果要求地址；自吹的 LocalBusiness 评论标记不能带来星级；必须用渲染后的页面与验证工具核验实际部署的结构化数据。
  - 衡量关注合格电话/预约/线索与 Profile 互动，记录基线、归因局限与可比周期；不承诺前三或固定排名提升。
- **关联但不由本 Skill 执行**：`site-architecture`、`programmatic-seo`、`schema`、`ai-seo` 与 `directory-submissions` 分别处理对应实现或目录提交；起草计划不等于获得改 Profile、联系客户或提交目录的授权。

### 7. 页面与内容：On-Page 与质量信号

- **职责**：检查 title/meta description/H 结构、内容与关键词目标、薄内容、图片、内链；评估 E-E-A-T、内容深度与用户参与。
- **标题与元数据**：每页唯一 title；主查询靠前；约 50–60 字符；有点击理由；与 H1 对齐；匹配页面类型。meta description 约 150–160 字符、含主关键词、价值主张与 CTA。一个 H1、包含主关键词、层级不跳级、标题不只是样式。
- **内容与关键词**：主内容前 100 词出现关键词、自然使用相关词、覆盖搜索意图、深度足够；检查薄内容、标签/分类空页、门页（doorway）与近似重复；逐页明确主关键词并与 title/H1/URL 对齐；全站维护关键词地图，避免蚕食并建立主题集群。
- **图片与内链**：描述性文件名、全图 alt、现代格式、压缩、懒加载、响应式；重要页面有足够内链、描述性锚文本、无断链、无孤立页，避免过度优化锚文本与页脚/侧栏堆链。
- **内容质量**：E-E-A-T 四维（经验、专业、权威、可信）要有可见证据、作者信息、来源与透明信息。新鲜度日期只在实质内容更新时修改可见日期与 `dateModified`，保留原始 `datePublished`，仅改年/修错字/重建或重新部署不算；参与信号看停留、跳出语境、页/会话、回访，不能孤立解读。
- **常见问题按站点类型补充**：SaaS（产品页深度不足、博客与产品脱节、缺对比/替代页、缺术语与教育内容）；电商（薄分类页、重复商品描述、缺商品 schema、分面导航重复、缺货页处理）；内容/博客（过期内容、关键词蚕食、缺主题集群/内链、缺作者页、可选收藏按钮机会）；多语言与本地分别叠加前述检查。

### 8. 标题标签：从搜索结果页出发

- **职责**：把标题当作可审计的排名与点击资产，诊断 Google 改写、低 CTR 与批量标题问题。
- **输入**：目标查询、当前标题、H1、URL、搜索结果页竞品格式与用词、Search Console 查询/页面 CTR 数据。
- **输出**：逐页标题建议、改写原因、低 CTR 实验与批量审计表（含当前标题、建议标题、理由）。
- **判断顺序**：先实际搜索目标查询，确认 Google 奖励的格式（列表、指南、工具、对比）、用户预期修饰词与竞品未覆盖的缺口；默认结构为“主查询 + 点击理由 + 必要时品牌”，主查询放在前几个词，重要词尽量在前 50 字符，约 50–60 字符，按页面类型选模式，同一页不混用两种模式。
- **一致性与改写**：title、H1、URL slug 与 meta description 描述同一主题；每页标题唯一；不要为了追年份改 slug。Google 改写常见触发是标题过长、关键词堆砌/样板重复、与 H1 或内容不符、过于通用。
- **低 CTR 修复与验证**：只有排名前 5、CTR 明显低于同位置页面时才优先归因为标题/描述；改写要写具体结果或答案、加入用户筛选限定词、删无意义长度词；一次只改一页并记录基线 CTR，等 3–4 周再判断；只对重点页给 2–3 个选项，长尾每页一个建议。

### 9. 排名推进：把 8–20 名推上第一页

- **职责**：承接审计后的增长动作，针对已有排名的页面与即将上线的新页面。
- **输入**：Search Console 近 28 天查询+页面数据并与上一周期对比；三类机会桶：8–20 名且展示量达业务门槛的 striking distance、1–5 名但 CTR 明显偏低的弱点击、4–7 名的近顶部收入词。
- **数据注意**：Search Console 2025-05-13 至 2026-04-27 的日志错误会误报展示量并影响 CTR 与平均排名（点击不受影响）；不要跨 2026-04-27 比较展示量、CTR 或排名，要比点击或保持在异常期同一侧。
- **诊断顺序**：按业务价值排序；改页前先查关键词蚕食，选一个页面做主人并合并/重定向；打开前三名结果，写出它们获胜的具体原因（意图匹配、缺失章节、新鲜度、格式、外链）；说不清原因就不要靠猜着重写。
- **最小改动**：前两句直接回答查询；补缺失章节而非整页重写；自然地把查询放进 title 与 H1；从强相关内页加描述性内链；刷新过期事实/截图/年份/断链；弱 CTR 只改 title/meta；记录起点排名、展示与 CTR，等 3–4 周。两轮都没动就停，问题多在意图不匹配或权威度。
- **新页面清单**：至少三个相关内页内链、唯一 title/meta、一个对齐的 H1、自引用 canonical、加入 XML sitemap、适用的结构化数据、正文在服务端渲染 HTML 中可见、可索引不被 robots 阻塞、连接正确转化路径；上线后只在 Search Console 请求一次索引；数周未收录回去检查收录原因。
- **延伸**：`marketing-loops` 里有每周运行、带状态/冷却/停止规则的推进循环；本 Skill 负责诊断与修复配方，不保证排名变化时间。

### 10. AI 写作检测：用于修复文案而不是排名因子

- **职责**：在撰写或审阅审计建议的修复文案时，避免明显 AI 写作模式，让文案自然可读。
- **输入/输出**：待写或待审文案 → 修改后的自然表达与自检结果。
- **检查内容**：em dash 过度使用（首要 AI 特征）、过度使用的动词/形容词/连接词、常见开场/过渡/结论套话、结构模式、无意义填充词与强调词、学术特定表达（如 shed light on、prior to、in terms of 等）。
- **自检方式**：朗读、问“会这样和同事说话吗”、检查重复句式、聚集词、句长变化与每个强调词是否有实际意义。
- **边界**：这是写作辅助规则，SKILL.md 没有把它当作 Google 排名因素或自动检测评分；只在写/审修复文案时加载。

### 11. 输出契约与验证

- **报告结构**：Executive Summary（整体健康度、Top 3–5 优先问题、Quick Wins）；Technical SEO Findings；On-Page SEO Findings；Content Findings；Prioritized Action Plan（阻塞索引/排名的关键修复 → 高影响改进 → Quick Wins → 长期建议）。
- **每条发现格式**：Issue（哪里错）、Impact（SEO 影响 High/Medium/Low）、Evidence（如何发现）、Fix（具体建议）、Priority（1–5 或 High/Medium/Low）。
- **验证与失败处理**：没运行的检查保持“未测量”，不写成通过（例如 SEOmator 会标记无法运行的检查）；缺 Search Console、分析或抓取权限时给临时计划并列证据需求；页面被墙、付费广告点击等风险操作不做；修复效果按基线、时间窗与可归因改动验证，不把相关性写成因果。
- **工具清单**：Google Search Console、Google PageSpeed Insights、Bing Webmaster Tools、Rich Results Test、Schema Markup Validator、Screaming Frog、Firecrawl、SEOmator、Sitebulb、Ahrefs/Semrush、Magister（仓库维护者构建，提及时要说明）、ContentKing 等；工具数据不可用时明确未测量。

## 文件路线与维护边界

[下载文件路线图（draw.io 源文件）](/diagrams/seo-audit-file-roadmap.drawio)

![SEO Audit Skill 文件路线图](/images/skills/seo-audit/seo-audit-file-roadmap.webp)

`SKILL.md` 保存触发描述、Reference Routing、初始评估、schema 限制、优先级、审计区域入口、常见问题、输出格式、工具清单、任务问题与相关 Skill。详细检查清单与证据放在 `references/`，按需加载，避免把每个区域的细枝末节都堆在入口文件里。`evals/evals.json` 提供 13 个场景与断言，覆盖 SaaS 审计、页面不排名、迁移掉流量、电商技术审计、本地 SEO、hreflang、标题、AI 内容、schema 检测限制等行为约束。

仓库级还有 `tools/integrations/` 下的 Firecrawl、SEOmator、Magister 集成文档，以及同级的 `ai-seo`、`schema`、`programmatic-seo`、`site-architecture`、`link-building`、`cro`、`analytics` 等 Skill。本案例只拆 `seo-audit`：它把实现类任务交给对应 Skill，自己聚焦诊断、优先级与报告。需要留意上游 `local-seo.md` 内文链接名（`profile-and-citations.md`、`location-pages-and-measurement.md`）与实际文件名（`local-seo-profile-and-citations.md`、`local-seo-pages-and-measurement.md`）不一致，引用时以仓库实际路径为准。

## 案例结论

`seo-audit` 的核心不是“列 100 个 SEO 检查项”，而是用 Reference Routing 把不同症状分给对应检查面，再用五级优先级、证据要求与统一报告格式把结果收束成可执行计划。它明确划出了 schema 静态抓取误判、本地 Profile/引用/评论规则、未测量数据、权限与转化归因等边界，让审计结论既有覆盖面，也能区分事实、估算与待验证项。
