import { getContentCollection } from "../../lib/content/reader.ts";
import type { BlogPost, ProjectPost } from "../../lib/content/schemas.ts";
import { getBlogPosts } from "../blog/service.ts";

export async function getProjectPosts(includeDrafts = false): Promise<ProjectPost[]> {
  const items = await getContentCollection("projects", includeDrafts);
  return items.filter((item): item is ProjectPost => item.kind === "projects");
}


/**
 * 精选项目，按 `date` 倒序确定性排序后取前 `limit` 个。
 *
 * 曾经是 `filter(featured).slice(0, 3)` —— 而目前 flag 了 `featured: true`
 * 的有 4 个，等于**每个构建随机丢掉一个**（顺序由 readdir 的返回决定，
 * 没有排序保证）。改成显式排序 + 参数化 limit，让「轮播/精选」这类位置
 * 在多次构建、多个调用点之间稳定可复现。
 */
export async function getFeaturedProjects(limit = 3) {
  const projects = await getProjectPosts();
  return projects
    .filter((project) => project.featured)
    .toSorted((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

/**
 * 把 project.details 里列出的博客 slug 解析成真实文章，**保持 details 的书写顺序**
 * （= 阅读顺序，不是日期顺序）。
 *
 * 解析不到的 slug 只 `console.warn` 并跳过，绝不抛错：一篇博客改名/下线
 * 不应该让整站构建失败（对照 readCollection 里 published 内容才 throw 的策略，
 * 引用缺失是内容问题，不是 schema 事故）。
 */
export async function getProjectDetailPosts(project: ProjectPost): Promise<BlogPost[]> {
  if (project.details.length === 0) {
    return [];
  }

  const posts = await getBlogPosts();
  const bySlug = new Map(posts.map((post) => [post.slug, post]));

  const resolved: BlogPost[] = [];
  for (const slug of project.details) {
    const post = bySlug.get(slug);
    if (!post) {
      console.warn(
        `Project "${project.slug}" references unknown detail post "${slug}" (skipped).`,
      );
      continue;
    }
    resolved.push(post);
  }

  return resolved;
}

