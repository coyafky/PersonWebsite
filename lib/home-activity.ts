/**
 * 首页数据层：把跨内容类型的公开活动聚合成一个只读 view model。
 *
 * 设计约束（来自《COYA 个人网站首页改版实施规格 v1.0》第 7 节）：
 * 1. 数据层只做只读聚合，UI 不能自己读文件系统。
 * 2. 草稿与内部记录不得进入公开 view model —— 这里全部走各 getter 的
 *    默认 `includeDrafts = false`，不额外放宽。
 * 3. 日期必须如实标注 `published` / `updated`，不得伪造成「最近更新」。
 * 4. 同一内容只出现一次，跨类型按日期统一排序。
 */
import { getBlogPosts } from "../modules/blog/service.ts";
import { getNoteCollections, getNoteCollectionNotes, type NoteKind } from "../modules/notes/archive-service.ts";
import { getProjectPosts } from "../modules/projects/service.ts";
import { getGalleryPosts, getSkillPosts } from "./content/index.ts";

export type ActivityKind = "note" | "article" | "project" | "skill" | "gallery";

export type ActivityItem = {
  id: string;
  kind: ActivityKind;
  /** 中文类型标签，直接用于渲染。 */
  kindLabel: string;
  title: string;
  href: string;
  /** ISO 日期字符串（YYYY-MM-DD）。 */
  date: string;
  dateKind: "published" | "updated";
  summary?: string;
};

const KIND_LABEL: Record<ActivityKind, string> = {
  note: "学习",
  article: "文章",
  project: "项目",
  skill: "实验",
  gallery: "作品",
};

/** 只有 YYYY-MM-DD 形态才参与排序，杜绝非法日期污染排序。 */
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function toItem(input: {
  id: string;
  kind: ActivityKind;
  title: string;
  href: string;
  date: string;
  dateKind?: "published" | "updated";
  summary?: string;
}): ActivityItem | null {
  if (!ISO_DATE.test(input.date)) return null;
  return {
    id: input.id,
    kind: input.kind,
    kindLabel: KIND_LABEL[input.kind],
    title: input.title,
    href: input.href,
    date: input.date,
    dateKind: input.dateKind ?? "published",
    summary: input.summary,
  };
}

/**
 * 全部公开活动，按日期倒序。
 *
 * ⚠️ 为什么必须跨类型：博客最新只到 2026-10-18，而学习笔记有 2026-11-19 的记录。
 * 只取博客日期会把站点「最近在做什么」整体讲错一个月。
 */
