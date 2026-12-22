// Next Word's play (classroom ADR 0010): 7 sentence starts, 15 seconds each. The player picks which of 4 words comes
// next; the AI's favorite scores 100, its 2nd 75, its 3rd 50, and a word it almost never says (under 1%) 25. Then
// the AI's real odds on the 4 (choices.json) show as bars, the player's marked.
// Every card on the page with data-game="next-word" gets one. Signed-in players' plays save to classroom (../classroom.js).
import { classroom, el, result } from "../classroom.js";
import { nextWord } from "../grades.js";

const SENTENCES = 7;
const SECONDS = 15;
const POINTS = [100, 75, 50, 25];
const RARE = 1; // percent: a choice the AI gives less is "almost never", and scores the least

const { levels } = await fetch(new URL("choices.json", import.meta.url)).then((r) => r.json());

// A choice's points: by the AI's rank among the 4, all of the rarest alike.
const points = (choices, i) => (choices[i][1] < RARE ? POINTS[3] : POINTS[i]);
const percent = (p) => (p < RARE ? "almost never" : `${Math.round(p)}%`);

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

// The AI's odds on the 4 as bars, likeliest first, with the player's pick marked.
const bars = (choices, mine) =>
  el(
    "ol",
    { className: "nw-bars" },
    ...choices.map(([w, p], i) => {
      const bar = el("span", { className: "nw-bar" });
      bar.style.width = `${Math.max(p, 0.5)}%`;
      return el(
        "li",
        { className: i === mine ? "is-mine" : "" },
        el("span", { className: "nw-word" }, w, i === mine ? el("span", { className: "nw-mine" }, "Your pick") : null),
        el("span", { className: "nw-count" }, percent(p)),
        el("span", { className: "nw-track" }, bar),
      );
    }),
  );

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

  const ask = () => {
    const { start, choices } = sentences[at];
    left = SECONDS;
    live.textContent = "";
    order = shuffle([0, 1, 2, 3]);
    const buttons = order.map((i, n) => {
      const b = el("button", { type: "button", className: "game-choice" }, el("span", { className: "game-key", textContent: n + 1 }), choices[i][0]);
      b.setAttribute("aria-label", `${n + 1}: ${choices[i][0]}`);
      b.addEventListener("click", () => answer(i));
      return b;
    });
    const prompt = el("p", { className: "nw-start", tabIndex: -1 }, `${start} `, el("span", { className: "nw-blank" }, "…"));
    body.replaceChildren(el("p", { className: "nw-of" }, `Sentence ${at + 1} of ${SENTENCES}: which word does the AI think comes next?`), prompt, el("div", { className: "game-choices" }, ...buttons));
    tick();
    prompt.focus();
    ticking = setInterval(() => {
      left--;
      tick();
      if (left <= 0) answer(null);
    }, 1000);
  };

  // i: the picked choice's place in the AI's order, or null when time ran out.
  const answer = (i) => {
    if (!ticking) return;
    clearInterval(ticking);
    ticking = null;
    const { start, choices } = sentences[at];
    const got = i == null ? 0 : points(choices, i);
    total += got;
    if (i === 0) right++;
    answered++;
    at++;
    tick();
    const [fav, odds] = choices[0];
    const said =
      i == null
        ? `Time! No pick: 0 points. The AI's favorite: “${fav}” (${percent(odds)}).`
        : i === 0
          ? `“${fav}” is the AI's favorite too: 100 points!`
          : choices[i][1] < RARE
            ? `The AI almost never says “${choices[i][0]}” here: 25 points. Its favorite: “${fav}” (${percent(odds)}).`
            : `“${choices[i][0]}” is the AI's #${i + 1} pick: ${got} points. Its favorite: “${fav}” (${percent(odds)}).`;
    // On screen, shorter: the sentence and the bars already show the favorite and its odds.
    const short = i == null ? "Time ran out" : i === 0 ? "You and the AI agree!" : choices[i][1] < RARE ? "The AI almost never says that here" : `The AI's #${i + 1} pick`;
    const next = el("button", { type: "button", className: "game-next", textContent: at < SENTENCES ? "Next sentence" : "See your score" });
    next.addEventListener("click", () => (at < SENTENCES ? ask() : finish()));
    body.replaceChildren(
      el("p", { className: "nw-start" }, `${start} `, el("strong", {}, fav)),
      el("p", { className: "nw-said" }, el("span", { className: "nw-points" }, `+${got}`), short),
      el("p", { className: "nw-of" }, "The AI's odds"),
      bars(choices, i),
      el("div", { className: "game-actions" }, next),
    );
    live.textContent = said;
    next.focus();
  };

  const finish = () => {
    clearInterval(ticking);
    ticking = null;
    dialog.classList.add("is-over");
    const { grade, good } = nextWord(total, right, answered === SENTENCES);
    const again = el("button", { type: "button", className: "game-next", textContent: "Play again" });
    const done = el("button", { type: "button", className: "game-quit", textContent: "Done" });
    again.addEventListener("click", start);
    done.addEventListener("click", () => dialog.close());
    const heading = el("h2", { tabIndex: -1, textContent: answered === SENTENCES ? "Done!" : "Play over" });
    body.replaceChildren(
      heading,
      ...(answered
        ? [
            ...result(grade, good, `A good play is ${SENTENCES} sentences with at least 4 of the AI's favorites.`),
            el("p", {}, `${total} points. You picked the AI's favorite ${right} of ${answered} times.`),
            ...games.finish({ level, score: total, answers: answered, grade, good }, title),
          ]
        : [el("p", { className: "game-result" }, "No answers, so no grade.")]),
      el("div", { className: "game-actions" }, again, done),
    );
    live.textContent = "";
    heading.focus();
    render(card);
  };

  function start() {
    dialog.classList.remove("is-over");
    sentences = shuffle(levels[level]).slice(0, SENTENCES);
    at = 0;
    total = 0;
    answered = 0;
    right = 0;
    ask();
  }

  quit.addEventListener("click", () => (body.querySelector(".game-result") ? dialog.close() : finish()));
  dialog.addEventListener("cancel", (e) => {
    if (!body.querySelector(".game-result")) e.preventDefault(), finish();
  });
  dialog.addEventListener("keydown", (e) => {
    const n = Number(e.key);
    if (ticking && n >= 1 && n <= 4 && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), answer(order[n - 1]);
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
