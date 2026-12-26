import type { Metadata } from "next";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { CollectionList } from "@/components/collection-list";
import { getGalleryPosts } from "@/lib/content";
import { toGalleryListItem } from "@/lib/gallery-view-model";
import { buildUrl } from "@/lib/metadata";
import { ContentImage } from "@/components/content-image";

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
        description="AI 视觉创作与实验。点开任意一件，查看成品图与它的完整提示词。"
        emptyLabel="No gallery items yet."
      >
        <div className="gallery-list-grid">
          {items.map((item, index) => (
            <Card className="gallery-list-card" key={item.slug} padding={0}>
              <Link className="gallery-list-link" href={`/gallery/${item.slug}`} color="inherit" type="inherit">
                <ContentImage
                  src={item.cover}
                  alt={item.title}
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 280px"
                  preload={index === 0}
                />
                <div className="gallery-list-body">
                  <Heading level={2}>{item.title}</Heading>
                  <Text as="p" type="supporting" color="secondary" className="gallery-list-meta">
                    <span>{item.model}</span>
                    {item.outputCount > 1 ? (
                      <span>{item.outputCount} 张</span>
                    ) : null}
                  </Text>
                  <span className="gallery-list-cta">
                    查看提示词 <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </CollectionList>
    </div>
  );
}
