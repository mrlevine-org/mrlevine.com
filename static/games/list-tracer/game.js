// List Tracer's play (classroom ADR 0006): Play fills the screen for 2 minutes, then the card shows the result.
// Every card on the page with data-game="list-tracer" gets one. A signed-in player's plays save to classroom at
// /api/plays (classroom ADR 0007); a site without /api, such as a remix, keeps the best play on the device only.
import { item, LEVELS, show } from "./questions.js";

const SECONDS = 120;
const TARGET = 10;

const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter((k) => k != null));
  return node;
};

// The best play that counted, kept on this device.
const store = (level) => `game:list-tracer:${level}`;
const best = (level) => {
  try {
    return JSON.parse(localStorage.getItem(store(level))) ?? null;
  } catch {
    return null;
  }
};
const keep = (level, play) => {
  const old = best(level);
  const plays = (old?.plays ?? 0) + 1;
  const top = !old || play.right > old.right ? play : old;
  try {
    localStorage.setItem(store(level), JSON.stringify({ right: top.right, tries: top.tries, plays }));
  } catch {}
};

const progress = (right) => Math.round((Math.min(right, TARGET) / TARGET) * 100);

// classroom: whether this site has it, who is signed in, and their levels.
let account = { available: false, player: null, levels: {} };
const PENDING = "game:list-tracer:pending"; // a play finished signed out, saved once its player signs in

async function api(path, body) {
  const res = await fetch(`/api/${path}`, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {});
  return { status: res.status, body: await res.json().catch(() => null) };
}

async function load() {
  try {
    const { body } = await api("plays?game=list-tracer");
    if (body && "player" in body) account = { available: true, player: body.player, levels: body.levels ?? {} };
  } catch {}
}

async function signIn(button) {
  button.disabled = true;
  try {
    const { body } = await api("auth/sign-in/social", { provider: "google", callbackURL: location.pathname });
    if (body?.url) return void (location.href = body.url);
  } catch {}
  button.disabled = false;
  button.textContent = "Sign-in didn't start. Try again";
}

async function signOut() {
  try {
    await api("auth/sign-out", {});
  } catch {}
  account = { ...account, player: null, levels: {} };
  renderAll();
}

// Saves a play; answers what to tell the player.
async function save(play) {
  try {
    const { status, body } = await api("plays", play);
    if (status === 201) {
      account = { available: true, player: body.player, levels: body.levels };
      renderAll();
      return "Saved.";
    }
    return `Not saved: ${body?.error ?? "classroom didn't answer."}`;
  } catch {
    return "Not saved: no connection.";
  }
}

const bestText = (level) => {
  if (account.player) {
    const mine = account.levels[level];
    if (!mine) return "No play saved yet.";
    if (mine.best == null) return `${mine.plays} ${mine.plays === 1 ? "play" : "plays"}; none counted yet. Get at least half right.`;
    return `Your best: ${mine.best} right, ${progress(mine.best)} of 100. ${mine.plays} ${mine.plays === 1 ? "play" : "plays"}.`;
  }
  const b = best(level);
  if (!b) return "No play yet.";
  return `Your best on this device: ${b.right} right, ${progress(b.right)} of 100.`;
};

const signInButton = (label) => {
  const b = el("button", { type: "button", className: "game-sign-in", textContent: label });
  b.addEventListener("click", () => signIn(b));
  return b;
};

// The card's best play, and who is signed in.
function render(card) {
  card.querySelector(".game-best").textContent = bestText(card.dataset.level);
  const who = card.querySelector(".game-who");
  if (!account.available) return who.replaceChildren();
  if (account.player) {
    const out = el("button", { type: "button", className: "game-link", textContent: "Sign out" });
    out.addEventListener("click", signOut);
    return who.replaceChildren(el("span", {}, `Signed in as ${account.player.name}. `), out);
  }
  who.replaceChildren(signInButton("Sign in with Google to save plays"));
}
const cards = () => document.querySelectorAll('[data-game="list-tracer"]');
const renderAll = () => cards().forEach(render);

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
    const counts = tries > 0 && right * 2 >= tries;
    if (counts) keep(level, { right, tries });
    const saving = el("p", { className: "game-saving" });
    saving.setAttribute("aria-live", "polite");
    const play = { game: "list-tracer", level, score: right, answers: tries };
    if (tries && account.player) {
      saving.textContent = "Saving…";
      save(play).then((said) => (saving.textContent = said));
    } else if (tries && account.available) {
      try {
        sessionStorage.setItem(PENDING, JSON.stringify({ ...play, at: Date.now() }));
      } catch {}
      saving.append(signInButton("Sign in with Google to save this play"));
    }
    const again = el("button", { type: "button", className: "game-next", textContent: "Play again" });
    const done = el("button", { type: "button", className: "game-quit", textContent: "Done" });
    again.addEventListener("click", start);
    done.addEventListener("click", () => dialog.close());
    const heading = el("h2", { tabIndex: -1, textContent: left <= 0 ? "Time!" : "Play over" });
    body.replaceChildren(
      heading,
      el("p", { className: "game-result" }, `${right} right of ${tries}${tries ? ` (${Math.round((right / tries) * 100)}%)` : ""}.`),
      el(
        "p",
        {},
        !tries
          ? "No answers, so this play doesn't count."
          : !counts
            ? "This play doesn't count: fewer than half were right. Take a moment to trace each line."
            : right >= TARGET
              ? "100! You reached the target."
              : `This play counts: ${progress(right)} of 100. ${TARGET} right reaches 100.`,
      ),
      saving,
      el("div", { className: "game-actions" }, again, done),
    );
    live.textContent = "";
    heading.focus();
    render(card);
  };

  function start() {
    right = 0;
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
  card.querySelector(".game-best").after(el("p", { className: "game-who" }));
  const button = card.querySelector(".game-play");
  button.disabled = false;
  button.addEventListener("click", () => play(card, level));
}
renderAll();
await load();
renderAll();
// Back from signing in: save the play finished before it, if it's recent.
const pending = (() => {
  try {
    return JSON.parse(sessionStorage.getItem(PENDING));
  } catch {
    return null;
  }
})();
if (pending && account.player) {
  sessionStorage.removeItem(PENDING);
  const { at, ...play } = pending;
  if (Date.now() - at < 30 * 60_000) {
    const said = await save(play);
    const card = [...cards()].find((c) => c.dataset.level === play.level);
    card?.querySelector(".game-who").append(el("span", {}, ` Your play from before signing in: ${said}`));
  }
}
