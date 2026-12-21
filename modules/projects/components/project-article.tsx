import Link from "next/link";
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
          <Link className="article-back" href="/projects">
            ← 全部项目案例
          </Link>
          <span>
            {project.stack.join(" / ")} ·{" "}
            <span className="reading-time">
              {readingTimeLabel(project.body)}
            </span>
            {project.stage ? ` · ${project.stage}` : null}
          </span>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </header>
        <section className="evidence-grid">
          <div>
            <h2>我的职责</h2>
            <p>{project.role}</p>
          </div>
          <div>
            <h2>交付与结果</h2>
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
          <h2>项目摘要 · English</h2>
          {project.englishSummary ? <p>{project.englishSummary}</p> : null}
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
