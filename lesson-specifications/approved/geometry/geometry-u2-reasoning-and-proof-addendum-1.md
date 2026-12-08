---
slug: geometry-u2-reasoning-and-proof
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-08
approval_note: "Approved in chat: “apply all the fixes, use aluminum”"
previous: lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md
review: lesson-specifications/reports/geometry-u2-reasoning-and-proof-review.md (findings I1, N3)
---

# Spec addendum 1: Center Line, the shop's 2 mm rule and the spelling

> **What this is.** Two wording changes to the approved spec, found in the review, plus one slip in its answer-key script. **No answer, question id, skill or score changes.** Where this addendum and the spec disagree, this addendum wins.

## 1. The 2 mm pass line is the shop's rule, adapted from F8 (review I1)

**The problem.** Park Tool's "under 2mm … within 1mm of center" (F8) is about one gap: a small gap **between the gauge's pointer and the dropout** (Result #1 in the brief's source). The spec applies the same 2 mm line to seat-tube gaps and cites it as "(F8)" or "the 2 mm guide". A student would read that as Park Tool's rule for every gap.

**The change.** These are wording changes only.

- **A4, the 2 mm fact (spec line 103).** It becomes: *For a small gap between the gauge's pointer and the dropout: "(under 2mm), it means a wheel will sit within 1mm of center". Park Tool says to "check with the frame manufacturer for specific tolerances".*
- **A5, the shop's policy.** The pass line becomes **the shop's rule (fictional): under 2 mm at either gap passes, adapted from Park Tool's guide for the gap between the pointer and the dropout (F8)**. The number (under 2 mm) and the policy are unchanged.
- **A5, R4 (F8).** It becomes "If the gap between the pointer and the dropout is under 2 mm, then the wheel will sit within 1 mm of center." Final round C's if-then quote (F8) is worded the same way.
- **A6 Lesson 1, the worked example's pass line.** It becomes: *The pass line, the shop's rule (fictional): under 2 mm at either gap, adapted from Park Tool's guide for the dropout gap (F8). 3 mm isn't under 2 mm, so frame 4 fails.*
- **A7 and A9 wording.**
  - Wherever an option, hint, feedback or solution says "the 2 mm guide" or "the guide", it now says "the shop's 2 mm rule" (or "the shop's rule"), with "(adapted from F8)" where a source is cited.
  - This covers `lr-counter-2`, `lr-detach-2`, `kc-lr-3`, `f-lr-deduce` and the `guide-misread` feedback.
  - The right option and every trap are unchanged.
- **The log's caption.** It names the rule: *the same contacts, or a gap under 2 mm at the seat tube or the dropout (the shop's rule, fictional, adapted from Park Tool's guide for the dropout gap, F8).*

Disclaimer 4 is kept word for word: it already says the 1–2 mm guide is Park Tool's, for its own gauge.

## 2. Spelling: "aluminum" (review N3)

The lab uses the site's spelling, "aluminum", everywhere: the log's materials, the predicates ("is aluminum"), the practice and final logs, and disclaimer 3. **B6 disclaimer 3** therefore now ends:

> Never try to bend a carbon or aluminum frame.

The rest of disclaimer 3 is unchanged. check-site and the lab's unit test enforce the new string. In A10's script and tables, read every "aluminium" as "aluminum"; the material is a label, so no key changes.

## 3. A10 script slip: the gp-solve trap

A10's script checks one `gp-solve` trap as 63.75, which is (135 − 7.5) ÷ 2. A7's trap for `divide-first` is **26.25** (135 ÷ 4 − 7.5), and A7 governs. The lab follows A7. The script only checks that traps differ from the answer, so its result doesn't change.
