# Search

Search lets a reader find published blogs, Skills, visual works, projects, notes, people, and public project documents from the global header, open a result, and see a complete empty state for a query with no matches.

## Sub-features

- `search-open` opens the search dialog from the header button.
- `search-shortcut` opens the dialog with Ctrl+K or Cmd+K and Escape closes it.
- `search-results` returns matching titles and links for a query and shows the result count.
- `search-open-result` navigates to the clicked result and closes the dialog.
- `search-empty` shows the no-results message for a query with no matches.
- `search-blog-body` matches a term that appears only in published blog正文 and opens the blog URL.
- `search-note-body` matches a term that appears only in a published note正文 and opens the note URL.
- `search-document-body` matches a term in `docs/research` or `docs/architecture` and opens a stable `/docs/...` URL.
- `search-mobile-entry` opens the same dialog from the visible mobile header search button.

## How to get to it (user POV)

- Click the magnifier button labeled `搜索全站（⌘K 或 Ctrl+K）` in the site header.
- Or press Ctrl+K / Cmd+K anywhere in the site layout without a focused text field.
- Type a query such as `AI` in the search box, choose a result, or type an absent term such as `zzzz-no-such-term-987`.
- For full-text checks, use a distinctive body term from a published blog and note, plus a phrase from `docs/research/visual-writing-tools.md`.

## Driving it with verify.py

Preconditions:

- `verify.py doctor` passes and `/api/search?q=AI` returns at least one result.
- Start on `/`.

- **Open and search.** Click `button.search-trigger`; wait for `dialog.search-overlay[open]`. Fill `input[aria-label="搜索关键词"]` with `AI` and wait for `[role="status"]` to contain `找到` with at least one link in `.search-results`. `search-results.png` and `search-results.txt` capture the count and titles.
- **Open a result.** Click the first `.search-results a`; wait for the URL to leave `/` and reach a content route. The dialog is closed and `search-opened-result.png` captures the destination page.
- **Keyboard open and empty state.** Return to `/`, press `Control+k`, wait for `dialog.search-overlay[open]`, fill `zzzz-no-such-term-987`, and wait for `[role="status"]` to contain `没有找到相关内容`. `search-empty.png` is captured.
- **Escape close.** Press Escape and verify the dialog has no `open` attribute and is not visible.
- **Full-text and document coverage.** Query a distinctive正文 term for a blog, note, and public document. Confirm each result exposes its type label, context excerpt, and stable URL, then open the result and verify the destination heading.
- **Mobile entry.** Set a narrow viewport, open the visible `button.search-trigger`, and verify `dialog.search-overlay[open]` before searching.

## Gotchas

- The search results update after a short debounce (about 200ms); wait for the status text or result link, not a fixed sleep.
- The dialog is a native `<dialog>` opened with `showModal()`; the selector that proves it is open is `dialog.search-overlay[open]`, not `[role="dialog"]`.
- The header has a mobile-only duplicate structure in the DOM; use the single `button.search-trigger` that is actually visible on desktop.
- Empty query text is a prompt, not a result count; assert the `找到 N 条结果` or `没有找到相关内容` status explicitly.
