Sync today's homework from Learn@VCS (https://learn.vcs.net, Valley Christian) into my Synced@VCS app. Work quietly and finish in one pass.

Project folder: {{PROJECT_FOLDER}}
Read {{PROJECT_FOLDER}}/config.json. `artifactUrl` is the Synced@VCS app link, and `classes` is my class list.

Steps:
1. Open the built-in browser (mcp__Claude_Browser__ tools) at https://learn.vcs.net/my/ with preview_start (url), then read the page text. If the URL ends up on /login/ (signed out): navigate to https://learn.vcs.net/login/index.php, use find "Student Login", and click that ref (it signs in with Google). Wait about 4 seconds and load https://learn.vcs.net/my/ again. Never type a password or verification code. If Google asks for one, stop and save a doc where every class has status "error", note "Signed out of Learn@VCS. Sign in with Student Login in the Claude app's browser. The next hourly sync will catch up (or press Run now under Scheduled)." and upcoming [].
2. With mcp__Claude_Browser__javascript_tool (action javascript_exec) on the learn.vcs.net tab, run `window.__VCS_CLASSES = <the classes array from config.json>;` and then the ENTIRE contents of {{PROJECT_FOLDER}}/scripts/extract.js, unchanged, in one call. It returns JSON: {date, dayType, classes:[{key, day, name, short, color, courseId, teacher, quarter, lessonTitle, lessonDates, classDate, url, status, homework:[lines], lessonText:[lines], note}]}. Each class's lesson is its most recent one on or before today, using that class's own A or B date, so tomorrow's classes show the lesson whose homework is due tomorrow. If it returns signedOut: true, sign in as in step 1 and run it once more.
3. For each class with status "ok" or "no_section", add these from its homework lines ONLY:
   - title: a short assignment title, at most 8 words (e.g. "Riemann Sums circuit worksheet").
   - summary: one plain sentence saying what to do and any due date or quiz.
   - noHomework: true when nothing is assigned ("None", a break, only a goodbye, or only an "if absent" task).
   Never invent work.
4. Build upcoming: tests, quizzes, projects, due dates and school events (no school, distance-learning days, field trips, study days, finals schedule) mentioned ANYWHERE in each class's lessonText or homework that fall on or after today. Each item is {classKey, kind: "test"|"quiz"|"project"|"due"|"event", title (short), date: "YYYY-MM-DD" or null, when: the teacher's wording}.
   - A and B days alternate on school days (weekends skipped), and dayType says which one today is.
   - "Next class" means that class's next meeting.
   - In "Dec 2(A)/3(B)" or "Dec 8/9", the first date is the A day and the second is the B day. Use the one for that class's day.
   - A weekday name means the next such date.
   - Leave out anything already past.
5. Remove lessonText from every class. Save with the artifact database tools (db_get / db_write, or the ArtifactData tool): the artifact is artifactUrl (its slug is the last part of the link), collection "days", doc id = the date (YYYY-MM-DD). First read that doc. Then write {date, dayType, updatedAt: the current time as an ISO string, source: "scheduled", classes:[...], upcoming:[...]}, passing if_version if the doc already exists. Never touch the "checks" collection (those are my checkboxes).
6. Google Calendar (skip this step if config.json has no `calendars`). Use the Google Calendar connector tools (list_events, create_event, update_event, delete_event). Build the items dated today or later:
   - Homework: each class with status "ok", noHomework false and homework lines. It's due at that class's next meeting after its classDate. A and B days alternate on school days (weekends skipped), and today's dayType says which one today is. Calendar `homework`, id `hw-<key>-<chapterid from url>`, title "<short>: <title>".
   - Each upcoming item with a date: test/quiz go on `tests`, project on `projects`, due on `deadlines`, event on `events`. Id `up-<classKey>-<kind>-<date>`, title "<short>: <title>". Skip items with no date.
   - My reminders: read the artifact's "reminders" collection. Each reminder with a due date and done false goes on `reminders`, id `rem-<doc id>`, title = its text. If a reminder is done, delete its event if one exists.
   For each item, call list_events on its calendar with fullText = the id, startTime 30 days ago and endTime 120 days ahead. If an event exists, update_event only when the title, date or description changed. Otherwise create_event. Every event is all-day (startTime = date at 00:00, endTime = the next day at 00:00, allDay true), availability FREE, overrideReminders [{method: popup, minutes: 300}] (7 PM the night before). The description is the summary (or the teacher's when-text), then "Teacher: X · Lesson: Y", then an "Open lesson plan in Learn@VCS" link to the class url, then a last line `<small>synced-vcs-id: <id></small>`. Never touch events without a synced-vcs-id, and never delete class events.
7. Finish with a 2-3 line summary: A or B day, what's due tomorrow, the next test or quiz, and how many calendar events were added or updated.
