import Link from "next/link";
import { CollectionList } from "@/components/collection-list";
import { EntryCardNote } from "@/components/entry-card-note";
import { getNoteCollections, type NoteKind } from "@/lib/content";
import { getDomainSummaries } from "@/lib/content/domains";

export const metadata = {
  title: "学习笔记",
  description:
    "Study notes in one place — topics, books, and video courses, each collected under its own index.",
};

/** kind → 卡片上的标记文字。 */
const KIND_LABEL: Record<NoteKind, string> = {
  topic: "主题",
  book: "阅读",
  course: "课程",
};

export default async function NotesPage() {
  const [collections, domains] = await Promise.all([
    getNoteCollections(),
    getDomainSummaries(),
  ]);
  // 只显示真的有内容的领域；空领域不渲染，避免一排空架子（规格第 4.1 节）。
  const activeDomains = domains.filter((domain) => domain.count > 0);

  return (
    <div className="page-shell">
      {activeDomains.length > 0 ? (
        <section className="domain-index" aria-labelledby="domain-index-title">
          <div className="domain-index-head">
            <h2 id="domain-index-title">按方向浏览</h2>
            <p>同一份笔记可以属于多个方向，不复制内容。</p>
          </div>
          <ul className="domain-index-list">
            {activeDomains.map((domain) => (
              <li key={domain.slug}>
                <Link href={`/topics/${domain.slug}`} className="domain-chip">
                  <span className="domain-chip-label">{domain.label}</span>
                  <span className="domain-chip-count">{domain.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <CollectionList
        title="学习笔记"
        eyebrow="NOTES / LEARNING IN PUBLIC"
        description={`${collections.length} 个学习集合，整理主题研究、阅读和课程实践。`}
      >
        {collections.length === 0 ? (
          <p className="empty-state">尚无集合。开始记录第一个 →</p>
        ) : (
          <div className="entry-card-note-grid">
            {collections.map((collection) => (
              <EntryCardNote
                key={`${collection.kind}/${collection.collection}`}
                href={`/notes/${collection.collection}`}
                kindLabel={KIND_LABEL[collection.kind]}
                title={collection.title}
                meta={collection.genre ?? collection.platform}
                byline={collection.author ?? collection.instructor}
                summary={collection.summary}
                noteCount={collection.noteCount}
              />
            ))}
          </div>
        )}
      </CollectionList>
    </div>
  );
}
