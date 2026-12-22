import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import { SectionHeading } from "../section-heading";
import { StatusBadge } from "../status-badge";
import type { FeaturedProject } from "@/lib/home-types";


/**
 * 无封面时的事实型视觉：只用项目 frontmatter 里真实存在的 stack / impact，
 * 不画任何虚构界面、不编造数字（规格 H05「不制造假界面」）。
 */
function ProjectFacts({ stack, impact }: { stack?: string[]; impact?: string[] }) {
  if (!stack?.length && !impact?.length) return null;
  return (
    <div className="home-project-facts-art" aria-hidden="true">
      {stack?.length ? (
        <div className="home-project-art-row">
          <span className="home-project-art-label">技术栈</span>
          <div className="home-project-art-chips">
            {stack.slice(0, 6).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      ) : null}
      {impact?.length ? (
        <div className="home-project-art-row">
          <span className="home-project-art-label">交付</span>
          <ol className="home-project-art-impact">
            {impact.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}

/**
 * H05 — Selected Projects
 *
 * 规格要求：一主两辅，不做三等宽卡；状态用事实型措辞；
 * 没有可公开素材时用清晰文字布局，绝不制造假界面截图。
 */
export function FeaturedProjects({ projects }: { projects: FeaturedProject[] }) {
  const [lead, ...rest] = projects;

  return (
    <section className="home-section" aria-labelledby="home-projects-title">
      <SectionHeading
        id="home-projects-title"
        title="从学习到实践"
        action={{ href: "/projects", label: "查看全部项目" }}
      />

      {!lead ? (
        <p className="home-empty-title">暂时没有公开项目。</p>
      ) : (
        <div className="home-projects">
          <article className="home-project-lead">
            {lead.cover ? (
              <div className="home-project-media">
                <ContentImage
                  src={lead.cover}
                  alt={lead.coverAlt ?? ""}
                  sizes="(max-width: 900px) 100vw, 720px"
                />
              </div>
            ) : (
              <ProjectFacts stack={lead.stack} impact={lead.impact} />
            )}
            <div className="home-project-body">
              <div className="home-project-top">
                <span className="section-kicker">{lead.category}</span>
                <StatusBadge tone="accent">{lead.stage}</StatusBadge>
              </div>
              <h3>
                <Link href={`/projects/${lead.slug}`}>{lead.title}</Link>
              </h3>
              <p>{lead.summary}</p>
              <dl className="home-project-facts">
                <div>
                  <dt>我的工作</dt>
                  <dd>{lead.responsibility}</dd>
                </div>
                <div>
                  <dt>边界</dt>
                  <dd>{lead.boundary}</dd>
                </div>
              </dl>
              <Link className="home-project-enter" href={`/projects/${lead.slug}`}>
                阅读完整案例 <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>

          {rest.length ? (
            <div className="home-project-rest">
              {rest.map((project) => (
                <article className="home-project-card" key={project.slug}>
                  <div className="home-project-top">
                    <span className="section-kicker">{project.category}</span>
                    <StatusBadge>{project.stage}</StatusBadge>
                  </div>
                  <h3>
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p>{project.summary}</p>
                  <p className="home-project-role">
                    <span>我的工作</span>
                    {project.responsibility}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
