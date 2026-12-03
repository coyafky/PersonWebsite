# 首页改版基线审计（2026-12-03）

> 对应规格：`COYA-Landing-Page-Revision-v1.md` 第 9 节 Step 1（Baseline）。
> 仓库：`~/Documents/PersonWebsite`，HEAD `43075fc`（2026-11-19），分支 `main`，工作区干净。

## 1. 当前首页组件清单

`app/(site)/page.tsx`（约 200 行，单文件承载全部首页区块）：

| 序 | 区块 | className | 数据来源 |
|---|---|---|---|
| 1 | Hero（左文案 + 右业务流程卡） | `.portfolio-hero` `.portfolio-intro` | `lib/portfolio.ts` → `portfolioCases` |
| 2 | 实践领域条 | `.practice-strip` | 硬编码三条 |
| 3 | Selected Work（3 卡） | `.business-case-grid` | `getProjectPosts()` ∩ `portfolioCases` |
| 4 | How I Work（三条原则） | `.portfolio-method` `.method-list` | 硬编码 |
| 5 | Field Notes（3 篇） | `.recent-writing` | `getBlogPosts().slice(0,3)` |
| 6 | Explore links | `.explore-links` | 硬编码 |
| 7 | Let's Talk | `.portfolio-contact` | 硬编码 |

交互组件：`components/business-workflow.tsx`（Hero 右侧，客户端组件，带职业流程演示）。

## 2. 共享基础设施（改首页会碰到的）

| 文件 | 作用 | 影响面 |
|---|---|---|
| `components/site-nav.tsx` | 全局导航（7 项，客户端组件） | **全站** |
| `components/section-footer.tsx` | 全局页脚 | **全站** |
| `app/globals.css`（7150 行） | token + 全站样式 | **全站** |
| `app/portfolio.css`（1391 行） | 作品集/首页区块样式 | 首页 + 项目页 |
| `app/(site)/layout.tsx` | SiteNav + main + Footer + Search + Music 条 | 全站 |

## 3. 现有设计 token（`app/globals.css` `:root`）

```
--background / --surface / --text / --text-secondary / --muted
--accent / --accent-hover / --surface-hover
--radius: 10px  --radius-card: 18px  --radius-pill: 9999px
--container: 1200px  --header-height: 76px
--space-1..10: 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 96
--font-body: "Avenir Next", Avenir, "Helvetica Neue", PingFang SC, Microsoft YaHei
--shadow-border / --shadow-card / --shadow-menu / --focus-ring
```

→ 规格第 5.1 节建议的森林绿 `#285B46` / 温纸底 `#F7F6F1` **与现有 token 不同**。按规格「保留现有设计 token 基础上适配」，本轮**新增首页专用命名空间变量**（`--home-*`），不改 `:root` 全局色，避免污染其他页面。

## 4. 内容数据层能力（已核实，非推测）

| 函数 | 返回 | 备注 |
|---|---|---|
| `getBlogPosts()` | `BlogPost[]`，已按 status 过滤 | 只有 29 篇 published（38 archived + 2 draft 被排除） |
| `getProjectPosts()` | `ProjectPost[]` | 8 个 |
| `getSkillPosts()` | `SkillPost[]` | 2 个 published |
| `getGalleryPosts()` | `GalleryPost[]` | 21 个 |
| `getNoteCollections()` | `NoteCollectionSummary[]`（含 `noteCount`/`title`/`collection`/`kind`） | 12 个集合 |
| `getNoteCollectionNotes(kind, id)` | `NotePost[]` | 取单集合条目 |

**关键事实：内容最新日期分布**（实测 grep）

| 类型 | 最新日期 | 说明 |
|---|---|---|
| notes | **2026-11-19** | 全站最新活动来源 |
| blog | 2026-10-18 | |
| gallery | 2026-10-10 | |
| projects | 2026-09-24 | |
| skills | 2026-09-15 | |

→ 印证规格第 6 节 H03 的担忧：**博客日期不代表站点活动**，Latest Activity 必须跨类型聚合，否则会漏掉 11 月全部笔记。

## 5. frontmatter schema（可直接复用，无需扩字段）

- 全部继承 `baseContentSchema`：`title / date / summary / status / tags / lang / updated?`
- `blogSchema`：+ `cover?` `coverAlt?` `featured?`
- `projectSchema`：+ `role / stack / links / impact / resumeBullets / cover? / featured / period? / stage? / details`
- `skillSchema`：+ `contribution: original|adaptation|analysis / origin / scenario / …`
- `gallerySchema`：+ `image / model / prompt / tags`

→ **`dateKind` 可安全落地**：`updated` 字段在 blog/notes/skill/gallery 均存在，取值即 `updated`，缺省即 `published`，无需改 schema。

## 6. 构建与验证命令（实存，已核对 package.json）

```
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run test        # node --test lib/**/*.test.ts
npm run build       # next build
npm run images:check / gallery:check / content:audit / mdx:check
```

⚠️ 不存在 `npm run check`（MEMORY 里记过这条坑，此处再次确认）。

## 7. 已知待修问题（与本轮相关）

| 问题 | 位置 | 本轮处理 |
|---|---|---|
| 首页 `<title>` 退化为 `Coya's Site` | 无独立 metadata | **修**（规格 8 要求检查首页 title/description） |
| 全站 canonical 仅 `/tools/[slug]` 有 | — | 只补首页，不扩为全站改造（规格明确不扩大） |
| `/timeline` 7 个类名无样式 | `globals.css` 只有 `.timeline` | **不在本轮**（规格第 11 节排除），仅记录 |

## 8. 变更计划（文件级）

| 步骤 | 文件 | 动作 |
|---|---|---|
| 数据层 | `lib/home-activity.ts`（新） | 跨类型只读 view model：`ActivityItem[]` + 集合索引 |
| 组件 | `components/home/*.tsx`（新 9 个） | PersonalHero / LatestActivity / LearningIndex / FeaturedProjects / FeaturedWriting / LabPreview / AboutContact |
| 页面 | `app/(site)/page.tsx` | 重写为 H01–H09 顺序编排 |
| 样式 | `app/home.css`（新） | 首页专用样式 + `--home-*` token，按需 import |
| 导航 | `components/site-nav.tsx` | 7 项 → 5 项主位 + 移动端折叠菜单（全站回归验收） |
| 页脚 | `components/section-footer.tsx` | 三组重排（Knowledge / Work / Connect），保留 RSS 与年份 |
| SEO | `app/(site)/page.tsx` | 补独立 metadata（title/description/canonical/og） |

## 9. 验收口径（对齐规格第 10 节）

- 360 / 768 / 1024 / 1440 四档实拍
- 只有一个 H1；`main` landmark 与 skip link 保留
- 新增一篇 published 笔记后首页自动出现；draft 不出现
- `typecheck` / `lint` / `test` / `build` 全过
- 不 push、不部署
