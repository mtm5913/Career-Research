---
title: Megan McNeal — Portfolio
outline: [2, 2]
pageClass: dark-portfolio
---
<PageSections />
<PortfolioExperience />

<PortfolioIntro />

## Selected work {#projects}

My coursework shows interviewing, qualitative analysis and turning observations into design opportunities. The two working apps below show my decisions, team contributions and disclosed AI assistance. Open a case study for its evidence, process and limits.

<p class="section-eyebrow">01 / SPOTIFY · INTERVIEWING + SYNTHESIS</p>

## Interviews & synthesis — Spotify {#spotify}

**My work:** Two semi-structured interviews and thematic annotations. **Status:** Coursework evidence; a proposed design response has not been implemented or tested.

<div class="research-preview" aria-label="Interview evidence trace">
 <div><span>01 / Interview excerpt</span><blockquote>“It was the price.”</blockquote><small>P1 · Free listener</small></div>
 <div><span>02 / My annotation</span><strong>Price concern</strong><small>The label attached to the response</small></div>
 <div><span>03 / Bounded finding</span><strong>Price was this participant’s stated barrier.</strong><small>One participant, not all listeners</small></div>
</div>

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

<p class="section-eyebrow">02 / INDIVIDUAL PROJECT</p>

## RAG app — Fieldlight {#fieldlight}

A photography question-answering learning project with inspectable sources. **My work:** chose the audience, scope and experience priorities; supplied research notes and reviewed results. AI implemented code and ran the checks labeled AI-executed.

<div class="project-evidence-preview" aria-label="Fieldlight evidence design">
 <p class="preview-label">The interaction · question → passage → evidence</p>
 <p class="preview-question">What starting settings could I try for a starry sky with a tripod?</p>
 <div class="evidence-states"><span>Cited supporting passages</span><span>Other retrieved candidates</span></div>
 <p>My priority: make the difference visible.</p>
</div>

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

<p class="section-eyebrow">03 / TEAM PROJECT</p>

## Educational content system — Lecture to Learning {#lecture-to-learning}

A teacher-controlled path from a permitted transcript to reviewed learning materials and an inspectable library. **My work:** lecture workflow, earlier RAG research, teacher-approval requirements and direction of the AI-assisted build. Daniel contributed the library and evidence desk; AI assisted implementation, deployment and automated checks.

