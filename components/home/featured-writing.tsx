import Link from "next/link";
import { SectionHeading } from "./section-heading";

export type FeaturedPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime?: string;
};

/**
 * H06 — Writing
 *
 * 规格要求：与 Latest Activity 角色不同 —— 这里放「值得深入读」的精选，
 * 不是按日期再排一遍最新。精选由数据/配置驱动，不硬编码长文案在 JSX。
 * 布局用「一主两辅」的编辑式排布，避免与活动区同构。
 */
export function FeaturedWriting({ posts }: { posts: FeaturedPost[] }) {
  const [lead, ...rest] = posts;

  return (
    <section className="home-section" aria-labelledby="home-writing-title">
      <SectionHeading
        id="home-writing-title"
        kicker="WRITING"
        title="值得深入阅读"
        note="技术决策、工作流设计与踩过的坑，都留在文章里。"
        action={{ href: "/blog", label: "所有写作" }}
      />

      {!lead ? (
        <p className="home-empty-title">暂时没有公开文章。</p>
      ) : (
        <div className="home-writing">
          <article className="home-writing-lead">
            <p className="home-writing-meta">
              <time dateTime={lead.date}>{lead.date}</time>
              {lead.readingTime ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {lead.readingTime}
                </>
              ) : null}
            </p>
            <h3>
              <Link href={`/blog/${lead.slug}`}>{lead.title}</Link>
            </h3>
            <p className="home-writing-summary">{lead.summary}</p>
            {lead.tags.length ? (
              <ul className="home-writing-tags" aria-label="标签">
                {lead.tags.slice(0, 4).map((tag) => (
                  <li key={tag}>
                    <Link href={`/tags/${encodeURIComponent(tag)}`}>{tag}</Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>

          {rest.length ? (
            <ul className="home-writing-list">
              {rest.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>
                    <time dateTime={post.date}>{post.date}</time>
                    <span className="home-writing-item-title">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}
    </section>
  );
}
