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
### When do you need a loop?
You want the average time it takes to walk from one end of school to the other. You'll walk it 20 times. Guess: where would a loop show up in your algorithm?

{{< collapse summary="Click here to reveal the answer." >}}

The walk repeats, so everything you do on each trip goes inside the loop:

- Repeat 20 times: start the timer, walk to the end, stop the timer, and record the time.
- After the loop: add up all 20 times, then divide by 20.

{{</ collapse >}}

### What are the parts of a for loop?
![The line for (var i = 0; i < 5; i++) split into 3 parts. The start, var i = 0, runs once. The condition, i < 5, is checked every round. The update, i++, runs after every round.](/images/for-loop-parts.svg)

- **Start:** creates the counter `i`. It runs once, before round 1.
- **Condition:** a Boolean expression checked before every round. When it's false, the loop exits.
- **Update:** `i++` adds 1 to `i` after every round.

This loop runs 5 times, with `i` equal to 0, 1, 2, 3, then 4.

### How does a loop run a simulation?
A simulation is a simplified model of the real world. It's cheaper, safer, and faster than the real thing, like a flight simulator or a city-building game. A computer can flip a coin 10,000 times in a blink:

```js {linenos=table}
var heads = 0;
for (var i = 0; i < 10000; i++) {
  if (randomNumber(0, 1) == 0) {
    heads++;
  }
}
console.log(heads);
```

Guess each answer, 1 point each:

1. Which line decides how many times the coin is flipped?
2. What does `heads++` do?
3. Why is the loop better than writing 10,000 flips yourself?

{{< collapse summary="Click here to reveal the answers." >}}

1. Line 2. The condition `i < 10000` keeps the loop going for 10,000 rounds.
2. It adds 1 to `heads`, so `heads` counts the flips that came up heads.
3. The loop repeats the same few lines, so the program stays short and the computer does the repeating.

{{</ collapse >}}

### How does a loop change screen elements?
An app has 5 text boxes with IDs `"text0"`, `"text1"`, `"text2"`, `"text3"`, and `"text4"`. This loop updates them all:

```js {linenos=table}
for (var i = 0; i < 5; i++) {
  setText("text" + i, "Hello!");
}
```

Each round, `"text" + i` joins the word and the counter into the next ID: `"text0"`, then `"text1"`, and so on. Guess: if you change `i < 5` to each of these, which text boxes change? 1 point each.

1. `i < 4`
2. `i < 3`
3. `i <= 4`

{{< collapse summary="Click here to reveal the answers." >}}

1. `"text0"` to `"text3"`. The loop runs 4 times.
2. `"text0"` to `"text2"`. The loop runs 3 times.
3. All 5 boxes. `i <= 4` is true for 0, 1, 2, 3, and 4, so it runs 5 times.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< game "list-tracer" "loops" >}}
{{< step place="journal" time="~15 mins" title="Predict Your Loop" >}}
Predict how a for loop changes screen elements, then design your own:

1. **Draw:** sketch 5 text boxes in a row, labeled `"text0"` to `"text4"`. Write the loop above from the lesson.
2. **Predict:** draw the row 3 more times, one for each condition: `i < 4`, `i < 3`, and `i <= 4`. Shade the boxes that change in each.
3. **Design:** sketch an app feature of your own that uses a loop to update many screen elements, like a scoreboard or a row of lights. Write its element IDs and its for loop.

    _Hack it: circle the condition in your loop. What would happen if you changed it to `i < 6`?_
{{< /step >}}
{{< code-org />}}
{{< /path >}}
