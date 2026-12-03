---
name: Coya — AI for Business
description: 面向企业 AI 应用与营销岗位的个人作品集，兼顾长期写作与知识记录。
reference: https://design.ricoui.com/brands/airtable
colors:
  background: "#fafbf9"
  surface: "#ffffff"
  surface-soft: "#f0f2f0"
  surface-hover: "#e6eae6"
  text: "#18231f"
  text-secondary: "#52605a"
  muted: "#66736c"
  accent: "#3157ff"
  accent-hover: "#2342c7"
  accent-soft: "#edf1ff"
typography:
  display: '"Avenir Next", "Helvetica Neue", "PingFang SC", sans-serif'
  body: '"Avenir Next", Avenir, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif'
  label: '"Arial Narrow", "Avenir Next Condensed", sans-serif'
  utility: '"SF Mono", Menlo, Consolas, monospace'
rounded:
  control: 10px
  card: 18px
  pill: 9999px
layout:
  container: 1200px
  reading: 760px
  headerHeight: 76px
---

# Coya — AI for Business

## 定位与参考选择

定位是**个人知识花园 + 实践档案**：学习中枢、作品集、公开成长记录三者并存。访问者应在 5 秒内理解「我是谁 / 在学什么 / 做过什么 / 最近发生了什么」。首页不是简历，也不是把所有内容铺满的仪表盘。

优先级：真实身份与近期活动 > 知识发现 > 职业成果 > 视觉实验。职业可信度来自实际证据，不来自泛化的能力宣言。

主参考：[RICOUI / Airtable](https://design.ricoui.com/brands/airtable)（2026-10-14 查看）。借鉴它以业务工作流组织内容、留白、适中字重、深色主按钮和清晰的案例卡片。

比较过 [Notion](https://design.ricoui.com/brands/notion)：其知识组织思路适合笔记页面，但多色插画与企业产品营销首屏不作为本站主视觉。

→ 改版决定（2026-12-03，取代此前「求职入口提升到第一层」的判断）：求职不再是首页叙事主线，已降为 About 区的普通入口。原「签名元素＝首页业务工作流卡」的方案已废弃，`components/business-workflow.tsx` 不再被任何页面引用。

## 视觉设定

### 两套色彩的作用域（重要，勿混用）

| 作用域 | 底色 | 交互色 | 实现 |
|---|---|---|---|
| **全站默认** | 明亮偏中性 | **蓝色** | `app/globals.css` 的 `:root` token |
| **首页 `/`** | 温暖纸张 `#f7f6f1` | **森林绿 `#285b46`** | `app/home.css` 的 `--home-*`，挂在 `.home` 作用域 |

规则：
- `:root` **不允许**再出现第二套竞争色板。改全站色只改 `:root`；改首页只改 `--home-*`。
- 首页纸底通过 `body:has(.home)` 延伸，**不影响其他 36 个路由**。
- 新增页面默认继承全站蓝色体系，除非像首页一样明确划出局部作用域。

页面不铺网格、粒子或大面积渐变。不使用玻璃拟态、发光科技背景、满屏 Bento 卡片。

### 首页区块顺序（与 `config/home-sections.ts` 一致）

```text
Header（5 主位 + 折叠菜单：写作 / 笔记 / 项目 / 实验室 / 关于）
Personal Hero                   身份 + 数据驱动的 Current Status
Latest Activity                 跨类型真实最近动态（学习/文章/项目/实验/作品）
Learning & Knowledge            学习主题索引（只报「已收录 N 篇」，不造假进度）
Selected Projects               一主两辅，真实阶段 + 个人职责 + 边界
Writing                         精选阅读（与活动区角色不同，不按日期重排）
AI Lab                          Skill 实践 + 视觉实验
About & Contact                 紧凑收束，不做企业销售 CTA
Footer                          Knowledge / Work / Connect 三组
```

首屏下缘需露出 Latest Activity 的标题；不做满屏巨型 Hero。

### 事实纪律（沿用并加强）

不编造效率提升、客户评价、任职信息或上线成果。已跑通但尚未验证业务价值的管线，限制要一并展示。**学习类内容只能报「已收录篇数」，任何进度条必须来自真实的状态字段。**

## 全站规则

- 色值只在 `app/globals.css` 唯一的 `:root` 定义。`app/portfolio.css` 是当前页面展示层，消费这些 token，不另建主题根节点。
- 字体采用系统字体栈，不依赖联网获取字体。正文 16px、行高 1.7；长文行高 1.85。中文大标题行高至少 1.2，不用过密负字距。
- 标题 500–600 字重；大标题 40–64px；段落标题 24–32px；元信息至少 12px。窄体标签只承担栏目说明，等宽字体用于日期与状态。
- 4px 基础间距；使用 `--space-1` 至 `--space-10`。内容容器 1200px，长文约 760px；区块留白 64–96px。
- 控件圆角 10px、卡片 18px、胶囊 9999px。轻阴影表达卡片边界，避免层层套卡、大面积玻璃效果和悬浮胶囊导航。
- 导航始终可见，项目和关于优先。窄屏导航可横向滚动，不能被直接隐藏。触控入口至少 44px，键盘焦点清晰，提供跳转正文入口。
- 首页和关于页是作品集；项目是业务案例；博客和笔记是阅读；画廊由作品主导；工具页优先保证可操作性。
- 项目卡展示业务主题、摘要、阶段及技术标签；详情保留职责、结果、边界和实现记录。案例不全部跨整行堆叠。
- 中文导航和正文保持一致，英文只用于辅助栏目标签。联系邮箱来自现有公开资料。
- 动效仅用于操作反馈；尊重 `prefers-reduced-motion`。关键信息无需等待入场动画，打印关于页时保留经历与联系方式。

## 验收

运行 typecheck、lint、test、content:audit、build（含 images:check 和 gallery:check）。浏览器检查首页、项目列表和详情、关于、博客、笔记、画廊和工具页；覆盖桌面与 390px / 320px 窄屏，验证导航、搜索、流程切换、联系和打印入口。已有内容告警需单独记录。
