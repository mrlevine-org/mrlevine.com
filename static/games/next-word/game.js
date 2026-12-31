// Finish the Sentence's play (once called Next Word, as its files and saved plays still are; classroom ADR 0015): 7 rounds, 25
// seconds each. The player sees how the AI finishes a sentence, then a clue is added, and they pick which of 4 words it says now.
// The AI's favorite scores 100, its 2nd 75, its 3rd 50, and a word it almost never says (under 1%) 25. Then the AI's real odds
// (choices.json) show, before the clue and after, the player's pick marked, and why the best word beat the next.
// Every square on the page with data-game="next-word" gets one. Signed-in players' plays save to classroom (../classroom.js).
import { classroom, closer, el, leave, result, turn } from "../classroom.js";
import { nextWord } from "../grades.js";

const SENTENCES = 7;
const SECONDS = 25;
const POINTS = [100, 75, 50, 25];
const RARE = 1; // percent: a choice the AI gives less is "almost never", and scores the least

const { levels } = await fetch(new URL("choices.json", import.meta.url)).then((r) => r.json());

// A choice's points: by the AI's rank among the 4, all of the rarest alike.
const points = (choices, i) => (choices[i][1] < RARE ? POINTS[3] : POINTS[i]);
const percent = (p) => (p < RARE ? "<1%" : `${Math.round(p)}%`);

const games = classroom("next-word");
const { cards, render } = games;

const shuffle = (list) => {
  const all = [...list];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
};

// A word's odds without the clue, then with it: "<1% → 95%", read aloud as "from under 1% to 95%".
const change = (was, now) => {
  const said = (p) => (p < RARE ? "under 1%" : percent(p));
  const shown = el("span", { className: "nw-count" }, el("span", { className: "nw-was" }, `${percent(was)} → `), percent(now));
  shown.setAttribute("role", "img");
  shown.setAttribute("aria-label", `from ${said(was)} to ${said(now)}`);
  return shown;
};

// The AI's odds on the 4 as bars, likeliest first, with the player's pick marked.
const bars = (choices, mine) =>
  el(
    "ol",
    { className: "nw-bars" },
    ...choices.map(([w, p, was], i) => {
      const bar = el("span", { className: "nw-bar" });
      bar.style.width = `${Math.max(p, 0.5)}%`;
      return el(
        "li",
        { className: i === mine ? "is-mine" : "" },
        el("span", { className: "nw-word" }, w, i === mine ? el("span", { className: "nw-mine" }, "Your pick") : null),
        change(was, p),
        el("span", { className: "nw-track" }, bar),
      );
    }),
  );

