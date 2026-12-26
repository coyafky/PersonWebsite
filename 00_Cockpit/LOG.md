# LOG

> 倒序记录每次改动。每条写清目标、变更、证据与结果。模板见 `_Templates/tpl-log-entry.md`。

## 2026-12-26 — Shirone 全站迁移

- 原工作区快照 backup/pre-shirone-1226 @ 915293e，迁移分支 feat/shirone-1226。上游 LyraVoid/Shirone @ 2f70fe06ea7bdefd5158a845c38d3c0006d4be2a。稀疏检出源码、桌面与移动横幅，不采用未完整的 tarball。
- 删除 Next 应用与首页，接入 Shirone 中文导航、文章、内容目录、图库、工具和独立栏目。content 原稿保留，311 条公开记录与 7 篇文档进入目录。旧 React 交互示例部分静态化，Labs 排版样板入口合并，草稿预览不公开。
- Node 26.15.1，pnpm 11.28.2。pnpm check 0 错误、0 警告、1 条上游弃用提示。pnpm build 999 个静态页面（含跳转），Pagefind 322 页。pnpm test 2/2。node scripts/verify-learning-frontmatter.mjs 100/100。pnpm images:check 与 gallery:check 均无错误，31 条未用图提示。pnpm content:audit 原稿 3 处失效引用，转换时保留文字，扫描 dist 的本地图片和链接无缺失。
- 浏览器使用 python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch → doctor → drive all --run-id shirone-1226-4 → cleanup（VERIFY_PORT=4318）。8/8 通过，桌面 1440px 和手机 390px 有截图。专栏跳转曾报 favicon.ico 404，补用原图标后 drive columns --run-id shirone-1226-5 通过且控制台无错误，已 cleanup。
- 早期运行 shirone-1226 的 Python 静态服务重置连接，手机导航与搜索失败。shirone-1226-2 启动时 CLI 转后台，已停止并切换前台。shirone-1226-3 阅读、专栏、项目、技能、画廊的无尾斜杠地址返回 404，改为兼容两种地址并复测通过。
- 本机 3100 已切换到 Astro Preview。未经推送或部署。发布前复核域名、主题横幅和原稿日期，原有 2026-12-29 文章已标 published。pnpm peers check 提示上游 Sentry 插件与 Rollup 2 的 peer 范围不一致，未导致本地构建失败。

## 2026-12-26 — UI 设计规范审计与修复

- 目标：按最新 UI 设计规范（克制、去装饰、稳定布局、统一组件）审计全站，修复 AI 式过度设计和交互细节。
- 变更：
  - 删除 CollectionList 与 10 个页面标题上方的全大写英文眉标；移除 Home Hero、Visual DNA、Lighting Direction、Daily Log、外贸专栏、Facebook 专辑中的装饰性 kicker/编号/印章。
  - 首页、卡片、标签、技术栈、工具、时间线等移除普通元数据的 Astryx 彩色/胶囊 `Badge`，改为正文或纯文本链接；`StatusBadge` 改为纯文本。
  - 统一卡片为单层细边框、去阴影/嵌套；移除 hover 位移/缩放/阴影变化，移除图库渐变遮罩、导航/播放条/实验组件毛玻璃与 Visual DNA 渐变头部；保留焦点可见与语义。
  - 收紧页面顶部留白与文章标题字号/行高；技能卡流程预览改为紧凑文本条；Daily Log/外贸/Facebook 卡片去旋转与多层阴影；项目卡片增加明确“查看案例 →”等点击提示。
  - 元数据/日期/标签统一正文字体，等宽字体仅保留给代码、命令、日志与 ID；摘要与 `englishSummary` 重复时不再渲染两份。
  - 更新 `docs/agent/ui-design-rules.md` 并写入 `AGENTS.md` 引用；审计报告在 `02_Evidence/audits/ui-audit-2026-12-26.md`。
- 证据：
  - `npm run typecheck`、`npx eslint . --ignore-pattern ".cindy-worktrees/**"`（0 errors / 5 既有 warnings）、`npm run build` 通过；`npm run test` 120 pass / 1 既有失败（YouTube album 日期断言）。
  - `verify.py drive all --run-id ui-guideline-final`：8/8 PASS。
  - EgoLite 多视口截图与检查在 `02_Evidence/screenshots/ui-audit-2026-12-26/`（1920×1080、1440×900 亮/暗、1280×720、390×844 亮/暗、hover/focus）；修复前截图在 `before/`；10 个主要页面自动化检查无渐变、无毛玻璃、无元数据等宽字体、无横向溢出。
- 结果：UI 规范问题已修复并通过功能/多视口回归；未 commit / push / deploy。

## 2026-12-26 — 全站 Astryx × theme-matcha 迁移

- 目标：把全站主题层与主要渲染组件从自写 CSS/拼贴覆盖层迁移到 Astryx + `@astryxdesign/theme-matcha`，并补齐亮/暗模式切换与验证。
- 变更：
  - 安装 `@astryxdesign/core@0.7.36`、`@astryxdesign/theme-matcha@0.7.36`，运行 `npx @astryxdesign/cli theme add matcha` 生成 `astryx-themes.ts`。
  - 新增 `app/providers.tsx`（Astryx `Theme`、`LinkProvider`、`zh-CN` i18n、`.theme-surface` 与 `localStorage` 模式管理）、`components/theme-toggle.tsx`；`app/layout.tsx` 加入首屏前内联主题脚本与 `data-astryx-theme="matcha"`。
  - 新增 `app/styles/astryx-foundation.css`（Astryx reset/astryx.css）与 `app/styles/astryx-matcha.css`（legacy 变量 → Astryx token 桥接、明暗兜底、排版修正）；移除 `collage-*.css` 引入。
  - 重写导航、页脚、首页 8 个 section、卡片/分页/Callout/搜索/目录/返回顶部/图库/提示词面板/分享/文章头与 MDX 渲染组件（Heading、Link、Code、CodeBlock、Blockquote、Banner、Collapsible、TabList、Card、Badge、Button 等）；文章、博客/专栏/项目/Skills/图库/工具/研究/时间线/标签/YouTube 等重点页面接入 Astryx 语义组件。
  - 新增规格 `01_Specs/features/astryx-matcha.md`，记录原生 Astryx / 局部 token 化样式的边界与遗留。
- 证据：
  - `npm run typecheck` 通过；`npx eslint . --ignore-pattern ".cindy-worktrees/**"` 0 errors（5 个既有 warnings）；`npm run test` 120 pass / 1 既有失败（YouTube album 日期断言）；`npm run build` 通过（含 prebuild 图片 manifest / 校验）。
  - `verify.py drive all --run-id astryx-matcha-final2`：8/8 PASS；早期 run `astryx-matcha-2026-12-26` / `-b` / `-c` 记录并修复了搜索 live region 与路由 networkidle 问题。
  - EgoLite 亮/暗与桌面/390px 手机截图保存在 `02_Evidence/screenshots/astryx-matcha-visual2/`（`home-light-desktop.png`、`home-dark-desktop.png`、`home-light-mobile.png`、`home-dark-mobile.png`、`blog-detail-dark.png`、`projects-dark.png`、`skills-dark.png`、`gallery-detail-dark.png` 等），确认切换按钮、持久化、颜色与无横向溢出。
- 结果：迁移代码与验证完成，未 commit / push / deploy；建议审阅合并回主分支。

## 2026-12-26 — Payload Page 渲染适配层最小版（fixture 驱动）

- 目标：先确认原生内容渲染方式（MDX 文件 → gray-matter/Zod reader → next-mdx-remote → 组件映射/HomeRenderer 显式 switch），再为 Payload `Pages` 提供一层不引入 `payload` 依赖的纯函数适配层 + 原生组件渲染器。
- 变更：
  - 新增 `lib/payload/types.ts`（`ContentBlock` 判别式联合 / `NativeImage` / `NormalizedPayloadPage`）、`links.ts`（`safeHref` 白名单）、`schemas.ts`（Zod 校验 Payload Page / Lexical / Media / Blocks）、`normalize.ts`（`normalizePayloadPage` + `lexicalToPlainText`，`content`→richText 列、`mediaBlock`→image、`cta`→callout、`archive(selectedDocs)`→cardGrid，未知 block 跳过并告警；支持 `assetBaseUrl` / `resolveDocHref` / `onWarning`）。
  - 新增真实 fixture `lib/payload/fixtures/payload-page-home.json`（AstryxPayloadLab `GET /api/pages?where[slug][equals]=home&depth=2`）与 snapshot `payload-page-home.normalized.json`、测试 `lib/payload/normalize.test.ts`（8 项）。
  - 新增 `components/payload/{PayloadRenderer.tsx,LexicalContent.tsx,PayloadImage.tsx}`：显式 switch + `never` 穷尽检查，Lexical AST → React（无 dangerouslySetInnerHTML），复用 `Callout` / `ImageCaptionGrid` / `ImageCaptionItem` / `markdown-body`。
  - `components/content-image.tsx` 新增可选 `meta`（宽高/blurDataURL）；`components/image-caption-grid.tsx` 的 `ImageCaptionItem` 新增可选 `imageMeta`；既有调用不受影响。
  - 新增 spec `01_Specs/features/payload-page-rendering.md`。
