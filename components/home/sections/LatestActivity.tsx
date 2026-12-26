import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { ActivityItem } from "@/lib/home-activity";
import { EmptyState } from "../empty-state";
import { SectionHeading } from "../section-heading";

export function LatestActivity({ items }: { items: ActivityItem[] }) {
  return (
    <section className="home-section" aria-labelledby="home-activity-title">
      <SectionHeading
        id="home-activity-title"
        title="最近在做什么"
        action={{ href: "/timeline", label: "查看全部记录" }}
      />

      {items.length === 0 ? (
        <EmptyState
          title="暂时没有公开记录"
          links={[
            { href: "/columns", label: "去看专栏" },
            { href: "/projects", label: "去看项目案例" },
          ]}
        >
          新增一篇公开内容后，这里会自动出现。
        </EmptyState>
      ) : (
        <ol className="home-activity-list">
          {items.map((item, i) => {
            const year = item.date.slice(0, 4);
            const prevYear = i > 0 ? items[i - 1].date.slice(0, 4) : null;
            const showYear = year !== prevYear;
            const md = item.date.slice(5);
            return (
              <li key={item.id} className="home-activity-row">
                <Text type="supporting" color="secondary" className="home-activity-date">
                  <time dateTime={item.date}>{showYear ? `${year} ${md}` : md}</time>
                </Text>
                <span className={`home-activity-kind kind-${item.kind}`}>
                  {item.kindLabel}
                </span>
                <div className="home-activity-body">
                  <Link className="home-activity-title" href={item.href} color="inherit" type="inherit">
                    {item.title}
                  </Link>
                  {item.summary ? (
                    <Text as="p" color="secondary" className="home-activity-summary">
                      {item.summary}
                    </Text>
                  ) : null}
                </div>
                {item.dateKind === "updated" ? (
                  <Text type="supporting" color="secondary" className="home-activity-flag">
                    更新
                  </Text>
                ) : (
                  <span className="home-activity-flag" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
