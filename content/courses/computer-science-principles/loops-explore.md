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
{{% define "Iteration" %}}

### While Loop
Runs its code over and over while its condition is true. This one moves a robot 4 squares:

```js {linenos=table}
var steps = 0;
while (steps < 4) {
  moveForward();
  steps++;
}
```

![A flowchart. Start with steps = 0. Check steps < 4. If true, run moveForward() and steps++, then go back to the check. If false, exit the loop.](/images/while-loop-flow.svg)

### Trace Table
One row per round. The loop's exit point is when its condition turns false.

| Round | `steps` | `steps < 4` | What runs        |
|------:|--------:|-------------|------------------|
| 1     | 0       | true        | `moveForward();` |
| 2     | 1       | true        | `moveForward();` |
| 3     | 2       | true        | `moveForward();` |
| 4     | 3       | true        | `moveForward();` |
| 5     | 4       | false       | The loop exits.  |

{{% define "Infinite Loop" %}}

Without `steps++;`, `steps` stays 0 and the robot never stops.

### For Loop
Puts the start, condition, and update in one line. This does the same thing as the while loop:

```js {linenos=table}
for (var i = 0; i < 4; i++) {
  moveForward();
}
```

## Assignment
{{< path >}}
{{< game "list-tracer" "lists" >}}
{{< terms "Iteration" "Infinite Loop" />}}
{{< step place="journal" time="~25 mins" title="Trace a Robot Board" >}}
Use `moveForward()`, `turnLeft()`, and `turnRight()`. Each turn is 90 degrees.

1. **Draw:** sketch a 5×5 board with a start square, the way the robot faces, and 3 barriers.
2. **Code:** write a for loop that moves the robot around your barriers. Mark where it ends.
3. **Trace:** swap boards with a partner, but hide where yours ends. Make a trace table for their loop, and mark where their robot ends. Check each other's answers.
{{< /step >}}
{{< code-org time="~10 mins" />}}
{{< /path >}}
