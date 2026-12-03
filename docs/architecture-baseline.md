# 架构改造基线报告（规格第 6 节 Agent Implementation Gate）

> 规格：`~/Downloads/COYA-Architecture-and-Gallery-Revision.md`
> 采集时间：2026-12-03 22:5x ｜ 全部为本地实测，非静态推测

## 1. HEAD 与脏路径

```
HEAD  43075fc3ea8e0de56f79a84b6d0e9e2348f64669
       feat(course): ai-coding-engineering 扩到十讲，补上自动化、自建部署与闭环
```

⚠️ **规格基线 `43075fc` 与本地 HEAD 完全一致** —— 但本地有大量未提交改动，不是干净树。

**我的改动（首页 v1，未提交）：**
`app/(site)/page.tsx` ｜ `components/site-nav.tsx` ｜ `components/section-footer.tsx` ｜ `app/layout.tsx` ｜ 新增 `app/home.css`、`components/home/*`、`lib/home-activity.ts`、`docs/homepage-*.md`

**既有的未提交改动（不是我的，本轮不动）：**
`AGENTS.md`（+2）｜ `content/blog/2026-10-18-ai-answer-harvest.mdx`（+23）｜ `app/globals.css`（+18，mermaid）｜ `components/mermaid.tsx` ｜ 未跟踪 `Q-anime/`、`logo.png`、`docs/agent/voice-to-blog-workflow.md`、`docs/research/visual-writing-tools.md`

→ **规格第 1 节警告的「不得直接覆盖正在进行的首页分支」已触发**：首页 v1 就是那个进行中的分支。本计划第 2 阶段做的是**把 v1 重构成 composition root**，不是推翻重写。

## 2. `homePageModel` 的真实引用

| 引用点 | 情况 |
|---|---|
| `components/home-proof-card.tsx:2` | 只 import **类型** `HomeProof` |
| `lib/home-page.test.ts` | 断言 `homePageModel.signature === "workflow-panel"`、`heroProof.href` 以 `/projects/` 开头等 |

**关键事实：`components/home-proof-card.tsx` 的全仓 import 数 = 0。** 它是个孤儿组件，只被自己 import。
同样孤儿：`components/business-workflow.tsx`（0 处 import）、`components/home-workflow-panel.tsx`（0 处 import）。

→ `lib/home-page.ts` + `home-page.test.ts` + 三个孤儿组件构成一套**已经不被渲染的死模型**，而测试仍在校验它 —— 规格说的「测试仍锁定 workflow-panel 为 Hero」成立，而且是**校验一个不存在的首页**。

## 3. Gallery 组件用法与基数

**组件（4 个 + 复用 1 个）：**

| 文件 | 行数 | 被谁用 |
|---|---|---|
| `gallery-card.tsx` | 64 | `gallery/page.tsx` |
| `gallery-carousel-card.tsx` | 54 | `gallery/page.tsx` |
| `gallery-carousel.tsx` | 107 | `gallery/page.tsx`、`gallery-carousel-card` |
| `gallery-details.tsx` | 111 | `gallery-card`、`gallery-carousel-card` |
| `copy-button.tsx` | 30 | **未被 gallery 任何组件使用** |

**当前 Gallery 页形态：网格卡片 + 点击展开**（`entry-card-gallery-grid`），与 V2 要求的「每案例一行、图左 45% 提示词右 55%、初始渲染即可见」**是两种交互**。

**内容基数（21 篇）：**

| 维度 | 数量 |
|---|---|
| 总数 | 21 |
| 含 `carouselImages`（多图） | **2** |
| 含 `fullPrompt` | **21（100%）** |
| 含 `negativePrompt` | **21（100%）** |
| 含 `referenceImages` | **14** |

→ 重要：**21 篇全都有 fullPrompt**，所以「只有短 prompt 的旧条目无法复制」这个 P1 在当前数据上不触发；但代码路径仍要修（未来会加只有 prompt 的条目）。

## 4. CSS 归属

| 文件 | 体积 |
|---|---|
| `app/globals.css` | **156.9 KB**（规格估 145KB，实际更大） |
| `app/portfolio.css` | 27.9 KB |
| `app/home.css`（我新增） | 22.8 KB |
| `app/mdx.css` | 8.1 KB |

**Gallery 网格规则重复确证**：`.entry-card-gallery-grid` 同时定义在 `globals.css:2290` 与 `portfolio.css:1375`。

## 5. 测试脚本实际发现范围

`package.json` → `node --test --experimental-strip-types $(find lib -name '*.test.ts')`

| 项 | 结果 |
|---|---|
| 实际发现 | **13** 个文件，全在 `lib/` 下 |
| 实测通过 | **100 测试 / 100 pass** |
| **漏掉** | `app/(site)/projects/[slug]/page.test.ts` —— **1 个**，从未被执行 |

→ 规格的 P1 成立：这是「测试从未运行过」的典型案例，不是配置洁癖。

## 6. AGENTS.md 失实条目（逐条实测）

| 条目 | 实测 |
|---|---|
| `:7` Project Overview 是 TODO | ✅ 成立 |
| `:20` Architecture 是 TODO | ✅ 成立 |
| `:41` "Use Supabase RLS" | ❌ **package.json 无 supabase 依赖** |
| `:56` "Health endpoint: /api/health" | ❌ **`app/` 下无 health 路由** |
| `:57` "Error tracking: Sentry" | ❌ **package.json 无 sentry 依赖** |
| `:58` "Uptime: Uptime Kuma polling /api/health" | ❌ 依赖不存在的端点 |

## 7. design.md 与新首页的冲突（逐条）

| design.md | 新首页实际 |
|---|---|
| `:35` 「面向**招聘**企业 AI 应用…岗位的人」 | 改为「个人知识花园 + 实践档案」，求职不是首屏唯一目的 |
| `:37` 「保留本站的**蓝色交互色**」 | 首页已用**森林绿 `#285b46`** + 温纸底 `#f7f6f1` |
| `:39` 「**求职入口提升到第一层**」 | 已降级为 About 区的普通链接 |
| `:43` 「签名元素是首页**业务工作流卡**」 | 工作流卡已移出首屏，`business-workflow.tsx` 现在 **0 处 import** |
| `:49` 布局「个人定位 + 主要行动 ｜ **可切换的业务流程**」 | 改为「个人定位 ｜ Current Status 排版卡」 |

→ 规格说的「避免 Agent 按两份不同规范工作」完全成立：**照 design.md 干活会把刚做的首页全部推翻**。

## 8. 结论：最小必要改动面

不需要重写。真正要动的只有 6 处：

1. **首页拆模块**（`components/home/sections/*` + `SectionShell` + `HomeRenderer` + `config/home-sections.ts`）
2. **`homePageModel` 退役**（连 `home-page.test.ts` 和 3 个孤儿组件）→ 换成校验真实契约的测试
3. **`design.md` 同步**新决定（保住首页 v1 的视觉，写清 `--home-*` 作用域）
4. **`AGENTS.md` 去虚**（删 Supabase/Sentry/health，填真实栈与命令）
5. **Gallery V2**（新增 `lib/gallery-view-model.ts` + `components/gallery/*`；旧 4 组件在 V2 上线后退役）
6. **测试入口收口**（把 `app/**/*.test.ts` 纳入，或明确其运行方式）

CSS Modules 拆分（P1 最后一条）建议**只对新增的 Gallery 组件做**，不动 156KB 的 globals —— 一次性拆全站风险远大于收益，写进技术债。
