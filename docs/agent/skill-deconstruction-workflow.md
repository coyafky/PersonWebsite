# Skill 拆解与研究规范

> 从「收藏了一个 Skill」到「知道它怎么工作、值不值得用，并且这个判断能被复核」。
>
> 元技能：`skill-deconstructor`（`~/.config/alma/skills/skill-deconstructor/`，含 `references/skill-fundamentals.md`）
> 上游规格：`COYA-Phase-09-Skill-Literacy-and-Deconstruction.md` v1.1

---

## 1. 先分清四层东西

这是整个规范的地基。混层是所有错误判断的源头。

| 层 | 是什么 | 判定依据 |
|---|---|---|
| **开放规范** | [agentskills.io](https://agentskills.io/specification) 定义的目录与 frontmatter | 规范原文 |
| **运行时扩展** | Claude Code / Codex / 其他 harness 各自的字段与机制 | 该 runtime 的官方文档 + 版本 |
| **作者设计约定** | 正文里的 WHY/HOW、步骤编号、MUST | 作者写的，**不一定被机器执行** |
| **真实运行证据** | 实际加载、触发、执行、产物 | 日志 / 实测 / 可查证记录 |

**不要把其中任何一层误当作另一层。**

---

## 2. Skill 是什么，不是什么

**是**：可按需发现和加载的、可复用的**程序性知识包**（说明 + 工作流 + 领域知识 + 脚本 + 引用 + 资产）

**不是**：
- 不是训练模型（不增加基础权重知识）
- 不天然授予工具权限（**声称「无需确认」不代表权限成立**）
- 不是独立运行的 Agent
- **不等于 Workflow**（Skill 可以描述 Workflow，也可以只提供工具方法；多个 Skill 未必互相调用）

它的效果取决于五件事同时成立：
**运行时能发现 ｜ 模型路由正确 ｜ 指令适配任务 ｜ 工具脚本可用 ｜ 最终验证可靠**

> ⚠️ 所以不能仅凭文件名、README 或 Skill 自述判断真实执行能力。

**关于 Skill 数量**：大量已装 Skill 会增加元数据、选择、重复职责和误触发成本，但**不意味着所有 SKILL.md 始终进入上下文**，也不意味着越多必然越差。要按**实际运行日志、加载行为与评测**判断，不靠猜。

---

## 3. 五个研究层级

| 层级 | 含义 | 通过条件 |
|---|---|---|
| **L0 收藏** | 知道存在 | 上游来源 + 一句话用途 |
| **L1 理解** | 知道什么时候用 | 能用自己的话说清输入、输出、核心原理 |
| **L2 拆解** | 知道它怎样工作 | 版本固定 + 执行图 + 依赖矩阵 + 真实限制 |
| **L3 实测** | 知道是否有用 | 授权的良性任务 + 可核验证据 + 失败记录 |
| **L4 采用** | 确认适合工作 | 用户授权 + 边界清楚 + 能维护能回滚 |

**L2 不等于 L3。没运行的代码只能标静态分析。**
**没有使用价值的，停在 L1/L2 并写下拒绝理由 —— 这是合格产出。**

---

## 4. 工作流

```mermaid
flowchart TD
  A["真实任务 + 候选仓库"] --> B["固定来源与版本"]
  B --> C["仓库能力清单"]
  C --> D["挑关键 Skill"]
  D --> E["追踪执行链与依赖"]
  E --> F["安全与成本边界"]
  F --> G{"值得实测吗"}
  G -->|否| H["保留研究记录"]
  G -->|是| I["授权的良性任务"]
  I --> J["证据与采用决策"]
  H --> K["口述 + 博客"]
  J --> K
```

### 4.1 固定来源（第一件事）

```bash
git ls-remote --heads https://github.com/<owner>/<repo> | head -1
```

记录：**URL + commit/tag + 访问日期 + 许可证 + 目标 runtime + 维护状态**

本机网络实测：`git clone` 直连可达 ｜ `api.github.com` 通但**匿名限流** ｜ `raw.githubusercontent.com` 通。
大仓库用 `git clone --depth 1 --filter=blob:none`。

### 4.2 仓库级地图（几十个 Skill 的仓库）

列全量：名称 / 目录 / description / 相关文件 → 按功能分类
（输入 / 分析 / 生成 / 校验 / 交付 / 通用）

关系必须分类，**不能把「可组合」写成「依赖」**：

| 类别 | 含义 |
|---|---|
| `required` | 源码或文档明确依赖 |
| `optional` | 可选增强 |
| `composable` | 可顺序协作，**无强制调用** |
| `overlaps` | 解决同类问题，可能重复 |
| `unknown` | 证据不足，**不猜** |

每条附：**文件路径 + 可定位标题或行 + 公开链接**。
**「同一个仓库」不等于「互相依赖」。**

### 4.3 单 Skill 深度拆解（九问）

| 问题 | 证据 |
|---|---|
| Why | 解决谁的什么问题，为什么通用提示词不够 |
| Trigger | 触发面 + 明确的**不适用**条件 |
| Inputs | 用户输入、数据格式、前置条件、必要权限 |
| Workflow | 顺序、分支、人工检查点、失败处理 |
| Resources | 哪些 references 何时加载、脚本做什么、资产怎么用 |
| Outputs | 结构、文件、质量门槛、可复用形式 |
| Dependencies | 工具、CLI、包、API、其他 Skill、版本、权限 |
| Boundaries | 不擅长什么、外发风险、维护风险 |
| Evidence | 作者宣称 / 静态观察 / 实测 / 个人判断（**分开**） |

**把「说明书」和「实际实现」对照着读。不一致处是最有价值的发现。**

### 4.4 真实加载边界

触发 → `SKILL.md` → 按需 `references` → 经批准的工具/脚本 → 产物 → 校验

每一步标清：**代码保证** / **只是给模型的建议** / **要用户确认**

> ⚠️ **不许拿文件大小推算 token 数。** 要报上下文成本，必须区分：元数据发现开销、正文实际加载、工具日志、脚本输出、同类技能冲突。没有真实记录就写「未测量」。

### 4.5 最小实测（可选，有严格前提）

先定义：**同一良性任务 + 固定输入 + 验收条件 + 对照组 + 可接受成本 + 隔离环境**

对照组可以是「不用 Skill」或「现有替代方案」。
**不要为证明某个 Skill 优秀而改评价指标。**
**不要凭一次成功或失败推断普遍规律。**

---

## 5. 安全边界（硬规则）

- **不执行未知仓库的脚本**（静态理解是默认）
- **不自动安装、不自动启用**
- **不把私人项目、真实客户数据、凭据、生产系统**用于试验
- **不外传私人数据**
- 敏感或不可逆动作（外发、部署、删除、凭据）**必须用户授权**

🚫 **明确排除**：实战攻击、漏洞利用复现、自主攻击类功能的**运行测试与操作教程**。
只能保留安全、非操作性的能力边界说明。

---

## 6. 落地产物：写进 `content/skills/`

拆解文章进 **`content/skills/`**（不是 `content/blog/`）。理由：该目录的 schema 天然就是拆解字段。

| schema 字段 | 填什么 |
|---|---|
| `contribution` | `analysis`（拆第三方）/ `adaptation`（改造）/ `original`（自建） |
| `origin` | 上游 `owner/repo` |
| `sourceUrl` | 仓库 URL |
| `license` | **核对 LICENSE 文件后的实际许可** |
| `scenario` | 适用场景 |
| `input` | 我读了什么 |
| `process` | 我怎么拆的 |
| `output` | 产出了什么判断 |
| `contributionSummary` | **我做了什么 / 原作归属谁**（不能把第三方能力写成自己开发） |
| `changes` | 我改了什么（没改就明说） |
| `evidence` | 支撑结论的具体事实 |

参考已有范例：`content/skills/2026-09-15-diagram-design-analysis.md`

### 写作前必读

- [`content-style-guide.md`](content-style-guide.md) —— **唯一权威**，第 7 节是图例规范
- [`mermaid-mobile-readability.md`](mermaid-mobile-readability.md) —— 图在手机上的实际表现
- [`../research/visual-writing-tools.md`](../research/visual-writing-tools.md) —— 视觉选档的真实可用版

### 图必须过三个检验

拆解报告里每张图，画完自问：

| 检验 | 问法 |
|---|---|
| **Isomorphism** | 把文字全删掉，光看形状还能不能传达到那个概念？ |
| **Education** | 它教了东西，还是只给几个框贴了标签？ |
| **Multi-Zoom** | 有没有三层：摘要流 → 分区边界 → 区内细节？ |

**量化**：30 秒讲清 = 简单图；2–3 分钟教学量 = 全面图。
**按关系选形状**：一对多 → Fan-Out（真扇形）｜多对一 → Convergence（真汇聚）｜顺序 → 时间线。

⚠️ 最要警惕的坏图：**5 个等大框加标签、卡片网格、图标装饰文字**。那是展示，不是论证。

来源：`coleam00/excalidraw-diagram-skill` 的 Isomorphism Test / Education Test / Multi-Zoom 方法论
（该仓库**无许可证**，只吸收方法，不拷文件）。

### 视觉选档

| 要表达 | 用什么 |
|---|---|
| 仓库能力清单 | Markdown 表格 |
| 执行链 / 依赖 | ` ```mermaid `（**写语法，不截图**） |
| 复杂精确关系 | Excalidraw（`npm run excalidraw:add`） |
| 有真实测量值 | 数据图（本地导出静态 SVG） |
| 封面 / 概念隐喻 | 插画（`baoyu-article-illustrator` + `micu-image`） |

**图像不得承担精确代码关系或实验数据。**
MDX **只认 20 个白名单组件**，`Slider` / `Steps` 不存在。

### 门禁

```bash
npm run mdx:check -- content/skills/<file>.md
npm run content:audit
npm run images:check
npm run typecheck
npm run build
```

**`status: published` 只有 Coya 能批。**

---

## 6.5 交付物：report.md + report.html（**必须**）

拆完不出报告 = 没拆。碎片文件是底稿，**报告才是交付物**。

```bash
bash ~/.config/alma/skills/skill-deconstructor/scripts/build-report.sh <研究目录> "<标题>"
```

- 目录里没有 `report.md` 时，脚本按 `inventory → dependency-map → anatomy → test-notes → decision` 合并
- 有手写 `report.md` 就直接转 HTML，不覆盖
- `report.html` **自包含**（CSS 内联、无外部依赖），双击可看；mermaid 走 CDN，**断网时降级为源码而不是白屏**

详见元技能 `SKILL.md` 的「第五步半」。

**产出后必须跑验证，退出码 0 才允许宣称完成：**

```bash
bash ~/.config/alma/skills/skill-deconstructor/scripts/verify-report.sh <report.html>
```

查 9 项（体积 / doctype / 收尾标签 / style / body / 悬空占位符 / title / 章节数 / script 配平）。
设计来源 `obra/superpowers` 的 `task-done`：**先跑，用退出码决定要不要记账**。

**「review flag」≠「门槛」**：`content:audit` 六维度全是正则命中，属 **review flag**，
**不能当质量证明**。正确说法是「review flag 无告警」，不是「内容达标」。
（范本：`mattpocock-skills-zh-CN` 的 `audit-english.mjs` 刻意不设硬门槛）

**跨仓库同步必须列行为不变量**（五类）：标识符不变（name/keys/路径/命令/URL）、
结构不变（代码块平衡/文件数对上）、索引一致（README 与 plugin 清单同步）、
引用不悬空（安装命令指向本地/同步记录指向真 SHA/不许留「待定」）、法务不变（LICENSE 不许改）。
配套 **fail-closed**：拿不准就原样保留 + 打复核标记，不静默改写。

**校验器要写成事故记录**：每条 fail 都要能回答「它在防哪次事故」。

**先看许可证，再决定能抄到什么程度**：

| 行为 | 受版权约束 |
|---|---|
| 读方法论、自己重写 | ❌ 不受 |
| 复制文件进自己项目 | ✅ 受 |

**AGPL-3.0 对「对外提供服务的产品」是硬拦**（要求开源全部作品）→ 只能吸收方法论，一个文件都不要拷。
（实例：`blotato/contentskills`）

**花钱的流水线必须有三道门**：① 廉价草稿 → ② 质量闸门 → ③ 预算闸门 → ④ 才执行昂贵步骤。
核心判据：**降配省的成本如果导致产出不能用，那不是省钱，是浪费**。
配套：改参数必须报告改了什么；provider 降级不许隐瞒。

**能写成数字的判据就写成数字**：「画质要好」无法验收，「对比度 ≥4.5:1」可以。
我们的 `content:audit` 目前全是正则命中，缺真数字判据。

**图有三档，不要只用 mermaid**：

| 档 | 工具 | 用在 |
|---|---|---|
| A | ` ```mermaid ` | 流程/时序/状态机/依赖（布局无所谓） |
| B | **drawio XML → PNG**（`node ~/.config/alma/tools/drawio-render/render.cjs`） | 并排对比、精确分区、泳道、坐标对齐 |
| C | Excalidraw / draw.io 手工 | 需要反复微调的正式插图 |

B 档四个坑：① viewer 需 `goto("about:blank")` 后注入 ② 别给宿主加布局样式
③ **悬空引用被静默丢弃** ④ **value 里未转义的 `<b>` 会让 XML 非法 → viewer 只渲染一半且不报错**。
③④ 都是「图看着成了，实际缺内容」→ 脚本有三道预检（结构 / XML 合法性 / 悬空引用），任一不过就 exit 1。

⚠️ `@drawio/mcp` 只送进编辑器，不出文件。

**宽图（真实像素 > 1200）在手机上自动横滚**，不压扁到读不清（`MdxImage` 按清单宽度判断）。

**自评必须披露三个层次**：① 我没测什么 ② 所以不能推出什么 ③ 结论的适用范围。
来源范本：`zubricks/make-it-payload` 的 eval 报告（它连「评审中途改过夹具」都写了）。

**三种授权模式要分清**：`build` 可实现 ｜ `check/review` **只读不改** ｜ `fix/align` 可局部修复且**不要中途再问**。
铁律：**装技能 ≠ 获授权**（`Installing this skill does not itself authorize changing a project`）。

**降级纪律**：缺专用技能→报告缺失证据，不为继续而装东西 ｜ 没浏览器→明确标注未验证，
不把源码检查当运行时证据 ｜ 只扫一部分→不许宣称整体达标 ｜ **「看起来一样」≠「行为一样」**。

**报告里必须有 Review Focus 段**：5 条「规格没写但会出问题」的输入类型。
「规格的沉默 ≠ 允许崩」。拆 Skill 时高频五类：非目标 runtime / 上游改了没改版本号 /
第三方 CDN 挂了 / 路径含中文 / 只读了部分源码就下结论。

## 7. 研究资产（私人区，不进公开仓库）

`~/Documents/Coya/VoiceToBlog/research-skills/{repo}-{pinned-version}/`

| 文件 | 内容 |
|---|---|
| `inventory.md` | 能力清单、版本、来源、研究范围 |
| `dependency-map.md` | 关系类别 + 证据 |
| `anatomy.md` | 单 Skill 输入/输出/链路/限制 |
| `test-notes.md` | **只有真跑过的**；没测的明确标注 |
| `decision.md` | 保留/试用/拒绝/延后 + 理由 |
| `article-brief.md` | 用户观点 + 论证 + 视觉计划 |
| `draft.mdx` | 候选稿 |

少量研究可合并成一个文件。

### 每条关键结论都要带六项

`sourceUrl` ｜ `pinnedVersion` ｜ `filePath` ｜ 定位依据 ｜
`evidenceType`（`upstream-claim` / `static` / `tested` / `personal-opinion`）｜ `observedAt`

只公开**有权公开**的摘录与原创解读。不复制整个仓库，不公开私人日志。

---

## 8. 治理目录

`~/Documents/Coya/VoiceToBlog/research-skills/registry.yaml`

字段：`skillId` / `upstream` / `version` / `purpose` / `domain` / `stage` /
`status` / `overlap` / `dependency` / `lastReviewed` / `evidence` / `decision`

状态机：`candidate` → `evaluating` → `approved` → `active` → `disabled` → `archived`

**已安装但未审核的 Skill 不自动删除。提建议，用户确认后才改状态。**

| 组 | 原则 |
|---|---|
| 核心 | 高频真实需求，职责不重叠 |
| 专项 | 低频但必要，显式调用 |
| 候选 | 只存链接，先研究不安装 |
| 归档 | 不再采用，保留证据 |

**增加能力前先问四句**：现有工具能不能完成？需要这个 Skill 吗？需要整个仓库吗？有不可替代的步骤吗？

**没有充分理由，不增加默认启用能力。**

---

## 9. 首批候选选题（非攻击性）

| 仓库 | 为什么值得拆 |
|---|---|
| `JimLiu/baoyu-skills` | 22 个技能，多 Skill 仓库分工是很好的第一篇 |
| `nicobailon/visual-explainer` | 独立 Skill 的执行边界 |
| `cathrynlavery/diagram-design` | 已有分析（`content/skills/2026-09-15-*`），可深化或对比 |
| `coreyhaines31/marketingskills` | 营销能力地图 |

**这些是候选，不是已批准安装。** 先固定版本、读源码、选一个真实目标。

---

## 10. 验收清单

- [ ] 能清楚区分 Skill、Workflow、工具、Agent 运行时
- [ ] 能区分开放标准与运行时扩展、显式与隐式触发、引用与真实调用
- [ ] 每条依赖有源码证据，**没有把可组合写成依赖**
- [ ] 未实测与实测**明确区分**，没有伪造日志、token 或成效
- [ ] 没有执行未知仓库脚本，没有自动安装，没有外传私人数据
- [ ] 一个研究只维护**一份**内容，能与现有 blog / skills / 项目关联
- [ ] 文章有**独立观点和作者自己的表达**，不是翻译 README
- [ ] 项目内容、MDX、图片、类型、构建全部验证通过
- [ ] **用户确认后才发布**
