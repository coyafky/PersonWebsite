import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { LearningTopic } from "@/lib/home-activity";
import { EmptyState } from "../empty-state";
import { SectionHeading } from "../section-heading";

export function LearningIndex({ topics }: { topics: LearningTopic[] }) {
  const [lead, ...rest] = topics;

  return (
    <section className="home-section" aria-labelledby="home-learning-title">
      <SectionHeading
        id="home-learning-title"
        title="学习中的事"
        action={{ href: "/notes", label: "进入学习笔记" }}
      />

      {!lead ? (
        <EmptyState
          title="学习笔记还在整理中"
          links={[{ href: "/notes", label: "去看全部笔记" }]}
        >
          新增集合后，这里会自动出现。
        </EmptyState>
      ) : (
        <div className="home-learning">
          <Card className="home-learning-lead" padding={4}>
            <span className="home-learning-kicker">
              {lead.kind === "course" ? "课程" : lead.kind === "book" ? "读书" : "主题"}
            </span>
            <Heading level={3}>
              <Link href={lead.href} color="inherit" type="inherit">
                {lead.title}
              </Link>
            </Heading>
            <Text as="p" color="secondary" className="home-learning-summary">
              {lead.summary}
            </Text>
            <Text as="p" type="supporting" color="secondary" className="home-learning-meta">
              <span>
                已收录 <strong>{lead.noteCount}</strong> 篇
              </span>
              {lead.latestDate ? (
                <span>
                  最近一篇 <time dateTime={lead.latestDate}>{lead.latestDate}</time>
                </span>
              ) : null}
            </Text>
            <Link className="home-learning-enter" href={lead.href} color="accent" type="supporting">
              继续探索 <span aria-hidden="true">→</span>
            </Link>
          </Card>

          {rest.length ? (
            <ul className="home-learning-list">
              {rest.map((topic) => (
                <li key={topic.collection}>
                  <Link href={topic.href} className="home-learning-item" color="inherit" type="inherit">
                    <span className="home-learning-item-title">{topic.title}</span>
                    <Text as="span" type="supporting" color="secondary" className="home-learning-item-meta">
                      已收录 {topic.noteCount} 篇
                    </Text>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}
    </section>
  );
}
