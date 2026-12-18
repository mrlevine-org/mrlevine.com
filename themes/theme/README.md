# theme

heyyy's one theme (heyyy ADR 0021): [PaperMod](https://github.com/adityatelange/hugo-PaperMod) with heyyy's fixes, look and ready-made parts, kept once here. AGPL-3.0-or-later, like the rest of the repo (#661). PaperMod's MIT notice, which covers its parts, stays in `LICENSE-PaperMod`.

## Use it from a site

In the site's `hugo.toml`:

```toml
themesDir = "../../packages"
theme = "theme"
```

A page can set `seoTitle` in its front matter to give the browser tab and search results a title that differs from its heading. Without it the title is `<title> | <site title>`, as in PaperMod.

## PaperMod updates

`PAPERMOD_BASE` is the PaperMod commit this theme is based on. To check for updates, list what PaperMod changed since it:

```
git clone https://github.com/adityatelange/hugo-PaperMod && cd hugo-PaperMod
git log --oneline $(cat ../packages/theme/PAPERMOD_BASE)..master
```

Adopt what's wanted, build and check every site, then put the newest commit you've covered in `PAPERMOD_BASE`.
