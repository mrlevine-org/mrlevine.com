// Next Word's play (classroom ADR 0009): 7 sentence starts, 25 seconds each. The player types the word they think
// comes next, then sees the words the AI gave (sentences.json) as bars, theirs marked. The AI's top word scores 100,
// another word it gave scores by how often it gave it against the top word, and anything else 0.
// Every card on the page with data-game="next-word" gets one. Signed-in players' plays save to classroom (../classroom.js).
import { classroom, el } from "../classroom.js";

const SENTENCES = 7;
const SECONDS = 25;
const TARGET = 350; // points in a play that reach 100
const BARS = 6; // the AI's words shown, plus the player's if it's further down

const { samples, levels } = await fetch(new URL("sentences.json", import.meta.url)).then((r) => r.json());

// The word as typed, the way the AI's words are written: lowercase, its first word, no punctuation around it.
const clean = (typed) =>
  typed
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .trim()
    .split(/\s+/)[0]
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");

const points = (word, words) => {
  const found = words.find(([w]) => w === word);
  return found ? Math.round((found[1] / words[0][1]) * 100) : 0;
};

const progress = (score) => Math.round((Math.min(score, TARGET) / TARGET) * 100);

// The best play, kept on this device.
const store = (level) => `game:next-word:${level}`;
const best = (level) => {
  try {
    return JSON.parse(localStorage.getItem(store(level))) ?? null;
  } catch {
    return null;
  }
};
const keep = (level, score) => {
  const old = best(level);
  try {
    localStorage.setItem(store(level), JSON.stringify({ score: Math.max(score, old?.score ?? 0), plays: (old?.plays ?? 0) + 1 }));
  } catch {}
};

const bestText = (level, account) => {
  if (account.player) {
    const mine = account.levels[level];
    if (!mine) return "No play saved yet.";
    return `Your best: ${mine.best ?? 0} points, ${progress(mine.best ?? 0)} of 100. ${mine.plays} ${mine.plays === 1 ? "play" : "plays"}.`;
  }
  const b = best(level);
  if (!b) return "No play yet.";
  return `Your best on this device: ${b.score} points, ${progress(b.score)} of 100.`;
};

const games = classroom("next-word", bestText);
const { cards, render } = games;

// 7 different sentences of the level, in a random order.
const pick = (level) => {
  const all = [...levels[level]];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, SENTENCES);
};

// The AI's words as bars, longest first, with the player's marked.
function bars(words, word) {
  const mine = words.findIndex(([w]) => w === word);
  const shown = words.filter((_, i) => i < BARS || i === mine);
  return el(
    "ol",
    { className: "nw-bars" },
    ...shown.map(([w, n]) => {
      const bar = el("span", { className: "nw-bar" });
      bar.style.width = `${(n / samples) * 100}%`;
      return el(
        "li",
        { className: w === word ? "is-mine" : "" },
        el("span", { className: "nw-word" }, w, w === word ? el("span", { className: "game-tag" }, " Your word") : null),
        el("span", { className: "nw-track" }, bar),
        el("span", { className: "nw-count" }, `${n} of ${samples}`),
      );
    }),
  );
}

