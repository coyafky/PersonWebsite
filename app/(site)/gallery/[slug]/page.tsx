import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryEntry } from "@/components/gallery/GalleryEntry";
import { getGalleryPostBySlug, getGalleryPosts } from "@/lib/content";
import { toGalleryEntryView } from "@/lib/gallery-view-model";
import { buildUrl } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

/** 21 篇全部构建期预生成，沿用现有 SSG 架构。 */
export async function generateStaticParams() {
  const posts = await getGalleryPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getGalleryPostBySlug(slug);
  if (!post) return { title: "作品未找到" };

  const description =
    post.fullPrompt ?? post.prompt ?? post.title;
  const url = buildUrl(`/gallery/${post.slug}`);

  return {
    title: post.title,
    description: description.slice(0, 160),
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: description.slice(0, 160),
      url,
      type: "article",
      images: post.image ? [{ url: post.image }] : undefined,
    },
  };
}

export default async function GalleryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getGalleryPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="page-shell">
      <GalleryEntry entry={toGalleryEntryView(post)} />
    </div>
  );
}
