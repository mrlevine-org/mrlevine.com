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
