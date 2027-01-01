// Builds the site and checks that it keeps the old addresses and stays public-safe (root ADR 0015, #443).
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

before(() => execSync("hugo --minify --gc", { stdio: "inherit" }));

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const norm = (p) => p.replace(/\\/g, "/");
const markdown = () => walk("content").map(norm).filter((f) => f.endsWith(".md"));
const isDraft = (file) => /^draft: true$/m.test(readFileSync(file, "utf8").split("\n---")[0]);
const pages = () => walk("public").map(norm).filter((f) => f.endsWith("index.html") && !f.includes("/page/") && !f.startsWith("public/examples/") && !/<meta http-equiv=refresh/.test(readFileSync(f, "utf8"))).map((f) => f.slice("public/".length));

test("every lesson and glossary page that isn't a draft keeps its old address", () => {
  let checked = 0;
  for (const file of markdown().filter((f) => /^content\/(courses\/[^/]+|glossary)\/[^/_][^/]*\.md$/.test(f))) {
    const address = file.replace(/^content\//, "").replace(/\.md$/, "");
    assert.equal(existsSync(`public/${address}/index.html`), !isDraft(file), `${address}${isDraft(file) ? " is a draft" : ""}`);
    checked++;
  }
  assert.ok(checked > 380, `only ${checked} pages checked`);
  for (const path of ["courses/computer-science-principles/loops-explore", "courses/artificial-intelligence-foundations/encryption", "glossary/abstraction", "calendar", "search", "units"]) {
    assert.ok(existsSync(`public/${path}/index.html`), path);
  }
});

test("the three courses are there, with the old home page buttons", () => {
  for (const course of ["computer-science-principles", "artificial-intelligence-foundations", "computer-science-discoveries"]) assert.ok(existsSync(`public/courses/${course}/index.html`), course);
  const home = readFileSync("public/index.html", "utf8");
  for (const name of ["AP Computer Science Principles", "Artificial Intelligence in the World", "Computer Fundamentals"]) assert.match(home, new RegExp(name));
  assert.match(home, /href=\S*\/courses\/computer-science-principles\/#today/, "the old buttons jump to today (#689)");
  assert.match(home, /\.profile \.buttons[\s\S]*replaceWith/, "on a school day, today's lessons replace the buttons (#689)");
});

test("every page has a language, one h1, a skip link, and every image an alt attribute", () => {
  for (const path of pages()) {
    const html = readFileSync(`public/${path}`, "utf8");
    assert.match(html, /<html lang=/, path);
    assert.equal((html.replace(/<template.*?<\/template>/gs, "").match(/<h1[ >]/g) ?? []).length, 1, `${path}: one h1`);
    assert.match(html, /href=#main|href="#main"/, `${path}: skip link`);
    for (const img of html.match(/<img[^>]*>/g) ?? []) assert.match(img, /\salt[\s=>]/, `${path}: ${img.slice(0, 80)}`);
  }
});

test("no lesson shows an unrendered shortcode, and the custom ones work", () => {
  for (const path of pages()) assert.doesNotMatch(readFileSync(`public/${path}`, "utf8"), /\{\{[<%]/, path);
  const lesson = readFileSync("public/courses/computer-science-principles/loops-explore/index.html", "utf8");
  assert.match(readFileSync("public/courses/computer-science-principles/binary-numbers/index.html", "utf8"), /<details style=/, "the old site's collapse, with its dotted line");
  assert.match(lesson, /Iteration<\/strong>|Iteration<\/a><\/strong>/);
  assert.match(lesson, /CC BY-NC-SA 4\.0/);
});

test("videos are named, not linked: no lesson still points at /videos/", () => {
  for (const file of markdown()) assert.doesNotMatch(readFileSync(file, "utf8"), /src="\/videos\//, file);
});

test("nothing private or personal is here: no tests, Canvas or grading files, and no emails or phone numbers in the writing", () => {
  for (const dir of ["assessments", "canvas", "grading"]) assert.ok(!existsSync(dir), `${dir}/ must stay out`);
  for (const file of markdown()) {
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, `${file}: an email`);
    assert.doesNotMatch(text, /\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/, `${file}: a phone number`);
  }
});

// Lesson dates (root ADR 0015, #444).
// One class day on the old site's calendar (#689): its block, up to the next day or month.
const day = (html, date) => (html.match(new RegExp(`id=(?:mon-)?${date}><h3[\\s\\S]*?(?=<div class=archive-(?:month|year) |$)`)) ?? [""])[0];
const lessonOn = (html, date) => [...day(html, date).matchAll(/class=entry-link[^>]*href=\S*?(\/courses\/[^ >]+)/g)].map((m) => m[1]);
const calendar = () => readFileSync("public/calendar/index.html", "utf8");

test("AP CSP's Loops Explore lands on 2027-01-04", () => {
  assert.ok(lessonOn(calendar(), "2027-01-04").includes("/courses/computer-science-principles/loops-explore/"));
  assert.match(day(calendar(), "2027-01-04"), /Loops Explore<\/h3><div class=entry-content[^>]*>AP Computer Science Principles</);
  assert.deepEqual(lessonOn(readFileSync("public/courses/computer-science-principles/index.html", "utf8"), "2027-01-04"), ["/courses/computer-science-principles/loops-explore/"]);
});

test("a No School day has no lesson, and a Shorter Classes day still does", () => {
  assert.match(day(calendar(), "2026-09-07"), /Labor Day/);
  assert.deepEqual(lessonOn(calendar(), "2026-09-07"), [], "Labor Day (No School)");
  assert.equal(lessonOn(calendar(), "2026-08-26").length, 3, "All School Mass (Shorter Classes)");
});

test("AI in the World starts over on 2027-01-04, with its first lesson", () => {
  const first = readdirSync("content/courses/artificial-intelligence-foundations").filter((f) => /^[^_].*\.md$/.test(f))
    .map((f) => ({ f, text: readFileSync(`content/courses/artificial-intelligence-foundations/${f}`, "utf8") }))
    .filter((p) => !isDraft(`content/courses/artificial-intelligence-foundations/${p.f}`))
    .sort((a, b) => Number(a.text.match(/^weight: (\d+)/m)[1]) - Number(b.text.match(/^weight: (\d+)/m)[1]))[0].f.replace(/\.md$/, "");
  assert.ok(lessonOn(calendar(), "2027-01-04").includes(`/courses/artificial-intelligence-foundations/${first}/`));
});

test("Computer Fundamentals has no dates in Q3", () => {
  const html = readFileSync("public/courses/computer-science-discoveries/index.html", "utf8");
  assert.doesNotMatch(html.slice(html.indexOf("id=2027-01")), /class=entry-link style/, "no lesson in 2027");
});

// Lesson parts (root ADR 0015, #445).
test("Iteration's glossary page lists Loops Explore on a card with its course and day, as on the old site (#690)", () => {
  const html = readFileSync("public/glossary/iteration/index.html", "utf8");
  assert.match(html, /<h2>Lessons<\/h2>/);
  assert.match(html, /Loops Explore<\/h3><div class=entry-content[^>]*>AP Computer Science Principles · Mon, Jan 4<\/div><a class=entry-link[^>]*href=\S*\/courses\/computer-science-principles\/loops-explore\//);
});

test("a unit page is a path of its lessons with their days, then its games and its words, each word linking the lessons that define it", () => {
  const unit = readFileSync("public/courses/computer-science-principles/units/lists-loops-and-traversals/index.html", "utf8");
  const trail = unit.slice(unit.indexOf("class=breadcrumbs"), unit.indexOf("<h1"));
  assert.deepEqual([...trail.matchAll(/<a href=\S*?>([^<]+)<\/a>/g)].map((m) => m[1]), ["Courses", "AP Computer Science Principles", "Units"], "its trail goes through its course");
  assert.match(trail, /<a href=\/ class=home-icon aria-label=Home /, "it starts with a house that says Home");
  const [, lessons, games, words] = unit.split(/<h2 id=(?:lessons|games|vocabulary)>/);
  assert.match(lessons, /<li class=idea data-last=2027-01-04><h3><a href=\S*\/loops-explore\/>Loops Explore<\/a><\/h3><p class=dated-path-date>Mon, Jan 4<\/p>/);
  assert.match(lessons, /Lists Make<\/a><\/h3><p class=dated-path-date>Tue, Dec 1&nbsp;&nbsp;&ndash;&nbsp;&nbsp;Thu, Dec 10|Lists Make<\/a><\/h3><p class=dated-path-date>Tue, Dec 1\s*–\s*Thu, Dec 10/);
  assert.deepEqual([...games.matchAll(/class=game-square data-game=list-tracer data-level=(\w+)/g)].map((m) => m[1]), ["lists", "loops"]);
  assert.match(words, /<dt><a href=\/glossary\/iteration\/>Iteration<\/a>(?:<\/dt>)?\s*<dd>[\s\S]*?<a href=\/glossary\/condition\/>condition<\/a>[\s\S]*?Found in <a href=\S*\/loops-explore\/>Loops Explore<\/a>/);
});

test("a course's units page lists its units in teaching order, and every old unit address forwards to its course", () => {
  const listed = (course) => [...readFileSync(`public/courses/${course}/units/index.html`, "utf8").matchAll(/<h3><a href=\S*\/units\/([a-z-]+)\/>/g)].map((m) => m[1]);
  assert.deepEqual(listed("computer-science-principles"), ["digital-information", "the-internet", "intro-to-app-design", "variables-conditionals-and-functions", "data", "lists-loops-and-traversals"]);
  let forwarded = 0;
  for (const course of ["computer-science-principles", "artificial-intelligence-foundations", "computer-science-discoveries"]) {
    assert.match(readFileSync(`public/courses/${course}/index.html`, "utf8"), new RegExp(`class=button href=/courses/${course}/units/>Units`));
    for (const unit of readdirSync(`public/courses/${course}/units`, { withFileTypes: true }).filter((file) => file.isDirectory()).map((file) => file.name)) {
      assert.match(readFileSync(`public/units/${unit}/index.html`, "utf8"), new RegExp(`http-equiv=refresh content="0; url=https://www\\.mrlevine\\.com/courses/${course}/units/${unit}/"`), unit);
      forwarded++;
    }
  }
  assert.equal(forwarded, readdirSync("public/units", { withFileTypes: true }).filter((file) => file.isDirectory()).length, "nothing is left at the old addresses");
  assert.doesNotMatch(readFileSync("public/sitemap.xml", "utf8"), /mrlevine\.com\/units\//, "the sitemap has only the new addresses");
});

test("the last day of a page with endsUnit: true is a diamond (#690, #960)", () => {
  const lesson = readFileSync("public/courses/computer-science-principles/lists-explore/index.html", "utf8");
  assert.equal((lesson.match(/unit-progress-dot is-joined"? href=\S*lists-make\/#day-\d/g) ?? []).length, 7, "a line joins Lists Make's 8 days");
  assert.equal((lesson.match(/unit-progress-dot is-test"? href=\S*lists-make\/#day-8/g) ?? []).length, 1, "only its last day is a diamond");
  const make = readFileSync("public/courses/computer-science-principles/lists-make/index.html", "utf8");
  assert.equal((make.match(/<a class="?unit-progress-dot[^>]*is-here/g) ?? []).length, 1, "the ring is on one day, never all 8");
});

test("a lesson's header has its class day, unit, QR button and the unit's dots; Prev and Next stay in its course (#687)", () => {
  const lesson = readFileSync("public/courses/computer-science-principles/loops-explore/index.html", "utf8");
  assert.match(lesson, /<a href=\/courses\/computer-science-principles\/#2027-01-04 title="View in Calendar">Mon, Jan 4<\/a>/);
  assert.match(lesson, /<a href=\/courses\/computer-science-principles\/units\/lists-loops-and-traversals\/ title="View Unit">Lists, Loops, and Traversals<\/a>/);
  assert.match(lesson, /class=post-qr-button/);
  assert.equal((lesson.match(/<a class="?unit-progress-dot/g) ?? []).length, 20, "one dot per class day in the unit");
  assert.match(lesson, /class="?unit-progress-dot is-here"? href=\/courses\/computer-science-principles\/loops-explore\//);
  const nav = lesson.slice(lesson.indexOf("paginav"));
  assert.match(nav, /class=prev href=\S*\/courses\/computer-science-principles\/lists-make\//);
  assert.match(nav, /class=next href=\S*\/courses\/computer-science-principles\/loops-investigate\//);
});

test("every lesson's Prev and Next stay inside its own course (#687)", () => {
  for (const path of pages().filter((p) => /^courses\/[^/]+\/[^/]+\/index\.html$/.test(p))) {
    const course = path.split("/")[1];
    const html = readFileSync(`public/${path}`, "utf8");
    for (const [, href] of html.slice(html.indexOf("paginav") >= 0 ? html.indexOf("paginav") : html.length).matchAll(/class="?(?:prev|next)"? href=(\S+)/g)) {
      assert.match(href, new RegExp(`/courses/${course}/`), `${path} -> ${href}`);
    }
  }
});

// Videos live in the media bucket (root ADR 0014, #446).
test("every lesson video has its file, captions and poster in the bucket", async () => {
  const names = new Set(markdown().flatMap((f) => [...readFileSync(f, "utf8").matchAll(/\{\{< video name="([^"]+)"/g)].map((m) => m[1])));
  assert.ok(names.size >= 38, `only ${names.size} videos used`);
  for (const name of names) {
    for (const ext of ["mp4", "vtt", "jpg"]) {
      const res = await fetch(`https://media.mrlevine.com/videos/${name}.${ext}`, { method: "HEAD" });
      assert.equal(res.status, 200, `${name}.${ext}`);
    }
  }
});

test("Binary's glossary page has the video", () => {
  assert.match(readFileSync("public/glossary/binary/index.html", "utf8"), /how-computers-work-data-and-binary\.mp4/);
});

const footerText = (html) => html.slice(html.indexOf("<footer")).replace(/<[^>]+>/g, " ").replace(/&#183;/g, "·").replace(/\s+/g, " ");

test("every page's footer has the license and a link to the source on GitHub (#678)", () => {
  for (const path of pages()) {
    const html = readFileSync(`public/${path}`, "utf8");
    assert.match(footerText(html), /CC BY-NC-SA 4\.0 · Source on GitHub/, path);
    assert.match(html, /href=https:\/\/github\.com\/mrlevine-org\/mrlevine\.com>GitHub/, path);
  }
});

test("a remix (another title) credits mrlevine.com in its footer and lessons; his own site doesn't credit itself (#678)", () => {
  const lesson = "courses/computer-science-principles/loops-explore/index.html";
  assert.doesNotMatch(readFileSync(`public/${lesson}`, "utf8"), /mrlevine\.com's lessons|Remix of/);
  const out = mkdtempSync(join(tmpdir(), "fork-"));
  execSync(`hugo --minify -d "${out}"`, { stdio: "ignore", env: { ...process.env, HUGO_TITLE: "Mr. Pauley" } });
  const text = readFileSync(join(out, lesson), "utf8").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  assert.match(text, /by Mr\. Pauley is licensed/);
  assert.match(text, /adapted from mrlevine\.com's lessons , which adapt Code\.org/);
  assert.match(readFileSync(join(out, lesson), "utf8"), /<a href=https:\/\/www\.mrlevine\.com\/>mrlevine\.com's lessons<\/a>/);
  assert.match(footerText(readFileSync(join(out, lesson), "utf8")), /Remix of mrlevine\.com/);
});

// Games (classroom ADR 0006, #834).
test("/games/ lists List Tracer, whose page has a square per level and its script", () => {
  assert.match(readFileSync("public/games/index.html", "utf8"), /href=\S*\/games\/list-tracer\//);
  const html = readFileSync("public/games/list-tracer/index.html", "utf8");
  assert.match(html, /class=game-square data-game=list-tracer data-level=lists/);
  assert.match(html, /class=game-square data-game=list-tracer data-level=loops/);
  assert.match(html, /aria-label="Play List Tracer: Lists" disabled><img src=\/games\/list-tracer\/lists\.svg alt /);
  assert.match(html, /<script type=module src=\/games\/list-tracer\/game\.js>/);
  for (const file of ["game.js", "questions.js"]) assert.ok(existsSync(`public/games/list-tracer/${file}`), file);
  for (const file of ["classroom.js", "grades.js"]) assert.ok(existsSync(`public/games/${file}`), file);
  assert.match(readFileSync("public/index.html", "utf8"), /href=\S*\/games\/[^>]*>(<span>)?Games/, "the menu has Games");
});

test("a lesson has its level's square, and each level's start screen links the other lessons that use it (#844, #846)", () => {
  const found = (page) => readFileSync(`public/${page}/index.html`, "utf8").match(/<p class=game-found>Found in ?(.*?)<\/p>/)[1];
  const all = found("games/list-tracer");
  for (const [level, lesson] of [["lists", "lists-investigate"], ["loops", "loops-investigate"]]) {
    const page = `courses/computer-science-principles/${lesson}`;
    assert.match(readFileSync(`public/${page}/index.html`, "utf8"), new RegExp(`class=game-square data-game=list-tracer data-level=${level} `));
    assert.match(all, new RegExp(`<a data-level=${level} href=/${page}/>`));
    assert.doesNotMatch(found(page), new RegExp(lesson), "a lesson doesn't link itself");
  }
});

// A lesson's assignment as a path (root ADR 0023, #850).
test("Loops Explore's assignment is a path of 3 steps, each with its place and time, and a popup for each place", () => {
  const html = readFileSync("public/courses/computer-science-principles/loops-explore/index.html", "utf8");
  const path = html.slice(html.indexOf("<ol class=path>"), html.indexOf("</ol></div>", html.indexOf("<ol class=path>")));
  const steps = path.split(/<li class="?step[^>]*>/).slice(1);
  assert.equal(steps.length, 3);
  for (const step of steps) {
    assert.match(step, /class="step-place is-(game|journal|code)"/);
    assert.match(step, /class=step-time>~\d+ mins</);
  }
  assert.match(steps[0], /<a href=\/glossary\/iteration\/>Iteration<\/a>/, "a term links to its glossary page");
  assert.match(steps[2], /<h3[^>]*>Complete levels? [\d–]+<\/h3>/);
  assert.deepEqual([...html.matchAll(/<dialog class=how-to id=how-to-(\w+)/g)].map(([, place]) => place), ["code", "journal"], "only for its own places");
});

// A class day's heading in a path: no number, and never the only thing after itself.
test("a path's day headings count up from 1, each with a step after it", () => {
  for (const file of markdown().filter((f) => /^content\/courses\//.test(f))) {
    const marks = [...readFileSync(file, "utf8").matchAll(/^\{\{< day (\d+) >\}\}\n(.*)$/gm)];
    assert.deepEqual(marks.map((m) => Number(m[1])), marks.map((_, i) => i + 1), file);
    for (const [, day, next] of marks) assert.match(next, /^\{\{< (?!day|\/path)/, `${file}: day ${day}`);
  }
});

// Every assignment is a path whose times fit its class days (root ADR 0023, 0024, #852).
const assignment = (text) => {
  const i = text.indexOf("\n## Assignment\n");
  if (i < 0 || text.slice(0, i).split("<!--").length > text.slice(0, i).split("-->").length) return null;
  const rest = text.slice(i + 15);
  const end = rest.search(/^## /m);
  return end < 0 ? rest : rest.slice(0, end);
};
const lessons = () => markdown().filter((f) => /^content\/courses\/[^/]+\/[^/_][^/]*\.md$/.test(f) && !isDraft(f));

test("every lesson's assignment is a path, with no todo outside it", () => {
  let paths = 0;
  for (const file of lessons()) {
    const a = assignment(readFileSync(file, "utf8"));
    if (!a) continue;
    assert.match(a, /^\{\{< path >\}\}$/m, file);
    const outside = a.replace(/\{\{< step [\s\S]*?\{\{< \/step >\}\}/g, "");
    assert.doesNotMatch(outside, /^### /m, `${file}: a todo outside a step`);
    paths++;
  }
  assert.ok(paths > 150, `only ${paths} paths`);
});

// Over their class days on their own times, until Mr. Levine fits them (#855).
const overDays = ["project-make-a-recommendation-part-1", "project-designing-an-app-part-2", "filtering-and-cleaning-data", "exploring-two-columns"];

// Lessons trimmed to leave time to teach (root ADR 0025), by course and weight; the rest join as they're trimmed.
const trimmed = {
  "computer-science-principles": (weight) => weight >= 560,
  "artificial-intelligence-foundations": (weight) => weight <= 40,
};

test("a lesson's step times add up to at most 40 minutes a class day once trimmed, or 50 before", () => {
  for (const file of lessons()) {
    const text = readFileSync(file, "utf8");
    if (!assignment(text)) continue;
    const address = file.replace(/^content\//, "").replace(/\.md$/, "");
    const html = readFileSync(`public/${address}/index.html`, "utf8");
    const minutes = [...html.matchAll(/class=step-time>~(\d+) mins</g)].reduce((sum, m) => sum + Number(m[1]), 0);
    const days = Number((text.match(/^days: (\d+)/m) ?? [0, 1])[1]);
    const [, course, name] = address.split("/");
    const limit = trimmed[course]?.(Number(text.match(/^weight: (\d+)/m)?.[1])) ? 40 : 50;
    if (overDays.includes(name)) assert.ok(minutes > 50 * days, `${name} fits now: take it off overDays`);
    else assert.ok(minutes <= limit * days, `${address}: ${minutes} minutes in ${days} day(s)`);
  }
});

test("a step in two places shows one split badge, and each place's badge opens its popup (#857, #1104)", () => {
  const html = readFileSync("public/courses/artificial-intelligence-foundations/how-ai-uses-data/index.html", "utf8");
  assert.match(html, /<span class=step-places><button type=button class="step-place is-code" data-place=code aria-haspopup=dialog aria-label="How to use Code.org">Code.org<\/button>\s*<button type=button class="step-place is-journal" data-place=journal aria-haspopup=dialog aria-label="How to use Unit Journal">Unit Journal<\/button>\s*<\/span>/);
  assert.doesNotMatch(html, /step-then|class=step-how/);
});

test("a Code.org step lists its stretch of levels by their groups' names (#1102)", () => {
  const steps = (lesson) => readFileSync(`public/courses/artificial-intelligence-foundations/${lesson}/index.html`, "utf8");
  assert.match(steps("talking-to-machines"), /Complete levels 1–6<\/h3><ul class=step-levels><li><strong>1:<\/strong> AI Predictions<\/li><li><strong>2–4:<\/strong> Prompting AI</);
  assert.match(steps("beyond-words"), /Complete levels 3–5<\/h3><ul class=step-levels><li><strong>3:<\/strong> Scenario-Based Prompting</);
});

test("every lesson with a Code.org step says its course, unit and lesson there, and search doesn't read the popups (#1104)", () => {
  let popups = 0;
  for (const file of lessons()) {
    const html = readFileSync(`public/${file.replace(/^content\//, "").replace(/\.md$/, "")}/index.html`, "utf8");
    if (!html.includes("data-place=code")) continue;
    assert.match(html, /<th scope=row>Course<\/th><td>[^<]+<\/td><\/tr><tr><th scope=row>Unit<\/th><td>\d+[a-z]?: [^<]+<\/td><\/tr><tr><th scope=row>Lesson<\/th><td>\d+: /, file);
    popups++;
  }
  assert.ok(popups > 130, `only ${popups} popups`);
  assert.doesNotMatch(readFileSync("public/index.json", "utf8"), /Launch Code\.org in Canvas|\/how-to\//);
});

test("/games/ lists Finish the Sentence, whose page has a square for each level and its script, and its old address forwards", () => {
  assert.match(readFileSync("public/games/index.html", "utf8"), /href=\S*\/games\/finish-the-sentence\//);
  const html = readFileSync("public/games/finish-the-sentence/index.html", "utf8");
  assert.match(readFileSync("public/games/next-word/index.html", "utf8"), /http-equiv=refresh content="0; url=https:\/\/www\.mrlevine\.com\/games\/finish-the-sentence\/"/);
  for (const level of ["little-context", "lots-of-context"]) assert.match(html, new RegExp(`class=game-square data-game=next-word data-level=${level}`));
  assert.match(html, /<template data-start=next-word><nav class=breadcrumbs aria-label=Breadcrumb><a href=\/games\/>Games<\/a>.*?<a href=\/games\/finish-the-sentence\/>Finish the Sentence<\/a>.*?<\/nav><p class=game-how>See what AI says, add a clue, then tap what it says now\.<\/p><p class=game-time>3 min<\/p>/);
  assert.match(html, /<script type=module src=\/games\/next-word\/game\.js>/);
  assert.ok(existsSync("public/games/next-word/choices.json"));
});

// Finish the Sentence's rounds (classroom ADR 0015, #1390).
test("Finish the Sentence's rounds each have 4 different choices, likeliest first, and a clue that changes the AI's word", () => {
  const { levels } = JSON.parse(readFileSync("static/games/next-word/choices.json", "utf8"));
  assert.deepEqual(Object.keys(levels), ["little-context", "lots-of-context"]);
  for (const [level, rounds] of Object.entries(levels)) {
    assert.ok(rounds.length >= 25, `${level}: enough that a play of 7 rarely repeats`);
    assert.equal(new Set(rounds.map((r) => r.start)).size, rounds.length, `${level}: no clue twice`);
    for (const { start, end, first, choices } of rounds) {
      const words = choices.map(([w]) => w);
      assert.ok(start && end, start);
      assert.equal(words.length, 4, start);
      assert.equal(new Set(words).size, 4, start);
      assert.ok(choices.every(([w, now, was], i) => /^[a-z]+$/.test(w) && now >= 0 && was >= 0 && (i === 0 || now <= choices[i - 1][1])), start);
      for (const i of [1, 2]) assert.ok(choices.reduce((s, c) => s + c[i], 0) < 100.5, start);
      // The game says AI says its first word "most", so no word left out can be likelier.
      assert.ok(choices[0][1] > 50, start);
      // The word without the clue is one of the 4, at its odds there, and the clue moves the AI off it.
      assert.ok(words.indexOf(first[0]) > 0, start);
      assert.equal(first[1], choices[words.indexOf(first[0])][2], start);
    }
  }
});

// Finish the Sentence in the AI course (classroom ADR 0009, #864).
test("The AI's Brain holds Finish the Sentence's two levels, little context first", () => {
  const html = readFileSync("public/courses/artificial-intelligence-foundations/the-ais-brain/index.html", "utf8");
  const cards = [...html.matchAll(/class=game-square data-game=next-word data-level=([a-z-]+)/g)].map((m) => m[1]);
  assert.deepEqual(cards, ["little-context", "lots-of-context"]);
});

// A lesson's goal and standards (root ADR 0028).
test("Traversals Practice shows one goal, with standards that all show at one tap (#949)", () => {
  const html = readFileSync("public/courses/computer-science-principles/traversals-practice/index.html", "utf8");
  assert.match(html, /<p class=goal>Debug and write programs that traverse lists\.<\/p>/);
  assert.match(html, /<span>AAP-2\.O<\/span> · <span>3A-AP-14<\/span> · <span>3B-AP-10<\/span><\/summary>/);
  assert.match(html, /<strong>AP Computer Science Principles<\/strong>[\s\S]*?<details open><summary><strong>AAP-2<\/strong>[\s\S]*?<details open><summary><strong>AAP-2\.O<\/strong>[\s\S]*?<p><strong>AAP-2\.O\.3<\/strong>/);
  assert.match(html, /<strong>CSTA Computer Science Standards \(2017\)<\/strong>[\s\S]*?<strong>3B-AP-10<\/strong>/);
  assert.doesNotMatch(html, /<details[^>]* open[ >][^>]*class=standards|class=standards[^>]* open/, "it starts closed");
});

// Ideas are questions, their answers closed (root ADR 0029).
test("Traversals Practice asks 4 questions, each with a closed answer, and the code to guess about stays visible (#956)", () => {
  const html = readFileSync("public/courses/computer-science-principles/traversals-practice/index.html", "utf8");
  const ideas = html.slice(html.indexOf("id=lesson>"), html.indexOf("id=assignment>")).split("<li class=idea>").slice(1);
  assert.equal(ideas.length, 4);
  for (const idea of ideas) {
    assert.match(idea, /<h3 [^>]*>[\s\S]*?\?<a hidden/);
    assert.equal((idea.match(/<details/g) ?? []).length, 1);
    assert.match(idea, /<details class="?answer"?><summary><strong>See the answer<\/strong><\/summary>/);
    assert.doesNotMatch(idea, /<details[^>]* open/);
  }
  assert.ok(ideas[1].indexOf("cities") < ideas[1].indexOf("<details"));
});

test("an idea is only its question, something to look at, and its answer: no other text (#974)", () => {
  const course = "content/courses";
  const lessons = readdirSync(course, { recursive: true }).filter((file) => file.endsWith(".md")).map((file) => [file, readFileSync(join(course, file), "utf8")]).filter(([, text]) => text.includes("{{< goal >}}"));
  assert.ok(lessons.length > 0);
  for (const [file, text] of lessons) {
    const [above, ...ideas] = text.split(/^## Lesson$/m)[1].split(/^## Assignment$/m)[0].split(/^### /m);
    assert.equal(above.trim(), "", `${file}: question 1 comes first`);
    for (const idea of ideas) {
      const [question, ...rest] = idea.split("\n");
      const other = rest.join("\n").replace(/^{{< collapse >}}[\s\S]*?^{{<\/ collapse >}}$/m, "").replace(/^```[\s\S]*?^```$/gm, "").replace(/^!\[.*\]\(.*\)$|^{{< video .*>}}$|^\|.*\|$/gm, "").trim();
      assert.match(question, /\?$/, `${file}: "${question}" is a question`);
      assert.doesNotMatch(idea, /^{{< collapse >}}\s+(?!1\. )\d+\. /m, `${file}: "${question}" has an answer that starts like a numbered list`);
      assert.equal(other, "", `${file}: "${question}" has other text`);
    }
  }
});

test("a lesson's assignment lists its terms in the order the lesson introduces them (#1151)", () => {
  // Already taught: each keeps its order until its course runs again.
  const taught = ["computer-science-discoveries/conditionals", "computer-science-principles/binary-numbers", "computer-science-principles/debugging", "computer-science-principles/the-need-for-addressing"];
  let checked = 0;
  for (const file of markdown().filter((f) => f.startsWith("content/courses/") && !taught.some((lesson) => f.endsWith(`/${lesson}.md`)))) {
    const text = readFileSync(file, "utf8");
    const introduced = [...text.matchAll(/{{% define "([^"]+)"/g)].map((m) => m[1]);
    const listed = [...text.matchAll(/{{< terms ([^>]*)>}}/g)].flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((term) => term[1])).filter((term) => introduced.includes(term));
    if (listed.length < 2) continue;
    assert.deepEqual(listed, introduced.filter((term) => listed.includes(term)), file);
    checked++;
  }
  assert.ok(checked > 40, `only ${checked} lessons checked`);
});

test("the calendars link each day of a lesson that takes several, and a one-day lesson has no day (#976)", () => {
  for (const page of ["courses/computer-science-principles", "calendar"]) {
    const html = readFileSync(`public/${page}/index.html`, "utf8");
    for (let day = 1; day <= 8; day++) assert.match(html, new RegExp(`computer-science-principles/lists-make/#day-${day}\\b`), `${page}, day ${day}`);
    assert.doesNotMatch(html, /loops-explore\/#day/);
  }
});

test("a game's squares are only pictures: each has its file and a name for screen readers", () => {
  const pages = readdirSync("public", { recursive: true }).filter((file) => file.endsWith("index.html")).map((file) => readFileSync(join("public", file), "utf8"));
  const squares = pages.flatMap((html) => html.match(/<(a|button)[^>]*class=game-square[\s\S]*?<\/\1>/g) ?? []);
  assert.ok(squares.length >= 10, `${squares.length} squares`);
  for (const square of squares) {
    assert.match(square, /aria-label=("[^"]+"|\w+)/);
    assert.ok(existsSync(join("public", square.match(/<img src=(\S+\.svg)/)[1])), square);
    assert.equal(square.replace(/<[^>]*>/g, "").trim(), "", "no words");
  }
});

test("the home page holds its next class days, so nothing loads or moves after it shows (#1004)", () => {
  const html = readFileSync("public/index.html", "utf8");
  const days = [...html.matchAll(/class="archive-month home-today" data-day=([\d-]+)/g)].map((m) => m[1]);
  assert.ok(days.length > 0 && days.length <= 60, `${days.length} days`);
  assert.deepEqual(days, [...days].sort());
  for (const page of ["index.html", "calendar/index.html"]) assert.doesNotMatch(readFileSync(`public/${page}`, "utf8"), /DOMContentLoaded/, page);
});

test("a lesson's pictures have their size, so nothing moves, and drawings load with the page, not when an answer opens", () => {
  let drawings = 0;
  for (const path of pages()) {
    for (const img of readFileSync(`public/${path}`, "utf8").match(/<img src="?\/images\/[^>]*>/g) ?? []) {
      assert.match(img, /\?v=[0-9a-f]{8}\b.*width=[1-9]\d* height=[1-9]\d*/, `${path}: ${img}`);
      if (/^<img src="?\S+\.svg/.test(img)) drawings++, assert.doesNotMatch(img, /loading=/, `${path}: ${img}`);
    }
  }
  assert.ok(drawings >= 30, `${drawings} drawings`);
});

test("the glossary lists every word under its letter, with its definition, and each letter can be jumped to", () => {
  const html = readFileSync("public/glossary/index.html", "utf8");
  const words = markdown().filter((file) => /^content\/glossary\/[^_]/.test(file) && !isDraft(file));
  assert.equal((html.match(/<dt>/g) ?? []).length, words.length);
  const letters = [...html.matchAll(/<h2 id=(\w) class=letter>/g)].map((m) => m[1]);
  assert.deepEqual([...html.matchAll(/<a href=#(\w)>/g)].map((m) => m[1]), letters);
  assert.deepEqual(letters, [...new Set(words.map((file) => readFileSync(file, "utf8").match(/^title: "?(.)/m)[1].toLowerCase()))].sort());
});

// The goal is the lesson's summary (root ADR 0029).
test("a lesson with a goal opens with it, and its card shows it (#955)", () => {
  const html = readFileSync("public/courses/computer-science-principles/traversals-practice/index.html", "utf8");
  assert.match(html, /class="post-content md-content">\s*<h2 id=goal>/);
  const unit = readFileSync("public/courses/computer-science-principles/units/lists-loops-and-traversals/index.html", "utf8");
  assert.match(unit, /Traversals Practice[\s\S]{0,200}Debug and write programs that traverse lists\./);
});

test("Traversals Practice's ideas are a path of 4, before the assignment's, and older lessons keep plain headings (#951)", () => {
  const read = (lesson) => readFileSync(`public/courses/computer-science-principles/${lesson}/index.html`, "utf8");
  const html = read("traversals-practice");
  const lesson = html.slice(html.indexOf("id=lesson>"), html.indexOf("id=assignment>"));
  assert.equal((lesson.match(/<li class=idea><h3 /g) ?? []).length, 4);
  assert.equal((lesson.match(/<ol class=path>/g) ?? []).length, 1);
  assert.match(lesson, /on the AP exam\?[\s\S]*<\/ol>/);
  assert.match(html.slice(html.indexOf("id=assignment>")), /<ol class=path>\s*<li class="?step[^>]*>/);
  assert.doesNotMatch(read("binary-numbers"), /class=idea/);
});

test("search checks titles, so a word or a lesson comes first by its own name (#1058)", () => {
  const module = { exports: {} };
  new Function("module", "exports", readFileSync("../../packages/theme/assets/js/fuse.basic.min.js", "utf8"))(module, module.exports);
  const { fuseopts } = JSON.parse(execSync("hugo config --format json")).params;
  const fuse = new module.exports(JSON.parse(readFileSync("public/index.json", "utf8")), { ...fuseopts, ignoreLocation: true });
  for (const [query, address] of [["list", "/glossary/list/"], ["binary", "/glossary/binary/"], ["encryption", "/courses/artificial-intelligence-foundations/encryption/"], ["list tracer", "/games/list-tracer/"]]) {
    assert.equal(new URL(fuse.search(query)[0].item.permalink).pathname, address, query);
  }
});

test("search knows each page's kind, with what its look needs, and finds units and courses (#1061)", () => {
  const index = JSON.parse(readFileSync("public/index.json", "utf8"));
  const find = (kind, title) => index.find((item) => item.kind === kind && item.title === title);
  assert.equal(find("term", "List").definition, "An ordered collection of elements");
  assert.ok(existsSync(`public${find("game", "List Tracer").image}`));
  const { first, last, when, course } = find("lesson", "Lists Make");
  assert.deepEqual([first, last, when, course], ["2026-12-01", "2026-12-10", "Tue, Dec 1 – Thu, Dec 10", "AP Computer Science Principles"]);
  assert.equal(find("unit", "Lists, Loops, and Traversals").course, "AP Computer Science Principles");
  assert.ok(find("course", "Computer Fundamentals"));
  const page = readFileSync("public/search/index.html", "utf8");
  assert.match(page, /role=status/, "how many results is read out");
  assert.match(page, /aria-label=Search/);
});

test("every page's top row has Sign in and the account icon, both hidden until the page knows which, and a remix has neither (#1088)", () => {
  for (const path of pages()) {
    const html = readFileSync(`public/${path}`, "utf8");
    assert.match(html, /<button type=button class=account-in hidden>Sign in<\/button>/, path);
    assert.match(html, /<button type=button class=account-icon aria-controls=account aria-expanded=false aria-label="Your account"[^>]* hidden>/, path);
  }
  assert.match(readFileSync("layouts/_partials/account.html", "utf8"), /\{\{- if eq site\.Title "Mr\. Levine" \}\}/);
});

test("every page's search bar links to the search page, with that page ready to swap in and no Search in the menu (#1086)", () => {
  const box = /<input id=searchInput [^>]*aria-label=Search/;
  for (const path of pages()) {
    const html = readFileSync(`public/${path}`, "utf8");
    assert.match(html, /<a class=top-search href=\/search\/ /, path);
    assert.doesNotMatch(html.match(/<ul id=menu.*?<\/ul>/s)[0], /Search/, path);
    if (path === "search/index.html") assert.doesNotMatch(html, /id=search-page/);
    else assert.match(html.match(/<template id=search-page.*?<\/template>/s)[0], box, path);
  }
  const js = readFileSync("public/index.html", "utf8").match(/data-js=(\S+?\.js)/)[1];
  assert.ok(existsSync(`public${js}`));
  assert.ok(readFileSync("public/search/index.html", "utf8").includes(js), "the same script as the search page's own");
});

test("the Units button lines up with its page's title when there's no day to view (#1085)", () => {
  assert.match(readFileSync("public/courses/computer-science-discoveries/index.html", "utf8"), /<a href=# id=today class=button title="View Today" hidden>/);
});

test("a unit's page has a bar for each game its lessons ask for, under the lesson (#910)", () => {
  const html = readFileSync("public/courses/computer-science-principles/units/lists-loops-and-traversals/index.html", "utf8");
  const lessons = html.match(/<ol class="path dated-path">.*?<\/ol>/s)[0].split('<li class=idea').slice(1);
  const bars = lessons.flatMap((row) => [...row.matchAll(/data-progress=(\S+?)>/g)].map(([, level]) => [row.match(/<h3><a [^>]*>([^<]*)/)[1], level]));
  assert.deepEqual(bars, [["Lists Investigate", "list-tracer/lists"], ["Loops Investigate", "list-tracer/loops"]]);
  for (const [, level] of bars) assert.ok(html.includes(`data-game=${level.replace("/", " data-level=")} `), `${level}: its square fills the bar in`);
});

test("the contact form posts to heyyy with a label for every field, and every page's menu links to it (#1066, #1087)", () => {
  const html = readFileSync("public/contact/index.html", "utf8");
  const form = html.slice(html.indexOf("<form"), html.indexOf("</form>"));
  assert.match(form, /method=post action=\/api\/form/);
  assert.match(form, /name=_thanks value=\/contact\/sent\//);
  for (const name of ["Name", "Email", "Message", "website"]) assert.match(form, new RegExp(`<label[^>]*>[^<]+<(?:input|textarea) name=${name}[ >]`), name);
  assert.match(form, /<select name="I'm a" required>/);
  assert.ok(existsSync("public/contact/sent/index.html"));
  assert.doesNotMatch(html, /adapted from/, "it isn't from Code.org");
  for (const path of pages()) assert.match(readFileSync(`public/${path}`, "utf8").match(/<ul id=menu.*?<\/ul>/s)[0], /<a href=\/contact\/>/, path);
});

test("search has each question a lesson asks, and each opens at its place on the page (#1072)", () => {
  const lessons = JSON.parse(readFileSync("public/index.json", "utf8")).filter((item) => item.questions);
  let checked = 0;
  for (const { permalink, questions, content } of lessons) {
    const html = readFileSync(`public${new URL(permalink).pathname}index.html`, "utf8");
    for (const { id, title } of questions) {
      assert.ok(html.includes(`<h3 id=${id}>`), `${permalink}#${id}`);
      assert.ok(content.includes(title), `${title}: its text can be found`);
      checked++;
    }
  }
  assert.ok(checked > 450, `only ${checked} questions`);
});

test("between pages, the old one is gone before the next one comes in (#1081)", () => {
  const css = readFileSync(`public${readFileSync("public/index.html", "utf8").match(/\/assets\/css\/stylesheet\.\w+\.css/)[0]}`, "utf8");
  const [, out] = css.match(/::view-transition-old\(root\)\{animation:(\d+)ms[^}]*page-out/);
  const [, wait] = css.match(/::view-transition-new\(root\)\{animation:\d+ms ease-out (\d+)ms[^}]*page-in/);
  assert.equal(wait, out);
});

// A list of 3 has 2 commas, so one comma alone is the kind Mr. Levine doesn't want: "Read a loop, and change it" (2026-12-30).
test("a goal has commas only in a list of 3 or more", () => {
  for (const file of lessons().filter((f) => readFileSync(f, "utf8").includes("{{< goal >}}"))) {
    const [, goal] = readFileSync(file, "utf8").match(/^summary: (.*)$/m);
    assert.notEqual(goal.split(",").length, 2, `${file}: ${goal}`);
  }
});

// Mr. Levine doesn't endorse them; students use Code.org's AI chat. A source's address can have one, and a person can be called Claude.
test("no page names a paid AI product", () => {
  const paid = /\b(ChatGPT|OpenAI|Gemini|Copilot|Claude(?! (Shannon|Monet))|Grok|Perplexity|Midjourney|DeepSeek)\b/i;
  for (const file of markdown()) assert.doesNotMatch(readFileSync(file, "utf8").replace(/\]\([^)]*\)/g, "]"), paid, file);
});
