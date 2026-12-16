# www.mrlevine.com

The source of [www.mrlevine.com](https://www.mrlevine.com): Mr. Levine's computer science lessons, for AP Computer Science Principles, AI in the World and Computer Fundamentals. Each lesson follows Code.org's curriculum, rewritten for students working on their own, with a glossary of concepts that links back to the lessons that use them.

Fork it to adapt the lessons for your own classes. It is shared as is, with no support promised.

## Quick start: the way Mr. Levine does it

Mr. Levine builds and changes this site by talking to Claude Code, and hosts it on Cloudflare. You can set yours up the same way, with no coding. It takes about an hour.

1. **Get Claude, free.** [Claude for Teachers](https://claude.ai/teachers) is free for verified US K-12 educators through July 30, 2028, and includes Claude Code. Verify with your school email.
2. **Fork this repo** on GitHub. Your fork is your site's source.
3. **Install Claude Code and connect it to Cloudflare** by following [Cloudflare's Claude Code setup](https://developers.cloudflare.com/agent-setup/claude-code/). It's an install command and two lines to paste into Claude Code:
   ```
   /plugin marketplace add cloudflare/skills
   /plugin install cloudflare@cloudflare
   ```
4. **Open your fork in Claude Code:** clone it, open a terminal in its folder, and run `claude`.
5. **Paste this, and answer its questions:**
   > This is my remix of mrlevine.com, a Hugo site of computer science lessons. Read README.md, then help me make it mine, one step at a time, asking me before each change:
   > 1. Install Hugo and show me the site on localhost.
   > 2. In hugo.toml: my title, my school, my courses' buttons, and the "Source on GitHub" link to my fork. Keep the remix credit and the CC BY-NC-SA license.
   > 3. Replace static/icon.png (the home page picture and tab icon) with a picture I give you.
   > 4. Put my school's days off in data/events.yaml, and each course's start date.
   > 5. Change the Canvas, Code.org and Notability steps in layouts/_shortcodes/ to fit my school, or remove them.
   > 6. Remove the courses I don't teach.
   > 7. Rewrite CLAUDE.md for my site and school.
   > 8. Put it online on Cloudflare, rebuilt from my GitHub repo on every push, at my own address if I have one, and set baseURL to it.

Cloudflare serves a static site like this one free, with no limit on visits.

## Run it

1. Install [Hugo](https://gohugo.io/installation/) (extended, v0.158 or newer).
2. In this folder, run `hugo server` and open the address it prints.

`npm test` builds the site and checks it (needs Node).

## Make it yours

- **`hugo.toml`:** your `title`, `baseURL`, home page (`[params.profileMode]`) and the "Source on GitHub" link (`[params.footer] text`), which must point to **your** repo. Once your title isn't "Mr. Levine", your site credits mrlevine.com in its footer and lessons, as the license requires.
- **`data/events.yaml`** and each course's `start` (in `content/courses/<course>/_index.md`): your school's days off and start dates. Lesson dates are worked out from them.
- **`static/icon.png`:** the picture on the home page and in the browser tab.
- **`layouts/_shortcodes/`:** the Canvas, Code.org and Notability steps name Mr. Levine's school's Canvas and iPads.
- **`content/`:** the lessons and glossary, one Markdown file each. Each course's `_index.md` has its title, summary and start date. `CLAUDE.md` has the rules the lessons are written by. It's written for Mr. Levine's setup, so rewrite it for yours.
- Videos are served from media.mrlevine.com. They keep working with no setup.

## Remixing it

Keep it copyleft: share your remix the way this was shared.

1. **Credit it as "mrlevine.com", with a link.** Once your `title` in `hugo.toml` isn't "Mr. Levine", your footer says "Remix of mrlevine.com" and your lessons say "adapted from mrlevine.com's lessons". Don't remove them.
2. **Say what you changed.** "Remix" and "adapted" do that; add more if you changed a lot.
3. **Keep the license on the lessons: CC BY-NC-SA 4.0.** The footer says so on every page. You can't sell it, and your changes carry the same license.
4. **Keep the code AGPL-3.0-or-later.** Publish your remix's source, and point "Source on GitHub" in the footer at it.

You own the copyright in what you add, and your name is the one in your footer's "©". This repo's text is the original's.

## License

- **Lessons, glossary and images:** [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Credit mrlevine.com, say what you changed, don't sell it, and share your version under the same license. The lessons adapt [Code.org's free curriculum resources](https://code.org/about/code-org-free-curriculum-commitment/), which are under the same license.
- **Code (layouts, theme, tests):** [AGPL-3.0-or-later](LICENSE). The theme is built on [PaperMod](https://github.com/adityatelange/hugo-PaperMod), MIT (`themes/theme/LICENSE-PaperMod`).

## About this repo

This is a copy, updated automatically after each change to the site. Pull requests and issues here aren't read, and changes made here are overwritten. To reach Mr. Levine: [github.com/mrlevine-com](https://github.com/mrlevine-com).
