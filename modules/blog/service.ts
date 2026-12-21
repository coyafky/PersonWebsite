import { getContentBySlug, getContentCollection } from "../../lib/content/reader.ts";
import type { BlogPost, ProjectPost } from "../../lib/content/schemas.ts";

function decodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

export async function getBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
  const items = await getContentCollection("blog", includeDrafts);
  return items.filter((item): item is BlogPost => item.kind === "blog");
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return getContentBySlug("blog", slug);
}

export type PaginatedBlogPosts = {
  posts: BlogPost[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export async function getBlogPostsPaginated(
  includeDrafts = false,
  opts?: { page?: number; pageSize?: number },
): Promise<PaginatedBlogPosts> {
  const page = opts?.page ?? 1;
  const pageSize = opts?.pageSize ?? 10;
  const allPosts = await getBlogPosts(includeDrafts);
  const total = allPosts.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const clampedPage = Math.min(page, totalPages);
  const start = (clampedPage - 1) * pageSize;
  const posts = allPosts.slice(start, start + pageSize);

  return { posts, total, page: clampedPage, pageSize, totalPages };
}

export async function getProjectsForBlog(slug: string): Promise<ProjectPost[]> {
  const decoded = decodeSlug(slug);
  const projects = (await getContentCollection("projects")).filter(
    (item): item is ProjectPost => item.kind === "projects",
  );
  return projects.filter((project) => project.details.includes(decoded));
}

export type BlogArchivePost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

export type BlogArchiveMonth = {
  month: string;
  count: number;
  posts: BlogArchivePost[];
};

export async function getBlogArchive(): Promise<BlogArchiveMonth[]> {
  const posts = await getBlogPosts();
  const buckets = new Map<string, BlogArchivePost[]>();

  for (const post of posts) {
    const key = post.date.slice(0, 7);
    const list = buckets.get(key) ?? [];
    list.push({
      slug: post.slug,
      title: post.title,
      date: post.date,
      summary: post.summary,
    });
    buckets.set(key, list);
  }

  return [...buckets.entries()]
    .map(([month, list]) => {
      const sortedPosts = list.toSorted((a, b) => b.date.localeCompare(a.date));
      return { month, count: sortedPosts.length, posts: sortedPosts };
    })
    .toSorted((a, b) => b.month.localeCompare(a.month));
}

export type BlogColumn = {
  tag: string;
  count: number;
  latestDate: string;
};

export type BlogColumnDetail = {
  tag: string;
  posts: BlogPost[];
  count: number;
  latestDate: string;
};

export function columnHref(tag: string): string {
  return `/columns/${encodeURIComponent(tag)}`;
}

export async function getBlogColumns(): Promise<BlogColumn[]> {
  const posts = await getBlogPosts();
  const counts = new Map<string, { count: number; latestDate: string }>();

  for (const post of posts) {
    for (const tag of post.tags) {
      const existing = counts.get(tag);
      if (!existing) {
        counts.set(tag, { count: 1, latestDate: post.date });
        continue;
      }
      existing.count += 1;
      if (post.date > existing.latestDate) {
        existing.latestDate = post.date;
      }
    }
  }

  return [...counts.entries()]
    .map(([tag, value]) => ({ tag, ...value }))
    .toSorted((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.tag.localeCompare(b.tag);
    });
}

export async function getBlogColumn(tag: string): Promise<BlogColumnDetail | null> {
  let decoded = tag;
  try {
    decoded = decodeURIComponent(tag);
  } catch {
    decoded = tag;
  }

  const posts = await getBlogPosts();
  const matched = posts.filter((post) =>
    post.tags.some((postTag) => postTag.toLowerCase() === decoded.toLowerCase()),
  );

  if (matched.length === 0) {
    return null;
  }

  return {
    tag: matched[0].tags.find((t) => t.toLowerCase() === decoded.toLowerCase()) ?? decoded,
    posts: matched,
    count: matched.length,
    latestDate: matched[0].date,
  };
}
