import { NextResponse } from "next/server";
import { getBlogPosts, getNoteCollections, getNoteCollectionNotes, getProjectPosts, getGalleryPosts, getSkillPosts } from "@/lib/content";
import { getRoleList } from "@/lib/content/role-reader";
import { getPublicDocs } from "@/lib/docs-reader";

export type SearchResultType = "博客" | "项目" | "视觉作品" | "Skills" | "笔记" | "人物" | "文档";
type SearchHit = { title: string; summary: string; url: string; date: string; type: SearchResultType; score: number };
type Searchable = { title: string; summary: string; body?: string; tags?: string[] };

function matchScore(item: Searchable, query: string) {
  const needle = query.toLocaleLowerCase();
  const title = item.title.toLocaleLowerCase();
  const summary = item.summary.toLocaleLowerCase();
  const body = item.body?.toLocaleLowerCase() ?? "";
  const tags = item.tags?.join(" ").toLocaleLowerCase() ?? "";
  return (title.includes(needle) ? 12 : 0) + (summary.includes(needle) ? 8 : 0) + (tags.includes(needle) ? 6 : 0) + (body.includes(needle) ? 3 : 0);
}

function contextFor(item: Searchable, query: string) {
  const source = `${item.summary} ${item.body ?? ""}`.replace(/[#>*_`\[\]()]/g, " ").replace(/\s+/g, " ").trim();
  const index = source.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
  if (index < 0) return item.summary;
  const start = Math.max(0, index - 42);
  const end = Math.min(source.length, index + query.length + 100);
  return `${start > 0 ? "…" : ""}${source.slice(start, end)}${end < source.length ? "…" : ""}`;
}

function addHit(hits: SearchHit[], item: Searchable, query: string, hit: Omit<SearchHit, "summary" | "score">) {
  const score = matchScore(item, query);
  if (score > 0) hits.push({ ...hit, summary: contextFor(item, query), score });
}

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim();
  if (!q) return NextResponse.json({ results: [] });
  const [blog, projects, gallery, skills, roles, noteCollections, docs] = await Promise.all([
    getBlogPosts(), getProjectPosts(), getGalleryPosts(), getSkillPosts(), getRoleList(), getNoteCollections(), getPublicDocs(),
  ]);
  const hits: SearchHit[] = [];
  for (const post of blog) addHit(hits, post, q, { title: post.title, url: `/blog/${post.slug}`, date: post.date, type: "博客" });
  for (const post of projects) addHit(hits, post, q, { title: post.title, url: `/projects/${post.slug}`, date: post.date, type: "项目" });
  for (const post of gallery) addHit(hits, post, q, { title: post.title, url: `/gallery/${post.slug}`, date: post.date, type: "视觉作品" });
  for (const post of skills) addHit(hits, { ...post, body: `${post.body} ${post.scenario} ${post.origin} ${post.contributionSummary}` }, q, { title: post.title, url: `/skills/${post.slug}`, date: post.date, type: "Skills" });
  for (const role of roles) addHit(hits, { title: role.displayName, summary: role.headline, tags: role.domains }, q, { title: role.displayName, url: `/research/roles/${role.slug}`, date: role.latestObservation ?? "", type: "人物" });
  for (const collection of noteCollections) {
    const notes = await getNoteCollectionNotes(collection.kind, collection.collection);
    for (const note of notes) addHit(hits, note, q, { title: note.title, url: `/notes/${collection.collection}/${note.slug}`, date: note.date, type: "笔记" });
  }
  for (const doc of docs) addHit(hits, doc, q, { title: doc.title, url: doc.url, date: doc.date, type: "文档" });
  hits.sort((a, b) => b.score - a.score || b.date.localeCompare(a.date) || a.url.localeCompare(b.url));
  return NextResponse.json({ results: hits.slice(0, 20).map((hit) => {
    const { score, ...result } = hit;
    void score;
    return result;
  }) });
}
