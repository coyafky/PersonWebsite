---
title: "HyperFrames Skill 集合拆解实践"
date: "2026-12-20"
summary: "以 heygen-com/hyperframes 为对象，盘点入口 Skill、核心与按需子 Skill、脚本、模板和文档，还原调用关系、主流程、嵌套分支与失败处理。"
status: published
englishSummary: "A teardown of the HyperFrames skill collection: ten published skills, their entry router, nested workflows, scripts, references, templates, dependency graph, and failure handling."
contribution: analysis
origin: "heygen-com/hyperframes"
sourceUrl: "https://github.com/heygen-com/hyperframes"
scenario: "多 Skill 集合 / HTML 视频生产"
input: "用户视频请求、已有项目或素材，以及仓库中的 10 个 Skill、references、脚本、模板和文档"
process: "完整盘点 skills/ 集合后，逐个 Skill 阅读 SKILL.md 与关键 references/scripts，再画执行架构、依赖关系和文件路线"
output: "HyperFrames 集合拆解报告、10 个 Skill 的职责与交接表、3 张可编辑 draw.io 图及 WebP 图示"
contributionSummary: "我负责对公开仓库做完整盘点、结构化摘要和图示制作；HyperFrames 集合、Skill 文本与脚本归属 HeyGen 及上游贡献者。"
changes:
  - "没有修改或重新发布上游 SKILL.md、脚本或模板"
  - "覆盖 skills/ 下全部 10 个已发布 Skill，并记录仓库级 manifest、plugin 配置与文档边界"
  - "为本案例单独制作集合执行架构图、依赖关系图与文件路线图"
evidence:
  - "核对仓库 commit 2fcf3e3：skills/ 下 10 个已发布 Skill，共 388 个文件"
  - "逐个阅读 10 份 SKILL.md，并检查各 Skill 的 references、scripts、assets 与文档目录"
  - "官方 docs/guides/skills.mdx 与 skills-manifest.json 用于交叉核对发布集合和安装分层"
tags:
  - "AI Skill"
  - "HyperFrames"
  - "视频生产"
  - "工作流"
  - "多 Skill 集合"
lang: zh
updated: "2026-12-20"
---

## 这个集合解决什么问题

HyperFrames 把 HTML 当作视频工程：暂停时间线、按帧 seek、逐帧渲染，因此同一份源文件既能在 Studio 预览里继续编辑，也能得到可复现的视频。对编码 Agent 来说，难点不在写网页，而在遵守项目格式、时间线契约、素材规则和验证循环。

`heygen-com/hyperframes` 的 Skill 集合就是把这套生产知识拆成可加载的工作节点。它服务三类对象：需要做视频或演示的人、执行任务的编码 Agent，以及维护 HyperFrames 项目格式与扩展生态的开发者。

入口是 `/hyperframes`，它保存渲染契约、工作循环和按请求路由的规则。其余 Skill 分别负责 CLI、素材、模块库、导入迁移、复刻、风格模板、演示和年度回顾。官方仓库快照与入口原文见 [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) 与 [skills/hyperframes/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md)。

## 集合清单：10 个已发布 Skill

