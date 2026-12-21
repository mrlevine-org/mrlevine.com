---
title: Lossy Compression
units: [Digital Information]
summary: The best compression algorithm depends on the situation.
weight: 100
---

{{% param summary %}}

## Today's Objectives
- Examine the effects of lossy compression on text and images.
- Given a piece of media, decide whether to use lossy or lossless compression based on the needs of a situation.

## Lesson Overview
### What is lossy compression?
{{% define "Lossy Compression" %}}

### How do you decide whether to use lossless or lossy compression?
{{< collapse summary="Click here to reveal the answer." >}}

- Lossless compression is useful when the accuracy of the original item is most important (e.g. bank records, text files, some images).
- Lossy compression is useful when file size is a concern or when it needs to be sent in a reasonable amount of time (e.g. multimedia - especially streaming media (images, video, audio)).

{{</ collapse >}}

## Assignment
{{< path >}}
{{< terms "Lossy Compression" />}}
{{< step place="journal" time="~10 mins" title="Removing Vowels" >}}
Try [this widget](https://studio.code.org/projects/applab/hxXJIEGg2yza_Q7t9W04xg), type "there are three tiers of tires at the shop", and record your answers to the following questions:

- How is this widget similar to the Lossless Compression Widget you used?
- How is it different?
{{< /step >}}
{{< step place="code journal" time="~20 mins" title="Guess the Image" >}}
Do this three times:

1. Find an image you like on [Wikimedia Commons](https://commons.wikimedia.org/wiki/Main_Page) and copy its URL.
2. On Level 2 on Code.org, click "Run", click "New Image", paste your image URL, then click "OK" (your image should appear).
3. Move the slider all the way to the right so the sample size is 20.
4. Have a classmate try to guess the image.
5. If they do not guess correctly, reduce the sample size by 1 using the slider.
6. Repeat steps 4 and 5 until the classmate correctly guesses the image.
7. Record the following information:
    - The original image pasted, with its:
        - URL
        - Size (bytes)
    - The correctly guessed compressed image pasted, with its:
        - Size (bytes)
        - Sample size (1-20)
{{< /step >}}
{{< code-org open="true" />}}
{{< /path >}}
