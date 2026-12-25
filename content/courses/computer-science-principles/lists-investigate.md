---
title: Lists Investigate
units: ["Lists, Loops, and Traversals"]
summary: Apps reuse a few list patterns, like picking a random element or scrolling through a list one element at a time.
weight: 530
---

{{% param summary %}}

## Today's Objectives
- Explain the purpose of programming patterns with lists both in terms of how they work and what they accomplish.
- Identify common programming patterns using lists.
- Modify apps that make use of common programming patterns with lists to adjust their functionality.

## Lesson Overview
### How does a list make a program simpler?
Guess: how is a list like a variable, and how is it different?

{{< collapse summary="Click here to reveal the answer." >}}

- **Alike:** both store information, and both start with `var`.
- **Different:** a variable holds one value. A list holds many, in square brackets.
- **Simpler:** you only need the list's name to use it, not how it was made. You don't need a separate variable for every value.

{{</ collapse >}}

### How long is a list?
Put `.length` after a list's name to get its length:

```js {linenos=table}
var topsList = ["tee", "hoodie", "polo"];
console.log(topsList.length);
```

This prints `3`. Indexes start at 0, so the last index is always `topsList.length - 1`, which is `2`. Guess each answer, 1 point each:

1. What is `topsList[topsList.length - 1]`?
2. What is `topsList[topsList.length]`?

{{< collapse summary="Click here to reveal the answers." >}}

1. `"polo"`, the last element.
2. `undefined`, because index 3 doesn't exist. Forgetting the `- 1` is the most common list bug.

Got 2/2? You know where every list ends.

{{</ collapse >}}

### How do you pick a random element?
Use the Random List Access pattern: pick a random index from 0 to `length - 1`, then access the element there. A band name app, like Band Namer on Code.org, uses it twice:

```js {linenos=table}
var adjectiveList = ["Sideways", "Sleepy", "Purple"];
var nounList = ["Porcupines", "Tacos", "Robots"];

onEvent("nameButton", "click", function() {
  var adjective = adjectiveList[randomNumber(0, adjectiveList.length - 1)];
  var noun = nounList[randomNumber(0, nounList.length - 1)];
  setText("bandNameOutput", adjective + " " + noun);
});
```

Guess each answer, 1 point each:

1. How many different band names can this app make?
2. Why does line 5 use `adjectiveList.length - 1` instead of just `2`?

{{< collapse summary="Click here to reveal the answers." >}}

1. 9, since 3 adjectives × 3 nouns is 9. Add one word to each list, and it jumps to 16.
2. So the code keeps working when you add more words. `length` always matches the list.

Got 2/2? You can spot this pattern anywhere.

{{</ collapse >}}

### How do you scroll through a list?
Use the List Scrolling pattern: the app shows one element at a time, and buttons move an index variable back and forth.

![Three boxes hold "tee", "hoodie", and "polo" at indexes 0, 1, and 2. An arrow labeled topsIndex = 1 points at "hoodie". A left button subtracts 1 from the index and stops at 0. A right button adds 1 and stops at length - 1.](/images/list-scrolling-pattern.svg)

```js {linenos=table}
var topsList = ["tee", "hoodie", "polo"];
var topsIndex = 0;

onEvent("rightButton", "click", function() {
  if (topsIndex < topsList.length - 1) {
    topsIndex = topsIndex + 1;
  }
  updateScreen();
});

onEvent("leftButton", "click", function() {
  if (topsIndex > 0) {
    topsIndex = topsIndex - 1;
  }
  updateScreen();
});

function updateScreen() {
  setText("topOutput", topsList[topsIndex]);
}
```

- **Index variable:** `topsIndex` remembers which element is on screen.
- **Boundaries:** the if statements keep the index between 0 and `length - 1`.
- **One function:** both buttons call `updateScreen()`, so the screen code is written only once.

Guess each answer, 1 point each:

1. The screen shows `"polo"`. What happens when you click right?
2. What would break if line 5 said `topsIndex < topsList.length`?

{{< collapse summary="Click here to reveal the answers." >}}

1. Nothing changes. `2 < 2` is `false`, so `topsIndex` stays at 2, and `"polo"` stays on screen.
2. You could click past `"polo"` to index 3, and the screen would show `undefined`.

Got 2/2? You're ready for Code.org.

{{</ collapse >}}

### How do you get a list from a dataset?
Use `getColumn("table name", "column name")`. It returns one column of a table as a list:

1. **Import:** click the Data tab, pick a dataset in the Data Library, and click Import.
2. **Look:** click the dataset's name in the Data Browser to see its table and column names.
3. **Code:** pass the table and column names to `getColumn`. Print the result, and you'll see square brackets, because it's a list.

### How do you get through today's levels?
{{< collapse summary="Click here to reveal the answer." >}}

1. **Levels 1–2 (Outfit Picker and Band Namer):** run each app, then answer its questions with a partner. Point to line numbers in your answers. Then try the Modify task.
2. **Level 3 (Pair Maker):** this app changes its list as it runs. A dropdown's `"options"` property sets its choices, and its `"index"` property is the index of the selected choice. `.join(", ")` combines a list into one string, like `"tee, hoodie, polo"`. Read an element *before* you remove it, or you'll read the wrong one.
3. **Level 4 (Data tab):** import a dataset, then change the code to print a column from it with `getColumn`.
4. **Levels 5–6 (patterns):** read the Random List Access and List Scrolling patterns. Decide which of today's apps used each one.
5. **Level 7 (Check for Understanding):** read the 8-ball app's code, then describe what happens when you click the 8-ball. Look for one of today's patterns.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< step place="journal" time="~15 mins" title="Design Your Own List App" >}}
Design an app of your own that uses one of today's list patterns:

1. **Sketch:** pick Random List Access or List Scrolling, and sketch your app's screen, like a pizza topping picker or a playlist scroller. Label its list and what each button does.
2. **Code:** write the `var` line for your list, plus the line or if statement that uses the pattern.
3. **Hack it:** circle the `- 1` in your code, and write what would break without it.

✅ Done when your page has your labeled sketch, your list and pattern code, and a circled `- 1` with what would break.
{{< /step >}}
{{< code-org />}}
{{< game "list-tracer" "lists" >}}
{{< /path >}}
