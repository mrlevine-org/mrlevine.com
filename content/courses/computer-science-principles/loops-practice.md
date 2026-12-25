---
title: Loops Practice
units: ["Lists, Loops, and Traversals"]
summary: Write and debug for loops that update many things at once.
weight: 580
standards: [AAP-2.K.2, AAP-2.K.3, AAP-2.K.4, AAP-2.K.5, AAP-2.L.1, AAP-2.L.2, AAP-2.L.5, CRD-2.I.3, CRD-2.I.4, 3A-AP-15, 3A-DA-12]
---

## Goal
{{< goal >}}

## Lesson
### What list does this loop build?
```js {linenos=table}
var nums = [];
for (var i = 0; i < 5; i++) {
  appendItem(nums, i * 2);
}
```

{{< collapse >}}

It builds `[0, 2, 4, 6, 8]`. Each round adds one item, `i * 2`, to the end of the list.

{{</ collapse >}}

### How can one loop roll 5 dice?
```js {linenos=table}
for (var i = 0; i < 5; i++) {
  setText("dice" + i, randomNumber(1, 6));
}
```

{{< collapse >}}

Each round, `"dice" + i` makes the next ID, from `"dice0"` to `"dice4"`:

![Five screen elements named dice0 to dice4. A loop with i equal to 0 through 4 sends each round to the next element, using "dice" + i.](/images/loops-dice-pattern.svg)

{{</ collapse >}}

### How do I find the bug in my loop?
{{< collapse >}}

Watch `i`. If it counts wrong, check the start, the condition, or the update.

- **Watch panel:** type `i` into the Watch area to see its value each round.
- **Speed slider:** slow the program down.
- **Hover:** hover over a block to read how it works.

{{</ collapse >}}

### How far does each AP exam loop move the robot?
```text
REPEAT 4 TIMES
{
  MOVE_FORWARD()
}

steps ← 0
REPEAT UNTIL(steps = 4)
{
  MOVE_FORWARD()
  steps ← steps + 1
}
```

{{< collapse >}}

Both move it 4 squares.

- **`REPEAT 4 TIMES`** counts for you, so there's no `i`.
- **`REPEAT UNTIL`** is the opposite of a while loop: it stops when its condition turns **true**. If the condition is true from the start, the loop never runs.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< code-org time="~25 mins" >}}
Levels 1, 2, and 4 are optional.
{{< /code-org >}}
{{< step place="journal" time="~10 mins" title="Debug a Loop" >}}
Pick one bug from today's levels:

1. **Error:** paste a screenshot of the code, and circle the line with the bug.
2. **What:** write what you expected, and what happened.
3. **Fix:** write the corrected line, and why it works.
{{< /step >}}
{{< /path >}}
