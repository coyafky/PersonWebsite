import { Card } from "@astryxdesign/core/Card";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";

type NotePostStub = {
  slug: string;
  title: string;
  summary?: string;
};

type EntryCardNoteProps = {
  href: string;
  title: string;
  kindLabel?: string;
  meta?: string;
  byline?: string;
  summary?: string;
  noteCount?: number;
  posts?: NotePostStub[];
};

export function EntryCardNote({
  href,
  title,
  kindLabel,
  meta,
  byline,
  summary,
  noteCount,
  posts,
}: EntryCardNoteProps) {
  if (posts) {
    return (
      <Card className="entry-card-note-fold" padding={4}>
        <Collapsible
          defaultIsOpen={false}
          trigger={
            <span className="entry-card-note-fold-summary">
              <Heading level={3} className="entry-card-note-fold-topic">
                {title}
              </Heading>
              <Text type="supporting" color="secondary" className="entry-card-note-fold-count">
                {posts.length} {posts.length === 1 ? "post" : "posts"}
              </Text>
            </span>
          }
        >
          {summary ? (
            <Text as="p" color="secondary" className="entry-card-note-fold-description">
              {summary}
            </Text>
          ) : null}
          <ul className="entry-card-note-fold-posts">
            {posts.map((post) => (
              <li key={post.slug} className="entry-card-note-fold-post">
                <Link
                  href={`${href}/${post.slug}`}
                  className="entry-card-note-fold-post-link"
                  type="inherit"
                  color="inherit"
                >
                  {post.title}
                </Link>
                {post.summary ? (
                  <Text
                    as="p"
                    type="supporting"
                    color="secondary"
                    className="entry-card-note-fold-post-summary"
                  >
                    {post.summary}
                  </Text>
                ) : null}
              </li>
            ))}
          </ul>
        </Collapsible>
      </Card>
    );
  }

  return (
    <Card className="entry-card-note" padding={4}>
      <Link href={href} className="entry-card-note-link" color="inherit" type="inherit">
        <div className="entry-card-note-meta">
          {kindLabel ? (
            <Text type="supporting" color="secondary" className="entry-card-note-kind">
              {kindLabel}
            </Text>
          ) : null}
          {meta ? (
            <Text type="supporting" color="secondary" className="entry-card-note-meta-text">
              {meta}
            </Text>
          ) : null}
          {noteCount === undefined ? null : (
            <Text type="supporting" color="secondary" className="entry-card-note-count">
              {noteCount === 0 ? "No notes yet" : `${noteCount} note${noteCount > 1 ? "s" : ""}`}
            </Text>
          )}
        </div>
        <Heading level={3} className="entry-card-note-title">{title}</Heading>
        {byline ? (
          <Text as="p" type="supporting" color="secondary" className="entry-card-note-byline">
            by {byline}
          </Text>
        ) : null}
        {summary ? (
          <Text as="p" color="secondary" className="entry-card-note-summary">
            {summary}
          </Text>
        ) : null}
        <Text as="span" type="supporting" color="accent" className="entry-card-cta">
          查看详情 →
        </Text>
      </Link>
    </Card>
  );
}
