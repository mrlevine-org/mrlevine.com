// List Tracer's questions are right, and guessing can't tell the answer apart (classroom ADR 0006, #834).
import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS, run, show } from "../static/games/list-tracer/questions.js";

// A seeded random, so a failure can be replayed.
const seeded = (seed) => () => ((seed = (seed * 1664525 + 1013904223) % 2 ** 32) / 2 ** 32);

// Runs the question's code the way App Lab would, with its two list commands.
const trace = (code) => {
  const appendItem = (l, x) => l.push(x);
  const insertItem = (l, i, x) => {
    if (i < 0 || i > l.length) throw new Error(`insertItem index ${i}`);
    l.splice(i, 0, x);
  };
  const removeItem = (l, i) => {
    if (i < 0 || i >= l.length) throw new Error(`removeItem index ${i}`);
    l.splice(i, 1);
  };
  return new Function("appendItem", "insertItem", "removeItem", `${code}\nreturn typeof picked !== "undefined" ? picked : typeof pets !== "undefined" ? pets : nums;`)(appendItem, insertItem, removeItem);
};

for (const level of ["lists", "loops", "traversals"]) test(`every ${level} question's marked answer is what its code does, among 4 different lists`, () => {
  const rand = seeded(42);
  let twoLines = 0;
  for (let n = 0; n < 2000; n++) {
    const q = LEVELS[level].question(rand);
    assert.deepEqual(q.choices[q.correct], trace(q.code), q.code);
    assert.equal(q.choices.length, 4, q.code);
    assert.equal(new Set(q.choices.map(show)).size, 4, `${q.code}: 4 different lists`);
    assert.ok(q.why.length > 10, q.code);
    if (q.code.split("\n").length === 3) twoLines++;
  }
  if (level === "lists") assert.ok(twoLines > 300, `some questions have two lines (${twoLines})`);
});

for (const level of ["lists", "loops", "traversals"]) test(`the ${level} answer lands on each of the 4 places about as often`, () => {
  const rand = seeded(7);
  const places = [0, 0, 0, 0];
  for (let n = 0; n < 4000; n++) places[LEVELS[level].question(rand).correct]++;
  for (const count of places) assert.ok(count > 850 && count < 1150, places.join(", "));
});

test("the loops level uses the slips the lesson teaches: < for <=, a start off by one", () => {
  const rand = seeded(3);
  let edge = 0;
  for (let n = 0; n < 500; n++) {
    const q = LEVELS.loops.question(rand);
    if (/<=|>=/.test(q.code)) edge++;
    assert.match(q.code, /^var nums = \[\];\nfor \(var i = \d+; i (<|<=|>|>=) \d+; i(\+\+|--| [+-]= \d)\) \{\n {2}appendItem\(nums, i\);\n\}$/);
    assert.ok(q.answer.length >= 2 && q.answer.length <= 7, q.code);
    assert.ok(q.choices.every((c) => c.length >= 2 && c.length <= 8 && c.every(Number.isInteger)), q.code);
  }
  assert.ok(edge > 150 && edge < 350, `about half the loops include their last value (${edge})`);
});

test("an index App Lab wouldn't take is never a choice", () => {
  assert.equal(run({ type: "insert", i: -1, item: "x" }, ["a"]), null);
  assert.equal(run({ type: "remove", i: 1 }, ["a"]), null);
  assert.equal(run({ type: "set", i: 1, item: "x" }, ["a"]), null);
  assert.deepEqual(run({ type: "insert", i: 1, item: "x" }, ["a"]), ["a", "x"]);
});

test("the traversals level both changes a list and picks from it, sometimes skipping an end", () => {
  const rand = seeded(11);
  let filters = 0;
  let skips = 0;
  for (let n = 0; n < 500; n++) {
    const q = LEVELS.traversals.question(rand);
    if (q.name === "picked") {
      filters++;
      const nums = JSON.parse(q.code.match(/var nums = (.*);/)[1]);
      assert.ok(q.choices.every((c) => c.every((v) => nums.includes(v))), `${q.code}: picks come from nums`);
    }
    if (/var i = 1;|length - 1/.test(q.code)) skips++;
  }
  assert.ok(filters > 150 && filters < 350, `about half pick items out (${filters})`);
  assert.ok(skips > 80 && skips < 260, `some skip an end (${skips})`);
});
