"use client";

import { Children, isValidElement, useId, useState } from "react";
import type { ReactNode } from "react";
import { Tab as AstryxTab, TabList } from "@astryxdesign/core/TabList";

type TabItem = { label: string; children: ReactNode };

export function Tab({ children }: TabItem) {
  return <>{children}</>;
}

export function Tabs({
  tabs,
  children,
  label = "内容选项",
}: {
  tabs?: TabItem[];
  children?: ReactNode;
  label?: string;
}) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const items =
    tabs ??
    Children.toArray(children).flatMap((child) =>
      isValidElement<TabItem>(child) && typeof child.props.label === "string"
        ? [{ label: child.props.label, children: child.props.children }]
        : [],
    );
  if (!items.length) return null;
  const selected = Math.min(active, items.length - 1);

  return (
    <div className="tabs">
      <TabList
        className="tabs-nav"
        value={String(selected)}
        onChange={(value) => {
          const index = Number(value);
          if (index !== selected) {
            setActive(index);
            setHasSwitched(true);
          }
        }}
        size="sm"
        hasDivider={false}
        aria-label={label}
      >
        {items.map((item, index) => (
          <AstryxTab
            key={index}
            value={String(index)}
            label={item.label}
            panelId={`${id}-panel-${index}`}
          />
        ))}
      </TabList>
      {items.map((item, index) => (
        <div
          key={index}
          className={`tabs-panel${hasSwitched ? " is-switching" : ""}`}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== selected}
        >
          {item.children}
        </div>
      ))}
    </div>
  );
}
