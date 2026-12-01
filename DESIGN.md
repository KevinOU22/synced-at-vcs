---
name: Synced@VCS
description: A Notion-style homework planner, one document page per school day, fed only by Learn@VCS lesson plans.
colors:
  action-blue: "#1f72c9"
  action-blue-dark: "#2a70bd"
  selection-blue: "rgba(35, 131, 226, .14)"
  selection-blue-dark: "rgba(59, 146, 230, .22)"
  page-white: "#ffffff"
  page-dark: "#191919"
  sidebar-warm: "#f7f7f5"
  sidebar-dark: "#202020"
  callout-gray: "#f1f1ef"
  callout-gray-dark: "#252525"
  ink: "#37352f"
  ink-dark: "rgba(255, 255, 255, .86)"
  ink-secondary: "#787774"
  ink-secondary-dark: "rgba(255, 255, 255, .62)"
  ink-tertiary: "#73716c"
  ink-tertiary-dark: "rgba(255, 255, 255, .5)"
  rule: "rgba(55, 53, 47, .09)"
  rule-dark: "rgba(255, 255, 255, .094)"
  rule-strong: "rgba(55, 53, 47, .16)"
  rule-strong-dark: "rgba(255, 255, 255, .16)"
  hover-wash: "rgba(55, 53, 47, .06)"
  hover-wash-dark: "rgba(255, 255, 255, .055)"
  press-wash: "rgba(55, 53, 47, .1)"
  press-wash-dark: "rgba(255, 255, 255, .09)"
  tag-gray-bg: "#ebeced"
  tag-gray: "#5a5955"
  tag-gray-bg-dark: "#373737"
  tag-gray-dark: "rgba(255, 255, 255, .75)"
  tag-brown-bg: "#f4eeee"
  tag-brown: "#7a5a48"
  tag-brown-bg-dark: "#4a3328"
  tag-brown-dark: "#e0b9a2"
  tag-orange-bg: "#fbecdd"
  tag-orange: "#b0560f"
  tag-orange-bg-dark: "#5c3b23"
  tag-orange-dark: "#ffb27a"
  tag-yellow-bg: "#fbf3db"
  tag-yellow: "#8a6a10"
  tag-yellow-bg-dark: "#564328"
  tag-yellow-dark: "#f0cf72"
  tag-green-bg: "#edf3ec"
  tag-green: "#3a7a52"
  tag-green-bg-dark: "#2b4a37"
  tag-green-dark: "#8fd1a6"
  tag-blue-bg: "#e7f3f8"
  tag-blue: "#2a6f97"
  tag-blue-bg-dark: "#1f3d55"
  tag-blue-dark: "#8cc6ef"
  tag-purple-bg: "#f6f3f9"
  tag-purple: "#7b52a8"
  tag-purple-bg-dark: "#3f2e55"
  tag-purple-dark: "#c9a8ef"
  tag-pink-bg: "#faf1f5"
  tag-pink: "#a8457a"
  tag-pink-bg-dark: "#4e2c3c"
  tag-pink-dark: "#f2a7c9"
  tag-red-bg: "#fdebec"
  tag-red: "#c4392e"
  tag-red-bg-dark: "#522e2a"
  tag-red-dark: "#ff9a90"
typography:
  title:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI Variable Display\", \"Segoe UI\", Helvetica, \"Apple Color Emoji\", Arial, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-secondary:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
rounded:
  tag: "3px"
  inline: "4px"
  logo: "5px"
  block: "6px"
spacing:
  hair: "2px"
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "14px"
  xl: "24px"
  section: "34px"
  page-top: "56px"
  page-gutter: "96px"
