# 下一轮优化计划（Architecture + Gallery V2 + 首页文案收口）

> 依据：`~/Downloads/COYA-Architecture-and-Gallery-Revision.md`（工程边界与 Gallery）
> 　　　`~/Downloads/COYA-Landing-Page-Revision-v1.md`（视觉与内容，仍为主）
> 　　＋用户口头补充：**首页碎碎念要收，如「广州佛山 / 计算机背景」这类可以直接删**
> 基线：`docs/architecture-baseline.md`（全部实测）

## 第 0 步：你点名的碎碎念——具体删哪些

首页现在可见中文约 **524 字**。按「简洁明了」逐条给出处置，请确认或改判：

| # | 位置 | 现文案 | 处置 |
|---|---|---|---|
| 1 | Hero 底部 | `计算机科学背景 / 广州 · 佛山` | 🗑 **删整行**（你点名的） |
| 2 | About 区 | `我在广州 / 佛山，计算机科学背景，做过外贸销售与电商运营，现在关注…` | 🗑 **整段删掉**（用户定案），About 区只留标题 + 三个入口链接 |
| 3 | Latest Activity 副标题 | `一点点更新，长期积累。` | 🗑 **删**（标题已足够） |
| 4 | Learning 副标题 | `按主题整理的公开笔记，记录我读什么、拆什么、试什么。` | ✂️ 压成 `按主题整理的公开笔记。` |
| 5 | Projects 副标题 | `保留真实的过程、结果和边界。` | 🗑 **删**（卡片里已有「边界」一栏，重复） |
| 6 | Writing 副标题 | `技术决策、工作流设计与踩过的坑，都留在文章里。` | 🗑 **删** |
| 7 | Lab 副标题 | `把工具研究、工作流和视觉创意做成可复用的实验。` | ✂️ 压成 `工具研究、工作流与视觉实验。` |
| 8 | About 标题 | `如果你也在探索 AI 与真实业务的连接` | ✅ **保留**（唯一的收束句，删了整区就只剩链接） |
| 9 | Hero 主文案 | `我关注 AI 应用、外贸业务与数字化工作流，在真实项目里学习、实验，并记录过程。这里是我的个人知识花园与实践档案。` | ✂️ 压成两短句：`关注 AI 应用与数字化工作流。这里是我的知识花园与实践档案。` |

**结果**：524 字 → 约 **250 字（-52%）**，About 区从 39 字降到 14 字（只剩标题 + 链接），每个区块只留「标题 + 必要说明」。

⚠️ 删除后 `SectionHeading` 的 `note` 会成为可选（已经没有 4 个区块用它），需要一并调整，避免留下空占位。

## 第 1 阶段：契约对齐（零视觉变更）

| 动作 | 文件 | 验收 |
|---|---|---|
| 写清新设计决定 | `design.md` | 森林绿+温纸底标注为**首页局部 token**；蓝色仍是全站交互色；删掉「求职优先」「签名元素=工作流卡」等已被推翻的表述 |
| 去虚 | `AGENTS.md` | 删 Supabase / Sentry / `/api/health` / Uptime Kuma；填入真实栈（Next 16.2.7、React 19、MDX、Zod、gray-matter）与真实命令 |
| 文案收口 | `components/home/*.tsx` | 按第 0 步执行 |
| 测试入口 | `package.json` | `test` 脚本扩到能发现 `app/**/*.test.ts`，或明确标注其为「需手动运行」 |

## 第 2 阶段：首页模块化 + 旧模型退役

**目标目录**（按规格第 2 节，适配现有仓库）：

```
components/home/
  sections/PersonalHero.tsx / LatestActivity.tsx / LearningIndex.tsx
           FeaturedProjects.tsx / FeaturedWriting.tsx / LabPreview.tsx / AboutContact.tsx
  SectionShell.tsx        # 统一区块外壳（eyebrow / title / action / children）
  HomeRenderer.tsx        # 显式 registry，server-side
config/home-sections.ts   # { id, enabled, variant } 类型化配置
app/(site)/page.tsx       # 只做 composition root，不再写 JSX 与文案
```

**退役清单（全仓 0 引用，已实测）**：

| 文件 | 引用数 | 处置 |
|---|---|---|
| `components/business-workflow.tsx` | **0** | 删 |
| `components/home-proof-card.tsx` | **0** | 删 |
| `components/home-workflow-panel.tsx` | **0** | 删 |
| `lib/home-page.ts` | 仅被上面那个死组件 import 类型 | 删 |
| `lib/home-page.test.ts` | 断言一个不存在的首页 | 换成校验真实契约的新测试 |

**新测试要锁的是真契约**（不是死模型）：
- `home-sections.ts` 的 id 唯一、恰好一个 hero、enabled 顺序稳定
- `getRecentActivity()` 跨类型配额生效（防回归到「7 条全是学习」）
- 草稿不出现在活动流

## 第 3 阶段：Gallery 详情页（用户定案的方案）

> **偏离规格并说明理由**：规格第 4 节要求「每个案例一行、桌面图左 45% 提示词右 55%」放在 **列表页**。
> 用户定案改为：**列表页保持网格，点击图片进入独立详情页** `/gallery/[slug]`，详情页左图右提示词。
> 理由：① 可分享独立 URL ② 21 个提示词作为正文可被搜索引擎与 AI 抓取（对 GEO 有利）
> ③ 列表页不必承载大段提示词，首屏更轻 ④ 规格「提示词初始即可见」的要求在详情页同样满足。

### 路由

