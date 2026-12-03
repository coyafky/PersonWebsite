import Link from "next/link";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  /** 可选副标题，一句话说明这一节在讲什么。 */
  note?: string;
  /** 右侧「查看全部」入口。 */
  action?: { href: string; label: string };
  /** 用于 h2 的 id，便于 aria-labelledby。 */
  id?: string;
  children?: ReactNode;
};

/**
 * 首页统一区块标题。
 * 规格第 7 节要求「仅当两处以上有真实复用需求才抽象」——首页 7 个区块都用它，成立。
 */
export function SectionHeading({
  kicker,
  title,
  note,
  action,
  id,
  children,
}: SectionHeadingProps) {
  return (
    <header className="home-section-heading">
      <div className="home-section-heading-main">
        <span className="section-kicker">{kicker}</span>
        <h2 id={id}>{title}</h2>
        {note ? <p className="home-section-note">{note}</p> : null}
        {children}
      </div>
      {action ? (
        <Link className="home-section-action" href={action.href}>
          {action.label} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </header>
  );
}
