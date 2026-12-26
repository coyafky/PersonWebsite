import { Link } from "@astryxdesign/core/Link";

type SeriesPost = {
  title: string;
  slug: string;
  date: string;
};

type SeriesNavProps = {
  series: string;
  prev: SeriesPost | null;
  next: SeriesPost | null;
};

export function SeriesNav({ series, prev, next }: SeriesNavProps) {
  void series;
  if (!prev && !next) return null;

  return (
    <nav className="series-nav" aria-label="Article series navigation">
      {prev ? (
        <Link href={prev.slug} color="accent" type="body">
          ← {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.slug} color="accent" type="body">
          {next.title} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
