import type { Metadata } from "next";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { CollectionList } from "@/components/collection-list";
import { getBlogColumns } from "@/modules/blog";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "专栏",
  description:
    "按主题聚类的博客文章。每个专栏是一个标签下的全部写作，只收已发布的博客，不混入笔记与项目。",
  alternates: { canonical: buildUrl("/columns") },
};

/**
 * 专栏索引。
 *
 * 数据源只有 `getBlogColumns()`（只读已发布博客），所以这里列出的每个专栏
 * 点进去必然至少有一篇博客 —— 不产生空壳页。
 */
export default async function ColumnsPage() {
  const columns = await getBlogColumns();
  const totalPosts = columns.reduce((sum, column) => sum + column.count, 0);

  return (
    <div className="page-shell">
      <Text as="p"><Link href="/youtube" color="accent">YouTube 学习笔记 · 按博主和主题阅读视频笔记 →</Link></Text>
      <CollectionList
        title="专栏"
        description={`按主题阅读。${columns.length} 个专栏，收录 ${totalPosts} 篇已发布文章（一篇可属于多个专栏）。`}
        emptyLabel="暂无专栏。发布带标签的文章后，这里会自动出现。"
      >
        <div className="columns-index">
          {columns.map((column) => (
            <Link
              key={column.tag}
              href={`/columns/${encodeURIComponent(column.tag)}`}
              className="columns-index-item"
              color="inherit"
              type="inherit"
            >
              <span className="columns-index-name">{column.tag}</span>
              <span className="columns-index-count">{column.count}</span>
              <span className="columns-index-date">{column.latestDate}</span>
            </Link>
          ))}
        </div>
      </CollectionList>
    </div>
  );
}
