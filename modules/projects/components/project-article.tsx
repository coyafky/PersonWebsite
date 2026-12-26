import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { MdxContent } from "@/components/mdx-content";
import { ArticleLayout } from "@/components/article-layout";
import { ProjectDetails } from "@/components/project-details";
import { BlogPostingJsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { SeriesNav } from "@/components/series-nav";
import { ArticleKeyboardNav } from "@/components/article-keyboard-nav";
import { readingTimeLabel } from "@/lib/reading-time";
import type { ProjectDetailView } from "@/modules/projects/detail";

export function ProjectArticle({ view }: { view: ProjectDetailView }) {
  const {
    project,
    body,
    headings,
    url,
    detailPosts,
    seriesPrev,
    seriesNext,
    prevPost,
    nextPost,
  } = view;

  return (
    <ArticleLayout headings={headings}>
      <BlogPostingJsonLd post={project} path="projects" />
      <ArticleKeyboardNav
        prevUrl={prevPost ? `/projects/${prevPost.slug}` : undefined}
        nextUrl={nextPost ? `/projects/${nextPost.slug}` : undefined}
      />
      <article className="article-shell">
        <header className="article-header">
          <Link className="article-back" href="/projects" color="accent">
            ← 全部项目案例
          </Link>
          <span>
            {project.stack.join(" / ")} ·{" "}
            <span className="reading-time">
              {readingTimeLabel(project.body)}
            </span>
            {project.stage ? ` · ${project.stage}` : null}
          </span>
          <Heading level={1}>{project.title}</Heading>
          <Text as="p" type="large" color="secondary">{project.summary}</Text>
        </header>
        <section className="evidence-grid">
          <div>
            <Heading level={2}>我的职责</Heading>
            <Text as="p" color="secondary">{project.role}</Text>
          </div>
          <div>
            <Heading level={2}>交付与结果</Heading>
            <ul>
              {project.impact.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <MdxContent source={body} />
        <ProjectDetails posts={detailPosts} />
        <SeriesNav
          series={project.series ?? ""}
          prev={seriesPrev}
          next={seriesNext}
        />
        <section className="resume-block">
          <Heading level={2}>项目摘要 · English</Heading>
          {project.englishSummary && project.englishSummary.trim() !== project.summary.trim() ? (
            <Text as="p" color="secondary">{project.englishSummary}</Text>
          ) : null}
          <ul>
            {project.resumeBullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>
        <ShareButtons title={project.title} url={url} />
      </article>
    </ArticleLayout>
  );
}
