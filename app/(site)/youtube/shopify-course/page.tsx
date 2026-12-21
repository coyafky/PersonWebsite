import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getShopifyCourseNotes } from "@/modules/youtube/service";
import { buildUrl } from "@/lib/metadata";
import { SHOPIFY_COURSE_TOPICS } from "@/lib/youtube-albums";
import { NoteDirectory } from "@/components/youtube/note-directory";
export const metadata: Metadata = { title: "Shopify Course · 开发课程笔记", description: "整理 Shopify 平台、Claude Code、MCP、应用扩展、测试与部署课程，按章节查阅原始资料与学习路线。", alternates: { canonical: buildUrl("/youtube/shopify-course") } };
export default async function ShopifyCoursePage() {
  const preview = process.env.NODE_ENV === "development";
  const notes = await getShopifyCourseNotes(preview);
  const available = notes.filter(note => note.completeness === "available").length;
  return <div className="page-shell yt-page">
    <Link className="yt-back" href="/youtube">← YouTube 与课程笔记</Link>
    <header className="yt-hero yt-album-hero"><div><h1>Shopify Course<br /><span>开发课程笔记</span></h1><p className="yt-lead">把平台知识、AI 工具和交付流程连起来。</p><p>从第一个应用出发，逐步理解 API、主题、MCP 与扩展，再进入测试、国际化和部署。</p><a className="yt-primary-link" href="#directory">查看课程目录 ↓</a></div><aside><p>资料来源</p><strong>Tenten</strong><p>Shopify Dev MasterClass</p><span>课程网页整理 · 未提供视频链接</span><p>当前阶段</p><span>{preview ? `本地草稿预览 · ${notes.length} 节` : "专题筹备中 · 正文审核后开放"}</span></aside></header>
    {preview && <p className="yt-provenance">当前仅在开发环境预览草稿。{available} 节有正文，{notes.length - available} 节待补充。课程导出中的命令有格式损坏，尚未作为可直接执行的示例验收。</p>}
    <section className="yt-course-intro"><div><h2>先建立一张学习地图</h2><p>先准备环境与开发店，理解平台和数据接口，再把 AI 编程工具接入工作区。最后用测试和预览检查变更，分别处理服务部署、扩展发布与上架。</p>{preview && <Link href="/labs/drafts/2026-12-18-shopify-course-learning-map">阅读专题导读草稿 ↗</Link>}</div><Image src="/images/blog/2026-12-18-shopify-course-learning-map/cover.webp" alt="纸拼贴人物指向购物袋、页面和工具模块，表达 Shopify 开发学习主题" width={640} height={640} /></section>
    <section aria-labelledby="shopify-modules"><div className="yt-section-heading"><h2 id="shopify-modules">按模块学习</h2><p>八个模块与参考资源</p></div><div className="yt-topic-grid">{SHOPIFY_COURSE_TOPICS.map(topic => <section className="yt-topic" key={topic.id}><h3>{topic.title}</h3><p>{topic.description}</p>{preview && <ul>{notes.filter(note=>note.topic===topic.id).map(note=><li key={note.slug}><Link href={`/youtube/shopify-course/${note.slug}`}>{note.title}{note.completeness==="missing" ? "（待补正文）" : ""}</Link></li>)}</ul>}</section>)}</div></section>
    <NoteDirectory notes={notes.map(({slug,title,date,summary,topic,tags,order,completeness})=>({slug,title,date,summary,topic,tags,order,completeness}))} topics={SHOPIFY_COURSE_TOPICS} basePath="/youtube/shopify-course" course />
    {!preview && notes.length===0 && <p className="yt-provenance">课程资料正在整理。通过审核的正文会在此目录中开放。</p>}
  </div>;
}
