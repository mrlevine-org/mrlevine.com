---
title: Traversals Explore
units: ["Lists, Loops, and Traversals"]
summary: A for loop can visit every element of a list one at a time, and that is called a traversal.
weight: 600
---

{{% param summary %}}

## Today's Objectives
- Trace simple programs with loop traversals.
- Understand how to use a loop to traverse a list.
- Use appropriate vocabulary to describe traversals.

## Lesson Overview
### How does a loop visit a list?
Guess: how would you check if the number 85 is in a long list of temperatures?

{{< collapse summary="Click here to reveal the answer." >}}

You'd look at one temperature at a time until you find it. Computers are great at checking things one by one, so you can use a for loop.

{{</ collapse >}}

{{% define "Traversal" %}}

This loop traverses the list `temps`:

```js {linenos=table}
var temps = [77, 85, 89, 65];
for (var i = 0; i < temps.length; i++) {
  var element = temps[i];
}
```

![The list temps holds 77, 85, 89, and 65 at indexes 0 to 3. In round 2, i is 1 and the variable element holds 85.](/images/traversal-temps.svg)

- **Start at 0:** `i` starts at 0, because the first index in a list is 0.
- **Stop at length:** the condition `i < temps.length` keeps going until `i` hits the list's length, 4. The last index is 3, so the loop stops before `temps[4]`.
- **Hold each one:** `element` holds `temps[i]`, a new value every round.
- **AP exam:** on the AP exam, list indexes start at 1, not 0.

Trace the loop, one round per row:

| Round | `i` | `temps[i]` | `element` |
|------:|----:|-----------:|----------:|
| 1     | 0   | 77         | 77        |
| 2     | 1   | 85         | 85        |
| 3     | 2   | 89         | 89        |
| 4     | 3   | 65         | 65        |

After round 4, `i` is 4. Guess: is `4 < 4` true or false? What happens next? 1 point.

{{< collapse summary="Click here to reveal the answer." >}}

False, so the loop exits. Every element got a turn, and `element` still holds `65`.

{{</ collapse >}}

### What can a traversal find?
Add an `if` inside the loop to answer a question about every element:

```js {linenos=table}
var min = temps[0];
for (var i = 0; i < temps.length; i++) {
  if (temps[i] < min) {
    min = temps[i];
  }
}
```

`min` starts as the first element, then updates whenever a smaller one shows up. Guess each answer, 1 point each:

1. What is `min` when the loop ends?
2. Which change finds the largest number instead?

{{< collapse summary="Click here to reveal the answers." >}}

1. `65`. It's the only element smaller than the starting `77`.
2. Start with `var max = temps[0];`, and use `if (temps[i] > max) { max = temps[i]; }`.

{{</ collapse >}}

### How do you get through today's levels?
{{< collapse summary="Click here to reveal the answer." >}}

Answer the check for understanding on Code.org: why is a for loop a good way to access and update every item in a long list? A computer can repeat the same steps for 1,000 elements as easily as for 4.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< terms "Traversal" />}}
{{< game "list-tracer" "traversals" >}}
{{< step place="journal" time="~15 mins" title="Be the Traversal Machine" >}}
Act like a computer and traverse a list, then test a partner:

1. **Draw:** write a list of 8 numbers, hidden from your partner. Draw each index under its box.
2. **Run:** your partner traverses it to find the largest number, asking you for `list[i]` one index at a time. They keep a table of `i`, `element`, and `max` after each round.
3. **Check:** compare their final `max` to your list. Circle any round where their table was wrong.

    _Hack it: change the loop's condition to `i < list.length - 1`. Which element does it skip?_
{{< /step >}}
{{< code-org />}}
{{< /path >}}
