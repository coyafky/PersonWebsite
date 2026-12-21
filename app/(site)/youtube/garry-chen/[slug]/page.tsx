import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGarryChenNotes } from "@/modules/youtube/service";
import { articleMetadata, buildUrl } from "@/lib/metadata";
import { MdxContent } from "@/components/mdx-content";
import { ArticleLayout } from "@/components/article-layout";
import { extractHeadings } from "@/lib/content/headings";
import { readingTimeLabel } from "@/lib/reading-time";
import { YOUTUBE_TOPICS } from "@/lib/youtube-albums";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export async function generateStaticParams() { return (await getGarryChenNotes()).map(note => ({ slug: note.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = (await getGarryChenNotes()).find(note => note.slug === slug);
  return note ? { ...articleMetadata({ ...note, path: "youtube/garry-chen" }), alternates: { canonical: buildUrl(`/youtube/garry-chen/${slug}`) } } : {};
}
export default async function YoutubeNotePage({ params }: Props) {
  const { slug } = await params;
  const notes = await getGarryChenNotes();
  const note = notes.find(note => note.slug === slug);
  if (!note) notFound();
  const index = notes.findIndex(item => item.slug === slug);
  return <ArticleLayout headings={extractHeadings(note.body)}><article className="article-shell yt-article">
    <Link className="yt-back" href="/youtube/garry-chen">← Garry Chen 专辑</Link>
    <header className="article-header"><span>{note.date} · {YOUTUBE_TOPICS.find(topic => topic.id === note.topic)?.title} · {readingTimeLabel(note.body)}</span><h1>{note.title}</h1><p>来源频道 {note.channel} · {note.duration ? `视频 ${note.duration} · ` : ""}视频整理笔记</p><a className="yt-primary-link" href={note.sourceUrl} target="_blank" rel="noopener noreferrer">观看原视频 ↗</a></header>
    <aside className="yt-provenance">本文已按站点规范重新精编，整理核心判断、适用范围与实践建议，原笔记在文末折叠保留。对照区的第一人称沿用原笔记视角。历史产品信息、数字与事件尚未逐项独立核验，请结合原视频阅读。</aside>
    <MdxContent source={note.body} />
    <nav className="yt-post-nav" aria-label="专辑相邻笔记">{[notes[index + 1], notes[index - 1]].map((item, i) => item ? <Link key={item.slug} href={`/youtube/garry-chen/${item.slug}`}><span>{i === 0 ? "较早一篇" : "较新一篇"}</span>{item.title}</Link> : <span key={i} />)}</nav>
    <Link className="yt-back" href="/youtube/garry-chen#directory">返回全部笔记 ↑</Link>
  </article></ArticleLayout>;
}
