import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const ROOT = path.join(process.cwd(), "docs");
const PUBLIC_DIRS = ["research", "architecture"] as const;
export type PublicDoc = { title: string; summary: string; body: string; date: string; url: string; tags?: string[] };

export async function getPublicDocs(): Promise<PublicDoc[]> {
  const docs: PublicDoc[] = [];
  for (const dir of PUBLIC_DIRS) {
    const directory = path.join(ROOT, dir);
    let entries: import("node:fs").Dirent[];
    try { entries = await fs.readdir(directory, { withFileTypes: true }); } catch { continue; }
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith(".md")) continue;
      const slug = entry.name.replace(/\.md$/, "");
      const parsed = matter(await fs.readFile(path.join(directory, entry.name), "utf8"));
      const body = parsed.content.trim();
      const heading = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
      const title = typeof parsed.data.title === "string" ? parsed.data.title : heading || slug;
      const summary = typeof parsed.data.summary === "string" ? parsed.data.summary : body.replace(/[#>*_`\[\]()]/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
      const date = typeof parsed.data.date === "string" ? parsed.data.date : "";
      const tags = Array.isArray(parsed.data.tags) ? parsed.data.tags.filter((tag): tag is string => typeof tag === "string") : undefined;
      docs.push({ title, summary, body, date, tags, url: `/docs/${dir}/${slug}` });
    }
  }
  return docs.sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url));
}

export async function getPublicDoc(dir: string, slug: string) {
  if (!PUBLIC_DIRS.includes(dir as (typeof PUBLIC_DIRS)[number]) || !/^[a-z0-9-]+$/.test(slug)) return null;
  return (await getPublicDocs()).find((doc) => doc.url === `/docs/${dir}/${slug}`) ?? null;
}
