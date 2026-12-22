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

async function api(path, body) {
  const res = await fetch(`/api/${path}`, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {});
  return { status: res.status, body: await res.json().catch(() => null) };
}

// game: its slug. Cards are the page's [data-game] sections.
export function classroom(game) {
  let account = { available: false, player: null, levels: {} };
  const PENDING = `game:${game}:pending`; // a play finished signed out, saved once its player signs in
  const cards = () => document.querySelectorAll(`[data-game="${game}"]`);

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

  const signInButton = (label) => {
    const b = el("button", { type: "button", className: "game-sign-in", textContent: label });
    b.addEventListener("click", () => signIn(b));
    return b;
  };

  // The card's grade, and who is signed in.
  function render(card) {
    const mine = levelGrade(card.dataset.level);
    card.querySelector(".game-best").textContent = mine ? `Your grade${account.player ? "" : " on this device"}: ${mine.grade}%. ${why(mine)}` : "No grade yet.";
    const who = card.querySelector(".game-who");
    if (!account.available) return who.replaceChildren();
    if (account.player) {
      const out = el("button", { type: "button", className: "game-link", textContent: "Sign out" });
      out.addEventListener("click", signOut);
      return who.replaceChildren(el("span", {}, `Signed in as ${account.player.name}. `), out);
    }
    who.replaceChildren(signInButton("Sign in with Google to save plays"));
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

  // Adds each card's who line, asks classroom who is signed in, then saves a play finished before signing in.
  async function start() {
    for (const card of cards()) card.querySelector(".game-best").after(el("p", { className: "game-who" }));
    renderAll();
    try {
      const { body } = await api(`plays?game=${game}`);
      if (body && "player" in body) account = { available: true, player: body.player, levels: body.levels ?? {} };
    } catch {}
    renderAll();
    let pending = null;
    try {
      pending = JSON.parse(sessionStorage.getItem(PENDING));
    } catch {}
    if (!pending || !account.player) return;
    sessionStorage.removeItem(PENDING);
    const { at, ...play } = pending;
    if (Date.now() - at >= 30 * 60_000) return;
    const said = await save(play);
    const card = [...cards()].find((c) => c.dataset.level === play.level);
    card?.querySelector(".game-who").append(el("span", {}, ` Your play from before signing in: ${said}`));
  }

  return { cards, render, finish, start };
}
