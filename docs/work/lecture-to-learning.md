<span class="status">IS373 shared content system · Working synthetic release</span>

# Lecture to Learning

A teacher-controlled workflow for turning an authorized written transcript into exact cited study materials, reviewed publication and a searchable library.

[Open hosted teacher desk](https://lecture.megan373lab.xyz/) · [Prepared reader output](https://lecture.megan373lab.xyz/library/JWLJHSWfASrYsEYtM6ZIuA) · [Group repository](https://github.com/mtm5913/lecture-to-learning)

## My contribution

I selected educational-content publishing, defined the lecture → corrected transcript → learning-material workflow, supplied earlier RAG research, directed the combined design and AI-assisted Build/release preparation, and clarified teacher-controlled approval. AI implemented the code and executed the automated checks; those are not independent coding or test execution claims about me.

I completed a [bounded personal walkthrough on December 6](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/megan-walkthrough-2026-12-06.md): imported and reimported the synthetic source, compared guide wording with passages, approved the draft, opened reader citations and tried a missing title. The output preserved the exact source wording. I expected paraphrasing and identified its absence as a product gap; I did not test a working paraphrase feature.

[Actual member contributions and cross-checks](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/CHECKED-RELEASE.md#actual-member-contributions-and-cross-checks) · [My research contribution](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/research-notes.md)

## Team attribution and design decision

Daniel contributed the searchable-library proposal, learning cards, source/version filters, mobile citation usability, renewed review after source changes and PostgreSQL/pgvector as a candidate. His design contribution is distinct from implementation or a personal integrated-system check.

The combined workflow gives teachers control over approval and keeps source/version evidence beside learning material. A teacher may approve their own lecture; teammates reviewing project work is a separate requirement. The implemented first release uses exact extracts from a short synthetic transcript rather than generated paraphrases, preserving wording while the broader workflow is checked.

[Design provenance](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/combined-decision.md) · [Executed full-context versus keyword comparison](https://github.com/mtm5913/lecture-to-learning/blob/main/evidence/build-alternative.md)

## Working release and evidence

The repository inspected December 6 identifies release `checked-release-2026-12-04`, pinned implementation commit `c66281e9a332b1741dbe861b60dc731e97246b18`. The earlier December 2 portfolio described the historical Plan; it has been updated to reflect the working release.

Working scope: synthetic transcript import and repeat-import detection → six preserved passages → exact cited guide or template questions → teacher-role review/approval → searchable read-only library. Source corrections withdraw affected output until renewed approval.

- [Source fixture](https://github.com/mtm5913/lecture-to-learning/blob/checked-release-2026-12-04/fixtures/lecture-script.md) and [permission manifest](https://github.com/mtm5913/lecture-to-learning/blob/checked-release-2026-12-04/fixtures/source-manifest.json): AI-authored synthetic text, illustrative timestamps, no real lecture recording.
- [Shared Checked release record](https://github.com/mtm5913/lecture-to-learning/blob/main/docs/CHECKED-RELEASE.md): links 13 unit tests, 36 hosted assertions and 36 fresh-checkout assertions. These are the group's recorded automated results, not new portfolio executions.
- [Exact-version setup and code](https://github.com/mtm5913/lecture-to-learning/tree/checked-release-2026-12-04) and [runtime version](https://lecture.megan373lab.xyz/api/version).

## Limits and next work

Audio transcription, generated paraphrases, vector/graph retrieval and institution-managed student authentication are unimplemented. My walkthrough supports a bounded synthetic workflow; it does not establish classroom usefulness or paraphrase accuracy. Daniel’s personal integrated-system check, outside group review and presentation remain pending in the shared record.

This case study documents the current scope and my contribution. The team submission remains in the group review. Future product work should address the paraphrasing expectation with supported-output checks before claiming that capability.

[Portfolio peer issue and fix record](../plan#improve-december-6-2026) · [Return to portfolio](../portfolio)
