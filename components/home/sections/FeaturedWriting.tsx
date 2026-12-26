import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { SectionHeading } from "../section-heading";
import type { FeaturedPost } from "@/lib/home-types";

export function FeaturedWriting({ posts }: { posts: FeaturedPost[] }) {
  const [lead, ...rest] = posts;

  return (
    <section className="home-section" aria-labelledby="home-writing-title">
      <SectionHeading
        id="home-writing-title"
        title="值得深入阅读"
        action={{ href: "/blog", label: "所有写作" }}
      />

      {!lead ? (
        <Text as="p" color="secondary" className="home-empty-title">暂时没有公开文章。</Text>
      ) : (
        <div className="home-writing">
          <Card className="home-writing-lead" padding={4}>
            <Text as="p" type="supporting" color="secondary" className="home-writing-meta">
              <time dateTime={lead.date}>{lead.date}</time>
              {lead.readingTime ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {lead.readingTime}
                </>
              ) : null}
            </Text>
            <Heading level={3}>
              <Link href={`/blog/${lead.slug}`} color="inherit" type="inherit">
                {lead.title}
              </Link>
            </Heading>
            <Text as="p" color="secondary" className="home-writing-summary">
              {lead.summary}
            </Text>
            {lead.tags.length ? (
              <ul className="home-writing-tags" aria-label="标签">
                {lead.tags.slice(0, 4).map((tag) => (
                  <li key={tag}>
                    <Link href={`/tags/${encodeURIComponent(tag)}`} color="inherit" type="inherit">
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </Card>

          {rest.length ? (
            <ul className="home-writing-list">
              {rest.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} color="inherit" type="inherit">
                    <Text type="supporting" color="secondary">
                      <time dateTime={post.date}>{post.date}</time>
                    </Text>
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
