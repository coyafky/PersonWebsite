# Projects

The projects index lists case studies and opens a project detail with the problem, role, delivery, and design-decision sections. Project content is MDX under `content/projects/` and routes under `/projects/<slug>`.

## Sub-features

- `projects-list` renders project cards linking to `/projects/<slug>`.
- `projects-open` opens the first project case and renders its title as `h1`.
- `projects-sections` exposes the case-study sections and narrative content on the detail page.

## How to get to it (user POV)

- Open `/projects` from the `项目` nav link or directly.
- Choose a project card in the list.
- Read the project case sections.

## Driving it with verify.py

Preconditions:

- Doctor passes and at least one project entry exists (current content lists 8 projects).

- **List.** Open `/projects`; `#main-content a[href^="/projects/"]` has at least one card. `projects-list.png` captures the project grid and `projects-list.txt` records the first href.
- **Open detail.** Click the first project card; wait for `/projects/` and network idle. `#main-content h1` is non-empty, `#main-content h2` has at least one section heading, and the visible text is longer than 300 characters. `projects-detail.png` and `projects-detail.txt` are saved.

## Gotchas

- Project cards include metadata and summaries; assert the href prefix and destination headings instead of matching whole-card text.
- Some project detail pages render MDX components with nested headings; section assertions should count `h2` inside `#main-content`, not global footer/section headings.
- Do not edit `content/projects/` during verification; all journeys use the current build.
