import type { ReactNode } from "react";
import { Collapsible } from "@astryxdesign/core/Collapsible";

export function Accordion({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <Collapsible
      className="mdx-accordion"
      trigger={<span className="mdx-accordion-trigger">{title}</span>}
      defaultIsOpen={open}
    >
      <div className="mdx-accordion-body">{children}</div>
    </Collapsible>
  );
}
