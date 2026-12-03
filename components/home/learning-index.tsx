import Link from "next/link";
import type { LearningTopic } from "@/lib/home-activity";
import { EmptyState } from "./empty-state";
import { SectionHeading } from "./section-heading";

/**
 * H04 — Learning & Knowledge
 *
 * ⚠️ 规格硬约束：必须区分「已收录」与「已完成」。
 * 本仓库没有任何学习状态字段，所以这里**只输出篇数**，绝不渲染 X/Y 进度条，
 * 也不拿 28 篇资料冒充「学完了 28 篇」。第一项作为主推路线，其余为次级索引。
 */
export function LearningIndex({ topics }: { topics: LearningTopic[] }) {
  const [lead, ...rest] = topics;

  return (
    <section className="home-section" aria-labelledby="home-learning-title">
      <SectionHeading
        id="home-learning-title"
        kicker="LEARNING & KNOWLEDGE"
        title="学习中的事"
        note="按主题整理的公开笔记，记录我读什么、拆什么、试什么。"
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
          <article className="home-learning-lead">
            <span className="home-learning-kicker">
              {lead.kind === "course" ? "课程" : lead.kind === "book" ? "读书" : "主题"}
            </span>
            <h3>
              <Link href={lead.href}>{lead.title}</Link>
            </h3>
            <p className="home-learning-summary">{lead.summary}</p>
            <div className="home-learning-meta">
              <span>
                已收录 <strong>{lead.noteCount}</strong> 篇
              </span>
              {lead.latestDate ? (
                <span>
                  最近一篇
                  <time dateTime={lead.latestDate}> {lead.latestDate}</time>
                </span>
              ) : null}
            </div>
            <Link className="home-learning-enter" href={lead.href}>
              继续探索 <span aria-hidden="true">→</span>
            </Link>
          </article>

          {rest.length ? (
            <ul className="home-learning-list">
              {rest.map((topic) => (
                <li key={topic.collection}>
                  <Link href={topic.href} className="home-learning-item">
                    <span className="home-learning-item-title">{topic.title}</span>
                    <span className="home-learning-item-meta">
                      已收录 {topic.noteCount} 篇
                    </span>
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
