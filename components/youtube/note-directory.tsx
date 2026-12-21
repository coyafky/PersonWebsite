"use client";

import Link from "next/link";
import { useState } from "react";
import { YOUTUBE_TOPICS } from "@/lib/youtube-albums";

export type YoutubeNoteSummary = { slug: string; title: string; date: string; summary: string; topic: string; duration?: string; tags: string[]; order?: number; completeness?: string };

export function NoteDirectory({ notes, topics = YOUTUBE_TOPICS, basePath = "/youtube/garry-chen", course = false }: { notes: YoutubeNoteSummary[]; topics?: readonly { id: string; title: string }[]; basePath?: string; course?: boolean }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [order, setOrder] = useState(course ? "course" : "newest");
  const needle = query.trim().toLocaleLowerCase();
  const visible = notes.filter(note => (topic === "all" || note.topic === topic)
    && `${note.title} ${note.summary} ${note.tags.join(" ")}`.toLocaleLowerCase().includes(needle));
  if (order === "oldest") visible.reverse();

  return (
    <section id="directory" className="yt-directory" aria-labelledby="directory-title">
      <div className="yt-section-heading"><h2 id="directory-title">全部笔记</h2><p role="status" aria-live="polite">显示 {visible.length} / {notes.length} 篇</p></div>
      <div className="yt-controls">
        <label className="yt-search">搜索笔记<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索主题、工具或关键词" /></label>
        <label>阅读主题<select value={topic} onChange={event => setTopic(event.target.value)}><option value="all">全部主题</option>{topics.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
        <label>排列顺序<select value={order} onChange={event => setOrder(event.target.value)}>{course ? <><option value="course">按课程顺序</option><option value="oldest">按课程倒序</option></> : <><option value="newest">日期从新到旧</option><option value="oldest">日期从旧到新</option></>}</select></label>
      </div>
      <ol className="yt-note-list">
        {visible.map(note => <li key={note.slug}>
          {course ? <span className="yt-chapter-number">第 {note.order} 节</span> : <time dateTime={note.date}>{note.date}</time>}
          <div><p className="yt-note-topic">{topics.find(item => item.id === note.topic)?.title}{note.duration ? ` · 视频 ${note.duration}` : ""}{note.completeness === "missing" ? " · 正文待补充" : ""}</p><h3><Link href={`${basePath}/${note.slug}`}>{note.title}</Link></h3><p>{note.summary}</p></div>
          <Link className="yt-read" href={`${basePath}/${note.slug}`} aria-label={`阅读 ${note.title}`}>{note.completeness === "missing" ? "详情" : "阅读"} <span aria-hidden="true">↗</span></Link>
        </li>)}
      </ol>
      {visible.length === 0 && <div className="yt-empty"><h3>没有匹配的笔记</h3><p>试试更短的关键词，或切换到全部主题。</p><button type="button" onClick={() => { setQuery(""); setTopic("all"); }}>清除筛选</button></div>}
    </section>
  );
}
