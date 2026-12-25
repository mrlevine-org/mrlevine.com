// Search as a page about what was typed (#1057): the term it names with its definition, then each kind of result in the look it has on the site.
// The theme loads this in place of its own, after Fuse. What it searches is layouts/index.json.
import * as params from "@params";

const input = document.getElementById("searchInput");
const results = document.getElementById("searchResults");
const status = document.getElementById("searchStatus");
let fuse;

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
const words = (items) => el("dl", { className: "words" }, ...items.flatMap((word) => [el("dt", {}, link(word)), definition(word, "dd")]));
const cards = (items) => el("ul", { className: "search-cards" }, ...items.map((item) => el("li", {}, link(item), item.course && el("span", { textContent: item.course }))));

// In the order they show, with how many show before "Show all".
const GROUPS = [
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

const search = () => {
  const query = input.value.trim().toLowerCase();
  if (!fuse || query.length < 2) {
    results.replaceChildren();
    status.textContent = "";
    return;
  }
  // One or many: "lists" finds "list" too.
  const one = query.length > 3 ? query.replace(/s$/, "") : query;
  // Pages with a word that starts with it, titles first, so "AI" doesn't find "training". With none, near spellings: "binery" finds Binary.
  const starts = new RegExp(`(?<![a-z0-9])${RegExp.escape?.(one) ?? one.replace(/[^\w\s]/g, "\\$&")}`, "i");
  const near = fuse.search(query).map(({ item }) => item);
  const exact = near.filter((item) => starts.test(`${item.title} ${item.summary} ${item.content}`));
  const found = exact.length ? exact.toSorted((a, b) => starts.test(b.title) - starts.test(a.title)) : near;
  // The term that was typed, or the start of it, or its short name: "AI" is Artificial Intelligence (AI).
  const named = (item) => item.kind === "term" && item.title.toLowerCase();
  const answer = found.find((item) => named(item) && named(item).includes(`(${query})`)) ?? found.find((item) => named(item) && named(item).startsWith(one));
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
  .then((pages) => {
    fuse = new Fuse(pages, { ignoreLocation: true, ...params.fuseOpts });
    search();
  })
  .catch((error) => {
    console.error(error);
    status.textContent = "Search didn’t load. Reload the page to try again.";
  });
