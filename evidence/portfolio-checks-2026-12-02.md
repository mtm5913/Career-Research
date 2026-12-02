# Portfolio checked-release audit — December 2, 2026

## Hosted browser observations

- Portfolio URL: https://mtm5913.github.io/Career-Research/portfolio.html . Keyboard Tab from Selected work moved focus to Approach.
- Enter activated Read the research evidence and opened https://mtm5913.github.io/Career-Research/work/spotify.html#interview-excerpt-to-product-implication . Interview excerpt, original annotation, bounded finding, proposal label, and Deltek mapping were present.
- Enter on the linked diary case opened https://mtm5913.github.io/Career-Research/work/diary.html . Group analysis and Megan's eight opportunities were attributed; implementation/validation remained pending.
- At 390 × 844, portfolio/Spotify/diary documents each measured 375px scroll width; no document-level horizontal overflow. Visual screenshots showed readable wrapped content. Browser emulation, not a physical device.
- Featured app https://fieldlight.megan373lab.xyz opened with Live/Qdrant+Groq and two articles/seven passages, without sign-in. No new answer was submitted by this portfolio audit; technical checks belong to the coordinated RAG record.
- Portfolio DOM contained no contact/mailto/LinkedIn route. GitHub profile alone is not counted as a working contact mechanism.

## Initial gaps and supplied evidence

The initial audit found no contact route or IS373 group-system case study. Megan then supplied https://github.com/mtm5913/lecture-to-learning and the contact URL https://www.linkedin.com/in/meganmcneal/ . The latter supersedes an older URL in a previously supplied profile PDF; no private profile details were published.

A read-only shallow clone inspected commit d65d5f996288a7f80511e3d6d8162ccac66d5e57. README Owners and contributions credits Megan's lecture workflow, prior research, combined design direction and approval clarification. The combined-decision and research-notes documents establish provenance and AI assistance. README lists no demo and planned/not-run implementation checks. The new case study preserves that unfinished status and credits Daniel's contributions separately. No group repository changes were made.

LinkedIn guest-browser navigation reached the authentication wall for Megan's supplied profile route. No credentials were entered or message sent; public guest visibility and messaging are not claimed. The portfolio link is labeled with the sign-in limitation.

## Change

Add dedicated Fieldlight and Lecture to Learning case studies, source/code/setup/evidence links, Contact navigation, the supplied LinkedIn route, and a dated checked-release section. AI prepared implementation/documentation; no new peer review, interview, or independent coding claim.

## Version and validation

Build, link and publication results are appended after execution. New case-study routes must be verified on the hosted release before claiming they passed.

## Local production verification

VitePress build passed and 453 internal file/asset references resolved. `git diff --check` passed. Generated HTML contains the explicit `checked-release-december-2-2026` checkpoint ID. The external group Stories and evaluation link was checked against the inspected repository heading. Link tests resolve internal files, not every external URL or fragment.

## New-route local browser verification

Production preview on localhost:4177: keyboard Enter on Contact reached #contact and exposed exactly the supplied LinkedIn URL. Enter on individual and group case-study links opened the correct new headings. Each new case page fit 375px document width at 390px viewport and was visually inspected. The group Documented contributions link opened the pinned GitHub README and exposed the actual owner/contribution table without sign-in. These are local new-route checks; hosted new-route and CI outcomes are not inferred from them.

## Hosted new-route verification and CI outcomes

- Release 28df140 CI build/deployment: [success](https://github.com/mtm5913/Career-Research/actions/runs/46975041201).
- Follow-up 89d06b5 CI build/deployment: [success](https://github.com/mtm5913/Career-Research/actions/runs/46976084563). Both had initially waited in the runner queue; pending was not counted as passed.
- Hosted portfolio exposes Contact, Read the individual case study and Read the group-system case study. Keyboard Enter opened the expected Fieldlight and Lecture to Learning headings on their hosted URLs.
- Hosted Contact section points exactly to https://www.linkedin.com/in/meganmcneal/ and explains the LinkedIn sign-in limitation. The destination's guest authentication wall was checked earlier; no message was sent.
- The new hosted Fieldlight and group case pages preserve their in-progress labels and contribution limits. Source/evidence links were inspected locally; the pinned group contribution README opened publicly without sign-in.
- New case-page 390px readability checks were executed on the local production preview. A later hosted viewport attempt was concurrently reset to 1280px by the shared browser activity; no separate hosted 390px result is claimed for that attempt. Earlier hosted portfolio/Spotify/diary 390px observations remain as recorded above.

This documentation follow-up records already-executed outcomes for the cited versions. Its own later deployment does not turn the missing group demo or a LinkedIn message into completed checks.
