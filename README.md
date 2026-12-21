<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Coya 的个人网站：把学习变成能力，把想法做成项目。文章、周记、项目、学习与读书笔记全部是 content/ 下的 Markdown，由 Next.js 16 构建期渲染，部署在 Vercel">
</p>

# Coya 的个人网站

**线上地址 → [person-website-ivory.vercel.app](https://person-website-ivory.vercel.app)**

一个个人知识花园。写作、项目案例、学习笔记、读书笔记都写成 Markdown 放在 `content/` 里，由 Next.js 在构建期读取、校验、渲染。没有 CMS，没有数据库，改文件就是改站点。

内容是我自己的，代码是公开的：结构、组件和这套「文件即内容」的取舍都摆在明面上，可以读、可以借思路。

## 站点长什么样

<p align="center">
  <img src="./assets/readme/site-home.webp" width="100%" alt="首页：左侧是标题「把学习变成能力，把想法做成项目。」，右侧是最近在读、最近更新、在做的事三行状态纸片">
</p>

<p align="center">
  <img src="./assets/readme/site-writing.webp" width="49.2%" alt="写作列表：每篇文章是一张纸片卡片，带日期和主题标签">
  <img src="./assets/readme/site-projects.webp" width="49.2%" alt="项目案例：飞书多维表格加 AI 销售助理、GEOflow 自动化内容生产线，都写了职责与边界">
</p>

截图来自线上站点，不是设计稿。

| 入口 | 路由 | 里面是什么 |
| --- | --- | --- |
| 写作 | `/blog` · `/columns` | 长文，以及按主题聚合的专栏 |
| 项目 | `/projects` | 案例：解决了什么问题、我做了什么、边界在哪 |
| 笔记 | `/notes` · `/learning` | 学习笔记，按主题归类 |
| 读书 | `/book-list` | 按书归档的读书笔记 |
| 周记 | `/weekly` · `/diary` | 垂直时间线上的近期记录 |
| 工具 | `/tools` | 自建的小工具与可视化实验 |

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | Next.js 16 App Router · React 19 |
| 语言 | TypeScript（strict） |
| 内容 | Markdown / MDX，frontmatter 由 Zod 校验 |
| 解析 | gray-matter + next-mdx-remote |
| 排版增强 | remark-gfm · rehype-slug · rehype-pretty-code（shiki） |
| 图表 | Mermaid |
| 样式 | 全局 CSS + 语义 className，没有 Tailwind，没有 UI 框架 |
| 部署 | Vercel，`main` 推送即上线 |

## 内容怎么变成页面

<p align="center">
  <img src="./assets/readme/pipeline.svg" width="100%" alt="渲染链路四步：content/ 目录 → gray-matter 与 Zod 校验 frontmatter → reader.ts 按 status 过滤 → App Router 页面与 Vercel 构建部署">
</p>

三条约定撑起整条链路：

1. **只有一个读文件的地方。** 所有内容 IO 都在 `lib/content/reader.ts`，也由它决定哪些内容能出现在线上。
2. **frontmatter 是硬约束。** 缺字段或类型不对，`npm run build` 直接失败，不会静默渲染出半成品页面。
3. **状态决定可见性。** `status: draft` 只在本地可见，`status: published` 才公开。Agent 生成的内容永远是 draft，改状态由我手动做。

## 本地跑起来

```bash
npm install
npm run dev        # http://localhost:3000
```

改完代码，提交前跑这几道闸门：

```bash
npm run typecheck       # tsc --noEmit
npm run lint            # eslint
npm run test            # node --test
npm run content:audit   # frontmatter、链接、配图
npm run build           # prebuild 会先跑图片清单与素材检查
```

⚠️ 这个仓库没有 `npm run check`。上面几道分开跑，别猜一个总闸门。

## 目录结构

`app/` 只有路由，`components/` 只有组件，`lib/` 只有纯逻辑，`content/` 是内容本身。

<details>
<summary>展开看完整结构</summary>

```text
app/(site)/      路由：/blog /weekly /projects /notes /gallery /tags ...
components/      首页区块、画廊、MDX 渲染器、UI 原语
lib/content/     reader.ts（唯一的文件读取层）· schemas.ts（frontmatter 契约）
lib/             视图模型与纯函数，可单测
content/         Markdown 内容，一个栏目一个目录
public/          图片、字体、图标
assets/readme/   README 的视觉素材，SVG 由 source/build.py 生成
docs/            spec、内容规范、Agent 工作流
scripts/         内容审计、图片清单、知识库同步
```

</details>

## 内容规则

- 所有中文内容遵循 `docs/agent/content-style-guide.md`
- 不编造效率提升、客户评价、任职信息或上线成果
- 没验证过的管线，限制要和成果一起写
- 学习类内容只报「已收录多少篇」，任何进度都必须来自真实字段

## 已知边界

- 单作者、单人维护。没有多语言版本，没有评论系统。
- 内容与代码同仓，改一行文字也会重新构建整站——这是刻意换来的简单。
- 视觉实验（`/gallery`、`/labs`）是公开的练手，不代表成品质量。

## 许可

文章、图片与个人材料的版权归作者所有，请勿转载或再发布。

代码部分（`app/`、`components/`、`lib/`、`scripts/`）可以阅读和参考，但请当作一个个人的实现，而不是能直接套用的模板。
