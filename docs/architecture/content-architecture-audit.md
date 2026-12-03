# Phase 08 P0-A：内容架构基线审计

> 规格：`COYA-Phase-08-Content-Architecture-and-Role-Tracker.md` 第 9 节 P0-A
> 采集：2026-12-03 23:40 ｜ **全部实测，不含推测**

## 1. HEAD 与工作区

```
HEAD  84bfc75  chore: next-env.d.ts 恢复生产路由类型路径
```
工作区唯一未跟踪：`docs/agent/skill-deconstruction-workflow.md`（既有，非本轮产物）

## 2. 现有路由（37 个）

```
/  /about  /blog  /blog/[slug]  /blog/archive
/book-list  /book-list/[book]  /book-list/[book]/[slug]      ← 308 到 /notes
/career                                                       ← 307 到 /about
/course-list  /course-list/[course]  /course-list/[course]/[slug]  ← 308 到 /notes
/diary  /diary/[slug]                                        ← 308 到 /blog
/gallery  /gallery/[slug]                                     ← V2 详情页（本轮之前已做）
/labs/drafts/[slug]  /labs/mdx  /labs/mdx/[slug]  /labs/motion
/learning  /learning/[topic]  /learning/[topic]/[slug]        ← 308 到 /notes
/notes  /notes/[collection]  /notes/[collection]/[slug]
/projects  /projects/[slug]
/skills  /skills/[slug]
/tags  /tags/[tag]  /tags/cloud
/timeline  /tools  /tools/[slug]
/weekly  /weekly/[slug]                                       ← 308 到 /blog
```

**没有 `/research`。** 三个旧内容模块（book-list / course-list / learning）已合并进 `/notes`，只留 308 桩。

## 3. 内容基数（实测）

| 目录 | 文件数 | 备注 |
|---|---|---|
| `content/blog` | 70 | 含 29 published / 38 archived / 3 draft |
| `content/notes` | 94 | 全部 published；11 个 course 集合 + 1 个 topic 集合 |
| `content/projects` | 8 | |
| `content/gallery` | 21 | 20 published + 1 draft |
| `content/diary` | 68 | **路由已下架，线上不可见** |
| `content/weekly` | 23 | **路由已下架，线上不可见** |
| `content/skills` | 2 | |
| `content/career` | 3 | 只有 /career 跳转 |

**notes 的 12 个集合**：ai-application-development(28) · gpt-image-2(21) · ai-coding-engineering(11) · generative-software-engineering(10) · human-agent-collaboration(6) · ai-collaboration-methodology(4) · deepseek-harness-dsh(4) · frontend-design-taste(2) · llm-fundamentals(2) · nextjs-fullstack-practice(2) · rag-knowledge-base(2) · thinking-models(2)

## 4. Schema 现状（`lib/content/schemas.ts`）

`baseContentSchema` 共 **11 个字段**：
```ts
slug, filePath, extension, body, title, date, summary,
status, englishSummary?, series?, seriesOrder?
```

**没有** `domains` / `format` / `maturity` / `related` / `tags`（tags 在各自 schema 里，不在 base）。

→ 规格第 7 节要求的四个新字段需要**在 base 上加可选字段**，有兼容默认值才能让 289 个历史文件不用批量迁移。

## 5. 接入点（改内容必须同时改的地方）

| 接入点 | 文件 | 现状 |
|---|---|---|
| 搜索 | `app/api/search/route.ts` | 索引 blog / projects / gallery / skills + notes；**diary 与 weekly 已明确排除** |
| RSS | `app/feed.xml/route.ts`（`rss.xml` 只是转发） | 需确认是否含 notes/gallery |
| sitemap | `app/sitemap.ts` | 165 条；含 /about 与 20 个 gallery 详情；**不含 diary/weekly** |
| 导航 | `components/site-nav.tsx` | 5 主位（写作/笔记/项目/实验室/关于）+ 折叠菜单里的 视觉/工具/时间线 |
| 页脚 | `components/section-footer.tsx` | Knowledge / Work / Connect 三组 |
| 首页 | `config/home-sections.ts` + `lib/home-view-model.ts` | 7 区块，类型化配置 |

⚠️ **新增内容类型必须同时接 4 处**（搜索 / sitemap / RSS / 内容审计），否则会出现「页面能访问但搜不到、不被索引」的半成品。

## 6. 是否有平行学习站的风险

规格第 1 节明令：Knowledge Map 要用现有 `/notes` 实现，**不建平行学习站**。
现状：`/learning`、`/course-list`、`/book-list` 三个旧入口都已是 308 桩，全部指向 `/notes`。
→ **正确做法是在 `/notes` 上做领域聚合，不要复活那三个路由。**

## 7. 私人人物库（用户提供）

`/Users/fkycoya/Documents/Coya/01-Inbox/Role`（Obsidian，公开仓库之外）

**8 位人物、62 个 md、零 frontmatter。** 用户确认「我自己整理校过的」→ 可作权威源，但仍需标来源。

| 人物 | 文件数 | 领域 |
|---|---|---|
| 哥飞 | 8 | SEO / 出海建站 |
| 写增长的子木 @CoderJeffLee | 8 | SEO / GEO / Agent Skill |
| 宝玉 | 7 | AI 工程 / Agent / 翻译 |
| TogoLiang | 7 | 独立站 / 外贸 SOHO |
| 章工 | 8 | 处世判断（非职业主线） |
| Loki Yan | 8 | — |
| JokerMaycry | 8 | — |
| 小小东 @xiaoxiaodong | 6 | 生图提示词 |

**来源完整性**：59 / 62 个文件含 `x.com` 真实链接（章工那几篇每篇 10–13 条）。
⚠️ **`小小东` 整个目录 0 条链接** → 若将来上这位，必须补来源，否则不可公开。

**文件命名两种风格**（同一批材料内部不一致）：
- 哥飞：`【文章】X` / `【学习笔记】X`
- 子木 / TogoLiang：`文章｜X` / `学习笔记｜X`
- 宝玉 / 小小东：**无前缀**，纯标题
- 章工：`总览｜X` 另加

**无「观察记录」这一层** → 现状是「人物 → 若干篇整理稿」，而规格第 5.2 要求的是「人物 → 按时间排列的 Observations」。
→ **迁移必须做一次「整理稿 → observation」的投影**，不能直接把 md 塞进仓库（它们没有 frontmatter、没有 observedAt、没有 sourceKind）。

## 8. 用户对规格的三处裁决（覆盖原文）

| 规格要求 | 用户裁决 | 我的处理 |
|---|---|---|
| 第 5.2 节要求 `My Thoughts`（Coya 的质疑/理解/认可程度） | **「不要写完个人对别人的判断和评判」** | **不建 My Thoughts 区块**。人物页只陈述「他公开说了什么 + 原始来源」，不写 Coya 对人的评价 |
| `Applications`（把观点用于真实工作） | 未明确反对，但属「对自己」不属「评判别人」 | 保留，但默认空 + 标注「待补」，不编造 |
| 首批人物数量 | **先上 AI/SEO/外贸 4 位**（哥飞 / 子木 / 宝玉 / TogoLiang） | 其余 4 位留私人库，不建公开页 |

→ **冲突记录**：规格第 10 节验收项要求「人物详情具备用户理解」，与用户裁决冲突。**以用户裁决为准**，该验收项改为「具备来源、观点、日期」。
