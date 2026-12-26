# GOTCHAS · 踩坑与避坑备忘录

> `/reflect` 沉淀到这里；每条尽量写成「现象 → 原因 → 做法 / 已编码的检查」。

## Shirone 当前约定

- Node 26.13+ 与 pnpm 11。先 build 生成 Pagefind，再 test 和浏览器验收。
- Astro CLI 在代理环境可能自动转后台，验证脚本用 --no-background 保持进程归属。Python 简易服务器在并发资源请求下出现连接重置。
- 旧链接省略尾斜杠。主题配置使用 ignore，图片端点须同步为 /_image。
- 以下为迁移前的记录，旧命令与目录仅供查历史。

## 项目命令（旧站）

- 本仓库没有 `npm run check`。提交前分别跑 `npm run typecheck`、`npm run lint`、`npm run test`、`npm run content:audit`、`npm run build`。
- 包管理统一用 `npm`（有 `package-lock.json`）。不要用 bun 起 dev 或生成 lockfile；`bun.lock` 已忽略。
- 新增图片后先跑 `npm run images:manifest`，再跑 `npm run images:check`；`build` 的 `prebuild` 会自动检查清单与画廊素材。

## 代码与样式

- 样式是全局 CSS + 语义 className；本项目没有 Tailwind，也没有 CSS-in-JS。样式按栏目拆在 `app/styles/`，由 `app/layout.tsx` 按固定顺序引入；拼贴覆盖层与层叠顺序有关，不要随意调整导入顺序。
- 所有内容文件读取都在 `lib/content/reader.ts`；`lib/content/schemas.ts` 是 frontmatter 契约。组件不要直接读文件系统。
- 动效必须提供 `prefers-reduced-motion: reduce` 降级；避免用 `transition` 改 width/height/padding/margin 造成布局抖动。

## 内容与发布

- 新内容默认 `status: draft`，只有 Coya 手动改为 `published` 才会公开。
- `_index.md` 索引页已由页面渲染 `<h1>`，正文不要再写一级标题；MDX 注释用 `{/* */}`，不要用 HTML 注释。
- `.env.local`、`.npmrc`、`content/inbox/`、`.playwright-cli/` 都是本地/私人内容，不要提交。
- 正式部署由 `main` 推送触发 Vercel；不要在未经确认时推送或触发生产部署。

## 智能体与技能

- 当前引擎是 Pi：裸斜杠别名由 `.pi/prompts/<name>.md` 提供（如 `/poteto-mode`）；原生 Pi 命令是 `/skill:<name>`。
- 重型技能 `arena` / `swarm` / `interrogate` 已安装并可由 `poteto-mode` 路由；它们依赖的 `how` / `why` / `in-your-own-words` 也在项目 Skills 中。
- 站点验证统一用 `verify-personalwebsite`：`python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch|doctor|drive all|cleanup`。本地 `next start` 对 `/_vercel/insights/script.js` 的 404 是 Vercel Analytics 平台注入的预期噪声。
- `.agents/skills/` 下多数条目是本地软链（被 `.gitignore` 忽略）；需要提交的新 Skill 实体放在 `.claude/skills/<name>/`。`.pi/prompts/` 指向 `.claude/skills/<name>/SKILL.md`，不要改成被忽略的 `.agents` 软链路径。
- 验证证据 `02_Evidence/screenshots/<run-id>/` 默认被忽略，只跟踪 `.gitkeep`；不要 `git add -f` 提交截图或 `report.json`。Python 运行 `verify.py` 产生的 `__pycache__/`、`*.pyc` 也已忽略，提交前检查 `git status`。
