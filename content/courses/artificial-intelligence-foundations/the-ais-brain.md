---
title: The AI's Brain
units: [Problem Solving With AI]
summary: Explore how AI learns to predict words and see how more context changes its responses.
weight: 30
days: 2
standards: [HS-ALG-ML-07, HS-ALG-PS-04]
---

## Goal
{{< goal >}}

## Lesson
### How does AI learn?
{{< collapse >}}

{{% define "Training" %}}

Like you, AI learns by finding patterns in examples. Unlike you, it only gets data: it guesses, checks, and adjusts its numbers, over and over.

![A Venn diagram. You live and grow, feel and care, and can learn from a few examples. AI only gets data, turns it into numbers, and needs a huge number of examples. Both find patterns, practice, and learn from mistakes.](/images/human-ai-learning.svg)

A 2025 Vatican document says AI's training is “fundamentally different from the developmental growth of human intelligence” ([_Antiqua et nova_](https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20250128_antiqua-et-nova_en.html), 2025).

{{</ collapse >}}

### Would you train AI to draw doctors with these photos?

| What to check  | 1,000 photos of doctors            |
|----------------|------------------------------------|
| Source         | Magazines from the 1980s           |
| Quality        | 50 show nurses, labeled as doctors |
| Who's in them  | 900 men and 100 women              |
| Privacy        | Nobody asked the doctors           |

{{< collapse >}}

{{% define "Training Data" %}}

Not yet. AI learns whatever is in its data, so it would draw most doctors as men. Better photos would be recent, labeled right, show all kinds of doctors, and be used with permission.

People pick up unfair ideas from what they see and hear, too. But a person can question them and choose to change. AI needs people to fix it.

{{</ collapse >}}

### How does AI predict the next word in a sentence?

| Prompt                       | AI's likely next words |
|------------------------------|------------------------|
| _Opened their_               | eyes, mouths, doors    |
| _The students opened their_  | books                  |

{{< collapse >}}

{{% define "Neural Network" %}}

1. AI splits your prompt into tokens: words, or pieces of words.
2. Each token becomes numbers: vector embeddings.
3. Each circle is a neuron that does one small math step and passes it on, until the network predicts the next token.

![The words "The students opened their" go into a network of connected circles, and the word "books" comes out.](/images/neural-network.svg)

AI makes better predictions with more context. “The students” tells it this is about school.

{{</ collapse >}}

### What kind of AI is Code.org's AI chat?
{{< collapse >}}

{{% define "Large Language Model (LLM)" %}}

It's a neural network that learned from text on almost every topic, from across the Internet. That's why one AI chat can explain, translate, and write code.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< day 1 >}}
{{< terms "Training" "Training Data" "Neural Network" "Large Language Model (LLM)" />}}
{{< step place="journal" time="~10 mins" title="Predict like AI" >}}
1. Copy this: _went home to..._ Write 3 words that could come next.
2. Now add a start: _The exhausted student went home to..._ Cross out any words that don't fit, and add better ones.
3. Write why more context made it easier to predict.
{{< /step >}}
{{< game "next-word" "little-context" >}}
{{< step place="journal" time="~10 mins" title="Make your own round" >}}
Pick any topic you like.

1. Write the end of a sentence, with a blank for its last word. Write 3 words that could fill it.
2. Write a start that changes which word fits best. Circle that word.
3. Write which clue in your start changed it.
{{< /step >}}
{{< day 2 >}}
{{< code-org time="~20 mins" >}}
Give AI no examples, then one, then a few. Watch how its answers change.
{{< /code-org >}}
{{< step place="journal" time="~7 mins" title="Compare AI's three answers" >}}
Finish each sentence:

- With **no examples**, AI's answer was...
- With **one example**, it changed by...
- With **a few examples**, it changed by...
{{< /step >}}
{{< game "next-word" "lots-of-context" >}}
{{< question-of-the-day question="How do AI models learn?" >}}
{{< /path >}}
