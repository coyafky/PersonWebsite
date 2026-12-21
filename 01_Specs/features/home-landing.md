# 首页 landing page

## 用户旅程

首次访问首页时，用户按以下顺序得到信息：

1. 了解 Coya 的定位和关注领域。
2. 在 Skills、外贸专栏、视觉作品、写作四个入口中选择方向。
3. 看到每个入口对应的一条真实代表内容，并继续查看精选写作或实验室。
4. 通过项目案例、外贸专栏或邮件联系完成下一步行动。

## 数据形状

首页继续使用 `getHomeData()` 作为唯一数据入口。新增的 `HomePathway` 只保存入口的稳定标识和一个可选的真实代表内容引用：

```ts
type HomePathway = {
  key: "skills" | "international-trade" | "gallery" | "writing";
  sample: { title: string; href: string } | null;
};
```

入口名称、说明和路由仍由首页展示组件维护。代表内容从已发布的 Skills、外贸领域博客、Gallery 和精选博客中选择，不复制内容文件或新建内容模型。

## 模块边界

- `lib/home-view-model.ts` 从现有 reader 结果生成 `pathways`，不读取文件系统。
- `components/home/sections/HomePathways.tsx` 只负责四个入口的分流和代表内容展示。
- `components/home/sections/PersonalHero.tsx` 保留数据状态卡，只调整首屏主张和 CTA。
- `components/home/sections/FeaturedWriting.tsx`、`LabPreview.tsx` 继续负责代表内容。
- `components/home/sections/AboutContact.tsx` 改为收束 CTA，不扩展新的联系方式模型。
- `config/home-sections.ts` 只负责首页区块顺序和开关。
- `verify-personalwebsite` 增加首页用户旅程断言，覆盖入口锚点、四个入口路由和最终项目 CTA。

## 验收

- 首屏包含定位、主 CTA 和状态卡。
- 首页出现四个入口，链接保持 `/skills`、`/international-trade`、`/gallery`、`/blog` 可达。
- 四个入口各自显示一条来自已发布内容的代表标题，空数据时显示整理中的状态。
- 首页保留 `/columns`、`/projects`、`/tools` 等一级导航。
- 390px 宽度无横向溢出，移动菜单继续可用。
- `typecheck`、`lint`、`test`、`content:audit`、`build` 和首页浏览器旅程通过。
