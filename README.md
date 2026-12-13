# Synced@VCS

Your Learn@VCS homework, in one Notion-style page. Built for Valley Christian's A/B block schedule.

Every hour from 2 to 9 PM on weekdays (and every 3 hours, 9 AM–9 PM, on weekends), Synced@VCS reads the **Homework** section of each class's *Lesson Plans & Homework* page on [Learn@VCS](https://learn.vcs.net). It shows:

- **Due tomorrow:** homework from the last lesson of each of tomorrow's classes.
- **From today's classes:** what today's classes assigned.
- **Coming up:** quizzes, tests, projects and due dates across both days, including ones mentioned outside the Homework section.
- **Checkboxes** that stay checked, a short title and summary for each assignment, and the teacher's full text with links.
- **Class pages:** click a class to see its homework, a timeline of the next few class days (homework due, quizzes, tests), recent lessons, and the lesson plan link.
- **Google Calendar (optional):** all-day events in separate calendars (Tests and Quizzes, Homework, Projects, Deadlines, School Events, Reminders) on the day each thing is due, updated on every sync without duplicates.
- **Reminders and Notes:** your own to-dos (ones due tomorrow also show under Due tomorrow) and free-form notes, saved in your app.

It runs inside the Claude desktop app as a Claude artifact. You can install it as a Mac app with its own Dock icon, and the badge counts what's left for tonight.

**Want your own copy?** See **[SETUP.md](SETUP.md)**. You download this folder, open it in Claude, and say "Set up Synced@VCS for me."

## How it finds homework

1. Each course has a **Lesson Plans & Homework** tab with one "Quarter N" book. It uses the newest quarter that has started.
2. Each book has one page per class meeting. A title like `Nov 30/Dec 1` is the same lesson on the A day (first date) and the B day (second date).
3. For each class it picks the newest lesson on or before today, using that class's own A or B date. For tomorrow's classes, that's the lesson whose homework is due tomorrow.
4. Only the lines after the **Homework** heading count as homework. Claude writes a short title and summary from them and never invents work.

## Files

| File | What it is |
| --- | --- |
| `app/index.html` | The Synced@VCS page, published as a Claude artifact |
| `scripts/extract.js` | Reads lesson plans in a learn.vcs.net tab (run by the hourly task) |
| `scheduled-task.md` | Instructions for the hourly Claude task |
| `config.example.json` | Example class list. Your real one is `config.json`, which isn't committed. |
| `SETUP.md` | How to make your own copy |
| `PRODUCT.md`, `DESIGN.md` | Product and design notes |

## Privacy

Signing in to Learn@VCS happens in your own Claude browser, and this repo never sees or stores a password. Your homework and checkboxes live in your own private Claude artifact.

Not affiliated with Valley Christian Schools.
