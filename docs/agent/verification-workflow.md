# Verification workflow

> 本文是 PersonalWebsite 的验收规范，定义 `verify-personalwebsite` 技能的运行方式、证据位置与提交边界。规范冲突时以 `AGENTS.md` 为准。

## 技能与功能地图

项目专属验证技能位于 `.claude/skills/verify-personalwebsite/`：

- `SKILL.md`：Launch / Doctor / Drive / Evidence / Cleanup / Helpers 操作说明。
- `features/README.md`：验收基线、驱动约定与功能索引。
- `features/*.md`：每条关键用户路径的入口、驱动动作、可观察结果和 Gotchas。
- `scripts/verify.py`：启动、健康检查、浏览器驱动、证据采集与清理脚本。

当前覆盖的七条路径：`home-navigation`、`search`、`blog-reading`、`columns`、`projects`、`skills`、`gallery`。

## 运行方式

```bash
python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch
python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor
python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive all --run-id verify-all-YYYY-MM-DD
python3 .claude/skills/verify-personalwebsite/scripts/verify.py cleanup
```

- 默认端口 `4317`，可用 `VERIFY_PORT` 覆盖。
- 默认使用 Playwright Python 与本机 Chrome；可用 `VERIFY_BROWSER` 指定浏览器可执行文件。
- `launch` 在缺少 `.next/BUILD_ID` 时会先运行 `npm run build`。
- `drive` 开始前要求 `doctor` 通过；每个 feature 独立断言，失败不会伪装成通过。
- `cleanup` 只终止本次记录在 `/tmp/verify-personalwebsite-<port>/` 的进程组，不按进程名杀进程，也不删除证据。

## 证据规范

每次运行使用新的 `--run-id`，证据写入：

```text
02_Evidence/screenshots/<run-id>/
├── *.png            # 关键状态的视口截图
├── *.txt            # URL、标题、标题层级、正文摘录与观察值
└── report.json      # 每个 feature 的通过状态、动作、观察值和 console error
```

规则：

- 必须走真实用户路径（点击、键盘、导航），不能用测试专用 setter 或内部入口替代。
- 截图只作辅助，必须同时有断言后的状态摘要或 `report.json` 记录。
- 证据目录属于本地产物：`.gitignore` 忽略 `02_Evidence/screenshots/*`，仅提交 `02_Evidence/screenshots/.gitkeep` 保留目录。
- 不要用 `git add -f` 提交截图、`report.json` 或临时日志。
- 在 `00_Cockpit/LOG.md` 记录运行命令、run-id、通过/失败结果与失败原因即可。

## 提交边界

应该纳入版本控制：

- `.claude/skills/verify-personalwebsite/SKILL.md`
- `.claude/skills/verify-personalwebsite/features/**`
- `.claude/skills/verify-personalwebsite/scripts/verify.py`
- `.pi/prompts/verify-personalwebsite.md`（Pi 裸斜杠别名）
- 验证规范相关文档（本文、`AGENTS.md`、`CLAUDE.md`、`00_Cockpit/`）

不应该纳入版本控制（已在 `.gitignore`）：

- `02_Evidence/screenshots/*`（保留 `.gitkeep`）
- `__pycache__/`、`*.py[cod]`
- `.claude/settings.local.json`
- `.env*`（保留 `.env.example`）、`.npmrc`、`.vercel/`、`.next/`、`node_modules/`
- `.playwright-cli/`、`content/inbox/`、`output/`、`public/image-assept/`
- `.obsidian/`、`*.tsbuildinfo`、`bun.lock` / `bun.lockb`

`.agents/skills/` 下指向 `.claude/skills/` 的软链按现有项目约定保持本地状态，不纳入提交；`.pi/prompts/` 中的技能命令统一指向 `.claude/skills/<name>/SKILL.md`，保证克隆后仍可用。

## 已知边界噪声

本地 `next start` 会请求 `/_vercel/insights/script.js` 并得到 404，这是 Vercel Analytics 仅在平台注入导致的预期现象，不属于路由回归。验证报告会保留该 console error，但其他 console error 或页面异常都应视为真实问题。

## 维护

- 路由、稳定选择器、内容契约或用户路径变化时，同步更新对应 `features/<name>.md`，必要时更新 `scripts/verify.py`。
- 可运行 `/maintain-verification-skill` 做定期审计，或当验证地图落后于实现时手动修订。
- 修改 `scripts/verify.py` 后至少重跑 `launch → doctor → drive <feature> → cleanup`，并确认证据保留。
