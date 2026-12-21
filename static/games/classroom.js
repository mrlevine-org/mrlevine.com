// A game's link to classroom (classroom ADR 0007): who is signed in, their levels, and saving plays at /api/plays.
// A site without /api, such as a remix, has no classroom: plays stay on the device.

export const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter((k) => k != null));
  return node;
};

async function api(path, body) {
  const res = await fetch(`/api/${path}`, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {});
  return { status: res.status, body: await res.json().catch(() => null) };
}

// game: its slug. bestText(level): the card's line about the best play. Cards are the page's [data-game] sections.
export function classroom(game, bestText) {
  let account = { available: false, player: null, levels: {} };
  const PENDING = `game:${game}:pending`; // a play finished signed out, saved once its player signs in
  const cards = () => document.querySelectorAll(`[data-game="${game}"]`);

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

  // The card's best play, and who is signed in.
  function render(card) {
    card.querySelector(".game-best").textContent = bestText(card.dataset.level, account);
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

  // A finished play's saving line: saves it, or offers to sign in and save it after.
  function saving(play) {
    const line = el("p", { className: "game-saving" });
    line.setAttribute("aria-live", "polite");
    if (!play.answers) return line;
    if (account.player) {
      line.textContent = "Saving…";
      save(play).then((said) => (line.textContent = said));
    } else if (account.available) {
      try {
        sessionStorage.setItem(PENDING, JSON.stringify({ ...play, at: Date.now() }));
      } catch {}
      line.append(signInButton("Sign in with Google to save this play"));
    }
    return line;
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

  return { cards, render, saving, start };
}
