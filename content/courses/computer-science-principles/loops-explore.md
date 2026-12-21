---
title: Loops Explore
units: ["Lists, Loops, and Traversals"]
summary: A loop repeats code until its condition turns false, and you can trace it round by round.
weight: 560
---

{{% param summary %}}

## Today's Objectives
- Identify the exit point of a loop.
- Trace a simple program with a loop.
- Use appropriate vocabulary to describe loops.

## Lesson Overview
### Why use a loop?
A robot sits on a game board. To move it 4 squares, you could write `moveForward();` 4 times. Guess: what goes wrong if the robot needs to move 100 squares?

{{< collapse summary="Click here to reveal the answer." >}}

You'd have to type 100 lines, and one typo could break the program. A loop repeats code for you, so 4 squares or 100 squares is the same short program.

{{</ collapse >}}

{{% define "Iteration" %}}

### How does a while loop work?
A while loop runs its code over and over, as long as its condition is true. This loop moves the robot 4 squares:

```js {linenos=table}
var steps = 0;
while (steps < 4) {
  moveForward();
  steps++;
}
```

![A flowchart. Start with steps = 0. Check steps < 4. If true, run moveForward() and steps++, then go back to the check. If false, exit the loop.](/images/while-loop-flow.svg)

- **Start:** `var steps = 0;` sets the counter before the loop.
- **Condition:** `steps < 4` is checked before every round. The loop's exit point is the moment it turns false.
- **Update:** `steps++` adds 1 to `steps` each round. Without it, the condition never changes.

Trace the loop with a table. Each row is one round:

| Round | `steps` when checked | `steps < 4`? | What runs                          |
|------:|---------------------:|--------------|------------------------------------|
| 1     | 0                    | true         | `moveForward()`, then `steps` is 1 |
| 2     | 1                    | true         | `moveForward()`, then `steps` is 2 |
| 3     | 2                    | true         | `moveForward()`, then `steps` is 3 |
| 4     | 3                    | true         | `moveForward()`, then `steps` is 4 |
| 5     | 4                    | false        | Nothing. The loop exits.           |

Guess each answer, 1 point each:

1. How many times does the robot move forward?
2. What is `steps` when the loop ends?
3. What happens if you delete line 4, `steps++;`?

{{< collapse summary="Click here to reveal the answers." >}}

1. 4 times. Rounds 1 to 4 run the body, and round 5 only checks the condition.
2. `4`. The condition `4 < 4` is false, so the loop exits.
3. The robot never stops. `steps` stays `0`, so `steps < 4` is always true.

{{</ collapse >}}

{{% define "Infinite Loop" %}}

### What is a for loop?
A for loop is a shortcut for a while loop. It puts the start, condition, and update in one line. This loop does the same thing as the while loop above:

```js {linenos=table}
for (var i = 0; i < 4; i++) {
  moveForward();
}
```

You also get a new command, `turnRight()`, which turns the robot 90 degrees to the right.

Guess: in this loop, where does the robot end up if it starts facing right?

```js {linenos=table}
for (var i = 0; i < 2; i++) {
  moveForward();
  turnRight();
}
```

{{< collapse summary="Click here to reveal the answer." >}}

It moves forward 1 square and turns to face down. Then it moves forward 1 more and turns to face left. It ends 1 square right and 1 square down from the start, facing left.

Got it? You're ready to build your own.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< step place="game" time="~2 mins" >}}
{{< game "list-tracer" "lists" >}}
{{< /step >}}
{{< step place="journal" time="~3 mins" title="Define 2 terms" >}}
{{< terms "Iteration" "Infinite Loop" >}}
{{< /step >}}
{{< step place="journal" time="~15 mins" title="Program a Robot Board" >}}
Design a robot board, then trace a loop that crosses it:

1. **Draw:** sketch a 5×5 grid. Mark a start square, an end square, and 3 barriers.
2. **Code:** write a program with a loop and `moveForward()` and `turnRight()` to reach the end square, going around your barriers. Use a while loop or a for loop. Add a trace table showing `i` or `steps` in each round.
3. **Trade:** swap boards and code with a partner, and predict where their robot ends. Check each other's answers.

    _Hack it: delete the update line (`i++` or `steps++`) from your loop. Write one sentence on what the robot does now._
{{< /step >}}
{{< step place="code" time="~20 mins" title="Complete today's Code.org lesson" />}}
{{< /path >}}
