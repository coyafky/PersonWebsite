# YouTube 学习笔记模块

入口是 `/youtube`，首个创作者专辑是 `/youtube/garry-chen`。专栏页和移动导航均有入口。

79 篇来源笔记保存在 `content/youtube/garry-chen/`。文件名由视频记录日期和 YouTube ID 组成。`_manifest.json` 对照原文件名与站内 slug。每篇的 frontmatter 保留来源频道、原视频 URL、时长、主题与状态。原始私人逐字稿路径不进入公开页面。

内容通过 `lib/content/reader.ts` 读取并由 `youtubeNoteSchema` 校验。公开入口只返回 published 状态。页面组件不访问文件系统。与博客、课程笔记的生命周期独立，后续可为其他创作者增加同类目录和入口。

当前展示完整视频整理笔记，包含原作者观点和笔记评论。未导入逐字稿，未逐条独立核查历史产品信息与财报数字。所有阅读页均显示这一来源边界并保留原视频链接。

主题目录提供关键词搜索、主题筛选、日期排序、结果计数和空结果恢复。阅读页提供文章目录、相邻笔记和返回专辑。

导入脚本为 `scripts/import-garry-chen.mjs`。它仅在显式传入本地源目录时运行，读取 Markdown 数据，规范化 Obsidian 私有引用并转义 MDX 可执行标记。已有文件会拒绝覆盖。手工修改后的笔记继续以仓库文件为准。

验证覆盖 79 篇来源映射、唯一 URL、视频 ID、主题、published 过滤结果及全部正文的静态 MDX 编译。新增内容后运行 `npm run typecheck`、`npm run lint`、`npm run test`、`npm run content:audit` 和 `npm run build`。
