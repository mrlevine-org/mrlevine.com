// A game's link to classroom (classroom ADR 0007): who is signed in, their levels, and saving plays at /api/plays.
// A site without /api, such as a remix, has no classroom: plays stay on the device.

import { add, level as levelOf, why } from "./grades.js";

export const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter((k) => k != null));
  return node;
};

// The end screen's grade for the play: big, with whether it was a good play.
export const result = (grade, good, tip) => [
  el("p", { className: "game-result" }, el("strong", {}, `${grade}%`), " this play"),
  el("p", { className: good ? "game-good" : "game-tip" }, good ? "Good play" : tip),
];

// The site's fade (style.css), between a game's screens: the old one fades out, then the next fades in. Drawn here rather than
// with view transitions, so older iPhones and Firefox show it too.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const fade = (node, opacity, duration, easing, more) => node.animate({ opacity }, { duration: still.matches ? 0 : duration, easing, fill: "forwards", ...more }).finished;
const fadeOut = (node, more) => fade(node, [getComputedStyle(node, more?.pseudoElement).opacity, 0], 180, "ease-in", more);
const fadeIn = (node, more) => fade(node, [0, 1], 300, "ease-out", more);
const whole = (dialog, how) => Promise.all([how(dialog), how(dialog, { pseudoElement: "::backdrop" })]);
const turns = new WeakMap();
// Fades a dialog's body to its next screen, which draw() puts there. False if another screen, or closing, came first.
export async function turn(dialog, draw) {
  const body = dialog.querySelector(".game-body");
  const mine = (turns.get(dialog) ?? 0) + 1;
  turns.set(dialog, mine);
  body.inert = true; // a second tap can't answer or skip a screen on its way out
  if (body.childElementCount) await fadeOut(body);
  if (turns.get(dialog) !== mine || !dialog.open) return false;
  draw();
  dialog.scrollTop = 0;
  body.inert = false;
  fadeIn(body);
  return true;
}
export async function leave(dialog) {
  turns.set(dialog, -1);
  dialog.inert = true;
  await whole(dialog, fadeOut);
  dialog.close();
}

// The × that leaves a game from a screen with no clock.
export function closer(dialog) {
  const close = el("button", { type: "button", className: "game-close", textContent: "×" });
  close.setAttribute("aria-label", "Close");
  close.addEventListener("click", () => leave(dialog));
  return close;
}

// Whether the player last tapped or typed, so a square's outline shows only for a keyboard (games.css).
addEventListener("pointerdown", () => (document.documentElement.dataset.tapped = ""), true);
addEventListener("keydown", () => delete document.documentElement.dataset.tapped, true);

async function api(path, body) {
  const res = await fetch(`/api/${path}`, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {});
  return { status: res.status, body: await res.json().catch(() => null) };
}

