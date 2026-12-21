import type { Metadata } from "next";
import Link from "next/link";
import { CollectionList } from "@/components/collection-list";
import { EntryCardBlog } from "@/components/entry-card-blog";
import { getBlogPosts } from "@/lib/content";
import { buildUrl } from "@/lib/metadata";
import { INTERNATIONAL_TRADE_TOOLS } from "@/lib/international-trade-tools";

export const metadata: Metadata = {
  title: "外贸专栏",
  description:
    "外贸与跨境业务工作台，汇集市场判断、客户开发、询盘报价、订单交付、AI 工作流和常用工具入口。",
  alternates: { canonical: buildUrl("/international-trade") },
};

const APPLICATIONS = [
  {
    name: "外贸 + AI 笔记",
    label: "业务全链路",
    description: "从市场情报、客户开发、询盘和报价，到订单、单证、复购与 AI 治理。",
    href: "/blog/2026-12-19-ai-foreign-trade-guide",
    action: "阅读学习地图",
  },
  {
    name: "Alibaba 国际站",
    label: "B2B 平台运营",
    description: "把关键词、产品发布、详情页、询盘和店铺数据串成一条平台运营路径。",
    href: "/blog/2026-12-18-alibaba-international-station-traffic",
    action: "查看运营笔记",
  },
  {
    name: "Facebook 海外营销",
    label: "社媒与广告",
    description: "从品牌门面、内容支柱和社群，到 Messenger 线索与 Meta Ads 优化。",
    href: "/facebook-marketing",
    action: "进入课程专辑",
  },
  {
    name: "Shopify Course",
    label: "独立站与电商",
    description: "从 Shopify 平台架构、应用开发和 Hydrogen，到 MCP、扩展与运营自动化。",
    href: "/youtube/shopify-course",
    action: "进入课程笔记",
  },
] as const;

export default async function InternationalTradePage() {
  const preview = process.env.NODE_ENV === "development";
  const posts = (await getBlogPosts(preview))
    .filter((post) => post.domains.includes("international-trade"))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="page-shell international-trade-page">
      <Link className="international-trade-back" href="/columns">
        ← 返回专栏索引
      </Link>
      <CollectionList
        title="外贸专栏"
        eyebrow="INTERNATIONAL TRADE / WORKBENCH"
        description="把外贸工作拆成可以学习、复盘和调用的模块。这里放博客、应用集合，以及我会反复使用的官方工具入口。"
      >
        <div className="international-trade-content">
          <section className="international-trade-hero" aria-labelledby="international-trade-heading">
            <div>
              <span className="international-trade-kicker">FROM MARKET SIGNALS TO DELIVERY</span>
              <h2 id="international-trade-heading">把每一次外贸判断，留下可以复用的证据。</h2>
              <p>
                先理解市场和客户，再处理询盘、报价、谈判、订单与交付。AI 用来整理信息、检查字段和提示异常，关键承诺仍由负责人确认。
              </p>
            </div>
            <dl className="international-trade-stats">
              <div><dt>博客与笔记</dt><dd>{preview ? `${posts.length} 篇` : "已发布内容"}</dd></div>
              <div><dt>应用集合</dt><dd>{APPLICATIONS.length} 组</dd></div>
              <div><dt>官方工具</dt><dd>{INTERNATIONAL_TRADE_TOOLS.length} 个</dd></div>
            </dl>
          </section>

          {preview ? (
            <p className="international-trade-preview">
              本地预览会显示外贸领域的草稿。生产环境只显示 status 为 published 的文章。
            </p>
          ) : null}

          <section className="international-trade-section" aria-labelledby="trade-blog-heading">
            <div className="international-trade-section-heading">
              <div>
                <span className="international-trade-kicker">BLOG / NOTES</span>
                <h2 id="trade-blog-heading">从业务问题开始读</h2>
              </div>
              <Link href="/blog">查看全部写作</Link>
            </div>
            {posts.length > 0 ? (
              <div className="international-trade-blog-grid">
                {posts.map((post) => (
                  <EntryCardBlog
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    title={post.title}
                    summary={post.summary}
                    date={post.date}
                    tags={post.tags}
                    cover={post.cover}
                    coverAlt={post.coverAlt}
                  />
                ))}
              </div>
            ) : (
              <p className="international-trade-empty">外贸博客正在整理中，发布第一篇文章后会出现在这里。</p>
            )}
          </section>

          <section className="international-trade-section" aria-labelledby="trade-applications-heading">
            <div className="international-trade-section-heading">
              <div>
                <span className="international-trade-kicker">APPLICATIONS / COLLECTIONS</span>
                <h2 id="trade-applications-heading">应用集合</h2>
              </div>
              <span>按工作场景进入</span>
            </div>
            <div className="international-trade-application-grid">
              {APPLICATIONS.map((application) => (
                <Link className="international-trade-application-card" href={application.href} key={application.href}>
                  <span className="international-trade-card-label">{application.label}</span>
                  <h3>{application.name}</h3>
                  <p>{application.description}</p>
                  <span className="international-trade-card-action">{application.action} <span aria-hidden="true">↗</span></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="international-trade-section" aria-labelledby="trade-tools-heading">
            <div className="international-trade-section-heading">
              <div>
                <span className="international-trade-kicker">TOOLS / OFFICIAL LINKS</span>
                <h2 id="trade-tools-heading">常用外部工具</h2>
              </div>
              <span>打开官方入口</span>
            </div>
            <div className="international-trade-tools-grid">
              {INTERNATIONAL_TRADE_TOOLS.map((tool) => (
                <a className="international-trade-tool-card" href={tool.href} key={tool.href} target="_blank" rel="noopener noreferrer">
                  <span className="international-trade-card-label">{tool.category}</span>
                  <h3>{tool.name} <span aria-hidden="true">↗</span></h3>
                  <p>{tool.description}</p>
                  <small>{tool.sourceLabel}</small>
                </a>
              ))}
            </div>
            <p className="international-trade-note">外部平台的功能、地区可用性和政策会变化，使用前请以对应官方页面为准。</p>
          </section>
        </div>
      </CollectionList>
    </div>
  );
}
