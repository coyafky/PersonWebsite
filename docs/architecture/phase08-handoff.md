# Phase 08 交接：方向关联 + 关键人物追踪

> 计划：`docs/architecture/phase08-plan.md` ｜ 基线：`docs/architecture/content-architecture-audit.md`
> 映射表：`docs/architecture/domain-mapping.md`
> 执行：2026-12-03 ｜ **已本地提交，未 push**

## 一、你要的两件事，各自落地成什么

### 1. 方向关联（Knowledge Map）

| 项 | 实现 |
|---|---|
| 6 个领域 | `config/content-domains.ts`（唯一真相源） |
| 内容挂领域 | `domains` 写在 frontmatter，**一份正文可挂多个，不复制文件** |
| 集合级打标 | `config/collection-domains.ts`（94 篇笔记靠它归属，不逐个改文件） |
| 领域聚合页 | `/topics/[domain]` — 6 个页全部生成 |
| `/notes` 入口 | 顶部加领域索引条，只显示有内容的领域 |

**实测**：`/topics/ai-native` 有 **78 条公开内容**、最近更新 2026-11-19。
空领域不生成页面（`generateStaticParams` 过滤），避免规格禁止的 SEO 薄页。

### 2. 关键人物追踪（Role Tracker）

| 项 | 实现 |
|---|---|
| 人物档案 | `content/roles/<slug>.md`（4 个） |
| 观察记录 | `content/role-observations/<slug>/<date>-<nn>.md`（30 条） |
| 索引 | `/research` |
| 详情 | `/research/roles/[slug]`（4 个页） |
| 读取层 | `lib/content/role-reader.ts` |

**首批 4 位**（你批准的）：哥飞 · 写增长的子木 · 宝玉 · TogoLiang
**其余 4 位**（章工 / Loki Yan / JokerMaycry / 小小东）留在私人库，未建公开页。

## 二、按你的裁决，两处偏离规格（都已写进文档）

### 1. 不建 My Thoughts
规格 5.2 要求人物页有「Coya 的质疑/理解/认可程度」。
**你的裁决：「不要写完个人对别人的判断和评判」** → 该区块**完全不建**。
实测验收：4 个人物页均无该区块（`hasMyThoughts: false`）。

**连带改动**：规格第 10 节验收项「人物详情具备用户理解」→ 改为「具备来源、观点、日期」。
页脚明确写了「不对本人作评价」。

### 2. Applications 保留但空着
不写对别人的评价，但「我用过他的什么方法」是写自己，保留。
默认显示「待补 —— 只记录我自己实际用过的方法」。

## 三、迁移怎么做的（不是复制文件）

私人库 62 个 md **零 frontmatter**，是「整理稿」；公开仓库需要「角色 + 观察」。
所以做了投影：`scripts/migrate-roles.mjs`

| 从 | 到 |
|---|---|
| 目录名 + 正文链接 | 角色档案（displayName / domains / links） |
| 每个 `【文章】/文章｜/学习笔记｜` 文件 | 1 条观察（title / sourceUrl / observedAt） |
| 文件 mtime | `observedAt`（**整理日期，不是原帖日期**） |
| 正文里的日期 | `sourcePublishedAt`（真实原帖日期，如 `2026-01-11`） |

**摘要怎么来的**：`scripts/fill-observation-summaries.mjs` 从整理稿抽**原句**，
不改写、不概括 —— 概括会引入我自己的判断。摘要都是「他自己的主张」。

### 迁移中修掉的两个 bug
1. **主页提取抓错**：正文里 `/status/` 链接占多数，直接取第一个会拿到某条帖子。
   改为按 handle 出现次数取众数 → 得到真实主页（`gefei55` / `CoderJeffLee` / `dotey` / `TogoLiang990911`）。
2. **摘要抽到背景句**：第一版取第一句，抽到「XX 在 2026 年 1 月连续写了多篇长文」这种无信息量的话。
   改为过滤背景句后重取。

## 四、Schema 扩展（历史内容零修改）

`baseContentSchema` 加 4 个**全部可选**字段：`domains` / `maturity` / `format` / `related`。

→ 289 个历史文件**一个都没改**就通过校验（`typecheck` + `build` 实测）。
`domains` 刻意**不做归一化 transform**（与 tags 不同）：非法值应在校验期报错，不静默改写。

## 五、接入四处（缺一即半成品）

| 处 | 结果 |
|---|---|
| 搜索 `/api/search` | ✅ 搜「宝玉」→ 人物；搜「SEO」→ 子木 + 哥飞 + 相关文章 |
| sitemap | ✅ 176 条（原 165）：+/research +4 人物 +6 领域 |
| 导航 | ✅ 折叠菜单加「研究」（**不动一级主位**） |
| 页脚 | ✅ Knowledge 组加「人物研究」 |
| RSS | ✅ **不收录人物**（你的裁决：研究记录不是文章流） |

## 六、验证结果

| 项 | 结果 |
|---|---|
| `tsc --noEmit` | ✅ |
| `eslint .` | ✅ **0 error**（7 warning 全是仓库原有，我新增的 1 个已修掉） |
| `npm test` | ✅ 117/117 |
| `next build` | ✅ **327 页**（原 315；+6 领域 +4 人物 +2 研究入口） |
| 1440 / 360 | ✅ 无横向滚动、单 H1 |
| 未建 My Thoughts | ✅ 4 个页面实测均无 |

## 七、要你事后审校的

1. **30 条观察摘要** —— 都是从你整理稿里抽的原句，但挑哪句是我选的，可能不合你意
2. **`sourcePublishedAt`** —— 30 条里提取到原帖日期的已填，没提取到的仍是 `null`（不编造）
3. **Why follow**（`whyFollow`）—— 4 人都留空，等你说「为什么关注他」
4. **Applications** —— 全部留空待补
5. **是否把剩下 4 位也放出来** —— 小小东那份 0 来源链接，放出来前必须先补

## 八、明确没做（技术债）

| 项 | 原因 |
|---|---|
| 学习进度条 / X-of-Y | 无真实状态字段，不编 |
| `/research/playbooks` `/experiments` | 规格第 3 节：达到真实规模再说 |
| 恢复 `/learning` `/course-list` `/book-list` | 都是 308 桩，规格明令不要复活 |
| 自动抓取人物更新 | 规格 5.4：需单独确认频率与权限 |
| 剩余 4 位人物公开页 | 你只批了 4 位 |
