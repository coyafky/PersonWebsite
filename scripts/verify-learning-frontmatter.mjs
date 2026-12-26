import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "astro/zod";
const learningSchema = z.object({
 title: z.string().min(1), status: z.enum(["draft","archived","published"]),
 date: z.string(), topic: z.string().optional(), course: z.string().optional(),
 book: z.string().optional(), tags: z.array(z.string()).default([]),
}).refine(x=>x.topic||x.course||x.book, "Missing learning collection");

const target = process.argv[2] ?? "content/notes";
const abs = path.resolve(target);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(p)));
    } else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
      files.push(p);
    }
  }
  return files;
}

const files = await walk(abs);
let ok = 0;
let bad = 0;
for (const file of files) {
  const raw = await fs.readFile(file, "utf8");
  const parsed = matter(raw);
  const slug = path.basename(file).replace(/\.mdx?$/, "");
  const ext = path.extname(file);
  const result = learningSchema.safeParse({
    ...parsed.data,
    ...(slug === "_index" ? { [path.basename(path.dirname(path.dirname(file)))]: path.basename(path.dirname(file)) } : {}),
    kind: "learning",
    slug,
    filePath: file,
    extension: ext,
    body: parsed.content.trim(),
  });
  if (!result.success) {
    console.error(`FAIL  ${file}`);
    for (const issue of result.error.issues) {
      console.error(`        - ${issue.path.join(".") || "root"}: ${issue.message}`);
    }
    bad++;
    continue;
  }
  console.log(
    `OK    ${file}\n      topic=${result.data.topic} status=${result.data.status} tags=${JSON.stringify(result.data.tags)}`,
  );
  ok++;
}

console.log(`\n${ok} passed, ${bad} failed`);
process.exit(bad === 0 ? 0 : 1);