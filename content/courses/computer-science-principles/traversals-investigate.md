---
title: Traversals Investigate
units: ["Lists, Loops, and Traversals"]
summary: Identify, explain, and change common traversal patterns.
weight: 610
standards: [AAP-3.F.1, AAP-3.F.2, AAP-3.F.3, AAP-3.F.4, AAP-3.F.5, AAP-3.F.6, AAP-3.F.7, 3A-AP-14, 3B-AP-10, 3B-AP-23]
---

## Goal
{{< goal >}}

## Lesson
### What does `total` end as?
```js {linenos=table}
var times = [9, 7, 10, 8];
var total = 0;
for (var i = 0; i < times.length; i++) {
  total = total + times[i];
}
```

{{< collapse >}}

It ends as 34. This pattern is a **total**: add every item to a running sum. For the average, divide by `times.length`.

{{</ collapse >}}

### What does `fastest` end as?
```js {linenos=table}
var times = [9, 7, 10, 8];
var fastest = times[0];
for (var i = 0; i < times.length; i++) {
  if (times[i] < fastest) {
    fastest = times[i];
  }
}
```

{{< collapse >}}

It ends as 7. This pattern is a **find**: keep the best item so far, like the fastest mile.

{{</ collapse >}}

### What does `count` end as?
```js {linenos=table}
var times = [9, 7, 10, 8];
var count = 0;
for (var i = 0; i < times.length; i++) {
  if (times[i] < 9) {
    count++;
  }
}
```

{{< collapse >}}

It ends as 2, for the 7 and the 8. This pattern is a **count**: add 1 each time an item passes the test.

{{</ collapse >}}

### What does `quick` end as?
```js {linenos=table}
var times = [9, 7, 10, 8];
var quick = [];
for (var i = 0; i < times.length; i++) {
  if (times[i] < 9) {
    appendItem(quick, times[i]);
  }
}
```

{{< collapse >}}

It ends as `[7, 8]`. This pattern is a **filter**: build a new list of only the items that pass the test.

![The list times holds 9, 7, 10, and 8. A filter keeps the times under 9, so the new list quick holds 7 and 8.](/images/traversal-filter.svg)

{{</ collapse >}}

## Assignment
{{< path >}}
{{< code-org time="~25 mins" />}}
{{< step place="journal" time="~10 mins" title="Explain a Traversal" >}}
Pick one function with a traversal from today's Code.org apps:

1. **Show:** paste a screenshot of the function, and label its pattern.
2. **What:** write one sentence on what the function does.
3. **How:** write 2–3 sentences on how its loop does it. Name the list and the variable that changes.
{{< /step >}}
{{< /path >}}
