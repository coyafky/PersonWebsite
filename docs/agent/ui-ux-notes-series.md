# UI/UX 笔记系列：写作契约

一套 12 篇的 UI/UX 学习笔记，一篇吃透一个知识域。这份文件是**唯一约定**：
编号、slug、标签、frontmatter、正文骨架、验收闸门都以此为准。改约定先改这里。

> 源头材料是一份 1987 行的 roadmap 稿子，**不在本仓库**。
> 它在博客设计助手的 workspace：`research/ui-ux-roadmap/00-source-roadmap-original.mdx`，
> 是研究底稿，不是可发布内容（契约冲突与待核清单见该目录的 `README.md`）。

## 一、为什么是一篇一个域，不是一篇一个概念

roadmap 原稿按 Concept Node 拆，能拆出 200 个节点。单站不按那个粒度写，理由：

- 一个概念 800 字，读者拿不到可照做的判断；一片域 4000 字，能把概念之间的取舍讲清楚。
- 200 篇的维护成本站不住。12 篇写完才是一套完整的东西。
- 概念级的粒度留给**交互页**（`/labs/ui-roadmap`）：那里放节点和前置关系，节点点进去落到这 12 篇的对应小节。

## 二、系列与命名

| 项 | 值 |
| --- | --- |
| `series` | `"UI/UX 设计笔记"` |
| `seriesOrder` | `0` = 读法（导言），`1`–`12` = 各知识域 |
| 文件名 | `content/blog/YYYY-MM-DD-ui-ux-notes-NN-<domain>.mdx` |
| `date` | 真实发布日，不用未来日期占位 |
| `domains` | `[creative-production]` |
| `format` | `tutorial` |
| `maturity` | 默认不填；真的做完练习才填 `verified`（当前页面不渲染这个字段，只有交互页会读，不许拿它当装饰） |

`series` 取**中文显示名**，跟站内已有的 `"AI 实践方法论"`（9 篇）保持一致；
不要写成 `ui-ux-notes` 这种英文 slug——同一个字段不要两套命名习惯。

`series` + `seriesOrder` 会让站点自动注入上一篇/下一篇导航（`components/series-nav.tsx`），
**零代码改动**。系列本身没有聚合页，导言那篇（`seriesOrder: 0`）承担入口职责。
聚合靠 `/columns`：`UI/UX` 标签满 12 篇后自动有专栏页。

## 三、标签：固定两个，别扩张

全站 257 个标签里 170 个只用过一次。这个系列**只准用下面这些**：

| 标签 | 何时加 |
| --- | --- |
| `UI/UX` | 12 篇全加（已是 `creative-production` 的子主题词，规范名） |
| `设计` | 12 篇全加 |
| `视频拆解` | **只有**正文证据来自逐帧拆视频时才加 |

禁止按域加标签（`Typography`、`Accessibility`、`Design System` …）。
分组交给 `series`，导航交给 `/columns` 的这两个标签，领域交给 `/topics/creative-production`。

## 四、12 篇清单

| # | slug | 知识域 | 前置 | 主要一手来源 |
| --- | --- | --- | --- | --- |
| 0 | `ui-ux-notes-00-how-to-read` | 读法：为什么按域学、这 12 篇的依赖、怎么算学会 | — | 本系列自身 |
| 1 | `ui-ux-notes-01-design-fundamentals` | 设计基础：分组、对比、对齐、留白、层级 | — | 站点 token、格式塔、WCAG 1.4.3 |
| 2 | `ui-ux-notes-02-ux-research` | 用户研究 | 01, 11 | NN/g 方法选择、本机最小实验 |
| 3 | `ui-ux-notes-03-information-architecture` | 信息架构：分类、导航、渐进式披露 | 01, 04 | 本站路由与 6 域结构、卡片分类 |
| 4 | `ui-ux-notes-04-interaction-design` | 交互设计：可供性、反馈、五态、启发式 | 01 | NN/g 十条启发式 |
| 5 | `ui-ux-notes-05-visual-design` | 视觉设计：字体、色板、间距、网格、投影 | 01 | 站点设计 token |
| 6 | `ui-ux-notes-06-ui-components` | 界面组件：解剖、变体、状态矩阵、原子设计 | 01, 04, 05 | 本站组件与 `mdx-components.md` |
| 7 | `ui-ux-notes-07-design-systems` | 设计系统：token 分层、治理、版本 | 05, 06 | 本仓库本身（token → 组件 → 文档 → 治理） |
| 8 | `ui-ux-notes-08-responsive-design` | 响应式：断点、流式、容器查询、触控目标 | 05 | 本站 320 / 768 / 1280 三档实测 |
| 9 | `ui-ux-notes-09-accessibility` | 无障碍：WCAG 2.2 四原则、焦点、对比、alt | 01, 05 | W3C 原文 + 浏览器实测 |
| 10 | `ui-ux-notes-10-prototyping` | 原型：三档保真度、可点击原型、验证假设 | 04, 06 | 自己的一张真实原型 |
| 11 | `ui-ux-notes-11-usability-testing` | 可用性测试：任务设计、指标、出声思考 | 02, 04 | 本机最小实验 |
| 12 | `ui-ux-notes-12-product-practice` | 产品实践：把前面的东西装进一个真实项目 | 全部 | 饰品站 / 轮毂站 / 本仪表盘 |

