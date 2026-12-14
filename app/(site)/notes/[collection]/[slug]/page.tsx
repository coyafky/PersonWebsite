import { permanentRedirect } from "next/navigation";
import { getContentBySlug } from "@/lib/content";

type NoteDetailPageProps = {
  params: Promise<{ collection: string; slug: string }>;
};

/**
 * /notes/[collection]/[slug] 已收敛（2026-12-13）。
 *
 * 笔记内容整体归档，但旧链接不该一律死掉：如果 slug 恰好对应一篇
 * 已发布的博客（历史上有过笔记与博客同名的迁移），就 308 到那篇博客；
 * 否则退回专栏索引。
 *
 * 刻意不 404：这条路径每天都有旧链接进来，404 会让权重白丢。
 */
export default async function NoteDetailRedirect({ params }: NoteDetailPageProps) {
  const { slug } = await params;
  const post = await getContentBySlug("blog", slug);

  if (post) {
    permanentRedirect(`/blog/${post.slug}`);
  }

  permanentRedirect("/columns");
}
