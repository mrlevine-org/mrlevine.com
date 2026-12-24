# mrlevine

Mr. Levine's classes at www.mrlevine.com (root [ADR 0015](../../docs/adr/0015-port-mrlevine-as-one-site.md)): each course's dated lessons, and a glossary of concepts that links back to the lessons that use them. For his students. The monorepo's root `CLAUDE.md` rules apply; this file adds this site's. Its nouns are in [GLOSSARY.md](GLOSSARY.md).

## How it works

- **A heyyy site** ([root ADR 0013](../../docs/adr/0013-heyyy-sites-in-the-monorepo.md)) on heyyy's shared theme ([packages/theme](../../packages/theme/CLAUDE.md)). When a pull request that changes `sites/mrlevine/` merges, `deploy.yml` tests and builds it, and heyyy serves it at www.mrlevine.com. Commits use the scope `mrlevine`.
- **`content/courses/<course>/<lesson>.md`** is one lesson at `/courses/<course>/<lesson>/`; **`content/glossary/<term>.md`** is one concept at `/glossary/<term>/`. These addresses never change: Canvas and bookmarks use them.
- **Front matter:** `title`, `units` (the unit names, in order, the lesson's last one is its own), `summary` (the goal, in a lesson that has one), `weight` (the order), `days` (class days it takes, default 1), `endsUnit: true` to end a unit like a test (on the unit's progress bar, its last day is a diamond), `draft: true` to hide it. Lesson dates come from `weight` and `days`, skipping weekends and the days in `data/events.yaml`; add a line there for every day off or schedule change. A course's `start` (in its `_index.md`) is a date or a list of them: each start begins its lessons again, so a course can run twice a year.
- **Shortcodes** (`layouts/_shortcodes/`): `collapse`, `define`, `video`, and a lesson's assignment: `path` holding its steps in order ([root ADR 0023](../../docs/adr/0023-a-lessons-assignment-is-a-path.md)). A step is `step` (`place` game, journal or code, or two; `time`; `title`), or one of the repeating ones: `terms`, `question-of-the-day`, `code-org`, `code-org-account`, `new-unit-journal` and `game`. A game's page, `content/games/<game>.md`, gives its cards' one-line `summary`, `chips` and `levels`. How to open the journal and Code.org lives once, in `content/how-to/`. Videos are named, not linked: `{{< video name="x" title="..." >}}` is `media.mrlevine.com/videos/x.mp4` with its captions and poster ([ADR 0014](../../docs/adr/0014-big-media-in-one-r2-bucket.md)).
- **`npm test`** builds the site and checks it (`test/`), including that every video is in the media bucket (needs the network). It needs Hugo installed.

## Writing a lesson

- **Students only see the lesson,** never the Code.org plan it came from: copy or adapt what they need, and speak to them directly ("you").
- **Goal and standards** (root ADRs [0028](../../docs/adr/0028-one-goal-and-its-standards.md) and [0029](../../docs/adr/0029-ideas-as-questions.md)): the headings are `## Goal`, `## Lesson` and `## Assignment`. Under Lesson, each `###` is one idea, in the order he teaches them, written as a question most students would have at that point in the unit. Its answer goes in a `{{< collapse >}}`, which starts closed. Between them goes nothing, or something to look at that adds to the question: a code block, picture, video or table, never a sentence (the tests check). With something to look at, the question asks students to predict or explain it. A video goes there, with a short typed answer and any other visuals inside the answer. The site numbers them as a path (hollow numbers to learn, the assignment's solid ones to do). `## Goal` holds `{{< goal >}}`, which reads the front matter's `summary` (the goal, which the lesson's cards show too: one line that starts with a verb, built from the plan's objectives and checked against each; no "I can") and `standards` (every code the Code.org plan lists, at its finest level). What each code says lives once, in `data/standards.yaml`, copied from Code.org. A lesson with a goal opens with it, so it has no `{{% param summary %}}` line. Tests, chill days and catch-up days have no goal.
- **Start simple, then adapt.** These are defaults, not requirements (Mr. Levine, 2026-12-22). The page is a quick reference he talks over; the assignment is the main event. By default, an idea gets a question, and an answer with a sentence and an example. Adapt Code.org's plan, and add more only when it helps that lesson; say why in the chat.
- **Use the reusable parts** in any amount or order. A journal step is usually a Trace, Plan, Debug, Explain or Research; when none fits, suggest a new type. Write for high schoolers on iPads.
- **Motivation** ([root ADR 0027](../../docs/adr/0027-motivation-on-mrlevine-com.md)), as defaults for lessons written after 2026-12-22:
  - One small choice in the assignment: what it's about, or how to show it (draw, write, or a screenshot of Code.org work). Every option has the same objective and about the same minutes.
  - Guess, then check, when there's something to run.
  - Partners on Explore days, always with a way to do it alone.
  - Urgency only when it's true, students can catch up, and they feel good afterwards. Clocks only in games.
  - From the unit after Lists, Loops, and Traversals: its first lesson has one line on why the topic matters and has students pick a topic to keep all unit, and its last lesson has a 3-minute check-in that says Claude helps Mr. Levine read it.
- **Assignment:** a path of steps whose times add up to about 35 minutes a class day, or up to 40 on a build day, so there are 10 to teach the overview ([root ADR 0025](../../docs/adr/0025-leave-time-to-teach.md)). A too-full lesson loses work, never only minutes. The tests check it; a course's lessons join the check as they're trimmed. Every step has a `time` like `~10 mins`, never in a heading or its text. A step's title starts with a verb; its own parts, if any, are at most 3. Unit Journals are written in Notability, so favor hand-drawing.
- **Vocabulary:** define each term once per unit, in the unit's first lesson that uses it: a glossary page, `{{% define "Term" %}}` in the overview (outside any `collapse`), and `{{< terms "Term" />}}` in the assignment, with no tip inside it (13 older lessons have one; they keep it).
- **Question of the Day** (`{{< question-of-the-day question="..." hint="..." >}}`): a `hint` is one short line pointing to where the answer is, never extra work. Don't change it in a lesson already taught: journals are graded against it.
- **Visuals:** at least one simple SVG in `static/images/`, placed beside what it explains, with alt text saying what it shows. Draw it for light mode on a transparent background in mid-tones, because dark mode inverts it.
- **Code:** a fenced block with `js {linenos=table}`.
- **Videos** have captions. Say in the chat where you found anything you added, and whether you changed it.
- **A lesson already taught** (check the calendar) keeps its tips and wording until its course runs again.

## Rules

- **Public repo, public site.** No student names, IDs, grades, journals or Canvas exports, anywhere. Write about students by count.
- **No tests or answers here.** Tests live in Canvas and stay private; never put answers in `content/` or `static/`.
- **WCAG 2.1 AA.** One `h1` a page, a skip link, and every image has an `alt` attribute. The tests check all of it.
- **Keep it small.** Rebuild only what the pages need ([root CLAUDE.md](../../CLAUDE.md), Simple and short). An improvement idea becomes an issue, not part of the change.
