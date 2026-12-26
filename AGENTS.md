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
- Never report a skipped path as verified through another path; a failed precondition is a failure. Local `next start` logs a known 404 for `/_vercel/insights/script.js` (Vercel Analytics is platform-injected).
- Full workflow and commit boundaries: `docs/agent/verification-workflow.md`.

## Project Overview

Personal website / knowledge garden for 冯科雅 (Coya Feng): a knowledge hub, a
portfolio, and a public growth log in one site.

Content types: blog posts, learning notes (course / topic / book collections),
project case studies, skill write-ups, gallery pieces, and weekly/diary entries.
Everything is authored as Markdown/MDX under `content/` — **there is no CMS and no
database**. Content is the source of truth; components only render it.

## Build Commands

```bash
npm install
npm run dev            # local dev server
npm run build          # production build (prebuild runs images:check)
npm run typecheck      # tsc --noEmit
npm run lint           # eslint .
npm run test           # node --test over lib/**/*.test.ts
npm run content:audit  # content lint (frontmatter, links, assets)
npm run mdx:check      # MDX fence / static-props checks
npm run images:check   # image manifest (needs `images:manifest` first)
npm run gallery:check  # gallery asset checks
```

⚠️ There is **no `npm run check`** in this repo (a common assumption worth avoiding).
Run the gates above individually.

## Architecture

```text
app/                     Next.js App Router routes only
  (site)/page.tsx          homepage composition root
  (site)/gallery/          gallery list + detail routes
components/              React components (server by default)
  home/                    homepage sections
  gallery/                 gallery entry / media / prompt panel
lib/
  content/reader.ts        content loading: gray-matter + Zod + status filtering
  content/schemas.ts       frontmatter schemas — the contract for all content
  *.ts                     pure helpers (view models, metadata, formatting)
content/                 Markdown/MDX content, one directory per kind
public/                  static assets (images, gallery, diagrams)
docs/                    specs and agent handoffs
```

Dependency direction: `routes → composition → feature components → UI primitives`,
and `routes → view model → content reader → schemas`. Components never read the
filesystem; `lib/content/reader.ts` owns all file IO and owns status filtering
(`published` / `archived` / `draft`) so no caller has to re-implement it.

Stack: Next.js 16.2.7 (App Router) · React 19 · TypeScript · MDX · Zod · gray-matter.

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
- Gates before publishing: `npm run typecheck`, `npm run lint`, `npm run test`,
  `npm run content:audit`. Adding images also requires `npm run images:check`
  (already wired into `prebuild`).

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
- `NEXT_PUBLIC_APP_URL` controls canonical/OG/sitemap URLs. If unset, URLs fall back
  to a hardcoded Vercel host — verify the built value before deploying across machines.

## Commit Conventions

- One commit per meaningful change
- Never commit `.env.local`, credentials, or local tooling config (`.npmrc` is gitignored)
- Commit messages: `type(scope): summary` in the imperative mood
