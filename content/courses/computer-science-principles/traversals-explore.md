---
title: Traversals Explore
units: ["Lists, Loops, and Traversals"]
summary: A for loop can visit every element of a list one at a time, and that is called a traversal.
weight: 600
---

{{% param summary %}}

## Today's Objectives
- Trace simple programs with loop traversals.
- Understand how to use a loop to traverse a list.
- Use appropriate vocabulary to describe traversals.

## Lesson Overview
{{% define "Traversal" %}}

### Traverse a List
This loop visits every item in `temps`:

```js {linenos=table}
var temps = [77, 85, 89, 65];
for (var i = 0; i < temps.length; i++) {
  var element = temps[i];
}
```

![The list temps holds 77, 85, 89, and 65 at indexes 0 to 3. In round 2, i is 1 and the variable element holds 85.](/images/traversal-temps.svg)

- **Start:** `i = 0`, the first index.
- **Condition:** `i < temps.length` stops after the last index, 3.
- **Element:** holds `temps[i]`, a new value every round.

On the AP exam, list indexes start at 1, not 0.

### Find the Smallest
An `if` inside the loop keeps the smallest so far. `min` ends as `65`.

```js {linenos=table}
var min = temps[0];
for (var i = 0; i < temps.length; i++) {
  if (temps[i] < min) {
    min = temps[i];
  }
}
```

## Assignment
{{< path >}}
{{< terms "Traversal" />}}
{{< step place="journal" time="~30 mins" title="Be the Traversal Machine" >}}
Act like a computer and traverse a list with a partner:

1. **Hide:** write a list of 8 numbers where your partner can't see it, with each index under its box.
2. **Trace:** your partner finds the largest number by asking for one index at a time. They make a table of `i`, `element`, and `max` for each round.
3. **Check:** compare their last `max` to your list, then switch.
{{< /step >}}
{{< code-org time="~5 mins" />}}
{{< /path >}}
