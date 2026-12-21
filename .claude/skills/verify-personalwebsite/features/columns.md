# Columns

The columns index aggregates posts by topic tag and opens a column detail that lists its articles; the legacy `/notes` URL redirects permanently to `/columns`. The content model keeps notes as archived source material rather than a standalone public module.

## Sub-features

- `notes-redirect` sends `/notes` to `/columns` without a broken page.
- `columns-list` renders topic links under `/columns/<topic>`.
- `columns-detail` opens a topic page with its heading and article cards.
- `columns-open-article` opens a listed article from the topic detail.

## How to get to it (user POV)

- Open `/columns` from the `专栏` nav link or directly.
- Open `/notes` as a legacy bookmark; it redirects to `/columns`.
- Choose a topic such as `zero-to-tech`, then choose one of its articles.

## Driving it with verify.py

Preconditions:

- Doctor passes and at least one column and article exist (current content has 87 column links and 10 articles in the first column).

- **Legacy redirect.** Open `/notes`; wait for the final URL to end with `/columns` and record the redirect path in `columns.txt`.
- **Index.** Open `/columns` directly; `#main-content a[href^="/columns/"]` has at least one link. `columns-list.png` captures the topic grid.
- **Column detail.** Click the first column link; wait for `/columns/` and network idle. `#main-content h1` is non-empty, `#main-content a[href^="/blog/"]` has at least one article link, and `columns-detail.png` is saved.
- **Open article.** Click the first article link; wait for `/blog/` and network idle. The destination `h1` is non-empty and `columns-opened-article.png` captures it.

## Gotchas

- `/notes` is a permanent redirect implemented by `next.config.mjs`, not a rendered page; assert the final pathname `/columns`.
- Column topic URLs are percent-encoded for non-ASCII tags; compare paths as URLs, not decoded display labels.
- The columns index has many links with dates and counts; use the href prefix and the first visible card, not inner-text equality.
- Notes content under `content/notes/` is archived, excluded from the sitemap and search, and not part of the public navigation; do not expect `/notes/<collection>` to work as a separate route.
