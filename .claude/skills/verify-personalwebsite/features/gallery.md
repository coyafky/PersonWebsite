# Gallery

The visual works index at `/gallery` is a primary navigation column next to Skills and 外贸专栏. It lists generated artwork entries and opens a detail page with the image, prompt panels, and the lightbox used to inspect the full-size image. Gallery assets are served from `public/gallery/` and are checked by the image manifest gates.

## Sub-features

- `gallery-nav-active` marks the primary `视觉作品` link current on `/gallery` and active on `/gallery/<slug>`.
- `gallery-list` renders artwork cards linking to `/gallery/<slug>`.
- `gallery-open` opens a work detail with its title and prompts.
- `gallery-image` loads the main artwork image with non-zero natural dimensions.
- `gallery-search-link` returns the gallery detail URL from `/api/search` rather than an old index hash.
- `gallery-lightbox` opens the image zoom dialog and closes it from its close button.
- `gallery-home-link` opens the detail page from a homepage Lab work card.

## How to get to it (user POV)

- Open `/gallery` from the `视觉作品` primary nav link, the footer Work group, the homepage `视觉实验` section, or directly.
- Choose an artwork card in the grid.
- Click the main artwork image to open the lightbox, then click `关闭图片` to close it.

## Driving it with verify.py

Preconditions:

- Doctor passes and at least one gallery work exists (current content lists 20 cards).

- **List and primary nav.** Open `/gallery`; the route stays `/gallery` (no redirect). `header nav[aria-label="主导航"] a[href="/gallery"]` exists once and reports `aria-current="page"`; `#main-content a[href^="/gallery/"]` has at least one card. Save `gallery-list.png` and `gallery-list.txt`.
- **Open detail.** Click the first card; wait for `/gallery/` and network idle. `#main-content h1` is non-empty, the primary gallery link carries the `active` class, and `/api/search?q=<first title>` includes the exact `/gallery/<slug>` URL. `img.gallery-media-image` exists and reports `complete` with `naturalWidth > 0`; `gallery-detail.png` captures the entry.
- **Lightbox open.** Click `.gallery-media .lightbox-trigger`; wait for `dialog.mdx-lightbox[open]`. The lightbox image is loaded (`naturalWidth > 0`) and `gallery-lightbox.png` is captured.
- **Lightbox close.** Click `dialog.mdx-lightbox[open] button.mdx-lightbox-close`; wait until the dialog is not open and not visible.
- **Home entry.** Return to `/`, read the first `.home-lab-work-grid a`; its href must start `/gallery/` (a detail URL, not just the index). Click it, wait for that detail path, and assert the detail `h1`; `gallery-home-open.png` is captured.

## Gotchas

- The lightbox is rendered through a portal after hydration; wait for `dialog.mdx-lightbox[open]`, not for a CSS class on the trigger.
- Use `.gallery-media .lightbox-trigger` for the main image; reference-strip images also create lightbox triggers lower on the page.
- Gallery images load lazily on grids but the first media image is eager; wait for `naturalWidth > 0` before screenshotting.
- Prompt text is visible without clicking the image; do not treat opening the lightbox as the action that reveals prompts.
- Do not regress gallery links to bare `/gallery#<slug>` anchors; the gallery list has no per-work anchors and detail URLs live at `/gallery/<slug>`.
