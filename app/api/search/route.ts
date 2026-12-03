import { NextResponse } from "next/server";
import {
  getBlogPosts,
  getNoteCollections,
  getNoteCollectionNotes,
  getProjectPosts,
  getGalleryPosts,
  getSkillPosts,
} from "@/lib/content";
import { getRoleList } from "@/lib/content/role-reader";

type SearchHit = {
  title: string;
  summary: string;
  url: string;
  date: string;
};

function matchScore(item: { title: string; summary: string; body?: string }, query: string): number {
  const lowerTitle = item.title.toLowerCase();
  const lowerSummary = item.summary.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let score = 0;
  if (lowerTitle.includes(lowerQuery)) score += 3;
  if (lowerSummary.includes(lowerQuery)) score += 2;
  if (item.body?.toLowerCase().includes(lowerQuery)) score += 1;
  return score;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q || q.length < 1) {
    return NextResponse.json({ results: [] });
  }

  // Diary 与 Weekly 已下架（内容归档），搜索不再收录。
  const roles = await getRoleList();

  const [blog, projects, gallery, skills] = await Promise.all([
    getBlogPosts(),
    getProjectPosts(),
    getGalleryPosts(),
    getSkillPosts(),
  ]);

  const hits: SearchHit[] = [];

  for (const post of blog) {
    const score = matchScore(post, q);
    if (score > 0) hits.push({ title: post.title, summary: post.summary, url: `/blog/${post.slug}`, date: post.date });
  }

  for (const post of projects) {
    const score = matchScore(post, q);
    if (score > 0) hits.push({ title: post.title, summary: post.summary, url: `/projects/${post.slug}`, date: post.date });
  }

  for (const post of gallery) {
    const score = matchScore(post, q);
    if (score > 0) hits.push({ title: post.title, summary: post.summary, url: `/gallery#${encodeURIComponent(post.slug)}`, date: post.date });
  }

  for (const post of skills) {
    const score = matchScore({ ...post, body: `${post.body} ${post.scenario} ${post.origin} ${post.contributionSummary}` }, q);
    if (score > 0) hits.push({ title: post.title, summary: post.summary, url: `/skills/${post.slug}`, date: post.date });
  }

  // 人物：只索引已公开（reader 已过滤 draft），摘要用 headline + 研究领域
  for (const role of roles) {
    const haystack = { title: role.displayName, summary: `${role.headline} ${role.domains.join(" ")}` };
    const score = matchScore(haystack, q);
    if (score > 0) {
      hits.push({
        title: role.displayName,
        summary: role.headline,
        url: `/research/roles/${role.slug}`,
        date: role.latestObservation ?? "",
      });
    }
  }

  // Notes：学习主题 / 书 / 课程三合一，URL 扁平 `/notes/<collection>/<slug>`
  const noteCollections = await getNoteCollections();
  for (const collection of noteCollections) {
    const notes = await getNoteCollectionNotes(collection.kind, collection.collection);
    for (const note of notes) {
      const score = matchScore(note, q);
      if (score > 0) {
        hits.push({
          title: note.title,
          summary: note.summary,
          url: `/notes/${collection.collection}/${note.slug}`,
          date: note.date,
        });
      }
    }
  }

  hits.sort((a, b) => {
    const scoreA = matchScore(
      { title: a.title, summary: a.summary },
      q,
    );
    const scoreB = matchScore(
      { title: b.title, summary: b.summary },
      q,
    );
    return scoreB - scoreA || b.date.localeCompare(a.date);
  });

  return NextResponse.json({ results: hits.slice(0, 10) });
}
