---
title: Traversals Investigate
units: ["Lists, Loops, and Traversals"]
summary: Most traversals follow a pattern, like adding a total, finding the smallest, counting, or filtering.
weight: 610
---

{{% param summary %}}

## Today's Objectives
- Explain the purpose of programming patterns with traversals both in terms of how they work and what they accomplish.
- Identify common programming patterns using traversals.
- Modify apps that make use of common programming patterns with traversals to adjust their functionality.

## Lesson Overview
### What could a loop tell a runner?
Guess: a running app has your last 20 mile times. What could it tell you by visiting them one at a time?

{{< collapse summary="Click here to reveal the answer." >}}

Your average time, your slowest mile, your fastest mile, or how many miles beat a goal. Each one is a `for` loop that visits every item in the list. That's a traversal.

{{</ collapse >}}

### Which patterns do traversals follow?
All of these start with the same list:

```js {linenos=table}
var times = [9, 7, 10, 8];
```

**Total:** keep a running sum. Divide it by `times.length` to get the average.

```js {linenos=table}
var total = 0;
for (var i = 0; i < times.length; i++) {
  total = total + times[i];
}
```

**Find:** keep the best one seen so far. This finds the fastest mile.

```js {linenos=table}
var fastest = times[0];
for (var i = 0; i < times.length; i++) {
  if (times[i] < fastest) {
    fastest = times[i];
  }
}
```

**Count:** add 1 each time an item passes the test.

```js {linenos=table}
var count = 0;
for (var i = 0; i < times.length; i++) {
  if (times[i] < 9) {
    count++;
  }
}
```

Guess each answer, 1 point each:

1. What is `total` when its loop ends?
2. What is `fastest`?
3. What is `count`?

{{< collapse summary="Click here to reveal the answers." >}}

1. `34`, because 9 + 7 + 10 + 8 is 34.
2. `7`.
3. `2`. Only 7 and 8 are less than 9.

{{</ collapse >}}

### How do you filter a list?
A filter builds a new list with only the items that pass the test. The old list stays the same.

![The list times holds 9, 7, 10, and 8. A filter keeps the times under 9, so the new list quick holds 7 and 8.](/images/traversal-filter.svg)

```js {linenos=table}
var quick = [];
for (var i = 0; i < times.length; i++) {
  if (times[i] < 9) {
    appendItem(quick, times[i]);
  }
}
```

**Matching indexes:** an app about dogs can keep names in one list and heights in another. The dog at index 2 is `names[2]`, and its height is `heights[2]`. So you can test a height, then keep the name:

```js {linenos=table}
var names = ["Bo", "Pip", "Max"];
var heights = [24, 9, 30];
var small = [];
for (var i = 0; i < heights.length; i++) {
  if (heights[i] < 12) {
    appendItem(small, names[i]);
  }
}
```

Guess: what is in `small` when the loop ends? 1 point.

{{< collapse summary="Click here to reveal the answer." >}}

`["Pip"]`. Only the height at index 1 is under 12, so the loop keeps `names[1]`.

{{</ collapse >}}

### How do you get through today's levels?
You'll investigate a mile tracker and a random dog picker, then look at the traversal patterns. Run each app and guess how it works before you read its code.

## Assignment
{{< path >}}
{{< step place="journal" time="~15 mins" title="Design Your Own Filter" >}}
Invent an app that filters, like the dog picker:

1. **Draw:** pick a topic, like songs, shoes, or pets. Draw 2 lists of 6 items with matching indexes, like names and prices.
2. **Filter:** write a rule, like price under 50. Traverse your lists by hand and draw the new filtered list.
3. **Code:** write the `for` loop and the `if` that do it.

    _Hack it: swap rules with a partner. Which of your items make it through theirs?_
{{< /step >}}
{{< code-org time="~30 mins" />}}
{{< /path >}}
