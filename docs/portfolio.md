---
title: Megan McNeal — Portfolio
outline: [2, 2]
---
<PageSections />

<div class="simple-intro">
<p class="page-label">MEGAN MCNEAL · PORTFOLIO</p>

# Understanding people. Making evidence useful.

I’m an **HCI bachelor’s student, graduating May 2028**, working toward **undergraduate UX research internships**. I’m interested in research, interaction design and how people use AI-enabled products. Available full time during summer.

[Projects](#projects) · [Contact](#contact) · [Career Research](./overview.html)

</div>

## Selected work {#projects}

My coursework shows interviewing, qualitative analysis and turning observations into design opportunities. The two working apps below show my decisions, team contributions and disclosed AI assistance. Open a case study for its evidence, process and limits.

## Spotify: interviewing and synthesis {#spotify}

**My work:** Two semi-structured interviews and thematic annotations. **Status:** Coursework evidence; a proposed design response has not been implemented or tested.

> “It was the price.” → **Price concern** → price was this participant’s stated barrier → explore and test clearer plan-value information.

This bounded trace is why I feature research first. It maps to Deltek’s study-documentation and synthesis responsibilities.

<details class="case-detail">
<summary>Read the research case study and evidence trace</summary>

Two listeners, different tolerances: exploring the tradeoffs behind Spotify Free and Premium.

### Research question

What influences whether a listener considers Premium worth paying for? Our group considered listening habits, frustrations, feature value, and subscription decisions.

### My contribution and method

I contributed a structured question guide, conducted **two semi-structured interviews**—one Free listener and one Premium listener—and annotated the responses to identify themes. I asked about routines, music discovery, subscription choices, ads, and skip limitations, with follow-up questions about their reasoning.

The group combined findings and proposed opportunities. My interview and annotation work is distinct from ownership of the complete group's conclusions.

### What these interviews revealed

| Topic | Free listener | Premium listener |
|---|---|---|
| Price | A barrier to upgrading | Willing to keep paying for valued convenience |
| Ads | Tolerable | A major reason to prefer Premium |
| Listening control | Limited skips caused frustration | Valued choosing music without interruption |
| Familiarity | Familiarity and social influence mattered | A trial and accumulated playlists supported continued use |

The contrast matters: one interruption or pricing message may not fit both listeners. These are observations from two people, not a claim about the whole Spotify audience.

### Analysis and opportunities

My transcript includes inline annotations and a theme summary. Our group discussed alternative freemium choices, referral trials, and feedback on generated playlists. Those were proposals; no resulting design was implemented or retested in these records.

### Interview excerpt to product implication

**Source verified November 17, 2026:** *Spotify Free vs. Premium Analysis*, Interview 1, upgrade-decision exchange and the concluding Themes section. This is an excerpt from my existing coursework, not a new interview. The participant is labeled **P1 (Free listener)**; names, demographic details, and the raw transcript are not published here.

| Step | Evidence and interpretation |
|---|---|
| Interview context | After P1 said they had considered paying for Premium, I asked what stopped them. |
| Anonymized verbatim excerpt | **P1:** “It was the price.” |
| My original inline annotation | **“Price concern”** — the label attached to that response in the transcript. |
| Original theme | **“Price is a main reason for not upgrading.”** — recorded in my concluding theme summary. |
| Bounded finding | For this participant, price was the stated barrier to upgrading despite having considered it. This is self-reported reasoning from one interview, not a measured purchasing decision or a finding about all Free listeners. |
| Possible product-team decision | Explore a clearer comparison of plan cost and benefits, then test whether it helps price-concerned listeners assess value. This is a proposed response added to explain the implication of the finding, not an original participant request, implemented feature, or tested conversion improvement. |

**How I would check the proposal:** In a future usability study, ask participants to compare the current and proposed plan information, explain the price and benefits in their own words, and describe any remaining uncertainty. Record actual comprehension and confusion before deciding whether to retain a change. This check is planned, not executed.

#### Connection to Deltek

This trace shows an interview response being documented, annotated, synthesized, and communicated as a bounded insight a product team could investigate. That maps to Deltek's study-documentation and synthesis responsibilities. It demonstrates interviewing and qualitative analysis; it does not establish a second collection method.

[Deltek's exact two-method requirement and current gap →](./overview.html#deltek-exact-two-method-requirement)

### What I would improve

Use more neutral follow-ups, document recruitment and consent, and recruit a broader sample before making product recommendations. A future usability study would add evidence about observed behavior, rather than treating interview responses as proof of feature effectiveness.

### Evidence boundaries

The original coursework guide uses the word “surveys,” but the supplied transcripts establish interviews. I do not count them as two separate collection methods. Participant names and raw transcripts are omitted from this public case study.

[See how I translated a different study into opportunities →](./portfolio.html#diary)

</details>

## Fieldlight: individual RAG app {#fieldlight}

A photography question-answering learning project with inspectable sources. **My work:** chose the audience, scope and experience priorities; supplied research notes and reviewed results. AI implemented code and ran the checks labeled AI-executed.

[Open Fieldlight ↗](https://fieldlight.megan373lab.xyz/) · [Code ↗](https://github.com/mtm5913/RAG-Research) · [Technical record and checks ↗](https://mtm5913.github.io/RAG-Research/overview.html#improve-2026-12-06)

**Checked improvement:** Retrieved passages now distinguish cited support from uncited candidates; unsupported questions retain a clear refusal. [Issue and same-task retry ↗](https://github.com/mtm5913/RAG-Research/issues/3#issuecomment-7470737343). Daniel participated alongside AI, which operated the browser, as clarified December 7. Broader source coverage and evaluation remain in progress.

<details class="case-detail">
<summary>Read the individual case study, architecture and limitations</summary>

A photography question-answering learning project with a small, attributed source collection and inspectable evidence.

[Open the hosted app](https://fieldlight.megan373lab.xyz) · [Code](https://github.com/mtm5913/RAG-Research) · [Setup instructions](https://github.com/mtm5913/RAG-Research/blob/main/app/deploy/README.md) · [Technical research record](https://mtm5913.github.io/RAG-Research/overview.html) · [Executed source trace](https://mtm5913.github.io/RAG-Research/source-trace.html)

### Purpose and reader

Help a photographer inspect the source behind suggested guidance rather than accept an unsupported camera-setting recipe. The current collection contains general NPS night-sky and landscape guidance; it does not establish EOS R1-specific procedures.

### My contribution and help received

I chose the photography focus, intended users, initial topics, vector-retrieval direction and preference for free tools. I supplied learning resources and notes, compared an answer's settings with the original article, and identified an irrelevant retrieved passage and confusing source labels. AI prepared implementation, paraphrases and documentation and performed the technical checks labeled AI-executed. This is not a claim of independent implementation or a completed UX participant study.

### Working interaction

A typed question triggers Qdrant retrieval. Groq selects permitted fact IDs; the server validates them and displays a constrained checklist with citation controls. Each passage can be expanded with a link to its original source. Saved-example buttons replay prior outputs and are labeled; they are not live model calls.

[Stored passage → retrieved evidence → supported answer](https://mtm5913.github.io/RAG-Research/source-trace.html) · [Import record](https://github.com/mtm5913/RAG-Research/blob/main/evidence/expanded-source-import-2026-11-14.md)

### Evidence and current limits

The technical record distinguishes actual live requests, local mocked tests and CI. On December 1, a suspended Qdrant cluster initially prevented an answer; after I resumed it, a supported tripod question and an unsupported handheld EOS R1 question passed bounded live checks. These are dated results, not a guarantee of current service availability or every answer's correctness.

[December 1 results and limitations](https://github.com/mtm5913/RAG-Research/blob/main/evidence/build-checks-2026-12-01.md) · [Completed trace issue #2](https://github.com/mtm5913/RAG-Research/issues/2) · [CI runs](https://github.com/mtm5913/RAG-Research/actions)

### What remains in progress

Broader relevance and source-support evaluation, permission review for Canon material and a broader UX study. The bounded peer issue/change/retry above is complete; it does not establish a second formal research method or comprehensive usability validation. Proposed features and studies are not presented as executed results.

</details>

## Lecture to Learning: shared content system {#lecture-to-learning}

A teacher-controlled path from a permitted transcript to reviewed learning materials and an inspectable library. **My work:** lecture workflow, earlier RAG research, teacher-approval requirements and direction of the AI-assisted build. Daniel contributed the library and evidence desk; AI assisted implementation, deployment and automated checks.

[Open teacher desk ↗](https://lecture.megan373lab.xyz/) · [Code and current team record ↗](https://github.com/mtm5913/lecture-to-learning)

**Current evidence:** A single-lecture workspace, concise prepared psychology example, editable materials and source comparison. My feedback shaped the redesign; my retry confirmed the improved questions and found a correction bug. That bug is fixed, AI-retested and personally retried successfully by me. The outside-group review remains pending.

<details class="case-detail">
<summary>Read the group article, source trace, contributions and checks</summary>

### Reader and problem

Students revisiting a lecture need useful learning materials they can check against the original explanation. Teachers need control over preparation, editing and publication. These needs guided the design; a teacher/student usefulness study has not been completed.

### Current working release

[Teacher desk](https://lecture.megan373lab.xyz/) · [Approved psychology guide](https://lecture.megan373lab.xyz/library/si4M3AQcKGm7K14zdzXlRA?source=5iq8BzDngI84UV2s) · [Practice questions](https://lecture.megan373lab.xyz/library/si4M3AQcKGm7K14zdzXlRA?source=5iq8BzDngI84UV2s&format=questions) · [Side-by-side evidence](https://lecture.megan373lab.xyz/review.html?library=si4M3AQcKGm7K14zdzXlRA&source=5iq8BzDngI84UV2s)

Release **`lecture-workspace-2026-12-07`** lets a teacher choose one saved lecture and work only on that source. The collapsed Add lecture task accepts .txt/.md files or pasted transcripts; the psychology sample is an optional explicit choice. Source provenance and permission confirmation are required before saving.

Study guide and Questions are separate formats. Teachers can edit points/questions and their supporting citations. Saving changes creates a fresh draft and withdraws the affected published format until renewed inspection, review note and approval. A teacher may approve their own lecture. Students receive a read-only link; answer points are initially hidden for practice and citations expose the original transcript.

### One permitted source to inspectable output

The [original synthetic lecture](https://github.com/mtm5913/lecture-to-learning/blob/lecture-workspace-2026-12-07/fixtures/lecture-script.md), **Memory in Everyday Life**, covers encoding, storage, retrieval, interference, practice and memory accuracy. The [manifest](https://github.com/mtm5913/lecture-to-learning/blob/lecture-workspace-2026-12-07/fixtures/source-manifest.json) records the project-authored permission basis and hashes. There is no teacher/student data or original audio; timestamp labels are illustrative.

The server stores source/version records and six headed passages in SQLite. The prepared psychology pack produces **five concise key points and ten distinct questions**, including “What is encoding?” and “What is interference in memory?” Each item cites original evidence. In the linked desk, inspect **P01-v1-p05**: a vivid memory does not guarantee accuracy, and confidence alone does not establish accuracy. Compare the learning point’s meaning with the cited paragraph and check that both qualifications remain.

This pack is **prepared example content**, not a live language-model response. Items are matched to the hash of their supporting paragraph; changed wording invalidates that prepared match. Other transcripts use local definition rules and selected sentences, plus teacher editing. If no clear definitions are found, the teacher must add questions. This is not a general-purpose automatic summarizer.

### My contribution, Daniel’s work and AI assistance

I chose the lecture workflow, supplied earlier RAG research, clarified teacher self-approval, directed the AI-assisted build/integration and gave the personal feedback below. Daniel contributed the searchable-library design, source/version requirements, read-only evidence desk and component fixes. AI assisted code, deployment, documentation and the automated checks. [Combined contribution record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/COMBINED-CONTRIBUTIONS.md).

My [December 6 personal walkthrough](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-walkthrough-2026-12-06.md) checked import/reimport, exact wording, approval, reader citations and the missing-title message on the older F01 release. It predates this redesigned workspace and does not validate the new prepared learning points.

### Actual feedback → change → checks

In my [December 7 feedback](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-workspace-feedback-2026-12-07.md), I found the all-lectures page confusing, the prominent sample-loading action unlike a teacher’s workflow, and repeated generic questions/full transcript extracts unhelpful. I requested one selected lecture, actual concept questions, concise learning points and access to the original wording as evidence.

The redesign added the scoped lecture chooser, file/paste import, optional example, separate formats, editable materials and concise prepared psychology pack. In my [follow-up walkthrough](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-correction-feedback-2026-12-07.md), the first encoding question and changes looked good. I intentionally changed the definition to an incorrect “into a bowl” answer to make updates easy to detect, and found the question disappeared. I clarified the intended correction scenario: a transcript might wrongly say “into a bowl”; correcting it to “into memory” should retain the question and update its answer. Audio transcription itself remains unimplemented.

[Current release/check record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/LECTURE-WORKSPACE.md) links **20 Python tests, 13 reader state checks and 53 local plus 53 hosted HTTP assertions**, covering multiple-lecture isolation, changed-source guards, citation/edit permissions and renewed approval. [Hosted results](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/workspace-hosted-2026-12-07.json) · [Browser record](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/workspace-browser-2026-12-07.md) includes file selection, editing, publication, student practice and a detected/fixed format-selection issue. Exact setup and code are pinned in the [release tag](https://github.com/mtm5913/lecture-to-learning/tree/lecture-workspace-2026-12-07).

Earlier component review found [stale evidence after failed reload](https://github.com/dan38-cmyk/Group-Content-System/issues/1), [omitted question prompts](https://github.com/dan38-cmyk/Group-Content-System/issues/2) and [invalid IDs falling back to a snapshot](https://github.com/dan38-cmyk/Group-Content-System/issues/3). Daniel’s [component fixes](https://github.com/dan38-cmyk/Group-Content-System/commit/5dd7fc537eee4ca2a5de00246f3f6f15ef84be9d) were integrated and regression-checked. These AI-assisted checks are distinct from the pending outside-group review.

The [definition-correction patch](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/DEFINITION-CORRECTION.md), release `definition-corrections-2026-12-07` at `abaf60b`, recognizes current action definitions and coordinated clauses, retains source order, and never reuses an answer whose source hash changed. AI checks confirm the corrected “What is encoding?” answer uses the new passage/version and old publication stays withdrawn until renewed review. **25 Python tests, 13 reader checks, 59 local and 59 hosted assertions passed.** The deliberately incorrect negative-control draft stayed private. Those automated retests were AI-executed. I then personally retried the fix and confirmed on December 7, “okay the fix works.” This records my intentional test, the defect it exposed and my successful retry; no extra device or test actions are inferred.

### Architecture choice and limits

The original research compared vector retrieval and a graph alternative. An [executed complete-context versus keyword experiment](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/build-alternative.md) used the **archived F01 publishing fixture**, not the psychology lecture: keyword search missed a paraphrased timestamp question; full context preserved it but also retained irrelevant passages for an absent topic. These are bounded fixture results, not general accuracy evidence.

The current release uses source/version/review records, local preparation rules and the prepared sample pack. No vector/graph engine, external model, audio capture/speech-to-text, PDF import or institutional sign-in/class roster is implemented. The teacher workspace’s browser cookie is the editing boundary; public reader links are for permitted non-sensitive content. Source matching and approval do not prove the lecture is factually true. Reworded points need meaning/qualification checks, not only text equality.

### Review status

The **portfolio** walkthrough and retry are complete with AI assistance: [Career issue #6 and recheck](https://github.com/mtm5913/Career-Research/issues/6#issuecomment-7470737179) confirmed role/evidence discovery and the corrected group-demo link; Megan clarified that Daniel participated alongside AI. That review is separate from my actual redesigned **group app** walkthrough and correction-bug report above. My correction-patch retry is complete. Outside-group feedback and the class presentation remain pending in the shared record.

</details>

## More coursework {#diary}

**Social-media diary study:** I created all eight design opportunities from our group’s findings, including intention prompts, timers and notification controls. The study and analysis were group work; my proposals are unimplemented and unvalidated.

<details class="case-detail">
<summary>View the diary-study opportunities and their evidence</summary>

How can a social app help people act on their intentions rather than slip into automatic use?

### Context

Our group studied social media usage and intent through diary-study analysis. The shared report combines qualitative findings, descriptive usage data, integrated insights, and design opportunities. It discusses four participants; the findings are exploratory and do not represent all social media users.

### My contribution

**I created all eight design opportunities based on the group's findings.** The underlying study and findings were group work. I do not claim sole ownership of data collection, charts, or the full analysis.

### From observation to opportunity

| Pattern in the group analysis | My design opportunity | What a future test could ask |
|---|---|---|
| Opening an app automatically | A launch prompt asking what the person intends to do | Does the prompt help without adding unwanted friction? |
| Losing track of time | A visible session timer or reminder | Can people notice and understand elapsed time? |
| Rechecking after notifications | Controls for timing, frequency, and importance | Can people configure interruptions to match their needs? |
| Difficulty stopping | Reduce additional recommendations after a task | Does a stopping point support the user's own goal? |

### The eight opportunities

1. Encourage intentional app use with a launch-time purpose prompt.
2. Increase screen-time awareness through timers or reminders.
3. Reduce endless scrolling after the original task is complete.
4. Allow more notification customization.
5. Offer post-session reflection or mood check-ins.
6. Explore less disruptive advertisement placements.
7. Improve content transparency, including AI-content labeling or screening.
8. Include more informational content to support purposeful use.

### Decision and limits

These ideas translate observations into possible features. They were **not implemented or validated**. In particular, AI-content labeling is a proposal, not an AI system I built. The report's explanations are hypotheses about behavior, not causal proof.

### What I would test next

Prototype one intention prompt, compare it with a version without the prompt, and observe whether people can complete their intended task. I would record confusion and unwanted interruptions, not assume that a reminder is helpful.

*Evidence basis: Group 6 Diary Study Analysis, supplied for this career-research record. Raw participant data and the shared class document are not published here.*

[Explore the interviews case study →](./portfolio.html#spotify)

</details>

<details class="case-detail" id="olive">
<summary>Olive — App Studio: branding, accounts and permissions</summary>

Olive is a **local FastAPI App Studio project** completed with an AI coach through APP-001–003. It explores a friendly companion brand and clear account/access flows. Deployment was not required for this assignment.

[App repository ↗](https://github.com/mtm5913/my-app-studio) · [Agreed specifications and lesson evidence ↗](https://github.com/mtm5913/my-app-studio/blob/main/SPEC.md) · [My learning record ↗](https://github.com/mtm5913/my-app-studio/blob/main/LEARNING.md)

### What I built with AI assistance

| Lesson | Agreed feature | My decisions and actual observations | Implementation evidence |
|---|---|---|---|
| APP-001 | Branded FastAPI homepage | Chose Olive’s companion direction and soft greens; requested friend-focused wording and kept the revision because it matched the intended feel | [Issue #1](https://github.com/mtm5913/my-app-studio/issues/1) · [Merged PR #2](https://github.com/mtm5913/my-app-studio/pull/2) |
| APP-002 | Signup, login, private dashboard and logout | Chose the intended public/private flow; after logging out and revisiting Member space, reported being returned to login; kept the flow because it behaved as intended | [Issue #3](https://github.com/mtm5913/my-app-studio/issues/3) · [Merged PR #4](https://github.com/mtm5913/my-app-studio/pull/4) |
| APP-003 | Server-enforced member/admin permissions | Predicted a member’s direct admin request should be denied; observed the member-denial message, then the admin page after AI promoted the test account through the trusted local command | [Issue #5](https://github.com/mtm5913/my-app-studio/issues/5) · [Merged PR #6](https://github.com/mtm5913/my-app-studio/pull/6) |

### Connection to Provectus

The saved **Associate Forward Deployed Engineer** posting asks for AI-assisted project experience, programming fundamentals and communication. Olive gives a bounded example of working with an AI coach: turn intended behavior into a short specification, inspect the resulting interface, explain an actual check and decide whether to keep the change. Its account/permission work also gave me practice reasoning about allowed and denied requests.

The strongest evidence is my recorded decision → browser observation → explanation, rather than ownership of AI-written code. Independent programming and delivery skills remain development gaps; these local lessons do not establish professional implementation or customer-deployment experience.

### Checks, contribution and limits

The App Studio SPEC records **111 foundation tests, 18 cumulative contracts and two Chromium journeys** for APP-003, plus [both successful post-merge CI jobs](https://github.com/mtm5913/my-app-studio/actions/runs/40970219946). Checks covered direct member denial, admin access and permission changes for an existing session. These are existing lesson records, not tests rerun for this portfolio update.

I chose the experience direction, supplied predictions, inspected browser behavior and explained selected outcomes. AI proposed implementation details, wrote code using the prepared security helpers, executed automated checks and promoted the local test account. My account-flow self-review was not an independent usability study or a production-security certification.

**Next learning step:** independently explain the signup/login/logout path and demonstrate why hiding an admin link alone does not protect a server route. A future usability study would require real observations, a justified change and a retest.

</details>

## Contact {#contact}

[LinkedIn ↗](https://www.linkedin.com/in/meganmcneal/) · [GitHub ↗](https://github.com/mtm5913)

LinkedIn is my professional contact route and may require sign-in. 

[Career Research →](./overview.html) explains the employer evidence, target reader, design alternatives and dated review record behind this portfolio. Personal reflections and raw participant records remain private.
