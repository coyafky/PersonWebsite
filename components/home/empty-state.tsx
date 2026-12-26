import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { ReactNode } from "react";

export function EmptyState({
  title,
  children,
  links = [],
}: {
  title: string;
  children?: ReactNode;
  links?: readonly { href: string; label: string }[];
}) {
  return (
    <div className="home-empty">
      <Text as="p" className="home-empty-title">{title}</Text>
      {children ? (
        <Text as="p" color="secondary">{children}</Text>
      ) : null}
      {links.length ? (
        <p className="home-empty-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} color="accent">
              {link.label}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  );
}
