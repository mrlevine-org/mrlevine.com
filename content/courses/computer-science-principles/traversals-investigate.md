---
title: Traversals Investigate
units: ["Lists, Loops, and Traversals"]
summary: "Most traversals follow one of four patterns: total, find, count, or filter."
weight: 610
---

{{% param summary %}}

## Today's Objectives
- Explain the purpose of programming patterns with traversals both in terms of how they work and what they accomplish.
- Identify common programming patterns using traversals.
- Modify apps that make use of common programming patterns with traversals to adjust their functionality.

## Lesson Overview
Every example uses this list of mile times:

```js {linenos=table}
var times = [9, 7, 10, 8];
```

### Total
Add every item to a running sum. For the average, divide by `times.length`.

```js {linenos=table}
var total = 0;
for (var i = 0; i < times.length; i++) {
  total = total + times[i];
}
```

### Find
Keep the best item so far, like the fastest mile.

```js {linenos=table}
var fastest = times[0];
for (var i = 0; i < times.length; i++) {
  if (times[i] < fastest) {
    fastest = times[i];
  }
}
```

### Count
Add 1 each time an item passes the test.

```js {linenos=table}
var count = 0;
for (var i = 0; i < times.length; i++) {
  if (times[i] < 9) {
    count++;
  }
}
```

### Filter
Build a new list of only the items that pass the test.

![The list times holds 9, 7, 10, and 8. A filter keeps the times under 9, so the new list quick holds 7 and 8.](/images/traversal-filter.svg)

```js {linenos=table}
var quick = [];
for (var i = 0; i < times.length; i++) {
  if (times[i] < 9) {
    appendItem(quick, times[i]);
  }
}
```

## Assignment
{{< path >}}
{{< code-org time="~30 mins" />}}
{{< step place="journal" time="~15 mins" title="Explain a Traversal" >}}
Pick one function with a traversal from today's Code.org apps:

1. **Show:** paste a screenshot of the function, and label its pattern.
2. **What:** write one sentence on what the function does.
3. **How:** write 2–3 sentences on how its loop does it. Name the list and the variable that changes.
{{< /step >}}
{{< /path >}}
