---
name: verify-personalwebsite
description: "Drive the live PersonalWebsite site in a browser to verify user-facing paths (home and navigation, search, blog reading, columns, projects, skills, gallery) and capture screenshots plus state evidence. Use before shipping changes to app/ or components/, after dependency or content-rendering changes, or when asked to verify the site end to end."
---

# Verify PersonalWebsite

This project is a Next.js 16 App Router content site. There is no database and no login. Verification runs the production build locally on an owned port, drives the real pages with Playwright and the system browser, and saves proof under `02_Evidence/screenshots/<run-id>/`.

Read `features/README.md` and the matching feature file before driving a path. Do not weaken a journey to make it pass; report an unmet precondition as a failure with the attempted command.

## Launch

Run these from the project root:

```bash
python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch
python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor
```

The helper starts `npm run start -- -p 4317` when `.next/BUILD_ID` exists. If the production build is missing, it runs `npm run build` first. Readiness means an HTTP 200 on `/` whose HTML contains the homepage heading `把学习变成能力`, plus an owned listener on the port in the helper state file. Teardown is always the helper's `cleanup` command; it kills only the process group recorded by this run.

## Doctor

```bash
python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor
```

Doctor is read-only. It requires the state file under `/tmp/verify-personalwebsite-4317/`, a live owned process group, every listener on the port belonging to that group, `GET /` returning 200 with the expected homepage marker, and `GET /api/search?q=AI` returning at least one result. Run doctor first whenever launch or a drive looks wrong.

## Drive

Start a fresh run ID so proof from different runs never mixes:

```bash
python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive all --run-id check-2026-12-19
```

Drive one feature at a time by passing its file stem (`home-navigation`, `search`, `blog-reading`, `columns`, `projects`, `skills`, `gallery`) instead of `all`. The helper requires a passing doctor check before opening the browser, uses Playwright Python with local Chrome (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`) when the bundled Chromium is missing, and records console errors and every failed assertion in `report.json`.

Stable handles used by the recipes include:

- Navigation: `header nav[aria-label="主导航"] a`, mobile toggle `button.nav-toggle`, panel `#site-nav-panel`.
- Search: trigger `button.search-trigger`, dialog `dialog.search-overlay[open]`, input `input[aria-label="搜索关键词"]`, result links `dialog.search-overlay .search-results a`.
- Blog: `#main-content a[href^="/blog/"]`, desktop TOC `nav.article-toc a`, progress `[role="progressbar"][aria-label="阅读进度"]`, copy button `button[aria-label="Copy link"]`.
- Columns: `#main-content a[href^="/columns/"]`, article links inside a column `#main-content a[href^="/blog/"]`; `/notes` must redirect to `/columns`.
- Projects: `#main-content a[href^="/projects/"]`; detail headings are `#main-content h1` and `h2`.
- Skills: `#main-content .skill-card`, card links `a[href^="/skills/"]`; detail `#main-content h1` and back link `a.article-back[href="/skills"]`.
- Gallery: primary nav `header nav[aria-label="主导航"] a[href="/gallery"]`, `#main-content a[href^="/gallery/"]`, home entry `.home-lab-work-grid a`, main image `img.gallery-media-image`, lightbox trigger `.gallery-media .lightbox-trigger`, modal `dialog.mdx-lightbox[open]`, close button `dialog.mdx-lightbox[open] button.mdx-lightbox-close`.

Environment overrides: `VERIFY_PORT` (default `4317`) and `VERIFY_BROWSER` (absolute browser executable path).

## Evidence

Every drive writes to `02_Evidence/screenshots/<run-id>/`:

- One viewport screenshot per asserted state (for example `search-results.png`, `blog-article.png`, `gallery-lightbox.png`).
- Companion `.txt` summaries with the URL, title, headings, visible text excerpt, and observed values.
- `report.json` with each feature, its steps/observations, console errors, and pass/fail status.

Proof standards: exercise the real user path (click and keyboard entry points), capture both the action's resulting state and the side effect visible to a user, and report failure with the exact selector or URL. No test-only endpoints or internal setters are used; `/api/search` is checked by doctor and the UI search dialog is proof for the feature.

Local production preview emits one 404 for `/_vercel/insights/script.js` because Vercel Analytics is platform-injected. Record it in `console_errors`, but do not treat that URL as an app defect on `next start`; any other console or page error is a real finding.

## Cleanup

```bash
python3 .claude/skills/verify-personalwebsite/scripts/verify.py cleanup
```

Cleanup sends `SIGTERM` then `SIGKILL` to the recorded process group only, never by process name, and removes `/tmp/verify-personalwebsite-4317/`. It never deletes `02_Evidence/screenshots/<run-id>/`; run `ls 02_Evidence/screenshots/<run-id>/` after cleanup to confirm the proof remains.

## Helpers

`scripts/verify.py` is executable and ships with the skill:

```bash
python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch
python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor
python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive all
python3 .claude/skills/verify-personalwebsite/scripts/verify.py cleanup
```

The feature map in `features/` is the maintained source for the journeys. Run `/maintain-verification-skill` after route, selector, or content-model changes that invalidate the map.
