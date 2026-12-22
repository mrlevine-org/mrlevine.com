// List Tracer's questions (classroom ADR 0006): a list, a line or two of App Lab code, and 4 lists to choose from.
// Pure functions, so the tests can check every answer. App Lab's JavaScript: indexes start at 0.

const WORDS = ["cat", "dog", "fish", "bird", "frog", "duck", "bear", "lion", "wolf", "fox", "owl", "bee"];

const int = (n, rand) => Math.floor(rand() * n);
const pick = (items, rand) => items[int(items.length, rand)];
const key = (list) => list.join("|");

// An item as App Lab prints it: words in quotes, numbers bare.
export const item = (w) => (typeof w === "number" ? String(w) : `"${w}"`);
export const show = (list) => `[${list.map(item).join(", ")}]`;

export function shuffle(items, rand = Math.random) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = int(i + 1, rand);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// What one command does to a list, or null when App Lab would stop with an error (an index out of range).
// "prepend" and "nothing" are only ever mistakes.
export function run({ type, i, item }, list) {
  const n = list.length;
  if (type === "append") return [...list, item];
  if (type === "prepend") return [item, ...list];
  if (type === "nothing") return [...list];
  if (type === "insert") return i >= 0 && i <= n ? [...list.slice(0, i), item, ...list.slice(i)] : null;
  if (type === "remove") return i >= 0 && i < n ? [...list.slice(0, i), ...list.slice(i + 1)] : null;
  if (type === "set") return i >= 0 && i < n ? list.map((w, j) => (j === i ? item : w)) : null;
  throw new Error(`unknown command ${type}`);
}

const line = ({ type, i, item }) =>
  ({
    append: `appendItem(pets, "${item}");`,
    insert: `insertItem(pets, ${i}, "${item}");`,
    remove: `removeItem(pets, ${i});`,
    set: `pets[${i}] = "${item}";`,
  })[type];

const why = ({ type, i, item }, list) =>
  ({
    append: `appendItem adds "${item}" to the end.`,
    insert: `insertItem(pets, ${i}, "${item}") puts "${item}" at index ${i}; the items after it move one place right.`,
    remove: `removeItem(pets, ${i}) takes out index ${i}, "${list[i]}"; the items after it move one place left.`,
    set: `pets[${i}] = "${item}" replaces index ${i}, "${list[i]}"; nothing moves.`,
  })[type];

// The usual slips: off by one, insert mixed up with replace, the wrong end.
const slips = ({ type, i, item }, list) =>
  ({
    append: [{ type: "prepend", item }, { type: "set", i: list.length - 1, item }, { type: "insert", i: list.length - 1, item }],
    insert: [{ type, i: i + 1, item }, { type, i: i - 1, item }, { type: "set", i, item }, { type: "append", item }],
    remove: [{ type, i: i - 1 }, { type, i: i + 1 }, { type: "nothing" }],
    set: [{ type, i: i - 1, item }, { type, i: i + 1, item }, { type: "insert", i, item }, { type: "insert", i: i + 1, item }],
  })[type];

// One command that works on this list, with a word that isn't in it yet.
function command(list, used, rand) {
  const item = pick(WORDS.filter((w) => !list.includes(w) && !used.includes(w)), rand);
  const types = list.length > 2 ? ["append", "insert", "remove", "set"] : ["append", "insert", "set"];
  const type = pick(types, rand);
  if (type === "append") return { type, item };
  if (type === "insert") return { type, i: int(list.length + 1, rand), item };
  if (type === "remove") return { type, i: int(list.length, rand) };
  return { type, i: int(list.length, rand), item };
}

// A wrong list close to the answer, for when the slips don't give 3: two items swapped, or one word changed.
function nearMiss(answer, rand) {
  const out = [...answer];
  if (out.length > 1 && rand() < 0.5) {
    const i = int(out.length - 1, rand);
    [out[i], out[i + 1]] = [out[i + 1], out[i]];
  } else {
    out[int(out.length, rand)] = pick(WORDS.filter((w) => !out.includes(w)), rand);
  }
  return out;
}

