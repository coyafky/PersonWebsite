# Astryx × theme-matcha 迁移

基线：`bf4d634`。目标是在不改变内容、路由、MDX 数据结构、SEO/metadata、交互与可访问性的前提下，把全站视觉主题和主要渲染组件迁移到 Astryx + `@astryxdesign/theme-matcha`。

## 依赖与主题接入

- 依赖：`@astryxdesign/core@0.7.36`、`@astryxdesign/theme-matcha@0.7.36`（React 19，Next 16.2.7）。
- 使用 `npx @astryxdesign/cli theme add matcha` 生成 `astryx-themes.ts`，由生成模块导入 `@astryxdesign/theme-matcha/built`、`theme.css` 与 `fonts.css`，默认主题 `matcha`。
- `app/styles/astryx-foundation.css` 按官方顺序引入 `@astryxdesign/core/reset.css` 和 `@astryxdesign/core/astryx.css`。
- `app/providers.tsx` 挂载 Astryx `Theme`、`InternationalizationProvider`（zh-CN）与 `LinkProvider`（Next `Link`），未引入 Tailwind 或 StyleX 编译步骤。

## 主题层：颜色、字体、亮/暗切换

- 颜色、字体、字号、间距、圆角、阴影、边框、焦点等语义 token 全部来自 `theme-matcha`；`<html lang="zh-CN" data-astryx-theme="matcha">` 服务端即带主题标记，避免首屏主题错位。
- 亮/暗/跟随系统由新的轻量模式 provider 管理：`localStorage` 键 `coya-theme`，`app/layout.tsx` `<head>` 内联脚本在首次绘制前写入 `data-theme` 与 `color-scheme`；React 侧在 layout effect 中同步 Astryx `Theme mode`。仓库原先没有实际使用 `next-themes`（尽管依赖仍在），因此不叠加两套主题状态。
- 导航栏新增主题切换按钮（Astryx `IconButton`，`aria-label` 随模式变化）。
- `app/styles/astryx-matcha.css` 是唯一桥接层：把旧布局变量（`--background` / `--surface` / `--text` / `--accent` / 字体与圆角等）映射到 Astryx 语义 token，并在 `.theme-surface` 上重新声明，使 legacy CSS 与 Astryx 组件在亮/暗模式下共享同一套值。
- 停止引入 `collage-*.css` 覆盖层；布局专用 CSS（网格、媒体比例、工具、实验室、图库双栏等）保留为局部样式，但统一消费 Astryx tokens。`html`/`body` 位于 Astryx Theme 子树之外，使用 matcha 亮暗底色与正文色作兜底。

## 组件层覆盖

### Astryx 原生组件重写

- Layout / Navigation / Footer：`Link`、`Icon`、`IconButton`、`Button`、`Heading`、`Text`、`Divider`。
- 排版与 MDX：`Heading`（h1–h4）、`Link`、`Text`、`Code`、`CodeBlock`、`Blockquote`、`Banner`（Callout）、`Collapsible`（Accordion）、`TabList` / `Tab`（Tabs）、`Card`（GitHubCard / LinkPreview / Terminal）。
- 卡片与列表：首页 8 个 section（`PersonalHero`、`HomePathways`、`LatestActivity`、`LearningIndex`、`FeaturedProjects`、`FeaturedWriting`、`LabPreview`、`AboutContact`）、`ContentCard`、`CollectionList`、博客/项目/笔记卡片、`SkillCard`、`RelatedPosts`、`SeriesNav`、`PostNav`、`ProjectDetails`、`Pagination`（`Card`、`Button`、`Badge`、`Heading`、`Text`、`Link`）。
- 文章与图库：文章头、代码块、分享按钮、目录、返回顶部、搜索弹层、图片 Lightbox 关闭按钮、图库列表/详情/提示词面板/缩略图切换。
- 主要页面：首页、博客列表与详情、专栏、项目、Skills、视觉作品、标签、时间线、工具索引/详情、研究、YouTube 索引与项目详情页标题/摘要/返回入口。

### 保留的局部 Native 元素（已 token 化）

- 交互密集型工具与实验组件：番茄钟/倒计时/音乐库、Visual DNA builder、motion-lab、ui-roadmap、Mermaid 与自定义 SVG/Canvas 图块。
- 搜索弹层的输入框和关闭按钮：保留原生 `<input>` / `<button>` 以满足现有 E2E 选择器与 `<dialog>` 可访问行为（Astryx Button 内部会产生额外的 `role="status"` live region，导致搜索断言与屏幕阅读器重复播报）。
- 图库/文章页由内容驱动的媒体与专用网格继续使用 `next/image` 与局部 CSS；`daily-log`、`youtube` 详情、`topics`、`labs` 等页面的少量链接仍为 `next/link` 或原生标签，但样式已通过桥接层消费 Astryx tokens。

## 验收与证据

- `npm run typecheck` 通过。
- `npx eslint . --ignore-pattern ".cindy-worktrees/**"`：0 errors（5 个既有 warnings）。
- `npm run test`：120 pass / 1 既有失败（YouTube album 日期断言，与本次无关）。
- `npm run build` 通过（包含 prebuild 图片 manifest / 校验）。
- `verify.py drive all --run-id astryx-matcha-final2`：8/8 功能 PASS（home-navigation、home-journey、search、blog-reading、columns、projects、skills、gallery）。
- EgoLite 视觉验证（`02_Evidence/screenshots/astryx-matcha-visual2/`）：桌面亮/暗首页、博客详情、项目、Skills、图库详情，以及 390px 手机亮/暗首页；确认主题切换按钮、`localStorage` 持久化、无横向溢出（390 → 390）、明暗模式 compute 颜色与截图一致。

## 遗留 / 后续

- `next-themes` 依赖仍在 `package.json`，当前未被引用；后续可移除以免误导。
- `theme-matcha` 的 Playwrite US Trad 对英文标题为手写体、中文回退到系统衬线；如果品牌方向需要更克制的标题，可在后续用 `defineTheme({extends})` 覆盖 heading 字体。
- 工具页/实验室等交互组件的原生控件尚未逐一替换为 Astryx 表单组件，目前通过 token 化 CSS 与 Astryx 主题保持一致。