// game: its slug. Cards are the page's squares for it ([data-game]), one per level.
export function classroom(game) {
  let account = { available: false, player: null, levels: {} };
  const PENDING = `game:${game}:pending`; // a play finished signed out, saved once its player signs in
  const cards = () => document.querySelectorAll(`[data-game="${game}"]`);
  let asked = false; // whether classroom has said who is signed in, or isn't there
  let ready = null; // the open start screen's grade and who lines
  let note = ""; // what happened to a play finished before signing in

  // Signed out, a level's plays are kept on this device.
  const store = (level) => `game:${game}:${level}:plays`;
  const kept = (level) => {
    try {
      return JSON.parse(localStorage.getItem(store(level)));
    } catch {
      return null;
    }
  };
  // The level's grade: classroom's when signed in, else this device's. Null before a graded play.
  const levelGrade = (level) => {
    if (account.player) return account.levels[level]?.grade == null ? null : account.levels[level];
    const mine = kept(level);
    return mine && levelOf(mine);
  };

  async function signIn(button) {
    button.disabled = true;
    try {
      sessionStorage.removeItem("account"); // so the top of the page (_partials/account.html) asks again
    } catch {}
    try {
      const { body } = await api("auth/sign-in/social", { provider: "google", callbackURL: location.pathname });
      if (body?.url) return void (location.href = body.url);
    } catch {}
    button.disabled = false;
    button.textContent = "Sign-in didn't start. Try again";
  }

  async function signOut() {
    try {
      const { status } = await api("auth/sign-out", {});
      if (status === 200) dispatchEvent(new Event("signed-out"));
    } catch {}
  }
  // From here, or from the top of the page.
  addEventListener("signed-out", () => {
    account = { ...account, player: null, levels: {} };
    renderAll();
  });

  const signInButton = (label) => {
    const b = el("button", { type: "button", className: "game-sign-in", textContent: label });
    b.addEventListener("click", () => signIn(b));
    return b;
  };

  // The square's corner: play before the first play, then play again and the grade, then only 100%. For screen readers too.
  function render(card) {
    const mine = levelGrade(card.dataset.level);
    const corner = card.querySelector(".game-best");
    corner.textContent = mine ? `${mine.grade}%` : "";
    corner.dataset.next = !mine ? "play" : mine.grade < 100 ? "again" : "done";
    // Its bar on a unit's page.
    for (const row of document.querySelectorAll(`[data-progress="${game}/${card.dataset.level}"]`)) {
      row.style.setProperty("--grade", mine?.grade ?? 0);
      row.querySelector(".unit-grade").textContent = mine ? `${mine.grade}%` : asked ? "Not played yet" : "";
    }
    card.dataset.label ??= card.getAttribute("aria-label");
    card.setAttribute("aria-label", card.dataset.label + (mine ? `. Your grade: ${mine.grade}%` : ". Not played yet"));
    if (ready?.card === card) renderReady();
  }

  // The start screen's grade, and who is signed in.
  function renderReady() {
    const mine = levelGrade(ready.card.dataset.level);
    ready.grade.textContent = mine ? `Your grade: ${mine.grade}%` : "";
    if (!account.available) return ready.who.replaceChildren();
    if (!account.player) return ready.who.replaceChildren(signInButton("Sign in with Google"));
    const out = el("button", { type: "button", className: "game-link", textContent: "Sign out" });
    out.addEventListener("click", signOut);
    ready.who.replaceChildren(`${account.player.name} · `, out, note && ` · Last play: ${note}`);
  }

  // Fills a play's dialog with the start screen: the level's picture and name, how to play, and Start. No clock runs yet.
  // howTo, if the game has one, shows its how-to screen, from a link under Start. It gets the game's rules (its page's works),
  // which the start screen shows otherwise.
  function open(card, dialog, start, howTo) {
    const about = document.querySelector(`template[data-start="${game}"]`).content.cloneNode(true);
    const [crumbs, how, time, found, works] = about.children;
    for (const lesson of found.querySelectorAll("a")) if (lesson.dataset.level !== card.dataset.level) lesson.remove();
    const begin = el("button", { type: "button", className: "game-play", textContent: "Start" });
    const rules = howTo && works.querySelector("ul");
    const go = (next) => () => {
      ready = null;
      return turn(dialog, () => {
        dialog.classList.remove("is-ready");
        dialog.querySelector(".game-body").replaceChildren();
        next();
      });
    };
    begin.addEventListener("click", go(() => start(rules)));
    const learn = howTo && el("button", { type: "button", className: "game-link", textContent: "How to play" });
    learn?.addEventListener("click", go(() => howTo(rules)));
    ready = { card, grade: el("span"), who: el("p", { className: "game-who" }) };
    const facts = el("p", { className: "game-facts" }, el("span", {}, time.textContent), ready.grade);
    dialog.classList.add("is-ready");
    dialog.querySelector(".game-body").replaceChildren(
      el("div", { className: "game-start" }, el("img", { src: card.querySelector("img").src, alt: "" }), crumbs, el("h2", { textContent: card.dataset.title }), how, begin, ...(learn ? [learn] : []), facts, ready.who, found.querySelector("a") && found, ...(howTo ? [] : [works]), closer(dialog)),
    );
    renderReady();
    dialog.addEventListener("close", () => (ready = null));
    dialog.showModal();
    whole(dialog, fadeIn);
    begin.focus();
  }

  const renderAll = () => cards().forEach(render);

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

  // A finished play's last lines: the level's grade, and saving the play or offering to sign in and save it after.
  // The grade as a bar: the best play solid, the other good plays' part striped.
  // play: { level, score, answers, grade, good }. title: the level's name.
  function finish(play, title) {
    const mine = el("div", { className: "game-level" });
    const saving = el("p", { className: "game-saving" });
    saving.setAttribute("aria-live", "polite");
    const show = () => {
      const now = levelGrade(play.level);
      if (!now) return;
      const [top, plus] = [el("span", {}), el("span", { className: "is-extra" })];
      top.style.width = `${now.top}%`;
      plus.style.width = `${now.grade - now.top}%`;
      mine.replaceChildren(el("p", { className: "game-level-top" }, el("span", {}, `Your grade for ${title}`), el("strong", {}, `${now.grade}%`)), el("div", { className: "game-level-bar" }, top, plus), el("p", {}, why(now)));
    };
    if (account.player) {
      saving.textContent = "Saving…";
      save({ game, ...play }).then((said) => {
        saving.textContent = said;
        show();
      });
    } else {
      try {
        localStorage.setItem(store(play.level), JSON.stringify(add(kept(play.level), play)));
        sessionStorage.setItem(PENDING, JSON.stringify({ game, ...play, at: Date.now() }));
      } catch {}
      show();
      if (account.available) saving.append(signInButton("Sign in with Google to save this play"));
    }
    return [mine, saving];
  }

  // Asks classroom who is signed in, then saves a play finished before signing in.
  async function start() {
    renderAll();
    try {
      const { body } = await api(`plays?game=${game}`);
      if (body && "player" in body) account = { available: true, player: body.player, levels: body.levels ?? {} };
    } catch {}
    asked = true;
    renderAll();
    let pending = null;
    try {
      pending = JSON.parse(sessionStorage.getItem(PENDING));
    } catch {}
    if (!pending || !account.player) return;
    sessionStorage.removeItem(PENDING);
    const { at, ...play } = pending;
    if (Date.now() - at >= 30 * 60_000) return;
    note = await save(play);
    renderAll();
  }

  return { cards, render, open, finish, start };
}
