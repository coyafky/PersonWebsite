import type { ReactNode } from "react";

export type SectionShellProps = {
  /** 用于 aria-labelledby 的标题 id */
  id: string;
  /** 语义标签，默认 section */
  as?: "section" | "aside";
  className?: string;
  children: ReactNode;
};

/**
 * 区块外壳：统一 aria 关联与语义容器。
 *
 * 刻意做得很薄 —— 规格明确要求「不要造一个带几十个 flag 的万能组件」，
 * 所以这里只管 landmark 语义与标题关联，不接管布局与视觉。
 */
export function SectionShell({
  id,
  as: Tag = "section",
  className,
  children,
}: SectionShellProps) {
  return (
    <Tag className={className} aria-labelledby={id}>
      {children}
    </Tag>
  );
}