function play(card, level) {
  const { title } = card.dataset;
  const dialog = el("dialog", { className: "game-screen" });
  dialog.setAttribute("aria-label", `Finish the Sentence: ${title}`);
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
  let order = []; // the 4 choices' places on screen, as indexes into the AI's order
  let total = 0;
  let answered = 0;
  let right = 0; // picks that were the AI's favorite
  let left = SECONDS;
  let ticking = null;

  const tick = () => {
    clock.textContent = `0:${String(left).padStart(2, "0")}`;
    timer.style.width = `${(left / SECONDS) * 100}%`;
    timer.classList.toggle("is-low", left <= 5);
    score.textContent = `${total} points`;
    if (left === 5) live.textContent = "5 seconds left.";
  };

  const ask = async () => {
    const { start, end, first, choices } = sentences[at];
    live.textContent = "";
    order = shuffle([0, 1, 2, 3]);
    const buttons = order.map((i, n) => {
      const b = el("button", { type: "button", className: "game-choice" }, el("span", { className: "game-key", textContent: n + 1 }), choices[i][0]);
      b.setAttribute("aria-label", `${n + 1}: ${choices[i][0]}`);
      b.addEventListener("click", () => answer(i));
      return b;
    });
    const blank = el("span", { className: "nw-blank", textContent: "______" });
    blank.setAttribute("aria-label", "blank");
    blank.setAttribute("role", "img");
    const prompt = el("p", { className: "nw-start", tabIndex: -1 }, el("strong", {}, start), ` ${end} `, blank);
    const drawn = await turn(dialog, () => {
      dialog.classList.remove("is-over", "is-ready");
      left = SECONDS;
      tick();
      body.replaceChildren(
        el("p", { className: "nw-of" }, `Round ${at + 1} of ${SENTENCES}. With no clue, AI ${first[2] ? "says" : "might say"}:`),
        el("p", { className: "nw-end" }, `${end[0].toUpperCase()}${end.slice(1)} `, el("b", {}, first[0]), ` (${percent(first[1])})`),
        el("p", { className: "nw-of" }, "Now add a clue. What does AI say?"),
        prompt,
        el("div", { className: "game-choices" }, ...buttons),
      );
    });
    if (!drawn) return;
    prompt.focus();
    ticking = setInterval(() => {
      left--;
      tick();
      if (left <= 0) answer(null);
    }, 1000);
  };

  // i: the picked choice's place in the AI's order, or null when time ran out.
  const answer = async (i) => {
    if (!ticking) return;
    clearInterval(ticking);
    ticking = null;
    const { start, end, choices, why } = sentences[at];
    const got = i == null ? 0 : points(choices, i);
    total += got;
    if (i === 0) right++;
    answered++;
    at++;
    tick();
    const [fav, odds] = choices[0];
    const short = i == null ? "Time ran out" : i === 0 ? "You and AI agree!" : choices[i][1] < RARE ? `AI almost never says “${choices[i][0]}” here` : `That's AI's #${i + 1} pick`;
    const said = `${short}: ${got} points. AI's favorite: “${fav}” (${percent(odds)}). ${why}`;
    const next = el("button", { type: "button", className: "game-next", textContent: at < SENTENCES ? "Next round" : "See your score" });
    next.addEventListener("click", () => (at < SENTENCES ? ask() : finish()));
    const draw = () =>
      body.replaceChildren(
        el("p", { className: "nw-start" }, el("strong", {}, start), ` ${end} `, el("strong", {}, fav)),
        el("p", { className: "nw-said" }, el("span", { className: "nw-points" }, `+${got}`), short),
        el("p", { className: "nw-of" }, "How likely AI is to say each word: before the clue → after it"),
        bars(choices, i),
        el("p", { className: "nw-why" }, why),
        el("div", { className: "game-actions" }, next),
      );
    if (!(await turn(dialog, draw))) return;
    live.textContent = said;
    next.focus();
  };

  const finish = async () => {
    clearInterval(ticking);
    ticking = null;
    const { grade, good } = nextWord(total, right, answered === SENTENCES);
    const again = el("button", { type: "button", className: "game-next", textContent: "Play again" });
    const done = el("button", { type: "button", className: "game-quit", textContent: "Done" });
    again.addEventListener("click", start);
    done.addEventListener("click", () => leave(dialog));
    const heading = el("h2", { tabIndex: -1, textContent: answered === SENTENCES ? "Done!" : "Play over" });
    const draw = () => {
      dialog.classList.add("is-over");
      body.replaceChildren(
        heading,
        ...(answered
          ? [
              ...result(grade, good, `A good play is ${SENTENCES} rounds with at least 4 of AI's favorites.`),
              el("p", {}, `${total} points. You picked AI's favorite ${right} of ${answered} times.`),
              ...games.finish({ level, score: total, answers: answered, grade, good }, title),
            ]
          : [el("p", { className: "game-result" }, "No answers, so no grade.")]),
        el("div", { className: "game-actions" }, again, done),
      );
    };
    if (!(await turn(dialog, draw))) return;
    live.textContent = "";
    heading.focus();
    render(card);
  };

  // One worked example, the lesson's own, before this device's first play. The start screen's link shows it again.
  // The game's rules go under it, so everything about how it works is in one place.
  const howTo = async (rules) => {
    const go = el("button", { type: "button", className: "game-next", textContent: "Got it, play" });
    go.addEventListener("click", start);
    const heading = el("h2", { tabIndex: -1, textContent: "How to play" });
    const line = (clue, end, word, odds) => el("p", { className: "nw-end" }, clue ? el("strong", {}, clue) : null, clue ? ` ${end} ` : `${end} `, el("b", {}, word), ` (${odds})`);
    const step = (n, says, ...shows) => el("li", {}, el("span", { className: "game-key", textContent: n }), el("div", {}, el("p", {}, says), ...shows));
    const drawn = await turn(dialog, () => {
      dialog.classList.add("is-ready"); // no clock or score yet
      body.replaceChildren(
        heading,
        el(
          "ol",
          { className: "nw-how" },
          step(1, "AI finishes a sentence with the word it thinks is likeliest.", line("", "Opened their", "eyes", "51%")),
          step(2, "Then it gets a clue, and its answer changes.", line("The students", "opened their", "books", "almost 100%")),
          step(3, "You guess what AI says after the clue."),
        ),
        rules,
        el("div", { className: "game-actions" }, go),
        closer(dialog),
      );
    });
    if (drawn) heading.focus();
  };
  const SEEN = "game:next-word:how";
  const begin = (rules) => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN);
      localStorage.setItem(SEEN, "yes");
    } catch {}
    seen ? start() : howTo(rules);
  };

  function start() {
    const ends = new Set(); // a play never has the same sentence twice, with two clues
    sentences = shuffle(levels[level]).filter(({ end }) => !ends.has(end) && ends.add(end)).slice(0, SENTENCES);
    at = 0;
    total = 0;
    answered = 0;
    right = 0;
    ask();
  }

  quit.addEventListener("click", () => (body.querySelector(".game-result") ? leave(dialog) : finish()));
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    dialog.matches(".is-ready, .is-over") ? leave(dialog) : finish();
  });
  dialog.addEventListener("keydown", (e) => {
    const n = Number(e.key);
    if (ticking && n >= 1 && n <= 4 && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), answer(order[n - 1]);
  });
  dialog.addEventListener("close", () => {
    clearInterval(ticking);
    dialog.remove();
    card.focus();
  });

  games.open(card, dialog, begin, howTo);
}

for (const card of cards()) {
  const level = card.dataset.level;
  if (!levels[level]) continue;
  card.disabled = false;
  card.addEventListener("click", () => play(card, level));
}
await games.start();
