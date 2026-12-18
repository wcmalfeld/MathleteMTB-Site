---
slug: ski-physics-u8-fluids-pressure-and-hydraulics
sport: ski
stage: spec
status: approved
approved_by: owner
previous: lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md
written: 2026-12-17
fixes: review findings I2 (a), N4 and N5 (the spec-level ones), and two A8 feedback lines found while fixing; records the build fixes F1, I1, I2 (b), I3, I4, N1–N3 and N6–N9
approved_on: 2026-12-17
approval_note: 'Approved in chat: "I approve all fixes, including N4 and N5", in answer to "Do you approve the build fixes and Spec Addendum 1? Should the addendum also include N4 and N5?"'
---

# Spec addendum 1: Float, after the review

**Mathlete Ski · Physics · Unit 8: Fluids, Pressure, and Hydraulics** · lab `learning-lab/float/` (id `float`)

> **What this is.** The review (`lesson-specifications/reports/ski-physics-u8-fluids-pressure-and-hydraulics-review.md`, 2026-12-17) rated the lab FAIL. One practice generator printed a rounded ski width. Several findings were about answers appearing on screen before their question. This addendum changes the approved spec where a fix touches Part A, and records the build fixes so the spec and the lab agree.
>
> **What stays the same:** every number, answer key, practice space, final round and pass mark. No real-world claim is added.

## 1. Changes to Part A

### A6, Lesson 3: the air card

- **Before:** the *Advanced* line says "…because water is about 1,000 times denser than the air up here."
- **After:** "…because water is far denser than air."
- **Why:** the card is shown before the water-vs-air prediction. With the number on screen, "1000" is accepted for `ln-ratio` (998, ±1%) and "1 kg/m³" for `ln-air-rho` (1.002). The sentence stays where A7 already has it: in `ln-air-rho`'s solution, and in `ln-write`'s sample, which waits for `ln-ratio`.

### A6, Lesson 4: the Bernoulli card

- **Before:** *Simple:* "where water speeds up, its pressure drops. The slow water in the hose is at high pressure; the jet in the nozzle is at lower pressure."
- **After:** *Simple:* "where water speeds up, its pressure drops." Plain words: "A fluid squeezed into a narrower place speeds up, and the push that speeds it up comes from higher pressure behind it."
- **Why:** the old wording was `sq-bern`'s answer, word for word (review N5). `sq-bern` now applies the idea to the gun's hose and nozzle.

### A7, changed rows

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `bl-chain` | brake-chain | Foundation | choice | The workshop's floor jack works the same way as the blade. Put its chain in order. | the handle pushes the small piston → the pressure rises everywhere in the oil → the ram pushes P × A → the load rises | 1. What does the hand actually move? 2. What does that piston do to the oil? 3. Where is the pressure felt, and what does it push? | The handle drives the small piston; the oil's pressure rises everywhere (Pascal); the ram pushes P × its area; the load rises. The blade's chain is the same, with a pump and two cylinders. | the ram pushes → the pressure rises → the handle moves → the load rises → `chain-order` · the handle pushes the load directly → the oil follows → `chain-order` · the handle pushes the small piston → the ram pushes → the pressure rises only at the small piston → `chain-order` |

**Why `bl-chain` changed (N5):** the chain card states the blade's chain word for word, so the old item could be answered by matching. The skill, `brake-chain`, is now applied to a machine the lesson has already met: the floor jack of the worked example.

**Trap codes and hints (N4).** Same values, a better-fitting code:

| ID | Change |
|---|---|
| `ai-water` | 700 → `multiplied` (was `inverted-conversion`). Hint 2 becomes "Divide the density by 10."; hint 3 becomes "70 ÷ 10, then add a percent sign." |
| `ai-gauge-0` | "1 bar more than the air" → `gauge-for-absolute` (was `same-value`) |
| `kc-ai-3` | 5 → `kpa-for-bar` (was `same-value`), with the feedback "That divides by 100, as if a psi were a bar. 1 psi = 6.895 kPa: ÷ 6.895." |
| `sq-cold-oil`, `kc-sq-2` | "faster" / "thicker oil flows faster" → `thicker-faster` (new code; was `viscosity-is-density`) |
| `ln-air-drop` | Hints become 1. "A change is a difference." 2. "The bigger value minus the smaller." 3. "81.6 − 76.7, in kPa." |

### A8

- **New row:** `thicker-faster`, "Thinks a thicker fluid flows faster", feedback "Thicker means more viscous: more resistance, so less flow for the same push." It goes in the Flow slip group.
- **Air and altitude slips:** the feedback becomes "Less air above, less pressure; over the same height water changes far more than air." It was "…water changes ~1,000 times more than air." A student sees this on a `sea-level` slip in `ln-p-base`, before `ln-ratio`.
- **Buoyancy slips:** the feedback becomes "Buoyant force = ρVg of the fluid; in light powder it's only a small share of a skier's weight." It was "…only about 7% of a skier's weight". A student sees this on a `mass-for-force` slip in `ln-buoy-water`, before `ln-buoy-pct`.

## 2. Build fixes recorded (no Part A change)

| Finding | Fix |
|---|---|
| F1 | "New footprint" sheets print each width exactly (0.115 m, not 0.12 m). `test-float.mjs` now recomputes every practice key from the numbers printed in its prompt. |
| I1 | The knowledge check and independent practice open once the lesson's last guided item is answered (`ai-abs`, `bl-net`, `ln-ice`, `sq-air-snow`). |
| I2 (b) | The gauges card's "about a thousandth of the column" becomes "small next to the column, but it's there". Its example is now a real one: a hydrant 200 m above a pump at a lower resort, 10.4 bar. |
| I3 | The Bernoulli card's example is a school lab's Venturi tube (a closed pipe), not a stream between rocks. |
| I4 | The Pascal card's property "Air in the line squashes…" becomes "Oil hardly squashes, so the push arrives everywhere at once." |
| N1 | The booster example shows 1.74 °C and 274.84, as A6 does. Quantities in solutions and examples carry thousands commas. |
| N2 | "Air = (1 − 90 ÷ 917) × 100 = 90.2%". |
| N3 | The gauge card's air reads "about four-fifths of sea level's 101 kPa at Cinder Peak". |
| N6 | The lab says "Lesson" throughout (the kit's `stageWord`), and card 1 no longer repeats the hook the lesson header shows. |
| N7 | Lesson 4 card 4 shows the model note once. The 20 m/s note stays in B6's three places. |
| N8 | The nozzle bench, damper bench and snow view each have "Describe the drawing in words". |
| N9 | The board's source note: "Makers aren't named in the lab's text: their published figures are cited as 'a maker's data'." |