// One question for the lists level: mostly one line, sometimes two.
export function listsQuestion(rand = Math.random) {
  const before = shuffle(WORDS, rand).slice(0, 3 + int(3, rand));
  const first = command(before, [], rand);
  const middle = run(first, before);
  const commands = [first];
  if (rand() < 0.25) commands.push(command(middle, [first.item], rand));
  const answer = commands.length === 1 ? middle : run(commands[1], middle);

  const seen = new Set([key(answer)]);
  const wrong = [];
  const add = (list) => {
    if (list && list.length && !seen.has(key(list))) seen.add(key(list)), wrong.push(list);
  };
  if (commands.length === 1) {
    for (const slip of slips(first, before)) add(run(slip, before));
  } else {
    const second = commands[1];
    for (const slip of slips(second, middle)) add(run(slip, middle));
    for (const slip of slips(first, before)) {
      const after = run(slip, before);
      add(after && run(second, after));
    }
  }
  const choices3 = shuffle(wrong, rand).slice(0, 3);
  for (let tries = 0; choices3.length < 3 && tries < 50; tries++) {
    const miss = nearMiss(answer, rand);
    if (!seen.has(key(miss))) seen.add(key(miss)), choices3.push(miss);
  }

  const choices = shuffle([answer, ...choices3], rand);
  const steps = commands.map((c, n) => why(c, n === 0 ? before : middle));
  return {
    code: [`var pets = ${show(before)};`, ...commands.map(line)].join("\n"),
    name: "pets",
    before,
    answer,
    choices,
    correct: choices.indexOf(answer),
    why: steps.join(" Then "),
  };
}

// The loops level: a for loop builds a list. Its start, condition and update are what the lesson changes.
// Runs the loop; null when it would run 12 times or more, or never (a question needs 2 to 7 items).
export function runLoop({ init, step, up, op, bound }) {
  const out = [];
  const keepGoing = (i) => ({ "<": i < bound, "<=": i <= bound, ">": i > bound, ">=": i >= bound })[op];
  for (let i = init; keepGoing(i); i += up ? step : -step) {
    out.push(i);
    if (out.length > 7) return null;
  }
  return out.length >= 2 ? out : null;
}

const update = ({ up, step }) => (step === 1 ? (up ? "i++" : "i--") : `i ${up ? "+=" : "-="} ${step}`);
const loopCode = (spec) => `var nums = [];\nfor (var i = ${spec.init}; i ${spec.op} ${spec.bound}; ${update(spec)}) {\n  appendItem(nums, i);\n}`;

// The usual slips: < for <=, the start or the update off by one, and the loop's other end.
const loopSlips = (spec) => [
  { ...spec, op: { "<": "<=", "<=": "<", ">": ">=", ">=": ">" }[spec.op] },
  { ...spec, init: spec.init + 1 },
  { ...spec, init: spec.init - 1 },
  { ...spec, step: spec.step + 1 },
  { ...spec, step: spec.step - 1 },
  { ...spec, bound: spec.bound + 1 },
];

export function loopsQuestion(rand = Math.random) {
  const up = rand() < 0.7;
  const step = pick([1, 1, 2, 3], rand);
  const count = 2 + int(4, rand); // the loop's rounds before the condition could first fail
  const edge = int(4, rand); // where it starts (up) or stops (down)
  const spec = up
    ? { init: edge, step, up, op: pick(["<", "<="], rand), bound: edge + step * count }
    : { init: edge + step * count, step, up, op: pick([">", ">="], rand), bound: edge };
  const answer = runLoop(spec);
  if (!answer) return loopsQuestion(rand);

  const seen = new Set([key(answer)]);
  const wrong = [];
  for (const slip of loopSlips(spec)) {
    const list = slip.step < 1 ? null : runLoop(slip);
    if (list && !seen.has(key(list))) seen.add(key(list)), wrong.push(list);
  }
  const choices3 = shuffle(wrong, rand).slice(0, 3);
  for (let tries = 0; choices3.length < 3 && tries < 50; tries++) {
    const miss = [...answer];
    miss[int(miss.length, rand)] += pick([-1, 1], rand);
    if (!seen.has(key(miss))) seen.add(key(miss)), choices3.push(miss);
  }

  const choices = shuffle([answer, ...choices3], rand);
  const stop = answer[answer.length - 1] + (spec.up ? spec.step : -spec.step);
  return {
    code: loopCode(spec),
    name: "nums",
    prompt: "What is nums when the loop ends?",
    before: answer, // nothing to mark: a loop builds the whole list
    answer,
    choices,
    correct: choices.indexOf(answer),
    why: `i starts at ${spec.init} and ${update(spec)} runs after every round. The loop repeats while i ${spec.op} ${spec.bound}, so nums gets ${answer.join(", ")}. Then i is ${stop}, ${stop} ${spec.op} ${spec.bound} is false, and the loop stops.`,
  };
}

export const LEVELS = {
  lists: { title: "Lists", question: listsQuestion },
  loops: { title: "Loops", question: loopsQuestion },
};
