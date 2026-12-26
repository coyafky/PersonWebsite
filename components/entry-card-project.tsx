import Image from "next/image";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";

type EntryCardProjectProps = {
  href: string;
  title: string;
  summary: string;
  stack: string[];
  impact: string[];
  featured: boolean;
  period?: string;
  cover?: string;
  stage?: string;
  detailsCount?: number;
};

export function EntryCardProject({
  href,
  title,
  summary,
  stack,
  impact,
  featured,
  period,
  cover,
  stage,
  detailsCount,
}: EntryCardProjectProps) {
  const hasMeta = Boolean(stage || period);

  return (
    <Card
      className={`entry-card-project${featured ? " entry-card-project-featured" : ""}`}
      padding={4}
    >
      {cover ? (
        <div className="entry-card-project-cover">
          <Image
            src={cover}
            alt=""
            width={400}
            height={240}
            sizes="(max-width: 768px) 100vw, 400px"
          />
        </div>
      ) : null}
      <Link href={href} className="entry-card-project-link" color="inherit" type="inherit">
        <header className="entry-card-project-header">
          <Heading level={2} className="entry-card-project-title">{title}</Heading>
          {hasMeta ? (
            <div className="entry-card-project-meta">
              {stage ? (
                <Text type="supporting" color="secondary" className="entry-card-project-stage">
                  {stage}
                </Text>
              ) : null}
              {period ? (
                <Text type="supporting" color="secondary" className="entry-card-project-period">
                  <time dateTime={period}>{period}</time>
                </Text>
              ) : null}
            </div>
          ) : null}
        </header>
        <Text as="p" color="secondary" className="entry-card-project-summary">
          {summary}
        </Text>
        {impact.length > 0 ? (
          <ul className="entry-card-project-impact">
            {impact.slice(0, 2).map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        ) : null}
        {detailsCount !== undefined && detailsCount > 0 ? (
          <Text as="p" type="supporting" color="secondary" className="entry-card-project-details">
            {detailsCount} 篇实现细节
          </Text>
        ) : null}
        <Text as="span" type="supporting" color="accent" className="entry-card-cta">
          查看案例 →
        </Text>
      </Link>
      {stack.length > 0 ? (
        <footer className="entry-card-project-stack" aria-label="Tech stack">
          {stack.map((tech) => (
            <span key={tech} className="entry-card-project-stack-item">{tech}</span>
          ))}
        </footer>
      ) : null}
    </Card>
  );
}
