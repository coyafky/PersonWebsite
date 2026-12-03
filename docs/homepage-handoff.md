# 首页改版交接（HANDOFF）

> 规格：`~/Downloads/COYA-Landing-Page-Revision-v1.md`
> 执行日期：2026-12-03 ｜ 分支 `main` ｜ **未提交、未推送、未部署**

## 1. 修改文件清单

### 新增

| 文件 | 作用 |
|---|---|
| `lib/home-activity.ts` | 首页只读 view model：跨类型活动聚合 + 学习主题索引 |
| `components/home/personal-hero.tsx` | H02 身份 + 实时状态卡 |
| `components/home/latest-activity.tsx` | H03 跨类型最近动态 |
| `components/home/learning-index.tsx` | H04 学习主题索引 |
| `components/home/featured-projects.tsx` | H05 精选项目（一主两辅） |
| `components/home/featured-writing.tsx` | H06 精选写作 |
| `components/home/lab-preview.tsx` | H07 Skill + 视觉实验 |
| `components/home/about-contact.tsx` | H08 收束区 |
| `components/home/section-heading.tsx` | 共享区块标题 |
| `components/home/status-badge.tsx` | 事实型状态标签 |
| `components/home/empty-state.tsx` | 空数据优雅退化 |
| `app/home.css` | 首页样式 + `--home-*` token + 导航折叠 |
| `docs/homepage-audit.md` | 第 9 节 Step 1 基线报告 |

### 修改

| 文件 | 变更 |
|---|---|
| `app/(site)/page.tsx` | 重写为 H01–H09 编排（281 行 → 121 行） |
| `components/site-nav.tsx` | 7 项 → 5 主位 + 折叠菜单（Esc/焦点管理） |
| `components/section-footer.tsx` | Knowledge / Work / Connect 三组重排 |
| `app/layout.tsx` | 引入 `home.css`（+1 行） |

## 2. 设计取舍（重要）

### 2.1 为什么新增 `--home-*` 而不是改 `:root`
规格 5.1 建议森林绿 `#285B46` / 温纸底 `#F7F6F1`，但仓库现有 token 是另一套。**直接改 `:root` 会污染全站 36 个路由**。因此把新色板限定在 `.home` 作用域，`body:has(.home)` 才铺纸底。其他页面视觉零变化。

### 2.2 活动区必须做类型配额（这是本轮最重要的一个 bug 修复）
初版按日期纯排序，实测结果：**7 条全是「学习」**。原因：notes 有 94 篇，blog 只有 29 篇，日期排序下笔记完全垄断。
→ 在数据层加 `QUOTA`（note 3 / article 2 / project 1 / skill 1 / gallery 1），先按配额取，再按日期补齐。修复后是 3 学习 + 2 文章 + 1 作品 + 1 项目，真正跨类型。

### 2.3 H05 没有截图怎么办
8 个项目 frontmatter **全都没有 `cover`**，`public/` 下也没有项目图。规格明确「不制造假界面」，所以：
- 有 `cover` → 渲染真图
- 无 `cover` → 用 `ProjectFacts`：把 `stack`（技术栈）+ `impact`（交付结果）画成结构图
- 这两项都来自 frontmatter 真实字段，**不是编造**

### 2.4 学习进度：一个字都没编
规格 H04 要求区分「已收录」与「已完成」。仓库**没有学习状态字段**，所以 `LearningTopic` 里根本没有 `progress` 属性，UI 只输出「已收录 N 篇」。想加进度，必须先在 schema 里加真实的完成记录。

### 2.5 dateKind 如实验证
`updated` 字段在 blog / learning / course-note / skill / gallery 存在，`book-note` 和 `projects` **没有** → 用 `"updated" in note` 收窄，不给 schema 硬加字段。页面右侧标注「发布 / 更新」，不把发布日期伪装成最近更新。

## 3. 验证结果（全部实跑）

| 项 | 结果 |
|---|---|
| `npx tsc --noEmit` | ✅ 通过 |
| `npx eslint .` | ✅ **0 error**（7 warning 全是仓库原有） |
| `npm test` | ✅ **100/100 pass** |
| `npx next build` | ✅ Compiled + 295/295 静态页 |
| 360 / 768 / 1024 / 1440 | ✅ 四档**均无横向滚动**，`scrollWidth == innerWidth` |
| H1 数量 | ✅ 四档均为 **1** |
| `main#main-content` + skip link | ✅ 保留 |
| 草稿隔离 | ✅ 3 篇 draft 标题在首页均搜不到 |
| 假路由 | ✅ 首页所有 href 都是已存在的路由 |
| canonical / og:url / og:title | ✅ 均已输出，`%0A` 污染 **0 处** |
| 折叠菜单 | ✅ 展开→焦点进入菜单首项；Esc→收起且焦点归还按钮 |

截图：`~/Documents/PersonWebsite-review/home-v2/`（`final-1440/1024/768/360.png` + 分区块截图 + `metrics.json`）

## 4. 未执行 / 需要你决定

1. **没有 commit、没有 push、没有部署** —— 规格第 9 节要求「除非用户明确授权」。要提交请说一声。
2. **仓库里有既有的未提交改动不是我做的**，我一个都没动：
   - `AGENTS.md`（+2 行）、`content/blog/2026-10-18-ai-answer-harvest.mdx`（+23 行）
   - 未跟踪：`docs/agent/voice-to-blog-workflow.md`、`docs/research/visual-writing-tools.md`、`logo.png`、`Q-anime/`
   - `app/globals.css`（+18 行，`.mermaid svg` 的宽图横向滚动改造）—— 既有改动，**不是我改的**
   - `next-env.d.ts` —— 跑 `next dev` 时 Next.js 16 **自动重写**的路径（`.next/types` → `.next/dev/types`），属工具副作用，可 checkout 还原
3. **`.npmrc` 是我为下载依赖加的**（npm 走 `127.0.0.1:7897` 代理）。装完依赖后它就完成使命了 —— 要不要保留由你定；不保留可以 `rm .npmrc`。
4. **canonical 域名**：本地无 `NEXT_PUBLIC_APP_URL`，所以渲染成 fallback 的 `person-website-ivory.vercel.app`。生产环境该变量存在时自动正确，无需改代码。

## 5. 页面上还差什么（下一步，不在本轮范围）

| 项 | 建议 |
|---|---|
| 项目配图 | 8 个项目都需要 `cover`，补了之后 H05 主卡会自动换成真图 |
| 学习进度 | 需要先在 frontmatter 加学习状态字段（如 `progress: {done: N, total: M}`），不能凭篇数推算 |
| `/timeline` 样式 | 规格第 11 节明确排除；**7 个 `timeline-*` 类名至今零定义**，是独立的 P0 |
| 笔记坏图 | `gpt-image-2` 两篇共 11 张图指向已过期的 ChatGPT 签名 URL |
