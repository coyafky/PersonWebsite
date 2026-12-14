# 批量素材转博客：统一作业规范

> 用途：把 `/Users/fkycoya/Downloads/` 下的一批 AI 实践方法论素材，按站内规范转成博客稿。
> 本文件是多 agent 并行作业的**唯一契约**，冲突时以本文件 + `content-style-guide.md` 为准。

## 一、必读（动手前）

1. `docs/agent/content-style-guide.md` —— 写作规范正本，硬性。
2. `lib/content/schemas.ts` 的 `blogSchema` —— frontmatter 字段唯一权威。
3. 参考成稿（照它的语气和密度写）：
   - `content/blog/2026-12-14-six-skill-failure-modes.md`（有实测数字 + 两张图）
   - `content/blog/2026-12-14-how-llms-work.md`（概念讲解 + 三张图）
   - `content/blog/2026-12-14-process-thread-memory.md`（收尾「能拿走的东西」格式）

## 二、frontmatter 规范

**只允许这些字段**（多余的一律删）：

```yaml
---
title: "中文标题，不超过 30 字，不用「完整指南」「从零」「术语大全」这类教程体"
date: "2026-12-14"
summary: "中文摘要。150～250 字。写清「这篇解决什么问题 + 讲了哪几件事」。"
tags:
  - "zero-to-tech"
  - "AI Agent"
status: draft
lang: zh
englishSummary: "对应的英文摘要，一到两句，信息量与 summary 对齐。"
domains: [ai-native]
series: "AI 实践方法论"
seriesOrder: 11
---
```

### 字段规则

| 字段 | 规则 |
|---|---|
| `title` | 中文全角标点；不出现「完整指南」「从零」「XX 从 0-1」「术语大全」；≤30 字 |
| `date` | 固定 `"2026-12-14"`（全批次同一天） |
| `summary` | 中文，150～250 字，**不写「本文」开头** |
| `tags` | **第一个固定 `"zero-to-tech"`**；其余 1～2 个从站内既有词汇选，见下表 |
| `status` | 固定 `draft` |
| `lang` | 固定 `zh` |
| `englishSummary` | 英文，一句到两句 |
| `domains` | 固定 `[ai-native]` |
| `series` | 固定 `"AI 实践方法论"`（这批是系列稿） |
| `seriesOrder` | 用素材原有的 `chapter` 号（11 / 14 / 15 / 19 等）；没有 chapter 的按逻辑排 |
| `cover` / `coverAlt` | **不写**（没有封面图就别写，写了缺 coverAlt 会报错） |

### 可用 tags（站内既有词汇，优先从中选）

`zero-to-tech` `AI Agent` `AI Skill` `LLM` `Hermes` `飞书` `Claude Code` `React`
`知识管理` `知识库` `工作流` `阅读` `学习方法` `命令行` `终端` `部署` `版本控制`
`工程能力` `工具链` `内容生产` `数据采集`

> 尽量复用，别造新词。新词只在确实没有对应表达时才用。

## 三、正文规范（硬性）

### 结构

- **不写 `#` 一级标题**（frontmatter 的 title 会渲染成 h1）。正文从 `##` 开始。
- `##` 后面跟 `中文序号 + 短标题`，例：`## 一、可预测的是过程，不是输出`
- 必有一个 `## 一句话总结`，紧跟一个 `>` 引用块，一到两句讲清核心判断。
- 文末有 `## 能拿走的东西`，用 `**加粗短句。**` 开头逐条列，5～7 条，每条一两句。

### 硬性数字规则

- 每段不超过 7 行，最佳不超过 4 行。段首是中心句。
- **句子构件（逗号/顿号之间的一段）不超过 40 字**。超过必须拆。
- 中文与英文/数字之间加半角空格：`AI 工具`、`3 个`。
- 中文用全角标点；省略号用 `⋯⋯`，不写 `...`。
- 四位数以上加千分号（`6,000`）；四位可选。
- 数字一律半角。

### 语气

- 主动语态，陈述语气，不发散感叹。
- 第一人称「我」要出现，但别每段都出现。**不要写成纯知识搬运**。
- 不要出现：`在当今` `随着科技的发展` `值得注意的是` `综上所述` `总而言之` `让我们一起来` `深入探讨`

### 首段

- 第一段必须有一个**具体信号**：具体产品名/数字/日期/引号引用/第一人称动作。
  反例：`AI 已经改变了我们的工作方式。`（空话，会被判违规）

## 四、图片规范

### 配图判断（先判断，别硬配）

