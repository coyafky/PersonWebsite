# Skills

The Skills index at `/skills` lists published AI workflow practice entries as cards and opens each entry's `/skills/<slug>` detail page with attribution, brief, and evidence sections. Five teardowns expose dedicated editable diagrams and their WebP renderings: SEO-AEO, ecommerce product page production, the HyperFrames skill collection, the MarketingSkills SEO Audit skill, and the MarketingSkills 53-skill collection. Skill content lives under `content/skills/` with a dedicated schema (`contribution`, `origin`, `license`, `input`, `process`, `output`) and is read through `getSkillPosts()`, which excludes drafts.

## Sub-features

- `skills-list` renders published entries as `SkillCard` articles under `#main-content .skill-card`, each linking to `/skills/<slug>`.
- `skills-open` opens the target case card and reaches `/skills/<slug>`.
- `skills-detail` shows a non-empty `#main-content h1` and a back link (`a.article-back`) whose href is `/skills`.
- `skills-seo-aeo-case` checks the SEO-AEO case is listed on `/skills`.
- `skills-ecommerce-case` opens the ecommerce product page production case from its card, checks both dedicated `.drawio` source links, both dedicated WebP diagrams, the verified GitHub source link, and the structured section count.
- `skills-hyperframes-case` opens the HyperFrames skill collection case from its card, checks its three dedicated `.drawio` links and WebP diagrams, the repo link plus all ten sub-skill `SKILL.md` links, and at least 8 section headings.
- `skills-seo-audit-case` opens the MarketingSkills SEO Audit case from its card, checks its three dedicated `.drawio` links and WebP diagrams, the repo link, the target `SKILL.md`, all nine references/companion file links, and at least 8 section headings.
- `skills-marketingskills-case` opens the MarketingSkills 53-skill collection case from its card, checks its four dedicated `.drawio` links and WebP diagrams, repo link, link to the SEO Audit case, all 53 pinned-commit `SKILL.md` links programmatically, key reference links, tables, and section headings.

## How to get to it (user POV)

- Open `/skills` from the `Skills` primary-nav link, the footer `Work` group, or directly.
- Choose a skill card in the grid.
- Read the detail page, then use the back link to return to `/skills`.

## Driving it with verify.py

Preconditions:

- Doctor passes and at least one published skill entry exists (current content has 6 published skills).

- **List.** Open `/skills`; the final pathname must be `/skills` (not a redirect). `#main-content .skill-card` has at least one card, and every card link href starts with `/skills/`. `skills-list.png` captures the card grid and `skills.txt` records the count, hrefs, and first card.
- **Open detail.** Click the ecommerce case card link; wait for the pathname matching its `/skills/<slug>` href and network idle. `#main-content h1` is non-empty and `#main-content a.article-back[href="/skills"]` exists. `skills-detail.png` and `skills-detail.txt` are saved.
- **SEO-AEO case.** The published card href must be `/skills/2026-12-20-seo-aeo-keyword-research-skill-deconstruction`. Its detail page exposes `/diagrams/skill-execution-architecture.drawio`, `/diagrams/skill-file-roadmap.drawio`, both corresponding `.webp` images, the SEO-AEO source link, plus `/blog/2026-12-14-agent-skill-structure/` (kept in the map; current script asserts the card is listed and drives the ecommerce case in full).
- **Ecommerce product page case.** The published card href must be `/skills/2026-12-20-ecommerce-product-page-production-skill`. Clicking that card must open the detail page with an h1, a back link to `/skills`, at least 5 h2 sections, the dedicated `.drawio` links `/diagrams/ecommerce-product-page-execution.drawio` and `/diagrams/ecommerce-product-page-file-roadmap.drawio`, the matching `.webp` images under `/images/skills/ecommerce-product-page-production/`, and the `T-Chen-CN/ecommerce-product-page-production-skill` GitHub source link.
- **HyperFrames collection case.** The published card href must be `/skills/2026-12-20-hyperframes-skill-collection-teardown`. Clicking that card must open the detail page with an h1, a back link to `/skills`, at least 8 h2 sections, three dedicated diagram links (`hyperframes-collection-execution.drawio`, `hyperframes-skill-dependencies.drawio`, `hyperframes-file-roadmap.drawio`) and their `.webp` images under `/images/skills/hyperframes-collection/`, the GitHub repo link, and all ten sub-skill `SKILL.md` source links.
- **SEO Audit case.** The published card href must be `/skills/2026-12-20-seo-audit-skill-teardown`. Clicking that card must open the detail page with an h1, a back link to `/skills`, at least 8 h2 sections, three dedicated diagram links (`seo-audit-execution.drawio`, `seo-audit-reference-routing.drawio`, `seo-audit-file-roadmap.drawio`) and their `.webp` images under `/images/skills/seo-audit/`, the `coreyhaines31/marketingskills` repo link, the target `SKILL.md`, and all nine reference/companion file links.
- **MarketingSkills collection case.** The published card href must be `/skills/2026-12-20-marketingskills-collection-teardown`. Clicking that card must open the detail page with an h1, a back link to `/skills`, at least 8 h2 sections, at least 9 tables, four dedicated diagram links (`marketingskills-collection-architecture.drawio`, `marketingskills-dependency-map.drawio`, `marketingskills-task-routing.drawio`, `marketingskills-file-tools-roadmap.drawio`) and their `.webp` images under `/images/skills/marketingskills-collection/`, the repo link, a link to the SEO Audit case, and every one of the 53 pinned-commit `skills/<name>/SKILL.md` links.

## Gotchas

- `/skills` must render the collection directly; do not weaken the pathname assertion to accept a redirect to `/projects`.
- Use `#main-content .skill-card` for card assertions and `a[href^="/skills/"]` for links; the card markup is owned by the shared `SkillCard` component.
- `getSkillPosts()` is published-only, so drafts under `content/skills/` are intentionally absent from the list.
- Detail pages reuse the `skills` schema attribution fields (`contribution`, `origin`, `license`); assert heading and back-link href rather than exact attribution text.
- Do not edit `content/skills/` during verification; all journeys use the current build.
