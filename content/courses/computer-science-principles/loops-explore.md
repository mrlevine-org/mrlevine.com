---
title: Loops Explore
units: ["Lists, Loops, and Traversals"]
summary: Trace a loop, and describe where it exits.
weight: 560
standards: [AAP-2.K.1, AAP-2.K.4, 3A-AP-15]
---

## Goal
{{< goal >}}

## Lesson
### How many squares does this loop move the robot?
```js {linenos=table}
var steps = 0;
while (steps < 4) {
  moveForward();
  steps++;
}
```

{{< collapse >}}

It moves 4 squares. A while loop runs its code over and over while its condition is true. When `steps` reaches 4, `steps < 4` is false, so the loop exits.

{{% define "Iteration" %}}

![A flowchart. Start with steps = 0. Check steps < 4. If true, run moveForward() and steps++, then go back to the check. If false, exit the loop.](/images/while-loop-flow.svg)

{{</ collapse >}}

### How do I find a loop's exit point?
{{< collapse >}}

Make a trace table, with one row per round. The exit point is where the condition turns false.

| Round | `steps` | `steps < 4` | What runs        |
|------:|--------:|-------------|------------------|
| 1     | 0       | true        | `moveForward();` |
| 2     | 1       | true        | `moveForward();` |
| 3     | 2       | true        | `moveForward();` |
| 4     | 3       | true        | `moveForward();` |
| 5     | 4       | false       | The loop exits.  |

{{</ collapse >}}

### Why does this robot never stop?
```js {linenos=table}
var steps = 0;
while (steps < 4) {
  moveForward();
}
```

{{< collapse >}}

Without `steps++;`, `steps` stays 0, so the loop never reaches its exit point.

{{% define "Infinite Loop" %}}

{{</ collapse >}}

### How does a for loop do the same thing in fewer lines?
```js {linenos=table}
for (var i = 0; i < 4; i++) {
  moveForward();
}
```

{{< collapse >}}

It puts all three parts in one line, and this one moves the robot 4 squares too:

- **Start:** `var i = 0`
- **Condition:** `i < 4`
- **Update:** `i++`

{{</ collapse >}}

## Assignment
{{< path >}}
{{< game "list-tracer" "lists" >}}
{{< terms "Iteration" "Infinite Loop" />}}
{{< step place="journal" time="~20 mins" title="Trace a Robot Board" >}}
Use `moveForward()`, `turnLeft()`, and `turnRight()`. Each turn is 90 degrees.

1. **Draw:** sketch a 5×5 board with a start square, the way the robot faces, and 1 barrier.
2. **Code:** write a for loop that moves the robot around your barrier. Mark where it ends.
3. **Trace:** swap boards with a partner, but hide where yours ends. Make a trace table for their loop, and mark where their robot ends. Check each other's answers.
{{< /step >}}
{{< code-org time="~5 mins" />}}
{{< /path >}}