```
app/(site)/gallery/page.tsx          # 列表：网格 + 链接（去掉点击展开逻辑）
app/(site)/gallery/[slug]/page.tsx   # 详情：左图右提示词
```

- `generateStaticParams()` 预生成 **21 个**详情页（构建期即可，不影响现有 SSG 架构）
- `generateMetadata()` 每页独立 title / description / **canonical** / OG
  → 顺带解决「gallery 详情从未有 canonical」这个历史缺口（不扩大为全站改造）
- 详情页 `notFound()` 处理非法 slug，不产生软 404

### 数据层 `lib/gallery-view-model.ts`

纯函数 `toGalleryEntryView(post)`：
- 21 篇**全部向后兼容**（现有 schema 一个字段都不改）
- 单图 → 1 个 output；`carouselImages` → 多 output，按 src 去重保序
- 比例校验：非法/缺失 → 回退，绝不出 `NaN`
- **只投影公开字段**（`title / image / ratio / prompt / fullPrompt / negativePrompt / params / model / date / tags`），不传 `body` / `filePath`
- 多图且无逐图 prompt → 明确标注「系列共用提示词」

**实测数据支撑**：21 篇 **100% 有 `fullPrompt`**、100% 有 `negativePrompt`、14 篇有 `referenceImages`、**仅 2 篇多图**。

### 详情页布局（`components/gallery/*`）

```
GalleryEntry.tsx      # article 语义外壳 + 稳定锚点 + 返回列表
GalleryMedia.tsx      # 主图（点击放大，不承载「显示提示词」）+ 多图选择器
PromptPanel.tsx       # 提示词常驻可见 + 复制
ReferenceStrip.tsx    # 参考图/引用图，与「成品图」明确区分
```

- 桌面：**图左 45% / 提示词右 55%**；≤900px 堆叠为图在上、提示词在下
- **提示词初始即可见**，不需要任何点击
- PromptPanel 复用 `components/copy-button.tsx`（该组件目前 **0 引用**，正好回收）
- 补齐：剪贴板错误捕获 + 定时器清理；**任何可展示 prompt 都可复制**
- 区分「完整生成提示词」与「原始关键词」两个标签，不让用户误以为关键词能复现
- 参考图与成品图**分区展示**，绝不混淆
- CSS 用 **CSS Modules**（`GalleryEntry.module.css`），不塞进 156KB 的 globals

### 列表页改造

- 去掉 `expanded` state、`GalleryDetails` 展开块、carousel 的「展开」按钮
- 卡片整体变成 `<Link href={/gallery/${slug}}>`，点击进详情
- `priority` 只给首屏 LCP 候选图，其余 `loading="lazy"`
- 现有 `/gallery#slug` 这类锚点链接改为路由链接（活动流里那条已在上一轮改成 `/gallery`，安全）

## 第 4 阶段：资源与 SEO 收口

| 项 | 动作 |
|---|---|
| `app/sitemap.ts` | 补 `/about`（实测当前缺失）；把 `/gallery/[slug]` 的 21 个详情页纳入；`lastModified` 用真实内容日期，不再全用 `new Date()` |
| `priority` 滥用 | 列表页只保留首屏 1-2 张 |
| 图片 sizes | 按实际网格宽度写 `sizes`，避免下载超大图 |

## 第 5 阶段：旧 Gallery 退役 + 全量回归

旧 4 组件（`gallery-card` / `gallery-carousel-card` / `gallery-carousel` / `gallery-details`）确认无引用后删除（用户已授权）。

**规格第 4 节 8 条验收改成详情页口径重跑：**
1. 旧条目只有短 prompt → 图与提示词均可见，复制成功或明确报错，无空 negative 块
2. fullPrompt + negative + 参考图 → 主提示词可见，关键词可区分，参考图不与成品混淆
3. MG1–MG5 系列 → 切图后共用提示词保持可见且标注「系列共用」，5 张都可访问
4. 乱比例/无比例 → 不跳版、不出 NaN、不裁掉主体
5. 360px → 上下堆叠、无横向滚动、文字可选中、可放大
6. 只加 Markdown + 图片 → 列表与详情页都自动出现；草稿不出现
7. 所有公开成品图都在 HTML 里，无 hover 才显示
8. `gallery:check` / `images:check` / `build` 全过

## 明确不做（写进技术债）

| 项 | 原因 |
|---|---|
| 拆分 156KB `globals.css` | 一次性拆全站风险远大于收益；只对新增 Gallery 组件用 CSS Modules |
| 全站 canonical 补全 | 规格第 8 节明确「不扩大为全站 SEO 改造」（上一轮只补了首页） |
| `/timeline` 7 个类名无样式 | 上一轮规格第 11 节排除，仍是独立 P0 |
| 笔记 11 张死图 | 独立任务，与本轮无关 |
| 逐图 prompt schema 扩展 | 规格要求「内容模型评审后」再做，本轮不动 schema |

## 执行顺序与提交粒度

规格建议分阶段提交；但**当前工作区不干净**（首页 v1 未提交 + 5 处既有改动），所以：

1. **先提交首页 v1**（用户已授权），作为可回滚基线
2. 阶段 1（契约对齐 + 碎碎念收口）独立提交
3. 阶段 2（首页模块化 + 旧模型退役）独立提交
4. 阶段 3（Gallery 数据层 + 详情页路由 + 列表页改造）独立提交
5. 阶段 4（sitemap 与资源）独立提交
6. 阶段 5（旧组件删除 + 回归）独立提交

每阶段结束都跑：`typecheck` / `lint` / `test` / `content:audit` / `mdx:check` / `images:check` / `gallery:check` / `build`
