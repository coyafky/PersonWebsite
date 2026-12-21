# PersonalWebsite verification map

This directory is the maintained source for verifying the user-facing behavior of the PersonalWebsite independent site. Read the index first, then use the matching feature file as the recipe.

## Baseline preconditions

- Launch at `http://127.0.0.1:4317` from the project root with `python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch`.
- Require `python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor` to pass before any drive.
- The site is read-only from a browser: no account, no database, no mutation of `content/`.
- Use the production build (`npm run start`); the helper runs `npm run build` if `.next/BUILD_ID` is missing.
- Use a fresh `--run-id` per verification run and keep its artifacts under `02_Evidence/screenshots/<run-id>/`.
- Never drive an instance not started by the helper state for this port.
- Local `next start` logs one 404 for `/_vercel/insights/script.js` because Vercel Analytics is injected only on the platform. Treat that URL as expected local-preview noise, not a route failure; still report any other console or network error.

## Driving conventions

- Start every recipe from the baseline state unless its preconditions say otherwise.
- Prefer the stable roles and selectors listed in each feature file over coordinates or position.
- Treat every helper command as literal. Keep quoted labels and route prefixes unchanged.
- Run browser actions through `verify.py drive <feature> --run-id <id>`; use the feature selector list in `SKILL.md` when diagnosing one path.
- A passing feature must produce evidence files; a screenshot alone without the asserted resulting state is insufficient.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order: `Sub-features`, `How to get to it (user POV)`, `Driving it with verify.py`, and `Gotchas`.

## Features

- [Home and navigation](./home-navigation.md) covers the homepage portal, desktop navigation, mobile menu, and viewport overflow.
- [Home landing journey](./home-landing.md) covers the homepage positioning, four content pathways, representative content, and the project CTA.
- [Search](./search.md) covers the search button, Ctrl/Cmd+K, matching results, opening a result, no-match state, and Escape.
- [Blog reading](./blog-reading.md) covers the writing list, opening an article, TOC, reading progress, and copy-link affordance.
- [Columns](./columns.md) covers `/notes` redirect, the columns index, a column detail, and opening an article from it.
- [Projects](./projects.md) covers the project list and a project case detail.
- [Skills](./skills.md) covers the Skills index cards, opening a skill detail, and its back link to `/skills`.
- [Gallery](./gallery.md) covers the primary nav active state, the visual works list, a gallery detail, search/home detail links, image loading, and the lightbox.
