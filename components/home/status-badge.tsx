import type { ReactNode } from "react";
import { Text } from "@astryxdesign/core/Text";

/** 事实型状态标签：只用文字，不使用彩色徽章。 */
export function StatusBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent";
}) {
  return (
    <Text
      as="span"
      type="supporting"
      color={tone === "accent" ? "accent" : "secondary"}
      className={`home-badge home-badge--${tone}`}
    >
      {children}
    </Text>
  );
}
