// List Tracer's play (classroom ADR 0006): Play fills the screen for 2 minutes, then the card shows the result.
// Every card on the page with data-game="list-tracer" gets one. Signed-in players' plays save to classroom (../classroom.js).
import { classroom, el, result } from "../classroom.js";
import { listTracer } from "../grades.js";
import { item, LEVELS, show } from "./questions.js";

const SECONDS = 120;

const games = classroom("list-tracer");
const { cards, render } = games;

// A list as App Lab prints it, with the words that weren't there before marked.
const listView = (list, before = list) =>
  el("code", { className: "game-list" }, "[", ...list.flatMap((w, i) => [i ? ", " : "", before.includes(w) ? item(w) : el("mark", {}, item(w))]), "]");

function play(card, level) {
  const { title, question } = LEVELS[level];
  const dialog = el("dialog", { className: "game-screen" });
  dialog.setAttribute("aria-label", `List Tracer: ${title}`);
  const clock = el("span", { className: "game-clock" });
  const score = el("span", { className: "game-score" });
  const quit = el("button", { type: "button", className: "game-quit", textContent: "End play" });
  const body = el("div", { className: "game-body" });
  const live = el("p", { className: "game-live" });
  live.setAttribute("aria-live", "polite");
  dialog.append(el("div", { className: "game-bar" }, el("strong", {}, title), clock, score, quit), body, live);
  document.body.append(dialog);

  let right = 0;
  let tries = 0;
  let left = SECONDS;
  let q = null;
  let waiting = false; // a wrong answer is showing its fix
  let timer = null;

  const tick = () => {
    clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} left`;
    score.textContent = `${right} right`;
    if (left === 30) live.textContent = "30 seconds left.";
  };

  const ask = () => {
    waiting = false;
    q = question();
    const choices = q.choices.map((list, n) => {
      const b = el("button", { type: "button", className: "game-choice" }, el("span", { className: "game-key", textContent: n + 1 }), listView(list, list));
      b.setAttribute("aria-label", `${n + 1}: ${show(list)}`);
      b.addEventListener("click", () => answer(n));
      return b;
    });
    const prompt = el("p", { className: "game-prompt", tabIndex: -1, textContent: q.prompt ?? "What is pets now?" });
    body.replaceChildren(el("pre", {}, el("code", { textContent: q.code })), prompt, el("div", { className: "game-choices" }, ...choices));
    prompt.focus();
  };

  const answer = (n) => {
    if (waiting || !q || left <= 0) return;
    tries++;
    if (n === q.correct) {
      right++;
      live.textContent = `Right! ${right} right.`;
      tick();
      return ask();
    }
    waiting = true;
    const buttons = body.querySelectorAll(".game-choice");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add("is-right"), b.prepend(el("span", { className: "game-tag", textContent: "Right answer" }));
      if (i === n) b.classList.add("is-wrong"), b.prepend(el("span", { className: "game-tag", textContent: "Your pick" }));
    });
    const next = el("button", { type: "button", className: "game-next", textContent: "Next" });
    next.addEventListener("click", ask);
    body.append(el("div", { className: "game-fix" }, el("p", {}, `Not quite. ${q.name} is `, listView(q.answer, q.before), "."), el("p", {}, q.why), next));
    live.textContent = "Not quite. The right list is marked.";
    next.focus();
  };

  const finish = () => {
    clearInterval(timer);
    timer = null;
    dialog.classList.add("is-over");
    const { grade, good } = listTracer(right, tries, left <= 0);
    const again = el("button", { type: "button", className: "game-next", textContent: "Play again" });
    const done = el("button", { type: "button", className: "game-quit", textContent: "Done" });
    again.addEventListener("click", start);
    done.addEventListener("click", () => dialog.close());
    const heading = el("h2", { tabIndex: -1, textContent: left <= 0 ? "Time!" : "Play over" });
    body.replaceChildren(
      heading,
      ...(tries
        ? [
            ...result(grade, good, "A good play is at least half right, to the end."),
            el("p", {}, `${right} right of ${tries}.`),
            ...games.finish({ level, score: right, answers: tries, grade, good }, title),
          ]
        : [el("p", { className: "game-result" }, "No answers, so no grade.")]),
      el("div", { className: "game-actions" }, again, done),
    );
    live.textContent = "";
    heading.focus();
    render(card);
  };

  function start() {
    right = 0;
    dialog.classList.remove("is-over");
    tries = 0;
    left = SECONDS;
    live.textContent = "";
    tick();
    ask();
    timer = setInterval(() => {
      left--;
      tick();
      if (left <= 0) finish();
    }, 1000);
  }

  quit.addEventListener("click", () => (timer ? finish() : dialog.close()));
  dialog.addEventListener("cancel", (e) => {
    if (timer) e.preventDefault(), finish();
  });
  dialog.addEventListener("keydown", (e) => {
    const n = Number(e.key);
    if (timer && !waiting && n >= 1 && n <= 4 && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), answer(n - 1);
  });
  dialog.addEventListener("close", () => {
    clearInterval(timer);
    dialog.remove();
    card.querySelector(".game-play").focus();
  });

  dialog.showModal();
  start();
}

for (const card of cards()) {
  const level = card.dataset.level;
  if (!LEVELS[level]) continue;
  const button = card.querySelector(".game-play");
  button.disabled = false;
  button.addEventListener("click", () => play(card, level));
}
await games.start();
