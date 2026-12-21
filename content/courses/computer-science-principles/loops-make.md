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
### What will you make?
A Lock Screen Maker app. Its screen is already designed, with 20 icons and several buttons. You write all of its code.

Try the working app in Level 1 on Code.org. Click each button and watch the icons. Guess each answer, 1 point each:

1. Where does the app use a loop?
2. Where does it use a list?

{{< collapse summary="Click here to reveal the answers." >}}

1. In each button. Every button updates all 20 icons, so each one loops over the icons.
2. In the icons' choices. The icons are picked from a list.

{{</ collapse >}}

### How does the app fit together?
Each button runs a loop that updates every icon.

![A button click runs an onEvent. It starts a loop with i from 0 to 19. Each round picks an item from the list and shows it in the element "icon" + i. The result is 20 icons updated at once.](/images/lock-screen-loop.svg)

Guess: why does the loop start at 0 and stop before 20? 1 point.

{{< collapse summary="Click here to reveal the answer." >}}

The icons are named `"icon0"` to `"icon19"`, so `i < 20` covers all of them. A start of 1 would skip `"icon0"`.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< step place="journal" time="~15 mins" title="Plan Your Lock Screen App" >}}
Sketch the app and plan its code before you build it:

1. **Sketch:** draw the app's screen. Label each button with its ID from Design Mode and what it does to the icons.
2. **Choose:** write the name of your list and 3–4 items you'd put in it.
3. **Loop:** draw a flowchart of one button's loop. Show its start, condition, and update, and what happens each round.
{{< /step >}}
{{< code-org >}}
Build the app in Level 2, using your plan:

1. **Set up:** create your list at the top of your program.
2. **Buttons:** add an `onEvent()` for each button, with a loop that updates all 20 icons. Test each button as you add it.

    _Tip: Stuck? Type `i` into the Watch area to see each round, or explain your code to a friend._

3. **Comment:** above each `onEvent()` and loop, write a comment that explains what it does and why.

Before you submit, check that:

- [ ] **Loops:** every button uses a loop to update all 20 icons.
- [ ] **List:** your list stores the items your icons can show.
- [ ] **Clean code:** your code runs with no errors, and every `onEvent()` has a comment.

_Done early? Check the extensions in your Code.org project, or add a button that makes every icon the same._
{{< /code-org >}}
{{< step place="journal" time="~10 mins" title="Write a Create PT Response" >}}
Answer a question like the ones on the AP Create Performance Task, about your own app:

1. **Show it:** paste a screenshot of one of your loops, and circle its condition.
2. **Answer:** in 2–3 sentences, explain what your loop does and why your app needs it.

    _Stuck? Start with "Without the loop, I would have to..." or "The loop repeats..."_
{{< /step >}}
{{< /path >}}
