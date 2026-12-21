# 00 Home · 驾驶舱

> 每天打开 PersonWebsite 的总控台。先看这里，再按 pstack 的单人闭环推进。

## 开始一次工作

1. 接棒：新窗口用 `/recall`，同一窗口回来用 `/ketchup`。
2. 说清需求：口语模糊时用 `/reframe`，指令散乱时用 `/sharpen`。
3. 对齐范围：动手前用 `/in-your-own-words`；跨函数边界的方案先用 `/architect`。
4. 正式开发：用 `/poteto-mode` 接管，再补目标、完成标准、验证证据、已知线索、约束。
5. 验收：公共逻辑或跨模块改动跑 `/blast-radius`；站点关键路径跑 `/verify-personalwebsite`（见下方验证与证据）。
6. 收口：提交前跑门禁，在 LOG 留痕；踩坑超过两轮时用 `/reflect` 沉淀到 GOTCHAS 或 Skill。

## 导航

- 待办：[PLAN.md](PLAN.md)
- 执行日志：[LOG.md](LOG.md)
- 审计日志：[decision-log.tsv](decision-log.tsv)
- 避坑清单：[GOTCHAS.md](GOTCHAS.md)
- 动效术语字典：[01_Specs/ui-motion-dictionary.md](../01_Specs/ui-motion-dictionary.md)
- 功能规格：[01_Specs/features/](../01_Specs/features/README.md)
- 验收证据：[02_Evidence/screenshots/](../02_Evidence/screenshots/)
- 验证规范：[docs/agent/verification-workflow.md](../docs/agent/verification-workflow.md)
- 项目权威契约：[AGENTS.md](../AGENTS.md) · [CLAUDE.md](../CLAUDE.md) · [design.md](../design.md)

## Pstack Skills

项目级 pstack Skills 在 `.claude/skills/`，`.agents/skills/` 有同名的跨引擎软链，Pi 的裸斜杠入口在 `.pi/prompts/`。常用入口：

- `/poteto-mode`：总调度与开发剧本
- `/reframe` `/sharpen` `/in-your-own-words`：需求澄清与对齐
- `/recall` `/ketchup` `/show-me-your-work`：上下文接棒与留痕
- `/blast-radius` `/create-verification-skill` `/maintain-verification-skill`：验收与防回归
- `/architect` `/arena` `/swarm` `/interrogate`：方案设计与多模型审查
- `/reflect`：复盘沉淀

## 验证与证据

- 技能：`.claude/skills/verify-personalwebsite/`（`/verify-personalwebsite`）。
- 命令：`python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch` → `doctor` → `drive all --run-id <id>` → `cleanup`。
- 证据：`02_Evidence/screenshots/<run-id>/`（PNG + TXT + `report.json`）。本地保留、不入库；`.gitignore` 只放行 `screenshots/.gitkeep`。
- 在 `LOG.md` 记录 run-id、命令、6 条路径结果与失败原因；不要 `git add -f` 提交原始证据。
- 完整规范：[docs/agent/verification-workflow.md](../docs/agent/verification-workflow.md)。
