# 本轮优化交接（架构 + Gallery V2 + 文案收口）

> 规格：`COYA-Architecture-and-Gallery-Revision.md` + `COYA-Landing-Page-Revision-v1.md`
> 计划：`docs/next-optimization-plan.md` ｜ 基线：`docs/architecture-baseline.md`
> 执行：2026-12-03 ｜ **已本地提交，未 push、未部署**

## 提交记录

| 提交 | 内容 |
|---|---|
| `1ac90b5` | 首页改版 v1（可回滚基线） |
| `5121b19` | 契约对齐 + 碎碎念收口 |
| `29c1c95` | 首页模块化 + 旧模型退役 |
| `44c64f8` | Gallery V2 详情页 |
| `8a2510b` | sitemap 收录补齐 |

## 一、首页文案：524 → 约 250 字（-52%）

| 处置 | 内容 |
|---|---|
| 删除 | Hero 底部「计算机科学背景 / 广州 · 佛山」 |
| 删除 | About 区整段个人介绍（只留标题 + 三个入口） |
| 删除 | 4 处重复副标题（Latest Activity / Projects / Writing） |
| 压缩 | Hero 主文案、Learning 与 Lab 的说明各压成一句 |

现在每个区块只有「标题 + 必要说明」，说明超过一行的直接删。

## 二、首页架构

```
app/(site)/page.tsx          34 行，纯 composition root
config/home-sections.ts      顺序 / 开关（类型化闭合 id）
lib/home-view-model.ts       数据组装 + 精选策略
components/home/HomeRenderer.tsx   显式 switch 分发
components/home/sections/*   7 个区块，一人一文件
```

改动测试：

| 想改什么 | 改哪里 |
|---|---|
| 区块顺序 / 隐藏某块 | `config/home-sections.ts` |
| 精选文章 / 精选数量 | `lib/home-view-model.ts` 顶部常量 |
| 某个区块的视觉 | 对应的 `sections/*.tsx` |
| 内容本身 | `content/` |

**已退役 5 个死件**（全仓 0 引用，删除前逐一确认过）：
`business-workflow.tsx`、`home-proof-card.tsx`、`home-workflow-panel.tsx`、`lib/home-page.ts`、`lib/home-page.test.ts`

## 三、Gallery V2

**布局按你的定案改的**：列表保持网格，点进独立详情页 `/gallery/[slug]`，左图右提示词。

- 20 篇全部构建期预生成
- 每页独立 title / description / **canonical** / OG（此前 gallery 从来没有 canonical）
- 桌面 45/55 双栏，≤900px 堆叠
- 提示词**初始即可见**，不需要点击
- 三个复制按钮（完整提示词 / 原始关键词 / negative），复用 `copy-button`
- 多图明确标注「系列共用提示词」，切图不会假装换提示词
- 参考图与成品图分区
- 图片点击放大（复用 `ImageLightbox`）

## 四、实测抓到的两个真 bug（都不是规格里写的）

### 1. `params.ratio` 是 `"3:4"` 而不是 `0.75`
19 篇实测：`9:16`×6、`3:4`×6、`1:1`×4、`4:3`×2、`3:2`×1。
`parseFloat("3:4")` 返回 **3** → 图片被压成横向 3.0，实测只占容器高度一小块、周围大片空白。
已改为同时支持 `"W:H"` / `"W：H"` / `"W/H"` / 小数，并补了测试锁死。

### 2. `gallery.css` 在组件里局部 import → 列表页整体没样式
`GalleryEntry` 有 import、`gallery/page.tsx` 没有，构建后列表页 `display: block`，每张卡片独占整行（实测 1200px 宽）。
已移到 `app/layout.tsx` 全局引入，与 `home.css` 同级。

### 3. 测试入口：`[slug]` 让一个测试静默跳过
`app/(site)/projects/[slug]/page.test.ts` 因方括号被 glob 吃掉，**从未运行过**。
改用 `node scripts/run-tests.mjs`（由 `node --test lib app` 自己发现），测试 **100 → 117**。

## 五、验证结果（全部实跑）

| 项 | 结果 |
|---|---|
| `tsc --noEmit` | ✅ |
| `eslint .` | ✅ **0 error**（7 warning 全是仓库原有） |
| `npm test` | ✅ **117 / 117 pass** |
| `next build` | ✅ **315 页**（此前 295） |
| sitemap | ✅ **165 条**（此前 144）：补 `/about` + 20 个 gallery 详情 |
| 360 / 768 / 1440 | ✅ 无横向滚动、单 H1 |
| 草稿隔离 | ✅ 1 篇 gallery draft 与 2 篇 blog draft 均未出现 |

**规格 8 条 Gallery 验收**（`PersonWebsite-review/final/regression.json`）：

| 用例 | 结果 |
|---|---|
| 1 提示词可见 + 可复制 | ✅ 3 个复制按钮，无空 negative 块 |
| 3 多图切图提示词不变 | ✅ 「第 3/5 张」+ 系列共用标注 |
| 5 360px 堆叠 / 可放大 | ✅ 无横向滚动、提示词无嵌套滚动、放大 dialog 可开 |
| 7 列表图全在 DOM | ✅ 20 卡片 / 20 图 / 0 坏图 / 无 hover-only |
| 首页回归 | ✅ 单 H1、7 条活动、无残留碎碎念 |

## 六、没做 / 技术债

| 项 | 说明 |
|---|---|
| 拆分 156KB `globals.css` | 只对新增 Gallery 用独立文件；全站拆分风险大于收益 |
| 全站 canonical | 只补了首页与 gallery 详情；其余保持原状（规格不扩大） |
| `/timeline` 7 个类名无样式 | 独立 P0，本轮未碰 |
| 笔记 11 张死图 | 独立任务（ChatGPT 签名 URL 已过期） |
| 逐图 prompt schema | 规格要求「内容模型评审后」再做，未扩 |
| `public/gallery` 未被引用的旧图 | 未清理，避免误删 |

## 七、要你决定

1. **要不要 push**？现在 5 个提交都在本地。
2. **`.npmrc`**：为装依赖加的本地代理配置，已 gitignore，可以随时删。
3. **仓库里仍有 5 处不是我的未提交改动**（`AGENTS.md` 之外）：`components/mermaid.tsx`、`app/globals.css` 的 mermaid 宽图改造、`content/blog/2026-10-18-ai-answer-harvest.mdx`、`Q-anime/`、`logo.png`、两个 docs —— 我全程没动。