components:
  nav-item:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui}"
    rounded: "{rounded.block}"
    padding: "4px 10px"
    height: "30px"
  nav-item-hover:
    backgroundColor: "{colors.hover-wash}"
  nav-item-active:
    backgroundColor: "{colors.press-wash}"
    textColor: "{colors.ink}"
  button-ghost:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui}"
    rounded: "{rounded.block}"
    padding: "0 8px"
    height: "28px"
  button-ghost-hover:
    backgroundColor: "{colors.hover-wash}"
    textColor: "{colors.ink}"
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.page-white}"
    typography: "{typography.ui}"
    rounded: "{rounded.block}"
    padding: "0 12px"
    height: "28px"
  select-tag:
    backgroundColor: "{colors.tag-gray-bg}"
    textColor: "{colors.tag-gray}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0 6px"
    height: "20px"
  checkbox:
    rounded: "{rounded.tag}"
    size: "16px"
  checkbox-checked:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.page-white}"
    rounded: "{rounded.tag}"
    size: "16px"
  callout:
    backgroundColor: "{colors.callout-gray}"
    textColor: "{colors.ink}"
    typography: "{typography.body-secondary}"
    rounded: "{rounded.block}"
    padding: "14px 16px"
  callout-error:
    backgroundColor: "{colors.tag-red-bg}"
  callout-progress:
    backgroundColor: "{colors.tag-blue-bg}"
  property-row:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui}"
    height: "34px"
  toggle-summary:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui}"
    rounded: "{rounded.inline}"
    padding: "1px 6px 1px 2px"
  table-cell:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    padding: "7px 8px"
---

# Design System: Synced@VCS

## Overview

**Creative North Star: "A Page in My Own Workspace"**

Synced@VCS is a Notion page, not a dashboard. Each school day is one document: a 72px line-drawn page icon, a 40px date title, three property rows (Day, Tomorrow, Last synced), a hairline divider, then to-do blocks and a thin-ruled database table. The student chose this canon and rejected the generic AI-dashboard look, so the system borrows Notion's workspace language exactly instead of reinterpreting it: warm-neutral ink on white (or near-black in dark), a warm-gray sidebar, the system UI sans, select-tag colors, square blue-fill checkboxes, gray callouts and chevron toggles.

Density is document density. Content sits in a centered column of at most 900px with generous top air (56px) and wide side gutters on desktop (96px). Hierarchy comes from type size and weight and from ink steps (primary, secondary, tertiary), never from containers. Nothing floats: there are no shadows, no cards and no tiles. Depth is a sidebar tint and translucent hover washes.

One chromatic voice acts: action blue, for the Sync now button, checked checkboxes, focus rings and selection. Every other color is a Notion select tag, and tags identify things (a class, a day, a kind of deadline); they never act.

**Key Characteristics:**
- One document page per school day; title, properties, divider, blocks.
- Warm-neutral ink steps carry hierarchy; containers do not.
- Action blue is the only interactive color.
- Notion select tags, 20px tall with 3px corners, one fixed color per class.
- Flat: zero shadows; depth is the sidebar tint and hover washes.
- Light and dark are both first-class, swapped as one token set.

## Colors

Notion's warm-neutral workspace palette, with one blue for action and nine muted select-tag pairs for identity.

### Primary
- **Action Blue** (`action-blue`, dark `action-blue-dark`): the Sync now button, the fill of a checked checkbox, the 2px focus outline. Slightly deeper than Notion's own blue so white label text holds contrast. **Selection Blue** is its translucent partner, used only for `::selection`.

### Neutral
- **Page White / Page Dark** (`page-white`, `page-dark`): the document canvas.
- **Warm Sidebar** (`sidebar-warm`, `sidebar-dark`): the 240px sidebar, one step off the page, separated by a `rule` hairline.
- **Callout Gray** (`callout-gray`, `callout-gray-dark`): neutral callout fill.
- **Warm Ink** (`ink`): titles, item titles, body text. **Secondary Ink** (`ink-secondary`): property keys, summaries, section subtitles, nav labels, toggle labels, table headers. **Tertiary Ink** (`ink-tertiary`): counts, timestamps, completed items, footnotes, the no-checkbox dash.
- **Rule / Strong Rule** (`rule`, `rule-strong`): table borders, the divider, the sidebar edge; `rule-strong` for link underlines and scrollbar thumbs.
- **Hover Wash / Press Wash** (`hover-wash`, `press-wash`): translucent ink fills for hover and for the active nav item. Because they are translucent they work on both page and sidebar.

### Select tags
Nine Notion select-tag pairs (`tag-*-bg` with `tag-*`): gray, brown, orange, yellow, green, blue, purple, pink, red, each with a dark-mode pair. Classes own their hue: AP Calc blue, AP CSA purple, Photo pink, APUSH orange, Physics green, Philosophy brown, AP Lang yellow. Gray is for system facts (the "4 PM auto" sync source). Red is urgency: Test tags, "today/tomorrow" relative dates, the error callout.

