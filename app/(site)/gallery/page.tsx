import type { Metadata } from "next";
import Link from "next/link";
import { CollectionList } from "@/components/collection-list";
import { getGalleryPosts } from "@/lib/content";
import { toGalleryListItem } from "@/lib/gallery-view-model";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "视觉作品",
  description: "AI 生图作品集 — 每张图附完整提示词",
  alternates: { canonical: buildUrl("/gallery") },
};

/**
 * 列表页：网格 + 链接。
 *
 * 与旧版的差别：不再有「点击原地展开提示词」，提示词移到独立详情页
 * `/gallery/[slug]`，这样每条都有可分享、可被检索的 URL。
 */
export default async function GalleryPage() {
  const posts = await getGalleryPosts();
  const items = posts.map(toGalleryListItem);

  return (
    <div className="page-shell">
      <CollectionList
        title="视觉作品"
        eyebrow="GALLERY / VISUAL EXPLORATIONS"
        description="AI 视觉创作与实验。点开任意一件，查看成品图与它的完整提示词。"
        emptyLabel="No gallery items yet."
      >
        <div className="gallery-list-grid">
          {items.map((item) => (
            <article className="gallery-list-card" key={item.slug}>
              <Link className="gallery-list-link" href={`/gallery/${item.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.cover}
                  alt={item.title}
                  loading="lazy"
                  width={item.ratio ? Math.round(400 * item.ratio) : undefined}
                  height={item.ratio ? 400 : undefined}
                  style={item.ratio ? { aspectRatio: String(item.ratio) } : undefined}
                />
                <div className="gallery-list-body">
                  <h2>{item.title}</h2>
                  <p className="gallery-list-meta">
                    <span>{item.model}</span>
                    {item.outputCount > 1 ? (
                      <span>{item.outputCount} 张</span>
                    ) : null}
                  </p>
                  <span className="gallery-list-cta">
                    查看提示词 <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </CollectionList>
    </div>
  );
}
