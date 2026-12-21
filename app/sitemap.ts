import type { MetadataRoute } from "next";
import {
  getBlogPosts,
  getGalleryPosts,
  getNoteCollections,
  getNoteCollectionNotes,
  getProjectPosts,
  getSkillPosts,
  getGarryChenNotes,
  getShopifyCourseNotes,
} from "@/lib/content";
import { buildUrl } from "@/lib/metadata";
import { getRoles } from "@/lib/content/role-reader";
import { getDomainSummaries } from "@/lib/content/domains";
import { TOOLS } from "@/lib/tools/registry";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // /career 已合并到 /about（app/(site)/career/page.tsx 仅 307 跳转）。
  // 不暴露 /career 条目，避免搜索引擎索引跳转链。
  // /diary 与 /weekly 已下架（内容已归档，路由只剩 308 跳转桩），同样不产出条目。
  const [blog, projects, skills, gallery, roles] = await Promise.all([
    getBlogPosts(),
    getProjectPosts(),
    getSkillPosts(),
    getGalleryPosts(),
    getRoles(),
  ]);

  // 领域聚合页：只收有真实内容的领域，空领域不进 sitemap（规格 4.1 禁止薄页）
  const domains = (await getDomainSummaries()).filter((domain) => domain.count > 0);

  /**
   * 静态页的 lastModified 以前清一色用 `new Date()` —— 每次构建都宣称
   * 「全站刚刚更新」，对搜索引擎是噪音。改为：站点级页面取真实内容的最新日期，
   * 只有确实没有内容可依据的页面（/about、/tools 列表）才退回构建时间。
   */
  const latestContentDate = [...blog, ...projects, ...skills, ...gallery]
    .map((item) => item.date)
    .sort()
    .at(-1);

  /** 有真实内容日期就用它，没有才退回构建时间。 */
  const contentDate = (): Date =>
    latestContentDate ? new Date(latestContentDate) : new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: buildUrl("/"), lastModified: contentDate(), changeFrequency: "weekly", priority: 1 },
    { url: buildUrl("/about"), lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: buildUrl("/blog"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.8 },
    { url: buildUrl("/timeline"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.7 },
    { url: buildUrl("/projects"), lastModified: contentDate(), changeFrequency: "monthly", priority: 0.8 },
    { url: buildUrl("/gallery"), lastModified: contentDate(), changeFrequency: "monthly", priority: 0.8 },
    { url: buildUrl("/skills"), lastModified: contentDate(), changeFrequency: "monthly", priority: 0.8 },
    { url: buildUrl("/notes"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.7 },
    { url: buildUrl("/tools"), lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: buildUrl("/research"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.7 },
  ];

  const toolUrls: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: buildUrl(`/tools/${tool.id}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogUrls: MetadataRoute.Sitemap = blog.map((post) => ({
    url: buildUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectUrls: MetadataRoute.Sitemap = projects.map((post) => ({
    url: buildUrl(`/projects/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const skillUrls: MetadataRoute.Sitemap = skills.map((post) => ({
    url: buildUrl(`/skills/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Notes：集合简介页 + 笔记详情页。
  // 旧的 /learning、/book-list、/course-list 三个入口已合并到 /notes，
  // 它们只剩 308 重定向桩，所以这里**不产出**任何旧路径条目（避免索引跳转链）。
  const noteCollections = await getNoteCollections();
  const noteIndexUrls: MetadataRoute.Sitemap = [];
  const noteDetailUrls: MetadataRoute.Sitemap = [];

  for (const collection of noteCollections) {
    noteIndexUrls.push({
      url: buildUrl(`/notes/${collection.collection}`),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    });

    const notes = await getNoteCollectionNotes(collection.kind, collection.collection);
    for (const note of notes) {
      noteDetailUrls.push({
        url: buildUrl(`/notes/${collection.collection}/${note.slug}`),
        lastModified: new Date(note.date),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  }

  const galleryUrls: MetadataRoute.Sitemap = gallery.map((item) => ({
    url: buildUrl(`/gallery/${item.slug}`),
    lastModified: new Date(item.updated ?? item.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // 人物页：只收已公开（getRoles 已过滤 draft 与无来源的）
  const roleUrls: MetadataRoute.Sitemap = roles.map((role) => ({
    url: buildUrl(`/research/roles/${role.slug}`),
    lastModified: role.since ? new Date(role.since) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const domainUrls: MetadataRoute.Sitemap = domains.map((domain) => ({
    url: buildUrl(`/topics/${domain.slug}`),
    lastModified: domain.latestDate ? new Date(domain.latestDate) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    { url: buildUrl("/youtube"), lastModified: new Date("2026-12-18"), changeFrequency: "weekly", priority: 0.7 },
    { url: buildUrl("/daily-log"), lastModified: contentDate(), changeFrequency: "daily", priority: 0.7 },
    { url: buildUrl("/international-trade"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.8 },
    { url: buildUrl("/facebook-marketing"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.7 },
    { url: buildUrl("/youtube/garry-chen"), lastModified: new Date("2026-12-18"), changeFrequency: "weekly", priority: 0.7 },
    { url: buildUrl("/youtube/shopify-course"), lastModified: new Date("2026-12-18"), changeFrequency: "monthly", priority: 0.7 },
    ...(await getShopifyCourseNotes()).map((note) => ({ url: buildUrl(`/youtube/shopify-course/${note.slug}`), lastModified: new Date(note.date), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...(await getGarryChenNotes()).map((note) => ({ url: buildUrl(`/youtube/garry-chen/${note.slug}`), lastModified: new Date("2026-12-18"), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...staticPages,
    ...blogUrls,
    ...projectUrls,
    ...skillUrls,
    ...noteIndexUrls,
    ...noteDetailUrls,
    ...toolUrls,
    ...galleryUrls,
    ...roleUrls,
    ...domainUrls,
  ];
}
