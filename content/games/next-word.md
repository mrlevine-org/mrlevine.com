---
title: Next Word
summary: Pick the word an AI thinks comes next.
chips: ["7 × 15 s", "600 points = 100%"]
levels:
  little-context: Short sentences, where the AI isn't sure.
  lots-of-context: Longer sentences, where it's almost certain.
---

For AI in the World's The AI's Brain: you and an AI both predict the next word from patterns you've seen.

## How it works

- An AI model, DeepSeek V4.1 Flash, read every sentence ahead of time.
- For each of the 4 words, we read the odds it calculated: the same numbers it uses to pick its next word. It never writes them, so it can't make them up.
- Its favorite scores 100, its second 75 and its third 50; a word it almost never says scores 25.
- Every play gets a grade: 600 points is 100%. Your grade is your best play, plus 10% for each other good play, up to 100%. A good play picks the AI's favorite at least 4 of 7 times.

## Levels

{{< game "next-word" "little-context" >}}

{{< game "next-word" "lots-of-context" >}}
