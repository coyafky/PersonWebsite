# Mermaid 在窄屏的尺寸策略

> 2026-12-03 实测修复。适用范围：所有用 ` ```mermaid ` 围栏的文章（当前 50 篇）。

## 问题

站点原样式是 `.markdown-body .mermaid svg { max-width: 100% }`，任何图都被压到容器宽。

实测证据：

| 图 | 自然宽度 | 375px 屏下实际宽度 | 节点字号 |
|---|---|---|---|
| `2026-09-21-json-render-generative-ui-architecture` 的三路线对比图 | **2415px** | 315px | **2px（不可读）** |
| `2026-10-18-ai-answer-harvest` 的三文件结构图 | 777px | 343px | 约 7px（勉强） |

容器本来就有 `overflow-x: auto`，组件本来也写着 `aria-label="流程图，可横向滚动"` —— **设计意图是横滚，但 `max-width: 100%` 让它永远触发不了。**

## 根因（不是 `max-width` 一个原因）

mermaid 渲染后写的是：

```html
<svg width="100%" viewBox="0 0 2414.609375 302">
```

那个 `width="100%"` 的含义就是「缩放到容器宽」。所以：

- `width: auto` / `max-width: none` —— 斗不过属性里的 `100%`
- `width: attr(width)` —— Chrome 把 `attr()` 解析成无效值，回落到默认行为，无效
- 只有**把属性本身改掉**才有效

## 解法

分两层，各管一件事。

### 1. 组件层（`components/mermaid.tsx`）

渲染后按 **容器实测可用宽度** 与 **viewBox 固有宽度** 比较，打不同标记：

```
自然宽 ≤ 容器宽 × 1.1   → data-fit="1"      等比缩放到 100%
自然宽 >  容器宽 × 1.1   → data-natural="1"  钉成固有宽高，容器横滚
```

- 用 `useLayoutEffect` + `ResizeObserver` 测量，监听父元素与容器本身
- 可用宽度 = `min(容器 clientWidth, 父元素 clientWidth) − 左右 padding`
- **同一张图在桌面能完整显示，在手机自动横滚** —— 不是全局开关，是逐图按视口判定
- 判定用 CSS 像素，与设备像素比无关

### 2. 样式层（`app/styles/article-extras.css`）

```css
.markdown-body .mermaid svg {
  max-width: none;
  height: auto;
  display: block;
  flex: 0 0 auto;
}

.markdown-body .mermaid svg[data-fit="1"] {
  width: 100%;
  max-width: 100%;
  flex: 0 1 auto;
}
```

## 验证结果（`next start` 真实页面实测）

| 场景 | 结果 |
|---|---|
| 我的图 · 桌面 1440px | svg 724px，容器 760px，**无滚动**，字号 16px |
| 我的图 · 手机 375px | svg 777px，容器 343px，**横滚**，字号 16px |
| 最宽那张 · 桌面 | svg 2415px，容器 760px，**横滚**，字号 16px |
| 最宽那张 · 手机 | svg 2415px，容器 343px，**横滚**，字号 16px（原为 2px） |

## 踩过的三个坑（别重复）

1. **`width: attr(width)`** —— 看着像正解，Chrome 实际不支持这个用法，属性无效后回落默认。
2. **首帧 `clientWidth` 为 0** —— 组件首次渲染时容器还没布局，任何 `useEffect` + ref 读到 0 都会判成「装不下」。必须用 `useLayoutEffect`，且要有 `available > 0` 的保护。
3. **`setAttribute` 之后立刻测 `getBoundingClientRect`** —— 不会重排，读到的还是旧值。要么等一帧，要么交给 React 重新渲染。

## 为什么不用门槛值（如 `naturalWidth > 640`）

写死门槛与真实版心无关：桌面版心 760px，门槛 640 会让 700px 的图在桌面也横滚，体验倒退。
按**实测容器宽**判定才是对的。

## 无 JS 时的行为

组件在 `svg` 未就绪时渲染 `.mermaid-loading`，内含：

- 提示文案「图表加载后显示；未启用 JavaScript 时可阅读下方流程源码。」
- 完整 mermaid 源码

所以核心理解不依赖 JS。这条在构建产物里已实测存在。

## 附：`mdx:check` 的两类失败要分清

全量跑 50 篇含 mermaid 的文章时，`mdx:check` 报 14 篇失败，但**全部是 `.md` 文件的既有问题**，与本次改动无关：

```
失败 content/blog/2026-07-09-api-basics.md
正文从二级标题开始，一级标题由 frontmatter 提供。
```

验证方法：`git show HEAD:<file> | grep -c "^# "` —— 这些文件的 H1 在 HEAD 里就存在。

**所以「批量校验失败」不等于「我的改动坏了」。** 判据是：
1. `git status` 看真正改了哪些文件
2. 对失败项用 `git show HEAD:` 对比，确认问题是否既有
3. 只对自己的改动负责，顺手记下既有问题但不擅自批量改（那是另一个决策）
