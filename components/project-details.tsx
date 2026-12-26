import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { BlogPost } from "@/lib/content";

const SUMMARY_MAX_LENGTH = 80;

function truncateSummary(summary: string) {
  const chars = Array.from(summary.trim());
  if (chars.length <= SUMMARY_MAX_LENGTH) {
    return chars.join("");
  }
  return `${chars.slice(0, SUMMARY_MAX_LENGTH).join("")}…`;
}

export function ProjectDetails({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="project-details" aria-label="实现细节">
      <Heading level={2}>实现细节</Heading>
      <ol className="project-details-list">
        {posts.map((post, index) => (
          <li className="project-details-item" key={post.slug}>
            <span className="project-details-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <article className="entry-card-blog">
              <Link href={`/blog/${post.slug}`} className="entry-card-blog-link" color="inherit" type="inherit">
                <header className="entry-card-blog-header">
                  <Text type="supporting" color="secondary" className="entry-card-blog-date">
                    <time dateTime={post.date}>{post.date}</time>
                  </Text>
                  <Heading level={3} className="entry-card-blog-title">{post.title}</Heading>
                </header>
                <Text as="p" color="secondary" className="entry-card-blog-summary">
                  {truncateSummary(post.summary)}
                </Text>
              </Link>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
