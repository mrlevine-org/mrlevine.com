---
title: "Project: Designing Secure Systems"
units: [AI-Powered Threats and Defenses]
summary: Draw a comic where a security feature saves an app's user.
weight: 550
days: 5
---

{{% param summary %}}

## Today's Objectives
- Design secure system improvements that balance protection with usability, using trade-off reasoning.
- Explain how solutions work and how they help real users.
- Identify security and usability issues in a digital system by analyzing user needs and risks.

## Lesson Overview
### What will you do?
**Draw a two-panel comic where a security feature saves an app's user.**

### Why stack more than one security feature?
![Three boxes connected by arrows. User input, like logins and forms, defended by CAPTCHA. Data storage, like saved profiles, defended by hashed passwords. Data transfer, like sharing and email, defended by encryption (HTTPS).](/images/app-attack-points.svg)

{{< collapse summary="Click here to reveal the answer." >}}

Because any one defense can fail.

- **Different jobs:** an app can be attacked anywhere data enters (user input), sits (data storage), or leaves (data transfer). Each defense covers different spots.
- **Backup:** if one layer fails, another can still protect your user.
- **Balance:** each layer adds hassle. A system isn't truly secure if people can't use it.

{{</ collapse >}}

{{% define "Layered Defense" %}}

### What does a Before and After comic look like?
![Two comic panels. Before: a person's chat message says "Alarm code: 7142," labeled "Saved forever. Anyone can scroll back." After: a smiling shield named Data Expiry says "I delete codes when the sit ends!"](/images/secure-systems-before-after.svg)

{{< collapse summary="Click here to reveal the answer." >}}

Two panels of the same app:

- **Before:** your user runs into a problem.
- **After:** a security feature, drawn as a character, fixes it and says how.

{{</ collapse >}}

## Assignment
{{< path >}}
{{< terms "Layered Defense" />}}
{{< step place="journal" time="~45 mins" title="Draw a Before and After Comic" >}}
Draw a two-panel comic where a security feature saves an app's user:

1. Pick an app and its worry from this table, or use an app you use every day:

    | App                | One worry                                                   |
    |--------------------|-------------------------------------------------------------|
    | **Pet Sitting**    | The owner wants the sitter to have the alarm code only during the sit. |
    | **Transportation** | The passenger wants to know the driver is verified.          |
    | **Mental Health**  | The client wonders if their mood log is saved forever.       |
    | **Mutual Aid**     | The requester wonders if it's safe to share their address.   |

2. Draw the Before panel: your user running into the worry.
3. Draw the After panel: a security feature as a character fixing it, with a catchphrase that says what it does. Pick one from this table or invent your own:

    | Security feature        | What it does                                        |
    |-------------------------|-----------------------------------------------------|
    | **MFA**                 | Requires a second method, like a code, to log in    |
    | **Data Expiry**         | Auto-deletes data after a set time                  |
    | **Visibility Controls** | Lets users decide what's private and what's public  |
    | **Encryption (HTTPS)**  | Scrambles data while it travels across the internet |
    | **Anonymization**       | Removes personal details from shared data           |

✅ Done when your comic has a Before panel with a problem and an After panel with a security character fixing it.
{{< /step >}}
{{< /path >}}
