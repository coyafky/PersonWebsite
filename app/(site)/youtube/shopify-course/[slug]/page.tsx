import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getShopifyCourseNotes } from "@/modules/youtube/service";
import { articleMetadata, buildUrl } from "@/lib/metadata";
import { ArticleLayout } from "@/components/article-layout";
import { MdxContent } from "@/components/mdx-content";
import { extractHeadings } from "@/lib/content/headings";
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const note=(await getShopifyCourseNotes(process.env.NODE_ENV==="development")).find(note=>note.slug===slug);
 if(!note)return {};
 return {...articleMetadata({...note,path:"youtube/shopify-course"}),alternates:{canonical:buildUrl(`/youtube/shopify-course/${slug}`)},robots:note.status==="draft"?{index:false,follow:false}:undefined};
}
export default async function ShopifyLesson({params}:Props){
 const {slug}=await params;const notes=await getShopifyCourseNotes(process.env.NODE_ENV==="development");const note=notes.find(note=>note.slug===slug);if(!note)notFound();const index=notes.findIndex(item=>item.slug===slug);
 return <ArticleLayout headings={extractHeadings(note.body)}><article className="article-shell yt-article"><Link className="yt-back" href="/youtube/shopify-course">← Shopify Course</Link><header className="article-header"><span>第 {note.order} 节 · {note.status==="draft"?"草稿预览":"课程笔记"}{note.completeness==="missing"?" · 正文待补充":""}</span><h1>{note.title}</h1><p>来源 Tenten · Shopify Dev MasterClass</p><a href={note.sourceUrl} className="yt-primary-link" target="_blank" rel="noopener noreferrer">查看课程来源 ↗</a></header><MdxContent source={note.body}/><nav className="yt-post-nav" aria-label="课程相邻章节">{[notes[index-1],notes[index+1]].map((item,i)=>item?<Link key={item.slug} href={`/youtube/shopify-course/${item.slug}`}><span>{i===0?"上一节":"下一节"}</span>{item.title}</Link>:<span key={i}/>)}</nav></article></ArticleLayout>;
}
