# Blog reading

The writing index lists published posts and lets a reader open a full article with its TOC, reading progress, and copy-link affordance. The content contract keeps `content/` as the source of truth and routes under `/blog`.

## Sub-features

- `blog-list` renders the writing index and article cards linking to `/blog/<slug>`.
- `blog-open` opens the first listed article and renders its title as the page `h1`.
- `blog-toc` provides a desktop table of contents with heading anchor links.
- `blog-progress` exposes the reading progress indicator (`role="progressbar"`).
- `blog-copy-link` exposes the copy-link button in the article footer.

## How to get to it (user POV)

- Open `/blog` from the `写作` nav link or directly.
- Choose an article card in the list.
- Read the article and use the `Table of contents` links to jump to a section.

## Driving it with verify.py

Preconditions:

- Production build is running and doctor passes.
- At least one published blog entry exists (current content has 10 cards on page 1).

- **List.** Open `/blog`; wait for network idle. `#main-content a[href^="/blog/"]` has at least one card; `blog-list.png` and `blog-list.txt` are saved with the first href and titles.
- **Open article.** Click the first card; wait for the URL to start with `/blog/` and for network idle. `#main-content h1` is non-empty, the article text is longer than 500 characters, and the URL matches the card href. `blog-article.png` captures the rendered article.
- **TOC and progress.** Wait for `nav.article-toc a`; assert at least one TOC link and one `[role="progressbar"][aria-label="阅读进度"]`. Click the first TOC link and wait for `window.location.hash.length > 1`; record the hash.
- **Copy link.** Assert `button[aria-label="Copy link"]` is present in the article toolbar.

## Gotchas

- On desktop the TOC renders only after client hydration; wait for `nav.article-toc a` rather than checking server HTML.
- On narrow screens the TOC is a collapsible `button.article-toc__toggle`; the desktop recipe uses a 1280px viewport.
- The site content is read-only during verification; do not edit `content/` to make a selector pass.
- Cards can include a date and summary in their inner text; assert the card href and the destination `h1`, not whole-card text equality.