[Open teacher desk ↗](https://lecture.megan373lab.xyz/) · [Code and current team record ↗](https://github.com/mtm5913/lecture-to-learning)

**Current evidence:** Real local vector retrieval finds transcript passages by meaning; Groq drafts source-linked questions for teacher review. My earlier usability and correction tests shaped the workflow. I personally checked the vector workflow and confirmed blank-topic preparation went through. Outside-group review remains pending.

<details class="case-detail">
<summary>Read the group article, source trace, contributions and checks</summary>

### Reader and problem

Teachers need useful questions grounded in a lecture, even when their topic request uses different wording. Students need to inspect the original passage behind an answer. The shared workflow adds source/version management, teacher editing/approval and a read-only evidence desk beyond an individual chat.

### Current vector RAG release

[Teacher workspace](https://lecture.megan373lab.xyz/) · [Approved encoding questions](https://lecture.megan373lab.xyz/library/GmBKXIFIcEHJj88z5UYOxQ?source=RoT6-_wyL6iwDzHs&format=questions) · [Their evidence desk](https://lecture.megan373lab.xyz/review.html?library=GmBKXIFIcEHJj88z5UYOxQ&source=RoT6-_wyL6iwDzHs) · [Pinned code and setup](https://github.com/mtm5913/lecture-to-learning/tree/vector-rag-2026-12-07)

The vector architecture was released as **`vector-rag-2026-12-07`**, commit `73525c0`; the current follow-up is **`optional-topic-2026-12-07`**, commit `0a0d52e`. It implements semantic passage retrieval and retrieved-evidence question/guide drafting. Earlier releases used prepared example content and local rules; they were not vector RAG. This release follows through on my original vector direction.

The teacher selects one lecture, imports a permitted .txt/.md transcript or pasted text, and previews relevant passages. Drafting through the existing Groq service requires explicit external-processing permission for that draft. Questions and guide points stay private until inspection, a review note and teacher approval. “Teacher” names the prototype’s editor/approver role; I or Daniel can test that role without recruiting an actual teacher. This is a student-tested prototype, not validation by practicing teachers. The editor can edit and approve their own lecture. Edits and source corrections withdraw old publication until renewed review.

Topic entry is now optional: a blank topic prepares materials across the selected lecture; entering a focus narrows retrieval. The blank-topic path embeds excerpts from up to eight distributed seed paragraphs and merges vector results into at most twelve passages. Coverage can be partial for long lectures; preview/metadata report it. Explicit external-processing consent and review/approval remain required.

### One source through retrieval to review

Our [Memory in Everyday Life lecture](https://github.com/mtm5913/lecture-to-learning/blob/vector-rag-2026-12-07/fixtures/lecture-script.md) is project-authored, AI-assisted synthetic psychology text. The [manifest](https://github.com/mtm5913/lecture-to-learning/blob/vector-rag-2026-12-07/fixtures/source-manifest.json) records permission, hashes and concept-verification references. It contains no real teacher/student data or original recording; timestamps are illustrative. Verification references are not automatically imported as model input.

1. **Import and store:** paragraph IDs, source version and text hash are retained. Paragraphs become chunks of at most 1,200 characters with 150-character overlap and parent/offset metadata.
2. **Embed and search:** local FastEmbed/ONNX **BGE-small-en-v1.5** produces normalized 384-dimensional vectors. SQLite stores the actual vectors and provenance; exact cosine search is restricted to the selected lecture, current version and model.
3. **Inspect semantic evidence:** “Why does an old PIN keep coming to mind?” retrieves the password/interference paragraph **p03 first**, score **0.658283**. The keyword baseline ranks it third. The teacher can inspect the original candidates.
4. **Draft from retrieved passages:** for an entered focus, up to three candidates above the 0.58 threshold go to Groq’s `openai/gpt-oss-20b` after permission. The model proposes questions/answer points and selects original sentence IDs. The server resolves those IDs to original text and checks schema, source ownership and version.
5. **Review and publish:** the teacher compares answer meaning with the evidence, edits if necessary and approves. Daniel’s evidence desk shows approved text beside the original passage/version. A changed transcript creates new embeddings and invalidates the previous output; stale generation is rejected.

[Executed vector/source trace and final hosted receipt](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/vector-final-hosted.json) · [Model identity and hashes](https://github.com/mtm5913/lecture-to-learning/blob/main/app/embedding-model.json)

The public encoding example’s three answers were compared with p01/p02 in an **AI browser review**, then approved as synthetic demonstration output. This is not a new personal approval by me or Daniel. Sentence IDs protect quotation provenance; they do not prove every answer claim follows from the quoted text.

### Why vectors, and what the comparison showed

| Approach | Actual result and limit | Decision |
|---|---|---|
| Keyword retrieval + local rules/prepared material | Inspectable and works without an external call, but depends on matching words/rules | Retain as a clearly labeled baseline |
| Learned vectors + retrieved-evidence model draft | Improved the paraphrased PIN ranking; can draft conceptual questions from current evidence, but adds provider dependence and unsupported-answer risk | Use for semantic question preparation with permission and teacher review |
| Graph retrieval | Researched, not implemented; would need checked entity/prerequisite edges and relationship questions | Not justified for this first within-lecture passage task |

On the same six fixture queries, both approaches found the confidence passage. Vectors ranked a recap before the detailed study passage, so they were not universally better. Photosynthesis and Amazon queries had no thresholded vector candidates. A medication query retrieved related memory text, but the model refused an unsupported dosage. The **0.58 cutoff was tuned on this same tiny fixture**, not held-out data; these checks do not establish a general accuracy rate.

The earlier [complete-context/keyword experiment](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/build-alternative.md) used the archived F01 publishing fixture. It remains historical evidence, separate from this actual vector comparison.

### Actual feedback, failures and changes

My [December 7 feedback](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-workspace-feedback-2026-12-07.md) prompted the single-lecture chooser, less prominent sample, useful questions, concise materials and teacher editing. I personally tried the redesign and intentionally changed a definition to “into a bowl” to make answer updates visible. That exposed a disappearing-question bug. I clarified the intended transcript-correction scenario, then personally retried its fix and said **“okay the fix works.”** [Intentional test and successful retry](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-correction-feedback-2026-12-07.md). These earlier checks remain part of the history. In my [reported vector walkthrough](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-vector-walkthrough-2026-12-07.md), the PIN preview found p03; switching to Questions produced a question; student view worked; the medication test showed an honest missing-evidence banner. I found the mandatory review note awkward, but did not request removing it. I also found blank-topic preparation rejected and requested the optional-topic change.

During actual vector/model checks, a draft had valid quotations but an unsupported claim that a PIN was “encoded strongly.” AI review caught it, withdrew the example and tightened drafting instructions. A later noncontiguous quotation was rejected without creating a draft, leading to selection of original sentence IDs instead of model-copied quotes. [Initial failure](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/vector-initial-review.json) · [Rejected quotation](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/vector-quotation-rejection.json). These are observed AI-assisted failures and fixes, not invented peer findings. Teacher meaning review remains necessary.

Earlier Daniel component fixes addressed [stale evidence after failed reload](https://github.com/dan38-cmyk/Group-Content-System/issues/1), [omitted prompts](https://github.com/dan38-cmyk/Group-Content-System/issues/2) and [invalid IDs falling back to a snapshot](https://github.com/dan38-cmyk/Group-Content-System/issues/3). Those fixes and regression records remain part of the integration history.

### Checks and contribution

The [original vector-release record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/VECTOR-RAG.md) links **33 Python unit checks** (provider cases mocked), **13 reader-state checks**, **59 local and 59 hosted baseline assertions**, **7 actual ONNX/storage checks** and **17 actual final hosted vector/provider checks**. Actual browser checks covered import → semantic preview → generation → inspection of all three encoding answers → approval → student view → evidence desk. Correction checks regenerated the encoding question with the v2 memory answer; consent, private-before-review and anonymous-denial checks passed. These were AI-executed checks, not new human participant sessions.

The [optional-topic follow-up](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/OPTIONAL-TOPIC.md) passed **34 Python checks, 13 component checks and 12 actual hosted optional-topic assertions**, executed by AI. Real embeddings/Groq produced five guide points and five questions covering all six fixture passages; drafts stayed private. Long-lecture coverage remains bounded. These checks do not imply the older 17 vector/59 baseline checks were rerun for this follow-up. I personally retried blank-topic preparation and reported, “it went through without a question.” This completes the reported optional-topic retry; it does not claim I independently retested both formats or every generated item.

**My contribution:** chose the lecture workflow and vector direction, supplied research notes, directed the AI-assisted transition, authorized the existing Groq service and provided the actual usability/correction observations. **Daniel:** library design, source/version filters, read-only evidence desk and component fixes. **AI:** new embedding/retrieval/generation implementation, deployment, automated checks and documentation. [Full contribution record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/COMBINED-CONTRIBUTIONS.md).

[Five checkable stories with owners and different reviewers](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/VECTOR-RAG.md#checkable-stories-and-cross-review) assign Megan’s import, semantic evidence, drafting and correction work to Daniel for review, and Daniel’s student evidence desk to Megan. The assignments do not claim unreported personal checks have occurred.

### Remaining limits and review status

The **portfolio** peer walkthrough and retry are complete with AI assistance: [Career issue #6](https://github.com/mtm5913/Career-Research/issues/6#issuecomment-7470737179). That review is separate from the new vector release. My reported vector walkthrough is complete. My blank-topic retry is also complete. Daniel’s [December 8 integrated source-filter/reload check](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/daniel-integrated-check-2026-12-08.md) is complete: he selected the psychology lecture, applied its filter, saw approved questions and successfully reloaded them. This does not establish a separate check of importing, correction, generation, teacher approval or answer meaning. Outside-group review questioning an assumption, the class presentation and Canvas submissions remain unconfirmed in the shared record.

No recording/speech-to-text, institutional sign-in/class roster, graph engine, independent entailment proof or production-scale retrieval benchmark is implemented. Public reader links are for permitted non-sensitive material; a browser capability cookie controls editing. Source attestation is not independent permission verification. Local vector similarity finds relevant text; it does not establish factual truth or support for every generated claim. Teacher review is required, and provider availability/wording can vary.

</details>

## Research to design opportunities — Diary study {#diary}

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

## AI-assisted app development — Olive {#olive}

<details class="case-detail">
<summary>Read the App Studio case study</summary>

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

## A little about me {#about}

<div class="personal-notes">
<div><p class="page-label">THE WAY I SEE THINGS</p><p>I love the puzzle of math, the possibilities of a library, and coming up with ideas to make products better.</p><p>I notice little things: a squirrel going about its day, someone smiling to themselves, the tiny bubbles from dish soap.</p></div>
<aside aria-label="A few things that bring me joy"><span>currently collecting little joys</span><p>Good playlists. Deep talks.<br>Starry nights. Doodling.<br>The perfect gift for someone.</p><small>Logical, thoughtful, a little playful.</small></aside>
</div>

## Let’s connect {#contact}

[LinkedIn ↗](https://www.linkedin.com/in/meganmcneal/) · [GitHub ↗](https://github.com/mtm5913)

LinkedIn is my professional contact route and may require sign-in. 

<details class="case-detail"><summary>Course research and review record</summary>

[Career research and dated reviews →](./overview.html)

</details>
