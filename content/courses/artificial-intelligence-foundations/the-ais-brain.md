---
title: The AI's Brain
units: [Problem Solving With AI]
summary: Explain how AI learns to predict words, and test how more context changes its answers.
weight: 30
days: 2
standards: [HS-ALG-ML-07, HS-ALG-PS-04]
---

## Goal
{{< goal >}}

## Lesson
### How can you guess what a friend will text next?
{{< collapse >}}

You've read so many of their texts that you know their patterns. AI learns the same way: it finds patterns in millions of examples, then predicts what comes next.

{{% define "Training Data" %}}

{{% define "Training" %}}

{{</ collapse >}}

### What does AI have instead of a brain?
{{< collapse >}}

A network of small math steps, called neurons. Each one passes its result to the next, until the network predicts a word.

![The words "The students opened their" go into a network of connected circles, and the word "books" comes out.](/images/neural-network.svg)

{{% define "Neural Network" %}}

{{</ collapse >}}

### How can one chatbot answer almost anything?
{{< collapse >}}

Most neural networks learn one job, like recognizing faces. A chatbot's network learns from a huge amount of text about almost everything.

{{% define "Large Language Model (LLM)" %}}

{{</ collapse >}}

### Can AI learn the wrong thing?
{{< collapse >}}

Yes. If its training data is wrong, unfair, or missing people, its answers will be too. People rate its answers to help fix this, but they can't catch everything.

{{</ collapse >}}

### Why does AI answer better when you tell it more?
{{< collapse >}}

AI makes better predictions with more context:

| What AI sees                 | Words it might pick   |
|------------------------------|-----------------------|
| _opened their_               | eyes, presents, doors |
| _The students opened their_  | books, laptops        |

{{</ collapse >}}

## Assignment
{{< path >}}
{{< terms "Training Data" "Training" "Neural Network" "Large Language Model (LLM)" />}}
{{< step place="journal" time="~8 mins" title="Predict with 3 words" >}}
Get in a group of 3 to 5 with one sheet of paper. Each of you is a **neuron**.

1. Copy this start: _Space travel is_
2. Add one word, fold the paper so only the **last 3 words** show, and pass it on.
3. After 5 new words, unfold it. Write the whole sentence in your journal.

On your own? Add all 5 words, and cover the rest each time.
{{< /step >}}
{{< step place="journal" time="~8 mins" title="Predict with the whole sentence" >}}
Do it again with no folding, so everyone reads **every word** before adding one.

1. Copy this start: _The exhausted student left school to go home to_
2. After 5 new words, write the whole sentence in your journal.
3. Under it, write what was easier this time, and why.
{{< /step >}}
{{< game "next-word" "little-context" >}}
{{< code-org time="~20 mins" >}}
**Day 2 starts here.** Give AI no examples, then one, then a few. Watch how its answers change.
{{< /code-org >}}
{{< step place="journal" time="~7 mins" title="Compare AI's three answers" >}}
Finish each sentence:

- With **no examples**, AI's answer was...
- With **one example**, it changed by...
- With **a few examples**, it changed by...
{{< /step >}}
{{< game "next-word" "lots-of-context" >}}
{{< question-of-the-day question="How do AI models learn?" hint="Reflect on what you learned about how AI learns, predicts, or responds to prompts" >}}
{{< /path >}}
