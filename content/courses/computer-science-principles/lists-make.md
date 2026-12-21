---
title: Lists Make
units: ["Lists, Loops, and Traversals"]
summary: Build a Reminders app from a blank screen using a list, the List Scrolling pattern, and comments.
weight: 550
endsUnit: true
days: 8
---

{{% param summary %}}

## Today's Objectives
- Implement programming patterns with lists to develop a functioning app.
- Recognize the need for programming patterns with lists as part of developing a functioning app.
- Use debugging skills as part of developing an app.
- Write comments to clearly explain both the purpose and function of different segments of code within an app.

## Lesson Overview
### How is it graded?
Make a real attempt at the Reminders app, and you get 100. This is your 3rd test grade.

### How does the app fit together?
Every input changes your list or `index`, then calls `updateScreen()`, which shows the reminder at `index`.

![Three inputs point to updateScreen(): the Add button uses appendItem, the Left button does index - 1, and the Right button does index + 1. updateScreen() points to the screen, which shows list[index].](/images/reminders-app-flow.svg)

## Assignment
{{< path >}}
{{< code-org time="~40 mins" />}}
{{< /path >}}
