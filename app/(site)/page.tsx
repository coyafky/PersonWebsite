import type { Metadata } from "next";
import { AboutContact } from "@/components/home/about-contact";
import { FeaturedProjects, type FeaturedProject } from "@/components/home/featured-projects";
import { FeaturedWriting, type FeaturedPost } from "@/components/home/featured-writing";
import { LabPreview, type LabSkill, type LabWork } from "@/components/home/lab-preview";
import { LatestActivity } from "@/components/home/latest-activity";
import { LearningIndex } from "@/components/home/learning-index";
import { PersonalHero } from "@/components/home/personal-hero";
import { getBlogPosts, getGalleryPosts, getProjectPosts, getSkillPosts } from "@/lib/content";
import { readingTimeLabel } from "@/lib/reading-time";
import {
  getLastUpdated,
  getLearningTopics,
  getRecentActivity,
} from "@/lib/home-activity";
import { buildUrl } from "@/lib/metadata";
import { portfolioCases } from "@/lib/portfolio";

/**
 * 首页需要独立 title/description —— 基线审计发现首页原先退化成站点名
 * `Coya's Site`，而全站最能承载关键词的位置正是首页。
 * canonical 也只补首页（规格第 8 节明确不扩大为全站 SEO 改造）。
 */
export const metadata: Metadata = {
  title: "冯科雅 Coya｜AI 应用、外贸业务与数字化工作流",
  description:
    "冯科雅 Coya 的个人知识花园与实践档案：AI 应用、外贸业务与数字化工作流的学习笔记、项目案例与写作。",
  alternates: { canonical: buildUrl("/") },
  openGraph: {
    title: "冯科雅 Coya｜AI 应用、外贸业务与数字化工作流",
    description:
      "个人知识花园与实践档案：学习笔记、项目案例与写作，记录 AI 如何接进真实业务。",
    url: buildUrl("/"),
    type: "website",
  },
};

/** 精选文章：优先 featured，不足则按日期补足到 3 篇。 */
const FEATURED_POST_SLUGS = [
  "2026-10-17-multi-bot-specialized-workflow",
  "2026-10-18-ai-answer-harvest",
  "2026-09-21-json-render-generative-ui-architecture",
];

export default async function HomePage() {
  const [activity, lastUpdated, topics, projects, posts, skills, galleries] =
    await Promise.all([
      getRecentActivity(7),
      getLastUpdated(),
      getLearningTopics(5),
      getProjectPosts(),
      getBlogPosts(),
      getSkillPosts(),
      getGalleryPosts(),
    ]);

  // ---- 精选项目：沿用 lib/portfolio.ts 里已有的编辑化摘要，数据仍来自真实项目 ----
  const featured: FeaturedProject[] = portfolioCases.flatMap((item) => {
    const project = projects.find((entry) => entry.slug === item.slug);
    if (!project) return [];
    return [
      {
        slug: item.slug,
        category: item.category,
        title: item.title,
        summary: item.summary,
        responsibility: item.responsibility,
        stage: project.stage ?? "实践中",
        boundary: item.boundary,
        cover: project.cover,
        coverAlt: project.cover ? `${item.title} 的项目截图` : undefined,
        stack: project.stack,
        impact: project.impact,
      },
    ];
  });

  // ---- 精选写作：显式精选优先，其余按日期补齐；不重复活动区的前两条 ----
  const picked = FEATURED_POST_SLUGS.flatMap((slug) => {
    const post = posts.find((entry) => entry.slug === slug);
    return post ? [post] : [];
  });
  const fallback = posts.filter((post) => !picked.some((p) => p.slug === post.slug));
  const writingPosts: FeaturedPost[] = [...picked, ...fallback]
    .slice(0, 3)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      summary: post.summary,
      tags: post.tags ?? [],
      // 复用仓库既有 readingTimeLabel（与文章详情页同一口径），不另造算法。
      readingTime: readingTimeLabel(post.body),
    }));

  const labSkills: LabSkill[] = skills.slice(0, 2).map((skill) => ({
    slug: skill.slug,
    title: skill.title,
    summary: skill.summary,
    contribution: skill.contribution,
    origin: skill.origin,
  }));

  const labWorks: LabWork[] = galleries.slice(0, 4).map((item) => ({
    slug: item.slug,
    title: item.title,
    image: item.image,
    model: item.model,
  }));

  return (
    <div className="home">
      <PersonalHero
        lastUpdated={lastUpdated}
        latestActivity={activity[0] ?? null}
        topTopic={topics[0] ?? null}
      />
      <LatestActivity items={activity} />
      <LearningIndex topics={topics} />
      <FeaturedProjects projects={featured} />
      <FeaturedWriting posts={writingPosts} />
      <LabPreview skills={labSkills} works={labWorks} />
      <AboutContact />
    </div>
  );
}
