---
title: Loops Make
units: ["Lists, Loops, and Traversals"]
summary: Build a Lock Screen Maker app that uses a list and loops to update 20 icons at once.
weight: 590
---

{{% param summary %}}

## Today's Objectives
- Implement programming patterns with loops to develop a functioning app.
- Recognize the need for programming patterns with loops as part of developing a functioning app.
- Use debugging skills as part of developing an app.
- Write comments to clearly explain both the purpose and function of different segments of code within an app.

## Lesson Overview
### Lock Screen Maker
The screen is already designed, with 20 icons and several buttons. You write all of the code.

### One Button, 20 Icons
Each button runs a loop that updates every icon, `"icon0"` to `"icon19"`.

![A button click runs an onEvent. It starts a loop with i from 0 to 19. Each round picks an item from the list and shows it in the element "icon" + i. The result is 20 icons updated at once.](/images/lock-screen-loop.svg)

## Assignment
{{< path >}}
{{< step place="journal" time="~10 mins" title="Plan Your Lock Screen App" >}}
Try the working app in Level 1 on Code.org, then plan yours:

1. **Sketch:** draw the screen, and label each button with what it does to the icons.
2. **List:** write your list's name and the items in it.
3. **Loop:** for one button, write the loop's start, condition, and update.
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