function play(card, level) {
  const title = card.querySelector("h3").textContent.replace(/^Next Word: /, "");
  const dialog = el("dialog", { className: "game-screen" });
  dialog.setAttribute("aria-label", `Next Word: ${title}`);
  const clock = el("span", { className: "game-clock" });
  const score = el("span", { className: "game-score" });
  const quit = el("button", { type: "button", className: "game-quit", textContent: "End play" });
  const timer = el("span", { className: "nw-timer" });
  const body = el("div", { className: "game-body" });
  const live = el("p", { className: "game-live" });
  live.setAttribute("aria-live", "polite");
  dialog.append(el("div", { className: "game-bar" }, el("strong", {}, title), clock, score, quit), el("div", { className: "nw-time" }, timer), body, live);
  document.body.append(dialog);

  let sentences = [];
  let at = 0; // the sentence being asked
  let total = 0;
  let answered = 0;
  let left = SECONDS;
  let ticking = null;
  let input = null;

  const tick = () => {
    clock.textContent = `0:${String(left).padStart(2, "0")}`;
    timer.style.width = `${(left / SECONDS) * 100}%`;
    timer.classList.toggle("is-low", left <= 5);
    score.textContent = `${total} points`;
    if (left === 10) live.textContent = "10 seconds left.";
  };

  const ask = () => {
    const { start } = sentences[at];
    left = SECONDS;
    live.textContent = "";
    input = el("input", { type: "text", id: "nw-guess", autocomplete: "off", spellcheck: false, maxLength: 40 });
    for (const [k, v] of Object.entries({ autocapitalize: "none", autocorrect: "off", enterkeyhint: "go" })) input.setAttribute(k, v);
    input.setAttribute("aria-describedby", "nw-hint");
    // One word: a space typed or pasted is dropped, so "the park" can't score as "the".
    input.addEventListener("input", () => {
      if (/\s/.test(input.value)) input.value = input.value.replace(/\s+/g, "");
    });
    const form = el(
      "form",
      { className: "nw-form" },
      el("label", { htmlFor: "nw-guess" }, "The next word"),
      el("p", { className: "nw-hint", id: "nw-hint" }, "One word, no spaces."),
      el("div", { className: "nw-row" }, input, el("button", { type: "submit", className: "game-next" }, "Guess")),
    );
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      answer();
    });
    body.replaceChildren(el("p", { className: "nw-of" }, `Sentence ${at + 1} of ${SENTENCES}`), el("p", { className: "nw-start" }, `${start} `, el("span", { className: "nw-blank" }, "…")), form);
    tick();
    input.focus();
    ticking = setInterval(() => {
      left--;
      tick();
      if (left <= 0) answer();
    }, 1000);
  };

  const answer = () => {
    if (!ticking) return;
    clearInterval(ticking);
    ticking = null;
    const { start, words } = sentences[at];
    const word = clean(input.value);
    const got = word ? points(word, words) : 0;
    total += got;
    answered++;
    at++;
    tick();
    const said = !word
      ? left <= 0 ? "Time! No word." : "No word."
      : got === 100
        ? `“${word}” is the AI's top word: 100 points!`
        : got > 0
          ? `The AI said “${word}” ${words.find(([w]) => w === word)[1]} of ${samples} times: ${got} points.`
          : `The AI never said “${word}” in ${samples} tries: 0 points.`;
    const next = el("button", { type: "button", className: "game-next", textContent: at < SENTENCES ? "Next sentence" : "See your score" });
    next.addEventListener("click", () => (at < SENTENCES ? ask() : finish()));
    body.replaceChildren(
      el("p", { className: "nw-start" }, `${start} `, el("strong", {}, words[0][0])),
      el("p", { className: "nw-said" }, said),
      el("p", {}, `The words the AI gave, out of ${samples} tries:`),
      bars(words, word),
      el("div", { className: "game-actions" }, next),
    );
    live.textContent = said;
    next.focus();
  };

  const finish = () => {
    clearInterval(ticking);
    ticking = null;
    if (answered) keep(level, total);
    const saving = games.saving({ game: "next-word", level, score: total, answers: answered });
    const again = el("button", { type: "button", className: "game-next", textContent: "Play again" });
    const done = el("button", { type: "button", className: "game-quit", textContent: "Done" });
    again.addEventListener("click", start);
    done.addEventListener("click", () => dialog.close());
    const heading = el("h2", { tabIndex: -1, textContent: answered === SENTENCES ? "Done!" : "Play over" });
    body.replaceChildren(
      heading,
      el("p", { className: "game-result" }, `${total} of ${answered * 100} points.`),
      el("p", {}, !answered ? "No answers, so this play doesn't count." : total >= TARGET ? "100! You reached the target." : `${progress(total)} of 100. ${TARGET} points reaches 100.`),
      saving,
      el("div", { className: "game-actions" }, again, done),
    );
    live.textContent = "";
    heading.focus();
    render(card);
  };

  function start() {
    sentences = pick(level);
    at = 0;
    total = 0;
    answered = 0;
    ask();
  }

  quit.addEventListener("click", () => (body.querySelector(".game-result") ? dialog.close() : finish()));
  dialog.addEventListener("cancel", (e) => {
    if (!body.querySelector(".game-result")) e.preventDefault(), finish();
  });
  dialog.addEventListener("close", () => {
    clearInterval(ticking);
    dialog.remove();
    card.querySelector(".game-play").focus();
  });

  dialog.showModal();
  start();
}

for (const card of cards()) {
  const level = card.dataset.level;
  if (!levels[level]) continue;
  const button = card.querySelector(".game-play");
  button.disabled = false;
  button.addEventListener("click", () => play(card, level));
}
await games.start();
