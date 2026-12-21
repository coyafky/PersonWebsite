import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TagSections } from "@/modules/tags/components/tag-sections";
import { getAllTags, getContentByTag } from "@/lib/content";

type TagPageProps = {
  params: Promise<{ tag: string }>;
};

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((item) => ({ tag: item.tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `#${tag}`,
    description: `Content tagged with "${tag}"`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const { items, totalByKind } = await getContentByTag(tag);

  const totalHits = Object.values(totalByKind).reduce((sum, n) => sum + n, 0);
  if (totalHits === 0) {
    notFound();
  }

  const collectionCount = Object.values(totalByKind).filter((n) => n > 0).length;

  return (
    <div className="page-shell narrow">
      <header className="page-header">
        <h1>#{tag}</h1>
        <p>
          {totalHits} {totalHits === 1 ? "item" : "items"} across {collectionCount}{" "}
          {collectionCount === 1 ? "collection" : "collections"}
        </p>
      </header>
      <TagSections items={items} totalByKind={totalByKind} />
    </div>
  );
}
