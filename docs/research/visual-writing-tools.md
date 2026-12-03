# 视觉写作工具评估 — Phase 07 上游研究

- 日期：2026-12-03
- 状态：**研究完成，最小试点待做**
- 证据来源：`git ls-remote` 实测 head ｜ GitHub API 目录树 ｜ `raw.githubusercontent.com` 读 SKILL.md / package.json ｜ 本机已装工具实测
- 所有结论均以实测为准，未采纳 Phase 07 文档中未经核实的表述

---

## 0. 结论先说

1. **站点没有任何图表运行时**。`package.json` 依赖里与图表相关的只有 `mermaid`。**Plotly / AntV / chart.js 都没有**。这是最大的架构约束：Phase 07 假设的「Plotly / AntV 图表档」目前**不存在**，要用就得新引一个运行时。
2. **`diagram-design` 技能事实上已不存在**。Phase 07 称它「已有研究基础，检查是否已安装」—— 实测 `~/.config/alma/skills/diagram-design` **已被删除**（应是 12-03 Tier C 清理的 1,042 个扇出目录之一），只剩 `~/.config/alma/tools/diagram-design-repo/` 的源码 checkout。
3. **`baoyu-skills` 点名的四个技能全部存在**，且多出一个 `baoyu-diagram`（版本 1.118.0，比另外几个都新）。名称没有迁移，Phase 07 的担心不成立。
4. **项目已有成熟的图像与图解管线**：`images:add` / `images:check` / `images:manifest` / `excalidraw:add` / `mdx:check`。视觉工作应**接进这条链**，不另建。
5. **站点是纯 light 主题**（`color-scheme: light`，无 `.dark` 分支）。所以任何「深/浅双主题」产出（baoyu-diagram 会出两张 SVG）**只能用浅色那张**。

---

## 1. 候选逐项评估

### 1.1 atlassian-labs/data-visualization-skill

| 项 | 值 |
|---|---|
| head | `712f1da3` |
| 许可证 | 见仓库 `LICENSE` / `NOTICE`（Atlassian 实验室项目） |
| 结构 | `skills/visualization/SKILL.md` + `references/chart-patterns.md` |
| 形态 | **纯提示词技能，无运行时依赖** |
| 真实内容 | Plotly `graph_objects` 的样式前导块（`get_layout` 函数 + STYLE SETTINGS 段），强调「最大化数据、最小化装饰」：浅网格、无 chart junk、直接标注、统一调色板、创建日期注释 |

**关键判断：它产出的是 Python 代码，不是网页组件。**
这条技能的服务对象是「在 Jupyter / 脚本里出图」。本站是 Next.js，**没有 Python 运行时**。要用它的产物只有两条路：

- **路 A**：本地跑 Python + Plotly → 导出 SVG/PNG → `images:add` 入库。**静态图片，零前端依赖。**
- **路 B**：前端引 Plotly.js 做交互图。**为它引入 ~3MB 运行时，与「轻量可持续」冲突。**

→ **采纳路 A**。技能本身可以只取「图表选择 + 调色板 + 去装饰」的规则，不必装 Plotly Python 包。

### 1.2 antvis/Infographic

| 项 | 值 |
|---|---|
| head | `7d36ff45` |
| npm 包 | `@antv/infographic` **v0.2.20** |
| 许可证 | MIT |
| 定位 | 声明式信息图渲染框架，SVG 输出，有 SSR 入口（`./ssr`） |
| 版本风险 | **0.x** —— API 未稳定，升级可能破坏。Phase 07 把它列 P0 需要打折 |

**判断：值得试，但不能进正文运行时。**
正确用法是**构建期/本地渲染成静态 SVG**，产物走 `images:add`。理由：0.x 版本的前端运行时一旦在 69 篇文章的构建链里出问题，代价远大于一张图。

### 1.3 nicobailon/visual-explainer

| 项 | 值 |
| --- | --- |
| head | `2b6eecc6` |
| 结构 | `plugins/visual-explainer/SKILL.md` + **11 个 command**：compare / diff-review / fact-check / generate-slides / generate-video / **generate-visual-plan** / generate-web-diagram / plan-review / project-recap / state-machine |
| 形态 | 纯提示词 + HTML 产出，无运行时 |

**最有价值的不是画图，是 `generate-visual-plan`。**
这和 Phase 07 第 8 节的 `visual-plan.json` 契约直接对应 —— 它已经定义好了「先规划视觉、再产出」。**建议只借鉴这个 command 的结构，不整包装。**