按 `content-style-guide.md` 第 7.2 节：只有「只用文字读一遍记不住这个关系」才出图。

**每篇 1～2 张，最多 2 张。** 800 字以内可以 0 张。

适合出图的：有先后阶段、有层级包含、有分支判断、有并排对比。
不适合出图的：简单并列清单、正文表格已说清的、氛围装饰。

### 出图流程（draw.io 一律走这条）

```bash
# 1. 写 XML 到 public/images/blog/<slug>/<序号>-<英文短名>.drawio
# 2. 渲染
node ~/.config/alma/tools/drawio-render/render.cjs \
  public/images/blog/<slug>/01-xxx.drawio \
  -o public/images/blog/<slug>/01-xxx.png --scale 2
# 3. 必须用 Read 工具看这张 PNG，确认没裁切、没重叠、文字没顶出框
# 4. 看完不满意就改 XML 重渲，直到看着对
```

### draw.io XML 硬约束

- 骨架：`<mxGraphModel adaptiveColors="auto"><root><mxCell id="0"/><mxCell id="1" parent="0"/>…</root></mxGraphModel>`
- 每个 `mxCell` 都要 `parent="1"`（除 id=0/1）。id 唯一。
- 标签里 `&` `<` `>` 必须转义成 `&amp;` `&lt;` `&gt;`；换行用 `&lt;br&gt;`，**不用 `\n`**
- 每个 style 里都要 `html=1`
- **边不能写悬空引用**（source/target 必须真实存在），否则 viewer 会**静默丢边**，图看着成了但少了东西。
- 布局：x = 列×260 + 40，y = 行×90 + 40；框宽 240，高 60～80
- **画完必须目视检查一遍渲染结果**（第 3 步），不能只信渲染成功。

### 图的证据纪律

- 图里每个数字、名称、关系，**正文里必须另有文字表述**。
- 不能有「只在图里出现、正文没有」的信息。
- alt 写「图在说什么」，不要写「图片」「示意图」。

### 插入位置

- 图放在它服务的那段**之后**，先文后图。
- 图下必须有一句解读，说明这张图让人看到什么。
- 不能孤立悬挂。

### 图片登记

**不要自己跑 `npm run images:manifest`。** 它会重写共享文件 `lib/image-manifest.ts`，多个 agent 并行跑会互相覆盖。主 agent 最后统一跑一次。

## 五、交付前自查（每条都要过）

```bash
# 1. AI 腔检测（必须 0 违规）
node scripts/audit-ai-slop.mjs --json --all > /tmp/slop_check.json
# 然后检查自己那篇在不在 violations 里

# 2. 图片引用校验（必须 0 error）
npm run images:check 2>&1 | tail -3

# 3. 句子长度自查（>40 字构件必须 0）
python3 - <<'PY'
import re, pathlib
body = pathlib.Path('content/blog/<你的文件>').read_text().split('---',2)[2]
bad=[]
for i,l in enumerate(body.split('\n'),1):
    s=l.strip()
    if not s or s.startswith(('![','|','#','>')): continue
    t=re.sub(r'`[^`]*`','X',s).replace('**','').replace('*','')
    for clause in re.split(r'[。；！？]', t):
        for piece in re.split(r'[，、]', clause):
            if len(piece.strip())>40: bad.append((i,len(piece.strip()),piece.strip()[:60]))
print('>40 字构件:', len(bad), bad)
PY

# 4. schema 校验
node --experimental-strip-types -e "
import matter from 'gray-matter';
import fs from 'node:fs';
import { blogSchema } from './lib/content/schemas.ts';
const raw = fs.readFileSync('content/blog/<你的文件>','utf-8');
const { data, content } = matter(raw);
const r = blogSchema.safeParse({ ...data, slug:'<slug>', filePath:'x', extension:'.md', body:content, kind:'blog' });
console.log('schema:', r.success ? 'OK' : JSON.stringify(r.error.issues,null,2));
"
```

## 六、红线

1. **不修改任何已存在的文件**（除了你自己新建的那一篇 + 你自己的图片目录）。
2. **不跑 `npm run build`**（并行跑会互相踩 `.next`，由主 agent 最后统一跑）。
3. **不跑 `git` 写操作**。
4. 素材里的**繁体已全部是简体**，不需要转换。
5. 素材里的 `series` / `chapter` 是线索，但 **frontmatter 按本文件的规范重写**。
6. 素材里的口语化表达、重复段落、灌水内容可以删；**但事实、数字、案例不能改也不能加**。
7. 拿不准的事实不要编。素材没说的一律不写。
