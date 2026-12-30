---
title: Beyond Words
units: [Problem Solving With AI]
summary: Prompt AI without words, see how it responds, and identify the privacy risks.
weight: 20
standards: [HS-ALG-PS-04, HS-DAT-IM-27]
---

## Goal
{{< goal >}}

## Lesson

### How do you prompt AI without words?
{{< collapse >}}

{{% define "Multimodal Model" %}}

Depending on the multimodal model, you can prompt AI with various types of media like pictures and sounds. Code.org's AI Chat takes words, images, and PDFs.

![Words, pictures, and sounds all go into one multimodal model, which gives one response.](/images/multimodal-inputs.svg)

{{</ collapse >}}

### Why would you prompt AI without words?
{{< collapse >}}

Pictures and sounds allow the AI to "see" and "hear" (_not literally_), helping:

- People with impaired vision discover what's in a photograph ([Wikipedia: Be My AI](https://en.wikipedia.org/wiki/Be_My_Eyes#Be_My_AI)).
- Radiologists detect abnormalities in an X-ray ([Wikipedia: AI in radiology](https://en.wikipedia.org/wiki/Artificial_intelligence_in_healthcare#Radiology)).
- Travelers hear speech translated as it's spoken ([Nature: a multimodal translator](https://www.nature.com/articles/s41586-024-08359-z)).
- Birdwatchers find out which bird is singing ([Cornell Lab: Merlin Sound ID](https://merlin.allaboutbirds.org/sound-id/)).
- What other example can you think of?

{{</ collapse >}}

### What can AI learn from a photo?
{{< collapse >}}

More than you meant to share. From small clues, it can guess the time of day, the place, or something personal about you. It can also guess wrong.

- **GeoGuessr:** a Stanford AI played one of the world's top professionals and won all six games ([Haas et al.](https://arxiv.org/abs/2307.05845), 2023).
- **Everyday photos:** in a test with 500 photos, AI models "consistently outperform non-expert humans" at guessing where they were taken ([Luo et al.](https://arxiv.org/abs/2504.19373), 2025).

Before you share a photo with AI, check what's in the background.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< terms "Multimodal Model" />}}
{{< step place="journal" time="~3 mins" title="List what you see" >}}
List everything you notice in this photo, even the small details.

![A person in a brown corduroy jacket carries a brown folder and a paper titled Medical Tests. The paper has a name, dates, lab results, two barcodes, a stamp, and signatures.](/images/whats-in-an-image.jpg)
{{< /step >}}
{{< code-org levels="1-2" time="~5 mins" />}}
{{< step place="journal" time="~4 mins" title="Compare your list with AI's" >}}
On your list, **circle** what AI noticed too. Then **add** what only AI noticed.
{{< /step >}}
{{< step place="journal" time="~3 mins" title="Find a privacy risk" >}}
Write one thing a stranger could learn about this person from the photo, and why that's a risk.
{{< /step >}}
{{< code-org levels="3-5" time="~15 mins" />}}
{{< question-of-the-day question="What is the effect of using multimodal inputs with AI?" >}}
{{< /path >}}
