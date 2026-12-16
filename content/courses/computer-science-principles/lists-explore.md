---
title: Lists Explore
units: ["Lists, Loops, and Traversals"]
summary: A list stores many values under one name, and you find each one by its index.
weight: 520
---

{{% param summary %}}

## Today's Objectives
- Use an index to reference specific elements in a list.
- Use appropriate vocabulary to describe lists.

## Lesson Overview
### Why not just use variables?
A variable holds one value. Guess: what goes wrong if you need to store 10, 100, or 1,000 values with variables?

{{< collapse summary="Click here to reveal the answer." >}}

You'd need a new variable for every value, and you'd run out of names fast. A list solves this: one name holds them all.

{{</ collapse >}}

{{% define "List" %}}

### What's inside a list?
![A list named lunchFood with three boxes. The elements "nachos", "pizza", and "soup" sit at indexes 0, 1, and 2.](/images/list-lunch-food.svg)

{{% define "Element" %}}

{{% define "Index" %}}

- **Start at 0:** the first index is 0, so this list's indexes run from 0 to 2.
- **Length:** how many elements a list has. This one has a length of 3, one more than its last index.
- **Name it once:** you can think about the whole list by its name, without listing every element. That's data abstraction.
- **AP exam:** watch out! On the AP exam, list indexes start at 1, not 0.

{{% define "Data Abstraction" %}}

### How do you make and use a list?
Make a list with square brackets, and separate the elements with commas:

```js {linenos=table}
var lunchFood = ["nachos", "pizza", "soup"];
```

Put an index in square brackets to access one element. `lunchFood[1]` is `"pizza"`. To evaluate an expression, replace each access with the value it holds:

```js {linenos=table}
var myNumbers = [10, 20, 25];
console.log(3 + myNumbers[1]);
```

This prints `23`, since `3 + 20` is `23`. You can also assign a new value to an index, just like a variable. The old value gets replaced:

```js {linenos=table}
myNumbers[0] = 5;
```

Now `myNumbers` is `[5, 20, 25]`. Guess each answer, 1 point each:

1. What do `lunchFood[0]` and `lunchFood[2]` access?
2. In `[10, 20, 25]`, what does `myNumbers[0] + myNumbers[2]` evaluate to?
3. What does `myStuff` hold after this program runs?

    ```js {linenos=table}
    var myStuff = [20, "hat", "pow", 5];
    myStuff[1] = "cat";
    myStuff[2] = myStuff[1];
    myStuff[0] = myStuff[3] + 10;
    myStuff[3] = myStuff[0] + myStuff[0];
    ```

{{< collapse summary="Click here to reveal the answers." >}}

1. `"nachos"` and `"soup"`
2. `10 + 25`, which is `35`
3. `[15, "cat", "cat", 30]`. Line 3 copies `"cat"` into index 2, line 4 sets index 0 to `5 + 10`, and line 5 sets index 3 to `15 + 15`.

Got 3/3? You can read lists like a computer.

{{</ collapse >}}

### How do you add and remove elements?
| Command                       | What it does                                                   | Example: before → after                       |
|-------------------------------|----------------------------------------------------------------|-----------------------------------------------|
| `appendItem(list, item)`      | Adds the item to the end.                                      | `[10, 50]` → `appendItem(nums, 100)` → `[10, 50, 100]` |
| `insertItem(list, index, item)` | Puts the item at that index. Everything after it moves right. | `[10, 50]` → `insertItem(nums, 1, 20)` → `[10, 20, 50]` |
| `removeItem(list, index)`     | Removes the element at that index. Everything after it moves left. | `[10, 20, 25]` → `removeItem(nums, 1)` → `[10, 25]` |

Guess: what does `aList` hold after this program runs, and what's its length? 1 point each.

```js {linenos=table}
var aList = [20, "hat", "pow"];
appendItem(aList, 5);
appendItem(aList, 10);
removeItem(aList, 1);
insertItem(aList, 2, "bang");
```

{{< collapse summary="Click here to reveal the answer." >}}

`[20, "pow", "bang", 5, 10]`, with a length of 5:

1. After both appends: `[20, "hat", "pow", 5, 10]`
2. After removing index 1: `[20, "pow", 5, 10]`
3. After inserting at index 2: `[20, "pow", "bang", 5, 10]`

Got 2/2? You're ready for Code.org.

{{</ collapse >}}

### How do you get through today's levels?
{{< collapse summary="Click here to reveal the answer." >}}

1. Levels 1–3: answer the survey questions about this unit honestly. There are no wrong answers.
2. Level 4 (Check for Understanding): match each index to its value in `[32, 64, 33, 0, 15, 26, 3]`. Remember that the first index is 0.

{{</ collapse >}}

## Assignment
{{% instructions-unit-journal-update %}}
{{% unit-journal-define-terms "List" "Element" "Index" "Data Abstraction" %}}

### Build and Trade Your Own List (~15mins)
Design a list of things you care about, then trade it with a partner:

1. Pick a list name and 3–4 elements, like your top songs or favorite snacks. Draw it as a row of boxes with each index underneath, and write the `var` line that creates it.
2. Write 2 expressions that access your list, like `myList[0] + myList[1]`. Then write 1 mystery line that changes it, using `appendItem`, `insertItem`, or `removeItem`.
3. Trade with a partner. Evaluate their expressions, then redraw their list after their mystery line runs. Check each other's answers, and circle any you got wrong.

✅ Done when your page has your drawn list with its indexes, your `var` line, your 3 lines, and your partner's list redrawn after their mystery line.

{{% instructions-code-org-update %}}
