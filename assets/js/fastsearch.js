// Search as a page about what was typed (#1057): the term it names with its definition, then each kind of result in the look it has on the site.
// The theme loads this in place of its own, after Fuse. What it searches is layouts/index.json.
import * as params from "@params";

const input = document.getElementById("searchInput");
const results = document.getElementById("searchResults");
const status = document.getElementById("searchStatus");
let fuse;
let near; // titles and summaries only, for near spellings
let pages = [];

const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter(Boolean));
  return node;
};
const link = (item) => el("a", { href: item.permalink, textContent: item.title });
const definition = (item, tag) => el(tag, { innerHTML: item.definition });

// The next lesson is colored and shows its summary, as on a unit's page (_partials/dated-path.html).
const path = (lessons) => {
  const today = new Date().toLocaleDateString("en-CA");
  const dated = lessons.toSorted((a, b) => (a.first ?? "9999").localeCompare(b.first ?? "9999"));
  const next = dated.find((lesson) => lesson.last >= today);
  return el("ol", { className: "path dated-path" }, ...dated.map((lesson) => {
    const row = el("li", { className: "idea" }, el("h3", {}, link(lesson)),
      el("p", { className: "dated-path-date", textContent: [lesson.when, lesson.course].filter(Boolean).join(" · ") }),
      el("p", { className: "dated-path-text", textContent: lesson.summary }));
    if (lesson === next) row.dataset.state = "today";
    else if (lesson.last < today) row.dataset.state = "past";
    return row;
  }));
};
const squares = (games) => el("div", { className: "game-squares" }, ...games.map((game) => {
  const square = el("a", { className: "game-square", href: game.permalink }, el("img", { src: game.image, alt: "", width: 300, height: 300 }));
  square.setAttribute("aria-label", game.title);
  return square;
}));
const questions = (items) => el("ul", { className: "search-questions" }, ...items.map((item) => el("li", {}, link(item), el("span", { textContent: item.lesson }))));
const words = (items) => el("dl", { className: "words" }, ...items.flatMap((word) => [el("dt", {}, link(word)), definition(word, "dd")]));
const cards = (items) => el("ul", { className: "search-cards" }, ...items.map((item) => el("li", {}, link(item), item.course && el("span", { textContent: item.course }))));

// In the order they show, with how many show before "Show all".
const GROUPS = [
  { kind: "question", name: "Questions", look: questions, most: 4 },
  { kind: "game", name: "Games", look: squares, most: 4 },
  { kind: "lesson", name: "Lessons", look: path, most: 5 },
  { kind: "unit", name: "Units", look: cards, most: 3 },
  { kind: "course", name: "Courses", look: cards, most: 3 },
  { kind: "term", name: "Terms", look: words, most: 5 },
  { kind: "page", name: "More", look: cards, most: 3 },
];

const group = ({ name, look, most }, items) => {
  const heading = el("h2", { textContent: name, tabIndex: -1 });
  const section = el("section", {}, heading, look(items.slice(0, most)));
  if (items.length > most) {
    const all = el("button", { type: "button", className: "button", textContent: `Show all ${items.length}` });
    all.setAttribute("aria-label", `Show all ${items.length}: ${name}`);
    all.addEventListener("click", () => {
      section.replaceChildren(heading, look(items));
      heading.focus();
    });
    section.append(all);
  }
  return section;
};

// Each question a lesson asks is a result of its own, with the text up to the next question to search in. One that 3 or more lessons ask is left out.
const withQuestions = (pages) => {
  const asked = pages.flatMap((page) => page.questions ?? []).reduce((count, { title }) => count.set(title, (count.get(title) ?? 0) + 1), new Map());
  return pages.concat(pages.flatMap((page) => {
    let from = 0;
    const starts = (page.questions ?? []).map(({ title }) => (from = Math.max(from, page.content.indexOf(title, from))));
    return (page.questions ?? []).map(({ id, title }, i) => ({ kind: "question", title, summary: "", content: page.content.slice(starts[i], starts[i + 1]), permalink: `${page.permalink}#${id}`, lesson: page.title }))
      .filter(({ title }) => asked.get(title) < 3);
  }));
};

// One or many: "lists" finds "list" too.
const singular = (word) => (word.length > 3 ? word.replace(/s$/, "") : word);
const startsWord = (text) => new RegExp(`(?<![a-z0-9])${singular(text).replace(/[^\w\s]/g, "\\$&")}`, "i");
const text = (item) => `${item.title} ${item.summary} ${item.content}`;