⚠️ 它输出的是**整页 HTML**。Phase 07 明说「不直接把整页 HTML 塞进 MDX」—— 本站 MDX 只认 `components/mdx-content.tsx` 里映射过的组件，裸 HTML 会被当作文本或直接报错。所以**只能当"先在浏览器里预览设计，再转成静态图或已有组件"的中间环节**。

### 1.4 cathrynlavery/diagram-design

| 项 | 值 |
|---|---|
| head | `d683918d` |
| 技能安装状态 | ❌ **已不存在**（`~/.config/alma/skills/diagram-design` 被删） |
| 源码 checkout | ✅ 仍在 `~/.config/alma/tools/diagram-design-repo/`（含 30+ 校验器） |
| 曾用成果 | 57 张结构图、样板 `daily-work-note.struct.html` |

**判断：不必重装。** 它的核心价值（nested 嵌套结构图 + 几何校验器）已有本地 checkout 可用；而本站已有 `excalidraw:add` 覆盖「精确坐标图」这一档，功能重叠。**保留 repo，不装技能。**

⚠️ 历史教训要带上：`verify-geometry.py` **只校验节点与 label mask 重叠，不校验裸 `<text>`** —— 我上次被方块盖住文字它却报 0 findings。

### 1.5 JimLiu/baoyu-skills ⭐

head `7812d665`（HEAD commit `bf1ff07`）。22 个技能，Phase 07 点名的四个**全部存在**：

| 技能 | 版本 | 依赖 | 用途 |
|---|---|---|---|
| `baoyu-article-illustrator` | 1.117.4 | — | 分析文章结构、定位需要配图的位置、**Type × Style × Palette** 三维出图 |
| `baoyu-cover-image` | 1.117.5 | — | 封面：5 维（type/palette/rendering/text/mood）× 11 调色板 × 7 渲染风；支持 2.35:1 / 16:9 / 1:1 |
| `baoyu-infographic` | 1.117.4 | — | 信息图：**21 种布局 × 22 种风格** |
| `baoyu-diagram` | **1.118.0** | — | SVG 图：暗/浅双主题 + @2x PNG，**零网络加载** |
| `baoyu-image-gen` | 2.2.0 | **`bun` 或 `npx`** | 多后端生图（GPT Image 2.5 / Azure / Google / OpenRouter / DashScope / GLM-Image / MiniMax / 即梦 / Seedream / Replicate / Agnes） |

**三条关键判断：**

1. **`baoyu-image-gen` 与我们已有的 `micu-image` MCP 功能重叠。** 而且它需要 `bun`/`npx`，还要配各家 API key。**除非 micu-image 不可用，否则不接。** 记忆里 micu-image 走 `gpt-image-2`，已配好代理。
2. **`baoyu-diagram` 是最被低估的一个。** 它出**自包含 SVG（CSS 自定义属性做主题、零网络请求）**，这恰好绕开 Phase 07 最担心的「不能把任意 HTML 塞进 MDX」—— 自包含 SVG 可以直接当图片资产入库。而且它比 mermaid 多一层样式控制，比 Excalidraw 多一层可编程性。
3. **`baoyu-article-illustrator` 的 Type × Style × Palette 正是 Phase 07 第 7 节说的那个思路** —— 文档说「适合作为文章插画规划参考」，实测确认它就是这么设计的。

### 1.6 其余候选

| 项目 | 判断 |
|---|---|
| `huangrx6/agent-skills: diagram-authoring` | P1 备选。head `4e56f18a`。Excalidraw/draw.io/Mermaid 三选一生成 —— 我们已有 `excalidraw:add` 与 mermaid，**功能重叠，暂不接** |
| `jgraph/drawio` | head `87d742c0`。桌面/Web 编辑器，**无 CLI 集成路径**，按需手用 |
| `mermaid-js/mermaid` | head `d2409dc1`。**已装 ^11.15.0 且 63 个内容文件在用**，继续作为 A 档首选 |
| `podo/design-agent-skills` | 纯目录，P2 研究入口，不安装 |

---

## 2. 「表现形式路由」的本站落地版

Phase 07 第 3 节的表格是基于「有 Plotly/AntV 运行时」写的。本站真实情况必须改写：

