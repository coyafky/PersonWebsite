import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { CollectionList } from "@/components/collection-list";
import { getBlogPosts } from "@/modules/blog";

export const metadata = {
  title: "Timeline · Personal Website",
  description: "All blog posts in a single timeline.",
};

export default async function TimelinePage() {
  const posts = await getBlogPosts();

  return (
    <div className="page-shell">
      <CollectionList
        title="Timeline"
        description={`${posts.length} ${posts.length === 1 ? "post" : "posts"} in reverse chronological order.`}
      >
        {posts.length === 0 ? (
          <Text as="p" color="secondary" className="empty-state">尚无文章。</Text>
        ) : (
          <ol className="timeline">
            {posts.map((post) => (
              <li key={post.slug} className="timeline-item">
                <div className="timeline-marker" aria-hidden />
                <article className="timeline-card">
                  <Text type="supporting" color="secondary" className="timeline-date"><time dateTime={post.date}>{post.date}</time></Text>
                  <Heading level={2} className="timeline-title">
                    <Link href={`/blog/${post.slug}`} color="inherit" type="inherit">{post.title}</Link>
                  </Heading>
                  <Text as="p" color="secondary" className="timeline-summary">{post.summary}</Text>
                  {post.tags && post.tags.length > 0 ? (
                    <ul className="timeline-tags" aria-label="Tags">
                      {post.tags.map((tag) => (
                        <li key={tag}>
                          <Link href={`/tags/${encodeURIComponent(tag)}`} color="inherit" type="inherit">{tag}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        )}
      </CollectionList>
    </div>
  );
}
