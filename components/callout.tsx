import type { ReactNode } from "react";
import { Banner } from "@astryxdesign/core/Banner";

type CalloutType = "info" | "warning" | "danger" | "tip" | "success";

const LABELS: Record<CalloutType, string> = {
  info: "说明",
  warning: "注意",
  danger: "警告",
  tip: "提示",
  success: "结论",
};

const STATUS: Record<CalloutType, "info" | "warning" | "error" | "success"> = {
  info: "info",
  warning: "warning",
  danger: "error",
  tip: "info",
  success: "success",
};

export function Callout({
  type = "info",
  children,
  title,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={`callout callout-${type}`}>
      <Banner
        status={STATUS[type]}
        title={title ?? LABELS[type]}
        collapsible={false}
      >
        <div className="callout-body">{children}</div>
      </Banner>
    </div>
  );
}
