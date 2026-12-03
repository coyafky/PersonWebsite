# 口述 → 博客 工作流

> 每天通过自己的口语练习形成真实思考、书面表达与公开知识资产。目标不是自动化发布 AI 文章。

完整规格见 `~/Documents/Downloads/COYA-Phase-06-Voice-to-Blog-Workflow.md` 的上游版本；本文件是仓库内的执行口径。

## 角色

| 谁 | 负责 |
|---|---|
| Coya | 选题、亲自口述、提供真实经历与判断、回答追问、确认事实、最终发布 |
| Agent | 转录整理、表达反馈、论证分析、追问、编辑、事实核查协助、视觉策划、SEO 检查、草稿归档 |

Agent 可以提反例和不同观点，但**不得把 AI 新增的观点冒充成用户说过的话**，不得虚构体验、实验、引用、数据、成就。

用户确认前，所有产出都是私人材料或 draft。录音、逐字稿、反思日志、客户信息**不进入本仓库**。

## 私人工作区

`~/Documents/Coya/VoiceToBlog/`（不在任何 git 仓库内）。

```
YYYY-MM-DD-话题/
  transcript.md      原始逐字稿，保留原词与自我修正
  spoken-edit.md     书面整理，只修语法重复口误
  coaching.md        表达反馈 + 二次口述
  argument.md        论证表 + 陈述类型分拣
  article-brief.md   文章策划 + 视觉计划
  draft.mdx          候选稿
  review.md          十条闸门 + 发布记录
```

轻量短记不必跑满八件，只留 `transcript.md` 与一篇稿即可。

## 状态

`captured → transcribed → planned → drafted → review → approved → published`

## 快速开工

```bash
python3 ~/.config/alma/skills/voice-to-blog/scripts/new-session.py "话题" --depth full
python3 ~/.config/alma/skills/voice-to-blog/scripts/transcribe.py 录音.m4a
```

或直接对 agent 说「我想聊聊 XXX」。

## 发布闸门

成稿写到 `content/blog/YYYY-MM-DD-slug.mdx`，`status: draft`，通过以下检查后才可改 `published`
（**只有 Coya 本人能批准**）：

- `npm run typecheck`
- `npm run lint`
- `npm run content:audit`
- `npm run images:check`
- `npm run build`

正文规范仍以 [`content-style-guide.md`](content-style-guide.md) 为唯一权威。视觉选档见该文件第 7 节。

## 十条就绪标准

1. 观点确实来自本次口述或后续确认；AI 新增推断已标注且经认可
2. 论证成立，未把相关性当因果
3. 事实、引用、反例、适用范围已核
4. 回答了真实问题，不是旧文重复或无意义扩写
5. 段落自然，是作者自己的语言
6. 图/演示能帮助理解，准确且来源可信
7. MDX 合法可渲染
8. 隐私审查通过
9. SEO 元数据、链接、日期与内容一致
10. Coya 最终确认

## 训练指标

只看四个：一周实际口述天数、真实表达分钟数、二次表达完成次数、经审核的公开贡献数。

**不看**短期流量、AI 生成字数、每日提交次数。
