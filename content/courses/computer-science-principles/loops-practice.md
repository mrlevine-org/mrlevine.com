---
title: Loops Practice
units: ["Lists, Loops, and Traversals"]
summary: Loops print numbers, fill lists, and update many screen elements, and the iterator variable shows you where a bug hides.
weight: 580
---

{{% param summary %}}

## Today's Objectives
- Debug programs that use loops.
- Use a for-loop to update multiple screen elements at once.
- Write programs that use for loops with the support of sample code.

## Lesson Overview
### While and For
Both print 0 to 99. A for loop packs the start, condition, and update into one line.

```js {linenos=table}
var i = 0;
while (i < 100) {
  console.log(i);
  i++;
}

for (var i = 0; i < 100; i++) {
  console.log(i);
}
```

### Fill a List
`nums` ends as `[0, 2, 4, 6, 8]`:

```js {linenos=table}
var nums = [];
for (var i = 0; i < 5; i++) {
  appendItem(nums, i * 2);
}
```

### Update Many Screen Elements
`"dice" + i` makes each ID, from `"dice0"` to `"dice4"`.

![Five screen elements named dice0 to dice4. A loop with i equal to 0 through 4 sends each round to the next element, using "dice" + i.](/images/loops-dice-pattern.svg)

```js {linenos=table}
for (var i = 0; i < 5; i++) {
  setText("dice" + i, randomNumber(1, 6));
}
```

### Debug a Loop
Watch `i`. If it counts wrong, check the start, condition, or update.

- **Watch panel:** type `i` into the Watch area to see its value each round.
- **Speed slider:** slow the program down.
- **Hover:** hover over a block to read how it works.

## Assignment
{{< path >}}
{{< code-org time="~25 mins" >}}
Levels 1, 2, and 4 are optional.
{{< /code-org >}}
{{< step place="journal" time="~10 mins" title="Debug a Loop" >}}
Pick one bug from today's levels:

1. **Error:** paste a screenshot of the code, and circle the line with the bug.
2. **What:** write what you expected, and what happened.
3. **Fix:** write the corrected line, and why it works.
{{< /step >}}
{{< /path >}}
