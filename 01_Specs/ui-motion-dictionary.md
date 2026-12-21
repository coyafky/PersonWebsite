# UI / 动效术语字典

> `/reframe` 用它把口语翻译成可执行的专业术语。新增词条时补一列验收方式，避免只写「好看」。

现有参考：`design.md`（本站动效纪律）、`docs/research/motion-inventory-and-candidates.md`（动效清单与候选取舍）。

| 口语 / 感觉 | 专业术语 | 适用场景 | 验收 / 证据 |
| --- | --- | --- | --- |
| 图突然蹦出来 | blur-up 占位 / LQIP | `next/image` 加载态 | 首屏与滚动截图；无 layout shift |
| 从模糊到清晰显影 | reveal with clip-path + blur | 画廊封面进入视口 | 录屏或前后截图；`prefers-reduced-motion` 下静态显示 |
| 一卡一卡依次出现 | stagger | 网格/列表进入视口 | 同时进入视口的元素有节奏差异，不整页闪动 |
| 滑过去很顺 | easing + duration token | hover / 状态切换 | 使用 `design.md` 现有 token，不新增随意时长 |
| 内容本来就在那儿，滚到才动 | scroll-driven animation | 阅读面进入视口 | 支持 `animation-timeline`，降级为静态；无 JS 也可用 |
| 一直动/呼吸感 | looping ambient motion | 仅 Experience 面 | 与内容状态相关；提供 reduced-motion 降级；Read 面拒绝 |
| 从卡片长成详情页 | shared element transition | 列表 → 详情 | 视口过渡录屏；地址栏/返回操作正常 |
| 滚的时候有条进度线 | reading progress indicator | 文章阅读页 | 已有 `.article-progress`，必须先查重再提新方案 |
| 首屏想让人有惊喜 | hero entrance / page transition | 首页或体验型页面 | 首屏 LCP 不倒退；reduced-motion 下直接显示 |
| 看着不抖 | layout stability / CLS | 图片、字体、骨架屏 | 用截图或 Lighthouse 佐证；避免 animating layout properties |

## 新增词条

按「口语 → 术语 → 场景 → 验收」补一行；不确定是否已有实现时先读 `docs/research/motion-inventory-and-candidates.md` 与 `design.md`，不要重复加已有动效。
