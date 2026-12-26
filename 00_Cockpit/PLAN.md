# PLAN

> 单人开发的线性待办。完成一项就勾掉，并在 [LOG.md](LOG.md) 留一条记录。
> 大功能先写 `01_Specs/features/<slug>.md`，再拆成这里的条目。

## 进行中

- [x] 迁移 Shirone 首页、内容与独立栏目，更新 pnpm 和浏览器验证流程
- [ ] 审阅预览、域名和部署环境后再决定是否发布

- [x] 首页 landing page：围绕用户旅程重排入口、代表内容和 CTA，并补首页验证证据
- [x] 收口当前工作区尚未提交的视觉与内容改动（提交前分别跑 `typecheck` / `lint` / `test` / `content:audit` / `build`）
- [x] 扩展全站搜索到博客、笔记正文和公开项目文档，并更新浏览器验证地图
- [x] 2026-12-21 Phase 0 清理死代码与旧路由跳转桩，归档内容暂留
- [x] 2026-12-21 Phase 1 博客模块边界 `modules/blog`（保留当前编辑风格）并把归档笔记从 sitemap/搜索移除
- [x] 2026-12-21 拆分混杂大文件：CSS 模块化、reader 分层、工具/标签/外贸/人物/项目/MDX 拆分
- [x] 2026-12-22 UI 红线 1–3：首页间距、页脚边距、工具页网格与留白
- [x] 2026-12-22 新增 `blog-mdx-enricher` Skill 并完成数据库指南 `apply` 示范
- [x] 2026-12-22 性能优化：精简站点级动画与图片加载路径，关键页面 Lighthouse 移动端性能达到 100
- [x] 2026-12-26 全站 Astryx × theme-matcha 主题与组件迁移（含亮/暗模式切换与浏览器验证）
- [x] 2026-12-26 按最新 UI 设计规范审计并修复装饰/徽章/字体/布局稳定性问题


## 待排期（来自现有 CLAUDE.md 状态）

- [ ] 博客页后续重构（保持编辑风格，基于 `modules/blog` 模块边界继续收敛页面与内容展示）
- [ ] 组件间距 rhythm pass：清理 12 / 18 / 22 / 28 等 off-scale 间距值
- [ ] projects 页面展示优化
- [ ] 内容持续填充（生成内容保持 `status: draft`，由 Coya 手动改 `published`）
- [ ] Astro 学习笔记后续篇目：按官方文档继续整理 MDX、Sessions、标记内容、端点与中间件组合（第 23 篇草稿待审）

## 已完成

