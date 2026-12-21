import type { Metadata } from "next";
import Link from "next/link";
import { EntryCardBlog } from "@/components/entry-card-blog";
import { CollectionList } from "@/components/collection-list";
import { getBlogPosts } from "@/lib/content";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Facebook 海外营销",
  description: "从品牌门面、内容和社群，到 Messenger 线索、Meta Ads Manager 与广告优化的 Facebook 海外营销课程专辑。",
  alternates: { canonical: buildUrl("/facebook-marketing") },
};

export default async function FacebookMarketingPage() {
  const preview = process.env.NODE_ENV === "development";
  const posts = (await getBlogPosts(preview))
    .filter((post) => post.series === "Facebook 海外营销")
    .sort((a, b) => (a.seriesOrder ?? 99) - (b.seriesOrder ?? 99));
  const lessons = posts.filter((post) => (post.seriesOrder ?? 0) > 0);
  return (
    <div className="page-shell facebook-album-page">
      <Link className="facebook-album-back" href="/blog">← 返回写作</Link>
      <CollectionList
        title="Facebook 海外营销"
        eyebrow="FACEBOOK / OVERSEAS MARKETING"
        description="从可信的品牌门面开始，把内容、社群、消息和广告连成一条可以复盘的海外获客流程。"
      >
        <section className="facebook-album-hero" aria-labelledby="facebook-album-heading">
          <div>
            <span className="facebook-album-kicker">7 LESSONS · B2C + B2B</span>
            <h2 id="facebook-album-heading">先把系统搭好，再购买流量</h2>
            <p>这组课程覆盖账号与 Page、内容支柱、社群自然增长、Messenger 线索、Meta Ads Manager 和广告优化。每一课都保留饰品 B2C 与轮毂 B2B 的不同判断。</p>
          </div>
          <div className="facebook-album-stamp" aria-hidden="true"><span>FB</span><b>OVERSEAS<br />MARKETING</b></div>
        </section>
        {preview ? <p className="facebook-album-preview">本地草稿预览 · {lessons.length} 节课程 + 1 篇专辑导读。生产环境会在文章改为 published 后显示正文。</p> : null}
        <section className="facebook-album-directory" aria-labelledby="facebook-lessons-heading">
          <div className="facebook-album-section-heading"><div><span className="facebook-album-kicker">COURSE DIRECTORY</span><h2 id="facebook-lessons-heading">按课程顺序阅读</h2></div><span>{preview ? `${lessons.length} / 7 lessons` : "7 节课程待发布"}</span></div>
          <div className="facebook-album-grid">
            {lessons.map((post) => <EntryCardBlog key={post.slug} href={`/blog/${post.slug}`} title={post.title} summary={post.summary} date={`第 ${post.seriesOrder} 课`} tags={post.tags} />)}
          </div>
        </section>
      </CollectionList>
    </div>
  );
}
