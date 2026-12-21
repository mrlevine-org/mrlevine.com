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
### What loop patterns will you use?
| Pattern             | Example                                                                    |
|---------------------|----------------------------------------------------------------------------|
| **While loop**      | `var i = 0; while (i < 100) { console.log(i); i++; }`                      |
| **For loop**        | `for (var i = 0; i < 100; i++) { console.log(i); }`                        |
| **Fill a list**     | `for (var i = 0; i < 5; i++) { appendItem(nums, i * 2); }`                 |
| **Screen elements** | `for (var i = 0; i < 5; i++) { setText("dice" + i, randomNumber(1, 6)); }` |

The first two both print 0 to 99. A for loop packs the start, condition, and update into one line.

![Five screen elements named dice0 to dice4. A loop with i equal to 0 through 4 sends each round to the next element, using "dice" + i.](/images/loops-dice-pattern.svg)

Guess each answer, 1 point each:

1. What does `nums` hold after the fill loop runs? Assume it started as `[]`.
2. A screen has 5 dice, `"dice0"` to `"dice4"`, and the loop says `i <= 5`. What goes wrong?

{{< collapse summary="Click here to reveal the answers." >}}

1. `[0, 2, 4, 6, 8]`. Round `i` adds `i * 2`.
2. On round 6, `i` is 5 and the program looks for `"dice5"`, which doesn't exist. Use `i < 5`.

{{</ collapse >}}

### How do you debug a loop?
Watch the iterator variable, usually `i`. If it counts wrong, the bug is in the start, condition, or update.

- **Watch panel:** type `i` into the Watch area to see its value each round. For a list, it also shows the length and every element.
- **Speed slider:** slow the program down and watch each round.
- **Hover:** hover over a block to read how it works.
- **Ask:** talk to your partner, or the group next to you.

### How do you get through today's levels?
{{< collapse summary="Click here to reveal the answer." >}}

1. Levels 1–3 (while loops): print the numbers 0–99, print a message 100 times, and fill a list and print it.
2. Level 4: choose your own challenge.
3. Levels 5–7 (for loops): do the same 3 tasks with a for loop.
4. Levels 8–9 (screen elements): level 8 makes a sentence with random font colors and sizes. Level 9 fixes a Dice Roller app, using code that's mostly in the starter.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< step place="journal" time="~15 mins" title="Plant and Squash a Loop Bug" >}}
Write a loop with a hidden bug, then debug a partner's:

1. **Plant:** write a 4–6 line for loop that updates 5 screen elements, like `"dice0"` to `"dice4"`. Hide one bug, like a wrong condition or a missing `i`. Write what the loop should do.
2. **Trade:** swap with a partner. Draw a trace table of `i` for their loop, and circle the round where it goes wrong.
3. **Fix:** write the corrected loop and one sentence on what was wrong. Check with your partner, and circle any you missed.
{{< /step >}}
{{< code-org />}}
{{< /path >}}
