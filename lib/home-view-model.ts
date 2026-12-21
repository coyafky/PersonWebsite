/**
 * 首页只读 view model。
 *
 * 职责：把「内容加载 + 精选策略」收敛到一处，让路由只做 composition。
 * 视图不得访问文件系统（规格第 2 节）—— 所有 IO 都在这里，由 reader 提供。
 */
import { getBlogPosts } from "../modules/blog/service.ts";
import { getProjectPosts } from "../modules/projects/service.ts";
import { getGalleryPosts, getSkillPosts } from "./content/index.ts";
import {
  getLastUpdated,
  getLearningTopics,
  getRecentActivity,
  type ActivityItem,
  type LearningTopic,
} from "./home-activity.ts";
import type {
  FeaturedPost,
  FeaturedProject,
  HomePathway,
  LabSkill,
  LabWork,
} from "./home-types.ts";
import { readingTimeLabel } from "./reading-time.ts";
import { portfolioCases } from "./portfolio.ts";

/**
 * 精选文章：显式优先，不足按日期补齐。
 *
 * 为什么不在组件里硬编码：规格要求「精选由数据/配置驱动」。
 * 这里是唯一的编辑决策点，换精选只改这个数组。
 */
const FEATURED_POST_SLUGS = [
  "2026-10-17-multi-bot-specialized-workflow",
  "2026-10-18-ai-answer-harvest",
  "2026-09-21-json-render-generative-ui-architecture",
];

/** 精选项目数量：一主两辅。 */
const FEATURED_PROJECT_LIMIT = 3;
/** 学习主题数量：一个主推路线 + 四个次级索引。 */
const LEARNING_TOPIC_LIMIT = 5;
/** Lab 里展示的 Skill 与作品数量。 */
const LAB_SKILL_LIMIT = 2;
const LAB_WORK_LIMIT = 4;
/** 活动流条数。 */
const ACTIVITY_LIMIT = 7;
/** 精选写作条数。 */
const WRITING_LIMIT = 3;

export type HomeData = {
  activity: ActivityItem[];
  lastUpdated: string | null;
  topics: LearningTopic[];
  featuredProjects: FeaturedProject[];
  featuredPosts: FeaturedPost[];
  labSkills: LabSkill[];
  labWorks: LabWork[];
  pathways: HomePathway[];
};

export async function getHomeData(): Promise<HomeData> {
  const [activity, lastUpdated, topics, projects, posts, skills, galleries] =
    await Promise.all([
      getRecentActivity(ACTIVITY_LIMIT),
      getLastUpdated(),
      getLearningTopics(LEARNING_TOPIC_LIMIT),
      getProjectPosts(),
      getBlogPosts(),
      getSkillPosts(),
      getGalleryPosts(),
    ]);

  return {
    activity,
    lastUpdated,
    topics,
    featuredProjects: selectFeaturedProjects(projects),
    featuredPosts: selectFeaturedPosts(posts),
    labSkills: selectLabSkills(skills),
    labWorks: selectLabWorks(galleries),
    pathways: selectHomePathways(posts, skills, galleries),
  };
}

type ProjectPost = Awaited<ReturnType<typeof getProjectPosts>>[number];
type BlogPost = Awaited<ReturnType<typeof getBlogPosts>>[number];
type SkillPost = Awaited<ReturnType<typeof getSkillPosts>>[number];
type GalleryPost = Awaited<ReturnType<typeof getGalleryPosts>>[number];

function selectFeaturedProjects(projects: ProjectPost[]): FeaturedProject[] {
  return portfolioCases
    .flatMap((item) => {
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
    })
    .slice(0, FEATURED_PROJECT_LIMIT);
}

function selectFeaturedPosts(posts: BlogPost[]): FeaturedPost[] {
  const picked = FEATURED_POST_SLUGS.flatMap((slug) => {
    const post = posts.find((entry) => entry.slug === slug);
    return post ? [post] : [];
  });
  const rest = posts.filter((post) => !picked.some((p) => p.slug === post.slug));

  return [...picked, ...rest].slice(0, WRITING_LIMIT).map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    summary: post.summary,
    tags: post.tags ?? [],
    // 复用仓库既有 readingTimeLabel（与文章详情页同一口径），不另造算法。
    readingTime: readingTimeLabel(post.body),
  }));
}

function selectLabSkills(skills: SkillPost[]): LabSkill[] {
  return skills.slice(0, LAB_SKILL_LIMIT).map((skill) => ({
    slug: skill.slug,
    title: skill.title,
    summary: skill.summary,
    contribution: skill.contribution,
    origin: skill.origin,
  }));
}

function selectLabWorks(galleries: GalleryPost[]): LabWork[] {
  return galleries.slice(0, LAB_WORK_LIMIT).map((item) => ({
    slug: item.slug,
    title: item.title,
    image: item.image,
    model: item.model,
  }));
}

function selectHomePathways(
  posts: BlogPost[],
  skills: SkillPost[],
  galleries: GalleryPost[],
): HomePathway[] {
  const tradePost = posts
    .filter((post) => post.domains.includes("international-trade"))
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const featuredPost = selectFeaturedPosts(posts)[0];

  return [
    {
      key: "skills",
      sample: skills[0]
        ? { title: skills[0].title, href: `/skills/${skills[0].slug}` }
        : null,
    },
    {
      key: "international-trade",
      sample: tradePost
        ? { title: tradePost.title, href: `/blog/${tradePost.slug}` }
        : null,
    },
    {
      key: "gallery",
      sample: galleries[0]
        ? { title: galleries[0].title, href: `/gallery/${galleries[0].slug}` }
        : null,
    },
    {
      key: "writing",
      sample: featuredPost
        ? { title: featuredPost.title, href: `/blog/${featuredPost.slug}` }
        : null,
    },
  ];
}
