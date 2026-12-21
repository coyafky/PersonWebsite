import { ContentCard } from "@/components/content-card";
import { EntryCardBlog } from "@/modules/blog";
import { EntryCardNote } from "@/components/entry-card-note";
import { EntryCardProject } from "@/components/entry-card-project";
import type { TaggedContentByKind } from "@/lib/content";
import type { LearningPost } from "@/lib/content/schemas";

type TagSectionsProps = {
  items: TaggedContentByKind;
  totalByKind: Record<keyof TaggedContentByKind, number>;
};

function groupLearningByTopic(posts: LearningPost[]) {
  const groups = new Map<string, LearningPost[]>();
  for (const post of posts) {
    const list = groups.get(post.topic) ?? [];
    list.push(post);
    groups.set(post.topic, list);
  }
  return groups;
}

export function TagSections({ items, totalByKind }: TagSectionsProps) {
  const learningByTopic = groupLearningByTopic(items.learning);

  return (
    <>
      {totalByKind.blog > 0 ? (
        <section>
          <h2>Blog</h2>
          <div className="stack-list">
            {items.blog.map((post) => (
              <EntryCardBlog
                key={post.slug}
                href={`/blog/${post.slug}`}
                title={post.title}
                summary={post.summary}
                date={post.date}
                tags={post.tags}
              />
            ))}
          </div>
        </section>
      ) : null}

      {totalByKind.projects > 0 ? (
        <section>
          <h2>Projects</h2>
          <div className="stack-list">
            {items.projects.map((post) => (
              <EntryCardProject
                key={post.slug}
                href={`/projects/${post.slug}`}
                title={post.title}
                summary={post.summary}
                stack={post.stack}
                impact={post.impact}
                featured={post.featured}
                period={post.period}
                cover={post.cover}
              />
            ))}
          </div>
        </section>
      ) : null}

      {totalByKind.learning > 0 ? (
        <section>
          <h2>Notes — Topics</h2>
          <div className="stack-list">
            {[...learningByTopic.entries()].map(([topic, posts]) => (
              <EntryCardNote
                key={topic}
                href={`/notes/${topic}`}
                title={topic}
                posts={posts.map((p) => ({ slug: p.slug, title: p.title, summary: p.summary }))}
              />
            ))}
          </div>
        </section>
      ) : null}

      {totalByKind.bookIndex > 0 ? (
        <section>
          <h2>Notes — Books</h2>
          <div className="entry-card-note-grid">
            {items.bookIndex.map((post) => (
              <EntryCardNote
                key={post.slug}
                href={`/notes/${post.book}`}
                kindLabel="Book"
                title={post.title}
                meta={post.genre}
                byline={post.author}
                summary={post.summary}
              />
            ))}
          </div>
        </section>
      ) : null}

      {totalByKind.courseIndex > 0 ? (
        <section>
          <h2>Notes — Courses</h2>
          <div className="entry-card-note-grid">
            {items.courseIndex.map((post) => (
              <EntryCardNote
                key={post.slug}
                href={`/notes/${post.course}`}
                kindLabel="Course"
                title={post.title}
                meta={post.platform}
                byline={post.instructor}
                summary={post.summary}
              />
            ))}
          </div>
        </section>
      ) : null}

      {totalByKind.career > 0 ? (
        <section>
          <h2>Career</h2>
          <div className="stack-list">
            {items.career.map((post) => (
              <ContentCard
                key={post.slug}
                href={`/about#${post.slug}`}
                title={post.title}
                summary={post.summary}
                tags={post.tags ?? []}
              />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
