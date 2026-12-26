import { Card } from "@astryxdesign/core/Card";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";

type PostNavPost = {
  title: string;
  slug: string;
  date: string;
};

type PostNavProps = {
  prev: PostNavPost | null | undefined;
  next: PostNavPost | null | undefined;
};

export function PostNav({ prev, next }: PostNavProps) {
  if (!prev && !next) return null;

  return (
    <nav className="post-nav" aria-label="前后篇导航">
      {prev ? (
        <Card className="post-nav__card post-nav__card--prev" padding={3}>
          <Link href={`/blog/${prev.slug}`} color="inherit" type="inherit">
            <Text type="supporting" color="secondary" className="post-nav__direction">
              ← 上一篇
            </Text>
            <span className="post-nav__title">{prev.title}</span>
            <Text type="supporting" color="secondary" className="post-nav__date">
              {prev.date}
            </Text>
          </Link>
        </Card>
      ) : (
        <span className="post-nav__placeholder" aria-hidden="true" />
      )}
      {next ? (
        <Card className="post-nav__card post-nav__card--next" padding={3}>
          <Link href={`/blog/${next.slug}`} color="inherit" type="inherit">
            <Text type="supporting" color="secondary" className="post-nav__direction">
              下一篇 →
            </Text>
            <span className="post-nav__title">{next.title}</span>
            <Text type="supporting" color="secondary" className="post-nav__date">
              {next.date}
            </Text>
          </Link>
        </Card>
      ) : (
        <span className="post-nav__placeholder" aria-hidden="true" />
      )}
    </nav>
  );
}
