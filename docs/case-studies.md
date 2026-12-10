---
title: Case studies — Megan McNeal
outline: [2, 2]
pageClass: dark-portfolio
---
<PageSections />
<PortfolioExperience />

[← Back to projects](./portfolio.html#projects)

# Case studies

## Spotify — What makes Premium worth it? {#spotify}

<details class="case-detail case-summary">
<summary>Read case study</summary>

### The question and my role

What makes Spotify Premium worth paying for? In this class project, my group looked at how price, ads, and limits on skipping songs shaped that decision. I helped write the interview guide, interviewed one Free listener and one Premium listener, and annotated their answers.

### Why interviews

Using the same core questions gave me a way to compare the two listeners. Follow-up questions let me ask why they made different choices. I shared my notes and themes with my group, which combined them with the rest of the study findings.

### What I found

The Free listener had considered upgrading. When I asked what stopped them, they pointed to price. The Premium listener valued listening without ads and choosing what to play.

<!--@include: ./case-study-notes.md#spotify-interview-evidence-->

<!--@include: ./case-study-notes.md#spotify-comparison-->

### What came out of it

Our group used the findings to discuss changes to the Free plan and referral trials. The contrast between the two listeners also gave me an idea for a clearer plan comparison. These were proposals. No changes were built or tested.

Next time I’d interview more listeners and use more neutral follow-ups. I’d also ask people to compare the current and revised plan information and explain the costs and benefits in their own words.

</details>

## Fieldlight — Showing where photography advice comes from {#fieldlight}

<details class="case-detail case-summary">
<summary>Read case study</summary>

### The question and my role

Fieldlight helps photographers get answers about night and landscape photography and see the sources behind the advice. I chose the audience and topics, supplied research notes, and reviewed answers against their sources. AI assisted with implementation.

### How I checked it

I compared the tool’s advice with the original articles so I could see whether each recommendation had support. AI-assisted checks used a question the collection couldn’t answer to see whether the tool would explain the gap.

### What I found

| What I saw | What changed |
|---|---|
| An unrelated passage appeared, and the labels made it hard to tell what supported the answer. | The interface now separates cited passages from other results. Daniel joined a follow-up while AI operated the browser. |
| The collection covered tripod settings for night photography, but lacked advice specific to handheld use of the Canon EOS R1. | In the recorded check, the app answered the tripod question and declined the unsupported camera-specific question. |

### What came out of it

The new labels make it easier to see what the answer relies on. I’d next ask photographers to find and explain the evidence behind an answer, then use their feedback to revise the labels if needed.

[Open Fieldlight ↗](https://fieldlight.megan373lab.xyz/)

</details>

## Lecture to Learning — Turning lectures into study questions {#lecture-to-learning}

<details class="case-detail case-summary">
<summary>Read case study</summary>

### The question and my role

Our team built a prototype to help educators turn a permitted lecture transcript into study questions they can review before sharing. I shaped how editors correct transcripts and approve questions. Daniel worked on the library and evidence view, and AI assisted with implementation.

### How I checked it

I walked through the editing flow and deliberately changed a definition to see what would happen to the question based on it. I also tried leaving the topic blank to see whether an editor could work from the whole lecture.

### What I found

| What went wrong | What I verified after the fix |
|---|---|
| The question disappeared after I edited the definition. | I explained how corrections should work, retried the edit, and confirmed the question updated. |
| Leaving the topic blank blocked preparation. | I asked for the topic to be optional and confirmed that preparation went through without one. |

### What came out of it

Editors can now correct a source and start without choosing a topic. I’d next watch practicing teachers review a draft to see where they need more context or control.

[Open Lecture to Learning ↗](https://lecture.megan373lab.xyz/)

</details>

## Diary study — Using social media more intentionally {#diary}

<details class="case-detail case-summary">
<summary>Read case study</summary>

### The question and my role

When do people open social media with a purpose, and when do they open it out of habit? Our class group analyzed diaries from four people who use social media. The analysis was shared work. I turned our findings into eight design ideas.

### Why diaries

Diary entries let us look at what was happening when people opened an app, what they intended to do, and what brought them back. That context helped us see patterns across everyday situations. I used the group’s analysis to turn those patterns into possible changes to the apps.

### What we found and what I proposed

We saw occasions when people opened an app without a clear goal, lost track of time, or returned after a notification. The table shows how I went from those observations to ideas we could test.

<!--@include: ./case-study-notes.md#diary-design-opportunities-->

### What came out of it

The eight ideas went into our group’s analysis as design opportunities. We haven’t built or tested them. The diaries show what these four people recorded about their habits.

I’d start by testing the prompt that asks people why they’re opening an app. I’d compare versions with and without the prompt and watch whether it helps people finish what they came to do or gets in their way.

</details>

## Olive — Building a companion app with AI {#olive}

<details class="case-detail case-summary">
<summary>Read case study</summary>

### The question and my role

I built Olive with an AI coach as a friendly app prototype for people who want to notice patterns in their meals and blood sugar readings. I chose its look and voice and defined how sign-up, login, and account access should work.

### How I checked it

I wrote down what I expected to happen and tried it in the browser. Revisiting a private page after logout and trying to open the admin page as a member let me check the access rules directly.

### What I found

| What I tried | What happened |
|---|---|
| Logged out and revisited the member area. | Olive sent me back to sign-in. |
| Tried to open the admin page as a regular member. | Olive showed an access-denied message. |

### What came out of it

Those checks confirmed the two account behaviors I tested. I’d next ask someone new to Olive to find the preview and sign in, then watch where they hesitate.

[Open Olive ↗](https://olive.megan373lab.xyz/)

</details>
