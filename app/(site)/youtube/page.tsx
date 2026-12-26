import type { Metadata } from "next";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { getGarryChenNotes } from "@/modules/youtube/service";
import { buildUrl } from "@/lib/metadata";
export const metadata: Metadata = { title: "YouTube 学习笔记", description: "按创作者和主题阅读 YouTube 视频整理笔记，追溯原视频，在阅读中建立自己的理解。", alternates: { canonical: buildUrl("/youtube") } };
export default async function YoutubePage() {
  const notes = await getGarryChenNotes();
  return <div className="page-shell yt-page">
    <header className="yt-hero"><Heading level={1}>YouTube 与课程笔记</Heading><Text as="p" color="secondary" className="yt-lead">把看过的视频和课程，整理成可以继续思考的笔记。</Text><Text as="p" color="secondary">按博主或课程建立专辑，按主题找到问题。每篇标明材料来源与整理边界。</Text></header>
    <section aria-labelledby="creators-heading"><div className="yt-section-heading"><h2 id="creators-heading">学习专辑</h2><p>1 个创作者专辑 · 1 个课程专题</p></div>
      <Link className="yt-album-feature" href="/youtube/garry-chen" color="inherit" type="inherit"><div className="yt-monogram" aria-hidden="true">GC</div><div><h3>Garry Chen</h3><p>来源频道 · Gary Chen AI</p><p>理解模型、组织 Agent 工作流、完成工程交付，持续观察 AI 怎样进入实际工作。</p><span>{notes.length} 篇笔记 · 6 个主题 · {notes.at(-1)?.date} — {notes[0]?.date}</span></div><span className="yt-album-enter">进入专辑 ↗</span></Link>
      <Link className="yt-album-feature" href="/youtube/shopify-course" color="inherit" type="inherit"><div className="yt-monogram" aria-hidden="true">SC</div><div><h3>Shopify Course</h3><p>课程来源 · Tenten Shopify Dev MasterClass</p><p>从平台、API、主题到 MCP、应用扩展、测试和部署，按学习顺序组织开发资料。</p><span>41 份课程资料 · 草稿整理中 · 16 节正文待补充</span></div><span className="yt-album-enter">进入专题 ↗</span></Link>
    </section><p className="yt-provenance">视频笔记和网页课程分别标明来源。未附视频的课程不标为视频转录，逐字稿按实际材料收录。</p>
  </div>;
}
