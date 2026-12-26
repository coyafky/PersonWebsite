import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  note?: string;
  action?: { href: string; label: string };
  id?: string;
  children?: ReactNode;
};

export function SectionHeading({
  title,
  note,
  action,
  id,
  children,
}: SectionHeadingProps) {
  return (
    <header className="home-section-heading">
      <div className="home-section-heading-main">
        <div className="home-section-title-row">
          <Heading level={2} id={id}>{title}</Heading>
          {action ? (
            <Link className="home-section-action" href={action.href} color="accent" type="body">
              {action.label} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
        {note ? (
          <Text as="p" color="secondary" className="home-section-note">
            {note}
          </Text>
        ) : null}
        {children}
      </div>
    </header>
  );
}
