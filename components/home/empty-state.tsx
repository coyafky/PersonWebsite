import Link from "next/link";
import type { ReactNode } from "react";

/** 数据为空时的优雅退化，避免出现空白区块。 */
export function EmptyState({
  title,
  children,
  links,
}: {
  title: string;
  children?: ReactNode;
  links?: { href: string; label: string }[];
}) {
  return (
    <div className="home-empty">
      <p className="home-empty-title">{title}</p>
      {children ? <p className="home-empty-body">{children}</p> : null}
      {links?.length ? (
        <div className="home-empty-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
