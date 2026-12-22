---
title: Traversals Practice
units: ["Lists, Loops, and Traversals"]
summary: One loop can traverse two lists at once, and most traversal bugs hide at the first or last index.
weight: 620
---

{{% param summary %}}

## Today's Objectives
- Debug programs that use list traversals.
- Write programs that use list traversals, including the filter and reduce patterns, with the support of sample code.

## Lesson Overview
### Reduce and Filter
- **Reduce:** turn a list into one value. Total, find, and count all do this.
- **Filter:** build a new list of only the items that pass a test.

### Traverse Two Lists
When two lists line up, the same `i` works for both. This prints `Miami: 81`, then `Tampa: 78`, then `Ocala: 74`.

```js {linenos=table}
var cities = ["Miami", "Tampa", "Ocala"];
var temps = [81, 78, 74];
for (var i = 0; i < cities.length; i++) {
  console.log(cities[i] + ": " + temps[i]);
}
```

### Debug a Traversal
Check the first and last index.

![The list temps holds 81, 78, and 74 at indexes 0 to 2. Starting at i = 1 skips 81. With i <= temps.length, the loop goes on to index 3, which is undefined.](/images/traversal-bugs.svg)

- **First item missing:** the start should be `i = 0`.
- **`undefined` or `NaN` at the end:** the condition should be `<`, not `<=`.
- **Wrong data:** open the Data tab to see what's in the table, and use `console.log` to see what's in your list.

### On the AP Exam
`FOR EACH` traverses a list with no index. This displays every item in `temps`:

```text
FOR EACH temp IN temps
{
  DISPLAY(temp)
}
```

## Assignment
{{< path >}}
{{< code-org time="~25 mins" >}}
Levels 1, 2, and 4 are optional. In Level 7, choose the app you want to finish: average grades, air quality, or gas prices.
{{< /code-org >}}
{{< step place="code journal" time="~10 mins" title="Break a Traversal, Then Fix It" >}}
Pick any traversal that works from today's levels:

1. **Break:** change its start or its condition, but don't run it yet.
2. **Guess:** draw or write what you think will happen.
3. **Check:** run it, and paste a screenshot of what happened. In 1–2 sentences, explain why.
4. **Fix:** change it back, and run it again to make sure it works.
{{< /step >}}
{{< /path >}}
