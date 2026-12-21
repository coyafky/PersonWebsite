import type { MetadataRoute } from "next";
import { getGalleryPosts, getSkillPosts } from "@/lib/content";
import { getBlogPosts } from "@/modules/blog";
import { getProjectPosts } from "@/modules/projects/service";
import { getGarryChenNotes, getShopifyCourseNotes } from "@/modules/youtube/service";
import { buildUrl } from "@/lib/metadata";
import { getRoles } from "@/lib/content/role-reader";
import { getDomainSummaries } from "@/lib/content/domains";
import { TOOLS } from "@/lib/tools/registry";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // /career、/about、/diary、/weekly 已下架（内容已归档或入口退场），
  // 旧路径由 next.config.mjs 做一步 308，不产出 sitemap 条目。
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
   * 只有确实没有内容可依据的页面（/tools 列表）才退回构建时间。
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
    { url: buildUrl("/blog"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.8 },
    { url: buildUrl("/timeline"), lastModified: contentDate(), changeFrequency: "weekly", priority: 0.7 },
    { url: buildUrl("/projects"), lastModified: contentDate(), changeFrequency: "monthly", priority: 0.8 },
    { url: buildUrl("/gallery"), lastModified: contentDate(), changeFrequency: "monthly", priority: 0.8 },
    { url: buildUrl("/skills"), lastModified: contentDate(), changeFrequency: "monthly", priority: 0.8 },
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
    ...toolUrls,
    ...galleryUrls,
    ...roleUrls,
    ...domainUrls,
  ];
}