| 要表达的关系 | Phase 07 建议 | **本站真实可用** |
|---|---|---|
| 观点、推理、故事 | 段落 | ✅ Markdown |
| 精确数据、规格、对比 | 表格 | ✅ GFM + `MdxTable` |
| 排名、类别差异 | Plotly 条形图 | ⚠️ 单张静态图（Python Plotly 导出 SVG）或 AntV 构建期渲染 |
| 时间变化 | Plotly 折线图 | ⚠️ 同上；**运行时图表不存在** |
| 分布、相关性 | Plotly 散点 | ⚠️ 同上 |
| 阶段流转、条件分支 | Mermaid | ✅ `Mermaid` 组件（已在用，63 篇） |
| 服务调用、时序 | Mermaid | ✅ 同上 |
| 模块依赖、架构 | Excalidraw / draw.io / diagram-design | ✅ `excalidraw:add`（源码文本可版本控制） |
| 文档树、代码结构 | FileTree / 代码块 | ✅ `FileTree` / `CodeTabs` / `Terminal` |
| 主题型信息卡、生命周期 | AntV Infographic | ⚠️ 只走构建期 → 静态 SVG |
| 参数影响、算法行为 | MDX 控件 | ⚠️ **现有映射里没有 Slider**。只有 `Tabs` / `Tab` / `Accordion` / `Timeline` / `LightingDirectionCarousel`。**写 Slider 会失败** |
| 抽象概念隐喻、作者角色 | 插画 | ✅ `baoyu-article-illustrator` + `micu-image` |

### 🔴 必须记住的两条硬约束

1. **MDX 只认 17 个组件**（`components/mdx-content.tsx` 的 `components` 对象）：
   `Callout` `Timeline` `Tabs` `Tab` `Accordion` `CodeTabs` `FileTree` `Terminal` `GitHubCard` `LinkPreview` `Mermaid` `Tweet` `YouTube` `VisualDnaBuilder` `VisualStorytellingFramework` `ImageCaptionGrid` `ImageCaptionItem` `ImageTextList` `ImageTextItem` `LightingDirectionCarousel`（＋ `img`/`pre`/`table` 的替换实现）。
   **除此之外任何组件名都会让 `mdx:check` 失败。** Phase 07 说的 Slider / Steps 在本站**不存在**。

2. **`mdx:check` 是真门禁**：`npm run mdx:check -- content/blog/xxx.mdx` → 实测现有文章返回 `通过 … · published · 0 种组件 · 7 张图片`。**写稿后必须跑。**

---

## 3. 首批采纳组合（最小集）

| 档 | 工具 | 怎么接 |
|---|---|---|
| A 文本图 | **mermaid（已有）** | 直接写围栏 |
| B 精确坐标图 | **`excalidraw:add`（已有）** | `.excalidraw` 源 → WebP → manifest |
| B+ 自包含 SVG | **`baoyu-diagram`（新，只取产出）** | 生成 SVG → `images:add` 入库；**只用 light 主题那张** |
| C 数据图 | **Atlassian 规则 + Python Plotly 本地导出** | 静态 SVG/PNG → `images:add`；**不引前端运行时** |
| D 信息图 | **AntV Infographic（构建期）**，可选 | 0.x，先做一张验证再决定 |
| E 插画/封面 | **`baoyu-article-illustrator` + `baoyu-cover-image` + 已有 `micu-image`** | 复用现成生图后端，不接 `baoyu-image-gen` |
| F 复杂解释预览 | **`visual-explainer` 的 `generate-visual-plan` 思路** | 只借规划结构，不整包装 |

**明确不做的**：不引 Plotly.js / AntV 前端运行时；不装 `baoyu-image-gen`；不重装 `diagram-design` 技能；不建通用 UI 组件库。

---

## 4. 待用户提供 / 待确认

| # | 事项 | 说明 |
|---|---|---|
| 1 | **Coya 吉祥物源图** | Phase 07 给的链接是 `chatgpt.com/library?file_id=...`，**需要登录态，本机取不到**。全盘 `find` 无 `*coya*` / `*mascot*` / `*吉祥物*` 图像文件。**没有源图就不做插画角色一致性**（Phase 07 明令「不从 URL 猜测或替换」） |
| 2 | 数据图是否真要 | 目前博客基本没有真实数据集。**没有真实数据就不做数据图** —— 这是 Phase 07 第 5 节的硬规矩 |
| 3 | AntV 0.x 是否接受 | 版本未稳定。先做一张，验证再推广 |
| 4 | `baoyu-diagram` 是否装成技能 | 我倾向**只借产出**（让它生成 SVG，我入库），不装成常驻技能以免和 excalidraw 档冲突 |
