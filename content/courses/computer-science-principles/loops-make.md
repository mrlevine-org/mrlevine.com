---
title: Loops Make
units: ["Lists, Loops, and Traversals"]
summary: Build, debug, and comment an app that uses loops.
weight: 590
standards: [3A-AP-15]
---

## Goal
{{< goal >}}

## Lesson
### What am I building today?
{{< collapse >}}

A Lock Screen Maker. The screen is already designed, with 20 icons and several buttons. You write all of the code.

{{</ collapse >}}

### How can one button change 20 icons?
{{< collapse >}}

Each button runs a loop that updates every icon, `"icon0"` to `"icon19"`.

![A button click runs an onEvent. It starts a loop with i from 0 to 19. Each round picks an item from the list and shows it in the element "icon" + i. The result is 20 icons updated at once.](/images/lock-screen-loop.svg)

{{</ collapse >}}

### What should a comment say?
{{< collapse >}}

What the code does, and why. Here's one for the dice loop from Loops Practice:

```js {linenos=table}
// Rolls all 5 dice at once,
// so the player taps one button.
for (var i = 0; i < 5; i++) {
  setText("dice" + i, randomNumber(1, 6));
}
```

{{</ collapse >}}

## Assignment
{{< path >}}
{{< step place="journal" time="~5 mins" title="Plan Your Lock Screen App" >}}
Try the working app in Level 1 on Code.org, then plan yours:

1. **List:** write your list's name and the items in it.
2. **Loop:** for one button, write the loop's start, condition, and update.
{{< /step >}}
{{< code-org time="~30 mins" >}}
Build the app in Level 2 with your plan. Before you submit, check that:

- [ ] **Loops:** every button uses a loop to update all 20 icons.
- [ ] **List:** your list stores the items your icons can show.
- [ ] **Comments:** each `onEvent()` and loop has a comment on what it does and why.
- [ ] **No errors:** your code runs.
{{< /code-org >}}
{{< step place="journal" time="~5 mins" title="Explain Your Loop" >}}
Answer like on the AP Create Performance Task:

1. **Show:** paste a screenshot of one of your loops.
2. **Explain:** in 2–3 sentences, write what it does and why your app needs it.
{{< /step >}}
{{< /path >}}
