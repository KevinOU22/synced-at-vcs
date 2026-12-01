---
version: 1
slug: "app-index-html"
primary_target: "app/index.html"
related_targets: []
---

Scope: app/index.html, the Synced@VCS homework planner (Claude artifact, installable Mac app). Mode: Operate.
Audience/job: one Valley Christian student on a Mac after school. They need to know what to do tonight for tomorrow's classes, what today's classes assigned, and which quizzes, tests, projects and deadlines are coming, and then check items off.
Constraints: data comes only from Learn@VCS lesson plans. Sync now uses the Claude app's browser. The student rejected a generic AI dashboard look and chose the category standard, styled like Notion.

## Direction contract
THESIS: One Notion-style document page per school day. No dashboard tiles or stat cards; it reads like a page in the student's own workspace.
OWN-WORLD: Notion's workspace language. Warm-neutral white (#fff, #37352f text) or #191919 in dark. Sidebar on #f7f7f5/#202020. System UI sans. Notion select-tag colors, one per class. 16px square to-do checkboxes that fill blue. Gray callouts, chevron toggles, and a thin-ruled database table.
STORY: Open the app and see the date title, A/B day properties, and when it last synced. Then read Due tomorrow (unchecked work first), then From today's classes, then the Coming up table. Check items off, expand Full assignment for the teacher's text, and press Sync now if a teacher posted late.
FIRST VIEWPORT: 240px sidebar (workspace name, three section links with counts, A day and B day class lists, Install as Mac app). Top bar: breadcrumb, prev/next/Today, last-synced time, blue Sync now on the right. Document column at most 900px: 72px page icon, 40px date title, three property rows, divider, Due tomorrow to-do blocks.
FORM: canon (the standing exit, chosen by the user), referenced to Notion. seed:5b8d69080f844b4f
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
