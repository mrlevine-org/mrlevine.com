// Asks an AI model for its odds on the next word of Next Word's sentences, and saves its top words (classroom ADR 0009).
// Run by hand, only to add sentences: node scripts/ask-next-word.mjs (or --all to ask every sentence again). It bills
// Workers AI on the Cloudflare account wrangler is logged in to (cents), and reads wrangler's own login, so it needs no
// secret of its own. New sentences go in NEW below.
//
// How: the model is asked as a chat ("reply with only the next word"), with the chat written out by hand, so a word
// piece can be added to the reply and asked again: "be" then "ach" is beach. A word's odds are its pieces' odds
// multiplied. The first piece is asked 5 times and averaged, since the servers' answers vary by a few points.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";

const NEW = { "little-context": [], "lots-of-context": [] }; // e.g. "little-context": ["My favorite animal is"]
const FILE = new URL("../static/games/next-word/sentences.json", import.meta.url);
const MODEL = "@cf/deepseek-ai/deepseek-v4.1-flash-1214";
const SYSTEM = "You continue text. Reply with only the single next word of the user's text, in lowercase, with no punctuation.";
const ASKS = 5; // first pieces, averaged
const LEAST = 0.5; // percent: words less likely than this aren't followed
const END = "<｜end▁of▁sentence｜>";

const token = readFileSync(`${homedir()}/.config/.wrangler/config/default.toml`, "utf8").match(/oauth_token\s*=\s*"([^"]+)"/)[1];
const account = execSync("npx wrangler whoami", { encoding: "utf8" }).match(/[0-9a-f]{32}/)[0];

// The model's top 20 next pieces, in percent, after the reply so far. At most 20 calls a minute (the model's limit).
let last = 0;
async function next(start, reply) {
  await new Promise((r) => setTimeout(r, Math.max(0, last + 3100 - Date.now())));
  last = Date.now();
  const prompt = `<｜begin▁of▁sentence｜>${SYSTEM}<｜User｜>${start}<｜Assistant｜></think>${reply}`;
  for (let tries = 0; ; tries++) {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ prompt, raw: true, reasoning_effort: "none", max_tokens: 1, logprobs: 20, temperature: 0 }),
    });
    const body = await res.json().catch(() => null);
    if (res.ok && body?.result) return Object.entries(body.result.choices[0].logprobs.top_logprobs[0]).map(([t, l]) => [t, Math.exp(l) * 100]);
    if (tries === 3) throw new Error(`${start}: ${res.status} ${JSON.stringify(body?.errors ?? body).slice(0, 200)}`);
    await new Promise((r) => setTimeout(r, 15_000));
  }
}

async function ask(start) {
  // The first piece, averaged over ASKS answers.
  const sum = {};
  for (let i = 0; i < ASKS; i++) for (const [t, p] of await next(start, "")) sum[t] = (sum[t] ?? 0) + p / ASKS;
  const words = {};
  // Follows a reply piece by piece until the model ends it: its odds then go to the word.
  async function follow(reply, odds, depth) {
    if (odds < LEAST) return;
    const word = reply.toLowerCase();
    if (!/^[a-z0-9']+$/.test(word)) return;
    if (depth === 4) return void (words[word] = (words[word] ?? 0) + odds);
    for (const [t, p] of await next(start, reply)) {
      if (t === END || /^\s/.test(t)) words[word] = (words[word] ?? 0) + (odds * p) / 100;
      else if (/^[A-Za-z0-9']+$/.test(t)) await follow(reply + t, (odds * p) / 100, depth + 1);
    }
  }
  for (const [t, p] of Object.entries(sum).sort((a, b) => b[1] - a[1])) await follow(t, p, 1);
  const top = Object.entries(words)
    .filter(([, p]) => p >= 0.05)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([w, p]) => [w, Math.round(p * 10) / 10]);
  return { start, words: top };
}

// node scripts/ask-next-word.mjs --try "Yesterday I saw a" asks one sentence and saves nothing.
const tried = process.argv.indexOf("--try");
if (tried > 0) {
  console.log(JSON.stringify(await ask(process.argv[tried + 1])));
  process.exit();
}

const data = JSON.parse(readFileSync(FILE, "utf8"));
const all = process.argv.includes("--all");
for (const level of Object.keys(NEW)) {
  const starts = [...(all ? data.levels[level].map((s) => s.start) : []), ...NEW[level]];
  const asked = [];
  for (const start of starts) {
    const one = await ask(start);
    console.log(`${level}: ${start} → ${one.words.slice(0, 5).map(([w, p]) => `${w} ${p}%`).join(", ")}`);
    asked.push(one);
  }
  data.levels[level] = all ? asked : [...data.levels[level], ...asked];
}
const about = "Next Word's sentences (classroom ADR 0009). For each, an AI model's top next words, with its odds in percent. Made by scripts/ask-next-word.mjs.";
const head = { about, model: MODEL, asked: new Date().toISOString().slice(0, 10) };
const level = (name) => ` ${JSON.stringify(name)}: [\n${data.levels[name].map((s) => `  ${JSON.stringify(s)}`).join(",\n")}\n ]`;
writeFileSync(FILE, `${JSON.stringify(head, null, 1).slice(0, -2)},\n "levels": {\n${Object.keys(data.levels).map(level).join(",\n")}\n }\n}\n`);
