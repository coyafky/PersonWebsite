# Payload Page 原生渲染适配层

- 日期：2026-12-26
- 状态：doing（最小适配层 + 渲染器 + fixture 已完成，尚未接入路由 / reader / 真实 Payload API）

## 目标

- 把 Payload `Pages` 的 REST / Local API 响应归一化成站点的视图模型（`ContentBlock` 判别式联合），再交给现有原生组件渲染。
- 不把 `payload` 依赖塞进 PersonWebsite：纯函数适配层 + 真实响应 fixture 驱动测试；等契约稳定后再决定是否接入路由与 reader。
- 复用现有内容组件：`.markdown-body` 富文本样式、`Callout`、`ImageCaptionGrid` / `ImageCaptionItem`、`ImageLightbox`、`ContentImage`（`next/image`）。
- 安全边界：Zod 校验 Payload 响应；富文本走 AST → React 元素，不使用 `dangerouslySetInnerHTML`；链接只放行站内路径 / `http(s)` / `mailto`，`newTab` 映射 `target="_blank" rel="noopener noreferrer"`。

## 非目标

- 不替换或改动现有 MDX / gray-matter 内容管线（`lib/content/reader.ts`）和任何现有路由。
- 不接真实 Payload API / 不改 `next.config.mjs` 的 `images.remotePatterns`（真正接路由时再配）。
- 不处理 draft / preview / live preview / 缓存失效（后续接入时用 Next draft mode 与现有规则）。
- 不迁移历史 MDX 内容；卡片由 Payload block 显式表达，不做启发式正文识别。

## 数据形状 / 用户路径

```text
Payload Page JSON（fixture：lib/payload/fixtures/payload-page-home.json）
  → normalizePayloadPage()（Zod 校验 → 视图模型）
  → NormalizedPayloadPage { id, title, slug, hero, blocks: ContentBlock[], meta }
  → <PayloadRenderer page={...} />（显式 switch + never 穷尽检查）
  → 原生组件（Callout / ImageCaptionGrid + ImageCaptionItem / ContentImage / ImageLightbox / markdown-body）
```

`ContentBlock`：

- `richText`：Payload `content` block 的每列 richText → 节点数组（`LexicalContent` 渲染 `p/h1-h6/ul/ol/blockquote/link/upload/text`）
- `image`：Payload `mediaBlock` → `NativeImage`（从 Payload Media 的 `sizes.large` 等变体取 URL/宽高，缺失时回退原图并校验宽高）+ 可选 caption（Lexical 取纯文本）
- `cardGrid`：Payload `archive` block 且有 `selectedDocs` 时 → 标题取 intro 第一个标题，items 来自 selectedDocs；collection-populated archive（无 selectedDocs）在纯适配层跳过并告警（需要数据 resolver 才能展开）
- `callout`：Payload `cta` block → `Callout`（richText + links）

图片：`ContentImage` 增加可选 `meta?: { width; height; blurDataURL }`；`ImageCaptionItem` 增加可选 `imageMeta`；新 `PayloadImage` 显式传宽高/模糊占位，避免查询本地 manifest 退化成 1600×900。

链接：`lib/payload/links.ts` 的 `safeHref()` 在 normalize 阶段与 Lexical 节点清洗阶段统一过滤；链接类 block 与 hero links 支持 `resolveDocHref` 把 reference 文档映射为站内地址（默认不生成）。

## 验收标准（可测量）

- `node --test --experimental-strip-types lib/payload` 全部通过（fixture 归一化 snapshot、结构断言、白名单、未知 block、archive→cardGrid、assetBaseUrl、畸形输入）。
- `npm run typecheck` 通过；改动文件的 ESLint 0 error；`npm run build` 通过。
- 现有 `npm run test` 除既有 YouTube album 失败外无新增失败；现有页面不变（未接入路由，无视觉变更）。

## 验证证据

- fixture：`lib/payload/fixtures/payload-page-home.json`（来自 AstryxPayloadLab `GET /api/pages?where[slug][equals]=home&depth=2&locale=en` 的真实响应）；snapshot `lib/payload/fixtures/payload-page-home.normalized.json`（更新：`UPDATE_PAYLOAD_SNAPSHOT=1 node --test --experimental-strip-types lib/payload`）。
- 命令结果（2026-12-26）：
  - `node --test --experimental-strip-types lib/payload`：8 tests / 8 pass。
  - `npm run typecheck`：exit 0。
  - `npx eslint components/payload lib/payload components/content-image.tsx components/image-caption-grid.tsx`：0 errors / 0 warnings。
  - `npx eslint . --ignore-pattern ".cindy-worktrees/**"`：0 errors / 6 既有 warnings（仓库根内 `.cindy-worktrees/upbeat-babbage` 残留副本会让无忽略的 lint 报大量错误，属既有环境噪音）。
  - `npm run build`：exit 0（prebuild images manifest/check 通过）。
  - `npm run test`：128/129，唯一失败为既有 YouTube album 断言（与本改动无关）。

## 风险与回滚

- 风险：Payload 真实字段/变体名变化（如 `sizes.card` 不存在）→ normalize 有回退与告警；`archive` 未选中文档时会被跳过（需要上层 resolver 才能渲染动态列表）；接路由时需给 Payload 域名加 `next.config.mjs` 的 `images.remotePatterns` 或用 `assetBaseUrl` 拼绝对地址；`ImageCaptionItem` 对 `http(s)` 媒体仍走 `<img>` 分支（如要 next/image 优化需后续调整）。
- 回滚：删除 `lib/payload/` 与 `components/payload/`，还原 `components/content-image.tsx` 与 `components/image-caption-grid.tsx` 的两处可选新增 prop 即可；目前没有任何路由引用这些模块。