**写作顺序不等于编号顺序**。按依赖写：0 → 1 → 4 → 5 → 3 → 8 → 9 → 6 → 7 → 10 → 实验 → 2 → 11 → 12。

02 和 11 共用一次最小实验（3 人 × 15 分钟 × 2 个任务），协议与记录表在
博客设计助手的 workspace：`research/ui-ux-roadmap/10-usability-test-protocol.md`。
实验要提前招人，它依赖别人的时间，是全系列唯一不能只靠坐在电脑前推进的一环。

## 五、正文骨架（每篇照这个，不多不少）

骨架里的「（…）」是占位行，写完必须删掉；不要用 HTML 注释当写作提示——
站内没有裸 `<!-- -->` 的先例，不要当第一个试的人。

```mdx
---
title: "…"
date: "YYYY-MM-DD"
summary: "…"
tags: ["UI/UX", "设计"]
status: draft
lang: zh
series: "UI/UX 设计笔记"
seriesOrder: 1
domains: [creative-production]
format: tutorial
englishSummary: "…"
---

（开篇：三句话，说清这个域最容易学错的地方。删掉占位行。）

> （一句话结论。删掉全文只留它，仍然成立。）

## 一、<第一个可照做的判断>

…

## 二、<第二个判断>

…

## 三、<第三个判断>

…

## 案例：（真实页面）/ 反面

…

## 练习

1. …

## 边界与来源

<Callout type="info" title="这条我只核到这一步">
…
</Callout>

## 系列里的位置

- 前置：…
- 下一站：…
```

七节对应固定职责：

| 节 | 职责 | 验收 |
| --- | --- | --- |
| 开篇 | 这个域最容易学错的地方 | 不出现「本文将介绍」 |
| 结论 | 能独立读懂 | 删掉全文只留它仍然成立 |
| 核心 1–N | 可照做的判断 | 每节能出一个选择题 |
| 案例 | 真实页面 + 反面 | 有具体尺寸/具体页面，不是泛例 |
| 练习 | 1–3 个，1 小时内能做完 | 做完能指出「哪里还不对」 |
| 边界与来源 | 规范原文 + 不敢断言的部分 | 有 `Callout` 标未知 |
| 系列位置 | 前置 + 下一站 | 链接都真实存在 |

两条硬规则：

1. **每篇 1–3 张图，至少 1 张。** 按 `content-style-guide.md` 第 7 节选档，mermaid 优先；
   图里的每个数字/关系，正文必须有文字表述。
2. **每条断言要能回答「这是规范、是经验、还是我的判断」。** 三者混着写成一种语气，是这类文章最大的失分点。

## 六、每篇的闸门

```bash
cd ~/Documents/PersonWebsite
node --experimental-strip-types scripts/check-mdx.ts "content/blog/<slug>.mdx"
npm run images:check
npm run content:audit
npm run content:slop
npm run typecheck
```

- `check-mdx.ts` 一次只报第一个错，修完重跑。
- `content:slop` 最容易拦：整篇纯讲解会报 `no-person`（连续 5 段无第一人称）。
  这不是让你加「我觉得」，是提醒这 12 篇必须有真实动手的部分。
- 用了 mermaid：源码通过不算过，要在浏览器里看真实 SVG，确认无 `.mermaid-error`、手机宽度下标签不糊。

预览走 `/labs/drafts/<slug>`。`draft → published` 与 `push main` 由 Coya 决定。

## 七、和交互页的关系

`/labs/ui-roadmap` 是评估用的工作台（`robots: noindex`，不进导航、不进 sitemap）。

**先有文章再有节点**：节点上的 `article` 只有文章真写出来才填，否则点进去就是死链。
概念名（`concepts`）先以纯文本存在，文章写完再升级成节点。

### 落地时认下的四个技术风险（2026-12-16）

| 风险 | 处理 |
| --- | --- |
| 新依赖 `@xyflow/react`（^13.1.0） | 只给 `/labs` 用，不进主链路；构建已验证 313 个静态页全过 |
| `"use client"` 与「Server Component 优先」冲突 | 在组件头注释里写明这是明确破例，且关在评估页里 |
| 画布在手机上不可用 | 640px 以下不挂载画布，改为同一份数据的列表（纯 CSS 切换，无水滴不一致） |
| React Flow 默认色走 `light-dark()`，会掉进深色 | 在容器上钉死 `color-scheme: light` + 一串 `--xy-*` 变量 |

数据文件：`lib/ui-roadmap.ts`（12 个域 + 依赖边 + 每域 4–5 个概念名）。
页面：`app/(site)/labs/ui-roadmap/page.tsx` + `components/labs/ui-roadmap.tsx`。

当前进度：12 个域里 **3 个已有文章**（01 / 04 / 05），其余标 `todo`，节点上能看出区别（红框 = 能点进去）。
