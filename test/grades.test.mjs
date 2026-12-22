import assert from "node:assert/strict";
import { test } from "node:test";
import { add, level, listTracer, nextWord } from "../static/games/grades.js";

// classroom ADR 0011.
test("a play's grade", () => {
  assert.deepEqual(listTracer(7, 9, true), { grade: 70, good: true });
  assert.deepEqual(listTracer(12, 14, true), { grade: 100, good: true });
  assert.deepEqual(listTracer(15, 60, true), { grade: 25, good: false }, "random tapping");
  assert.deepEqual(listTracer(1, 1, false), { grade: 10, good: false }, "ended early");
  assert.deepEqual(nextWord(600, 5, true), { grade: 100, good: true });
  assert.deepEqual(nextWord(425, 3, true), { grade: 71, good: false }, "under half favorites");
  assert.deepEqual(nextWord(400, 4, false), { grade: 67, good: false }, "ended early");
});

test("a level's grade is its best play, plus 10 for each other good play, as classroom's tests have it", () => {
  let kept = null;
  const after = (grade, good) => {
    const { top, extra, grade: all } = level((kept = add(kept, { grade, good })));
    return [top, extra, all];
  };
  assert.deepEqual(after(70, true), [70, 0, 70]);
  assert.deepEqual(after(65, true), [70, 1, 80]);
  assert.deepEqual(after(40, false), [70, 1, 80]);
  assert.deepEqual(after(75, false), [75, 2, 95]);
  assert.deepEqual(after(75, true), [75, 2, 95]);
  assert.deepEqual(after(90, true), [90, 3, 100]);
});
