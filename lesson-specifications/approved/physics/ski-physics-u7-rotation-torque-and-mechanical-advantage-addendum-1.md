---
slug: ski-physics-u7-rotation-torque-and-mechanical-advantage
sport: ski
stage: spec
status: approved
approved_by: owner
previous: lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage.md
written: 2026-12-17
fixes: review findings F2, F10, F11, F12, F13, N2 and N6 (the spec-level ones), and records the build fixes F1, F3–F9, N1, N3–N5
approved_on: 2026-12-17
approval_note: 'Approved in chat: "I approve all fixes", in answer to "Which fixes do you approve: F1, F3–F9, F11, F13 and N1–N5 as build fixes (F2 done the no-spec-change way), plus a spec addendum for F10, F12 and N6?"'
---

# Spec addendum 1: Spin Theory, after the review

**Mathlete Ski · Physics · Unit 7: Rotation, Torque, and Mechanical Advantage** · lab `learning-lab/spin-theory/` (id `spin-theory`)

> **What this is.** The review (`lesson-specifications/reports/ski-physics-u7-rotation-torque-and-mechanical-advantage-review.md`, 2026-12-17) rated the lab NEEDS REVISION. Most of its findings were about answers appearing on screen too early. This addendum changes the approved spec where the fixes touch Part A's wording or times, and records the build fixes so the spec and the lab agree.
>
> **What stays the same:** every number, answer, trap, misconception code and pass mark. The addendum adds no real-world claims. One workbench line is reworded to quote F5 exactly, and one to say F15's range belongs to one maker.

## 1. Changes to Part A

### A1. Estimated time (F12)

The row "Estimated time" becomes:

| Estimated time | Lesson 1 about 50 minutes, Lesson 2 about 35, Lesson 3 about 65 (with the Drive Sheet), Lesson 4 about 35, Lesson 5 about 50; 20 minutes for the final and 10 for the Spin Sheet: about 4½ hours |

### A6. Lessons (F1–F4, F7, N2)

- **One question at a time (F2).** Within each activity, the guided items appear one at a time: each one opens once the item before it is answered (right, or its solution shown). The order is A7's. So a follow-up that restates the previous answer ("The bullwheel's 2.00 rad/s, in rpm?") is never on screen beside the item that asks for it. A7's prompts stay as they are.
- **Lesson 3 (F1).** "Losses, and choosing a drive" opens once `ld-power-check` is answered.
- **Lesson 5 (F1, F4, F7).** "Claims, and a flip" opens once `in-ke-in` is answered. Its order becomes:
  1. `in-ke-why`
  2. `in-claim`
  3. the study note
  4. `in-f10`
  5. the "Weighing claims" workbench card
  6. the claim cards
  7. the flip card
  8. `in-flip`
  9. `in-flip-ke`
  10. the written answer

  The cards come after the two claim items because their physics paragraphs answer them.
- **Written answers (F3).** A sample response opens only once the student has saved their own answer **and** answered the lesson items whose numbers the sample quotes:

  | Written answer | Items it waits for |
  |---|---|
  | `sc-write` | `sc-rate`, `sc-rpm`, `sc-bull-rpm`, `sc-rope-turn` |
  | `pp-write` | `pp-zero`, `pp-ma` |
  | `ld-write` | `ld-motor-rpm`, `ld-bw-torque`, `ld-motor-t`, `ld-motor-p` |
  | `bl-write` | `bl-po-flat`, `bl-po-20`, `bl-po-30`, `bl-drive` |
  | `in-write` | `in-pull`, `in-noski` |

- **Reveal notes (N2).** These two notes no longer give a later item's result:
  - Lesson 2's note becomes: "Only the part of the push across the pole turns it: F sin θ, where θ is the angle between the pole and the push. Try leaning the pole on the bench."
  - Lesson 3's note ends: "Try it on the bench, and watch the motor's torque bar as you change the ratio."

### A7. Question bank (F10, F11, F13, N6)

**Prompts (F11, N6).** Students never see the spec's own reference codes (A2, A3, A5, A6, A9). Each is replaced with words, and `bl-po-30` drops the Tabletop 3 reference. The rows below replace the A7 rows with the same id. Only the prompt changes; answers, hints, solutions and traps stay as A7 has them.