- 验证：
  - `node --test --experimental-strip-types lib/payload`：8/8 pass（含 fixture snapshot）。
  - `npm run typecheck`：exit 0；目标文件 ESLint 0 errors；`npx eslint . --ignore-pattern ".cindy-worktrees/**"` 0 errors / 6 既有 warnings（`.cindy-worktrees/upbeat-babbage` 残留副本会让无忽略的 lint 报大量错误）。
  - `npm run build`：exit 0。
  - `npm run test`：128/129，唯一失败为既有 YouTube album 断言；未新增失败。
- 结果：适配层与渲染器最小版落盘，尚未接入任何路由/reader、未改 `next.config.mjs`、未提交 commit（仓库内另有用户原有未提交改动，勿 revert/commit）。

## 2026-12-24 — Astro 学习笔记 23：部署到 Cloudflare

- 目标：完成「Astro 学习笔记」第 23 篇《部署到 Cloudflare》，以官方 Cloudflare 部署指南为主线，覆盖 Workers、Wrangler、CI/CD 配置与适用边界。
- 来源：核对 Astro 官方中文文档 [部署你的 Astro 站点至 Cloudflare](https://docs.astro.build/zh-cn/guides/deploy/cloudflare/)，并用「按需渲染」「Sessions」「图像」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-deploy-cloudflare.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 23`，文末附 1–22 篇系列前文链接。
  - 正文覆盖 Cloudflare Workers 与 Pages 迁移提示、前提条件、Wrangler 部署五步（安装 CLI、`astro add cloudflare` 适配器、静态与 SSR 两套 `wrangler.jsonc`、本地预览、部署）、Workers Builds CI/CD 配置、自定义 404、`not_found_handling`、Auto Minify 导致 hydration 失败、Node.js 运行时 API 兼容性排查。
  - 区分官方结论与个人判断，并与第 6、17、19、20、22 篇互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-deploy-cloudflare.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 23 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 22：Astro Sessions

- 目标：完成「Astro 学习笔记」第 22 篇《Astro Sessions》，以官方 Sessions 指南为主线，说明会话机制、存储驱动配置、各环境用法、数据类型与安全边界。
- 来源：核对 Astro 官方中文文档 [Sessions](https://docs.astro.build/zh-cn/guides/sessions/)，并用「Actions」「按需渲染」「端点」「中间件」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-sessions.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 22`，文末附 1–21 篇系列前文链接。
  - 正文覆盖 Sessions 定位与与 Cookie 的对比、存储驱动与 `session.driver` 配置、`Astro.session`/`context.session` 在页面/API 端点/Actions/中间件中的用法、首次使用自动生成与 `regenerate()`/`destroy()`、devalue 支持的数据类型、`App.SessionData` 类型声明、边缘中间件不支持会话等边界。
  - 区分官方结论与个人判断，并与第 6 篇端点、第 7 篇中间件、第 19 篇按需渲染、第 21 篇 Actions 互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-sessions.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 22 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 21：Astro Actions

- 目标：完成「Astro 学习笔记」第 21 篇《Astro Actions》，以官方 Actions 指南为主线，覆盖定义、组织、调用、错误处理、表单数据、HTML 表单 action、安全性校验与边界。
- 来源：核对 Astro 官方中文文档 [Actions](https://docs.astro.build/zh-cn/guides/actions/)，并用「端点」「中间件」「按需渲染」「内容集合」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-actions.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 21`，文末附 1–20 篇系列前文链接。
  - 正文覆盖 `defineAction()` 与 `server` 对象组织、客户端调用与 `{ data, error }`、Devalue 序列化、`.orThrow()`、`ActionError`、客户端重定向、`accept: 'form'` 与表单字段验证、`isInputError()`、HTML 表单 action 与 `Astro.getActionResult()`、session 持久化结果、`/_actions/...` 公开端点与授权检查、中间件拦截 `getActionContext()`、`Astro.callAction()`。
  - 区分官方结论与个人判断，并与第 6 篇端点、第 7 篇中间件、第 19 篇按需渲染互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-actions.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 21 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 20：Astro 服务器群岛

- 目标：完成「Astro 学习笔记」第 20 篇《Astro 服务器群岛》，以官方 Server Islands 指南为主线完整展开，控制与第 2 篇群岛架构简述的重复并互链。
- 来源：核对 Astro 官方中文文档 [服务器群岛](https://docs.astro.build/zh-cn/guides/server-islands/)，并用「群岛架构」「按需渲染」「Astro 组件」「客户端脚本」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-server-islands.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 20`，文末附 1–19 篇系列前文链接。
  - 正文覆盖 `server:defer` 与适配器前提、组件内获取内容与 Cookie、可序列化 props 类型及函数/循环引用限制、`slot="fallback"` 回退内容、构建时拆分路由与运行时请求端点、GET/2048 字节与 POST 缓存边界、`Astro.url`/`Astro.request.url` 与 `Referer`、`astro create-key` 与 `ASTRO_KEY`。
  - 区分官方结论与个人判断，与第 2 篇群岛架构、第 14 篇客户端脚本、第 19 篇按需渲染互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-server-islands.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 20 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 19：Astro 按需渲染

- 目标：完成「Astro 学习笔记」第 19 篇《Astro 按需渲染》，以官方 On-demand Rendering 指南为主线完整展开，控制与第 1 篇简述的重复并互链。
- 来源：核对 Astro 官方中文文档 [按需渲染](https://docs.astro.build/zh-cn/guides/on-demand-rendering/)，并用「数据获取」「端点」「中间件」「内容集合」「图像」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-on-demand-rendering.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 19`，文末附 1–18 篇系列前文链接。
  - 正文覆盖按需渲染与 SSR 含义、官方服务器适配器与 `astro add` 接入、`export const prerender = false`、`output: 'server'` 与 `prerender = true`、HTML 流式传输与响应头时机警告、`Astro.cookies`、`Astro.response`、`Astro.request`、服务器端点。
  - 区分官方结论与个人判断，与第 1 篇按需渲染简述及第 15、17、18 篇适配器相关特性互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-on-demand-rendering.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 19 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 18：Astro 数据获取

- 目标：完成「Astro 学习笔记」第 18 篇《Astro 数据获取》，以官方 Data Fetching 指南为主线，说明组件脚本 fetch、执行时机、框架组件、GraphQL、无头 CMS 与边界。
- 来源：核对 Astro 官方中文文档 [数据获取](https://docs.astro.build/zh-cn/guides/data-fetching/)，并用「内容集合」「端点」「Astro 组件」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-data-fetching.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 18`，文末附 1–17 篇系列前文链接。
  - 正文覆盖 `.astro` 中全局 `fetch()` 与顶层 `await`、`new URL("/api", Astro.url)`、构建时与 SSR 执行时机、组件刷新与客户端重新获取提醒、向 Astro/框架组件传数据、框架组件里的 fetch 与日志位置、GraphQL 查询、无头 CMS 接入与边界说明。
  - 区分官方结论与个人判断，明确本页未展开缓存/错误处理等机制，并与第 15 篇内容集合、第 17 篇图像缓存互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-data-fetching.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 18 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 17：Astro 图像

- 目标：完成「Astro 学习笔记」第 17 篇《Astro 图像》，以官方 Images 指南为主线，覆盖图片存放、各文件写法、Image/Picture、响应式图像、SVG 组件、授权远程图像与缓存配置。
- 来源：核对 Astro 官方中文文档 [图像](https://docs.astro.build/zh-cn/guides/images/)，并用「Markdown」「内容集合」「样式和 CSS」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-images.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 17`，文末附 1–16 篇系列前文链接。
  - 正文覆盖 `src/` 与 `public/`、`.astro`/Markdown/MDX/框架组件写法、`<Image />` 与 `<Picture />`、响应式图像与样式、SVG 组件、自定义图像组件、原生 `<img>`、`image.domains`/`remotePatterns`、集合 `image()`、`getImage()`、`alt`、Sharp 与 `passthroughImageService()`、缓存与重新验证。
  - 区分官方结论与个人判断，并与第 13 篇样式、第 15 篇内容集合、第 16 篇 Markdown 互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-images.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 17 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 16：Astro 中的 Markdown

- 目标：完成「Astro 学习笔记」第 16 篇《Astro 中的 Markdown》，以官方「Astro 中的 Markdown」指南为主线，展开文件导入与内容集合查询、<Content />、标题 ID、插件、独立页面与远程 Markdown 边界。
- 来源：核对 Astro 官方中文文档 [Astro 中的 Markdown](https://docs.astro.build/zh-cn/guides/markdown-content/)，并用「内容集合」「页面」「布局」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-markdown-content.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 16`，文末附 1–15 篇系列前文链接。
  - 正文覆盖 Markdown 文件组织、文件导入 vs 内容集合查询、导入导出属性与 `<Content />`、标题 ID 与 `rehypeHeadingIds`、remark/rehype 插件与修改 frontmatter、MDX 扩展配置、`src/pages/` 独立 Markdown 页面与 `layout` 属性、远程 Markdown 限制。
  - 区分官方结论与个人判断，控制与第 4 篇页面、第 12 篇布局、第 15 篇内容集合的重复并互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-markdown-content.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 16 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 15：Astro 内容集合

- 目标：完成「Astro 学习笔记」第 15 篇《Astro 内容集合》，以官方 Content Collections 指南为主线，说明构建时与实时集合、loader 与 Zod schema、查询渲染和路由生成。
- 来源：核对 Astro 官方中文文档 [内容集合](https://docs.astro.build/zh-cn/guides/content-collections/)，并用「页面」「路由」「Astro 组件」「布局」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-content-collections.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 15`，文末附 1–14 篇系列前文链接。
  - 正文覆盖集合与条目概念、构建时与实时集合区别及限制、`glob()`/`file()`/自定义加载器、自定义 id、Zod schema 与 `reference()`、`getCollection()`/`getEntry()`/`render()`、过滤、从内容生成路由、`live.config.ts` 与错误类型、编辑器 JSON Schema。
  - 区分官方结论与个人判断，并与第 4 篇页面、第 12 篇布局互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-content-collections.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 15 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 14：Astro 客户端脚本

- 目标：完成「Astro 学习笔记」第 14 篇《Astro 客户端脚本》，以官方「处理脚本和事件」指南为主线，整理脚本处理规则、内联与外部脚本、事件处理、自定义元素和 data-* 传值。
- 来源：核对 Astro 官方中文文档 [处理脚本和事件](https://docs.astro.build/zh-cn/guides/client-side-scripts/)，并用「Astro 组件」「群岛架构」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-client-scripts.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 14`，文末附 1–13 篇系列前文链接。
  - 正文覆盖默认脚本处理规则（TypeScript、导入打包、type=module、去重、自动内联）、未处理与 `is:inline` 脚本、本地与外部脚本引用、`addEventListener` 事件处理、自定义元素、frontmatter 变量经 `data-*`/`dataset` 传递、与 UI 框架组件结合的提醒。
  - 区分官方结论与个人判断，并与第 2 篇群岛架构、第 11 篇组件、第 13 篇样式互链。
  - 将《Astro 内容集合》顺延为系列第 15 篇并更新其互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-client-scripts.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 14 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 13：Astro 样式和 CSS

- 目标：完成「Astro 学习笔记」第 13 篇《Astro 样式和 CSS》，以官方 Styling 指南为主线，整理作用域样式、全局样式、级联顺序、Tailwind、预处理器与打包控制。
- 来源：核对 Astro 官方中文文档 [样式和 CSS](https://docs.astro.build/zh-cn/guides/styling/)，并用「Astro 组件」「布局」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-styling.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 13`，文末附 1–12 篇系列前文链接。
  - 正文覆盖作用域样式与全局样式、`class:list`、CSS 变量、向子组件传 class、外部样式表与 npm 包导入、级联顺序、Tailwind 3/4、预处理器、PostCSS、框架与 Markdown 样式、生产打包控制、`?raw`/`?url`。
  - 区分官方结论与个人判断，并与第 4 篇页面、第 11 篇组件、第 12 篇布局互链。
  - 将上一轮误编为第 13 篇的《Astro 内容集合》顺延为第 14 篇并更新其互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-styling.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 13 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 12：Astro 布局

- 目标：完成「Astro 学习笔记」第 12 篇《Astro 布局》，以官方 Layouts 指南为主线，展开页面外壳、Markdown 布局、MDX 手动导入与嵌套布局，并与第 4 篇页面、第 11 篇组件互链。
- 来源：核对 Astro 官方中文文档 [布局](https://docs.astro.build/zh-cn/basics/layouts/)，并用「Astro 组件」「页面」核对插槽、路由与内容集合边界。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-layouts.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 12`，文末附 1–11 篇系列前文链接。
  - 正文覆盖布局定位与放置、TypeScript props、Markdown 布局与 `layout` frontmatter 限制、`MarkdownLayoutProps`、Markdown 布局 Props 列表、MDX 手动导入、`meta charset` 与嵌套布局。
  - 控制与第 4 篇布局简述的重复并做互链，区分官方结论与个人判断。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-layouts.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 12 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 11：Astro 组件

- 目标：补完「Astro 学习笔记」第 11 篇《Astro 组件》（交接时落盘中断未保存），以官方 Astro 组件指南为主线，覆盖组件脚本、组件模板、props、插槽、插槽回退、传递插槽与 HTML 组件。
- 来源：核对 Astro 官方中文文档 [Astro 组件](https://docs.astro.build/zh-cn/basics/astro-components/)，并用「页面」核对边界。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-components.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 11`，文末附 1–10 篇系列前文链接。
  - 正文覆盖组件结构、模板语法、`Astro.props` 与 `interface Props`、默认插槽、命名插槽、回退内容、`<Fragment />` 传多个元素、插槽传递与 HTML 组件限制。
  - 区分官方结论与个人判断，并与第 4 篇页面、第 12 篇布局做必要互链。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-components.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 11 篇草稿已落盘；未提交 commit，未推送或部署。

## 2026-12-24 — 沉淀 AI agent 编程与项目管理说明

- 目标：基于 Kimi 官方文章，整理一份可直接照做的中文说明，覆盖任务启动、上下文交付、编程拆分、验证验收和项目经验沉淀，并对照 PersonWebsite / Pstack 的现有协作方式给出落地建议。
- 完成标准：说明写入 `docs/agent/`；明确区分文章原文观点与补充建议；在 `00_Cockpit` 留下可接手的 Task 状态与验证结果；不修改博客、业务代码，不提交、推送或部署。
- 来源：核对 Kimi 官方同文页面 <https://www.kimi.com/zh-hans/resources/ai-coding-workflow>（标题“AI 编程工作流：9 个步骤打造可靠代码”，更新于 2026-12-24）。用户提供的 `kimi.ai` 入口在当前环境异常跳到无关分享页，因此改用 `kimi.com` 同文页面读取全文；未对原文未提及的观点作扩写。
- 变更：
  - 新增 `docs/agent/ai-coding-workflow.md`，整理文章九步工作流、多 agent 与流程强度，并补充 PersonWebsite / Pstack 的任务启动、上下文任务包、拆分推进、验证门禁与 `00_Cockpit` 沉淀建议。
  - 文档内附可直接执行的任务开场模板和 Task 交接模板；明确文章原文观点与补充理解的边界。
  - 本次未改 `app/`、`components/`、`lib/`、`content/`、路由或博客内容。
- Task 交接：
  - 状态：done。
  - 交付物：`docs/agent/ai-coding-workflow.md`。
  - 已完成：全文整理、项目规则对照、模板补充、文档落盘与 `LOG.md` 留痕。
  - 未决事项：这份说明目前作为项目内协作文档，不直接公开为博客；若后续要博客化，应另开内容任务并走 `content:audit`、`mdx:check`、`build`，不直接改 `content/`。
  - 接手入口：先读 `docs/agent/ai-coding-workflow.md`，再读 `AGENTS.md`、`00_Cockpit/00_Home.md` 和本记录；核对 `git status` 与当前任务范围后再继续。
- 验证：
  - 文档引用路径检查通过：`AGENTS.md`、`00_Cockpit/00_Home.md`、`00_Cockpit/PLAN.md`、`docs/agent/content-style-guide.md`、`docs/agent/verification-workflow.md`、`.claude/skills/verify-personalwebsite/features` 均存在。
  - `npm run typecheck`：通过（exit 0）。
  - `npm run lint`：通过（0 errors，6 个既有 warnings）。
  - 新增文档的 Markdown 尾随空白检查通过；`git diff --check -- 00_Cockpit/LOG.md` 通过。
  - 范围说明：本次仅新增文档并更新 `00_Cockpit/LOG.md`，未触发站点构建和浏览器验收；未将未运行的路径记为通过。
- 结果：说明已保存为 `docs/agent/ai-coding-workflow.md`，并在 `00_Cockpit` 完成本次 Task 交接与验证留痕；未提交 commit，未推送，未部署。

## 2026-12-24 — Astro 学习笔记 10：Astro 视图过渡动画

- 目标：完成「Astro 学习笔记」第 10 篇《Astro 视图过渡动画》，以官方 View Transitions 指南为主线，说明官方能力、使用方式与边界。
- 来源：核对 Astro 官方中文文档 [视图过渡动画](https://docs.astro.build/zh-cn/guides/view-transitions/)，并用「预获取」「路由」核对关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-view-transitions.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 10`，并在文末附 1–9 篇系列前文链接。
  - 正文覆盖原生跨文档视图过渡与 ClientRouter 的区别、启用方式、transition 指令、内置与自定义动画、路由器控制、用户输入安全、回退策略、导航流程、脚本行为、生命周期事件与无障碍特性。
  - 区分官方结论与个人判断，并与第 9 篇预获取、第 5 篇路由做必要互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-view-transitions.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 10 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 09：Astro 预获取

- 目标：完成「Astro 学习笔记」第 9 篇《Astro 预获取》，以官方 Prefetch 指南为主线，说明默认行为、配置项、四种策略与适用范围。
- 来源：核对 Astro 官方中文文档 [预获取](https://docs.astro.build/zh-cn/guides/prefetch/)，并用「路由」核对链接边界。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-prefetch.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 9`，并在文末附 1–8 篇系列前文链接。
  - 正文覆盖启用方式、四种策略、defaultStrategy、prefetchAll、程序化 prefetch() 与 eagerness、ClientRouter 默认关系、浏览器支持与缓存头、@astrojs/prefetch 迁移对应关系。
  - 区分官方结论与个人判断，并与路由篇的链接机制做必要回指。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-prefetch.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 9 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 08：Astro 国际化

- 目标：完成「Astro 学习笔记」第 8 篇《Astro 国际化》，以官方「国际化（i18n）路由」指南为主线，突出路由、本地化内容组织与配置方式。
- 来源：核对 Astro 官方中文文档 [国际化（i18n）路由](https://docs.astro.build/zh-cn/guides/internationalization/)，并用「中间件」「路由」核对链路。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-i18n.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 8`，并在文末附 1–7 篇系列前文链接。
  - 正文覆盖路由逻辑、locales/defaultLocale、本地化文件夹、getRelativeLocaleUrl、prefixDefaultLocale、redirectToDefaultLocale、manual 与 middleware 函数、domains、回退、自定义路径及限制、浏览器语言检测。
  - 区分官方结论与个人判断，并与第 5 篇 redirect/rewrite、第 7 篇中间件链路互链。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-i18n.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 8 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 07：Astro 中间件

- 目标：完成「Astro 学习笔记」第 7 篇《Astro 中间件》，以官方「中间件」指南为主线，明确与页面、路由、端点篇的边界和关联。
- 来源：核对 Astro 官方中文文档 [中间件](https://docs.astro.build/zh-cn/guides/middleware/)，并用「路由」「API 端点」核对重写与端点的关联。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-middleware.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 7`，并在文末附 1–6 篇系列前文链接。
  - 正文覆盖中间件时机、基本用法、context/locals、响应改写示例、类型安全、sequence 链式调用、context.rewrite 与 next(path) 的差异、404/500 错误页面和本站对照。
  - 区分官方结论与个人判断，使用资料依据 Callout 与 locals 生命周期 warning Callout。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-middleware.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 7 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 06：Astro 端点

- 目标：完成「Astro 学习笔记」第 6 篇《Astro 端点》，以官方「API 端点」指南为主线展开，控制与第 4 篇 endpoints 简述的重复。
- 来源：核对 Astro 官方中文文档 [API 端点](https://docs.astro.build/zh-cn/guides/endpoints/)，并用「页面」「路由」核对边界。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-endpoints.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 6`，与前面 1–5 篇互链。
  - 正文覆盖端点定义、静态文件端点、动态端点、服务器端点（API 路由）、HTTP 方法、request 与请求体、重定向、两种端点选型，以及与本站 RSS/搜索路由处理器的对照。
  - 明确「HTTP 方法 / request / 重定向」属于服务器端点小节，静态端点小节官方只介绍了 `GET`。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-endpoints.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 6 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 05：Astro 路由

- 目标：完成「Astro 学习笔记」第 5 篇《Astro 路由》，以官方「路由」页为主线，突出与第 4 篇不同的动态路由、路由优先级、重定向与重写。
- 来源：核对 Astro 官方中文文档 [路由](https://docs.astro.build/zh-cn/guides/routing/)，并用「页面」与「模板指令参考」核对边界。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-routing.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 5`，与前面 4 篇互链。
  - 正文覆盖动态路由（SSG / 按需渲染）、多参数、decodeURI、剩余参数、分页、完整路由优先级顺序与官方匹配表、预留路由、配置重定向与 `Astro.redirect()`、`Astro.rewrite()` 与 `context.rewrite()`。
  - 压缩与第 4 篇重复的文件类型、布局与链接说明，只保留必要回指。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-routing.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 5 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 04：Astro 页面

- 目标：完成「Astro 学习笔记」第 4 篇《Astro 页面》，整理官方「页面」模块：支持的页面文件类型、文件路由、链接、布局、Markdown/MDX 与 HTML 页面、404/500 和局部页面。
- 来源：核对 Astro 官方中文文档：[页面](https://docs.astro.build/zh-cn/basics/astro-pages/)、[路由](https://docs.astro.build/zh-cn/guides/routing/)、[布局](https://docs.astro.build/zh-cn/basics/layouts/)、[API 端点](https://docs.astro.build/zh-cn/guides/endpoints/)、[Astro 中的 Markdown](https://docs.astro.build/zh-cn/guides/markdown-content/)，并参考内容集合说明。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-pages.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 4`，与前三篇互链。
  - 正文整理页面定义、页面类型表、基于文件的路由与静态/动态路由、页面链接、`.astro` 与布局、Markdown/MDX 页面、HTML 页面、自定义 404/500、局部页面与边界。
  - 区分官方结论与个人理解，使用资料依据 Callout 与局部页面 warning Callout。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-pages.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 4 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 03：和 AI 一起共建 Astro 站点

- 目标：完成「Astro 学习笔记」第 3 篇，围绕官方「使用 AI 工具构建 Astro 站点」指南，整理 Astro 文档 MCP 服务器与 AI 协作边界，并在文末提供可直接复制给 AI 的配置提示词。
- 来源：核对 Astro 官方中文文档 [使用 AI 工具构建 Astro 站点](https://docs.astro.build/zh-cn/guides/build-with-ai/)，核对 MCP 服务器详情、通用流式 HTTP 与本地代理配置、Claude Code CLI、Codex CLI、Windsurf 等工具入口、后台模式、健康检查端点与四条开发建议。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-build-with-ai.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 3`，与前两篇互链。
  - 正文区分官方结论与个人理解，使用 2 个 Callout 标注资料依据与「MCP 不是正确性保证」。
  - 文末「附：给 AI 的 MCP 配置提示词」可直接复制给 AI 工具，要求先读官方页面，再按当前工具找到实际配置入口并完成 MCP 配置。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-build-with-ai.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 3 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — Astro 学习笔记 02：群岛架构

- 目标：完成「Astro 学习笔记」第 2 篇《Astro 群岛架构》，围绕官方「群岛架构」页展开，不扩写成整本手册。
- 来源：核对 Astro 官方中文文档：[群岛架构](https://docs.astro.build/zh-cn/concepts/islands/)、[前端框架](https://docs.astro.build/zh-cn/guides/framework-components/)、[服务器群岛](https://docs.astro.build/zh-cn/guides/server-islands/)、[模板指令参考](https://docs.astro.build/zh-cn/reference/directives-reference/)，并用「为什么是 Astro?」核对背景。
- 变更：
  - 新增 `content/blog/2026-12-24-astro-islands-architecture.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 2`，与第一篇互链。
  - 正文整理群岛架构定义与来源、客户端群岛与服务器群岛对比、Mermaid 加载路径图、五组客户端指令、服务器群岛机制与边界、协作方式、适用场景和常见误区。
  - 个人理解均显式标注；官方结论与自述（如“第一个内置选择性水合的主流框架”）均注明来源归属。
  - 更新 `00_Cockpit/PLAN.md` 记录系列进度。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-astro-islands-architecture.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；无新增失败，仅保留全站既有告警。
  - `npm run build` 通过（exit 0）。
- 结果：系列第 2 篇草稿已落盘；未提交 commit，未推送或部署；是否发布与是否配封面待用户确认。

## 2026-12-24 — 开启「Astro 学习笔记」专题：什么是 Astro

- 目标：开始「Astro 学习笔记」系列，第一篇围绕「什么是 Astro」整理成博客草稿，保持内容驱动与事实可追溯。
- 来源：核对 Astro 官方中文文档四页：[为什么是 Astro?](https://docs.astro.build/zh-cn/concepts/why-astro/)、[群岛架构](https://docs.astro.build/zh-cn/concepts/islands/)、[内容集合](https://docs.astro.build/zh-cn/guides/content-collections/)、[按需渲染](https://docs.astro.build/zh-cn/guides/on-demand-rendering/)，并核对英文 why-astro 页的性能数字措辞。
- 变更：
  - 新增 `content/blog/2026-12-24-what-is-astro.mdx`，`status: draft`，系列 `Astro 学习笔记`、`seriesOrder: 1`。
  - 正文整理一句话结论、Astro 定位与解决的问题、五条设计原则、群岛架构（含 Mermaid 示意）、UI 无关、内容集合、渲染模式与适用边界，并补充与本站内容体系的对照。
  - 使用 1 个 Callout 说明资料依据，1 个 warning Callout 标注官方性能数字的边界；个人理解均显式标注。
  - 更新 `00_Cockpit/PLAN.md` 记录专题进度与后续篇目。
- 验证：
  - `npm run mdx:check -- content/blog/2026-12-24-what-is-astro.mdx` 通过（draft · 1 种组件 · 0 张图片）。
  - `npm run content:audit` 退出码 0；仅保留全站既有告警，新文章被提示「30% 性能数字风险语言」与案例评分项（已在正文中限定为官方说法且未独立复现）。
  - `npm run build` 通过（exit 0）。
- 结果：第一篇 Astro 学习笔记草稿已落盘；未提交 commit，未推送或部署；系列名与是否发布待用户确认。

## 2026-12-22 — 性能优化：关键页面 Lighthouse 100

- 目标：精简重复动画与图片加载路径，把关键页面移动端 Lighthouse 性能提升到 100，同时保持视觉与交互。
- 变更：
  - 移除站点级 framer-motion（PageTransitionWrapper / BackToTop / ContentCard / ArticleToc / Timeline），删除 `components/animations.tsx`；framer-motion 只保留在 motion-lab。
  - 新增 `components/content-image.tsx`，博客封面/卡片、画廊列表与详情、首页作品与项目、Skills 卡片统一走 next/image 响应式尺寸与清单占位；`ImageLightbox` 只在打开时请求原图。
  - Mermaid 进入视口后再加载渲染，降低文章页 TBT。
  - 拼贴纸张颗粒从 SVG data URI 背景改为 CSS 渐变纹理，避免背景图成为 LCP 候选并省去额外图片解码。
  - 工具页移除水合前的矮占位块，消除番茄钟/倒计时 CLS；工具区块标题调整为 h2 修复标题层级。
  - 画廊多图缩略图在主图加载后再请求并保留占位；详情主图预加载。
  - 移除字体 preload（避免与 LCP 资源争带宽），保留 `font-display: swap` 并去掉未使用的 Inter 900 字体面。
  - `verify.py` 的 WebP 图片断言改为匹配 next/image URL（`src*=`）。
- 证据：
  - `npm run typecheck`、`npm run lint`（0 errors / 6 warnings）、`npm run build` 通过；`npm run test` 120 pass / 1 既有失败（YouTube album 日期断言）；`npm run content:audit` 无新增问题。
  - Lighthouse 13.9.1 移动端：home / blog / 文章 / gallery / gallery detail / tools / pomodoro / countdown / music / columns / projects / skills / international-trade / tags / research / youtube / daily-log / facebook-marketing 等页面 performance 100（LCP 0.9–1.6s，TBT ≤60ms，CLS ≤0.046）。
  - `verify.py drive all --run-id perf-pass-2026-12-22-final`：8/8 PASS；Mermaid 滚动渲染、图片 Lightbox 打开/关闭另做 Playwright 验证通过。
- 结果：关键页面性能达到 100；已推送 main 触发 Vercel 部署，线上复测首页、博客、文章、画廊与详情、工具、专栏、项目、Skills、外贸等页面移动端性能 100（冷启动首轮个别页面 96–99，缓存预热后 100）。

## 2026-12-22 — 博客 MDX 富化 Skill 与数据库指南示范

- 目标：把 OpenUI 的组件契约、受限词表和边界校验思路落到静态 MDX 博客，做一个默认只审不改的 `blog-mdx-enricher` Skill，并用数据库指南做一次 `apply` 示范。
- 变更：
  - 新增 `.claude/skills/blog-mdx-enricher/`（`SKILL.md` 与 `references/{component-matrix,audit-template,openui-notes}.md`）及 `.pi/prompts/blog-mdx-enricher.md`，不引入 OpenUI 运行时或新依赖。
  - `content/blog/2026-12-18-database-systems-one-hour-guide.mdx` 应用 3 处富化：查询处理链路 Mermaid 流程图、`EXPLAIN ANALYZE` warning Callout、建议项目目录 `FileTree`。
  - `app/styles/article-extras.css` 修复宽 Mermaid 图居中溢出导致左半被裁的问题，改为容器左对齐、SVG `margin-inline: auto`。
  - 审计报告 `02_Evidence/audits/blog-mdx-enricher-2026-12-22-database-systems.md` 更新为 `applied`。
- 证据：
  - `npm run mdx:check -- content/blog/2026-12-18-database-systems-one-hour-guide.mdx` 通过（2 种组件 · 4 张图片）。
  - `npm run build` 通过，生成 485 个静态页面；`npm run lint` 0 errors / 6 个既有 warnings。
  - 真实浏览器验收（1440×1000 与 390×844）：Mermaid SVG 无错误、FileTree 30 条、warning Callout 正常、可键盘聚焦、无页面级横向溢出；报告在 `02_Evidence/screenshots/mdx-enrichment-2026-12-22/browser-report.json`。
  - `verify.py drive all --run-id mdx-enrichment-2026-12-22-verify`：8/8 PASS。
  - `npm run test` 120 pass / 1 fail；唯一失败仍是既有 YouTube album 日期断言，与本次改动无关。
- 结果：`blog-mdx-enricher` 可用，数据库指南示范已落地并通过浏览器与全站回归验证；随 2026-12-22 批次提交并部署。

## 2026-12-22 — UI 红线 1–3：首页间距、页脚边距与工具网格

- 目标：先修截图红线中影响最大的三项：首页重复 padding、页脚文字贴边与移动端断行、工具页网格空列与页脚距离。
- 变更：
  - `app/styles/collage-home.css` 删除 `.collage-home` 对 `.home-writing` / `.home-lab` 的重复 `padding-top`；`.site-footer` 增加 32px 左右内边距。
  - `app/styles/collage-responsive.css` 给移动页脚 20px 左右内边距，并调整三列比例与间距，避免链接换行。
  - `app/styles/tools.css` 工具网格 `auto-fill` 改 `auto-fit`，通过 `.tools-page` 与 `:has()` 解除工具页多余最小高度并收紧顶部留白。
- 证据：
  - 首页桌面 `.home-writing` 起点 1233→1137px，页高 3670→3526px；AI 实验室标题 1499→1355px；移动页高 6416→6303px。
  - 工具三卡 289→389px 铺满 1200px，卡到页脚 254→80px，页高 1503→1274px。
  - 页脚桌面左右各 32px；移动左右各 20px、15 个链接全部单行，页脚高 742→709px。
  - `verify.py drive all --run-id ui-fixes-2026-12-22-verify`：8/8 PASS；对比图在 `02_Evidence/screenshots/ui-fixes-2026-12-22/`。
- 结果：红线第 1、2、3 项已修复；第 4、5、6 项仍留待后续。随 2026-12-22 批次提交并部署。

## 2026-12-21 — 拆分混杂大文件并补齐领域模块

- 目标：在不改变现有页面行为与编辑风格的前提下，拆分过大的 CSS、通用内容读取层、工具页和多个路由页。
- 变更：
  - CSS：`app/globals.css`（7,430 行）、`app/collage.css`（2,248 行）、`app/home.css`（1,847 行）按栏目拆为 `app/styles/` 下 28 个文件，并由 `app/layout.tsx` 保持原顺序引入；删除旧 About/About v2/Fluid Orb 等废样式 598 行。
  - 数据层：`lib/content/reader.ts` 从 902 行降到 207 行，只留底层文件解析与通用集合读取；新增 `modules/notes/archive-service.ts`、`modules/projects/service.ts`、`modules/youtube/service.ts`、`lib/content/taxonomy.ts`，分别承接归档笔记、项目、YouTube 与标签聚合。
  - 页面：工具页拆出 `modules/tools/{content.tsx,registry.tsx,shared.ts,components/notification-setting.tsx}`；标签页内容拆到 `modules/tags/components/tag-sections.tsx`；外贸页拆到 `modules/international-trade/{content.ts,components/trade-sections.tsx}`；人物详情拆到 `modules/research/components/role-detail.tsx`；项目详情拆出 `modules/projects/{detail.ts,components/project-article.tsx}`；MDX 拆分出 `components/mdx/{mdx-elements.tsx,mdx-components.ts}`。
  - 工具：音乐播放器拆出 `lib/tools/{music-types.ts,music-handles.ts}`，扫描逻辑归入 `lib/tools/music-scan.ts`；Pomodoro/Countdown 共用通知设置与通知/键盘辅助函数。
  - 文档：`00_Cockpit/GOTCHAS.md` 与 `docs/agent/mermaid-mobile-readability.md` 更新样式位置说明。
- 证据：
  - `npm run typecheck` 通过。
  - `npm run lint` 通过，0 errors / 6 个既有 warnings（比之前少 1 个，来自已移除的 EntryCardWeekly 导入）。
  - `npm run build` 通过，生成 485 个静态页面。
  - `npm run test` 120 pass / 1 fail；唯一失败仍是既有 YouTube album 日期断言（期望 `2026-12-18-rewrite`，实际 `2026-12-20-rewrite`）。
  - `verify.py launch → doctor → drive all --run-id refactor-large-mixed-files-2026-12-21 → cleanup`：8/8 PASS；证据在 `02_Evidence/screenshots/refactor-large-mixed-files-2026-12-21/`。
  - 工具页真实浏览器冒烟：`/tools/pomodoro` 与 `/tools/countdown` 点击开始后计时正常启动（24:59、04:59），`/tools/music` 正常渲染，无 pageerror。
- 结果：主要混杂大文件已按领域拆分，行为级验证通过；随 2026-12-22 批次提交并部署。

## 2026-12-21 — Phase 1 博客模块边界与归档笔记下线

- 目标：保留当前编辑风格，把博客域收敛到 `modules/blog`，并将归档笔记彻底移出 sitemap 与搜索。
- 变更：
  - 新增 `modules/blog/`：`service.ts`（博客列表、分页、详情、归档、专栏、项目反链）、`components/entry-card-blog.tsx`、`components/post-nav.tsx`、`index.ts`。
  - 从 `lib/content/reader.ts` 移出博客查询，并删除 `lib/content/columns.ts`、`components/entry-card-blog.tsx`、`components/post-nav.tsx`；所有博客页面、feed、sitemap、搜索、首页 view model 改为从 `@/modules/blog` 读取。
  - `app/sitemap.ts` 移除 `/notes`、笔记集合与详情 URL，以及已退场的 `/about`。
  - `app/api/search/route.ts` 移除 notes 索引与 `"笔记"` 结果类型；`content/notes` 内容保持原位归档。
  - `verify-personalwebsite` 的 search 文档与脚本增加断言：sitemap 不含 `/notes`，搜索 API 不返回 `/notes` 或 `"笔记"`。
- 证据：
  - `npm run typecheck` 通过；`npm run lint` 通过，0 errors / 7 个既有 warnings。
  - `npm run build` 通过，生成 485 个静态页面。
  - `npm run test` 120 pass / 1 fail；唯一失败仍是既有 YouTube album 日期断言，与本次改动无关。
  - `verify.py launch → doctor → drive all --run-id blog-module-notes-archive-2026-12-21 → cleanup`：8/8 PASS；报告中 `notes_sitemap_excluded=true`、`notes_search_excluded=true`。
- 结果：博客域已有独立 service/组件边界，视觉与路由保持原样；归档笔记不再进入 sitemap 或搜索，`/notes/*` 仍由 `next.config.mjs` 一步 308 到 `/columns`。随 2026-12-22 批次提交并部署。

## 2026-12-21 — Phase 0 清理死代码与旧路由跳转桩

- 目标：在 ShipAny 式博客重构前先减后加，只借结构与模块边界，不引入 ShipAny 的 SaaS 后端。第一批只删无引用组件和旧路由跳转桩，归档内容暂留。
- 变更：
  - 删除 7 个零引用组件：`components/about/AboutHero.tsx`、`components/about/ProjectRail.tsx`、`components/featured-projects.tsx`、`components/fluid-orb.tsx`、`components/hero-section.tsx`、`components/print-profile.tsx`、`components/theme-provider.tsx`。
  - 删除 19 个纯跳转页面文件，把跳转收进 `next.config.mjs` 的 15 条 308 规则：`/about`、`/career`、`/diary/*`、`/weekly/*`、`/learning/*`、`/book-list/*`、`/course-list/*`、`/notes/*`、`/research/roles`。
  - 保留真实详情页 `/research/roles/[slug]` 和归档内容 `content/diary`、`content/weekly`、`content/career`，留待后续阶段处理。
  - `verify-personalwebsite` 的 `columns` 特性文档补充说明，跳转改由 `next.config.mjs` 实现。
- 证据：
  - `npm run typecheck` 通过。
  - `npm run lint` 通过，0 errors，7 个既有 warnings。
  - `npm run build` 通过，生成 485 个静态页面。
  - `npm run test` 120 pass / 1 fail；唯一失败仍是既有 `lib/youtube-albums.test.ts` 日期断言（期望 `2026-12-18-rewrite`，实际 `2026-12-20-rewrite`），与本次清理无关。
  - `verify.py launch → doctor → drive all --run-id dead-code-cleanup-2026-12-21 → cleanup`：8/8 PASS，证据留在 `02_Evidence/screenshots/dead-code-cleanup-2026-12-21/`。
  - 16 条旧路径冒烟检查全部返回一步 308 到正确目标：`/about`、`/career`、`/diary*`、`/weekly*`、`/learning*`、`/book-list*`、`/course-list*`、`/notes*`、`/research/roles`。
- 结果：无引用组件与跳转桩已移除，旧 URL 继续以一步 308 可达；随 2026-12-22 批次提交并部署。下一阶段进入博客模块边界与内容模型设计。

## 2026-12-20 — 首页 landing page 用户旅程

- 目标：让首页从内容列表变成一条清晰的首次访问路径，完成定位理解、入口选择、代表内容查看和下一步行动。
- 数据与边界：继续使用 `getHomeData()` 和现有 published reader。新增 `HomePathway` 只保存入口标识和一条真实代表内容引用。展示组件不读取文件系统，也不复制内容模型。
- 变更：
  - `HomePathways.tsx` 新增 Skills、外贸专栏、视觉作品、写作四个入口卡片，入口顺序与用户旅程一致。
  - `home-view-model.ts` 从已发布 Skills、外贸领域博客、Gallery 和精选博客中选择代表标题。
  - `PersonalHero.tsx` 将主 CTA 改为滚动到入口分流，保留项目案例作为次 CTA，补充 AI 应用、外贸业务和视觉实验定位。
  - `config/home-sections.ts` 调整顺序为 Hero → 入口 → 精选写作 → 实验室 → 最近更新 → 收束 CTA。
  - `AboutContact.tsx` 改为继续下一步区块，保留已核实的邮箱和 GitHub 联系方式。
  - `app/home.css`、`app/collage.css` 增加入口卡片的桌面、移动和拼贴视觉规则。
  - `verify-personalwebsite` 增加 `home-journey` 路径，并为首页移动布局保存 `home-mobile.png`。
- 证据：
  - `npm run typecheck` 通过。
  - `npm run lint` 通过，0 errors，7 个已有 warnings。
  - `npm run content:audit` 通过，保留仓库已有死链与内容质量提示。
  - `npm run build` 通过。
  - `npm run test` 120 pass / 1 fail。既有 `lib/youtube-albums.test.ts` 仍把 `2026-12-18-rewrite` 写死，当前导入数据是 `2026-12-19-rewrite`，本次没有改动无关数据。
  - `verify.py launch → doctor → drive home-navigation home-journey --run-id home-landing-final-2026-12-20 → cleanup`：2/2 PASS。证据保留在 `02_Evidence/screenshots/home-landing-final-2026-12-20/`。
  - `verify.py drive all --run-id home-landing-all-2026-12-20`：8/8 PASS。证据保留在 `02_Evidence/screenshots/home-landing-all-2026-12-20/`。
- 结果：首页首屏先讲清定位，首屏 CTA 能到四个入口，四个入口能到真实一级栏目，首页项目 CTA 能到 `/projects`。桌面和 390px 画面均无横向溢出。
- 边界：未提交 git commit，未部署。`/_vercel/insights/script.js` 的本地 404 仍是 Vercel Analytics 注入产生的已知噪声。

## 2026-12-20 — 全站搜索扩展到正文与公开文档

- 目标：沿用现有搜索弹窗、快捷键和移动端入口，让读者能检索公开博客、Skills、视觉作品、项目、笔记、人物与项目文档。
- 变更：`app/api/search/route.ts` 统一加入标签/摘要/标题/正文相关性排序、内容类型、稳定 URL 与命中上下文；新增 `lib/docs-reader.ts` 和 `/docs/[dir]/[slug]` 详情页，仅公开 `docs/research` 与 `docs/architecture`；搜索弹窗展示类型并保留既有交互；验证地图增加正文、文档和移动端覆盖。
- 验证：`npm run typecheck` 通过，`npm run lint` 0 errors（8 个既有 warning），`npm run build` 通过。`npm run test` 119/120 通过，唯一失败是已有 YouTube fixture 日期断言（实际 `2026-12-19-rewrite`，期望 `2026-12-18-rewrite`），与本次搜索改动无关。真实浏览器验证待完成。
- 结果：搜索系统保持单一入口，新增内容类型和正文上下文，不引入外部服务或重量级依赖。未提交 git commit 或部署。

## 2026-12-19 — /gallery（视觉作品）提升为主导航一级栏目

- 目标：让 `/gallery` 与 Skills、外贸专栏同级进入主导航，并同步相关详情跳转。
- 变更：
  - `components/site-nav.tsx` 主导航扩为 7 项（写作 / 外贸专栏 / 专栏 / Skills / 视觉作品 / 项目 / 工具），从次级导航移除重复的视觉作品入口；更新注释与路由映射。
  - `components/section-footer.tsx` Work 组顺序调整为 Skills / 视觉作品 / 项目案例 / 实用工具，更新注释。
  - 跳转修正：`app/api/search/route.ts` 的 gallery 搜索结果由 `/gallery#slug` 改为 `/gallery/<slug>`；`components/home/sections/LabPreview.tsx` 每个作品卡片直链详情；`lib/home-activity.ts` 的 gallery 活动项直链详情；`app/(site)/gallery/page.tsx` 补 canonical。
  - `verify-personalwebsite`：首页导航要求包含 `/gallery` 且移动端不重复；`gallery` 增加主导航当前态/详情激活态、搜索详情链接、首页作品直链验证。
- 证据：
  - `npm run typecheck`、`npm run test`（120 pass）、`npm run content:audit`、`npm run build` 均通过；`npm run lint` 0 errors / 7 个已有 warnings。
  - `verify.py launch → doctor → drive all --run-id gallery-primary-2026-12-19 → cleanup`：7/7 PASS；截图与报告保留在本地 `02_Evidence/screenshots/gallery-primary-2026-12-19/`。
- 结果：`/gallery` 已成为主导航一级栏目，首页作品卡、搜索与最近活动都直接跳到作品详情页；既有 SkillCard/视觉样式未重做。

## 2026-12-19 — /skills 恢复为一级栏目（信息架构与导航）

- 目标：让 Skills 与外贸专栏同级，拥有独立卡片列表页和已有详情页，先从项目页的混合入口拆出。
- 变更：
  - `app/(site)/skills/page.tsx` 从重定向改为真实集合页，复用 `CollectionList`、`getSkillPosts()`（仅 published）与 `SkillCard`。
  - `components/site-nav.tsx` 主导航新增 `/skills`（写作 / 外贸专栏 / 专栏 / Skills / 项目 / 工具）；`components/section-footer.tsx` Work 组新增 Skills。
  - `app/(site)/projects/page.tsx` 移除重复的 AI 工作流实践区块及无用导入；`app/globals.css` 删除不再使用的 `.projects-skills-*` 规则。
  - `verify-personalwebsite` 新增 `skills` 路径和 `features/skills.md`，功能地图从 6 条扩展到 7 条；首页导航验证要求包含 `/skills`。
- 证据：
  - `npm run typecheck`、`npm run test`（120 pass）、`npm run content:audit`、`npm run build` 均通过；`npm run lint` 0 errors / 7 个已有 warnings。
  - `verify.py launch → doctor → drive all --run-id skills-ia-2026-12-19 → cleanup`：7/7 PASS（含 skills 与首页导航）；证据本地保留在 `02_Evidence/screenshots/skills-ia-2026-12-19/`。
- 结果：Skills 已独立成列表页 + 详情页一级栏目，导航、页脚、sitemap 可达；视觉沿用现有 SkillCard，未改卡片样式。

## 2026-12-19 — 验证技能与证据纳入仓库规范

- 目标：把 `verify-personalwebsite`、证据边界和 `.gitignore` 约定写入仓库规范。
- 变更：
  - 新增 `docs/agent/verification-workflow.md`，并在 `AGENTS.md` 新增 `## Verification` 规范、在 `CLAUDE.md` / `00_Home.md` / `GOTCHAS.md` 加指针。
  - `.gitignore` 补 `__pycache__/`、`*.py[cod]`、`.claude/settings.local.json`；删除生成的 `__pycache__`。
  - `.pi/prompts/` 的 pstack 技能路径改指向 `.claude/skills/<name>/SKILL.md`，避免 `.agents/skills` 本地软链不入库导致克隆后失效。
- 证据：`git status --short 02_Evidence` 只显示 `.gitkeep`；`verify-all-2026-12-19/` 31 个截图/文本/报告文件及 `proof-home/` 全部被忽略；`__pycache__` 已清理并加入忽略。
- 结果：验证技能与证据规范完成，原始验收证据仍保留在本地。

## 2026-12-19 — verify-personalwebsite 生成并完成全站关键路径验证

- 目标：给独立站生成项目专属验证技能，并用真实浏览器跑通关键用户路径。
- 变更：新增 `.claude/skills/verify-personalwebsite/`（`SKILL.md`、`features/` 6 条路径 + 索引、`scripts/verify.py`），并在 `.agents/skills/` 与 `.pi/prompts/` 接入软链和裸斜杠别名。
- 证据：`02_Evidence/screenshots/verify-all-2026-12-19/`（31 个截图/文本/报告文件）。
- 验证：`launch` → `doctor` → `drive home-navigation` → `drive all`（6/6 PASS）→ `cleanup`；home/navigation、search、blog、columns（含 `/notes` 重定向）、projects、gallery 全部通过。
- 结果：应用退出后证据保留；唯一边界噪声是本地 `/_vercel/insights/script.js` 404（Vercel Analytics 平台注入）。

## 2026-12-19 — Pstack 工作流脚手架

- 目标：让当前项目按 pstack 的单人闭环开发，并保留现有站点契约。
- 变更：
  - 将 49 个 pstack Skills 安装到项目 `.claude/skills/`（`.agents/skills/` 建同名软链供跨引擎读取，`.pi/prompts/` 提供裸斜杠入口）。
  - 新增 `00_Cockpit/`、`01_Specs/`、`02_Evidence/`、`_Templates/`。
  - 新增 `.github/workflows/ci.yml`；补充 `.gitignore` 的 Obsidian 与验收截图忽略项。
  - 在 `AGENTS.md` 与 `CLAUDE.md` 顶部加入 pstack 工作流入口指针。
- 证据：Pi 命令探测确认项目 49 个 pstack Skills 均有 `/skill:<name>` 与裸斜杠别名；`npm run typecheck`、`npm run lint`（0 errors / 7 warnings）、`npm run test`（120 pass）、`npm run content:audit`、`npm run build` 均通过（exit 0）。
- 结果：脚手架就绪；未修改 `app/`、`components/`、`lib/`、`content/` 业务代码。

## 2026-12-19 — gallery 详情页移除无效标签链接

- 目标：避免 gallery 详情页的图片标签预取不存在的 `/tags/...` 路由。
- 变更：保留标签文字展示，移除指向标签页的链接。gallery 标签目前不参与全站标签聚合。
- 证据：`npm run typecheck` 通过；`npm run test -- --test-name-pattern='gallery'` 通过（当前测试命令仍执行全套 120 项，全部通过）；源码中不再存在 gallery 详情标签链接。

## 2026-12-20 — SEO-AEO Skill 拆解案例

- 目标：在 Skills 一级栏目新增一篇基于公开 `SKILL.md` 的拆解实践，覆盖触发、数据形状、执行阶段、依赖、验证和维护边界。
- 变更：
  - 新增 `content/skills/2026-12-20-seo-aeo-keyword-research-skill-deconstruction.md`，复用现有 `skills` schema、详情页和关联博客机制。
  - 新增 `public/diagrams/skill-execution-architecture.drawio` 与 `public/diagrams/skill-file-roadmap.drawio`，页面提供可下载入口。
  - 更新 `verify-personalwebsite` 的 Skills 地图与脚本，要求命中特定案例、两张图和关联博客路径。
- 来源：核对 `https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/seo-aeo-keyword-research/SKILL.md` 公开原文。未复制大段文本，示例中的搜索量和难度未当作当前实测。
- 状态：待运行 typecheck、lint、test、content:audit、build 及真实浏览器验证；不提交、不部署。

## 2026-12-20 — SEO-AEO 案例补充节点说明与 WebP 图示

- 补充：增加 Skill 的目的说明，把 Skill 定义为可重复、可组合的 AI 工作节点，并用电商产品页生产 Skill 对照 Intake、文案策略、图片计划、生成编辑、QA 交付节点。
- 来源：核对 `https://github.com/T-Chen-CN/ecommerce-product-page-production-skill/blob/main/SKILL.md`，保留原始地址，未复制完整正文。
- 图示：保留两份 `.drawio` 可编辑源文件，同时生成对应 PNG 和 WebP，并把 WebP 以内文图片插入文章。
- 验证：`mdx:check`（2 张图片通过）、`typecheck`（通过）、`build`（通过）；`verify.py launch → doctor → drive skills --run-id seo-aeo-skill-2026-12-20 → cleanup` 通过，观察到 3 个 Skill 卡片、2 个 draw.io 链接、2 个 WebP 图片和 4 个博客链接。全站 `drive all` 只完成 home-navigation，随后本地服务器连接被拒绝，未将其报告为全站通过。
- 已知问题：`npm run test` 仍有 1 个既有 YouTube album 测试失败（期望 `2026-12-18-rewrite`，实际 `2026-12-19-rewrite`）；`lint` 保持既有 8 个 warnings、0 errors；本地验证唯一 console 噪声是预期的 Vercel Analytics 404。

## 2026-12-20 — 根据纠偏聚焦具体 Skill 案例

- 调整：将主标题从“如何拆解一个 Skill”改为“SEO-AEO Keyword Research Skill 拆解实践”，同步改写卡片摘要和开头定位。方法框架降为报告中的审阅工具，不再作为主文章主题。
- 报告主体：先说明 `seo-aeo-keyword-research` 的问题与服务目的，再按真实执行节点记录输入、输出、工具、分支、验证和失败处理；保留电商产品页 Skill 作为第二个对照节点案例。
- 验证：`mdx:check`、`npm run build` 通过；在 `4318` 端口运行 `launch → doctor → drive skills --run-id seo-aeo-correction-2026-12-20 → cleanup`，Skills 专项 PASS，证据保留在 `02_Evidence/screenshots/seo-aeo-correction-2026-12-20/`。

## 2026-12-20 — Ecommerce Product Page Production Skill 拆解案例

- 目标：把 `T-Chen-CN/ecommerce-product-page-production-skill` 作为第二个独立 Skill 实践案例发布到 `/skills` 列表和详情页，不复用 SEO-AEO 案例卡片。
- 来源：核对 `https://github.com/T-Chen-CN/ecommerce-product-page-production-skill/blob/main/SKILL.md` 公开原文，保留原始地址，未复制完整正文。原文为 frontmatter、When To Use、五步 Workflow、五份 references 与操作说明。
- 变更：
  - 新增 `content/skills/2026-12-20-ecommerce-product-page-production-skill.md`，复用现有 `skills` schema 与详情页。
  - 新增案例专属 `public/diagrams/ecommerce-product-page-execution.drawio` 与 `public/diagrams/ecommerce-product-page-file-roadmap.drawio`。
  - 由同源 SVG 生成 PNG 并转为 WebP：`public/images/skills/ecommerce-product-page-production/ecommerce-product-page-execution.{png,webp}`、`ecommerce-product-page-file-roadmap.{png,webp}`，插入正文。
  - 更新 `verify-personalwebsite`：`features/skills.md` 增加电商案例路径；`verify.py` 改为点击电商案例卡片进入详情，校验专属 `.drawio`、WebP 与 GitHub 来源链接。
- 验证：`mdx:check`、`typecheck`、`lint`、`build` 通过；`VERIFY_PORT=4318 verify.py launch → doctor → drive skills --run-id ecommerce-skill-2026-12-20 → cleanup` 通过，证据保留在 `02_Evidence/screenshots/ecommerce-skill-2026-12-20/`。
- 已知问题：`npm run test` 存在 1 个既有 YouTube album 断言失败；`lint` 为 0 errors、7 个既有 warnings；draw.io CLI 在当前环境崩溃，PNG/WebP 由同源 SVG 生成，`.drawio` 仍可在 diagrams.net 编辑。未提交 commit，未部署。

## 2026-12-20 — HyperFrames 多 Skill 集合拆解案例

- 目标：把 `heygen-com/hyperframes` 作为第三个独立 Skill 集合案例发布到 `/skills`，覆盖全部已发布 Skill、辅助文件、脚本、模板与文档关系。
- 盘点：核对仓库 commit `2fcf3e3`；`skills/` 下共 10 个已发布 Skill（5 core、4 on-demand、1 community）、388 个文件，另有 `skills-manifest.json`、`skills/.claude-plugin/plugin.json`、`docs/guides/skills.mdx` 与 `registry/`。逐个阅读 10 份 `SKILL.md`，并检查各 Skill 的 references、scripts、assets/examples；仓库内部 `.claude/skills`、`.agents/skills` 未计入发布集合。
- 变更：
  - 新增 `content/skills/2026-12-20-hyperframes-skill-collection-teardown.md`，复用现有 `skills` schema 与详情页。
  - 新增案例专属 `.drawio`：`public/diagrams/hyperframes-collection-execution.drawio`、`hyperframes-skill-dependencies.drawio`、`hyperframes-file-roadmap.drawio`。
  - 由同源 SVG 生成 PNG 并转 WebP：`public/images/skills/hyperframes-collection/*.png` 与 `*.webp`，插入正文。
  - 更新 `verify-personalwebsite/scripts/verify.py` 与 `features/skills.md`：新增 HyperFrames 案例路径断言，覆盖三张图、仓库链接与 10 个子 Skill 的 `SKILL.md` 原文链接。
- 验证：`mdx:check`、`typecheck`、`lint`、`build` 通过；`VERIFY_PORT=4318 verify.py launch → doctor → drive skills --run-id hyperframes-collection-2026-12-20 → cleanup` 通过，证据保留在 `02_Evidence/screenshots/hyperframes-collection-2026-12-20/`。
- 已知边界：静态拆解未执行 HyperFrames CLI、未下载 registry 模块；draw.io CLI 在当前环境崩溃，PNG/WebP 由同源 SVG 生成，`.drawio` 可在 diagrams.net 编辑；`npm run test` 仍只有既有 YouTube album 断言失败；未提交 commit，未部署。

## 2026-12-20 — MarketingSkills SEO Audit 单个 Skill 拆解案例

- 目标：把 `coreyhaines31/marketingskills` 中的单个 Skill `seo-audit` 作为第四个独立实践案例发布到 `/skills`，不拆整仓库、不与方法论合并。
- 来源：核对仓库 commit `90606af` 的 `skills/seo-audit/`；通读 `SKILL.md`（v2.3.1）、`technical-seo.md`、`on-page-and-content.md`、`title-tags.md`、`international-seo.md`、`local-seo.md`、两个 local companion、`rankings-push.md`、`ai-writing-detection.md` 与 `evals/evals.json`。
- 变更：
  - 新增 `content/skills/2026-12-20-seo-audit-skill-teardown.md`，复用现有 `skills` schema 与详情页。
  - 新增专属 `.drawio`：`public/diagrams/seo-audit-execution.drawio`、`seo-audit-reference-routing.drawio`、`seo-audit-file-roadmap.drawio`。
  - 由同源 SVG 生成 PNG 并转 WebP：`public/images/skills/seo-audit/*.png` 与 `*.webp`，插入正文。
  - 更新 `verify-personalwebsite/scripts/verify.py` 与 `features/skills.md`：新增 SEO Audit 卡片路径断言，覆盖三张图、仓库链接、目标 `SKILL.md` 与 9 个 references/companion 原文链接。
- 验证：`mdx:check`、`typecheck`、`lint`、`build` 通过；`VERIFY_PORT=4318 verify.py launch → doctor → drive skills --run-id seo-audit-skill-2026-12-20 → cleanup` 通过，证据保留在 `02_Evidence/screenshots/seo-audit-skill-2026-12-20/`。
- 已知边界：静态拆解未实际运行外部 SEO 工具或执行站点改动；`local-seo.md` 内文链接名与磁盘 companion 文件名不一致，报告已标明以实际路径为准；draw.io CLI 在当前环境崩溃，PNG/WebP 由同源 SVG 生成；`npm run test` 仍只有既有 YouTube album 断言失败；未提交 commit，未部署。

## 2026-12-20 — MarketingSkills 53 Skill 集合拆解案例

- 目标：把 `coreyhaines31/marketingskills`（commit `90606af`）作为独立 Skill 集合案例发布到 `/skills`，不合并前四个案例。
- 清点：`skills/` 下 53 个 Skill、479 个 Skill 目录文件、53 份 `SKILL.md`、305 个 references（47,949 行）、5 个随 Skill 脚本（4 个 Skill）、63 个 assets（2 个 Skill）、53 份 `evals.json`（502 个场景）；`tools/clis` 实测 71 个 `.js` + 1 个 README（任务说明写 67 个，报告按仓库实际 71 记录），`tools/integrations` 153 个 `.md`，`tools/aisa` 4 文件、`tools/composio` 2 文件，`docs` 1、`scripts` 11、根级 `evals` 16、`tests` 186。
- 覆盖：逐行索引 305 个 references；通读 53 个 `SKILL.md` 的 description、路由、工作流、输出、边界与 Related Skills；重点核对 product-marketing、marketing-plan、marketing-council、marketing-loops、reverse-engineer-marketing、seo-audit 等枢纽正文与关键 references；正文按 9 大分类（1 基础层 + 8 工作域）列出 53/53 行清单。
- 变更：
  - 新增 `content/skills/2026-12-20-marketingskills-collection-teardown.md`，复用现有 `skills` schema；与 `seo-audit` 独立案例互链。
  - 新增 4 组 `.drawio`：`public/diagrams/marketingskills-collection-architecture.drawio`、`marketingskills-dependency-map.drawio`、`marketingskills-task-routing.drawio`、`marketingskills-file-tools-roadmap.drawio`。
  - 由同源 SVG 生成 PNG 并转 WebP：`public/images/skills/marketingskills-collection/*.{png,webp}`。
  - 更新 `verify-personalwebsite/scripts/verify.py` 与 `features/skills.md`：新增集合卡片详情断言、4 组 drawio/WebP、仓库链接、互链及 53/53 个 pinned `SKILL.md` 链接程序化校验。
- 验证：`mdx:check`、`typecheck`、`lint`、`build` 通过；`VERIFY_PORT=4318 verify.py launch → doctor → drive skills --run-id marketingskills-collection-2026-12-20 → cleanup` 通过，证据保留在 `02_Evidence/screenshots/marketingskills-collection-2026-12-20/`。
- 已知边界：静态拆解，未执行 71 个 CLI、153 个集成或外部平台操作；draw.io CLI 在当前环境崩溃，PNG/WebP 由同源 SVG 生成；`npm run test` 仍只有既有 YouTube album 断言失败；未提交 commit，未部署。
