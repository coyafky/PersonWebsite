import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";

type RelatedItem = {
  title: string;
  slug: string;
  path: string;
  date: string;
};

export function getRelatedPosts(
  current: { slug: string; tags: string[]; path: string },
  allPosts: { title: string; slug: string; tags: string[]; date: string; path: string }[],
  max = 3,
): RelatedItem[] {
  return allPosts
    .filter((p) => p.slug !== current.slug || p.path !== current.path)
    .map((p) => {
      const shared = p.tags.filter((t) => current.tags.includes(t));
      return { ...p, score: shared.length };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score || b.date.localeCompare(a.date))
    .slice(0, max);
}

export function RelatedPosts({ posts }: { posts: RelatedItem[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="related-posts">
      <Heading level={3}>Related Posts</Heading>
      <div className="stack-list">
        {posts.map((post) => (
          <Card key={`${post.path}/${post.slug}`} padding={3} elevation="none">
            <Link
              href={`/${post.path}/${post.slug}`}
              className="related-item"
              color="inherit"
              type="inherit"
            >
              <span className="related-item-title">{post.title}</span>
              <Text type="supporting" color="secondary" className="related-item-date">
                {post.date}
              </Text>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
