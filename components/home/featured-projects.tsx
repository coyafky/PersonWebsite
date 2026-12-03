import Link from "next/link";
import { SectionHeading } from "./section-heading";
import { StatusBadge } from "./status-badge";

export type FeaturedProject = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  responsibility: string;
  /** 事实型状态措辞，例如「已在门店日常使用」。 */
  stage: string;
  boundary: string;
  /** 有真实封面才渲染图片，缺省走事实型数据图（规格禁止假界面）。 */
  cover?: string;
  coverAlt?: string;
  /**
   * 项目的真实构成事实（来自 frontmatter 的 stack / impact），
   * 用于在没有截图时画一张「有依据的」结构图，而不是假 UI。
   */
  stack?: string[];
  impact?: string[];
};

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
        kicker="SELECTED PROJECTS"
        title="从学习到实践"
        note="保留真实的过程、结果和边界。"
        action={{ href: "/projects", label: "查看全部项目" }}
      />

      {!lead ? (
        <p className="home-empty-title">暂时没有公开项目。</p>
      ) : (
        <div className="home-projects">
          <article className="home-project-lead">
            {lead.cover ? (
              <div className="home-project-media">
                {/* 真实截图/流程图；alt 由内容层给出 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lead.cover} alt={lead.coverAlt ?? ""} loading="lazy" />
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
