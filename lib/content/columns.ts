/**
 * 专栏查询层 —— 「按 tag 聚合博客」的专用读取层。
 *
 * 为什么不复用 `getAllTags()` / `getContentByTag()`：
 * 那两个函数的统计口径是**全站跨集合**的（blog + notes + projects + career +
 * gallery…），用它建专栏会大量带出「只有笔记、没有博客」的标签 →
 * 专栏页变成空壳列表。本文件刻意只读 `getBlogPosts()`，
 * 于是「专栏存在」与「该标签下至少有一篇已发布博客」是同一件事。
 *
 * 维护约定：
 * - 想给专栏加别的集合（例如把某类笔记也归进专栏），改这里，不要改 getAllTags。
 * - 「专栏合集」= 有博客的标签；篇数为 0 的标签不出现。
 */
import { getBlogPosts } from "./index.ts";
import type { BlogPost } from "./schemas.ts";

export type BlogColumn = {
  /** 标签名（已归一化，见 tag-aliases.ts） */
  tag: string;
  /** 专栏下已发布博客篇数 */
  count: number;
  /** 最近一篇的日期，用于排序和展示 */
  latestDate: string;
};

export type BlogColumnDetail = {
  tag: string;
  posts: BlogPost[];
  count: number;
  latestDate: string;
};

/** 把一个 tag 归入专栏的稳定 slug（URL 段）。中文标签直接编码即可。 */
export function columnHref(tag: string): string {
  return `/columns/${encodeURIComponent(tag)}`;
}

/**
 * 全部专栏（只含有已发布博客的标签），按篇数降序、同数按名称升序。
 *
 * 排序规则与 `getAllTags()` 保持一致，避免两个索引页看起来像两套逻辑。
 */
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

/**
 * 单个专栏：该 tag 下的全部已发布博客，按日期倒序（getBlogPosts 已倒序）。
 *
 * 返回 null 表示「这个专栏不存在」——调用方应当 notFound()，
 * 而不是渲染一个空列表页（空列表页是 SEO 薄页）。
 */
export async function getBlogColumn(tag: string): Promise<BlogColumnDetail | null> {
  const decoded = decodeColumnTag(tag);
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

/**
 * 解码 URL 段里的标签。
 *
 * 与 `decodeSlug` 同源的坑：动态段拿到的 params 可能是未解码字符串
 * （`AI%20Agent`），而正文里写的是 `AI Agent` —— 不解码就 0 命中。
 * 非法转义（标签里出现字面 `%`）时原样返回，不抛异常。
 */
function decodeColumnTag(tag: string): string {
  try {
    return decodeURIComponent(tag);
  } catch {
    return tag;
  }
}
