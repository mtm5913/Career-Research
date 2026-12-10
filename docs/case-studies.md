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

Our team built a prototype to help educators turn a permitted lecture transcript into study questions and guide points they can review before sharing. Teachers need to check what generated answers are based on; readers need to find the original evidence behind published materials. I shaped how editors select lectures, correct transcripts, inspect citations and approve materials. Daniel contributed the library and evidence desk. AI assisted with implementation, automated testing and deployment.

[Try the teacher workspace](https://lecture.megan373lab.xyz/) · [See the code](https://github.com/mtm5913/lecture-to-learning) · [Setup and release instructions](https://github.com/mtm5913/lecture-to-learning/blob/main/app/README.md)

### From a permitted source to a useful output

Our demonstration source is an [AI-authored synthetic psychology lecture](https://github.com/mtm5913/lecture-to-learning/blob/main/fixtures/lecture-script.md), not a recording of a real class. Its [source manifest](https://github.com/mtm5913/lecture-to-learning/blob/main/fixtures/source-manifest.json) records its origin, permission basis and concept-verification references. Timestamps are illustrative.

An editor imports the transcript and confirms permission. The system preserves its passages and version, creates local passage embeddings, and retrieves evidence within that lecture. With explicit permission, selected passages go to Groq to draft questions or guide points. A topic can narrow preparation; leaving it blank prepares a bounded overview across the lecture. The editor compares answers with their evidence, can edit or return a draft, and approves before sharing a read-only published page. Source corrections withdraw older output until renewed review.

For a concrete example, open the [published interference question](https://lecture.megan373lab.xyz/library/ezL_AcHfoQf0dVvBniL-6g?source=A8tABwgMWSwNp-Y1&format=questions) and [its evidence comparison](https://lecture.megan373lab.xyz/review.html?library=ezL_AcHfoQf0dVvBniL-6g&source=A8tABwgMWSwNp-Y1). The answer distinguishes older information interfering with newer information from the reverse direction. Its p03 source states the proactive and retroactive interference definitions. This published synthetic example was prepared and reviewed during AI-assisted checks; it is not presented as my personal approval.

A reader can verify whether the answer preserves the cited passage’s meaning. A valid reference does not establish factual truth. An unsupported detail, reversed definition, missing qualification or outdated source would make me pause before using or publishing the answer.

### Why vector retrieval

We chose vectors to find passages when a topic is phrased differently from the lecture. An old-PIN query can find a passage using a password example. Graph retrieval would require checked relationships between concepts; our first task is finding relevant passages within one lecture, rather than following those relationships. Graph retrieval is not implemented.

We [compared lexical and vector retrieval on the same six questions](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/vector-final-hosted.json). For the old-PIN query, vectors ranked p03 first; lexical retrieval ranked it third. For studying, vectors ranked the recap before the detailed practice passage, so they were not better on every query. Two unrelated topics returned no vector candidates at the selected cutoff. That cutoff was tuned on this small fixture, not a held-out evaluation. The local prepared/definition method remains an alternative. Retrieval finds candidates; Groq drafts the text; an editor still checks support. [Architecture, comparison and limits](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/VECTOR-RAG.md)

### How I checked it and what changed

I walked through the editing flow and deliberately changed a definition to see what would happen to its question. I also tried leaving the topic blank and checking a request the lecture could not answer.

| What went wrong or needed checking | What changed and what I observed |
|---|---|
| The encoding question disappeared after I edited its definition. | I explained how corrections should work. AI-assisted implementation updated definition handling; I retried and reported, “okay the fix works.” |
| Leaving the topic blank blocked preparation. | I asked for the topic to be optional and confirmed, “it went through without a question.” |
| A request asked for medication doses to improve memory. | The system said the evidence contained no medication-dose information instead of giving a dosage. I observed that warning. |
| “Find text” made the evidence-desk search scope unclear. | At my request it became “Search published materials”; the example-specific placeholder was removed. |

[My recorded walkthroughs and retests](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-vector-walkthrough-2026-12-07.md) distinguish my observations from AI-run checks. The [optional-topic patch](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/OPTIONAL-TOPIC.md) passed 34 unit, 13 component and 12 actual hosted checks. Earlier vector-release checks separately cover source/version isolation, duplicate imports, invalid inputs, permissions and real provider output. [Release and reproducibility evidence](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/vector-publication.md)

### Review feedback and team contributions

An AI-assisted component review requested on my behalf found [stale evidence returning after a failed reload](https://github.com/dan38-cmyk/Group-Content-System/issues/1), [omitted question prompts](https://github.com/dan38-cmyk/Group-Content-System/issues/2), and [malformed live links falling back to a snapshot](https://github.com/dan38-cmyk/Group-Content-System/issues/3). Daniel supplied the [fixes](https://github.com/dan38-cmyk/Group-Content-System/commit/5dd7fc537eee4ca2a5de00246f3f6f15ef84be9d), which we integrated and checked. Those fixes clear failed loads, display questions separately and reject invalid live links. This issue/change/automated-check record does not substitute for an uncoached human Improve review.

Daniel also [reported checking source filtering and reloading](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/daniel-integrated-check-2026-12-08.md): selecting the psychology lecture showed its approved questions, and reloading displayed them again. My own evidence-desk walkthrough inspected the published question and its cited passage. Daniel’s contribution is the read-only library/evidence desk, source/version filters, comparisons and component fixes; mine is the workflow design, decisions, reported tests and requested improvements. AI helped write, integrate, test and deploy the code. [Full contribution record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/COMBINED-CONTRIBUTIONS.md)

Daniel supplied [Kushal Patel’s outside feedback](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/PEER-REVIEW-KUSHAL.md). Daniel reports that Kushal entered a sample course successfully on his first try and used an AI partner to help formulate his feedback, including clearer product and setup information. Daniel directed the README revision in response. The [updated Improve record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/IMPROVE.md) reports that Daniel retested the project and Kushal reviewed the update, confirmed his feedback had been incorporated and reported no issues. These are Daniel’s reported human observations. This follow-up supports the documentation improvement; the initial app task succeeded, so I do not present it as an observed app failure fixed on retry or claim every suggested change was implemented.

### What remains unfinished

This prototype imports written transcripts: audio recording and speech-to-text are not built. It uses browser-workspace access rather than institutional sign-in, and the public demonstration is for permitted, non-sensitive material. Long-lecture overview retrieval is bounded and can omit topics. Model output can add unsupported details even with valid quotations, so human review remains necessary. I would next watch practicing educators review drafts and use their observations to improve the workflow.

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
