---
title: Traversals Explore
units: ["Lists, Loops, and Traversals"]
summary: Use a loop to traverse a list, and trace each round.
weight: 600
standards: [AAP-2.O.1, AAP-2.O.2, AAP-2.O.4, DAT-2.D.6, 3A-AP-14, 3B-AP-10]
---

## Goal
{{< goal >}}

## Lesson
### What does `element` hold each round?
```js {linenos=table}
var temps = [77, 85, 89, 65];
for (var i = 0; i < temps.length; i++) {
  var element = temps[i];
}
```

{{< collapse >}}

It holds 77, then 85, then 89, then 65. The loop visits every item, in order.

{{% define "Traversal" %}}

![The list temps holds 77, 85, 89, and 65 at indexes 0 to 3. In round 2, i is 1 and the variable element holds 85.](/images/traversal-temps.svg)

{{</ collapse >}}

### Why does the loop stop before `temps.length`?
{{< collapse >}}

`temps` has 4 items, so its length is 4, but its last index is 3. The loop stops right after index 3.

To visit only part of the list, change the start or the condition. For example, `var i = 1` skips the first item.

{{</ collapse >}}

### What does `min` end as?
```js {linenos=table}
var temps = [77, 85, 89, 65];
var min = temps[0];
for (var i = 0; i < temps.length; i++) {
  if (temps[i] < min) {
    min = temps[i];
  }
}
```

{{< collapse >}}

It ends as 65, the smallest item. `min` starts as the first item, and the `if` replaces it each time the loop finds a smaller one.

{{</ collapse >}}

### What's different about lists on the AP exam?
{{< collapse >}}

Indexes start at 1, not 0. So the last index is the same as the length.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< terms "Traversal" />}}
{{< step place="journal" time="~25 mins" title="Be the Traversal Machine" >}}
Act like a computer and traverse a list with a partner:

1. **Hide:** write a list of 8 numbers where your partner can't see it, with each index under its box.
2. **Trace:** your partner finds the largest number by asking for one index at a time. They make a table of `i`, `element`, and `max` for each round.
3. **Check:** compare their last `max` to your list.
{{< /step >}}
{{< code-org time="~5 mins" />}}
{{< /path >}}
