# PLAN

> 单人开发的线性待办。完成一项就勾掉，并在 [LOG.md](LOG.md) 留一条记录。
> 大功能先写 `01_Specs/features/<slug>.md`，再拆成这里的条目。

## 进行中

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

## 已完成

- [x] 2026-12-19 接入 pstack 单人开发脚手架与项目级 Skills
- [x] 2026-12-19 生成 `verify-personalwebsite` 并完成 6 条关键用户路径验证
- [x] 2026-12-19 `/skills` 恢复一级栏目：集合页 + 详情页、主导航与页脚入口、验证地图 7 条路径
- [x] 2026-12-19 `/gallery`（视觉作品）提升为主导航一级栏目，首页/搜索/活动跳转直达作品详情

- [x] 2026-12-20 新增 seo-aeo-keyword-research Skill 拆解案例、可维护 draw.io 图示与验证路径
- [x] 2026-12-20 新增 ecommerce-product-page-production Skill 拆解案例、专属 draw.io 图示与验证路径
- [x] 2026-12-20 新增 hyperframes 多 Skill 集合拆解案例、专属三图与验证路径
- [x] 2026-12-20 新增 seo-audit 单个 Skill 拆解案例、专属三图与验证路径
- [x] 2026-12-20 新增 marketingskills 53 Skill 集合拆解案例、四组专属图示与验证路径
