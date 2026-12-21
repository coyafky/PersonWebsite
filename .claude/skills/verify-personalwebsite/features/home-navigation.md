# Home and navigation

The homepage presents Coya's portal with the primary navigation to writing, trade columns, columns, Skills, visual works, projects, and tools. On narrow viewports the navigation collapses into a toggle panel, and the page must not overflow horizontally.

## Sub-features

- `home-load` renders the portal heading and the primary navigation entries.
- `home-nav-links` exposes `/blog`, `/international-trade`, `/columns`, `/skills`, `/gallery`, `/projects`, and `/tools`.
- `mobile-menu-open` opens the navigation panel from the toggle and shows primary and secondary links.
- `mobile-menu-escape` closes the panel with Escape and returns the toggle to its closed state.
- `mobile-no-overflow` keeps the document width within a 390px viewport.

## How to get to it (user POV)

- Open `/` in a browser.
- On desktop, read the header navigation and use any primary link.
- On a narrow screen, tap the `打开导航菜单` button, then press Escape to close.

## Driving it with verify.py

Preconditions:

- `verify.py doctor` reports the expected port and owned listener.
- The instance was launched from the current production build.

- **Home load.** Open `http://127.0.0.1:4317/`. Run `python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive home-navigation --run-id <id>`. The `h1` contains `把学习变成能力` and the page is captured as `home-desktop.png`.
- **Desktop nav.** Read links inside `header nav[aria-label="主导航"]`. The hrefs include `/blog`, `/international-trade`, `/columns`, `/skills`, `/gallery`, `/projects`, and `/tools`, and the `视觉作品` label is present; the summary records them in `home-navigation.txt`.
- **Mobile layout.** Open `/` at 390x844, assert the document does not overflow, and capture `home-mobile.png`.
- **Mobile menu.** Click `button.nav-toggle`, and wait for `#site-nav-panel:not([hidden])`. The toggle reports `aria-expanded="true"`, the panel shows `视觉作品` and `写作` exactly once each, and `home-mobile-menu.png` is captured.
- **Mobile close.** Press Escape. The toggle reports `aria-expanded="false"` and `#site-nav-panel` is not visible.
- **Mobile width.** Evaluate `document.documentElement.scrollWidth` against `window.innerWidth`; the viewport must not be exceeded by more than 1px.

## Gotchas

- The mobile panel is hidden with the HTML `hidden` attribute before opening; assert visibility, not only DOM presence.
- The site header repeats links in the collapsed panel, so scope desktop link checks to `nav[aria-label="主导航"]` rather than all anchors on the page.
- Hydration can change the mobile toggle state briefly; wait for the panel or toggle visibility before asserting.
