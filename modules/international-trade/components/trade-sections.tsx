import Link from "next/link";
import { EntryCardBlog, type getBlogPosts } from "@/modules/blog";
import { INTERNATIONAL_TRADE_TOOLS } from "@/lib/international-trade-tools";
import { INTERNATIONAL_TRADE_APPLICATIONS } from "@/modules/international-trade/content";

type TradePost = Awaited<ReturnType<typeof getBlogPosts>>[number];

type TradeSectionsProps = {
  posts: TradePost[];
  preview: boolean;
};

export function TradeSections({ posts, preview }: TradeSectionsProps) {
  return (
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
          <div><dt>应用集合</dt><dd>{INTERNATIONAL_TRADE_APPLICATIONS.length} 组</dd></div>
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
          {INTERNATIONAL_TRADE_APPLICATIONS.map((application) => (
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
  );
}
