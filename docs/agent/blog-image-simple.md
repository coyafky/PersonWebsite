# 博客配图：简单方案（L0 / L1 / L2 三层）

2026-12-04 ｜ 起因：现有链路 136 行文档 + 600+ 行脚本，但 **71 篇里只有 4 篇用图**

---

## 一、先看清现状（实测数据）

| 事实 | 数据 |
|---|---|
| 含图文章 | **4 / 71** |
| 图片引用总数 | **20 处** |
| 磁盘图片总数 | **99 张** |
| 未被引用的图片 | **79 张**（`images:check` 报了 12 个 warning，其余在旧路径）|
| 现有脚本 | `content-images.mjs` 477 行 ｜ `image-manifest.mjs` 160 行 ｜ 文档 136 行 |

**结论：一个 71 篇里只用 4 次的链路，配了 600+ 行代码。**
不是它做得不好，是**当前使用量撑不起这个复杂度**。

---

## 二、三层方案，按需要才装

### L0 · 纯约定（零工具，现在就能用）

**目录**：`public/images/blog/<文章slug>/`

**命名**：`<两位序号>-<英文短名>.<扩展名>`

```
public/images/blog/2026-12-05-shopify-images/
  01-cover.webp
  02-before-after.webp
  03-devtools.webp
```

**文章里直接写**：

```md
![转换前后的体积对比：2 MB 降到 240 KB](/images/blog/2026-12-05-shopify-images/02-before-after.webp)
```

**三条规则：**

1. **目录名 = 文章 slug**（同名，好找，删文章时目录一眼能对上）
2. **文件名 = 序号 + 英文短名**（序号保证阅读顺序，英文名可 grep）
3. **`alt` 写「图在说什么」**，不写「图片」「截图」「示意图」

> `alt` 的真实作用：无障碍阅读 + 图片加载失败时的替代文本 + 搜索引擎理解。
> 写「系统架构图」是废话；写「三个服务如何串起来：采集 → 清洗 → 入库」才有用。

**L0 不需要任何脚本。** 手动放文件、手写路径，就完了。

---

### L1 · 一条命令（省掉手抄路径）— **推荐落点**

现有 `images:add` 已经做对了这件事，**实测可用**：

```bash
npm run images:add -- \
  --post 2026-12-05-shopify-images \
  --file ~/Desktop/before-after.png \
  --name 02-before-after \
  --alt "转换前后的体积对比：2 MB 降到 240 KB"
```

**实测输出**（2026-12-04 真跑）：

```
Added public/images/blog/2026-10-18-ai-answer-harvest/l1-test.png

![L1 链路测试图](/images/blog/2026-10-18-ai-answer-harvest/l1-test.png)
```

**它做三件事**：
1. 复制到 `public/images/blog/<slug>/`
2. **拒绝覆盖同名文件**（防手滑）
3. 打印可直接粘贴的 Markdown

**它不做**：自动编号。`--name` 要自己写 `02-before-after`。

> 📌 自动编号是 L1 唯一值得补的东西，但**现在不补** —— 等实际用起来觉得烦再说。
> 不要为了想象中的需求先写代码。

---

### L2 · 防布局跳动（现有 manifest）— **当前不建议**

`images:manifest` 做的事：读每张图的真实宽高 → 写进 `lib/image-manifest.ts` →
渲染时带上 `width`/`height` → 图片加载前就预留高度 → **CLS 归零**。

**为什么现在不建议保留：**

| 问题 | 实测 |
|---|---|
| 依赖 macOS `sips` | 服务器没有 → 只能本地跑 |
| 依赖 `cwebp` | 同上 |
| 挂载在 `prebuild` | 每次构建都要跑，但只有 4 篇用图 |
| 静默降级 | 两个工具缺失时 catch 后返回 null，**会写出丢掉尺寸的降级清单**，构建照样"成功" |

**但它解决的是真问题**：`MdxImage` 用 `<Image width={0} height={0}>` 响应式写法，
浏览器无法推断宽高比 → 图片加载前高度 0，加载后突然撑开（实测 2026-09-20：0px → 450px = 视口 58%）。

⚠️ **所以移除前必须先实测 CLS 有没有变差，不能凭判断删。** 这一步没做。

---

## 三、和现有文档的关系

| 文档 | 定位 |
|---|---|
| `blog-image-workflow.md`（136 行） | **完整规范**：检查项、体积上限、旧路径兼容 |
| **本文（blog-image-simple.md）** | **日常速查**：只讲「今天要放一张图该怎么做」 |

两份不冲突：日常看这份，要改链路或排查时看那份。

---

## 四、当前建议

1. **新文章用 L0 或 L1** —— 手写路径或跑一条命令，不要碰 manifest
2. **暂不动现有链路** —— 等重写完一批文章、看清实际用量再决定
3. **孤儿图片先不删** —— 79 张未引用图里可能有重写时要复用的素材，等重写完再清

---

## 五、实测记录（可复现）

```bash
# 2026-12-04 实测：images:add 能正常工作
npm run images:add -- \
  --post 2026-10-18-ai-answer-harvest \
  --file "$PWD/public/images/course/gpt-image-2/lesson12/01.png" \
  --name l1-test --alt "L1 链路测试图"

# 输出：Added public/images/blog/2026-10-18-ai-answer-harvest/l1-test.png
#       ![L1 链路测试图](/images/blog/2026-10-18-ai-answer-harvest/l1-test.png)
# 测试文件已删除
```
