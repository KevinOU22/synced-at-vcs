# Set up your own Synced@VCS

Synced@VCS runs inside your own Claude account. These steps make you a private copy with your classes, your checkboxes and your own hourly sync. Nothing is shared with whoever made this repo.

## What you need

- The **Claude desktop app** for Mac, with the **Code** tab.
- A Learn@VCS student account. You sign in with Google ("Student Login").

## Steps

1. **Download this repo.** Click the green **Code** button on GitHub, then **Download ZIP**, and unzip it into a folder you'll keep (for example `~/Documents/Synced@VCS`). Or clone it:
   ```bash
   gh repo clone KevinOU22/synced-at-vcs
   ```
2. **Open the folder in Claude.** In the Claude desktop app, open the **Code** tab, start a new session, and choose this folder.
3. **Say:** "Set up Synced@VCS for me using SETUP.md."
4. **Sign in when asked.** Claude opens Learn@VCS in its built-in browser. Click **Log in**, then **Student Login**, and sign in with Google. Claude never types your password.
5. **Tell Claude your A day and B day classes.**
6. When Claude is done, open the Synced@VCS link it gives you and click **Install app** in the top bar. That makes it a Mac app with its own Dock icon.

From then on, it syncs every hour from 2 to 9 PM on weekdays and every 3 hours from 9 AM to 9 PM on weekends, while the Claude app is open.

---

## For Claude: how to set this up

Follow these steps for the person in this folder. Ask before anything you're unsure of.

1. **Classes.** Copy `config.example.json` to `config.json` (never commit `config.json`). Ask the person for their A day and B day classes.
2. **Course ids.** Open https://learn.vcs.net/my/ in the built-in browser and have the person sign in with Student Login. From the course links on My courses (`/course/view.php?id=N`), fill in each class's `courseId`, `name`, `teacher` (from the course title, e.g. "AP Calculus AB - Mr. Smith") and a short `short` label. Give each class a different `color` from: blue, purple, pink, orange, green, brown, yellow. A unique `key` per class (lowercase letters) is enough.
3. **Test the extractor.** On a learn.vcs.net tab, run `window.__VCS_CLASSES = <classes from config.json>;` followed by the full contents of `scripts/extract.js` with the browser's javascript tool. Check that every class returns `status: "ok"` with a sensible `lessonTitle`. Their teachers should use a "Lesson Plans & Homework" tab with "Quarter N" books, one page per date.
4. **Publish the app.** Publish `app/index.html` as a new artifact with the Artifact tool. Use title "Synced@VCS", icon "calendar", and capabilities `{"db": {}, "desktop": {}}`. Put the artifact link in `config.json` as `artifactUrl`.
5. **First sync.** Follow `scheduled-task.md` once yourself, replacing `{{PROJECT_FOLDER}}` with this folder's absolute path, so the app has data right away.
6. **Scheduled tasks.** Create two scheduled tasks with the text of `scheduled-task.md` as the prompt (`{{PROJECT_FOLDER}}` replaced by the absolute path): weekdays with cron `0 14-21 * * 1-5` (hourly 2–9 PM) and weekends with cron `0 9,12,15,18,21 * * 0,6` (every 3 hours, 9 AM–9 PM). Weekend runs re-check Friday's lessons.
7. **Google Calendar (optional).** If the person wants calendar events, have them connect the Google Calendar connector and create six calendars in Google Calendar: Tests and Quizzes, Homework, Projects, Deadlines, School Events, Reminders. Get their ids with list_calendars and save them in `config.json` under `calendars` (keys: tests, homework, projects, deadlines, events, reminders). Step 6 of `scheduled-task.md` then keeps them filled.
8. Give the person the app link and tell them to click **Install app**.
