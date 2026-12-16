# www.mrlevine.com

The source of [www.mrlevine.com](https://www.mrlevine.com): Mr. Levine's computer science lessons, for AP Computer Science Principles, AI in the World and Computer Fundamentals. Each lesson follows Code.org's curriculum, rewritten for students working on their own, with a glossary of concepts that links back to the lessons that use them.

Fork it to adapt the lessons for your own classes. It is shared as is, with no support promised.

## Run it

1. Install [Hugo](https://gohugo.io/installation/) (extended, v0.158 or newer).
2. In this folder, run `hugo server` and open the address it prints.

`npm test` builds the site and checks it (needs Node).

## Make it yours

- **`hugo.toml`:** your `title`, `baseURL`, home page (`[params.profileMode]`) and the "Source on GitHub" link (`[params.footer] text`), which must point to **your** repo. Once your title isn't "Mr. Levine", your site credits mrlevine.com in its footer and lessons, as the license requires.
- **`data/events.yaml`** and each course's `start` (in `content/courses/<course>/_index.md`): your school's days off and start dates. Lesson dates are worked out from them.
- **`content/`:** the lessons and glossary, one Markdown file each. `CLAUDE.md` has the rules they're written by.
- Videos are served from media.mrlevine.com.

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
