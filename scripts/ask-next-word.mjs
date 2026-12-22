// Reads an AI model's odds on each sentence's candidate words (scripts/next-word-candidates.json), keeps the 4 with
// the clearest spread, and saves them for Next Word (classroom ADR 0010). Run by hand after changing the candidates:
// node scripts/ask-next-word.mjs. It bills Workers AI on the Cloudflare account wrangler is logged in to (cents), and
// reads wrangler's own login, so it needs no secret of its own. --try "sentence" word word… asks one and saves nothing.
//
// How: the model gets the chat as it sees it ("reply with only the next word", the sentence), written out by hand,
// followed by the candidate word and the end of its reply. Echo returns the model's own probability of each piece it
// read, so a word's odds are its pieces' multiplied, end included: be + ach + end is "beach" and nothing longer.
// The model never writes these numbers; they're read from its calculation. Each is asked twice and averaged, since
// the servers' answers vary by a few points.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";

const CANDIDATES = new URL("next-word-candidates.json", import.meta.url);
const FILE = new URL("../static/games/next-word/choices.json", import.meta.url);
const MODEL = "@cf/deepseek-ai/deepseek-v4.1-flash-1214";
const SYSTEM = "You continue text. Reply with only the single next word of the user's text, in lowercase, with no punctuation.";
const END = "<｜end▁of▁sentence｜>";
const ASKS = 2;

// wrangler's login lasts an hour; running wrangler renews it.
const login = () => {
  const account = execSync("npx wrangler whoami", { encoding: "utf8" }).match(/[0-9a-f]{32}/)[0];
  const token = readFileSync(`${homedir()}/.config/.wrangler/config/default.toml`, "utf8").match(/oauth_token\s*=\s*"([^"]+)"/)[1];
  return { account, token };
};
let { account, token } = login();

// The model's probability, in percent, that its reply to the sentence is exactly the word. At most 20 calls a minute.
let last = 0;
async function odds(start, word) {
  let sum = 0;
  for (let i = 0; i < ASKS; i++) {
    await new Promise((r) => setTimeout(r, Math.max(0, last + 3100 - Date.now())));
    last = Date.now();
    const prompt = `<｜begin▁of▁sentence｜>${SYSTEM}<｜User｜>${start}<｜Assistant｜></think>${word}${END}`;
    for (let tries = 0; ; tries++) {
      const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`, {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify({ prompt, raw: true, echo: true, reasoning_effort: "none", max_tokens: 1, logprobs: 1, temperature: 0 }),
      });
      const body = await res.json().catch(() => null);
      const lp = body?.result?.choices?.[0]?.logprobs;
      if (res.ok && lp) {
        const from = lp.tokens.lastIndexOf("</think>") + 1;
        const to = lp.tokens.indexOf(END, from);
        if (from < 1 || to < 0 || lp.tokens.slice(from, to).join("") !== word) throw new Error(`${start} ${word}: pieces ${JSON.stringify(lp.tokens.slice(from))}`);
        sum += Math.exp(lp.token_logprobs.slice(from, to + 1).reduce((a, b) => a + b, 0)) * 100;
        break;
      }
      if (res.status === 401) ({ account, token } = login());
      if (tries === 3) throw new Error(`${start} ${word}: ${res.status} ${JSON.stringify(body?.errors ?? body).slice(0, 200)}`);
      await new Promise((r) => setTimeout(r, 15_000));
    }
  }
  return sum / ASKS;
}

// The likeliest word and 3 others, each clearly behind the one before (at least CLEAR times less likely, counted up to
// CLEAR so a bigger gap isn't preferred), then the likeliest such 4, so no choice is there only to be near 0%.
const CLEAR = 2;
function pick(scored) {
  const [top, ...rest] = [...scored].sort((a, b) => b[1] - a[1]);
  let best = null;
  for (let a = 0; a < rest.length; a++)
    for (let b = a + 1; b < rest.length; b++)
      for (let c = b + 1; c < rest.length; c++) {
        const four = [top, rest[a], rest[b], rest[c]];
        const gap = Math.min(CLEAR, ...four.slice(1).map((w, i) => four[i][1] / Math.max(w[1], 1e-12)));
        const likely = four.reduce((s, [, p]) => s + Math.log(Math.max(p, 1e-12)), 0);
        if (!best || gap > best.gap + 1e-9 || (Math.abs(gap - best.gap) < 1e-9 && likely > best.likely)) best = { four, gap, likely };
      }
  const total = best.four.reduce((s, [, p]) => s + p, 0);
  return { choices: best.four.map(([w, p]) => [w, round((p / total) * 100), round(p)]), gap: best.gap };
}
const round = (p) => (p >= 1 ? Math.round(p * 10) / 10 : Number(p.toPrecision(2)));

const tried = process.argv.indexOf("--try");
if (tried > 0) {
  const [start, ...words] = process.argv.slice(tried + 1);
  const scored = [];
  for (const w of words) scored.push([w, await odds(start, w)]);
  console.log(JSON.stringify(scored), words.length >= 4 ? JSON.stringify(pick(scored)) : "");
  process.exit();
}

// Sentences already asked, kept as the run goes, so a stopped run picks up where it was. Delete it to ask again.
const DONE = new URL("next-word-done.json", `file://${homedir()}/.cache/`);
let done = {};
try {
  done = JSON.parse(readFileSync(DONE, "utf8"));
} catch {}
const { levels } = JSON.parse(readFileSync(CANDIDATES, "utf8"));
const out = {};
for (const [level, sentences] of Object.entries(levels)) {
  out[level] = [];
  for (const [start, words] of Object.entries(sentences)) {
    const key = `${start}|${words.join(",")}`;
    if (done[key]) {
      out[level].push({ start, choices: done[key] });
      continue;
    }
    const scored = [];
    for (const w of words) scored.push([w, await odds(start, w)]);
    const { choices, gap } = pick(scored);
    done[key] = choices;
    writeFileSync(DONE, JSON.stringify(done));
    console.log(`${level}\t${gap < CLEAR ? "CLOSE" : "ok"}\t${start} → ${choices.map(([w, p, raw]) => `${w} ${p}% (${raw}%)`).join(", ")}`);
    out[level].push({ start, choices });
  }
}
const about =
  "Next Word's sentences (classroom ADR 0010). Each has 4 choices: [word, the AI's odds among the 4 in percent, its odds among every word it could say]. Likeliest first. Made by scripts/ask-next-word.mjs.";
const head = { about, model: MODEL, asked: new Date().toISOString().slice(0, 10) };
const level = (name) => ` ${JSON.stringify(name)}: [\n${out[name].map((s) => `  ${JSON.stringify(s)}`).join(",\n")}\n ]`;
writeFileSync(FILE, `${JSON.stringify(head, null, 1).slice(0, -2)},\n "levels": {\n${Object.keys(out).map(level).join(",\n")}\n }\n}\n`);
