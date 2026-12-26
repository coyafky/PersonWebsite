import type { Metadata } from "next";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx-content";
import { ArticleLayout } from "@/components/article-layout";
import {
  getBlogPostBySlug,
  getBlogPosts,
  getProjectsForBlog,
} from "@/modules/blog";
import { extractHeadings } from "@/lib/content/headings";
import { articleMetadata, buildUrl } from "@/lib/metadata";
import { readingTimeLabel } from "@/lib/reading-time";
import { BlogPostingJsonLd } from "@/components/json-ld";
import { ContentImage } from "@/components/content-image";
import { ShareButtons } from "@/components/share-buttons";
import { RelatedPosts, getRelatedPosts } from "@/components/related-posts";
import { SeriesNav } from "@/components/series-nav";
import { ArticleKeyboardNav } from "@/components/article-keyboard-nav";
import { PostNav } from "@/modules/blog";

type SlugPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return articleMetadata({ ...post, path: "blog" });
}

export default async function BlogDetailPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const [post, allPosts, projectBacklinks] = await Promise.all([
    getBlogPostBySlug(slug),
    getBlogPosts(),
    getProjectsForBlog(slug),
  ]);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.body);
  const url = buildUrl(`/blog/${post.slug}`);

  const related = getRelatedPosts(
    { slug: post.slug, tags: post.tags, path: "blog" },
    allPosts.map((p) => ({ title: p.title, slug: p.slug, tags: p.tags, date: p.date, path: "blog" })),
  );

  let seriesPrev = null;
  let seriesNext = null;
  if (post.series) {
    const seriesPosts = allPosts
      .filter((p) => p.series === post.series)
      .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
    const idx = seriesPosts.findIndex((p) => p.slug === post.slug);
    if (idx > 0) seriesPrev = { title: seriesPosts[idx - 1].title, slug: `/blog/${seriesPosts[idx - 1].slug}`, date: seriesPosts[idx - 1].date };
    if (idx < seriesPosts.length - 1) seriesNext = { title: seriesPosts[idx + 1].title, slug: `/blog/${seriesPosts[idx + 1].slug}`, date: seriesPosts[idx + 1].date };
  }

  const postIdx = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = postIdx > 0 ? allPosts[postIdx - 1] : undefined;
  const nextPost = postIdx < allPosts.length - 1 ? allPosts[postIdx + 1] : undefined;

  return (
    <ArticleLayout headings={headings}>
      <BlogPostingJsonLd post={post} path="blog" />
      <ArticleKeyboardNav
        prevUrl={prevPost ? `/blog/${prevPost.slug}` : undefined}
        nextUrl={nextPost ? `/blog/${nextPost.slug}` : undefined}
      />
      <article className="article-shell">
        <header className="article-header">
          <span>{post.date} · <span className="reading-time">{readingTimeLabel(post.body)}</span></span>
          <Heading level={1}>{post.title}</Heading>
          <Text as="p" type="large" color="secondary">{post.summary}</Text>
          {post.englishSummary && post.englishSummary.trim() !== post.summary.trim() ? (
            <Text as="p" color="secondary" className="english-summary">{post.englishSummary}</Text>
          ) : null}
          {post.cover ? (
            <ContentImage
              className="article-cover"
              src={post.cover}
              alt={post.coverAlt ?? ""}
              width={1600}
              height={900}
              sizes="(max-width: 900px) 100vw, 820px"
              preload
            />
          ) : null}
        </header>
        {projectBacklinks.length > 0 ? (
          <Text as="p" className="blog-project-backlink">
            本项目所属：
            {projectBacklinks.map((project, index) => (
              <span key={project.slug}>
                {index > 0 ? "、" : null}
                <Link href={`/projects/${project.slug}`} color="accent">{project.title}</Link>
              </span>
            ))}
          </Text>
        ) : null}
        <MdxContent source={post.body} />
        <SeriesNav series={post.series ?? ""} prev={seriesPrev} next={seriesNext} />
        <ShareButtons title={post.title} url={url} />
        <PostNav prev={prevPost} next={nextPost} />
      </article>
      <RelatedPosts posts={related} />
    </ArticleLayout>
  );
}
