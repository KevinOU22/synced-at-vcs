# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

A single-file HTML page published as a Claude artifact (db, sample, mcp `host:claude_browser`, desktop capabilities) and installed as a Mac app from the Claude desktop app. A Claude scheduled task runs `scripts/extract.js` in the Claude app's browser to collect data. No framework, no build step.

## Users

A Valley Christian High School student (Learn@VCS, a Moodle site). They check it on their Mac, after school around 4 PM and in the evening, to plan the night's homework. Each student runs their own private copy (see SETUP.md).

## Product Purpose

Every school day it collects the **Homework** section from each class's *Lesson Plans & Homework* page on Learn@VCS. That way the student doesn't have to click through seven course pages, quarter books and date chapters. Success means opening the app and knowing in seconds what to do tonight, what today's classes assigned, and what tests, quizzes, projects and deadlines are coming up.

## Positioning

It's built around the school's A/B block schedule and the way these teachers post lesson plans: one page per class meeting, sometimes shared across the A and B dates ("Nov 30/Dec 1"). It knows which classes meet tomorrow, so it can say what is due tomorrow, not just what was posted today.

## Operating Context

- **Classes.** Each student lists their own A day and B day classes in `config.json` (see `config.example.json`). The page and the sync read them from there.
- **Rhythm.** A and B days alternate on school days. There are distance-learning (DL) days, quarter books (Q1–Q4), and teachers who sometimes post late, which is why the Rerun button exists.
- **Daily run.** Automatic at 4 PM on weekdays. Rerun on demand.
- **Teacher pages.** They use the headings Objectives, Classroom Activities, Homework and sometimes Additional Information. Tests and quizzes are often mentioned outside the Homework heading.

## Capabilities and Constraints

- What it shows: tonight's work, meaning homework due tomorrow for tomorrow's classes; homework from today's classes; coming quizzes, tests, projects and due dates across both days; checkboxes to mark work done, kept between visits.
- Every item has a short title and a one-line summary, and expands to the full teacher text with links and a link to the lesson plan.
- Rerun pulls fresh data and only works inside the Claude desktop app (it uses the app's browser).
- The student signs in to Learn@VCS with Google (Student Login). The tool never enters a password.
- It reads only what's on the lesson plan pages and never makes up assignments.

## Brand Commitments

The app is named **Synced@VCS** (it was "Valley Christian Homework"), and it refers to Learn@VCS by name. Visual preference, chosen by the student: the category-standard to-do layout, styled like Notion. The student explicitly does not want a generic AI dashboard look: cards, rounded corners and badges that could belong to any app.

## Evidence on Hand

The real lesson-plan data is collected daily into the artifact's `days` collection. There are no logos or school brand assets in the project. Don't make up school marks or mascots.

## Product Principles

1. Tonight first: the page answers "what do I do tonight" before anything else.
2. The teacher's words are the source of truth. Summaries point back to the full text and the lesson plan.
3. Be honest about gaps. If a teacher hasn't posted, say so instead of hiding the class.
4. One glance, then depth. Titles and summaries up front, details on demand.
