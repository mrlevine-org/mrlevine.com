// Builds a tiny site on the theme, the way a site in sites/<name> does (#388).
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";

before(() => execFileSync("hugo", ["--source", "test/site", "--destination", "../../public", "--quiet"], { stdio: "inherit" }));

test("a site builds on the theme, with PaperMod's page shape", () => {
  const html = readFileSync("public/hello/index.html", "utf8");
  assert.match(html, /<html lang="?en/);
  assert.match(html, /A page to build with the theme\./);
  assert.match(html, /<footer/);
});

test("every page starts with a skip link to the main content (WCAG 2.4.1)", () => {
  const html = readFileSync("public/hello/index.html", "utf8");
  assert.match(html, /<a class="?skip-link"? href="?#main"?>Skip to content<\/a>/);
  assert.match(html, /<main class="?main"? id="?main"?/);
  assert.ok(html.indexOf("skip-link") < html.indexOf("<header"), "the skip link comes before the header");
});

test("the theme records its PaperMod base commit and keeps PaperMod's license", () => {
  assert.match(readFileSync("PAPERMOD_BASE", "utf8").trim(), /^[0-9a-f]{40}$/);
  assert.match(readFileSync("LICENSE-PaperMod", "utf8"), /adityatelange/);
  assert.ok(existsSync("layouts/baseof.html"));
});

test("the gallery shortcode shows each photo from the page's front matter, with its alt text, resized and lazy-loaded", () => {
  const html = readFileSync("public/gallery/index.html", "utf8");
  assert.match(html, /<div class="?gallery"?/);
  for (const alt of ["A tan square", "A blue square"]) assert.match(html, new RegExp(`<img[^>]*alt="?${alt}"?`));
  assert.equal((html.match(/<div class="?gallery"?[\s\S]*?<\/div>/)?.[0].match(/<img/g) ?? []).length, 2);
  assert.match(html, /<img[^>]*srcset=[^>]*loading="?lazy"?/);
  assert.match(html, /\.webp/);
});

test("a page's seoTitle sets its <title>, and a page without one keeps PaperMod's", () => {
  assert.match(readFileSync("public/seo/index.html", "utf8"), /<title>A search-friendly title \| Test Site<\/title>/);
  assert.match(readFileSync("public/hello/index.html", "utf8"), /<title>Hello \| [^<]+<\/title>/);
});

test("the header's logo, home link and menu links are relative, so a site's preview never sends people to its production domain (#803)", () => {
  const header = readFileSync("public/hello/index.html", "utf8").match(/<header class="?header"?[\s\S]*?<\/header>/)?.[0] ?? "";
  assert.match(header, /<img src="?[^" >]*logo[^" >]*/, "the header shows the logo");
  assert.doesNotMatch(header, /https?:\/\/example\.org/, "no address in the header is on the site's baseURL");
  assert.match(header, /<a href="?\/"? accesskey/, "the home link is relative");
  assert.match(header, /<a href="?\/hello\/"?/, "the menu link is relative");
});

test("every code color has at least 4.5:1 contrast on the code box, in light and dark mode (#953, #970)", () => {
  const luminance = (rgb) => rgb.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const boxes = [...readFileSync("assets/css/core/theme-vars.css", "utf8").matchAll(/--code-block-bg: rgb\((\d+), (\d+), (\d+)\)/g)].map(([, ...rgb]) => luminance(rgb.map(Number)));
  const palettes = readFileSync("assets/css/includes/chroma-styles.css", "utf8").match(/:root[^{]*\{[^}]+\}/g);
  assert.equal(boxes.length, 2);
  assert.equal(palettes.length, 2);
  palettes.forEach((palette, i) => {
    const colors = [...palette.matchAll(/--code-(?!hl|diff)([a-z]+): #(..)(..)(..);/g)];
    assert.equal(colors.length, 12);
    for (const [, name, ...hex] of colors) {
      const [dark, light] = [boxes[i], luminance(hex.map((h) => parseInt(h, 16)))].sort((a, b) => a - b);
      const ratio = (light + 0.05) / (dark + 0.05);
      assert.ok(ratio >= 4.5, `${["light", "dark"][i]} ${name} is ${ratio.toFixed(2)}`);
    }
  });
});
