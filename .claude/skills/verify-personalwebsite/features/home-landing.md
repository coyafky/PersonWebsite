# Home landing journey

The homepage guides a first-time visitor from Coya's positioning to one of four content paths, then provides a project CTA for the next action.

## Sub-features

- `positioning` renders the existing homepage heading and a clear primary explore CTA.
- `pathway-anchor` moves to the four content entry cards.
- `pathway-routes` opens `/skills`, `/international-trade`, `/gallery`, and `/blog` from their cards.
- `project-cta` opens `/projects` from the hero's secondary CTA.

## How to get to it (user POV)

- Open `/`.
- Choose **选择内容入口**.
- Choose one of the four entry cards.
- Return to `/` and choose **看项目案例** for the final action.

## Driving it with verify.py

Preconditions:

- `verify.py doctor` passes.
- The instance was launched from the current production build.

Run `python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive home-journey --run-id <id>`.

The recipe asserts four pathway cards in the order Skills, 外贸专栏, 视觉作品, 写作. It clicks the explore anchor, opens each pathway route, opens `/projects` from the hero CTA, and saves `home-journey-pathways.png`, `home-journey-cta.png`, `home-journey.txt`, and `report.json`.

## Gotchas

- The writing card uses `/blog` even though its pathway key is `writing`.
- Each card is a single link. Representative content is evidence text inside the card, not a second nested link.
- The recipe uses `data-home-pathway` and `data-home-cta` handles owned by the homepage components.
