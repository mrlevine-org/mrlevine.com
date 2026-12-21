---
title: Structuring Data
units: [Data and Society, Solving Data Problems]
summary: Turn raw data into a bar chart, then clean it so a computer can use it too.
weight: 190
---

{{% param summary %}}

## Today's Objectives
- Create a bar chart based on a set of data.
- Explain why a set of data must be cleaned before a computer can use it.
- Identify and remove irrelevant data from a data set.

## Lesson Overview
### What is today's scenario?
The local pizza parlor wants to donate a giant one-topping pizza to your class for your end-of-unit pizza party, and your class has to decide what topping to order. Your choices are:

- Pepperoni
- Sausage
- Barbecue Chicken
- Green Peppers
- Mushrooms
- Pineapple
- Extra Cheese

You'll turn your class's votes into a bar chart, then decide what to do with votes that don't fit neatly into one of these choices.

### Why do people and computers understand data differently?
{{< collapse summary="Click here to reveal the answer." >}}

People usually understand data best when it's turned into a visual, like a bar chart, while computers understand data best when it's organized into clean categories and numbers, like a table.

Sometimes the raw data (the way the information is first collected) needs to be cleaned (put into a different form) so that both people and computers can understand what it means.

{{</ collapse >}}

### Why must data be cleaned before a computer can use it?
{{< collapse summary="Click here to reveal the answer." >}}

A computer will use every piece of data exactly as it was entered, even data that's misspelled, capitalized differently, or completely irrelevant. It can't tell that "Cheese" and "cheese" mean the same thing, that "peppers" probably means "green peppers," or that "I will be absent :(" isn't a real vote at all.

Because a computer doesn't actually understand what the data means, people have to clean the data before a computer can use it, or collect the data in a way that keeps it clean from the start.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< code-org open="true" />}}
{{< step place="code journal" time="~15 mins" title="The Pizza Party App" >}}
On Code.org, open the Pizza Party app. It shows a simulated list of your class's votes and a bar chart of the data. Click "Show Chart" or "Back to List" to switch between the two views.

Looking at the bar chart, are you able to easily decide which pizza topping wins the vote? Record why or why not, and what, if anything, should be done about it.
{{< /step >}}
{{< step place="journal" time="~10 mins" title="Clean the Data" >}}
For each vote, decide whether to keep it the same, delete it because it isn't useful, or change it to fit an existing category. Try to end up with at most 7 different choices when you're done.

Record:

- Your cleaned table:
    | Topping | Votes |
    |---------|-------|
    |         |       |
    |         |       |
    |         |       |
    |         |       |
    |         |       |
    |         |       |
    |         |       |
- A bar chart from the cleaned data
- Which pizza topping wins the vote
{{< /step >}}
{{< step place="journal" time="~15 mins" title="Reflect" >}}
- What changes did you need to make to the data? Why?
- Was there any data you decided to throw away completely? Why?
- This was a lot of work, and it was only about twenty votes. How much time do you think it would take to clean the data for a nationwide survey?
- Can you think of any ways to make sure you collected clean data from the beginning, to save yourself all of this work?
{{< /step >}}
{{< question-of-the-day question="How can we make it easy for computers to process data?" >}}
{{< /path >}}
