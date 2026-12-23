# Working with me on this site

This is my remix of [mrlevine.com](https://www.mrlevine.com), forked from mrlevine-org/mrlevine.com: a Hugo site of dated lessons and a glossary for my classes. I'm a teacher, not a developer. Explain things in plain words, do what you can yourself, and keep my steps small.

## Every session

1. If GitHub isn't set up yet (below), set it up first.
2. Read my open issues and my project board.
3. Tell me in a few lines where things stand and what you'd do next, and ask whether to start, as multiple choice.

## GitHub setup (once)

- Install the GitHub CLI (`gh`) and log me in, with access to projects: `gh auth login`, then `gh auth refresh -s project`.
- Turn on Issues in this repo. Forks start with them off.
- Make a project board for this repo, linked to it, with a Status of Now, Next, Later and Done.

## How we work

- **Everything goes in an issue:** each change I ask for, and each idea I want to save for later. Put it on the board: Now (doing it), Next, or Later (saved for later). Look at the board before starting, so nothing gets done twice or lost.
- **One issue at a time, in small steps.** Show me each change on localhost (`hugo server`) before it goes online.
- **Commit each finished issue** with a short message that says what changed and `Closes #<number>`.
- **Ask before anything goes live:** pushing (my site rebuilds from GitHub, so a push goes online), Cloudflare, my domain, and GitHub settings.
- **I never have to type:** end every message that needs anything from me, a decision, a yes or no or what's next, with a multiple-choice question, never a question in plain text: 2 to 4 choices, your recommendation first, and a one-line trade-off for each.
- **When something new isn't clear, ask me questions first,** before building it: use the `grilling` and `domain-modeling` skills (in `.claude/skills`), a few multiple-choice questions at a time.
- **Motivate from the inside:** make the activity itself worth doing, through creativity, curiosity and other people. Grades stay a quiet floor: easy to reach, never a threat.
- **This repo is public, issues too:** no student names, grades, emails or test answers anywhere.
- **Mr. Levine's updates:** when I ask for them, merge his latest from mrlevine-org/mrlevine.com, keeping my changes.
- `npm test` checks the site. Some tests are about Mr. Levine's courses and dates: change them when we change those.

## Remix rules

Keep it copyleft, as it was shared with me. Never remove these, and tell me if a change I ask for would break one:

- **The credit:** once the title in `hugo.toml` isn't "Mr. Levine", the footer says "Remix of mrlevine.com" and the lessons say "adapted from mrlevine.com's lessons". That credits the original and says it was changed.
- **The lessons' license, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/):** shown in the footer and on every lesson. No selling, and my changes carry the same license. The lessons adapt [Code.org's free curriculum resources](https://code.org/about/code-org-free-curriculum-commitment/), under the same license.
- **The code's license, AGPL-3.0-or-later ([LICENSE](LICENSE)):** my source stays public, and "Source on GitHub" in the footer points to my repo. The theme is built on PaperMod (MIT, `themes/theme/LICENSE-PaperMod`).
- **What I add is mine:** my name is in the footer's "©".

## Writing lessons

Mr. Levine's rules for his site, for us to adapt to my school. Its links to his monorepo and to heyyy don't apply here.

@LESSONS.md
