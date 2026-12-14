import { CollectionList } from "@/components/collection-list";
import { EntryCardProject } from "@/components/entry-card-project";
import { SkillCard } from "@/components/skill-card";
import { portfolioCases } from "@/lib/portfolio";
import { getProjectPosts, getSkillPosts } from "@/lib/content";

export const metadata = {
  title: "项目案例",
  description:
    "企业 AI 应用与营销工作流的实践案例，包含业务问题、个人职责、实际交付与使用边界；以及把 AI 能力做成可复用工作流的实践记录。",
};

/**
 * 项目 + AI 工作流实践（2026-12-13 合并入口）。
 *
 * 两个集合的 schema 不同 —— 项目是「我做了什么、带来什么影响」，
 * 实践是「Skill 怎么来的、我怎么改的、怎么验证的」，后者带
 * contribution / origin / license 等第三方归属字段。
 * 所以这里只合并**入口**，不合并集合、不重写 frontmatter。
 * 详情页仍走各自的 /projects/[slug] 与 /skills/[slug]。
 */
export default async function ProjectsPage() {
  const priority: string[] = portfolioCases.map((item) => item.slug);
  const [allProjects, skills] = await Promise.all([
    getProjectPosts(),
    getSkillPosts(),
  ]);

  const projects = allProjects.sort((a, b) => {
    const rank = (slug: string) =>
      priority.includes(slug) ? priority.indexOf(slug) : priority.length;
    return rank(a.slug) - rank(b.slug) || b.date.localeCompare(a.date);
  });

  return (
    <div className="page-shell project-index">
      <CollectionList
        title="项目案例"
        eyebrow="WORK / BUSINESS & AI"
        description="从销售跟进、营销内容到知识应用。这里记录每个项目解决的问题、我的工作，以及真实的交付和边界。"
      >
        <div className="entry-card-project-grid">
          {projects.map((project) => (
            <EntryCardProject
              key={project.slug}
              href={`/projects/${project.slug}`}
              title={project.title}
              summary={project.summary}
              stack={project.stack}
              impact={project.impact}
              featured={project.featured}
              period={project.period}
              cover={project.cover}
              stage={project.stage}
              detailsCount={project.details.length}
            />
          ))}
        </div>
      </CollectionList>

      {skills.length > 0 ? (
        <section className="projects-skills-section" aria-labelledby="projects-skills-title">
          <header className="projects-skills-head">
            <div>
              <span className="section-kicker">SKILLS / WORKFLOW PRACTICE</span>
              <h2 id="projects-skills-title">AI 工作流实践</h2>
              <p>
                把 AI 能力做成可复用工作流的记录。区分原创开发、基于第三方的业务改造，
                以及对开源 Skill 的解析与实测 —— 保留原作者与授权信息。
              </p>
            </div>
          </header>
          <div className="skill-card-grid">
            {skills.map((skill) => (
              <SkillCard key={skill.slug} skill={skill} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