| id | skill | level | type | prompt | answer | hints | solution | traps |
|---|---|---|---|---|---|---|---|---|
| `sc-rate` | angular-speed | Foundation | quantity | Marlo films the crew’s test skier spinning a 1080 off the big-air kicker. Airtime is 2.0 s (freeskiers’ air time was “just below 2 seconds” in one study, F11). If the whole airtime is spent spinning (a model assumption), what is the average spin rate in rev/s? | 1.50 rev/s | as A7 | as A7 | as A7 |
| `sc-alpha` | angular-acceleration | Foundation | quantity | Sol Varga starts the lift: the bullwheel goes from rest to 2.00 rad/s in 10 s (a model start-up). Its angular acceleration? | 0.200 rad/s² | as A7 | as A7 | as A7 |
| `ld-motor-rpm` | drivetrain | Foundation | quantity | The Park Chair’s gearbox is 75 : 1 (a model ratio). With the bullwheel at 19.1 rpm, how fast does the motor turn? | 1432 rpm | as A7 | as A7 | as A7 |
| `ld-pull` | wheel-torque | Foundation | quantity | The drive delivers 300 kW to the rope (a model demand) at 5.0 m/s. Power = pull difference × speed. The pull difference between the rope’s two sides? | 60.0 kN | as A7 | as A7 | as A7 |
| `bl-po-30` | pitch-over | Challenge | number | On a 30° slope, facing downhill? | 0.237 | as A7 | as A7 | as A7 |
| `in-pull` | angular-momentum | Application | quantity | In the air they pull their arms in: I = 2.25 kg·m². No outside torque acts in the air (a model assumption). New spin rate, in rev/s? | 1.71 rev/s | as A7 | as A7 | as A7 |

The spin practice brief likewise reads "(a model; the whole airtime spent turning)".

**Hints (F10).** Hint 2 is now the substitution and hint 3 the calculation; no hint is only a unit.

| id | hints |
|---|---|
| `kc-sc-2` | 1. v = ωr. 2. ω = 1.5 rad/s and r = 2.0 m. 3. 1.5 × 2.0, in m/s. |
| `kc-sc-3` | 1. α = Δω ÷ Δt. 2. Δω = 3.0 − 0 rad/s and Δt = 6.0 s. 3. 3.0 ÷ 6.0, in rad/s². |
| `kc-pp-1` | 1. τ = rF at right angles. 2. r = 0.50 m and F = 200 N. 3. 0.50 × 200, in N·m. |
| `kc-ld-2` | 1. P = τω. 2. τ = 500 N·m and ω = 100 rad/s. 3. 500 × 100 W, then in kW. |
| `kc-ld-3` | 1. τ = r × ΔT. 2. r = 2.0 m and ΔT = 40 kN. 3. 2.0 × 40, in kN·m. |
| `kc-in-2` | 1. KE = ½Iω². 2. I = 2.0 kg·m² and ω = 3.0 rad/s. 3. ½ × 2.0 × 3.0², in J. |
| `kc-bl-2` | 1. a/g = ℓ ÷ H. 2. ℓ = 0.70 m and H = 1.00 m. 3. 0.70 ÷ 1.00. |
| `bl-po-a` | 1. a = (a/g) × g. 2. a/g = 0.851 and g = 9.8 m/s². 3. 0.851 × 9.8, in m/s². |
| `ld-bw-torque` | 1. τ = rF. 2. r = 2.5 m and F = 60.0 kN. 3. 2.5 × 60.0, in kN·m. |
| `ld-power-check` | 1. P = τω, with τ in N·m and ω in rad/s. 2. τ = 150 000 N·m and ω = 2.00 rad/s. 3. 150 000 × 2.00 W, then in kW. |
| `ld-motor-ideal` | 1. Torque out = torque in × ratio. 2. So torque in = torque out ÷ ratio. 3. 150 000 ÷ 75, in N·m. |
| `in-pair` | 1. Moments of inertia add. 2. The body and two skis: 1.2 + 2 × 0.527. 3. 1.2 + 1.054. |

**Choice feedback (F13).** Each wrong option of the 14 lesson choice items gets its own one-line feedback, naming that option's mistake. The code stays A7's, and the wording is in `logic/questions.js`. Each line says only what the item's hints and solution already say.

## 2. Changes to Part B (build fixes, recorded)

- **B3, balance bench (F5).** The "Slowing" slider reads in words (none, gentle, firm, hard) until `bl-po-flat` is answered, then in g. So no bench prints an asked-for number.
- **B3, Drive Sheet (F6):**
  - Each cell has three hints and a worked solution, computed from the sheet's numbers.
  - A cell's solution can be shown only after two tries or all three hints. The "show all answers" button is gone.
  - A row counts, and fills its bars, only when both cells are right or their solutions have been shown.
- **B5, phone width (F9).** At 640 px and narrower, the wide drawings keep a minimum width (480–600 px) and scroll sideways in their frame, so their labels stay readable.
- **B6, disclaimers (N3, N4).** Placement additions:
  - disclaimer 4 on the final
  - disclaimer 5 in the Spin Sheet's Spin Lab block
  - disclaimer 8 beside the flip card and the Drive Sheet
- **A4/A6, workbench wording (F8, N1, F11):**
  - The inertia card says that skis slowing a spin is the model's result, which agrees with F5.
  - The momentum card quotes F5 exactly.
  - The drive-choice card says "One maker's gearless drives range from 144 to 630 kN·m (F15)".
  - Spec codes are replaced with words.
- **Spin Sheet (N5).** The sources heading reads "Sources".
