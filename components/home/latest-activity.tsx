import Link from "next/link";
import type { ActivityItem } from "@/lib/home-activity";
import { EmptyState } from "./empty-state";
import { SectionHeading } from "./section-heading";

/**
 * H03 — Latest Activity
 *
 * 规格要求：跨内容类型的真实最近动态，按更新时间排序，每行不是大卡片。
 * 日期与 dateKind 由数据层如实给出，标题旁边标注是「发布」还是「更新」，
 * 不把发布日期伪装成最近更新。
 */
export function LatestActivity({ items }: { items: ActivityItem[] }) {
  return (
    <section className="home-section" aria-labelledby="home-activity-title">
      <SectionHeading
        id="home-activity-title"
        kicker="LATEST ACTIVITY"
        title="最近在做什么"
        note="一点点更新，长期积累。"
        action={{ href: "/timeline", label: "查看全部记录" }}
      />

      {items.length === 0 ? (
        <EmptyState
          title="暂时没有公开记录"
          links={[
            { href: "/notes", label: "去看学习笔记" },
            { href: "/projects", label: "去看项目案例" },
          ]}
        >
          新增一篇公开内容后，这里会自动出现。
        </EmptyState>
      ) : (
        <ol className="home-activity-list">
          {items.map((item) => (
            <li key={item.id} className="home-activity-row">
              <time className="home-activity-date" dateTime={item.date}>
                {item.date}
              </time>
              <span className={`home-activity-kind kind-${item.kind}`}>
                {item.kindLabel}
              </span>
              <div className="home-activity-body">
                <Link className="home-activity-title" href={item.href}>
                  {item.title}
                </Link>
                {item.summary ? (
                  <p className="home-activity-summary">{item.summary}</p>
                ) : null}
              </div>
              <span className="home-activity-flag" aria-hidden="true">
                {item.dateKind === "updated" ? "更新" : "发布"}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