本次核对基于仓库 `commit 2fcf3e3`。`skills/` 下共 10 个已发布 Skill、388 个文件；另有仓库级 `skills-manifest.json`、`skills/.claude-plugin/plugin.json`、`docs/guides/skills.mdx` 和约 450 个 registry 模块。清单口径与官方 [Agent skills 文档](https://github.com/heygen-com/hyperframes/blob/main/docs/guides/skills.mdx) 一致：5 个 core、4 个 on-demand、1 个 community。

| Skill | 分层 | 一句话职责 | 文件数 |
| --- | --- | --- | ---: |
| `/hyperframes` | core · 入口 | 渲染契约、工作循环与请求路由 | 87 |
| `/hyperframes-cli` | core | 脚手架、检查、时间线编辑、预览、渲染与云端任务 | 14 |
| `/hyperframes-registry` | core | 搜索并安装可编辑的 blocks 与 components | 13 |
| `/media-use` | core | 音乐、音效、图片、图标、标志、配音、视频与调色素材 | 140 |
| `/reverse-any-video` | core · Pro | 把一个视频文件逐帧复刻成可编辑项目 | 5 |
| `/style-sampling` | core · Pro | 按五种成熟风格模板做新一期视频 | 2 |
| `/remotion-to-hyperframes` | on-demand | 把 Remotion 等已有动画迁入 HyperFrames | 77 |
| `/figma` | on-demand | 导入 Figma 资产、设计变量、组件与动效 | 4 |
| `/slideshow` | on-demand | 把页面或内容做成可演示的交互 deck | 2 |
| `/agent-wrapped` | community | 从本地 Agent 历史生成个人年度 Wrapped | 44 |

仓库的 `.claude/skills/` 与 `.agents/skills/` 还有 6 个内部 Skill（如 `seam-craft`、`motion-doctrine`），它们被发布流程排除，不属于这 10 个集合成员。长流程文本放在各 Skill 的 `references/` 中按需读取，脚本、测试与资产随 Skill 分发。

[下载集合执行架构图（draw.io 源文件）](/diagrams/hyperframes-collection-execution.drawio)

![HyperFrames Skill 集合执行架构图](/images/skills/hyperframes-collection/hyperframes-collection-execution.webp)

## 入口与主流程

入口 `/hyperframes` 先判断请求类型：做新片、改已有项目、导入代码或素材、复刻视频、套用风格、做演示还是生成 Wrapped。随后它把 Agent 送进同一个工作循环：

1. **开场与上下文**：读取 `memory` 的长期偏好，跑 `doctor` 检查 FFmpeg/FFprobe 等环境，按需确认 `usage`、登录或版本。
2. **建项目或导入**：新片用 `init` 或 `capture` 从网站脚手架起手；已有代码走 Remotion/Figma 导入；复刻与风格模板分别进入对应 Pro Skill；演示进入 slideshow；个人回顾进入 agent-wrapped。
3. **内容与素材**：先定 Spec、故事或分镜，再查 registry；媒体资产先查已有缓存再 `resolve` 或 `generate`。不是所有阶段都要付费或生成，没有请求的资产不强加。
4. **写作与验证循环**：场景文件按契约写入 HTML/GSAP/其他可 seek 运行时；每轮修改后跑 `lint` 与 `check`，再 `snapshot` 看真实帧。报错回到源文件修，未过检查不进入渲染。
5. **预览与审批**：启动 `preview` 提供 Studio 链接。除非用户明确要求直接出片或免停，否则停在预览等待确认。
6. **渲染与交付**：按需要选择本地、云端、Lambda 或 Cloud Run；交付后验证时长、分辨率和解码帧，留下简要说明与反馈。

入口不是把所有规则塞进一次性提示词，而是让每个阶段读对应 reference，并调用同一套 CLI。图中同时标出了失败即停、可选循环、验证循环、审批闸门和后置反馈。

## 逐个子 Skill 拆解

### 1. `/hyperframes`：入口契约与路由

原文：[hyperframes/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md)

- **职责**：定义“HTML 变成视频”的渲染契约、编辑性要求、工作循环和类型路由；决定先做故事、看参考还是直接改。
- **输入**：用户的视频或编辑请求、已有项目上下文、类型与风格线索。
- **输出**：Storylines / Spec / Storyboard、组合 HTML 与场景拆分、检查与审阅结论、交付说明。
- **工具依赖**：通过 `hyperframes/scripts/plugin-cli.mjs` 调用 CLI；读取 `references/types/*`、`format.md`、`motion.md`、`captions.md`、`story.md`、`review.md` 等。
- **前置条件**：能读到入口 SKILL；新项目要确认项目目录与基本环境；涉及媒体或导入时转交子 Skill。
- **后置产物**：满足契约的可编辑项目、`REVIEW.md`（长片审阅）、可预览或可渲染的状态。
- **失败处理**：`check` 每条错误带 `Fix:` 行，修到通过再继续；环境不满足在开场提示；`doctor` 或渲染问题不拖到交付才暴露；用户未批准则停在预览。

### 2. `/hyperframes-cli`：命令执行与恢复

原文：[hyperframes-cli/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-cli/SKILL.md)

- **职责**：按任务列全 CLI 命令：脚手架、读取项目、检查、看帧、测量素材、改时间线、预览、渲染、分享、云端、桌面端与维护。
- **输入**：命令、项目目录、JSON 参数；无人值守任务需要显式固定 CLI 版本。
- **输出**：项目脚手架、`--json` 报告、时间线编辑计划与回执、快照 PNG、渲染文件、云端任务状态。
- **工具依赖**：Node.js 22.19+、FFmpeg/FFprobe、Chrome；云端任务另需登录；历史与撤销通过 `history` 命令。
- **前置条件**：命令必须在项目目录运行；不直接信任收到的项目自带脚本；无人值守时用启动器固定版本。
- **后置产物**：经 `ffprobe` 校验的渲染文件；可追溯的时间线回执与预览链接。
- **失败处理**：Chrome 缺失先 `browser ensure`；慢页面提高超时；`capture` 被阻断时把 `BLOCKED.md` 当硬停，不能拿部分产物继续；磁盘不足先 `clean --dry-run`；重任务按需后台化并盯日志。

### 3. `/hyperframes-registry`：模块发现与安装

原文：[hyperframes-registry/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/SKILL.md)

- **职责**：在约 450 个现成 blocks 与 components 中先搜索再安装，避免从零手写命名视觉效果。
- **输入**：用英文描述“这个动作要做什么”的查询、类型/标签过滤、要安装的名称或标签。
- **输出**：`catalog` 排序结果；安装到 `compositions/` 或 `compositions/components/` 的可编辑 HTML、文件列表与挂载片段。
- **工具依赖**：`catalog`、`add`、`beats`（节拍同步时取时间）；搜索本地可用词法层，可选约 33 MB 的语义索引下载。
- **前置条件**：安装需要网络，即使之前装过也要重新取文件；项目路径来自 `hyperframes.json`。
- **后置产物**：可直接改动的源码模块、按块/组件规则接入宿主组合，并保留原 id 前缀避免冲突。
- **失败处理**：非英文查询或空结果先改英文描述；`dropped`/`unindexed` 属于索引偏差；什么方法都不合适时先报告缺口再手写；离线时可搜索但不能安装。

### 4. `/media-use`：素材获取、生成与混音

原文：[media-use/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/media-use/SKILL.md)

- **职责**：统一处理音乐、音效、图片、图标、品牌标志、配音、数字人/视频、转录、抠图、调色 LUT 与音频混音。
- **输入**：媒体需求类型与意图、项目目录、可选参考图/脚本/音色/额度上限；整套音频用 `audio_request.json`。
- **输出**：落到项目内的素材文件与 `.media/` 台账记录；音频引擎写 `assets/{voice,bgm,sfx}` 与 `audio_meta.json`；字幕与混音参数写回组合。
- **工具依赖**：HeyGen 登录、资产/音频目录与 `generate`；本地可选 Kokoro、Parakeet、whisper.cpp、mflux、LTX；Openverse、theSVG；FFmpeg/FFprobe 为基础依赖。
- **前置条件**：需要 HeyGen 模型时先看 `auth status`；先查项目与全局缓存候选，语义复用由 Agent 明确判断；付费生成受用户额度限制。
- **后置产物**：资产在项目内落盘，渲染时不再发网络请求；`audio_meta.json` 记录 voice credit 与词级时间戳供字幕使用。
- **失败处理**：低置信度匹配先试听或换词；额度被拒绝时说明缺口并询问，不擅自降级；TTS 单行失败会省略并继续，全部失败才退出；BGM 走生成路径时先等 `wait-bgm` 再最终渲染。

### 5. `/reverse-any-video`：逐帧复刻视频

原文：[reverse-any-video/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/reverse-any-video/SKILL.md)

- **职责**：把已有视频重建为可编辑项目，让渲染结果对齐原片的镜头、文字、人物和节奏。
- **输入**：一段用户有权使用的视频、输出项目目录；`REVERSE.md` 可用于续跑。
- **输出**：逐帧对齐的可编辑项目、最终视频、`REVERSE.md`（哪些是重建、哪些重拍、哪些近似）。
- **工具依赖**：`reverse start`、`measure cuts/face/frames`、`diff`、`media-use generate --type video`（人物重拍）、`remove-background`、云端或本地渲染。
- **前置条件**：Reverse 属于 Pro 功能，需要登录并升级；整片由一个 Agent 负责；人物重拍依赖 HeyGen 与额度。
- **后置产物**：差异报告揭示漏切、错时、声画偏移；最后通过 `diff` 检查并交付可预览项目。
- **失败处理**：未登录/未升级/额度不足时停下并给出用户可执行的升级或充值说明；拒绝后不绕过；人物生成失败只重试一次，再问用户保留原片还是放弃该镜头；长片按段处理。

### 6. `/style-sampling`：按成熟风格模板做新一期

原文：[style-sampling/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/style-sampling/SKILL.md)

- **职责**：用五种风格模板（Collage、Finance、Animated Science、3D Brand、3D True Crime）在用户主题上生成新一集，不复刻创作者本人。
- **输入**：模板选择或主题、片长、声音/出镜素材、研究事实；未指定时只在五种里询问一次。
- **输出**：基于模板套件的项目、故事板与草稿两个审批点、最终渲染视频、`LOG.md` 与 `GAPS.md`。
- **工具依赖**：`templates pull <slug>`、模板自带 kit 工具、`media-use` 生成配音/出镜/音乐、公开许可素材源、FFmpeg 与 HyperFrames 检查命令。
- **前置条件**：模板属于 Pro，先 `auth status`；每次使用前都重新拉取并校验模板；声音身份必须由用户明确给出。
- **后置产物**：故事板先给用户确认，再制作配音与画面；草稿确认后才全量渲染，并记录素材许可与模板缺口。
- **失败处理**：未登录或 Free 计划按升级提示停下；拉取失败原样报告并停止；单个重活一次只跑一个；额度拒绝让用户执行 billing 命令后重试；检查失败项必须在交付中列明。

### 7. `/figma`：Figma 资产与动效导入

原文：[figma/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/figma/SKILL.md)

- **职责**：把 Figma 的图层、标志、图片、变量、组件、motion 数据和分镜帧导入可编辑项目。
- **输入**：Figma 链接或 `fileKey:nodeId`、`FIGMA_TOKEN` 或 connector 数据、分镜帧序列。
- **输出**：下载到 `.media/` 的 SVG/PNG、设计 token 绑定、可编辑 HTML 组件、GSAP 动效脚本与验证结果。
- **工具依赖**：`figma asset/tokens/component`、`@hyperframes/core/figma` 的 `motionContextToDocs`/`motionToGsap`、`verify-motion.mjs`、`media-use`。
- **前置条件**：只看令牌是否存在，不让用户把令牌贴进对话；动效需 connector 或原生导出；样式变量在非企业计划会回退到 published styles。
- **后置产物**：导入物带来源记录，可重跑命令只更新变化部分；组合里不残留 Figma URL。
- **失败处理**：401/403 映射为令牌或权限问题；429 已退避但仍需等待；企业限制不是失败而是回退；shader 需原生导出；组件像素与 Figma 不一致时报告差异，不手调掩盖；分镜批量抓取避免一次超过约 12 个 id。

### 8. `/slideshow`：交互演示 deck

原文：[slideshow/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/slideshow/SKILL.md)

- **职责**：把内容做成可现场演示的 deck，而不是渲染成 MP4。
- **输入**：演示主题/页面、片段揭示时间、热点分支、讲者备注、现有网页或 HTML 页面。
- **输出**：带 `application/hyperframes-slideshow+json` 岛的组合、可点击热点和分支序列、`present` 服务链接。
- **工具依赖**：`present`、`check`、`snapshot`；页面使用 `<hyperframes-slideshow>` 与 `<hyperframes-player>`；可直接检查页面视觉。
- **前置条件**：每个 slide 是顶层场景并声明 id/时间/尺寸；岛必须静态写在 HTML；文字尺寸与导航 seek 要能在暂停态成立。
- **后置产物**：`present` 打印可访问的演示 URL；独立包打开也能作为 deck 运行。
- **失败处理**：把 deck 交给 `render` 会只保留第一个场景，必须明确阻止；`check` 会校验 sceneId、热点 target、片段范围与主线重叠；脱离 `present` 的独立播放需要按参考处理 iframe 与键盘隔离。

### 9. `/remotion-to-hyperframes`：已有动画代码迁移

原文：[remotion-to-hyperframes/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/remotion-to-hyperframes/SKILL.md)

- **职责**：把 Remotion、Motion Canvas、Lottie、Three.js、p5.js 或外部渲染结果迁入 HyperFrames，并逐帧对比质量。
- **输入**：源项目或渲染视频、目标层级选择（native / hosted / media）。
- **输出**：可编辑项目、`TRANSLATION_NOTES.md`、逐帧 SSIM/切点差异报告。
- **工具依赖**：`lint_source.py`、`diff`、`render`、`catalog`；CLI 差异报告包含每帧 SSIM、最差格子、切点和最差帧拼图。
- **前置条件**：先跑源码 lint；依赖挂钟时间、在线网络、非确定性状态或第三方 React UI 库的内容不强行翻译。
- **后置产物**：按 native/hosted/media 记录每个导入片段的层级、可编辑范围与对比结果。
- **失败处理**：lint 报 blocker 就改用 hosted 或重构，不近似糊弄；diff 不达标先看最差帧拼图判断结构或时序问题；无法翻译的点写入说明并在交付中列出。

### 10. `/agent-wrapped`：个人年度回顾（community）

原文：[community/agent-wrapped/SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/community/agent-wrapped/SKILL.md)

- **职责**：从本地 Codex、Claude Code、ChatGPT 历史或用户提供的记忆生成个人 Wrapped 视频。
- **输入**：选定 surface、日期范围、时区、历史日志或导出、个人故事 JSON；可附 `--as-of` 冻结快照。
- **输出**：可编辑的 60 秒/短版项目、渲染 MP4、可选多版本 picker 与简介说明。
- **工具依赖**：`surfaces.py`、`logs.py`、`build.mjs`、`picker.py`、Node 22+、Python 3.9+、FFmpeg、WebGL 2（Claude 橙色主题需要）；首次构建要联网取资源。
- **前置条件**：只使用用户明确提供的来源与范围；区分 Claude、Codex、ChatGPT 与通用主题；示例数据只能带 demo 标记预览。
- **后置产物**：经 `check`/`snapshot`/`render` 验证的项目与成片；说明覆盖面、统计口径与未支持场景。
- **失败处理**：历史缺失或结构不兼容时降级到可用记忆或请用户给亮点；缺证据的数字不猜；检查手机版、切点、字体回退与音频；不上传个人视频除非用户要求。

## 调用关系、嵌套与循环

[下载依赖关系图（draw.io 源文件）](/diagrams/hyperframes-skill-dependencies.drawio)

![HyperFrames Skill 集合依赖关系图](/images/skills/hyperframes-collection/hyperframes-skill-dependencies.webp)

集合的主干是“入口路由 → 项目/素材 → 渲染验证”。依赖关系可以分成三层：

- **共享执行层**：所有 Skill 的 `npx hyperframes` 都经 `skills/hyperframes/scripts/plugin-cli.mjs` 启动，不运行用户项目自带的 wrapper。入口还共享 `references/` 与 frame presets。
- **核心协作层**：`/hyperframes-cli` 提供几乎所有动作指令；`/hyperframes-registry` 用 `catalog`/`add` 提供现成模块；`/media-use` 负责资产与音频。复刻、风格模板、Remotion 迁移、Figma 和 slideshow 都在这三个核心上组合。
- **外部边界**：`/reverse-any-video` 与 `/style-sampling` 受 HeyGen Pro 与额度约束；`/style-sampling` 运行时才拉取模板；`/figma` 依赖令牌或 connector；`/agent-wrapped` 依赖本地日志读取与首次联网资源。

嵌套工作流发生在子 Skill 内部：`style-sampling` 把“故事板 → 配音/出镜 → 素材 → 装配 → 检查 → 成片”包在自己的审批节奏里；`reverse-any-video` 内嵌逐镜头测量、人物重拍、差异比较；`figma` 把动效 JSON 转成 GSAP 时间线；`slideshow` 把自己的岛写进组合并交给 `present` 服务；`remotion-to-hyperframes` 用 diff 做迁移验收；`agent-wrapped` 用本地脚本生成项目再回到 `check`/`render`。

循环迭代点主要有五个：`check → 修源文件 → 再 check`、`catalog 搜索 → add → 装配后复检`、`media resolve → 生成/低置信度换方案 → 重试`、`preview → 用户反馈 → 回改 → 再 preview`、以及每轮交接后的 `memory`/`history` 更新。图中用回边标出验证和审批循环；任何循环都不能越过“用户未批准不渲染”和“付费前先确认额度”的闸门。

## 文件路线与维护边界

[下载文件路线图（draw.io 源文件）](/diagrams/hyperframes-file-roadmap.drawio)

![HyperFrames Skill 集合文件路线图](/images/skills/hyperframes-collection/hyperframes-file-roadmap.webp)

`skills/` 是发布源：入口 `hyperframes/` 携带契约、23 篇 references、CLI 启动器、定位与 basemap 脚本、14 套 frame-presets 与测试；核心 Skill 各自带 `references/`，`media-use/` 还有独立的 `audio/` 引擎、脚本与 LUT 库；按需 Skill 把较长规则与测试语料放在自己目录，如 `remotion-to-hyperframes` 的 test-corpus、`agent-wrapped` 的脚本与资源。

仓库级文件负责发布与清单：`skills-manifest.json` 列出每个 Skill 的哈希与文件数；`skills/.claude-plugin/plugin.json` 声明插件版本与归属；`docs/guides/skills.mdx` 说明安装、更新与故障排查；`registry/` 存放约 450 个模块，供 `catalog`/`add` 消费；`templates/` 不属于仓库，由 `style-sampling` 在运行时校验并拉取。

维护边界清楚：`SKILL.md` 保留触发条件、主流程和操作约束，长文档放 `references/` 按需读取；脚本与测试随 Skill 版本更新；插件安装视为只读，不能自行升级或改写；注册表模块是可编辑源码但安装需要网络；内部 `.claude/skills` 与 `.agents/skills` 不随包发布。外部许可证、凭据、私有历史与模板内容都不能写入可分发产物。

## 验证与开放风险

这份报告是静态拆解，没有执行 HyperFrames CLI 或下载 registry 模块；仓库在持续更新，清单会随版本变化。所有摘要均来自当前仓库公开文本，未复制完整 SKILL.md。官方安装说明、CLI 参考和测试脚本应作为最终行为依据；涉及付费功能时以当时的登录状态、计划与额度为准。

## 案例结论

HyperFrames 不是单一“写视频提示词”的 Skill，而是一个带入口路由、共享执行层和多个嵌套工作流的生产集合。入口管契约与节奏，CLI 管执行，registry 管复用，media-use 管素材，专门 Skill 管导入、复刻、风格、演示和回顾。它们通过同一套检查循环、审批闸门和文件边界协作，把“生成视频”拆成可验证、可维护的节点组合。