export async function getRecentActivity(limit = 7): Promise<ActivityItem[]> {
  const [posts, projects, skills, galleries, collections] = await Promise.all([
    getBlogPosts(),
    getProjectPosts(),
    getSkillPosts(),
    getGalleryPosts(),
    getNoteCollections(),
  ]);

  // 各集合取最近一篇，避免把 94 篇笔记全读一遍。
  const noteBatches = await Promise.all(
    collections.map(async (collection) => {
      const notes = await getNoteCollectionNotes(
        collection.kind as NoteKind,
        collection.collection,
      );
      return notes.map((note) => {
        // NotePost 是联合类型，book-note 没有 updated 字段 —— 用 in 收窄，
        // 不给 schema 硬加字段（规格要求「仅为缺失必要字段做有兼容性的扩展」）。
        const updated = "updated" in note ? note.updated : undefined;
        return toItem({
          id: `note:${collection.collection}:${note.slug}`,
          kind: "note",
          title: note.title,
          href: `/notes/${collection.collection}/${note.slug}`,
          date: updated ?? note.date,
          dateKind: updated ? "updated" : "published",
          summary: note.summary,
        });
      });
    }),
  );

  const items: (ActivityItem | null)[] = [
    ...posts.map((post) =>
      toItem({
        id: `article:${post.slug}`,
        kind: "article",
        title: post.title,
        href: `/blog/${post.slug}`,
        date: post.updated ?? post.date,
        dateKind: post.updated ? "updated" : "published",
        summary: post.summary,
      }),
    ),
    ...projects.map((project) =>
      toItem({
        id: `project:${project.slug}`,
        kind: "project",
        title: project.title,
        href: `/projects/${project.slug}`,
        // ProjectPost 没有 updated 字段（见 lib/content/schemas.ts projectSchema），
        // 因此项目活动恒为发布日期，不伪造「最近更新」。
        date: project.date,
        dateKind: "published",
        summary: project.summary,
      }),
    ),
    ...skills.map((skill) =>
      toItem({
        id: `skill:${skill.slug}`,
        kind: "skill",
        title: skill.title,
        href: `/skills/${skill.slug}`,
        date: skill.updated ?? skill.date,
        dateKind: skill.updated ? "updated" : "published",
        summary: skill.summary,
      }),
    ),
    ...galleries.map((item) =>
      toItem({
        id: `gallery:${item.slug}`,
        kind: "gallery",
        title: item.title,
        href: `/gallery/${item.slug}`,
        date: item.updated ?? item.date,
        dateKind: item.updated ? "updated" : "published",
        summary: item.prompt,
      }),
    ),
    ...noteBatches.flat(),
  ];

  const seen = new Set<string>();
  const pool = items
    .filter((item): item is ActivityItem => {
      if (!item || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  /**
   * ⚠️ 必须做类型配额，否则活动区会退化成「单一来源排行榜」：
   * 仓库里 notes 有 94 篇、blog 只有 29 篇，按日期纯排序时前 7 条会**全部**是学习笔记
   * （实测：7/7 都是「学习」）—— 那就不再是跨类型的「最近在做什么」，
   * 而是一张笔记列表。这里先保底覆盖多个类型，再按日期补齐。
   */
  const QUOTA: Partial<Record<ActivityKind, number>> = {
    note: 3,
    article: 2,
    project: 1,
    skill: 1,
    gallery: 1,
  };

  const picked: ActivityItem[] = [];
  const usedIds = new Set<string>();

  // 第一轮：每个类型按配额取最新的若干条
  for (const [kind, cap] of Object.entries(QUOTA) as [ActivityKind, number][]) {
    let taken = 0;
    for (const item of pool) {
      if (taken >= cap) break;
      if (item.kind !== kind || usedIds.has(item.id)) continue;
      picked.push(item);
      usedIds.add(item.id);
      taken += 1;
    }
  }

  // 第二轮：不足 limit 时按日期补齐（保持整体仍是「最近优先」）
  for (const item of pool) {
    if (picked.length >= limit) break;
    if (usedIds.has(item.id)) continue;
    picked.push(item);
    usedIds.add(item.id);
  }

  return picked
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

/** 最后一条公开活动的日期，供 Hero 的「最近更新」展示。 */
export async function getLastUpdated(): Promise<string | null> {
  const [latest] = await getRecentActivity(1);
  return latest?.date ?? null;
}

export type LearningTopic = {
  collection: string;
  kind: NoteKind;
  title: string;
  summary: string;
  /** 已收录篇数 —— 资料量，**不是**学习进度。 */
  noteCount: number;
  href: string;
  latestDate: string | null;
  latestTitle: string | null;
};

/**
 * 学习主题索引。
 *
 * ⚠️ 规格 H04 明确要求区分「已收录」与「已完成」：`noteCount` 只能作为
 * 资料数量渲染成「N 篇」，**不得**换算成 X/Y 进度条。本仓库没有学习状态
 * 记录字段，所以这里不产出任何 progress 数值。
 */
export async function getLearningTopics(limit = 5): Promise<LearningTopic[]> {
  const collections = await getNoteCollections();

  const topics = await Promise.all(
    collections.map(async (collection) => {
      const notes = await getNoteCollectionNotes(
        collection.kind as NoteKind,
        collection.collection,
      );
      const latest = notes[0] ?? null;
      return {
        collection: collection.collection,
        kind: collection.kind as NoteKind,
        title: collection.title,
        summary: collection.summary,
        noteCount: collection.noteCount,
        href: `/notes/${collection.collection}`,
        latestDate: latest?.date ?? null,
        latestTitle: latest?.title ?? null,
      } satisfies LearningTopic;
    }),
  );

  return topics
    .filter((topic) => topic.noteCount > 0)
    .sort(
      (a, b) =>
        b.noteCount - a.noteCount ||
        (b.latestDate ?? "").localeCompare(a.latestDate ?? ""),
    )
    .slice(0, limit);
}

/** 近 N 天是否有公开更新 —— 只统计真实事件，不造 streak。 */
export function countRecentUpdates(items: ActivityItem[], days = 7, today = new Date()) {
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffIso = cutoff.toISOString().slice(0, 10);
  return items.filter((item) => item.date >= cutoffIso).length;
}
