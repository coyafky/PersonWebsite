import { Children, type ReactNode } from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";

type CollectionListProps = {
  title: string;
  description?: string;
  children: ReactNode;
  emptyLabel?: string;
  actions?: ReactNode;
};

/**
 * Generic collection-page skeleton: title + description + actions,
 * built on Astryx typography and tokens. Server Component.
 */
export function CollectionList({
  title,
  description,
  children,
  emptyLabel,
  actions,
}: CollectionListProps) {
  const isEmpty = Children.count(children) === 0;

  return (
    <section className="collection-list">
      <header className="collection-list-header">
        <div className="collection-list-heading">
          <Heading level={1} className="collection-list-title">{title}</Heading>
          {description ? (
            <Text as="p" type="large" color="secondary" className="collection-list-description">
              {description}
            </Text>
          ) : null}
        </div>
        {actions ? (
          <div className="collection-list-actions">{actions}</div>
        ) : null}
      </header>
      <div className="collection-list-body">
        {isEmpty ? (
          <Text as="p" color="secondary" className="empty-state">
            {emptyLabel ?? "No items yet."}
          </Text>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
