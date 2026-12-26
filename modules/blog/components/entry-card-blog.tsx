import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { ContentImage } from "@/components/content-image";

type EntryCardBlogProps = {
  href: string;
  title: string;
  summary: string;
  date: string;
  tags?: string[];
  cover?: string;
  coverAlt?: string;
};

export function EntryCardBlog({
  href,
  title,
  summary,
  date,
  tags = [],
  cover,
  coverAlt,
}: EntryCardBlogProps) {
  return (
    <article className="entry-card-blog">
      <Link
        href={href}
        className={`entry-card-blog-link${cover ? " entry-card-blog-link--with-cover" : ""}`}
        color="inherit"
        type="inherit"
      >
        {cover ? (
          <div className="entry-card-blog-cover">
            <ContentImage
              src={cover}
              alt={coverAlt ?? ""}
              sizes="(max-width: 700px) 144px, 190px"
            />
          </div>
        ) : null}
        <header className="entry-card-blog-header">
          <Text type="supporting" color="secondary" className="entry-card-blog-date">
            <time dateTime={date}>{date}</time>
          </Text>
          <Heading level={2} className="entry-card-blog-title">{title}</Heading>
        </header>
        <Text as="p" color="secondary" className="entry-card-blog-summary">
          {summary}
        </Text>
        <Text as="span" type="supporting" color="accent" className="entry-card-cta">
          阅读全文 →
        </Text>
      </Link>
      {tags.length > 0 ? (
        <ul className="entry-card-blog-tags tag-list" aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${encodeURIComponent(tag)}`} color="inherit" type="inherit">
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
