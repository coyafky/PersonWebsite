# AGENTS

This file is for AI agents (Hermes, Claude Code, Codex) working in this project.
It is the single authoritative engineering contract. `AGENT.md`, `CLAUDE.md` and
`ALMA.md` are pointers, not parallel copies — if they disagree with this file, this
file wins.

## Pstack Workflow

This repo also follows the pstack single-developer loop. Start from `00_Cockpit/00_Home.md` and keep `00_Cockpit/PLAN.md`, `LOG.md`, and `GOTCHAS.md` current.

- Project skills live in `.claude/skills/`; `.agents/skills/` has matching symlinks for Pi/Codex, and `.pi/prompts/` provides bare slash aliases such as `/poteto-mode`.
- Flow: `/recall` or `/ketchup` → `/reframe` / `/sharpen` / `/in-your-own-words` → `/poteto-mode` → `/blast-radius` or the project verify skill → commit and log → `/reflect` when lessons repeat.
- Write feature specs in `01_Specs/features/<slug>.md` before large changes; keep local acceptance evidence in `02_Evidence/screenshots/<run-id>/` (ignored by git) and decisions in `00_Cockpit/decision-log.tsv` for long or unattended work.
- Pstack heavy routes (`/arena`, `/swarm`, `/interrogate`) are installed; their light dependencies (`how`, `why`, `in-your-own-words`) are present too.

## Verification

- `verify-personalwebsite` is this project's browser proof skill: `.claude/skills/verify-personalwebsite/SKILL.md`. Run `python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch`, then `doctor`, then `drive all --run-id <id>` (or one feature), and always finish with `cleanup`.
- The maintained map is `.claude/skills/verify-personalwebsite/features/`. Update it when routes, selectors, or content contracts change, or run `/maintain-verification-skill`.
- Raw proof (`02_Evidence/screenshots/<run-id>/`: PNG, TXT summaries, `report.json`) stays local. Only `02_Evidence/screenshots/.gitkeep` is tracked; never force-add screenshots or reports. Record the run id, command, result, and failures in `00_Cockpit/LOG.md`.
- Never report a skipped path as verified through another path; a failed precondition is a failure.
- Full workflow and commit boundaries: `docs/agent/verification-workflow.md`.

## Project Overview

Personal website / knowledge garden for 冯科雅 (Coya Feng): a knowledge hub, a
portfolio, and a public growth log in one site.

Content types: blog posts, learning notes (course / topic / book collections),
project case studies, skill write-ups, gallery pieces, and weekly/diary entries.
Everything is authored as Markdown/MDX under `content/` — **there is no CMS and no
database**. Content is the source of truth; components only render it.

## Build Commands

Use Node >=26.13 and pnpm 11.28.2. Run `pnpm install --frozen-lockfile`, then `pnpm dev` on port 3100. Run `pnpm check`, `pnpm content:audit`, `pnpm images:check`, `pnpm gallery:check`, `pnpm build`, then `pnpm test` against dist before publishing.

## Architecture

Shirone source mode uses Astro 7, Svelte 5, Tailwind 4, Stylus and Pagefind. Keep the upstream homepage in src/pages/[...page].astro. Use src/config for the theme, src/coya/routes.ts for the site directory and src/pages/[...section].astro for collection pages.

Edit originals under content/. scripts/prepare.mjs runs before dev, check and build. Only published entries enter src/content/posts, src/content/library and src/catalog.json. Never edit or commit those generated paths. Never scan content/inbox. Public docs are limited to docs/research and docs/architecture. Preserve old blog slugs via permalinkConfig.

## Content Standards

All Chinese content under `content/` must follow `docs/agent/content-style-guide.md`.

Voice-driven authoring (口述 → 博客) follows `docs/agent/voice-to-blog-workflow.md`. Skill deconstruction and capability governance follow `docs/agent/skill-deconstruction-workflow.md`.
Visual asset selection follows `docs/research/visual-writing-tools.md`; mermaid
sizing behavior is documented in `docs/agent/mermaid-mobile-readability.md`.
Private raw material lives in `~/Documents/Coya/VoiceToBlog/`, never in this repository.

Frontend and UI work follows `docs/agent/ui-design-rules.md` (restraint, no decorative gradients/glows/badges, stable hover/loading states, multi-viewport browser verification).

The style guide is the single authoritative writing spec, based on
[ruanyf/document-style-guide](https://github.com/ruanyf/document-style-guide) (public domain).

- Read it before writing blog / weekly / projects / course-list / book-list / learning / diary / career content.
- It also defines the figure policy: when to insert a diagram, and which tier to use
  (mermaid / HTML-to-PNG / AI image generation).
## Security Baseline

- Validate all input server-side
- Never trust client-provided identity, scope, or permissions
- Store secrets in `.env.local` — never commit credentials
- No secrets in logs or error messages
- No database in this project: there is no SQL, no RLS, and no ORM to configure.

## Engine Guidance

- Complex multi-file changes, new features → Claude Code
- Quick targeted fixes, single-file changes → Codex
- Deploy, monitor, notify, schedule → Hermes
- UI/UX exploration before coding → Claude Design (human step)

## Deployment

- Platform: Vercel (primary). A self-hosted box also exists — see `docs/` before touching deploy.
- Production: `main` branch → automatic deploy. Do not push without review.
- Preview: feature branches → preview deployment.
- PUBLIC_SITE_URL controls the canonical site URL. Verify the domain before deploying.

## Commit Conventions

- One commit per meaningful change
- Never commit `.env.local`, credentials, or local tooling config (`.npmrc` is gitignored)
- Commit messages: `type(scope): summary` in the imperative mood
