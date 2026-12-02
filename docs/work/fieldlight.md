<span class="status">Individual RAG application · Hosted prototype · Case study in progress</span>

# Fieldlight: keeping the source in sight

A photography question-answering learning project with a small, attributed source collection and inspectable evidence.

[Open the hosted app](https://fieldlight.megan373lab.xyz) · [Code](https://github.com/mtm5913/RAG-Research) · [Setup instructions](https://github.com/mtm5913/RAG-Research/blob/main/app/deploy/README.md) · [Technical research record](https://mtm5913.github.io/RAG-Research/overview.html) · [Executed source trace](https://mtm5913.github.io/RAG-Research/source-trace.html)

## Purpose and reader

Help a photographer inspect the source behind suggested guidance rather than accept an unsupported camera-setting recipe. The current collection contains general NPS night-sky and landscape guidance; it does not establish EOS R1-specific procedures.

## My contribution and help received

I chose the photography focus, intended users, initial topics, vector-retrieval direction and preference for free tools. I supplied learning resources and notes, compared an answer's settings with the original article, and identified an irrelevant retrieved passage and confusing source labels. AI prepared implementation, paraphrases and documentation and performed the technical checks labeled AI-executed. This is not a claim of independent implementation or a completed UX participant study.

## Working interaction

A typed question triggers Qdrant retrieval. Groq selects permitted fact IDs; the server validates them and displays a constrained checklist with citation controls. Each passage can be expanded with a link to its original source. Saved-example buttons replay prior outputs and are labeled; they are not live model calls.

[Stored passage → retrieved evidence → supported answer](https://mtm5913.github.io/RAG-Research/source-trace.html) · [Import record](https://github.com/mtm5913/RAG-Research/blob/main/evidence/expanded-source-import-2026-11-14.md)

## Evidence and current limits

The technical record distinguishes actual live requests, local mocked tests and CI. On December 1, a suspended Qdrant cluster initially prevented an answer; after I resumed it, a supported tripod question and an unsupported handheld EOS R1 question passed bounded live checks. These are dated results, not a guarantee of current service availability or every answer's correctness.

[December 1 results and limitations](https://github.com/mtm5913/RAG-Research/blob/main/evidence/build-checks-2026-12-01.md) · [Completed trace issue #2](https://github.com/mtm5913/RAG-Research/issues/2) · [CI runs](https://github.com/mtm5913/RAG-Research/actions)

## What remains in progress

Broader relevance and source-support evaluation, clearer source labels, permission review for Canon material, and an actual UX study with observations, a justified change and a retest. Proposed features and studies are not presented as executed results.

[Return to the portfolio](../portfolio) · [Portfolio checked-release record](../plan#checked-release-december-2-2026)
