---
title: Loops Investigate
units: ["Lists, Loops, and Traversals"]
summary: A for loop has a start, a condition, and an update, and changing its condition changes how many times it runs.
weight: 570
---

{{% param summary %}}

## Today's Objectives
- Read programs that use for loops.
- Understand the parts of a for loop.
- Update the Boolean expression in a for loop to change how many times the loop runs.

## Lesson Overview
### Parts of a For Loop
![The line for (var i = 0; i < 5; i++) split into 3 parts. The start, var i = 0, runs once. The condition, i < 5, is checked every round. The update, i++, runs after every round.](/images/for-loop-parts.svg)

This loop runs 5 times, with `i` equal to 0, 1, 2, 3, then 4.

### Run a Simulation
A simulation is a simplified model of the real world. It's cheaper, safer, and faster than the real thing, like flipping a coin 10,000 times:

```js {linenos=table}
var heads = 0;
for (var i = 0; i < 10000; i++) {
  if (randomNumber(0, 1) == 0) {
    heads++;
  }
}
```

### Update Many Screen Elements
Each round, `"text" + i` makes the next ID: `"text0"`, `"text1"`, up to `"text4"`.

```js {linenos=table}
for (var i = 0; i < 5; i++) {
  setText("text" + i, "Hello!");
}
```

## Assignment
{{< path >}}
{{< game "list-tracer" "loops" >}}
{{< step place="journal" time="~10 mins" title="Trace a Changed Condition" >}}
Use the loop above that sets 5 text boxes, `"text0"` to `"text4"`:

1. **Trace:** change its condition to `i < 4`, then `i < 3`, then `i <= 4`. For each one, list every value of `i`.
2. **Draw:** sketch the 5 text boxes for each condition, and shade the ones that change.
3. **Check:** try all 3 conditions in the Font Tester App, Level 3 on Code.org. Fix any you missed.
{{< /step >}}
{{< code-org time="~30 mins" />}}
{{< /path >}}