// Pages with a word that starts with it, titles first, so "AI" doesn't find "training".
const exactly = (query) => {
  const starts = startsWord(query);
  if (!pages.some((item) => starts.test(text(item)))) return [];
  return fuse.search(query).map(({ item }) => item).filter((item) => starts.test(text(item))).toSorted((a, b) => starts.test(b.title) - starts.test(a.title));
};
// Pages with more than half of the words, best first. A rarer word counts for more, and one in a title most of all.
// Of each kind, only those at least half as good as its best show.
const byWords = (words) => {
  const scored = words.map(startsWord).map((word) => {
    const hits = new Map(pages.filter((item) => word.test(text(item))).map((item) => [item, word.test(item.title) ? (new RegExp(`${word.source}s?(?![a-z0-9])`, "i").test(item.title) ? 3 : 2) : 1]));
    return { hits, rare: Math.log(1 + pages.length / (hits.size || 1)) };
  });
  const best = {};
  return pages.map((item) => ({ item, score: scored.reduce((sum, { hits, rare }) => sum + (hits.get(item) ?? 0) * rare, 0) }))
    .filter(({ item }) => scored.filter(({ hits }) => hits.has(item)).length * 2 > words.length)
    .toSorted((a, b) => b.score - a.score)
    .filter(({ item: { kind }, score }) => score * 2 >= (best[kind] ??= score))
    .map(({ item }) => item);
};
// Words that make it a question, not what it's about.
const SMALL = new Set("a an and are as at be can could did do does for from get how i if in is it its me my of on or our should so something that the their there these this to was we what whats when where which who why will with would you your".split(" "));

const search = () => {
  const typed = input.value.trim().toLowerCase();
  if (!fuse || typed.length < 2) {
    results.replaceChildren();
    status.textContent = "";
    return;
  }
  const all = typed.replaceAll(/[’']s?\b/g, "").split(/[^\p{L}\p{N}+#]+/u).filter(Boolean);
  const about = all.filter((word) => !SMALL.has(word));
  // "what is a list?" is about a list.
  const query = about.length && about.length < all.length ? about.join(" ") : typed;
  // As typed, or a whole question by its words. With none, near spellings: "binery" finds Binary.
  let found = exactly(about.length === 1 ? query : typed);
  if (about.length > 1 && (!found.length || (about.length < all.length && !startsWord(typed).test(found[0].title)))) found = byWords(about);
  else {
    // A question that names it beats one whose answer does.
    const names = (item) => startsWord(query).test(item.title);
    if (found.some((item) => item.kind === "question" && names(item))) found = found.filter((item) => item.kind !== "question" || names(item));
  }
  if (!found.length) found = near.search(typed).map(({ item }) => item);
  // The term that was typed, or the start of it, or its short name: "AI" is Artificial Intelligence (AI).
  const named = (item) => item.kind === "term" && item.title.toLowerCase();
  const answer = found.find((item) => named(item) && named(item).includes(`(${query})`)) ?? found.find((item) => named(item) && named(item).startsWith(singular(query)));
  const rest = found.filter((item) => item !== answer);
  // With no term to answer with, the best match's kind goes first.
  const order = answer ? GROUPS : GROUPS.toSorted((a, b) => (b.kind === rest[0]?.kind) - (a.kind === rest[0]?.kind));
  results.replaceChildren(
    ...(answer ? [el("section", { className: "search-answer" }, el("h2", {}, link(answer)), definition(answer, "p"))] : []),
    ...order.map((g) => [g, rest.filter((item) => item.kind === g.kind)]).filter(([, items]) => items.length).map(([g, items]) => group(g, items)),
  );
  status.textContent = found.length ? `${found.length} ${found.length === 1 ? "result" : "results"}` : `Nothing found for “${input.value.trim()}”. Try one word, like “list”.`;
};

let wait;
input.addEventListener("input", () => {
  clearTimeout(wait);
  wait = setTimeout(search, 150);
});

// As in the theme: Escape starts over, and the arrows move between the box and the results.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    input.value = "";
    search();
    input.focus();
    return;
  }
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  const stops = [input, ...results.querySelectorAll("a, button")];
  const at = stops.indexOf(document.activeElement);
  if (!step || at < 0 || !stops[at + step]) return;
  event.preventDefault();
  stops[at + step].focus();
});

input.disabled = false;
input.focus();
fetch("../index.json")
  .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`Search index: ${response.status}`))))
  .then((index) => {
    pages = withQuestions(index);
    fuse = new Fuse(pages, { ignoreLocation: true, ...params.fuseOpts });
    near = new Fuse(pages, { ignoreLocation: true, ...params.fuseOpts, keys: ["title", "summary"] });
    search();
  })
  .catch((error) => {
    console.error(error);
    status.textContent = "Search didn’t load. Reload the page to try again.";
  });
