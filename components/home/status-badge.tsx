import type { ReactNode } from "react";

/** 事实型状态标签：只说数据里确实有的状态，不做营销化包装。 */
export function StatusBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent";
}) {
  return (
    <span className={`home-badge home-badge--${tone}`}>{children}</span>
  );
}