### Named Rules
**The One Actor Rule.** Action blue is the only color that means "you can do something." Tag colors never appear on buttons, links or controls.

**The Class Owns Its Hue Rule.** Each class keeps one select-tag color everywhere it appears: its to-do tag, its table tag, and its sidebar square. A new class gets an unused hue, never a reused one. Hues are reserved for classes: the only non-class colored tags are Test and an overdue reminder (both red). Day tags (A day, B day), the other kind tags (Quiz, Project, Due) and the sync-source tag are all gray.

**The Pair Swap Rule.** Every color changes as a light/dark pair under the same token. Never hard-code a light value into a component; the only literal is the white label and checkmark on action blue.

## Typography

**Display Font:** system UI sans (`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", ...`)
**Body Font:** the same stack
**Label/Mono Font:** a mono stack (`SFMono-Regular, Menlo, Consolas`) is defined but not used on screen

**Character:** One family, as Notion does it. Weight and size carry hierarchy; the face stays out of the way so the teacher's words read as the content.

### Hierarchy
- **Title** (700, 40px, 1.2, -0.01em; 32px under 760px): the date title, one per page, balanced wrap.
- **Headline** (600, 24px, 1.3): section headings (Due tomorrow, From today's classes, Coming up), with an inline 14px secondary-ink subtitle on the same baseline.
- **Body** (400 or 500, 16px, 1.5): to-do titles at 500, body text at 400.
- **Body Secondary** (400, 15px, 1.5): one-line summaries, callout text, expanded assignment text, empty states.
- **UI** (400, 14px): sidebar nav, top bar, property rows, table cells, toggle labels, section leads.
- **Meta** (400, 13px): the last-synced stamp, lesson-plan links, the footnote, inline notes.
- **Label** (500, 12px, line-height 1): select tags, sidebar group headers ("A day", "B day"), counts. Sentence case.

### Named Rules
**The Sentence Case Rule.** Every label, header and tag is sentence case at normal tracking. Group headers are 12px tertiary ink, as in Notion's sidebar; nothing is uppercased or letter-spaced.

**The Tabular Count Rule.** Counts and dates in the table use `font-variant-numeric: tabular-nums`.

## Layout

A two-column shell: a 240px sidebar and a flexible main column, filling the viewport height (`100dvh`). The main column has a 45px top bar (breadcrumb, previous/next/Today, last-synced stamp, Sync now pushed right) above a scrolling document. The document column is at most 900px, centered, with 56px top and 120px bottom padding, 24px side gutters, widening to 96px at 1100px and up.

Inside the document, rhythm is tight and block-like. Property rows are a 160px key column plus value, 34px tall, 2px apart. The divider sits 6px above and 22px below. Sections open 34px above their headline. To-do blocks are a 28px checkbox column plus content, 4px apart. Table cells pad 7px 8px.

Under 760px the sidebar is removed, the title drops to 32px, the property key column narrows to 120px, the stamp and non-current breadcrumbs hide, and the document padding drops to 28px/80px. In the installed Mac app the top bar becomes the window drag region with an 84px left inset for the traffic lights, and the sidebar gains 40px top padding. Safe-area insets are respected on every edge.

## Elevation & Depth

Fully flat. The build has no `box-shadow` anywhere. Depth is tonal: the sidebar is one warm step off the page, callouts are a filled gray block, and interactive surfaces show a translucent hover wash. The table and divider use hairline rules, not fills.

### Named Rules
**The Flat Page Rule.** Nothing casts a shadow. If an element needs to separate, it gets a tonal fill or a hairline `rule`, the way a Notion block would.

## Shapes

Small, quiet corners that only appear where Notion has them: 3px on select tags and checkboxes, 4px on inline hover targets (property values, breadcrumb segments, toggles, lesson-plan links, focus rings), 5px on the workspace logo square, 6px on nav items, top-bar buttons and callouts. The table, divider and document have no corners at all. Icons are one 24-grid stroke family at 1.6 stroke weight, round caps and joins, 16px in UI and 72px (1.4 stroke) as the page icon. The sidebar class marker is an 8px square with 2px corners, not a dot.

## Components

### Buttons
- **Shape:** gently rounded (6px), 28px tall.
- **Ghost (top bar):** no fill, secondary ink, 0 8px padding; icon-only variants are 28px square. Hover adds the hover wash and switches to primary ink.
- **Primary (Sync now):** action blue fill, white 500-weight label, 0 12px padding, sync icon leading. Hover brightens by 8% (`filter: brightness(1.08)`). While syncing it is disabled at 55% opacity with a spinning icon (1s linear; still under reduced motion).
- **Focus:** a 2px action-blue outline, 1px offset, on every control.

### Select tags
- **Style:** 20px tall, 0 6px padding, 3px corners, 12px/500 label, tag background with its matching ink. No border.
- **Use:** class tags beside each to-do title and in the table's Class column; day tags (A day, B day) in properties; kind tags (Test, Quiz, Project, Due) in the table; a gray tag for the sync source.

### Property rows
- 34px rows of icon + secondary-ink key (160px) and a value that can hold text and tags. The value cell has a 4px-cornered padding box, ready for Notion-style hover.

### To-do block (signature)
- **Checkbox:** a 16px square, 1.5px primary-ink border, 3px corners. Hover fills with the hover wash. Checked fills action blue with a white check (background transitions over 120ms).
- **Content:** a 500-weight title with its class tag inline, a 15px secondary-ink summary below, then a toggle.
- **Done:** title and summary go tertiary ink, the title strikes through.
- **Quiet (nothing due):** the checkbox is replaced by a tertiary dash icon and the title drops to 400 secondary ink; an external lesson-plan link sits inline at 13px tertiary.

### Toggle
- A native `details` summary: chevron icon plus 14px secondary-ink label ("Full assignment · lesson title"), 4px corners, hover wash. Open rotates the chevron 90° over 150ms ease-out. The body indents 22px and holds the teacher's text as a list and an "Open lesson plan in Learn@VCS" link.

### Callout
- A filled 6px block, 14px 16px padding, icon then 15px text. Neutral gray by default; the red tag background with a red icon for sync errors; the blue tag background with a blue icon for sync progress.

### Database table (Coming up)
- Full-width, 14px, hairline `rule` borders between every row and column, a rule on top, no outer frame or corners. Headers are 400 secondary ink with a leading 16px icon. Row hover washes every cell. Date cells are tabular with a tertiary relative date ("in 3 days"), turning red at today or tomorrow. A done row goes tertiary with a struck-through name. The table scrolls horizontally below 560px rather than collapsing.

### Navigation
- **Sidebar:** workspace row (22px ink-filled logo square holding the sync icon, inverse-colored, plus the name at 14px/600), three section links with icon and right-aligned tabular count, then "A day" and "B day" groups listing classes with their colored square. Items are 30px tall, 6px corners, secondary ink; hover is the hover wash; the active item is the press wash with primary ink at 500. Install as Mac app and the sync schedule sit at the bottom in tertiary 12px.
- **Top bar:** breadcrumb "Synced@VCS / current date" in secondary and primary ink, with a tertiary slash.
- **Mobile:** the sidebar is gone; the top bar carries navigation.

## Do's and Don'ts

### Do:
- **Do** build every new view as a document page: icon, title, property rows, divider, then blocks.
- **Do** use action blue (`action-blue`) only for the primary action, checked state, focus and selection.
- **Do** keep each class on its own select-tag hue everywhere, and give a new class an unused hue.
- **Do** separate with hairline rules (`rule`) and tonal fills, never with shadows.
- **Do** express status with ink steps (primary, secondary, tertiary) and strikethrough, the way the to-do block does.
- **Do** define every new color as a light/dark pair on the same token.

### Don't:
- **Don't** add cards, stat tiles, or rounded containers around content; the student rejected the generic dashboard look.
- **Don't** use pill-shaped badges or count bubbles. Labels are Notion select tags (3px, 20px tall); counts are plain tertiary numbers.
- **Don't** add `box-shadow` to any surface.
- **Don't** uppercase or letter-space labels, or put kicker lines above headings.
- **Don't** introduce a second typeface or a display face; the system UI sans is the whole ramp.
- **Don't** put a tag color on a button, link or control.
