# theme

heyyy's one theme ([heyyy ADR 0021](../../apps/heyyy/docs/adr/0021-one-theme-in-the-monorepo.md)): PaperMod with heyyy's fixes, look and ready-made parts. Every site in `sites/` uses it. The monorepo's root `CLAUDE.md` rules apply; this file only adds the theme's. How a site uses it, and how to check PaperMod for updates, is in [README.md](README.md).

## Rules

- **Stay close to PaperMod** (Mr. Levine, 2026-12-09), so its updates stay easy to adopt (#94, #391). Change things through PaperMod's own extension points first: `params` in a site's `hugo.toml`, `_partials/extend_head.html`, `extend_footer.html`, `extend_post_content.html`, and `assets/css/extended/`. Edit PaperMod's own files only when there's no other way, and keep that edit as small as possible.
- **Follow Hugo's and PaperMod's own practices** over custom ones, so the theme keeps working for every site.
- **What belongs where:** a change every site could use goes in the theme; one site's one-off goes in that site's own `layouts/` and `assets/`. A part only some sites use (a gallery, an order form) lives in the theme and is turned on per site.
- **Every site is kept organized,** not only 3sweetcrumbs (Mr. Levine, 2026-12-09): a site's one-offs stay in its own `layouts/` and `assets/`, anything another site could use moves into the theme, and a site that has grown messy is tidied when it moves in. Use the `codebase-design` skill to shape what is left.
- **Every change is checked on every site:** pull request checks build all of `sites/`, and a merge republishes them all (#389). Each page still meets WCAG 2.1 AA.
- **A fix PaperMod could take** is noted in its pull request, so it can be sent upstream by hand later.
