// Valley Christian Learn@VCS Homework — extractor.
// Run inside a learn.vcs.net tab (the Claude browser pane, via javascript_tool).
// It reads each class's "Lesson Plans & Homework" tab, picks the newest quarter
// book that has started, finds the lesson page for the target date (or the most
// recent one before it), and returns only the Homework section.
// To target a date other than today, also set `window.__VCS_DATE = "2026-12-01"` first.

await (async () => {
// Classes come from config.json. Run `window.__VCS_CLASSES = <config.json "classes" array>` first.
const CLASSES = window.__VCS_CLASSES || [];
if (!CLASSES.length) return { error: "No classes. Set window.__VCS_CLASSES from config.json before running this script." };
const SITE = "https://learn.vcs.net";

// ---------- date helpers (same logic as the homework page) ----------
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const pad = (n) => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
function localToday() { const t = new Date(); return iso(t.getFullYear(), t.getMonth(), t.getDate()); }
function schoolStartYear(isoDate) { const [y, m] = isoDate.split("-").map(Number); return m >= 8 ? y : y - 1; }
// "Nov 30/Dec 1" -> ["2026-11-30","2026-12-01"]; "December 4/7" -> [Dec 4, Dec 7]; "November 24 - DL Day" -> [Nov 24]
function parseTitleDates(title, startYear) {
  const t = title.replace(/\(.*?\)/g, " ").split(/\s[-–—]\s|:/)[0];
  let month = null; const out = [];
  for (const part of t.split(/\/|&|,/)) {
    const m = part.trim().match(/^(?:([A-Za-z]+)\.?\s+)?(\d{1,2})(?:st|nd|rd|th)?\b/);
    if (!m) continue;
    if (m[1]) { const mm = MONTHS[m[1].toLowerCase().slice(0, 3)]; if (mm === undefined) continue; month = mm; }
    if (month === null) continue;
    out.push(iso(month >= 7 ? startYear : startYear + 1, month, +m[2]));
  }
  return out;
}
// A page titled "Nov 30/Dec 1" is the same lesson taught on the A date (first) and the B date (second).
function classDateOf(dates, day) { return dates.length > 1 && day === "B" ? dates[1] : dates[0]; }
// The class's newest lesson that met on or before the target date.
// For a class meeting today that's today's lesson; for tomorrow's classes it's their last meeting,
// whose homework is due tomorrow.
function pickChapter(chapters, target, startYear, day) {
  let best = null;
  for (const c of chapters) {
    const dates = parseTitleDates(c.title, startYear);
    if (!dates.length) continue;
    const classDate = classDateOf(dates, day);
    if (classDate > target) continue;
    if (!best || classDate > best.classDate) best = { ...c, dates, classDate };
  }
  return best;
}
function splitHomework(lines) {
  const i = lines.findIndex((l) => /^\s*home\s*work\s*:?\s*$/i.test(l));
  if (i >= 0) return { found: true, lines: lines.slice(i + 1) };
  const j = lines.findIndex((l) => /^\s*home\s*work\s*[:\-–]/i.test(l));
  if (j >= 0) return { found: true, lines: [lines[j].replace(/^\s*home\s*work\s*[:\-–]\s*/i, ""), ...lines.slice(j + 1)].filter(Boolean) };
  return { found: false, lines: [] };
}

// ---------- page fetching ----------
async function getDoc(path) {
  const r = await fetch(path.startsWith("http") ? path : SITE + path, { credentials: "include" });
  if (/\/login\//.test(r.url)) throw Object.assign(new Error("signed_out"), { code: "signed_out" });
  return new DOMParser().parseFromString(await r.text(), "text/html");
}
function htmlToLines(el) {
  const html = el.innerHTML
    .replace(/<a\s[^>]*href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, txt) => {
      const url = href.replace(/&amp;/g, "&");
      const label = txt.replace(/<[^>]+>/g, "").trim();
      return !label || label === url || label === href ? url : `${txt} (${url})`;
    })
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h\d|tr|ul|ol|table|section)>/gi, "\n");
  const tmp = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html").body;
  return tmp.textContent.split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
}

async function extractClass(cls, target, startYear) {
  const base = { key: cls.key, day: cls.day, name: cls.name, teacher: cls.teacher, short: cls.short, color: cls.color, courseId: cls.courseId };
  // 1. Lesson Plans & Homework tab -> quarter books
  const course = await getDoc(`/course/view.php?id=${cls.courseId}`);
  const tab = [...course.querySelectorAll("a")].find((a) => /lesson\s*plan/i.test(a.textContent) && /section=/.test(a.href));
  const sec = await getDoc(tab ? tab.href.replace(/#.*/, "") : `/course/view.php?id=${cls.courseId}&section=2`);
  const books = [...sec.querySelectorAll('#region-main a[href*="/mod/book/view.php"]')]
    .map((a) => ({ title: a.textContent.trim(), href: a.href, q: +((a.textContent.match(/quarter\s*(\d)/i) || [])[1] || 0) }))
    .filter((b) => b.q)
    .sort((a, b) => b.q - a.q);
  if (!books.length) return { ...base, status: "not_posted", note: "No quarter lesson-plan book found." };

  // 2. Newest quarter that has a lesson on/before the target date
  for (const book of books) {
    const bd = await getDoc(book.href);
    const chapters = [...bd.querySelectorAll(".book_toc a[href*='chapterid=']")]
      .map((a) => ({ title: a.textContent.trim(), url: new URL(a.getAttribute("href"), book.href).href }));
    const cur = bd.querySelector(".book_toc strong");
    if (cur) chapters.unshift({ title: cur.textContent.trim(), url: book.href });
    const ch = pickChapter(chapters, target, startYear, cls.day);
    if (!ch) continue;
    // 3. Read that lesson page
    const cd = ch.url === book.href ? bd : await getDoc(ch.url);
    const content = cd.querySelector(".book_content") || cd.querySelector("#region-main");
    const lines = htmlToLines(content);
    if (lines[0] && lines[0].replace(/\s+/g, " ") === ch.title.replace(/\s+/g, " ")) lines.shift();
    const hw = splitHomework(lines);
    return {
      ...base,
      quarter: book.q,
      lessonTitle: ch.title,
      lessonDates: ch.dates,
      classDate: ch.classDate,
      url: ch.url,
      status: hw.found ? "ok" : "no_section",
      homework: hw.lines,
      // Whole lesson (trimmed) so tests and quizzes mentioned outside Homework can be found.
      lessonText: lines.slice(0, 60).map((l) => l.slice(0, 300)),
    };
  }
  return { ...base, status: "not_posted", note: "No lesson plan posted for this date yet." };
}

async function vcsExtract(target = window.__VCS_DATE || localToday()) {
  const startYear = schoolStartYear(target);
  const classes = [];
  for (const cls of CLASSES) {
    try { classes.push(await extractClass(cls, target, startYear)); }
    catch (e) {
      if (e.code === "signed_out") return { date: target, signedOut: true, classes: [] };
      classes.push({ key: cls.key, day: cls.day, name: cls.name, teacher: cls.teacher, short: cls.short, color: cls.color, courseId: cls.courseId, status: "error", note: String(e.message || e) });
    }
  }
  // A or B day: whichever day's classes have a lesson dated today.
  let a = 0, b = 0;
  for (const c of classes) if (c.classDate === target) c.day === "A" ? a++ : b++;
  return { date: target, dayType: a > b ? "A" : b > a ? "B" : null, classes };
}

return await vcsExtract();
})();
