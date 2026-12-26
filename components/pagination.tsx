import { Button } from "@astryxdesign/core/Button";
import { Text } from "@astryxdesign/core/Text";

type PaginationProps = {
  page: number;
  totalPages: number;
  baseHref: string;
};

export function Pagination({ page, totalPages, baseHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      {page > 1 ? (
        <Button
          href={page === 2 ? baseHref : `${baseHref}?page=${page - 1}`}
          label="Previous"
          variant="secondary"
          size="sm"
          className="pagination-link pagination-prev"
        />
      ) : (
        <Button
          label="Previous"
          variant="ghost"
          size="sm"
          isDisabled
          className="pagination-link pagination-prev disabled"
        />
      )}
      <Text type="supporting" color="secondary" className="pagination-info">
        Page {page} of {totalPages}
      </Text>
      {page < totalPages ? (
        <Button
          href={`${baseHref}?page=${page + 1}`}
          label="Next"
          variant="secondary"
          size="sm"
          className="pagination-link pagination-next"
        />
      ) : (
        <Button
          label="Next"
          variant="ghost"
          size="sm"
          isDisabled
          className="pagination-link pagination-next disabled"
        />
      )}
    </nav>
  );
}
