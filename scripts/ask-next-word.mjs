// Asks an AI model, 50 times each, for the next word of Next Word's sentences, and saves what it said (classroom ADR 0009).
// Run by hand, only to add sentences: node scripts/ask-next-word.mjs. It bills Workers AI on the Cloudflare account
// wrangler is logged in to (a few cents), and reads wrangler's own login, so it needs no secret of its own.
// New sentences go in NEW below; the ones already in static/games/next-word/sentences.json are kept as they are.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";

const NEW = { "little-context": [], "lots-of-context": [] }; // e.g. "little-context": ["My favorite animal is"]
const FILE = new URL("../static/games/next-word/sentences.json", import.meta.url);
const MODEL = "@cf/deepseek-ai/deepseek-v4.1-flash-1214";

const token = readFileSync(`${homedir()}/.config/.wrangler/config/default.toml`, "utf8").match(/oauth_token\s*=\s*"([^"]+)"/)[1];
const account = execSync("npx wrangler whoami", { encoding: "utf8" }).match(/[0-9a-f]{32}/)[0];

async function ask(start) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      messages: [
        { role: "system", content: "You continue text. Reply with only the single next word of the user's text, in lowercase, with no punctuation." },
        { role: "user", content: start },
      ],
      reasoning_effort: "none",
      max_completion_tokens: 6,
      temperature: 1,
      n: 50,
    }),
  });
  const body = await res.json();
  if (!res.ok || body.success === false) throw new Error(`${start}: ${res.status} ${JSON.stringify(body.errors ?? body).slice(0, 200)}`);
  const count = {};
  for (const c of body.result.choices) {
    const word = (c.message.content ?? "").toLowerCase().match(/[a-z0-9']+/)?.[0];
    if (word) count[word] = (count[word] ?? 0) + 1;
  }
  return { start, words: Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 20) };
}

const data = JSON.parse(readFileSync(FILE, "utf8"));
for (const [level, starts] of Object.entries(NEW)) {
  for (const start of starts) {
    const asked = await ask(start);
    console.log(`${level}: ${start} → ${asked.words.slice(0, 5).map(([w, n]) => `${w} ${n}`).join(", ")}`);
    data.levels[level].push(asked);
  }
}
writeFileSync(FILE, JSON.stringify(data, null, 1) + "\n");
