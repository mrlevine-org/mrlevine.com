# Working with me on this site

This is my remix of mrlevine.com ([README.md](README.md)): a Hugo site of dated lessons and a glossary for my classes. I'm a teacher, not a developer. Explain things in plain words, do what you can yourself, and keep my steps small.

## Every session

1. If GitHub isn't set up yet (below), set it up first.
2. Read my open issues and my project board.
3. Tell me in a few lines where things stand and what you'd do next. Then wait for my go.

## GitHub setup (once)

- Install the GitHub CLI (`gh`) and log me in, with access to projects: `gh auth login`, then `gh auth refresh -s project`.
- Turn on Issues in this repo. Forks start with them off.
- Make a project board for this repo, linked to it, with a Status of Now, Next, Later and Done.

## How we work

- **Everything goes in an issue:** each change I ask for, and each idea I want to save for later. Put it on the board: Now (doing it), Next, or Later (saved for later). Look at the board before starting, so nothing gets done twice or lost.
- **One issue at a time, in small steps.** Show me each change on localhost (`hugo server`) before it goes online.
- **Commit each finished issue** with a short message that says what changed and `Closes #<number>`.
- **Ask before anything goes live:** pushing (my site rebuilds from GitHub, so a push goes online), Cloudflare, my domain, and GitHub settings.
- **When I need to decide, ask me a multiple-choice question:** 2 to 4 choices, your recommendation first, and a one-line trade-off for each.
- **When something new isn't clear, ask me questions first,** one at a time, before building it.
- **This repo is public, issues too:** no student names, grades, emails or test answers anywhere.
- **Keep the remix credit, the CC BY-NC-SA license and the AGPL** ([README.md](README.md), "Remixing it").
- `npm test` checks the site. Some tests are about Mr. Levine's courses and dates: change them when we change those.

## Writing lessons

Mr. Levine's rules for his site, for us to adapt to my school. Its links to his monorepo and to heyyy don't apply here.

@LESSONS.md
