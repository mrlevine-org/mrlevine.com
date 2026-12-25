---
title: Traversals Practice
units: ["Lists, Loops, and Traversals"]
summary: Debug and write programs that traverse lists.
weight: 620
standards: [AAP-2.O.3, 3A-AP-14, 3B-AP-10]
---

## Goal
{{< goal >}}

## Lesson
### How do I know which pattern to use?
{{< collapse >}}

Ask what you want at the end:

- **One value:** reduce the list. Total, find, and count all do this.
- **A shorter list:** filter it, to keep only the items that pass a test.

{{</ collapse >}}

### What happens when one loop traverses two lists?
```js {linenos=table}
var cities = ["Miami", "Tampa", "Ocala"];
var temps = [81, 78, 74];
for (var i = 0; i < cities.length; i++) {
  console.log(cities[i] + ": " + temps[i]);
}
```

{{< collapse >}}

It prints `Miami: 81`, then `Tampa: 78`, then `Ocala: 74`. The lists line up, so the same `i` works for both. It's handy in real apps, but it isn't on the AP exam.

{{</ collapse >}}

### Why is my traversal skipping an item or showing `undefined`?
{{< collapse >}}

Check the first and last index.

![The list temps holds 81, 78, and 74 at indexes 0 to 2. Starting at i = 1 skips 81. With i <= temps.length, the loop goes on to index 3, which is undefined.](/images/traversal-bugs.svg)

- **First item missing:** the start should be `i = 0`.
- **`undefined` or `NaN` at the end:** the condition should be `<`, not `<=`.
- **Wrong data:** open the Data tab to see what's in the table, and use `console.log` to see what's in your list.

{{</ collapse >}}

### What does a traversal look like on the AP exam?
{{< collapse >}}

`FOR EACH` traverses a list with no index. This displays every item in `temps`:

```text
FOR EACH temp IN temps
{
  DISPLAY(temp)
}
```

{{</ collapse >}}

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
