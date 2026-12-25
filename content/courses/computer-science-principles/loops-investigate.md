---
title: Loops Investigate
units: ["Lists, Loops, and Traversals"]
summary: Read a for loop, and change how many times it runs.
weight: 570
standards: [AAP-3.F.1, AAP-3.F.2, AAP-3.F.3, AAP-3.F.4, AAP-3.F.5, AAP-3.F.6, AAP-3.F.7, AAP-3.F.8, 3A-AP-15, 3A-DA-12, 3B-AP-23]
---

## Goal
{{< goal >}}

## Lesson
### How many times does this loop run?
```js {linenos=table}
for (var i = 0; i < 5; i++) {
  console.log(i);
}
```

{{< collapse >}}

It runs 5 times, with `i` equal to 0, 1, 2, 3, then 4. Each part of the loop has its own job:

![The line for (var i = 0; i < 5; i++) split into 3 parts. The start, var i = 0, runs once. The condition, i < 5, is checked every round. The update, i++, runs after every round.](/images/for-loop-parts.svg)

{{</ collapse >}}

### How do I make a loop run more times?
{{< collapse >}}

Change its condition:

- **`i < 8`** runs 8 times, from 0 to 7.
- **`i <= 8`** runs 9 times, because it counts 8 too.

{{</ collapse >}}

### How can one loop change 5 things on the screen?
```js {linenos=table}
for (var i = 0; i < 5; i++) {
  setText("text" + i, "Hello!");
}
```

{{< collapse >}}

Each round, `"text" + i` makes the next ID: `"text0"`, `"text1"`, up to `"text4"`.

{{</ collapse >}}

### What is this loop pretending to do?
```js {linenos=table}
var heads = 0;
for (var i = 0; i < 10000; i++) {
  if (randomNumber(0, 1) == 0) {
    heads++;
  }
}
```

{{< collapse >}}

It flips a coin 10,000 times and counts the heads, so `heads` ends up close to 5,000. That's a **simulation**: a simplified model of the real world. It's cheaper, safer, and faster than the real thing.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< step place="journal" time="~10 mins" title="Trace a Changed Condition" >}}
Use the loop above that sets 5 text boxes, `"text0"` to `"text4"`:

1. **Trace:** change its condition to `i < 4`, then `i < 3`, then `i <= 4`. For each one, list every value of `i` and the text boxes that change.
2. **Check:** try all 3 conditions in the Font Tester App, Level 3 on Code.org. Fix any you missed.
{{< /step >}}
{{< code-org time="~20 mins" />}}
{{< game "list-tracer" "loops" >}}
{{< /path >}}