- [x] 2026-12-26 Payload Page 渲染适配层最小版：真实响应 fixture、Zod 视图模型、normalize、PayloadRenderer/LexicalContent/PayloadImage、8 项测试与 snapshot；未接入路由（`01_Specs/features/payload-page-rendering.md`）
- [x] 2026-12-24 开启「Astro 学习笔记」专题：新增《什么是 Astro》草稿笔记，核对官方中文文档并完成 MDX 与构建验证
- [x] 2026-12-24 新增《Astro 群岛架构》草稿笔记（系列第 2 篇），核对官方群岛架构、前端框架、服务器群岛与模板指令参考
- [x] 2026-12-24 新增《和 AI 一起共建 Astro 站点》草稿笔记（系列第 3 篇），整理官方文档 MCP 配置与 AI 协作边界，文末附可复制提示词
- [x] 2026-12-24 新增《Astro 页面》草稿笔记（系列第 4 篇），核对官方页面、路由、布局、端点与 Markdown 页面文档
- [x] 2026-12-24 新增《Astro 路由》草稿笔记（系列第 5 篇），核对官方路由文档中的动态路由、匹配优先级、重定向与重写
- [x] 2026-12-24 新增《Astro 端点》草稿笔记（系列第 6 篇），核对官方 API 端点文档中的静态端点、服务器端点、HTTP 方法与重定向
- [x] 2026-12-24 新增《Astro 中间件》草稿笔记（系列第 7 篇），核对官方中间件文档中的 context/locals、链式调用、重写与错误页面
- [x] 2026-12-24 新增《Astro 国际化》草稿笔记（系列第 8 篇），核对官方 i18n 路由文档中的配置、本地化文件夹、回退、自定义路径与浏览器语言检测
- [x] 2026-12-24 新增《Astro 预获取》草稿笔记（系列第 9 篇），核对官方 Prefetch 文档中的策略、配置、编程式 API 与适用范围
- [x] 2026-12-24 新增《Astro 视图过渡动画》草稿笔记（系列第 10 篇），核对官方 View Transitions 文档中的 ClientRouter、指令、回退与生命周期事件
- [x] 2026-12-24 新增《Astro 组件》草稿笔记（系列第 11 篇，补交接遗漏），核对官方 Astro 组件文档中的脚本、模板、props、插槽与 HTML 组件
- [x] 2026-12-24 新增《Astro 布局》草稿笔记（系列第 12 篇），核对官方 Layouts 文档中的页面外壳、Markdown 布局 props、MDX 手动导入与嵌套布局
- [x] 2026-12-24 新增《Astro 样式和 CSS》草稿笔记（系列第 13 篇），核对官方样式指南中的作用域样式、全局样式、级联顺序、Tailwind、预处理器与打包控制
- [x] 2026-12-24 新增《Astro 客户端脚本》草稿笔记（系列第 14 篇），核对官方「处理脚本和事件」文档中的脚本处理规则、is:inline、事件处理、自定义元素与 data-* 传值
- [x] 2026-12-24 新增《部署到 Cloudflare》草稿笔记（系列第 23 篇），核对官方 Cloudflare 部署文档中的 Workers、Wrangler、CI/CD 配置与故障排除
- [x] 2026-12-24 新增《Astro Sessions》草稿笔记（系列第 22 篇），核对官方 Sessions 文档中的存储驱动配置、Astro.session/context.session 用法、会话数据类型与边界
- [x] 2026-12-24 新增《Astro Actions》草稿笔记（系列第 21 篇），核对官方 Actions 文档中的 defineAction、返回与错误处理、表单数据、HTML 表单 action、安全性授权与会话持久化
- [x] 2026-12-24 新增《Astro 服务器群岛》草稿笔记（系列第 20 篇），核对官方 server islands 文档中的 server:defer、可序列化 props、fallback、工作原理、缓存限制、Referer 与 ASTRO_KEY
- [x] 2026-12-24 新增《Astro 按需渲染》草稿笔记（系列第 19 篇），核对官方按需渲染文档中的适配器、prerender、server 模式、流式传输、Cookies/Request/Response 与服务器端点
- [x] 2026-12-24 新增《Astro 数据获取》草稿笔记（系列第 18 篇），核对官方数据获取文档中的 fetch 与顶层 await、构建时/运行时执行、框架组件、GraphQL 与无头 CMS
- [x] 2026-12-24 新增《Astro 图像》草稿笔记（系列第 17 篇），核对官方图像文档中的 src/ 与 public/、Image/Picture、响应式图像、SVG 组件、远程图像授权、集合图片与缓存配置
- [x] 2026-12-24 新增《Astro 中的 Markdown》草稿笔记（系列第 16 篇），核对官方 Markdown 文档中的文件导入与集合查询、<Content />、标题 ID、remark/rehype 插件、独立页面与远程 Markdown 限制
- [x] 2026-12-24 新增《Astro 内容集合》草稿笔记（系列第 15 篇），核对官方内容集合文档中的构建时/实时集合、loader、Zod schema、查询渲染与编辑器 JSON Schema
- [x] 2026-12-24 新增《Astro 预获取》草稿笔记（系列第 9 篇），核对官方 Prefetch 文档中的策略、编程式 API、ClientRouter 与缓存头要求
- [x] 2026-12-24 新增《Astro 视图过渡动画》草稿笔记（系列第 10 篇），核对官方 View Transitions 文档中的 ClientRouter、过渡指令、动画、回退、脚本行为与生命周期事件
- [x] 2026-12-19 接入 pstack 单人开发脚手架与项目级 Skills
- [x] 2026-12-19 生成 `verify-personalwebsite` 并完成 6 条关键用户路径验证
- [x] 2026-12-19 `/skills` 恢复一级栏目：集合页 + 详情页、主导航与页脚入口、验证地图 7 条路径
- [x] 2026-12-19 `/gallery`（视觉作品）提升为主导航一级栏目，首页/搜索/活动跳转直达作品详情

- [x] 2026-12-20 新增 seo-aeo-keyword-research Skill 拆解案例、可维护 draw.io 图示与验证路径
- [x] 2026-12-20 新增 ecommerce-product-page-production Skill 拆解案例、专属 draw.io 图示与验证路径
- [x] 2026-12-20 新增 hyperframes 多 Skill 集合拆解案例、专属三图与验证路径
- [x] 2026-12-20 新增 seo-audit 单个 Skill 拆解案例、专属三图与验证路径
- [x] 2026-12-20 新增 marketingskills 53 Skill 集合拆解案例、四组专属图示与验证路径
