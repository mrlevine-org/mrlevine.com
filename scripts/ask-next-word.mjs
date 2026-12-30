// Reads an AI model's odds on each round's words (scripts/next-word-candidates.json), with and without its clue, and
// saves them for Finish the Sentence (classroom ADR 0015). Run by hand after changing the candidates:
// node scripts/ask-next-word.mjs. It bills Workers AI on the Cloudflare account wrangler is logged in to (cents), and
// reads wrangler's own login, so it needs no secret of its own. At 20 calls a minute, all the rounds take about an hour.
// --try "sentence" word word… asks one and saves nothing.
//
// How: the model gets the chat as it sees it ("reply with only the next word", the sentence), written out by hand,
// followed by the candidate word and the end of its reply. Echo returns the model's own probability of each piece it
// read, so a word's odds are its pieces' multiplied, end included: be + ach + end is "beach" and nothing longer.
// The model never writes these numbers; they're read from its calculation. The 4 words kept are asked a second time and
// averaged, since the servers' answers vary by a few points.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";

const CANDIDATES = new URL("next-word-candidates.json", import.meta.url);
const FILE = new URL("../static/games/next-word/choices.json", import.meta.url);
const MODEL = "@cf/deepseek-ai/deepseek-v4.1-flash-1214";
const SYSTEM = "You continue text. Reply with only the single next word of the user's text, in lowercase, with no punctuation.";
const END = "<｜end▁of▁sentence｜>";

// wrangler's login lasts an hour; running wrangler renews it.
const login = () => {
  const account = execSync("npx wrangler whoami", { encoding: "utf8" }).match(/[0-9a-f]{32}/)[0];
  const token = readFileSync(`${homedir()}/.config/.wrangler/config/default.toml`, "utf8").match(/oauth_token\s*=\s*"([^"]+)"/)[1];
  return { account, token };
};
let { account, token } = login();

// One call, tried again if the servers are busy. At most 20 a minute.
let last = 0;
async function call(prompt, more) {
  for (let tries = 0; ; tries++) {
    await new Promise((r) => setTimeout(r, Math.max(0, last + 3100 - Date.now())));
    last = Date.now();
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ prompt, raw: true, reasoning_effort: "none", temperature: 0, logprobs: 1, ...more }),
    });
    const body = await res.json().catch(() => null);
    const choice = body?.result?.choices?.[0];
    if (res.ok && choice) return choice;
    if (res.status === 401) ({ account, token } = login());
    if (tries === 3) throw new Error(`${prompt}: ${res.status} ${JSON.stringify(body?.errors ?? body).slice(0, 200)}`);
    await new Promise((r) => setTimeout(r, 15_000));
  }
}
const chat = (sentence) => `<｜begin▁of▁sentence｜>${SYSTEM}<｜User｜>${sentence}<｜Assistant｜></think>`;

// The model's probability, in percent, that its reply to the sentence is exactly the word.
async function odds(sentence, word) {
  const { logprobs: lp } = await call(chat(sentence) + word + END, { echo: true, max_tokens: 1 });
  const from = lp.tokens.lastIndexOf("</think>") + 1;
  const to = lp.tokens.indexOf(END, from);
  if (from < 1 || to < 0 || lp.tokens.slice(from, to).join("") !== word) throw new Error(`${sentence} ${word}: pieces ${JSON.stringify(lp.tokens.slice(from))}`);
  return Math.exp(lp.token_logprobs.slice(from, to + 1).reduce((a, b) => a + b, 0)) * 100;
}

const tried = process.argv.indexOf("--try");
if (tried > 0) {
  const [sentence, ...words] = process.argv.slice(tried + 1);
  for (const w of words) console.log(w, await odds(sentence, w));
  process.exit();
}

// Answers so far, kept as the run goes, so a stopped run picks up where it was. Delete it to ask again.
const DONE = new URL("next-word-done.json", `file://${homedir()}/.cache/`);
let done = {};
try {
  done = JSON.parse(readFileSync(DONE, "utf8"));
} catch {}
async function kept(key, ask) {
  if (done[key] === undefined) {
    done[key] = await ask();
    writeFileSync(DONE, JSON.stringify(done));
  }
  return done[key];
}
const once = (sentence, word) => kept(`${sentence}|${word}`, () => odds(sentence, word));
const twice = async (sentence, word) => ((await once(sentence, word)) + (await kept(`${sentence}|${word}|again`, () => odds(sentence, word)))) / 2;
const round = (p) => (p >= 1 ? Math.round(p * 10) / 10 : Number(p.toPrecision(2)));
// Odds asked apart can add to a little over 100, so they're brought back to it.
const within100 = (ps) => ps.map((p) => round((p * 100) / Math.max(100, ps.reduce((a, b) => a + b, 0))));
const most = (pairs) => pairs.sort((a, b) => b[1] - a[1]);

// A round: the 3 or 4 likeliest words with the clue, and the likeliest without it, which has to change.
async function ask({ start, end, words, why }) {
  const alone = end[0].toUpperCase() + end.slice(1);
  const whole = `${start} ${end}`;
  const own = await kept(`top|${alone}`, async () => (await call(chat(alone), { max_tokens: 4 })).text.trim().toLowerCase());
  const before = [];
  const after = [];
  for (const w of words) {
    before.push([w, await once(alone, w)]);
    after.push([w, await once(whole, w)]);
  }
  const first = most(before)[0][0];
  const four = most(after).slice(0, 4).map(([w]) => w);
  if (!four.includes(first)) four[3] = first;
  const now = [];
  for (const w of four) now.push([w, await twice(whole, w)]);
  const order = most(now).map(([w]) => w);
  const was = [];
  for (const w of order) was.push(await twice(alone, w));
  const a = within100(now.map(([, p]) => p));
  const b = within100(was);
  if (order[0] === first) console.log(`SAME WORD WITH AND WITHOUT THE CLUE: ${whole} ${first}`);
  console.log(`${whole} → ${order.map((w, i) => `${w} ${b[i]}→${a[i]}%`).join(", ")}`);
  return { start, end, first: [first, b[order.indexOf(first)], first === own], choices: order.map((w, i) => [w, a[i], b[i]]), why };
}

const { levels } = JSON.parse(readFileSync(CANDIDATES, "utf8"));
const out = {};
for (const [level, rounds] of Object.entries(levels)) {
  out[level] = [];
  for (const r of rounds) out[level].push(await ask(r));
}
const about =
  "Finish the Sentence's rounds (classroom ADR 0015). Each has the end of a sentence, a clue that starts it (start), the AI's likeliest word without the clue (first: word, odds, and whether it's the AI's own top word or only the top of these), 4 choices, likeliest first ([word, its odds with the clue, its odds without], in percent), and why the best beat the next. Made by scripts/ask-next-word.mjs.";
const head = { about, model: MODEL, asked: new Date().toISOString().slice(0, 10) };
const level = (name) => ` ${JSON.stringify(name)}: [\n${out[name].map((s) => `  ${JSON.stringify(s)}`).join(",\n")}\n ]`;
writeFileSync(FILE, `${JSON.stringify(head, null, 1).slice(0, -2)},\n "levels": {\n${Object.keys(out).map(level).join(",\n")}\n }\n}\n`);
