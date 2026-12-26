# Coya Feng · 冯科雅

个人知识花园采用 [Shirone](https://github.com/LyraVoid/Shirone/tree/2f70fe06ea7bdefd5158a845c38d3c0006d4be2a) 2.0.6 的源码模式，基于 Astro 7、Svelte 5、Tailwind 4 和 Stylus。主题许可见 LICENSE，站点文章与作品的权利归原作者。

## 开发与验收

使用 Node.js 26.13.0 以上和 pnpm 11.28.2。

```sh
pnpm install --frozen-lockfile
pnpm dev
# 完整搜索依赖构建后的 Pagefind 索引
pnpm check
pnpm content:audit
pnpm images:check
pnpm gallery:check
pnpm build
pnpm test
pnpm preview --port 3100
```

开发端口为 3100。部署静态目录 dist。构建环境变量 PUBLIC_SITE_URL 控制规范域名，缺省沿用 https://person-website-ivory.vercel.app/ 。浏览器验收见 docs/agent/verification-workflow.md。

## 编辑内容

继续在 content 下写 Markdown 或 MDX。dev、check、build 启动时运行 scripts/prepare.mjs，编辑原稿后重新运行该脚本或重启开发服务。只收录 status 为 published 的条目。docs/research 和 docs/architecture 沿用旧站的公开文档范围。content/inbox 永远不进入生成目录。

- 博客生成到 src/content/posts，原文件名对应 /blog/，日期、摘要、封面和系列分别映射至 published、description、image、category。
- 其他内容生成到 src/content/library，目录由 src/catalog.json 驱动。三处均为自动生成，直接编辑会被覆盖。课程、专题和书籍使用目录内的 _index 作为入口。时间线按日期汇总。
- 旧 React 专用 MDX 组件转为 Markdown、折叠块和图文示例。新增组件需在转换器中明确支持。原稿不执行 JSX。
- src/config 管理主题，src/coya/routes.ts 组织栏目，src/pages/[...section].astro 使用主题布局。画廊沿用 public/gallery。工具使用本地存储与浏览器文件选择器。
- /notes/ 跳转到专栏，/learning/ 为学习笔记。/labs/mdx/reading/ 和 /labs/mdx/code/ 合并到排版实验。草稿预览路径不公开。
