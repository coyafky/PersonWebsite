import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link as AstryxLink } from "@astryxdesign/core/Link";
import { Icons0ArrowUpRight } from "@/components/icons0";

type ContentCardProps = {
  href: string;
  icon?: ReactNode;
  title: string;
  summary: string;
  meta?: string;
  tags?: string[];
};

export function ContentCard({
  href,
  icon,
  title,
  summary,
  meta,
  tags = [],
}: ContentCardProps) {
  return (
    <Card className="content-card" padding={4} elevation="none">
      <AstryxLink href={href} color="inherit" type="inherit" className="content-card-link">
        {icon ? <span className="icon-shell">{icon}</span> : null}
        {meta ? <span className="card-meta">{meta}</span> : null}
        <Heading level={3}>{title}</Heading>
        <Text as="p" color="secondary">{summary}</Text>
      </AstryxLink>
      {tags.length > 0 ? (
        <ul className="tag-list" aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/tags/${encodeURIComponent(tag)}`}
                onClick={(e) => e.stopPropagation()}
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <span className="card-link">
        查看
        <Icons0ArrowUpRight />
      </span>
    </Card>
  );
}
