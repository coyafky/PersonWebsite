/**
 * 领域聚合查询层。
 *
 * 设计约束（规格第 4 节）：
 * - 一份正文只存一份，多个领域通过 `domains` 字段聚合，不复制文件
 * - 领域下没有真实公开内容时返回空，**不生成 SEO 薄页**
 * - 只统计已公开内容（draft / archived 不参与）
 */
import { DOMAINS, type DomainSlug } from "../../config/content-domains.ts";
import { domainsForCollection } from "../../config/collection-domains.ts";
import { getBlogPosts } from "../../modules/blog/service.ts";
import { getNoteCollections, getNoteCollectionNotes } from "../../modules/notes/archive-service.ts";
import { getProjectPosts } from "../../modules/projects/service.ts";
import { getGalleryPosts, getSkillPosts } from "./index.ts";
import type { NoteKind } from "../../modules/notes/archive-service.ts";

export type DomainContentRef = {
  kind: "blog" | "notes" | "projects" | "skills" | "gallery";
  kindLabel: string;
  title: string;
  href: string;
  date: string;
  summary: string;
};

export type DomainSummary = {
  slug: DomainSlug;
  label: string;
  labelEn: string;
  description: string;
  subtopics: readonly string[];
  /** 该领域下的公开内容，按日期倒序 */
  items: DomainContentRef[];
  /** 内容条数（= items.length，单独给出便于模板判断空状态） */
  count: number;
  /** 最近一条内容的日期，没有内容时为 null */
  latestDate: string | null;
};

const KIND_LABEL: Record<DomainContentRef["kind"], string> = {
  blog: "写作",
  notes: "笔记",
  projects: "项目",
  skills: "实践",
  gallery: "视觉",
};

/**
 * 汇总全部公开内容并按领域分组。
 *
 * 一个领域 → 多条内容；一条内容 → 多个领域。这是多对多，所以不能返回
 * 「每个领域一条内容」，而是在每个领域下挂它自己的全部内容。
 */
export async function getDomainSummaries(): Promise<DomainSummary[]> {
  const [posts, projects, skills, galleries, collections] = await Promise.all([
    getBlogPosts(),
    getProjectPosts(),
    getSkillPosts(),
    getGalleryPosts(),
    getNoteCollections(),
  ]);

  const notesByCollection = await Promise.all(
    collections.map(async (collection) => {
      const notes = await getNoteCollectionNotes(
        collection.kind as NoteKind,
        collection.collection,
      );
      return notes.map((note) => ({
        kind: "notes" as const,
        kindLabel: KIND_LABEL.notes,
        title: note.title,
        href: `/notes/${collection.collection}/${note.slug}`,
        date: note.date,
        summary: note.summary,
        // 单篇 frontmatter 的 domains 优先；没有就用集合级映射兜底。
        domains:
          note.domains && note.domains.length > 0
            ? note.domains
            : domainsForCollection(collection.collection),
      }));
    }),
  );

  const all: (DomainContentRef & { domains: DomainSlug[] })[] = [
    ...posts.map((post) => ({
      kind: "blog" as const,
      kindLabel: KIND_LABEL.blog,
      title: post.title,
      href: `/blog/${post.slug}`,
      date: post.date,
      summary: post.summary,
      domains: post.domains ?? [],
    })),
    ...projects.map((project) => ({
      kind: "projects" as const,
      kindLabel: KIND_LABEL.projects,
      title: project.title,
      href: `/projects/${project.slug}`,
      date: project.date,
      summary: project.summary,
      domains: project.domains ?? [],
    })),
    ...skills.map((skill) => ({
      kind: "skills" as const,
      kindLabel: KIND_LABEL.skills,
      title: skill.title,
      href: `/skills/${skill.slug}`,
      date: skill.date,
      summary: skill.summary,
      domains: skill.domains ?? [],
    })),
    ...galleries.map((item) => ({
      kind: "gallery" as const,
      kindLabel: KIND_LABEL.gallery,
      title: item.title,
      href: `/gallery/${item.slug}`,
      date: item.date,
      summary: item.prompt,
      domains: item.domains ?? [],
    })),
    ...notesByCollection.flat(),
  ];

  return DOMAINS.map((domain) => {
    const items = all
      .filter((item) => item.domains.includes(domain.slug))
      // 领域已经用来过滤了，返回给 UI 的对象不需要再带一遍 domains
      .map((item) => ({
        kind: item.kind,
        kindLabel: item.kindLabel,
        title: item.title,
        href: item.href,
        date: item.date,
        summary: item.summary,
      }))
      .sort((a, b) => b.date.localeCompare(a.date));

    return {
      slug: domain.slug,
      label: domain.label,
      labelEn: domain.labelEn,
      description: domain.description,
      subtopics: domain.subtopics,
      items,
      count: items.length,
      latestDate: items[0]?.date ?? null,
    };
  });
}

/** 单个领域的聚合结果；不存在或未公开时返回 null。 */
export async function getDomainSummary(
  slug: string,
): Promise<DomainSummary | null> {
  const summaries = await getDomainSummaries();
  return summaries.find((summary) => summary.slug === slug) ?? null;
}

/**
 * 给已有内容补上「它属于哪些领域」——用于集合页展示。
 * 只返回有内容的领域，避免渲染一排空标签。
 */
export async function getDomainsForHref(href: string): Promise<DomainSlug[]> {
  const summaries = await getDomainSummaries();
  return summaries
    .filter((summary) => summary.items.some((item) => item.href === href))
    .map((summary) => summary.slug);
}
