import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import {
  shopifyCourseNoteSchema,
  youtubeNoteSchema,
  type ShopifyCourseNote,
  type YoutubeNote,
} from "../../lib/content/schemas.ts";
import {
  CONTENT_ROOT,
  byNewestDate,
  fileExists,
  toSlug,
} from "../../lib/content/reader.ts";

/** YouTube albums use their own content directory and keep source attribution. */
export async function getGarryChenNotes(includeDrafts = false): Promise<YoutubeNote[]> {
  const directory = path.join(CONTENT_ROOT, "youtube", "garry-chen");
  if (!(await fileExists(directory))) return [];
  const files = (await fs.readdir(directory)).filter((name) => name.endsWith(".mdx"));
  const notes = await Promise.all(files.map(async (name) => {
    const parsed = matter(await fs.readFile(path.join(directory, name), "utf8"));
    return youtubeNoteSchema.parse({ ...parsed.data, slug: toSlug(name), body: parsed.content.trim() });
  }));
  return byNewestDate(notes.filter((note) => includeDrafts || note.status === "published"));
}

export async function getShopifyCourseNotes(includeDrafts = false): Promise<ShopifyCourseNote[]> {
  const directory = path.join(CONTENT_ROOT, "youtube", "shopify-course");
  if (!(await fileExists(directory))) return [];
  const files = (await fs.readdir(directory)).filter(name => name.endsWith(".mdx"));
  const notes = await Promise.all(files.map(async name => {
    const parsed = matter(await fs.readFile(path.join(directory, name), "utf8"));
    return shopifyCourseNoteSchema.parse({ ...parsed.data, slug: toSlug(name), body: parsed.content.trim() });
  }));
  return notes.filter(note => includeDrafts || note.status === "published").sort((a, b) => a.order - b.order);
}

