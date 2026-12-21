import type { Metadata } from "next";
import Link from "next/link";
import { getGarryChenNotes } from "@/modules/youtube/service";
import { GARRY_CHEN_ALBUM, YOUTUBE_TOPICS } from "@/lib/youtube-albums";
import { buildUrl } from "@/lib/metadata";
import { NoteDirectory } from "@/components/youtube/note-directory";
export const metadata: Metadata = { title: GARRY_CHEN_ALBUM.title, description: GARRY_CHEN_ALBUM.description, alternates: { canonical: buildUrl("/youtube/garry-chen") }, openGraph: { title: GARRY_CHEN_ALBUM.title, description: GARRY_CHEN_ALBUM.description, type: "website", url: buildUrl("/youtube/garry-chen") } };
export default async function GarryChenPage() {
  const notes = await getGarryChenNotes();
  return <div className="page-shell yt-page">
    <Link className="yt-back" href="/youtube">← YouTube 学习笔记</Link>
    <header className="yt-hero yt-album-hero"><div><h1>Garry Chen<br /><span>AI 实践笔记</span></h1><p className="yt-lead">从一次提问，到一个能交付的工作流。</p><p>{GARRY_CHEN_ALBUM.description}</p><a className="yt-primary-link" href="#directory">浏览 {notes.length} 篇笔记 <span aria-hidden="true">↓</span></a></div><aside><p>来源频道</p><strong>Gary Chen AI</strong><p>视频记录日期</p><span>{notes.at(-1)?.date}<br />— {notes[0]?.date}</span><p>阅读方式</p><span>按主题探索，或按日期回看。</span></aside></header>
    <section aria-labelledby="topics-title"><div className="yt-section-heading"><h2 id="topics-title">先找一个感兴趣的问题</h2><p>六条主题阅读路径</p></div><div className="yt-topic-grid">{YOUTUBE_TOPICS.map(topic => {
      const items = notes.filter(note => note.topic === topic.id);
      return <section className="yt-topic" key={topic.id}><div><h3>{topic.title}</h3><span>{items.length} 篇</span></div><p>{topic.description}</p><ul>{items.slice(0, 2).map(note => <li key={note.slug}><Link href={`/youtube/garry-chen/${note.slug}`}>{note.title}</Link></li>)}</ul></section>;
    })}</div></section>
    <p className="yt-provenance">79 篇笔记已按站点规范精编，每篇整理核心判断、适用范围与实践建议。原笔记折叠保留，供核对案例、数字与评论。历史产品信息与财务数据尚未逐项独立核验。</p>
    <NoteDirectory notes={notes.map(({ slug, title, date, summary, topic, duration, tags }) => ({ slug, title, date, summary, topic, duration, tags }))} />
  </div>;
}
