import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CollectionList } from "@/components/collection-list";
import { EntryCardBlog } from "@/components/entry-card-blog";
import { Pagination } from "@/components/pagination";
import { getBlogColumn, getBlogColumns } from "@/lib/content/columns";
import { buildUrl } from "@/lib/metadata";

const PAGE_SIZE = 10;

type ColumnPageProps = {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string }>;
};

/**
 * 预渲染所有专栏。
 *
 * 与 `/tags/[tag]` 的关键区别：
 * 1. 这里只有博客，不渲染 notes / projects / career 段落；
 * 2. 存在性由「该标签下有没有已发布博客」决定，因此不会出现空专栏。
 *
 * ⚠️ 刻意不设 `dynamicParams = false`：正文里可能存在指向长尾标签的链接，
 * 设成 false 会让那些链接直接 404。保持默认 → 已知的走静态，
 * 未知的仍可按需渲染（且 getBlogColumn 会正确返回 null → notFound）。
 */
export async function generateStaticParams() {
  const columns = await getBlogColumns();
  return columns.map((column) => ({ tag: column.tag }));
}

export async function generateMetadata({
  params,
}: ColumnPageProps): Promise<Metadata> {
  const { tag } = await params;
  const column = await getBlogColumn(tag);

  if (!column) {
    return {};
  }

  return {
    title: `${column.tag} · 专栏`,
    description: `「${column.tag}」专栏下的 ${column.count} 篇博客文章。`,
    alternates: { canonical: buildUrl(`/columns/${encodeURIComponent(column.tag)}`) },
  };
}

export default async function ColumnPage({ params, searchParams }: ColumnPageProps) {
  const { tag } = await params;
  const { page: pageParam } = await searchParams;

  const column = await getBlogColumn(tag);
  if (!column) {
    notFound();
  }

  const totalPages = Math.max(1, Math.ceil(column.posts.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(pageParam) || 1), totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const posts = column.posts.slice(start, start + PAGE_SIZE);

  return (
    <div className="page-shell">
      <CollectionList
        title={`#${column.tag}`}
        eyebrow="COLUMN"
        description={`${column.count} 篇 · 最近更新 ${column.latestDate}`}
        actions={
          <Link className="button secondary" href="/columns">
            ← 全部专栏
          </Link>
        }
      >
        <div className="stack-list">
          {posts.map((post) => (
            <EntryCardBlog
              key={post.slug}
              href={`/blog/${post.slug}`}
              title={post.title}
              summary={post.summary}
              date={post.date}
              tags={post.tags}
              cover={post.cover}
              coverAlt={post.coverAlt}
            />
          ))}
        </div>
      </CollectionList>
      <Pagination
        page={page}
        totalPages={totalPages}
        baseHref={`/columns/${encodeURIComponent(column.tag)}`}
      />
    </div>
  );
}
