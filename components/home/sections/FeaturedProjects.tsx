import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { ContentImage } from "@/components/content-image";
import { SectionHeading } from "../section-heading";
import { StatusBadge } from "../status-badge";
import type { FeaturedProject } from "@/lib/home-types";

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
        <Text as="p" color="secondary" className="home-empty-title">暂时没有公开项目。</Text>
      ) : (
        <div className="home-projects">
          <Card className="home-project-lead" padding={0}>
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
              <Heading level={3}>
                <Link href={`/projects/${lead.slug}`} color="inherit" type="inherit">
                  {lead.title}
                </Link>
              </Heading>
              <Text as="p" color="secondary">{lead.summary}</Text>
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
              <Link className="home-project-enter" href={`/projects/${lead.slug}`} color="accent">
                阅读完整案例 <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Card>

          {rest.length ? (
            <div className="home-project-rest">
              {rest.map((project) => (
                <Card className="home-project-card" key={project.slug} padding={4}>
                  <div className="home-project-top">
                    <span className="section-kicker">{project.category}</span>
                    <StatusBadge>{project.stage}</StatusBadge>
                  </div>
                  <Heading level={3}>
                    <Link href={`/projects/${project.slug}`} color="inherit" type="inherit">
                      {project.title}
                    </Link>
                  </Heading>
                  <Text as="p" color="secondary">{project.summary}</Text>
                  <Text as="p" type="supporting" color="secondary" className="home-project-role">
                    <span>我的工作</span>
                    {project.responsibility}
                  </Text>
                </Card>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
