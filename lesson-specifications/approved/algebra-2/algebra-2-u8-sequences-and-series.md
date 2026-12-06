---
slug: algebra-2-u8-sequences-and-series
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-05
approval_note: "Approved in chat: “I approve.” (with the drafted choices: Bosch named as context; the training-plan MTB topic hooks replaced with the battery hooks in B1)"
previous: curriculum/mtb-research/algebra-2-u8-sequences-and-series.md
---

# Lesson specification: Cycle Count: The Kestrel Ridge Battery Log

**Mathlete MTB · Algebra 2 · Unit 8: Sequences and Series**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-05 with "I approve" (the recommended concept: e-bike battery range, ageing and lifetime energy).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every number is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Corrections to the brief's numbers** (found when recomputing, A10):
> - **The geometric battery runs 12 blocks, not 11.** With Cₖ = 750(0.98)ᵏ⁻¹ the capacity at the start of block k, the capacity at the start of block 12 is 600.55 Wh, still above the 80% line (600 Wh). It first falls below at block 13 (588.54 Wh). So the battery works 12 blocks, 1,200 cycles, and delivers about **807.3 kWh**, not 747 kWh (747.3 kWh is 11 blocks). The brief's "0.98¹¹ ≈ 0.8007" is the capacity *during* block 12.
> - **The linear comparison model reaches 600 Wh at the start of block 11,** after 10 blocks (1,000 cycles), not "after 11 blocks". It works 10 blocks and delivers 682.5 kWh.
>
> The rule used throughout: **a block runs only if its starting capacity is above 80% of the original** (A4: end of life is 80%).
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Bosch is named as context.** It's named as the source of the 80%/1,000-cycle figure and the ageing definitions, as the brief's disclaimer 2 words it. This answers the brief's open question 3 with its first option. The alternative is "one major e-bike system maker's published figure", with the link in the sources.
> - **Decimal answers have stated tolerances.** Geometric values (0.98¹²…) are too large for the kit's whole-number fractions, so they're computed in floating point and checked against exact rational arithmetic in the tests, as in the Suspension & Systems Lab (B2).
> - **The topic hooks:** the current MTB hooks for Arithmetic Sequences, Geometric Sequences and Series describe training plans ("Adding 2 minutes of riding each training day…", "Increasing weekly distance by 10% each week…", "Total distance across a training plan…"). The MTB limits forbid training advice, so the recommendation is to replace them with battery hooks (B1). The owner decides at Gate B.
> - **The final has 12 items, three per lesson,** and covers all 13 skills. It passes at 10 of 12 right on the first try.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Algebra 2 (`alg2`) |
| Unit | 8: Sequences and Series |
| Lessons | 1. Arithmetic Sequences (`alg2.arithmetic-sequences`) · 2. Geometric Sequences (`alg2.geometric-sequences`) · 3. Series (`alg2.series`) · 4. Summation Notation (`alg2.summation-notation`) |
| Module name | **Cycle Count: The Kestrel Ridge Battery Log** (short name **Cycle Count**). Lab id `cycle-count`. No lab, activity or spec uses the name or id (checked in `curriculum/lesson-library/`, `content/`, `learning-lab/` and `lesson-specifications/`, 2026-12-05; one older Algebra 2 spec uses "cycle count" as ordinary words, not as a name). A web search found no bike or e-bike company called Cycle Count, and no tour company called Kestrel Ridge. |
| Student role | Battery technician for Kestrel Ridge eMTB Tours (fictional), a guided e-mountain-bike tour company. They keep the fleet's battery log: range per lap, capacity fade over hundreds of charges, and lifetime energy. |
| Fictional character | Jo Okafor, fleet manager (fictional), who sends the briefs |
| Estimated time | 35 minutes per lesson (4 lessons), 20 minutes for the final, 10 for the Battery Life Card: about 2¾ hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels the Algebra 2 labs use) |

## A2. Standards and learning objectives

The standards were confirmed on the official Common Core site on 2026-12-05, on the HSF-IF, HSF-BF, HSF-LE and HSA-SSE pages:
- **HSF-IF.A.3:** "Recognize that sequences are functions, sometimes defined recursively, whose domain is a subset of the integers."
- **HSF-BF.A.2:** "Write arithmetic and geometric sequences both recursively and with an explicit formula, use them to model situations, and translate between the two forms."
- **HSF-LE.A.1** (a, b, c): distinguish linear and exponential situations: equal differences versus equal factors over equal intervals; a constant rate versus a constant percent rate.
- **HSF-LE.A.2:** "Construct linear and exponential functions, including arithmetic and geometric sequences…"
- **HSA-SSE.B.4:** "Derive the formula for the sum of a finite geometric series (when the common ratio is not 1), and use the formula to solve problems."

Common Core has **no standard for arithmetic series, infinite geometric series or sigma notation**. Those rows say "no Common Core standard", with HSA-SSE.B.4 as related, rather than guessing a code.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `alg2.arithmetic-sequences.common-difference` | I can find how much the battery's energy changes each lap (the common difference) and predict the next readings. | [HSF-IF.A.3](https://www.thecorestandards.org/Math/Content/HSF/IF/); [HSF-LE.A.1.a, A.1.b](https://www.thecorestandards.org/Math/Content/HSF/LE/) |
| 1 | `alg2.arithmetic-sequences.explicit-rule` | I can write the explicit rule aₙ = a₁ + (n − 1)d for the energy left after lap n, and use it to find any lap's reading. | [HSF-BF.A.2](https://www.thecorestandards.org/Math/Content/HSF/BF/); [HSF-LE.A.2](https://www.thecorestandards.org/Math/Content/HSF/LE/) |
| 1 | `alg2.arithmetic-sequences.recursive-rule` | I can write the battery's readings as a recursive rule: a first term and what each lap does to the last reading. | [HSF-BF.A.2](https://www.thecorestandards.org/Math/Content/HSF/BF/); [HSF-IF.A.3](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 2 | `alg2.geometric-sequences.common-ratio` | I can find the fraction of capacity a battery keeps every 100 charges (the common ratio) and predict the next value. | [HSF-LE.A.1.c](https://www.thecorestandards.org/Math/Content/HSF/LE/) |
| 2 | `alg2.geometric-sequences.geometric-rule` | I can write the capacity of block k as Cₖ = C₁rᵏ⁻¹, and use it for any block. | [HSF-BF.A.2](https://www.thecorestandards.org/Math/Content/HSF/BF/); [HSF-LE.A.2](https://www.thecorestandards.org/Math/Content/HSF/LE/) |
| 2 | `alg2.geometric-sequences.arith-or-geom` | I can tell whether a battery log is arithmetic (same Wh lost), geometric (same percentage kept) or neither. | [HSF-LE.A.1](https://www.thecorestandards.org/Math/Content/HSF/LE/) (a, b, c) |
| 2 | `alg2.geometric-sequences.recursive-geometric` | I can write capacity fade as a recursive rule: Cₖ = r · Cₖ₋₁. | [HSF-BF.A.2](https://www.thecorestandards.org/Math/Content/HSF/BF/); [HSF-IF.A.3](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 3 | `alg2.series.arithmetic-series` | I can add an arithmetic series, like the energy to recharge the whole fleet tonight, with n(a₁ + aₙ)/2. | No Common Core standard; related: [HSA-SSE.B.4](https://www.thecorestandards.org/Math/Content/HSA/SSE/) |
| 3 | `alg2.series.geometric-series` | I can add a finite geometric series, like the energy a battery delivers over its working life, with a₁(1 − rⁿ)/(1 − r). | [HSA-SSE.B.4](https://www.thecorestandards.org/Math/Content/HSA/SSE/) |
| 3 | `alg2.series.infinite-geometric` | I can decide whether an infinite geometric series has a sum (|r| < 1), find it with a₁/(1 − r), and explain why it's only a ceiling. | No Common Core standard; related: [HSA-SSE.B.4](https://www.thecorestandards.org/Math/Content/HSA/SSE/) |
| 4 | `alg2.summation-notation.read-sigma` | I can expand and evaluate a sum written in Σ notation, and count its terms. | No Common Core standard; related: [HSA-SSE.B.4](https://www.thecorestandards.org/Math/Content/HSA/SSE/) |
| 4 | `alg2.summation-notation.write-sigma` | I can write the fleet's totals in Σ notation: the term and its limits. | No Common Core standard |
| 4 | `alg2.summation-notation.sigma-properties` | I can use the properties of sums (Σc = nc, Σca = cΣa, Σ(a + b) = Σa + Σb, Σk = n(n + 1)/2) to evaluate them quickly. | No Common Core standard |

All 13 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Cycle Count helps a student who lacks it |
|---|---|---|
| Linear functions: slope as a constant rate, y = mx + b | Algebra 1 Units 3–4 (Map the Line, Frame the Line); Algebra 2 Functions (Ride Systems Lab) | Lesson 1's workbench shows aₙ = 750 − 45n beside y = 750 − 45x: the common difference is the slope. |
| Function notation, domain as whole numbers | Algebra 1 Unit 4; Algebra 2 `alg2.function-notation` | Lesson 1 says plainly that n counts laps (1, 2, 3…), so the domain is whole numbers. |
| Exponential decay, y = a·bˣ with 0 < b < 1, percent kept vs percent lost | Algebra 2 Exponential Functions (Suspension & Systems Lab) | Lesson 2's workbench recaps "keeps 98% = multiply by 0.98", with a link to the Suspension & Systems Lab. |
| Exponent rules and order of operations (0.98ᵏ⁻¹ is a power, not a product) | Algebra 1 Exponents (Project Evolve) | The `power-as-product` trap explains it, and hint 2 of the rule questions shows the power written out for k = 3. |
| Rounding to one decimal place; percentages | Earlier grades | Every rounded answer states its precision ("to the nearest 0.1 Wh") and the tolerance accepts it. |
| Solving a linear inequality | Algebra 1 Unit 2 | The reserve question's hints set up 750 − 45n ≥ 150 step by step. |

## A4. Real-world sport context

**The scenario.** Kestrel Ridge eMTB Tours (fictional) runs guided e-mountain-bike tours on a fictional loop. Jo Okafor, the fleet manager (fictional), has hired the student as battery technician. Jo's questions:
- **Today:** how many laps of the loop can a guest ride before the battery reaches the reserve the guides keep?
- **This season:** how much capacity will a battery keep as it's charged hundreds of times?
- **Over its life:** how much energy can one battery ever deliver, and what's the most it could deliver in theory?
- **The paperwork:** write every total in Σ notation for the fleet log.

The student finishes with the **Battery Life Card** (A9).

**What's real (from the brief):**
- **Wh is the unit of range.** Bosch eBike Systems' battery guide: "The amount of energy that can be stored, stated in watt hours (Wh), is the actual working capacity of the battery and is relevant for the achievable range." (F4)
- **Real batteries come in sizes like these.** Bosch lists batteries of approx. 400, 500, 540, 600, 625, 720, 750 and 800 Wh (F7). The lab's batteries use these sizes but are fictional, never Bosch products.
- **Range varies.** "The range of Bosch batteries depends on numerous different factors": the rider, the support mode, the drive unit and battery, temperature, wind and riding surface (F5).
- **Capacity fades.** Bosch states that "With our smart system batteries, eBikers still have 80% of the original battery capacity available after 1,000 charging cycles" (F1). That figure comes from "laboratory measurements over 1000 charging cycles at 80 % discharge and 25 °C ambient temperature". It "relates only to cyclical ageing and not to calendar ageing", and "A precise service life cannot be predicted" (F2).
- **Two kinds of ageing.** Calendar ageing happens "even when not in use… due to chemical reactions in the battery cells". Cyclical ageing "is caused by charging and discharging processes" (F3).
- **80% is a common end-of-life line.** A National Renewable Energy Laboratory study of home storage batteries treats "end-of-life (EOL) condition" as "80% remaining capacity" (F6). It's used here only for that convention.
- **The career** (brief §8): bicycle repairers "Repair and service bicycles", with sample titles including "Bicycle Mechanic" and "Bicycle Service Technician" (O*NET 49-3091.00). The O*NET page doesn't mention e-bike batteries, so the lab doesn't claim it does.

**Modeling assumptions (from the brief):**
- **A1.** On the tour loop, at one support mode, the battery uses the same energy every lap: **45 Wh per lap** for the guest bikes' 750 Wh battery. Real use varies (F5).
- **A2.** Capacity keeps the same fraction in every block of 100 charging cycles: **r = 0.98.** After 1,000 cycles that gives 0.98¹⁰ ≈ 81.7%, close to Bosch's published "80% after 1,000 cycles" (F1). Real fade isn't exactly geometric (F2, F3).
- **A3.** Each block of 100 cycles delivers 100 × that block's capacity. This ignores partial charges and the fade within a block.
- **A4.** End of life is 80% of the original capacity (F1, F6). A block runs only if its starting capacity is above 80%.
- **A5.** The infinite series is a mathematical ceiling, not a prediction (F2, F3, F6).

**Fictional elements:**
- Kestrel Ridge eMTB Tours, its loop, its guides, its fleet and Jo Okafor
- every battery in the lab, including the 750 Wh guest battery and the 625 Wh guide battery (realistic sizes, F7)
- every lap reading, every capacity log and every dataset, labelled "fictional classroom data"
- the comparison linear-fade model (15 Wh per block)
- the Battery Life Card

Real organizations (Bosch eBike Systems, the National Renewable Energy Laboratory, O*NET) are named only as sources.

**Disclaimers (word for word; 1–4 from the brief §10, 5 is the site's standard line):**
1. "The battery, the tour company and every number in this lab are fictional classroom data. Real e-bike range depends on the rider, the support mode, the bike, temperature, wind and surface."
2. "The capacity models are simplified. Real batteries don't lose exactly the same percentage every 100 charges, and they also age with time, even when not used. Bosch's published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer's, not a rule for every battery."
3. "This lab isn't battery-care, charging or riding advice. Follow your battery manufacturer's instructions."
4. "The infinite total is a mathematical ceiling. No real battery reaches it: batteries are usually retired at about 80% of their original capacity."
5. "Real companies are mentioned as context only. Mathlete isn't affiliated with them."

## A5. The central model

**Lap by lap (arithmetic; A1).** The guest battery holds 750 Wh full and uses 45 Wh per lap. Let aₙ be the energy left after lap n:
- aₙ = 705 − 45(n − 1) = 750 − 45n, for n = 1, 2, 3, … (a₁ = 705, d = −45)
- recursively: a₁ = 705, aₙ = aₙ₋₁ − 45
- the readings: 705, 660, 615, 570, 525, 480, …; a₁₀ = 300
- **the reserve:** the guides keep 20% (150 Wh). 750 − 45n ≥ 150 gives n ≤ 13.33, so **13 laps** (a₁₃ = 165 Wh; a 14th lap would leave 120 Wh)
- **the guide's bike:** 625 Wh, 40 Wh per lap: bₙ = 585 − 40(n − 1) = 625 − 40n; b₁₀ = 225

**Block by block (geometric; A2, A3).** Let Cₖ be the capacity at the start of block k (after 100(k − 1) cycles):
- Cₖ = 750(0.98)ᵏ⁻¹; recursively C₁ = 750, Cₖ = 0.98 · Cₖ₋₁

| Block k | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cₖ (Wh, to 0.1) | 750 | 735 | 720.3 | 705.9 | 691.8 | 677.9 | 664.4 | 651.1 | 638.1 | 625.3 | 612.8 | 600.5 | 588.5 |
| Linear model 750 − 15(k − 1) | 750 | 735 | 720 | 705 | 690 | 675 | 660 | 645 | 630 | 615 | 600 | 585 | 570 |

- **After 1,000 cycles** (the start of block 11): 612.8 Wh, 81.7% of the original, near Bosch's 80% (F1).
- **End of life (A4):** C₁₂ = 600.55 > 600 but C₁₃ = 588.54, so the battery runs **12 blocks (1,200 cycles)**. The linear model hits 600 exactly at block 11, so it runs 10 blocks.
- **Losses per block:** geometric 15, 14.7, 14.41, … (they shrink); linear 15 every block.

**Totals (series):**
- **Tonight's recharge (arithmetic series):** eight guest bikes came back after 1, 2, …, 8 laps. Refilling them takes 45 + 90 + … + 360 = 8(45 + 360)/2 = **1,620 Wh**.
- **Linear-model lifetime (arithmetic series):** 10 blocks of 100 × (750, 735, …, 615) Wh = 10(75,000 + 61,500)/2 = **682,500 Wh = 682.5 kWh**.
- **Geometric lifetime (finite geometric series):** block k delivers 75,000(0.98)ᵏ⁻¹ Wh. To end of life: S₁₂ = 75,000(1 − 0.98¹²)/(1 − 0.98) ≈ **807,312 Wh ≈ 807.3 kWh**. The first 10 blocks: ≈ 686.0 kWh.
- **The ceiling (infinite geometric series; A5):** S∞ = 75,000/(1 − 0.98) = **3,750,000 Wh = 3,750 kWh**. The battery's real working life delivers 1 − 0.98¹² ≈ **21.5%** of it.
- **In Σ notation:** Σ_{k=1}^{8} 45k = 1,620; Σ_{k=1}^{10} 100(750 − 15(k − 1)) = 682,500; Σ_{k=1}^{12} 75,000(0.98)^(k−1) ≈ 807,312; Σ_{k=1}^{∞} 75,000(0.98)^(k−1) = 3,750,000; Σ_{k=1}^{12} 100 = 1,200 cycles.

**What's physically meaningful:**
- n and k are whole numbers from 1.
- Energy readings stay between the reserve and the full charge in every question.
- Capacities are positive and shrink.
- Lifetime totals count only blocks before end of life, except the ceiling, which is labelled as never reached (disclaimer 4).

## A6. Lessons: progressive teaching sequence

### Lesson 1: Lap by Lap (`alg2.arithmetic-sequences`)

1. **Hook:** Jo: "A guest's battery reads 705 Wh after the first lap and 660 after the second. The guides turn back at 150 Wh. How many laps can they plan?"
2. **Objectives:** `common-difference`, `explicit-rule`, `recursive-rule`.
3. **Concepts and explanations:**
   - **Arithmetic sequence.**
     - *Simple:* a list where you add the same number each time, the common difference d. The battery loses 45 Wh a lap, so d = −45.
     - *Advanced:* d = aₙ − aₙ₋₁ for every n. An arithmetic sequence is a linear function on the whole numbers: aₙ = 750 − 45n has slope −45.
     - *Common errors:* the sign of d (a loss is negative); taking a reading for the difference.
   - **The explicit rule.**
     - *Simple:* aₙ = a₁ + (n − 1)d jumps straight to any lap: a₁₀ = 705 + 9(−45) = 300.
     - *Advanced:* the (n − 1) counts the steps after the first term. Writing it from the full battery instead (a₀ = 750) gives the same line, 750 − 45n.
     - *Common error:* aₙ = a₁ + nd, one step too many (`index-shift`).
   - **The recursive rule.**
     - *Simple:* start at a₁ = 705, and each lap take 45 from the last reading: aₙ = aₙ₋₁ − 45.
     - *Advanced:* a recursive rule needs a first term and a step. It's how the bike's display updates, but it reaches lap 10 only through laps 1–9.
     - *Common error:* giving the explicit rule when the recursive one is asked for.
4. **Predict first:** "The battery starts at 750 Wh and uses 45 Wh a lap. The guides keep 150 Wh in reserve. How many full laps?" (16 / 13 / 10 / 5.) It's revealed by the lap planner.
5. **Worked example:** the reserve.
   - **The rule:** after n laps, 750 − 45n Wh are left.
   - **The reserve:** 750 − 45n ≥ 150, so 45n ≤ 600, so n ≤ 13.33.
   - **Whole laps:** n = 13 leaves 165 Wh; n = 14 would leave 120 Wh, below the reserve.
   - **In context:** plan 13 laps. Rounding 13.33 up to 14 would break the reserve. This is a fictional loop with a constant use per lap (A1); real range varies (F5, disclaimer 1).
6. **Interactive activity: the lap planner.**
   - The student picks a battery size (500, 625 or 750 Wh, F7) and the Wh per lap (30–60, in steps of 5), and steps through laps.
   - Live: a gauge, the readings table with each difference, the reserve line at 20%, the explicit and recursive rules, and the number of laps before the reserve.
   - **Discovery:** the difference is the same every lap, and the explicit rule's (n − 1) counts the steps after lap 1.
7. **Guided practice:** `ar-diff`, `ar-next`, `ar-explicit`, `ar-a10`, `ar-reserve`, `ar-recursive`, `ar-guide-diff`, `ar-guide-rule`, `ar-guide-lap`, `ar-two-terms-d`, `ar-two-terms-a1`, `ar-recursive-write`, `ar-meaning` (A7).
8. **Knowledge check:** `kc-ar-1`, `kc-ar-2`, `kc-ar-3`.
9. **Independent practice: "New lap sheet".**
   - **`p-ar-term`:** a battery from F7's sizes, d from 20 to 60 Wh per lap (steps of 5), lap n from 2 to 12, keeping the reading at or above 20%. Asks for the energy left after lap n.
   - **`p-ar-laps`:** the same battery and d. Asks how many full laps before the reading would drop below 20%.
10. **Completion:** badge **Lap Planner**.

### Lesson 2: Hundreds of Charges (`alg2.geometric-sequences`)

1. **Hook:** Jo: "Bosch says its batteries still have about 80% of their capacity after 1,000 charging cycles, under lab conditions (F1, F2). Our log shows our fictional 750 Wh battery at 735 Wh after 100 cycles. What will it hold after 1,000? And when do we retire it?"
2. **Objectives:** `common-ratio`, `geometric-rule`, `arith-or-geom`, `recursive-geometric`.
3. **Concepts and explanations:**
   - **Geometric sequence.**
     - *Simple:* a list where you multiply by the same number each time, the common ratio r. Keeping 98% each block means r = 0.98.
     - *Advanced:* r = Cₖ ÷ Cₖ₋₁ for every k. With 0 < r < 1 the terms shrink, and each loss is smaller than the last: 15, 14.7, 14.41 Wh…
     - *Common errors:* taking the difference (−15) for the ratio; using the loss (0.02) instead of what's kept (0.98).
   - **The explicit rule.**
     - *Simple:* Cₖ = C₁rᵏ⁻¹: C₁₁ = 750(0.98)¹⁰ ≈ 612.8 Wh.
     - *Advanced:* the exponent k − 1 counts the multiplications after the first term. Cₖ is an exponential function on the whole numbers.
     - *Common errors:* rᵏ instead of rᵏ⁻¹ (`index-shift`); 0.98(k − 1) instead of 0.98ᵏ⁻¹ (`power-as-product`).
   - **The recursive rule.** C₁ = 750, Cₖ = 0.98 · Cₖ₋₁.
   - **Arithmetic, geometric or neither.**
     - *Simple:* check the differences; if they're all equal, it's arithmetic. Then check the ratios; if they're all equal, it's geometric. Otherwise it's neither.
     - *Advanced:* "same Wh lost each block" is linear; "same percentage kept each block" is exponential (HSF-LE.A.1). The two can start the same (both lose 15 Wh in block 1) and then drift apart.
     - *Common error:* calling a sequence geometric because it goes down.
   - **Honesty:** real fade isn't exactly either model (disclaimer 2). Calendar ageing happens even when the battery isn't used (F3).
4. **Predict first:** "Two models both lose 15 Wh in the first 100 cycles. One loses 15 Wh every block; the other keeps 98% every block. After 1,000 cycles, which battery holds more?" (The linear one / The geometric one / They're the same.) It's revealed by the fade bench.
5. **Worked example:** 1,000 cycles.
   - **Which term:** 1,000 cycles is 10 blocks, so it's the start of block 11: k = 11.
   - **The rule:** C₁₁ = 750(0.98)¹⁰ = 750 × 0.81707… ≈ 612.8 Wh.
   - **As a percentage:** 612.8 ÷ 750 ≈ 81.7% of the original.
   - **In context:** that's close to Bosch's published 80% after 1,000 cycles (F1). The model's r = 0.98 was chosen to match it, which is why it's a model, not data (A2, disclaimer 2).
6. **Interactive activity: the fade bench.**
   - A blocks slider (0–15 blocks of 100 cycles) and a "keeps per block" control (0.96–0.99) for the geometric model; a "loses per block" control (10–20 Wh) for the linear model.
   - Live: both models on one chart, with the 80% line; a table with each term's difference and ratio; the end-of-life block for each model.
   - **Discovery:** the geometric model's losses shrink, so it stays above 80% for two blocks longer than the linear one with the same first loss.
7. **Guided practice:** `ge-ratio`, `ge-next`, `ge-rule`, `ge-1000`, `ge-percent`, `ge-recursive`, `ge-recursive-write`, `ge-eol`, `ag-linear`, `ag-geom`, `ag-neither`, `ag-compare`, `ag-slows`, `ge-meaning` (A7).
8. **Knowledge check:** `kc-ge-1`, `kc-ge-2`, `kc-ge-3`.
9. **Independent practice: "New fade sheet".**
   - **`p-ge-term`:** a battery from F7's sizes, r from {0.96, 0.97, 0.98}, k from 2 to 8. Asks for Cₖ to the nearest 0.1 Wh.
   - **`p-ge-type`:** four readings that are arithmetic (d from 10 to 30), geometric (r from {0.96, 0.97, 0.98}, shown to 2 decimal places) or neither (differences d, 2d, 3d). Asks which.
10. **Completion:** badge **Fade Tracker**.

### Lesson 3: Lifetime Energy (`alg2.series`)

1. **Hook:** Jo: "Eight guest bikes came back tonight after 1 to 8 laps. How much energy will recharging them take? And over its whole working life, how much energy can one battery ever deliver?"
2. **Objectives:** `arithmetic-series`, `geometric-series`, `infinite-geometric`.
3. **Concepts and explanations:**
   - **Series.**
     - *Simple:* a series is the sum of a sequence's terms. Sₙ is the sum of the first n terms.
     - *Advanced:* Sₙ = Sₙ₋₁ + aₙ: the running total.
   - **Arithmetic series.**
     - *Simple:* Sₙ = n(a₁ + aₙ)/2: pair the first and last, the second and second-last…, and every pair has the same total.
     - *Advanced:* Sₙ = n(2a₁ + (n − 1)d)/2. Recharging bikes that did 1 to 8 laps: 8(45 + 360)/2 = 1,620 Wh.
     - *Common errors:* counting the terms wrong (10 terms from 750 down to 615 in steps of 15: (615 − 750) ÷ (−15) + 1); using only the last term; forgetting to halve.
   - **Finite geometric series.**
     - *Simple:* Sₙ = a₁(1 − rⁿ)/(1 − r).
     - *Advanced:* the formula comes from subtracting rSₙ from Sₙ, so every middle term cancels (HSA-SSE.B.4). Block k delivers 100 × Cₖ Wh (A3), so a₁ = 75,000 Wh and S₁₂ ≈ 807,312 Wh.
     - *Common errors:* using n − 1 terms; a₁ = 750 instead of 75,000 (one charge, not 100); dividing by r instead of 1 − r.
   - **Infinite geometric series.**
     - *Simple:* if |r| < 1, the sum gets closer and closer to S∞ = a₁/(1 − r). If |r| ≥ 1, there's no sum.
     - *Advanced:* rⁿ → 0 when |r| < 1, so Sₙ → a₁/(1 − r). 75,000/0.02 = 3,750,000 Wh.
     - *Common errors:* "infinitely many terms means an infinite sum"; dividing by r.
   - **The ceiling is not a forecast** (A5, disclaimer 4). Real batteries are retired at about 80% (F6) and also age with time (F3). The working life delivers 1 − 0.98¹² ≈ 21.5% of the ceiling.
4. **Predict first:** "Suppose the battery kept fading by 2% every 100 cycles forever, and was never retired. Would the total energy it delivers be infinite?" (Yes, it goes on forever / No, it has a limit / It depends on the rider.) It's revealed by the lifetime meter.
5. **Worked example:** the working life.
   - **The terms:** block k delivers 100 × 750(0.98)ᵏ⁻¹ = 75,000(0.98)ᵏ⁻¹ Wh, so a₁ = 75,000 and r = 0.98.
   - **How many:** 12 blocks before end of life (Lesson 2's `ge-eol`).
   - **The formula:** S₁₂ = 75,000(1 − 0.98¹²)/(1 − 0.98) = 75,000 × 0.21528… ÷ 0.02 ≈ 807,312 Wh ≈ 807.3 kWh.
   - **In context:** about 807 kWh over 1,200 cycles, in this fictional model (A2–A4). The linear model's 682.5 kWh is 124.8 kWh less, because its battery is retired two blocks sooner.
6. **Interactive activity: the lifetime meter and the recharge tally.**
   - **The recharge tally:** a row of bikes (2–12) with 1, 2, 3… laps. It shows the energy each needs, and a "pair them up" view (first + last…) that shows n(a₁ + aₙ)/2.
   - **The lifetime meter:** block energies stacked into a running total (the partial sums), with the end-of-life marker and the ceiling line S∞. A "keep going past 80%" switch continues the partial sums toward the ceiling, greyed and labelled with disclaimer 4. A model switch compares the linear lifetime.
   - **Discovery:** the partial sums level off below a ceiling when |r| < 1, and the real battery stops far short of it.
7. **Guided practice:** `se-recharge`, `se-lin-terms`, `se-lin-life`, `se-geo-parts`, `se-geo-10`, `se-geo-life`, `se-converge`, `se-infinite`, `se-ceiling`, `se-which-sum`, `se-share`, `se-compare`, then the written answer `se-explain` (A7).
8. **Knowledge check:** `kc-se-1`, `kc-se-2`, `kc-se-3`.
9. **Independent practice: "New totals sheet".**
   - **`p-se-arith`:** m bikes (4 to 12) that did 1 to m laps at d Wh per lap (20 to 60, steps of 5). Asks for the recharge total.
   - **`p-se-geo`:** a battery from F7's sizes, r from {0.96, 0.97, 0.98}, the first N blocks (3 to 10). Asks for the energy delivered, in kWh to the nearest 0.1.
10. **Completion:** badge **Lifetime Analyst**.

### Lesson 4: The Fleet Log (`alg2.summation-notation`)

1. **Hook:** Jo: "The fleet log needs every total on one line. Write them in Σ notation, and check them quickly."
2. **Objectives:** `read-sigma`, `write-sigma`, `sigma-properties`.
3. **Concepts and explanations:**
   - **Reading Σ.**
     - *Simple:* Σ_{k=1}^{4} 45k means "put k = 1, 2, 3, 4 into 45k and add": 45 + 90 + 135 + 180 = 450.
     - *Advanced:* the index k is a placeholder; Σ_{k=m}^{n} has n − m + 1 terms.
     - *Common errors:* ignoring the index (45 × 4); adding the index (45 + 46 + …); counting n − m terms.
   - **Writing Σ.**
     - *Simple:* find the term as a rule in k, then the first and last k.
     - *Advanced:* the same sum can be written with other limits (k from 0 to 7 with 45(k + 1)). The lab fixes the lower limit in each prompt so one term is right.
   - **The properties.**
     - Σ_{k=1}^{n} c = nc (Σ_{k=1}^{12} 100 = 1,200 cycles)
     - Σ ca = cΣa (Σ 45k = 45Σk)
     - Σ(a + b) = Σa + Σb
     - Σ_{k=1}^{n} k = n(n + 1)/2
     - *Advanced:* Σ_{k=1}^{13}(750 − 45k) = 750(13) − 45(91) = 5,655.
     - *Common errors:* adding a constant once instead of n times; Σab = ΣaΣb.
4. **Predict first:** "Is Σ_{k=1}^{8} 45k the same as 45 × Σ_{k=1}^{8} k?" (Yes / No / Only for 8 terms.) It's revealed by the sigma builder.
5. **Worked example:** tonight's recharge in Σ.
   - **The term:** the bike that did k laps needs 45k Wh.
   - **The limits:** k = 1 to 8.
   - **The sum:** Σ_{k=1}^{8} 45k = 45 Σ_{k=1}^{8} k = 45 × 8 × 9/2 = 45 × 36 = 1,620 Wh, the same as Lesson 3's pairing.
   - **In context:** one line for the fleet log.
6. **Interactive activity: the sigma builder.**
   - The student chooses a term shape (a + dk, or c·rᵏ⁻¹), its numbers, and the lower and upper limits.
   - Live: the expanded terms, the number of terms, the total, and a "properties" panel that splits the sum (Σa + Σdk = na + dΣk).
   - Presets: tonight's recharge, the linear lifetime, the geometric lifetime, the cycle count (Σ 100).
   - **Discovery:** the properties give the same total as adding term by term, with far less work.
7. **Guided practice:** `sg-expand`, `sg-value`, `sg-count`, `sg-constant`, `sg-write-term`, `sg-write-limits`, `sg-write-geo`, `sg-read-life`, `sg-prop-const`, `sg-sumk`, `sg-split`, `sg-infinite` (A7).
8. **Knowledge check:** `kc-sg-1`, `kc-sg-2`, `kc-sg-3`.
9. **Independent practice: "New log sheet".**
   - **`p-sg-eval`:** Σ_{k=1}^{n}(a + bk), with a from 2 to 9, b from 2 to 6 and n from 5 to 12. Asks for the value.
   - **`p-sg-count`:** Σ_{k=m}^{n}, with m from 2 to 6 and n from m + 3 to m + 15. Asks for the number of terms.
10. **Completion:** badge **Sigma Scribe**.

## A7. Question bank (every question)

**Formats:**
- Types follow `teaching-framework.md` §4.
- "Choice" lists the right option first in this table only. In the lab, options are shuffled (B7).
- **Numbers:** exact whole numbers, unless the prompt says to round.
  - Rounded answers state their precision, and the tolerance in A10 accepts it.
  - Wh values round to 0.1 Wh, and kWh values to 0.1 kWh.
  - Ratios accept the decimal or the fraction (0.98 or 49/50).
- **Expressions:** typed algebra in n (Lesson 1) or k (Lessons 2 and 4). Any equivalent form is accepted, e.g. 750 − 45n for 705 − 45(n − 1).
- **Recursive rules:** asked as a choice, or as two fields (the first term, and the number added or the multiplier).

**Skills** use the short ids of A2.

### Lesson 1: Lap by Lap

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `ar-diff` | common-difference | Beginner | number | A guest bike's readings (fictional): 750 (full), 705, 660, 615, 570 Wh after laps 1–4. The common difference? | −45 | −45 | 1. Subtract each reading from the next. 2. 705 − 750. 3. A loss is negative. | 705 − 750 = 660 − 705 = … = −45 Wh per lap. | 45 → `diff-sign` → "The energy goes down, so d is negative: −45." · 705 → `term-not-diff` → "That's a reading. The difference is how much it changes." |
| `ar-next` | common-difference | Beginner | fields (lap 5, lap 6) | The next two readings? | 525, 480 | — | 1. Add d to the last reading. 2. 570 + (−45). 3. Then again. | 570 − 45 = 525; 525 − 45 = 480. | 615, 660 (each field) → `diff-sign` → "Each lap takes 45 away." |
| `ar-explicit` | explicit-rule | Intermediate | expression (n) | Write aₙ, the energy left after lap n (a₁ = 705). | 705 − 45(n − 1) | 750 − 45n, −45n + 750, any equivalent | 1. aₙ = a₁ + (n − 1)d. 2. a₁ = 705, d = −45. 3. 705 + (n − 1)(−45). | aₙ = 705 − 45(n − 1) = 750 − 45n. | 705 − 45n → `index-shift` → "That's one lap too many: after lap 1, n − 1 = 0 steps." · 750 + 45n, 705 + 45(n − 1), 45n − 750 → `diff-sign` → "The battery loses energy: d = −45." |
| `ar-a10` | explicit-rule | Beginner | number | Energy left after lap 10? | 300 | 300 | 1. Use your rule with n = 10. 2. 750 − 45(10). 3. 750 − 450. | a₁₀ = 750 − 450 = 300 Wh. | 255 → `index-shift` → "705 − 45(10) counts one lap too many." · 1200 → `diff-sign` → "Subtract the energy used." |
| `ar-reserve` | explicit-rule | Intermediate | number | The guides turn back at 150 Wh (20%). How many full laps can a guest ride without going below it? | 13 | 13 | 1. 750 − 45n ≥ 150. 2. 45n ≤ 600. 3. n ≤ 13.33: whole laps only. | n ≤ 13.33, so 13 laps (165 Wh left; a 14th lap leaves 120). | 14 → `round-up-laps` → "13.33 rounds up to 14, but the 14th lap would go below 150 Wh." · 16 → `ignore-reserve` → "750 ÷ 45 runs the battery flat. Keep 150 Wh." |
| `ar-recursive` | recursive-rule | Intermediate | choice | Which recursive rule gives the readings? | a₁ = 705, aₙ = aₙ₋₁ − 45 | — | 1. A first term, then a step. 2. The step uses the reading before. 3. Each lap takes 45 away. | Start at 705; each reading is the last minus 45. | a₁ = 705, aₙ = aₙ₋₁ + 45 → `diff-sign` · aₙ = 750 − 45n → `recursive-vs-explicit` → "That's the explicit rule. A recursive rule uses the last term." · a₁ = 750, aₙ = aₙ₋₁ − 45 → `index-shift` → "a₁ is the reading after lap 1." |
| `ar-guide-diff` | common-difference | Beginner | number | The guide's bike: a 625 Wh battery (a real size, F7; this one's fictional). Readings 625, 585, 545, 505. The common difference? | −40 | −40 | 1. 585 − 625. 2. Check 545 − 585. 3. Negative: it's a loss. | d = −40 Wh per lap. | 40 → `diff-sign` |
| `ar-guide-rule` | explicit-rule | Intermediate | expression (n) | Write bₙ, the guide's energy after lap n. | 585 − 40(n − 1) | 625 − 40n, any equivalent | 1. b₁ = 585. 2. d = −40. 3. b₁ + (n − 1)d. | bₙ = 585 − 40(n − 1) = 625 − 40n. | 585 − 40n → `index-shift` · 625 + 40n → `diff-sign` |
| `ar-guide-lap` | explicit-rule | Intermediate | number | After which lap does the guide's bike read 225 Wh? | 10 | 10 | 1. Set bₙ = 225. 2. 625 − 40n = 225. 3. 40n = 400. | n = 10. | 9 → `index-shift` → "585 − 40n uses the wrong start: use 585 − 40(n − 1)." |
| `ar-two-terms-d` | common-difference | Advanced | number | A demo bike's log (fictional) shows 576 Wh after lap 3 and 384 Wh after lap 7. The common difference? | −48 | −48 | 1. How many laps from lap 3 to lap 7? 2. 4 steps. 3. (384 − 576) ÷ 4. | d = −192 ÷ 4 = −48. | 48 → `diff-sign` · −64 → `two-term-gap` → "From lap 3 to lap 7 is 4 steps, not 3." |
| `ar-two-terms-a1` | explicit-rule | Advanced | number | Its reading after lap 1? | 672 | 672 | 1. Lap 3 is two steps after lap 1. 2. a₁ = a₃ − 2d. 3. 576 + 96. | a₁ = 576 − 2(−48) = 672 (so full is 720 Wh, a real size, F7). | 720 → `index-shift` → "720 is full, before lap 1." · 480 → `diff-sign` → "Going back to lap 1 adds energy." · 624 → `two-term-gap` → "Lap 3 to lap 1 is two steps back, not one." (corrected at review, A10.3) |
| `ar-recursive-write` | recursive-rule | Intermediate | fields (first term, added each lap) | Write the guide's recursive rule: b₁ = ?, bₙ = bₙ₋₁ + ? | 585, −40 | — | 1. The first reading after a lap. 2. What happens each lap? 3. Adding −40. | b₁ = 585, bₙ = bₙ₋₁ − 40. | 625 (first) → `index-shift` · 40 (added) → `diff-sign` |
| `ar-meaning` | common-difference | Beginner | choice | In aₙ = 750 − 45n, what does −45 mean? | The battery loses 45 Wh on every lap | — | 1. What multiplies n? 2. n counts laps. 3. A rate per lap. | −45 is the change per lap: 45 Wh used each lap. | "The battery has 45 Wh left" → `term-not-diff` · "The battery lasts 45 laps" → `diff-as-count` · "The battery loses 45% each lap" → `diff-as-percent` → "45 is Wh, not a percent: the same amount each lap." |
| `kc-ar-1` | common-difference | Beginner | number | A guest battery (fictional, 720 Wh): 720, 672, 624, 576. Common difference? | −48 | −48 | 1. 672 − 720. 2. Check the next. 3. Negative. | d = −48. | 48 → `diff-sign` |
| `kc-ar-2` | explicit-rule | Intermediate | expression (n) | Write aₙ, its energy after lap n (a₁ = 672). | 672 − 48(n − 1) | 720 − 48n | 1. a₁ + (n − 1)d. 2. 672, −48. 3. Simplify if you like. | aₙ = 720 − 48n. | 672 − 48n → `index-shift` · 720 + 48n → `diff-sign` |
| `kc-ar-3` | recursive-rule | Intermediate | choice | Its recursive rule? | a₁ = 672, aₙ = aₙ₋₁ − 48 | — | 1. First term after lap 1. 2. Step −48. 3. Uses aₙ₋₁. | — | a₁ = 720, aₙ = aₙ₋₁ − 48 → `index-shift` · a₁ = 672, aₙ = aₙ₋₁ + 48 → `diff-sign` · aₙ = 720 − 48n → `recursive-vs-explicit` |

### Lesson 2: Hundreds of Charges

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|---|
| `ge-ratio` | common-ratio | Beginner | number | The capacity log (fictional): 750, 735, 720.3, 705.9 Wh at the start of blocks 1–4 (each block is 100 cycles). The common ratio? | 0.98 | 0.98, 49/50 (± 0.001) | 1. Divide, don't subtract. 2. 735 ÷ 750. 3. Check 720.3 ÷ 735. | r = 0.98: it keeps 98% each block. | −15 → `ratio-vs-diff` → "That's the difference. A ratio divides." · 0.02 → `ratio-as-loss` → "0.02 is what it loses. r is what it keeps." · 1.02 → `ratio-inverted` → "Divide the later term by the earlier one." |
| `ge-next` | common-ratio | Beginner | number | Capacity at the start of block 5, to the nearest 0.1 Wh? | 691.8 | ± 0.1 | 1. Multiply by r. 2. 705.894 × 0.98 (use the unrounded value). 3. Round at the end. | 705.894 × 0.98 = 691.776 ≈ 691.8 Wh. | 677.9 → `index-shift` → "That's two blocks on." · 720.9 → `diff-sign` → "Capacity goes down." |
| `ge-rule` | geometric-rule | Intermediate | expression (k) | Write Cₖ, the capacity at the start of block k. | 750(0.98)^(k − 1) | 750·0.98^(k−1), any equivalent | 1. Cₖ = C₁rᵏ⁻¹. 2. C₁ = 750, r = 0.98. 3. The exponent is k − 1. | Cₖ = 750(0.98)ᵏ⁻¹. | 750(0.98)^k → `index-shift` → "C₁ should be 750: that needs k − 1." · 750(0.02)^(k − 1) → `ratio-as-loss` · 750 − 15(k − 1) → `linear-for-geometric` → "That's the same Wh each block. This one keeps the same percentage." · 750(0.98)(k − 1) → `power-as-product` → "0.98 is multiplied k − 1 times: a power." |
| `ge-1000` | geometric-rule | Intermediate | number | Capacity after 1,000 cycles (the start of block 11), to the nearest 0.1 Wh? | 612.8 | ± 0.1 | 1. 1,000 cycles = 10 blocks done. 2. k = 11. 3. 750(0.98)¹⁰. | 750 × 0.98¹⁰ ≈ 612.8 Wh. | 600 → `linear-for-geometric` · 625.3 → `index-shift` → "After 10 blocks is the start of block 11: 0.98¹⁰." |
| `ge-percent` | geometric-rule | Intermediate | number | That's what percent of the original 750 Wh (to 0.1%)? Compare it with Bosch's published figure (F1). | 81.7 | ± 0.1 | 1. 612.8 ÷ 750. 2. × 100. 3. Or 0.98¹⁰ × 100. | 81.7%, near Bosch's "80% after 1,000 cycles" (F1), which is why r = 0.98 was chosen (A2). | 80 → `real-vs-model` → "80% is Bosch's figure; the model gives its own number." · 98 → `ratio-as-percent` → "98% is kept per block, not after ten." |
| `ge-recursive` | recursive-geometric | Intermediate | choice | Which recursive rule fits the log? | C₁ = 750, Cₖ = 0.98 · Cₖ₋₁ | — | 1. First term, then a step. 2. The step multiplies. 3. By what's kept. | — | Cₖ = Cₖ₋₁ − 0.98 → `ratio-vs-diff` · Cₖ = Cₖ₋₁ − 15 → `linear-for-geometric` · Cₖ = 0.02 · Cₖ₋₁ → `ratio-as-loss` |
| `ge-recursive-write` | recursive-geometric | Intermediate | fields (first term, multiplier) | The guide's 625 Wh battery (fictional) keeps 97% per block. C₁ = ?, Cₖ = ? · Cₖ₋₁ | 625, 0.97 | 0.97 or 97/100 | 1. C₁ is the new capacity. 2. Keeps 97%. 3. As a decimal. | C₁ = 625, Cₖ = 0.97 · Cₖ₋₁. | 0.03 (multiplier) → `ratio-as-loss` · 606.25 (first) → `index-shift` |
| `ge-eol` | geometric-rule | Advanced | number | The fleet retires a battery when its capacity at the start of a block is 80% (600 Wh) or less (A4; F6). How many blocks does the 750 Wh battery run? | 12 | 12 | 1. Find the first Cₖ at or below 600. 2. C₁₂ = 750(0.98)¹¹ ≈ 600.5. 3. C₁₃ ≈ 588.5. | It runs blocks 1–12 (1,200 cycles) and is retired before block 13. | 10 → `linear-for-geometric` → "That's the linear model. The geometric one fades more slowly." · 13 → `eol-count` → "Block 13 starts at 588.5 Wh: it doesn't run." |
| `ag-linear` | arith-or-geom | Beginner | choice | A battery (fictional) logs 750, 735, 720, 705. | Arithmetic (d = −15) | — | 1. Differences? 2. All −15. 3. Same difference. | Arithmetic. | Geometric → `arith-geom-swap` · Neither → `pattern-missed` |
| `ag-geom` | arith-or-geom | Beginner | choice | Another logs 750, 735, 720.3, 705.9. | Geometric (r = 0.98) | — | 1. Differences: −15, −14.7, −14.4. 2. Ratios? 3. All 0.98. | Geometric. | Arithmetic → `arith-geom-swap` · Neither → `pattern-missed` |
| `ag-neither` | arith-or-geom | Intermediate | choice | A third, from another supplier (fictional): 750, 740, 725, 700. | Neither | — | 1. Differences: −10, −15, −25. 2. Ratios: 0.987, 0.980, 0.966. 3. Neither is constant. | Neither arithmetic nor geometric. | Arithmetic / Geometric → `pattern-forced` → "Going down isn't enough: the differences or ratios must stay the same." |
| `ag-compare` | arith-or-geom | Intermediate | number | At the start of block 11, how much more capacity does the geometric model show than the linear one (750 − 15(k − 1)), to 0.1 Wh? | 12.8 | ± 0.1 | 1. Linear C₁₁ = 600. 2. Geometric C₁₁ ≈ 612.8. 3. Subtract. | 612.8 − 600 = 12.8 Wh. | 15.5 → `index-shift` → "That compares block 12." |
| `ag-slows` | arith-or-geom | Intermediate | choice | Which model loses less in each later block? | The geometric model: it loses 2% of a smaller capacity each block | — | 1. Geometric losses: 15, 14.7, 14.41… 2. Linear: 15 every time. 3. 2% of less is less. | Geometric losses shrink as the capacity shrinks. | The linear model → `arith-geom-swap` · They lose the same every block → `same-loss` |
| `ge-meaning` | common-ratio | Beginner | choice | In Cₖ = 750(0.98)ᵏ⁻¹, what does 0.98 mean? | Each block of 100 cycles, the battery keeps 98% of its capacity | — | 1. What multiplies each block? 2. 0.98 = 98%. 3. Kept, not lost. | — | It loses 98% each block → `ratio-as-loss` · It loses 0.98 Wh each block → `ratio-vs-diff` · It has 98% left after its whole life → `ratio-as-total` |
| `kc-ge-1` | common-ratio | Beginner | number | An 800 Wh battery (fictional) logs 800, 784, 768.32. Common ratio? | 0.98 | ± 0.001 | 1. 784 ÷ 800. 2. Check 768.32 ÷ 784. 3. Same. | r = 0.98. | −16 → `ratio-vs-diff` · 0.02 → `ratio-as-loss` |
| `kc-ge-2` | geometric-rule | Intermediate | expression (k) | Its rule Cₖ? | 800(0.98)^(k − 1) | any equivalent | 1. C₁rᵏ⁻¹. 2. C₁ = 800. 3. r = 0.98. | Cₖ = 800(0.98)ᵏ⁻¹. | 800(0.98)^k → `index-shift` · 800 − 16(k − 1) → `linear-for-geometric` |
| `kc-ge-3` | arith-or-geom | Beginner | choice | 600, 588, 576, 564? | Arithmetic (d = −12) | — | 1. Differences. 2. All −12. 3. — | Arithmetic. | Geometric → `arith-geom-swap` · Neither → `pattern-missed` |

### Lesson 3: Lifetime Energy

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|---|
| `se-recharge` | arithmetic-series | Beginner | number | Eight guest bikes came back after 1, 2, …, 8 laps, at 45 Wh per lap. Energy to recharge them all (Wh)? | 1620 | 1,620 | 1. They need 45, 90, …, 360 Wh. 2. n(a₁ + aₙ)/2. 3. 8(45 + 360)/2. | 8 × 405 ÷ 2 = 1,620 Wh. | 360 → `last-term-only` → "That's only the bike that did 8 laps." · 2880 → `n-times-last` → "Not every bike did 8 laps." |
| `se-lin-terms` | arithmetic-series | Intermediate | number | The linear model's blocks before end of life start at 750, 735, …, 615 Wh. How many terms? | 10 | 10 | 1. (last − first) ÷ d. 2. (615 − 750) ÷ (−15) = 9. 3. Plus one. | 9 steps, so 10 terms. | 9 → `count-terms` → "9 steps join 10 terms." · 11 → `eol-count` → "Block 11 starts at 600: it doesn't run." |
| `se-lin-life` | arithmetic-series | Intermediate | number | Each block delivers 100 × its capacity (A3). Total energy over the linear model's 10 blocks, in kWh? | 682.5 | ± 0.1; 682,500 Wh shown in the solution | 1. Terms 75,000 … 61,500 Wh. 2. n(a₁ + aₙ)/2. 3. ÷ 1,000 for kWh. | 10(75,000 + 61,500)/2 = 682,500 Wh = 682.5 kWh. | 750 → `n-times-first` → "That ignores the fade." · 341.25 → `half-sum` → "n(a₁ + aₙ)/2 already halves once." |
| `se-geo-parts` | geometric-series | Beginner | fields (a₁, r, n) | The geometric model's working life as a series: first term (Wh), ratio and number of terms? | 75,000; 0.98; 12 | 0.98 or 49/50 | 1. Block 1 is 100 charges of 750 Wh. 2. Each block keeps 98%. 3. 12 blocks (`ge-eol`). | a₁ = 75,000, r = 0.98, n = 12. | a₁ 750 → `block-not-cycles` → "A block is 100 charges." · r 0.02 → `ratio-as-loss` · n 11 → `eol-count` · n 1200 → `cycles-as-blocks` → "n counts blocks of 100 cycles." |
| `se-geo-10` | geometric-series | Beginner | number | Energy delivered in the first 10 blocks (1,000 cycles), in kWh to 0.1? | 686.0 | ± 0.1 | 1. Sₙ = a₁(1 − rⁿ)/(1 − r). 2. 75,000(1 − 0.98¹⁰)/0.02. 3. ÷ 1,000. | ≈ 685,977 Wh ≈ 686.0 kWh. | 750 → `n-times-first` · 623.4 → `count-terms` → "That's 9 blocks." |
| `se-geo-life` | geometric-series | Intermediate | number | Over its whole working life (12 blocks), in kWh to 0.1? | 807.3 | ± 0.1 | 1. Same formula, n = 12. 2. 1 − 0.98¹² ≈ 0.2153. 3. × 75,000 ÷ 0.02. | ≈ 807,312 Wh ≈ 807.3 kWh. | 900 → `n-times-first` · 747.3 → `count-terms` → "That's 11 blocks." · 16.5 → `series-denominator` → "Divide by 1 − r = 0.02, not by r." |
| `se-converge` | infinite-geometric | Intermediate | choice | If the battery faded at 98% forever and was never retired, would Σ 75,000(0.98)ᵏ⁻¹, without end, have a sum? | Yes: \|r\| = 0.98 < 1, so the terms shrink toward 0 fast enough | — | 1. What's r? 2. Is \|r\| < 1? 3. Then Sₙ approaches a₁/(1 − r). | Converges because \|r\| < 1. | "No: it has infinitely many terms" → `infinite-means-infinite` → "Infinitely many terms can still have a finite total if they shrink by a ratio." · "No: 0.98 is too close to 1" → `close-to-one` · "Only if the first term is small" → `first-term-matters` |
| `se-infinite` | infinite-geometric | Intermediate | number | Its sum, in kWh? | 3750 | 3,750 (± 0.1) | 1. S∞ = a₁/(1 − r). 2. 75,000 ÷ 0.02 Wh. 3. ÷ 1,000. | 3,750,000 Wh = 3,750 kWh: a ceiling, never reached (disclaimer 4). | 76.5 → `inf-formula-r` → "Divide by 1 − r." · 75 → `first-term-only` |
| `se-ceiling` | infinite-geometric | Intermediate | choice | Why will no real battery deliver 3,750 kWh? | Real batteries are retired at about 80% and also age with time | — | 1. When does the fleet retire it? 2. What else ages a battery (F3)? 3. — | Retired at 80% (F6); calendar ageing too (F3). | "The formula is only an estimate of 3,750" → `ceiling-as-estimate` · "Because 0.98 rounds the numbers" → `rounding-blame` |
| `se-which-sum` | infinite-geometric | Advanced | choice | Which infinite series has a sum? | 1,000 + 500 + 250 + … (r = 0.5) | — | 1. Find each r. 2. Need \|r\| < 1. 3. Only one. | r = 0.5; the sum is 2,000. | r = 1.02 → `diverge-growth` · r = 1 → `diverge-one` · r = −1.5 → `diverge-negative` → "\|−1.5\| > 1: the terms grow." |
| `se-share` | infinite-geometric | Advanced | number | What percent of the 3,750 kWh ceiling does the 12-block life deliver (to 0.1%)? | 21.5 | ± 0.1 | 1. S₁₂ ÷ S∞. 2. The a₁ and 1 − r cancel. 3. 1 − 0.98¹². | 1 − 0.98¹² ≈ 21.5%. | 78.5 → `share-complement` → "That's the part never delivered." |
| `se-compare` | geometric-series | Advanced | number | How much more energy (kWh, to 0.1) does the geometric life deliver than the linear one? | 124.8 | ± 0.1 | 1. 807.3 and 682.5. 2. Subtract. 3. — | 124.8 kWh: two more blocks of use. | 64.8 → `count-terms` → "Use 12 geometric blocks." |
| `se-explain` | infinite-geometric, geometric-series | — | written (not marked) | "In your own words for Jo: what does 807 kWh mean, and why isn't 3,750 kWh a forecast?" | — | — | — | **Sample:** "Over the 1,200 cycles before it drops to 80%, our model battery delivers about 807 kWh. 3,750 kWh is what the series would add up to if it kept fading by 2% forever, but real batteries are retired at about 80% and also age with time, so it's only a ceiling." | — |
| `kc-se-1` | arithmetic-series | Beginner | number | Six bikes did 1 to 6 laps at 40 Wh per lap. Recharge total (Wh)? | 840 | 840 | 1. 40, 80, …, 240. 2. n(a₁ + aₙ)/2. 3. 6 × 280 ÷ 2. | 840 Wh. | 240 → `last-term-only` · 1440 → `n-times-last` |
| `kc-se-2` | geometric-series | Intermediate | number | An 800 Wh battery (fictional), r = 0.98: energy in its first 5 blocks, in kWh to 0.1? | 384.3 | ± 0.1 | 1. a₁ = 80,000 Wh. 2. 80,000(1 − 0.98⁵)/0.02. 3. ÷ 1,000. | ≈ 384.3 kWh. | 400 → `n-times-first` · 310.5 → `count-terms` |
| `kc-se-3` | infinite-geometric | Intermediate | number | Its ceiling, in kWh? | 4000 | ± 0.1 | 1. a₁/(1 − r). 2. 80,000 ÷ 0.02. 3. ÷ 1,000. | 4,000 kWh, never reached. | 81.6 → `inf-formula-r` |

### Lesson 4: The Fleet Log

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|---|
| `sg-expand` | read-sigma | Beginner | choice | Expand Σ_{k=1}^{4} 45k. | 45 + 90 + 135 + 180 | — | 1. Put in k = 1, 2, 3, 4. 2. 45(1), 45(2)… 3. Add signs between. | 45 + 90 + 135 + 180. | 45 + 45 + 45 + 45 and 45 · 4 → `sigma-index-ignored` → "k changes each term." · 45 + 46 + 47 + 48 → `sigma-add-index` → "45k is 45 times k." |
| `sg-value` | read-sigma | Beginner | number | Its value? | 450 | 450 | 1. Add the four terms. 2. Or 45 × (1 + 2 + 3 + 4). 3. 45 × 10. | 450 (Wh, for bikes that did 1–4 laps). | 180 → `sigma-index-ignored` → "That's 45 × 4 (or just the last term)." · 270 → `count-terms` → "Four terms: include k = 4." |
| `sg-count` | read-sigma | Beginner | number | How many terms in Σ_{k=3}^{10}? | 8 | 8 | 1. k = 3, 4, …, 10. 2. Upper − lower + 1. 3. 10 − 3 + 1. | 8 terms. | 7 → `count-terms` → "Include both ends." · 10 → `sigma-upper-as-count` → "It starts at 3, not 1." |
| `sg-constant` | sigma-properties | Beginner | number | Σ_{k=1}^{12} 100: the charging cycles over the battery's 12 working blocks. Value? | 1200 | 1,200 | 1. The term doesn't change. 2. 12 terms of 100. 3. nc. | 12 × 100 = 1,200 cycles. | 100 → `const-sum` → "Add 100 once for each of the 12 terms." |
| `sg-write-term` | write-sigma | Intermediate | expression (k) | Tonight's recharge, 1,620 Wh, as Σ_{k=1}^{8} ___. Type the term. | 45k | any equivalent | 1. The bike that did k laps. 2. 45 Wh per lap. 3. 45 × k. | Σ_{k=1}^{8} 45k. | 45 → `sigma-index-ignored` · k + 45 → `sigma-add-index` · 45(k − 1) → `index-shift` → "With k from 1, the first bike did 1 lap: 45(1)." |
| `sg-write-limits` | write-sigma | Beginner | fields (lower, upper) | Its limits, for bikes that did 1 to 8 laps? | 1, 8 | — | 1. The first k. 2. The last k. 3. — | k = 1 to 8. | 0 (lower) → `index-shift` · 45 or 360 (upper) → `sigma-upper-as-count` → "The limits are values of k, not Wh." |
| `sg-write-geo` | write-sigma | Advanced | expression (k) | The working-life energy as Σ_{k=1}^{12} ___ Wh. Type the term. | 75000(0.98)^(k − 1) | any equivalent | 1. Block k delivers 100 × Cₖ. 2. Cₖ = 750(0.98)ᵏ⁻¹. 3. 100 × 750 = 75,000. | Σ_{k=1}^{12} 75,000(0.98)ᵏ⁻¹. | 75000(0.98)^k → `index-shift` · 750(0.98)^(k − 1) → `block-not-cycles` · 75000 − 1500(k − 1) → `linear-for-geometric` |
| `sg-read-life` | read-sigma | Intermediate | number | Evaluate Σ_{k=1}^{10} 100(750 − 15(k − 1)) (Wh). | 682500 | 682,500 | 1. It's arithmetic. 2. First 75,000, last 61,500. 3. 10(75,000 + 61,500)/2. | 682,500 Wh: Lesson 3's linear lifetime. | 750000 → `n-times-first` |
| `sg-prop-const` | sigma-properties | Beginner | choice | Which is true? | Σ 45k = 45 Σ k | — | 1. Each term has a factor 45. 2. Factor it out. 3. — | A constant factor comes outside the sum. | Σ 45k = 45 + Σ k → `const-add` · Σ 45k = Σ 45 · Σ k → `sigma-product` → "A sum of products isn't the product of sums." |
| `sg-sumk` | sigma-properties | Intermediate | number | Σ_{k=1}^{20} k? | 210 | 210 | 1. n(n + 1)/2. 2. n = 20. 3. 20 × 21 ÷ 2. | 210. | 400 → `sigma-square` → "n(n + 1)/2, not n²." · 20 → `sigma-upper-as-count` |
| `sg-split` | sigma-properties | Advanced | number | Use the properties: Σ_{k=1}^{13} (750 − 45k). | 5655 | 5,655 | 1. Σ750 − 45Σk. 2. 750 × 13 = 9,750. 3. 45 × 91 = 4,095. | 9,750 − 4,095 = 5,655 (the sum of the 13 readings: property practice). | −3345 → `const-once` → "750 is added 13 times: 750 × 13." · 9165 → `sigma-index-ignored` → "Σ45k is 45 × 91, not 45 × 13." |
| `sg-infinite` | read-sigma | Intermediate | choice | Which statement is right? | Σ_{k=1}^{∞} 75,000(0.98)^(k−1) = 3,750,000 Wh | — | 1. ∞ as the upper limit. 2. \|r\| < 1. 3. a₁/(1 − r). | The infinite sum is the ceiling (disclaimer 4). | "… has no sum" → `infinite-means-infinite` · Σ_{k=1}^{12} … = 3,750,000 → `finite-vs-infinite` → "12 terms give 807,312 Wh; 3,750,000 is the infinite sum." |
| `kc-sg-1` | read-sigma | Beginner | number | Σ_{k=1}^{5} 40k? | 600 | 600 | 1. 40 + 80 + … 2. Or 40 × 15. 3. — | 600. | 200 → `sigma-index-ignored` |
| `kc-sg-2` | write-sigma | Intermediate | expression (k) | Six bikes did 1–6 laps at 40 Wh per lap: Σ_{k=1}^{6} ___? | 40k | any equivalent | 1. Bike k did k laps. 2. 40 per lap. 3. — | Σ_{k=1}^{6} 40k = 840. | 40 → `sigma-index-ignored` · k + 40 → `sigma-add-index` |
| `kc-sg-3` | sigma-properties | Intermediate | number | Σ_{k=1}^{10} (2k + 3)? | 140 | 140 | 1. 2Σk + Σ3. 2. 2 × 55 + 30. 3. — | 140. | 113 → `const-once` |

### Final certification (12 items; four rounds, A to D, the same items with new numbers; A10 has every round's values)

| ID | Lesson | Skills | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-ar-rule` | 1 | `common-difference`, `explicit-rule` | Beginner | expression (n) | A {F} Wh battery (fictional) uses {d} Wh per lap. Write aₙ, the energy left after lap n. | {F − d} − {d}(n − 1) | {F − d} − {d}n → `index-shift`; {F} + {d}n → `diff-sign` |
| `f-ar-term` | 1 | `explicit-rule` | Beginner | number | The same battery after lap {n}? | {F − dn} | F − d(n − 1) → `index-shift` |
| `f-ar-recursive` | 1 | `recursive-rule` | Intermediate | choice | Its recursive rule? | a₁ = {F − d}, aₙ = aₙ₋₁ − {d} | a₁ = {F} → `index-shift`; + {d} → `diff-sign`; the explicit rule → `recursive-vs-explicit` |
| `f-ge-ratio` | 2 | `common-ratio` | Beginner | number | A {F} Wh battery's capacity log: {F}, {F·r} Wh. The ratio per block? | {r} | 1 − r → `ratio-as-loss`; the difference → `ratio-vs-diff` |
| `f-ge-term` | 2 | `geometric-rule`, `recursive-geometric` | Intermediate | number | It keeps the same fraction each block. Capacity at the start of block {k}, to 0.1 Wh? | {F·r^(k−1)} | F·rᵏ → `index-shift` |
| `f-ag-type` | 2 | `arith-or-geom` | Intermediate | choice | A log reads {four values}. Arithmetic, geometric or neither? | {type} | the other two → `arith-geom-swap` / `pattern-missed` / `pattern-forced` |
| `f-se-arith` | 3 | `arithmetic-series` | Beginner | number | {m} bikes did 1 to {m} laps at {d} Wh per lap. Recharge total (Wh)? | {d·m(m + 1)/2} | d·m → `last-term-only`; d·m² → `n-times-last` |
| `f-se-geo` | 3 | `geometric-series` | Intermediate | number | Energy (kWh, to 0.1) the {F} Wh battery delivers in its first {N} blocks, 100 cycles each (A3)? | {100F(1 − rᴺ)/(1 − r) ÷ 1000} | 100F·N → `n-times-first`; N − 1 terms → `count-terms` |
| `f-se-inf` | 3 | `infinite-geometric` | Intermediate | number | Its ceiling if it faded forever (kWh)? | {100F/(1 − r) ÷ 1000} | 100F/r → `inf-formula-r`; 100F → `first-term-only` |
| `f-sg-read` | 4 | `read-sigma` | Beginner | number | Evaluate Σ_{k=1}^{{q}} ({p}k + {c}). | {pΣk + cq} | constant added once → `const-once` |
| `f-sg-write` | 4 | `write-sigma` | Advanced | expression (k) | Write the term: the energy in its first {N} blocks is Σ_{k=1}^{{N}} ___ Wh. | {100F}({r})^(k − 1) | ({r})^k → `index-shift`; {F}({r})^(k − 1) → `block-not-cycles` |
| `f-sg-prop` | 4 | `sigma-properties` | Advanced | number | Use the properties: Σ_{k=1}^{{p}} ({F} − {d}k). | {Fp − dΣk} | F − dΣk → `const-once`; Fp − dp → `sigma-index-ignored` |

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `diff-sign` | Gives a loss as a positive difference, or adds where it should subtract | L1, final | "The energy goes down each lap, so d is negative." |
| `term-not-diff` | Gives a term (a reading) as the difference | L1 | "The difference is the change between readings." |
| `index-shift` | Off by one in the exponent, the (n − 1), the first term or the limits | L1, L2, L4, final | "Check the first term: put n = 1 (or k = 1) into your rule." |
| `round-up-laps` | Rounds a lap count up past the reserve | L1, practice | "Round down: a partial lap isn't safe to plan." |
| `ignore-reserve` | Runs the battery to zero | L1, practice | "Keep the 20% reserve." |
| `recursive-vs-explicit` | Gives the explicit rule when the recursive one is asked for | L1, final | "A recursive rule gives a first term and how each term comes from the last." |
| `two-term-gap` | Miscounts the steps between two terms | L1 | "From term 3 to term 7 is 4 steps." |
| `diff-as-count` | Reads d as a number of laps | L1 | "d is energy per lap." |
| `diff-as-percent` | Reads a constant difference as a percentage | L1 | "An arithmetic sequence loses the same amount, not the same percent." |
| `ratio-vs-diff` | Subtracts instead of dividing for a ratio | L2, final | "A ratio is later ÷ earlier." |
| `ratio-as-loss` | Uses the fraction lost (0.02) for r | L2, L4, final | "r is the fraction kept." |
| `ratio-inverted` | Divides earlier by later | L2 | "Later ÷ earlier: it's below 1 when it shrinks." |
| `linear-for-geometric` | Uses a constant loss where the percentage is constant | L2, L4 | "Same percentage kept means multiply, not subtract." |
| `power-as-product` | Writes 0.98(k − 1) for 0.98ᵏ⁻¹ | L2 | "0.98 is multiplied k − 1 times: that's a power." |
| `real-vs-model` | Gives the published figure instead of the model's | L2 | "The question asks what the model gives (A2)." |
| `ratio-as-percent` | Takes the per-block percentage as the total after many blocks | L2 | "98% is per block. After 10 blocks it's 0.98¹⁰." |
| `eol-count` | Counts the first block below 80% as working | L2, L3 | "A block runs only if it starts above 80%." |
| `arith-geom-swap` | Mixes up equal differences and equal ratios | L2, final | "Equal differences: arithmetic. Equal ratios: geometric." |
| `pattern-missed` | Misses a constant difference or ratio | L2, final | "Check the differences, then the ratios." |
| `pattern-forced` | Calls a decreasing list arithmetic or geometric without checking | L2, final | "Going down isn't enough: something must stay the same." |
| `same-loss` | Thinks both models lose the same each block | L2 | "2% of a smaller number is smaller." |
| `ratio-as-total` | Reads r as the share left at the end of life | L2 | "r is per block." |
| `last-term-only` | Gives the last term as the sum | L3, final | "A series adds every term." |
| `n-times-last` | Multiplies the last term by n | L3, final | "The terms grow from the first; average first and last." |
| `count-terms` | Miscounts the terms (n − 1 or n + 1) | L3, L4, final | "Terms = (last − first) ÷ step + 1." |
| `n-times-first` | Ignores the fade (n × the first term) | L3, L4, final | "Each block delivers less: add the shrinking terms." |
| `half-sum` | Halves twice | L3 | "n(a₁ + aₙ)/2 halves once." |
| `series-denominator` | Divides by r instead of 1 − r | L3 | "The denominator is 1 − r." |
| `infinite-means-infinite` | Thinks infinitely many terms must give an infinite sum | L3, L4 | "If \|r\| < 1, the terms shrink so fast that the total has a limit." |
| `close-to-one` | Thinks r near 1 can't converge | L3 | "Any \|r\| < 1 converges; near 1 it's just a large sum." |
| `first-term-matters` | Thinks convergence depends on a₁ | L3 | "Only r decides convergence." |
| `inf-formula-r` | Uses a₁/r for the infinite sum | L3, final | "S∞ = a₁/(1 − r)." |
| `first-term-only` | Gives a₁ as the infinite sum | L3, final | "Add every term: a₁/(1 − r)." |
| `ceiling-as-estimate` | Treats the infinite sum as a forecast | L3 | "It's a ceiling (disclaimer 4)." |
| `rounding-blame` | Blames rounding for the gap | L3 | "The gap is retirement at 80% and calendar ageing." |
| `diverge-growth` | Thinks a growing geometric series has a sum | L3 | "r > 1: the terms grow." |
| `diverge-one` | Thinks r = 1 converges | L3 | "r = 1 adds the same amount forever." |
| `diverge-negative` | Ignores the absolute value | L3 | "Use \|r\|: \|−1.5\| > 1." |
| `share-complement` | Gives the undelivered share | L3 | "Delivered ÷ ceiling = 1 − rⁿ." |
| `block-not-cycles` | Uses one charge (750) for a block of 100 | L3, L4, final | "Each block is 100 cycles: 100 × 750 = 75,000 Wh." |
| `cycles-as-blocks` | Counts cycles instead of blocks | L3 | "n counts blocks of 100 cycles." |
| `sigma-index-ignored` | Treats the index as constant | L4, final | "k changes in every term." |
| `sigma-add-index` | Adds k instead of multiplying | L4 | "45k is 45 × k." |
| `sigma-upper-as-count` | Takes the upper limit (or a value) as the count | L4 | "Count = upper − lower + 1; limits are k values." |
| `const-sum` | Adds a constant term once | L4 | "Σ_{k=1}^{n} c = nc." |
| `const-add` | Moves a factor out as an addition | L4 | "A factor comes out as a factor." |
| `sigma-product` | Splits a sum of products into a product of sums | L4 | "Σab ≠ ΣaΣb." |
| `sigma-square` | Uses n² for Σk | L4 | "Σk = n(n + 1)/2." |
| `const-once` | Adds the constant part once instead of n times | L4, final | "The constant is in every term: n of them." |
| `finite-vs-infinite` | Gives the infinite sum for a finite one | L4 | "12 terms aren't ∞." |

**Report groups** (B4): lap readings and differences · rules and the index · reserves and counts · ratios · linear vs geometric · series formulas · infinite sums · Σ notation · Σ properties.

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - There are four rounds, A to D, each with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown (hints allowed).
  - No computed final value repeats a lesson answer (checked in A10). The ratios r are the exception: they come from F7-style choices (0.95–0.98), so `f-ge-ratio` may equal a lesson ratio.
  - The batteries are 540, 600, 500 and 625 Wh (F7 sizes, fictional batteries).
- **Skills in the final:** all 13. The A7 final table maps each item to its skills.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Fleet Battery Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the Battery Life Card.** One printable Letter page built from the student's saved work, with no recalculation:
  - **Today's ride:** the student's rule (`ar-explicit`), its recursive form (`ar-recursive`) and the laps before the reserve (`ar-reserve`)
  - **The fade:** the rule (`ge-rule`), the capacity after 1,000 cycles (`ge-1000`, `ge-percent`), the working blocks (`ge-eol`), and a small chart of the two models
  - **Lifetime energy:** tonight's recharge (`se-recharge`), the working-life total (`se-geo-life`), the ceiling (`se-infinite`) and the share (`se-share`)
  - **In Σ:** the student's terms (`sg-write-term`, `sg-write-geo`)
  - **For Jo:** the written answer (`se-explain`)
  
  It carries disclaimers 1 to 5.

## A10. Answer keys (verified)

Every value was computed by the script in A10.1, run on 2026-12-05. It uses:
- **exact rationals with BigInt** for every geometric value (0.98¹² has a 21-digit numerator, too big for the kit's whole-number `frac.js`), so rounding happens only at the end
- **the kit's `expr.js`** for every expression answer, equivalent form and trap
- **the kit's `validate.js` `checkNumber`** for every number answer and trap, with the stated tolerance

```
node cycle-count-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 2093 passed, 0 failed.
```

**The script checks:**
- the model: a₁ = 705 and aₙ = 750 − 45n; the 13-lap reserve; Cₖ exact; 12 working blocks (geometric) and 10 (linear); 81.7% after 1,000 cycles; the series formula equal to the term-by-term sum for n = 1 to 20
- every lesson answer, including each field of the fields questions; that each trap gets its own code; and that **every trap sits more than 1.5% from the answer.** That margin is `validate.js`'s trap tolerance, so a near-miss is never mislabelled.
- every multiple-choice item has exactly one right option
- 1,699 practice combinations (every one each generator can make)
- the four final rounds, with every trap, and that no final number repeats a lesson answer

**The model (A5):**
- aₙ = 750 − 45n: 705, 660, 615, 570, 525, 480 …; a₁₀ = 300; a₁₃ = 165, a₁₄ = 120 → 13 laps
- bₙ = 625 − 40n: b₁₀ = 225
- Cₖ = 750(0.98)ᵏ⁻¹: 750, 735, 720.3, 705.894, 691.776, … C₁₁ = 612.8046, C₁₂ = 600.5485, C₁₃ = 588.5375
- linear 750 − 15(k − 1): C₁₁ = 600 → 10 blocks
- S₁₀ = 685,977 Wh; S₁₁ = 747,257 Wh; **S₁₂ = 807,312.29 Wh**; S∞ = 3,750,000 Wh; 1 − 0.98¹² = 0.21528
- the linear lifetime: 682,500 Wh

**Lesson answers and traps** (the script's output; ± is the tolerance):

| Item | Value | How |
|---|---|---|
| ar-diff | −45; traps 45 → diff-sign, 705 → term-not-diff | 705 − 750 |
| ar-next | 525, 480 | 570 − 45, 525 − 45 |
| ar-explicit | 705 − 45(n − 1) (also 750 − 45n); traps 705 − 45n → index-shift; 750 + 45n, 705 + 45(n − 1), 45n − 750 → diff-sign | a₁ = 705, d = −45 |
| ar-a10 | 300; traps 255 → index-shift, 1200 → diff-sign | 750 − 45(10) |
| ar-reserve | 13; traps 14 → round-up-laps, 16 → ignore-reserve | 600 ÷ 45 = 13.33; 750 ÷ 45 = 16.67 |
| ar-guide-diff / rule / lap | −40; 585 − 40(n − 1) = 625 − 40n; 10 (trap 9) | 625 − 40n = 225 |
| ar-two-terms-d / a1 | −48 (traps 48, −64); 672 (traps 720, 624) | (384 − 576) ÷ 4; 576 + 96; full 720 |
| kc-ar-1 / 2 | −48; 672 − 48(n − 1) = 720 − 48n | |
| ge-ratio | 0.98 (± 0.001); traps −15, 0.02, 1.02 | every ratio of exact terms is 49/50 |
| ge-next | 691.8 (± 0.1); traps 677.9 → index-shift, 720.9 → diff-sign | 705.894 × 0.98 = 691.776 |
| ge-rule | 750(0.98)^(k − 1); traps 750(0.98)^k, 750(0.02)^(k − 1), 750 − 15(k − 1), 750(0.98)(k − 1) | |
| ge-1000 | 612.8 (± 0.1); traps 600, 625.3 | 750 × 0.98¹⁰ |
| ge-percent | 81.7 (± 0.1); traps 80, 98 | 0.98¹⁰ = 0.81707 |
| ge-eol | 12; traps 10, 13 | C₁₂ = 600.55 > 600 ≥ C₁₃ = 588.54 |
| ag-neither | neither | differences −10, −15, −25; ratios 0.987, 0.980, 0.966 |
| ag-compare | 12.8 (± 0.1); trap 15.5 | 612.8 − 600 |
| ag-slows | geometric | losses 15, 14.7, 14.41 |
| kc-ge-1 / 2 | 0.98 (800 × 0.98 = 784, × 0.98 = 768.32); 800(0.98)^(k − 1) | |
| se-recharge | 1620; traps 360, 2880 | 45 × 36 |
| se-lin-terms | 10; traps 9, 11 | (615 − 750) ÷ (−15) + 1 |
| se-lin-life | 682.5 (± 0.1); traps 750, 341.25 | 10(75,000 + 61,500) ÷ 2 Wh |
| se-geo-10 | 686.0 (± 0.1); traps 750, 623.4 (9 blocks) | 75,000(1 − 0.98¹⁰) ÷ 0.02 |
| se-geo-life | 807.3 (± 0.1); traps 900, 747.3, 16.5 | 75,000(1 − 0.98¹²) ÷ 0.02 |
| se-infinite | 3750 (± 0.1); traps 76.5, 75 | 75,000 ÷ 0.02 Wh |
| se-share | 21.5 (± 0.1); trap 78.5 | 1 − 0.98¹² |
| se-compare | 124.8 (± 0.1); trap 64.8 | 807.3 − 682.5 |
| se-which-sum | r = 0.5, sum 2,000 | 1,000 ÷ (1 − 0.5) |
| kc-se-1 / 2 / 3 | 840 (traps 240, 1440); 384.3 (traps 400, 310.5); 4000 (trap 81.6) | 40 × 21; 80,000(1 − 0.98⁵) ÷ 0.02; 80,000 ÷ 0.02 |
| sg-value | 450; traps 180, 270 | 45 × 10 |
| sg-count / constant / sumk | 8 (traps 7, 10); 1200 (trap 100); 210 (traps 400, 20) | |
| sg-write-term / geo | 45k; 75000(0.98)^(k − 1) | |
| sg-read-life | 682500; trap 750000 | |
| sg-split | 5655; traps −3345, 9165 | 750(13) − 45(91), checked term by term |
| kc-sg-1 / 2 / 3 | 600 (trap 200); 40k; 140 (trap 113) | 2(55) + 30 |

**Practice** (every combination checked):

| Generator | Combinations | Checks |
|---|---|---|
| `p-ar-term` | 681 | the reading stays ≥ 20%; the index-shift and diff-sign traps differ from the answer |
| `p-ar-laps` | 72 | the answer leaves ≥ 20% and one more lap wouldn't. The round-up and ignore-reserve traps are offered only when they differ from the answer. |
| `p-ge-term` | 168 | the index-shift trap is always more than 1.5% from the answer. The linear trap is offered only when it is (40 of 168). |
| `p-ge-type` | 120 | geometric lists aren't arithmetic; "neither" lists are neither |
| `p-se-arith` | 81 | the traps differ from the answer |
| `p-se-geo` | 192 | both traps are more than 1.5% from the answer and from each other |
| `p-sg-eval` | 320 | the answer equals the term-by-term sum; the const-once trap differs |
| `p-sg-count` | 65 | the traps differ |

### Final rounds

| Item | Round A | Round B | Round C | Round D |
|---|---|---|---|---|
| battery, Wh per lap, r | 540, 30, 0.97 | 600, 35, 0.98 | 500, 25, 0.95 | 625, 50, 0.96 |
| f-ar-rule | 510 − 30(n − 1) = 540 − 30n | 565 − 35(n − 1) = 600 − 35n | 475 − 25(n − 1) = 500 − 25n | 575 − 50(n − 1) = 625 − 50n |
| f-ar-term (lap) | 330 (lap 7; trap 360) | 285 (lap 9; trap 320) | 225 (lap 11; trap 250) | 325 (lap 6; trap 375) |
| f-ar-recursive | a₁ = 510, aₙ = aₙ₋₁ − 30 | a₁ = 565, − 35 | a₁ = 475, − 25 | a₁ = 575, − 50 |
| f-ge-ratio (log) | 0.97 (540, 523.8; trap 0.03) | 0.98 (600, 588; 0.02) | 0.95 (500, 475; 0.05) | 0.96 (625, 600; 0.04) |
| f-ge-term (block) | 463.7 (k = 6; trap 449.8) | 531.5 (k = 7; trap 520.9) | 331.7 (k = 9; trap 315.1) | 530.8 (k = 5; trap 509.6) |
| f-ag-type | geometric: 400, 388, 376.36, 365.07 | arithmetic: 720, 696, 672, 648 | neither: 800, 790, 770, 740 | geometric: 500, 480, 460.8, 442.37 |
| f-se-arith | 1080 (8 bikes; traps 240, 1920) | 735 (6; 210, 1260) | 1125 (9; 225, 2025) | 1800 (8; 400, 3200) |
| f-se-geo (blocks) | 300.7 (6; traps 324, 254.3) | 288.2 (5; 300, 232.9) | 336.6 (8; 400, 301.7) | 388.4 (7; 437.5, 339.4) |
| f-se-inf | 1800 (traps 55.7, 54) | 3000 (61.2, 60) | 1000 (52.6, 50) | 1562.5 (65.1, 62.5) |
| f-sg-read | Σ_{k=1}^{5}(3k + 2) = 55 (trap 47) | Σ_{k=1}^{6}(2k + 5) = 72 (47) | Σ_{k=1}^{4}(5k − 1) = 46 (49) | Σ_{k=1}^{5}(4k + 3) = 75 (63) |
| f-sg-write | 54000(0.97)^(k − 1), k = 1 to 6 | 60000(0.98)^(k − 1), 1 to 5 | 50000(0.95)^(k − 1), 1 to 8 | 62500(0.96)^(k − 1), 1 to 7 |
| f-sg-prop | Σ_{k=1}^{8}(540 − 30k) = 3240 (traps −540, 4080) | Σ_{k=1}^{10}(600 − 35k) = 4075 (−1325, 5650) | Σ_{k=1}^{12}(500 − 25k) = 4050 (−1450, 5700) | Σ_{k=1}^{9}(625 − 50k) = 3375 (−1625, 5175) |

Every trap in the final is more than 1.5% from its answer (checked). The final's f-ge-term has no linear trap: in round A it would sit within 1.5% of the answer (459 vs 463.7).

### A10.1 The script

Saved here so anyone can re-run it. Run it from the repository root as `node cycle-count-keys.mjs "$PWD"` (Node 20). The implementer's `scripts/test-cycle-count.mjs` recomputes the same values against the built questions.

```js
// Cycle Count (Algebra 2 Unit 8): every number in the spec, recomputed.
// Run from anywhere: node cycle-count-keys.mjs <repo root>
const ROOT = 'file://' + (process.argv[2] || process.cwd()) + '/learning-lab/lesson-kit/';
const { Frac } = await import(ROOT + 'frac.js');
const E = await import(ROOT + 'expr.js');
const V = await import(ROOT + 'validate.js');
let pass = 0, fail = 0; const out = [];
const ok = (n, c, d) => { c ? pass++ : (fail++, console.log('FAIL ' + n + (d !== undefined ? ' ' + JSON.stringify(d) : ''))); };
const row = (id, v, how) => out.push(`| ${id} | ${v} | ${how} |`);
// ---- exact rationals with BigInt (0.98^12 is beyond whole-number Frac)
const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
class Q { constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; this.n = n / k; this.d = d / k; }
  static of(x) { if (x instanceof Q) return x; const s = String(x); if (!s.includes('.')) return new Q(BigInt(s)); const [a, b] = s.split('.'); return new Q(BigInt(a + b), 10n ** BigInt(b.length)); }
  add(o) { o = Q.of(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); } sub(o) { o = Q.of(o); return this.add(new Q(-o.n, o.d)); }
  mul(o) { o = Q.of(o); return new Q(this.n * o.n, this.d * o.d); } div(o) { o = Q.of(o); return new Q(this.n * o.d, this.d * o.n); }
  pow(k) { return new Q(this.n ** BigInt(k), this.d ** BigInt(k)); } num() { return Number(this.n) / Number(this.d); }
  lt(o) { o = Q.of(o); return this.n * o.d < o.n * this.d; } le(o) { o = Q.of(o); return this.n * o.d <= o.n * this.d; } eq(o) { o = Q.of(o); return this.n === o.n && this.d === o.d; } }
const r1 = (x, p = 1) => Math.round(x * 10 ** p) / 10 ** p;          // round to p places
const near = (a, b, tol) => Math.abs(a - b) <= tol + 1e-9;
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);   // validate.js trapTol
const sumK = n => n * (n + 1) / 2;
// The checker each typed number uses: answer, tolerance and traps (validate.js checkNumber).
const NUM = {};
function num(id, answer, tol, traps = [], how = '') {
  const spec = { answer, tolerance: tol, traps: traps.map(([value, code]) => ({ value, code, message: 'x' })) };
  NUM[id] = spec;
  ok(id + ' accepts its answer', V.checkNumber(spec, String(answer)).correct, V.checkNumber(spec, String(answer)));
  for (const [v, code] of traps) { ok(`${id} trap ${v} sits more than 1.5% from the answer`, Math.abs(v - answer) > Math.max(tol, TT(v)), [v, answer]); const r = V.checkNumber(spec, String(v)); ok(`${id} trap ${v} → ${code}`, !r.correct && r.code === code, r); }
  row(id, answer + (tol ? ` (± ${tol})` : '') + (traps.length ? '; traps ' + traps.map(([v, c]) => `${v} → ${c}`).join(', ') : ''), how);
}
function expr(id, answer, forms, traps, vars, how) {
  const q = { type: 'expression', answer, vars, traps: traps.map(([e, code]) => ({ expr: e, code, message: 'x' })) };
  for (const f of [answer, ...forms]) ok(`${id} accepts ${f}`, E.checkExpression(q, f).correct, E.checkExpression(q, f));
  for (const [t, code] of traps) { const r = E.checkExpression(q, t); ok(`${id} trap ${t} → ${code}`, !r.correct && r.code === code, r); }
  row(id, answer + (forms.length ? ' (also ' + forms.join('; ') + ')' : '') + (traps.length ? '; traps ' + traps.map(([v, c]) => `${v} → ${c}`).join(', ') : ''), how);
}
function choice(id, right, wrong, how) { ok(id + ': exactly one right option, all different', new Set([right, ...wrong.map(w => w[0])]).size === wrong.length + 1); row(id, right + '; wrong: ' + wrong.map(([t, c]) => `${t} → ${c}`).join(' · '), how); }
function fields(id, vals, how) { row(id, Object.entries(vals).map(([k, v]) => `${k} = ${v}`).join(', '), how); }

// ================================================================ the model
const FULL = 750, LAP = 45, RES = new Q(150);
const a = n => FULL - LAP * n;                                  // remaining after lap n (a1 = 705)
ok('a(n) = 705 − 45(n − 1) = 750 − 45n for n = 1..16', [...Array(16)].every((_, i) => a(i + 1) === 705 - 45 * i));
const laps = (() => { let n = 0; while (a(n + 1) >= 150) n++; return n; })();
ok('reserve: 13 laps (a13 = 165 ≥ 150, a14 = 120 < 150)', laps === 13 && a(13) === 165 && a(14) === 120);
const R = Q.of('0.98'), Cq = k => new Q(750).mul(R.pow(k - 1)), C = k => Cq(k).num();
const Lin = k => 750 - 15 * (k - 1);
const EOL = new Q(600);
const blocksGeo = (() => { let k = 1; while (EOL.lt(Cq(k))) k++; return k - 1; })();   // runs block k while C_k > 600
const blocksLin = (() => { let k = 1; while (600 < Lin(k)) k++; return k - 1; })();
ok('geometric: C12 = 600.55 > 600, C13 = 588.54 ≤ 600 → 12 blocks (1,200 cycles)', blocksGeo === 12 && r1(C(12), 2) === 600.55 && r1(C(13), 2) === 588.54);
ok('linear: C11 = 600 exactly (after 1,000 cycles) → 10 blocks', blocksLin === 10 && Lin(11) === 600);
ok('after 1,000 cycles (start of block 11): 612.8 Wh = 81.7% (Bosch: about 80%, F1)', r1(C(11)) === 612.8 && r1(100 * C(11) / 750) === 81.7);
const block = k => Cq(k).mul(100);                                 // A3: 100 cycles × that block's capacity
const Sgeo = n => new Q(75000).mul(new Q(1).sub(R.pow(n))).div(new Q(1).sub(R));
ok('S_n formula = term-by-term sum (n = 1..20, exact)', [...Array(20)].every((_, i) => { let s = new Q(0); for (let k = 1; k <= i + 1; k++) s = s.add(block(k)); return s.eq(Sgeo(i + 1)); }));
const kWh = q => r1(q.num() / 1000);
console.log('model: lifetime geo (12 blocks)', Sgeo(12).num(), 'kWh', kWh(Sgeo(12)), '· 10 blocks', kWh(Sgeo(10)), '· 11 blocks', kWh(Sgeo(11)), '· ceiling', 75000 / 0.02 / 1000, '· share', r1(100 * (1 - R.pow(12).num())));
const SlinWh = n => 100 * n * (750 + Lin(n)) / 2;
ok('linear lifetime (10 blocks) = 682,500 Wh, term by term', SlinWh(10) === [...Array(10)].reduce((s, _, i) => s + 100 * Lin(i + 1), 0) && SlinWh(10) === 682500);

// ================================================================ Lesson 1: arithmetic
row('**Lesson 1**', '', '');
num('ar-diff', -45, 0, [[45, 'diff-sign'], [705, 'term-not-diff']], 'readings 750, 705, 660, 615, 570: 705 − 750');
fields('ar-next', { 'after lap 5': a(5), 'after lap 6': a(6) }, '570 − 45, 525 − 45');
ok('ar-next', a(5) === 525 && a(6) === 480);
expr('ar-explicit', '705 - 45(n - 1)', ['750 - 45n', '-45n + 750'], [['705 - 45n', 'index-shift'], ['750 + 45n', 'diff-sign'], ['705 + 45(n - 1)', 'diff-sign'], ['45n - 750', 'diff-sign']], ['n'], 'a₁ = 705, d = −45');
num('ar-a10', a(10), 0, [[705 - 45 * 10, 'index-shift'], [750 + 450, 'diff-sign']], '750 − 45(10)');
num('ar-reserve', laps, 0, [[14, 'round-up-laps'], [Math.floor(750 / 45), 'ignore-reserve']], '750 − 45n ≥ 150 → n ≤ 13.33');
ok('ar-reserve: 600/45 = 13.33, 750/45 = 16.67', r1(600 / 45, 2) === 13.33 && Math.floor(750 / 45) === 16);
choice('ar-recursive', 'a₁ = 705, aₙ = aₙ₋₁ − 45', [['a₁ = 705, aₙ = aₙ₋₁ + 45', 'diff-sign'], ['aₙ = 750 − 45n', 'recursive-vs-explicit'], ['a₁ = 750, aₙ = aₙ₋₁ − 45', 'index-shift']], '');
num('ar-guide-diff', -40, 0, [[40, 'diff-sign']], 'guide bike 625, 585, 545, 505 (625 Wh is a real size, F7)');
expr('ar-guide-rule', '585 - 40(n - 1)', ['625 - 40n'], [['585 - 40n', 'index-shift'], ['625 + 40n', 'diff-sign']], ['n'], 'b₁ = 585, d = −40');
num('ar-guide-lap', 10, 0, [[9, 'index-shift']], '625 − 40n = 225 → n = 10 (585 − 40n = 225 gives 9)');
ok('ar-guide-lap', 625 - 40 * 10 === 225 && (585 - 225) / 40 === 9);
const tA = 576, tB = 384; const dT = (tB - tA) / (7 - 3), a1T = tA - 2 * dT;
fields('ar-two-terms', { d: dT, 'a₁': a1T, full: a1T - dT }, '(384 − 576) ÷ (7 − 3); a₁ = a₃ − 2d; full = a₁ − d');
ok('ar-two-terms: d = −48, a₁ = 672, full 720 (a real size, F7)', dT === -48 && a1T === 672 && a1T - dT === 720 && 720 - 48 * 3 === 576 && 720 - 48 * 7 === 384);
num('ar-two-terms-d', -48, 0, [[48, 'diff-sign'], [-64, 'two-term-gap']], '(384 − 576) ÷ 4 (trap: ÷ 3)');
num('ar-two-terms-a1', 672, 0, [[720, 'index-shift'], [480, 'diff-sign'], [624, 'two-term-gap']], '576 + 2(48)');
fields('ar-recursive-write', { 'first term': 585, 'added each lap': -40 }, 'b₁ = 585, bₙ = bₙ₋₁ − 40');
choice('ar-meaning', 'The battery loses 45 Wh on every lap', [['The battery has 45 Wh left', 'term-not-diff'], ['The battery lasts 45 laps', 'diff-as-count'], ['The battery loses 45% each lap', 'diff-as-percent']], '');
row('*knowledge check*', '', '');
num('kc-ar-1', -48, 0, [[48, 'diff-sign']], '720, 672, 624, 576');
expr('kc-ar-2', '672 - 48(n - 1)', ['720 - 48n'], [['672 - 48n', 'index-shift'], ['720 + 48n', 'diff-sign']], ['n'], '');
choice('kc-ar-3', 'a₁ = 672, aₙ = aₙ₋₁ − 48', [['a₁ = 720, aₙ = aₙ₋₁ − 48', 'index-shift'], ['a₁ = 672, aₙ = aₙ₋₁ + 48', 'diff-sign'], ['aₙ = 720 − 48n', 'recursive-vs-explicit']], '');

// ================================================================ Lesson 2: geometric
row('**Lesson 2**', '', '');
const shown = [1, 2, 3, 4].map(k => r1(C(k)));
ok('the fade table: 750, 735, 720.3, 705.9 (rounded to 0.1 Wh)', JSON.stringify(shown) === '[750,735,720.3,705.9]');
num('ge-ratio', 0.98, 0.001, [[-15, 'ratio-vs-diff'], [0.02, 'ratio-as-loss'], [1.02, 'ratio-inverted']], '735 ÷ 750 = 720.3 ÷ 735 = 0.98');
ok('ge-ratio: every ratio of the exact terms is 0.98', [2, 3, 4].every(k => Cq(k).div(Cq(k - 1)).eq(R)));
num('ge-next', r1(C(5)), 0.1, [[r1(C(5) * 0.98), 'index-shift'], [r1(705.9 + 15, 1), 'diff-sign']], '705.894 × 0.98 = 691.776');
expr('ge-rule', '750(0.98)^(k - 1)', ['765.3061(0.98)^k ✗', ].slice(1), [['750(0.98)^k', 'index-shift'], ['750(0.02)^(k - 1)', 'ratio-as-loss'], ['750 - 15(k - 1)', 'linear-for-geometric'], ['750(0.98)(k - 1)', 'power-as-product']], ['k'], 'C₁ = 750, r = 0.98');
num('ge-1000', r1(C(11)), 0.1, [[600, 'linear-for-geometric'], [r1(C(10)), 'index-shift']], 'start of block 11: 750(0.98)¹⁰');
num('ge-percent', r1(100 * C(11) / 750), 0.1, [[80, 'real-vs-model'], [r1(100 * C(11) / 750 - 100 + 100, 1) === 81.7 ? 98 : 0, 'ratio-as-percent']], '0.98¹⁰ = 0.817');
choice('ge-recursive', 'C₁ = 750, Cₖ = 0.98 · Cₖ₋₁', [['C₁ = 750, Cₖ = Cₖ₋₁ − 0.98', 'ratio-vs-diff'], ['C₁ = 750, Cₖ = Cₖ₋₁ − 15', 'linear-for-geometric'], ['C₁ = 750, Cₖ = 0.02 · Cₖ₋₁', 'ratio-as-loss']], '');
fields('ge-recursive-write', { 'first term': 625, 'multiplier': 0.97 }, 'a 625 Wh battery keeping 97% per block');
num('ge-eol', blocksGeo, 0, [[blocksLin, 'linear-for-geometric'], [13, 'eol-count']], 'C₁₂ = 600.55 > 600, C₁₃ = 588.54');
choice('ag-linear', 'Arithmetic (d = −15)', [['Geometric', 'arith-geom-swap'], ['Neither', 'pattern-missed']], '750, 735, 720, 705');
choice('ag-geom', 'Geometric (r = 0.98)', [['Arithmetic', 'arith-geom-swap'], ['Neither', 'pattern-missed']], '750, 735, 720.3, 705.9');
choice('ag-neither', 'Neither', [['Arithmetic', 'pattern-forced'], ['Geometric', 'pattern-forced']], '750, 740, 725, 700: differences −10, −15, −25; ratios 0.987, 0.980, 0.966');
ok('ag-neither: not arithmetic, not geometric', new Q(740).div(750).eq(new Q(725).div(740)) === false && 740 - 750 !== 725 - 740);
num('ag-compare', r1(C(11) - Lin(11)), 0.1, [[r1(C(12) - Lin(12)), 'index-shift']], '612.8 − 600 at block 11');
choice('ag-slows', 'The geometric model: it loses 2% of a smaller capacity each block', [['The linear model', 'arith-geom-swap'], ['They lose the same every block', 'same-loss']], 'geometric losses 15, 14.7, 14.41, …');
ok('ag-slows: geometric losses fall', r1(C(1) - C(2), 2) === 15 && r1(C(2) - C(3), 2) === 14.7 && r1(C(3) - C(4), 2) === 14.41);
choice('ge-meaning', 'Each block of 100 cycles, the battery keeps 98% of its capacity', [['It loses 98% each block', 'ratio-as-loss'], ['It loses 0.98 Wh each block', 'ratio-vs-diff'], ['It has 98% left after its whole life', 'ratio-as-total']], '');
row('*knowledge check*', '', '');
num('kc-ge-1', 0.98, 0.001, [[-16, 'ratio-vs-diff'], [0.02, 'ratio-as-loss']], '800, 784, 768.32: 784 ÷ 800');
ok('kc-ge-1: 800 × 0.98 = 784, × 0.98 = 768.32', new Q(800).mul(R).eq(784) && new Q(784).mul(R).eq(Q.of('768.32')));
expr('kc-ge-2', '800(0.98)^(k - 1)', [], [['800(0.98)^k', 'index-shift'], ['800 - 16(k - 1)', 'linear-for-geometric']], ['k'], '');
choice('kc-ge-3', 'Arithmetic (d = −12)', [['Geometric', 'arith-geom-swap'], ['Neither', 'pattern-missed']], '600, 588, 576, 564');

// ================================================================ Lesson 3: series
row('**Lesson 3**', '', '');
num('se-recharge', 45 * sumK(8), 0, [[45 * 8, 'last-term-only'], [45 * 8 * 8, 'n-times-last']], '45(1 + 2 + … + 8) = 45 × 36');
num('se-lin-terms', 10, 0, [[9, 'count-terms'], [11, 'eol-count']], '750, 735, …, 615: (615 − 750) ÷ (−15) + 1');
num('se-lin-life', SlinWh(10) / 1000, 0.1, [[100 * 750 * 10 / 1000, 'n-times-first'], [SlinWh(10) / 2000, 'half-sum']], '10(75,000 + 61,500) ÷ 2 Wh = 682,500 Wh');
fields('se-geo-parts', { 'a₁': 75000, r: 0.98, n: 12 }, 'block 1 = 100 × 750 Wh; 12 blocks to end of life');
num('se-geo-10', kWh(Sgeo(10)), 0.1, [[750, 'n-times-first'], [kWh(Sgeo(9)), 'count-terms']], '75,000(1 − 0.98¹⁰) ÷ 0.02 Wh');
num('se-geo-life', kWh(Sgeo(12)), 0.1, [[900, 'n-times-first'], [kWh(Sgeo(11)), 'count-terms'], [r1(75 * (1 - 0.98 ** 12) / 0.98, 1), 'series-denominator']], '75,000(1 − 0.98¹²) ÷ (1 − 0.98)');
choice('se-converge', 'Yes: |r| = 0.98 < 1, so the terms shrink toward 0 fast enough', [['No: it has infinitely many terms', 'infinite-means-infinite'], ['No: 0.98 is too close to 1', 'close-to-one'], ['Only if the first term is small', 'first-term-matters']], '');
num('se-infinite', 3750, 0.1, [[r1(75 / 0.98, 1), 'inf-formula-r'], [75, 'first-term-only']], '75,000 ÷ (1 − 0.98) Wh = 3,750,000 Wh');
choice('se-ceiling', 'Real batteries are retired at about 80% and also age with time', [['The formula is only an estimate of 3,750', 'ceiling-as-estimate'], ['Because 0.98 rounds the numbers', 'rounding-blame']], 'disclaimer 4 (F2, F3, F6)');
choice('se-which-sum', '1,000 + 500 + 250 + … (r = 0.5)', [['1,000 + 1,020 + 1,040.4 + … (r = 1.02)', 'diverge-growth'], ['1,000 + 1,000 + 1,000 + … (r = 1)', 'diverge-one'], ['1,000 − 1,500 + 2,250 − … (r = −1.5)', 'diverge-negative']], 'only |r| < 1 converges; sum 2,000');
num('se-share', r1(100 * (1 - R.pow(12).num())), 0.1, [[r1(100 * R.pow(12).num()), 'share-complement']], 'S₁₂ ÷ S∞ = 1 − 0.98¹²');
num('se-compare', r1(kWh(Sgeo(12)) - SlinWh(10) / 1000), 0.1, [[r1(kWh(Sgeo(11)) - SlinWh(10) / 1000), 'count-terms']], '807.3 − 682.5');
row('*knowledge check*', '', '');
num('kc-se-1', 40 * sumK(6), 0, [[240, 'last-term-only'], [1440, 'n-times-last']], '40(1 + … + 6) = 40 × 21');
const S800 = n => new Q(80000).mul(new Q(1).sub(R.pow(n))).div(new Q(1).sub(R));
num('kc-se-2', kWh(S800(5)), 0.1, [[400, 'n-times-first'], [kWh(S800(4)), 'count-terms']], '80,000(1 − 0.98⁵) ÷ 0.02 Wh');
num('kc-se-3', 4000, 0.1, [[r1(80 / 0.98, 1), 'inf-formula-r']], '80,000 ÷ 0.02 Wh');

// ================================================================ Lesson 4: sigma
row('**Lesson 4**', '', '');
choice('sg-expand', '45 + 90 + 135 + 180', [['45 + 45 + 45 + 45', 'sigma-index-ignored'], ['45 · 4', 'sigma-index-ignored'], ['45 + 46 + 47 + 48', 'sigma-add-index']], 'Σ_{k=1}^{4} 45k');
num('sg-value', 450, 0, [[180, 'sigma-index-ignored'], [45 + 90 + 135, 'count-terms']], '45 × 10');
num('sg-count', 8, 0, [[7, 'count-terms'], [10, 'sigma-upper-as-count']], 'Σ_{k=3}^{10}: 10 − 3 + 1');
num('sg-constant', 1200, 0, [[100, 'const-sum']], 'Σ_{k=1}^{12} 100 = 12 × 100 (the cycles to end of life)');
expr('sg-write-term', '45k', [], [['45', 'sigma-index-ignored'], ['k + 45', 'sigma-add-index'], ['45(k - 1)', 'index-shift']], ['k'], 'Σ_{k=1}^{8} 45k = 1,620');
fields('sg-write-limits', { lower: 1, upper: 8 }, 'bikes that did 1 to 8 laps');
expr('sg-write-geo', '75000(0.98)^(k - 1)', [], [['75000(0.98)^k', 'index-shift'], ['750(0.98)^(k - 1)', 'block-not-cycles'], ['75000 - 1500(k - 1)', 'linear-for-geometric']], ['k'], 'Σ_{k=1}^{12}');
num('sg-read-life', SlinWh(10), 0, [[750000, 'n-times-first']], 'Σ_{k=1}^{10} 100(750 − 15(k − 1)) = 682,500 Wh');
choice('sg-prop-const', 'Σ 45k = 45 Σ k', [['Σ 45k = 45 + Σ k', 'const-add'], ['Σ 45k = Σ 45 · Σ k', 'sigma-product']], '');
num('sg-sumk', sumK(20), 0, [[400, 'sigma-square'], [20, 'sigma-upper-as-count']], '20 × 21 ÷ 2');
num('sg-split', 750 * 13 - 45 * sumK(13), 0, [[750 - 45 * sumK(13), 'const-once'], [750 * 13 - 45 * 13, 'sigma-index-ignored']], '750(13) − 45(91)');
ok('sg-split term by term', [...Array(13)].reduce((s, _, i) => s + (750 - 45 * (i + 1)), 0) === 5655);
choice('sg-infinite', 'Σ_{k=1}^{∞} 75,000(0.98)^(k−1) = 3,750,000 Wh', [['Σ_{k=1}^{∞} 75,000(0.98)^(k−1) has no sum', 'infinite-means-infinite'], ['Σ_{k=1}^{12} 75,000(0.98)^(k−1) = 3,750,000 Wh', 'finite-vs-infinite']], '');
row('*knowledge check*', '', '');
num('kc-sg-1', 40 * sumK(5), 0, [[200, 'sigma-index-ignored']], 'Σ_{k=1}^{5} 40k');
expr('kc-sg-2', '40k', [], [['40', 'sigma-index-ignored'], ['k + 40', 'sigma-add-index']], ['k'], 'recharge for 1..6 laps at 40 Wh');
num('kc-sg-3', 2 * sumK(10) + 3 * 10, 0, [[2 * sumK(10) + 3, 'const-once']], 'Σ_{k=1}^{10}(2k + 3) = 2(55) + 30');

// ---- field traps (each box checked on its own by validate.js checkFields)
const FT = (id, fieldsSpec, right, wrongs) => { const fs = fieldsSpec.map(f => ({ ...f, traps: (f.traps || []).map(([value, code]) => ({ value, code, message: 'x' })) }));
  ok(id + ' accepts its answers', V.checkFields(fs, right).correct, V.checkFields(fs, right));
  for (const [fid, v, code] of wrongs) { const r = V.checkFields(fs, { ...right, [fid]: String(v) }); const f = r.fields.find(x => x.id === fid) || r.fields[fs.findIndex(x => x.id === fid)]; ok(`${id} ${fid} ${v} → ${code}`, !r.correct && f && f.code === code, r.fields); } };
FT('ar-next', [{ id: 'l5', answer: 525, traps: [[615, 'diff-sign']] }, { id: 'l6', answer: 480, traps: [[660, 'diff-sign']] }], { l5: '525', l6: '480' }, [['l5', 615, 'diff-sign'], ['l6', 660, 'diff-sign']]);
FT('ar-recursive-write', [{ id: 'first', answer: 585, traps: [[625, 'index-shift']] }, { id: 'step', answer: -40, traps: [[40, 'diff-sign']] }], { first: '585', step: '-40' }, [['first', 625, 'index-shift'], ['step', 40, 'diff-sign']]);
FT('ge-recursive-write', [{ id: 'first', answer: 625, traps: [[606.25, 'index-shift']] }, { id: 'mult', answer: 0.97, tolerance: 0.001, traps: [[0.03, 'ratio-as-loss']] }], { first: '625', mult: '0.97' }, [['first', 606.25, 'index-shift'], ['mult', 0.03, 'ratio-as-loss']]);
ok('ge-recursive-write: 625 × 0.97 = 606.25', new Q(625).mul(Q.of('0.97')).eq(Q.of('606.25')));
FT('se-geo-parts', [{ id: 'a1', answer: 75000, traps: [[750, 'block-not-cycles']] }, { id: 'r', answer: 0.98, tolerance: 0.001, traps: [[0.02, 'ratio-as-loss']] }, { id: 'n', answer: 12, traps: [[11, 'eol-count'], [1200, 'cycles-as-blocks']] }], { a1: '75000', r: '0.98', n: '12' }, [['a1', 750, 'block-not-cycles'], ['r', 0.02, 'ratio-as-loss'], ['n', 11, 'eol-count'], ['n', 1200, 'cycles-as-blocks']]);
FT('sg-write-limits', [{ id: 'lo', answer: 1, traps: [[0, 'index-shift']] }, { id: 'hi', answer: 8, traps: [[45, 'sigma-upper-as-count'], [360, 'sigma-upper-as-count']] }], { lo: '1', hi: '8' }, [['lo', 0, 'index-shift'], ['hi', 45, 'sigma-upper-as-count'], ['hi', 360, 'sigma-upper-as-count']]);
ok('ar-two-terms-a1 traps 720, 480, 624 and d trap −64 = −192 ÷ 3', 720 !== 672 && 480 !== 672 && 624 !== 672 && 576 + 2 * -48 === 480 && 576 + 48 === 624 && -192 / 3 === -64);

// ================================================================ practice generators (every combination)
const CAPS = [400, 500, 540, 600, 625, 720, 750, 800];       // F7's capacities
let combos = 0;
const P = { ar: 0, laps: 0, ge: 0, type: 0, sa: 0, sg: 0, ev: 0, cnt: 0 };
for (const F of CAPS) for (let d = 20; d <= 60; d += 5) for (let n = 2; n <= 12; n++) { if (F - d * n < 0.2 * F) continue;
  const ans = F - d * n; ok('p-ar-term traps differ', ans !== F - d * (n - 1) && ans !== F + d * n); P.ar++; combos++; }
for (const F of CAPS) for (let d = 20; d <= 60; d += 5) { const ans = Math.floor(0.8 * F / d), up = Math.ceil(0.8 * F / d), all = Math.floor(F / d);
  ok('p-ar-laps: answer leaves ≥ 20%', F - d * ans >= 0.2 * F && F - d * (ans + 1) < 0.2 * F); if (up === ans || all === ans) { /* the trap is dropped for this sheet */ } P.laps++; combos++; }
for (const F of CAPS) for (const rr of ['0.96', '0.97', '0.98']) for (let k = 2; k <= 8; k++) { const v = new Q(F).mul(Q.of(rr).pow(k - 1)).num(), ans = r1(v), shift = r1(F * Number(rr) ** k), lin = r1(F - F * (1 - Number(rr)) * (k - 1));
  ok(`p-ge-term ${F} ${rr} ${k}: index-shift trap more than 1.5% away`, Math.abs(shift - ans) > TT(shift)); if (Math.abs(lin - ans) > TT(lin)) P.linTrap = (P.linTrap || 0) + 1; P.ge++; combos++; }
for (const F of CAPS) for (let d = 10; d <= 30; d += 5) for (const rr of ['0.96', '0.97', '0.98']) { // classify: arithmetic, geometric, neither (differences d, 2d, 3d)
  const ar = [0, 1, 2, 3].map(i => F - d * i), ge = [0, 1, 2, 3].map(i => new Q(F).mul(Q.of(rr).pow(i))), ne = [F, F - d, F - 3 * d, F - 6 * d];
  ok('p-ag-type geometric is not arithmetic', !ge[1].sub(ge[0]).eq(ge[2].sub(ge[1]))); ok('p-ag-type neither is neither', ne[1] - ne[0] !== ne[2] - ne[1] && !new Q(ne[1]).div(ne[0]).eq(new Q(ne[2]).div(ne[1]))); P.type++; combos++; }
for (const d of [20, 25, 30, 35, 40, 45, 50, 55, 60]) for (let m = 4; m <= 12; m++) { const ans = d * sumK(m); ok('p-se-arith traps differ', ans !== d * m && ans !== d * m * m); P.sa++; combos++; }
for (const F of CAPS) for (const rr of ['0.96', '0.97', '0.98']) for (let N = 3; N <= 10; N++) { const q = Q.of(rr), S = new Q(100 * F).mul(new Q(1).sub(q.pow(N))).div(new Q(1).sub(q)), ans = kWh(S), first = r1(100 * F * N / 1000), shift = kWh(new Q(100 * F).mul(new Q(1).sub(q.pow(N - 1))).div(new Q(1).sub(q)));
  ok(`p-se-geo ${F} ${rr} ${N}: traps more than 1.5% apart`, Math.abs(first - ans) > TT(first) && Math.abs(shift - ans) > TT(shift) && Math.abs(first - shift) > TT(first)); P.sg++; combos++; }
for (let a0 = 2; a0 <= 9; a0++) for (let b = 2; b <= 6; b++) for (let n = 5; n <= 12; n++) { const ans = a0 * n + b * sumK(n); let s = 0; for (let k = 1; k <= n; k++) s += a0 + b * k;
  ok('p-sg-eval = term by term, trap differs', ans === s && ans !== a0 + b * sumK(n)); P.ev++; combos++; }
for (let m = 2; m <= 6; m++) for (let n = m + 3; n <= m + 15; n++) { ok('p-sg-count trap differs', n - m + 1 !== n - m && n - m + 1 !== n); P.cnt++; combos++; }
console.log('practice combinations:', P, 'total', combos);

// ================================================================ final rounds
const ROUNDS = [
  { F: 540, d: 30, n: 7, r: '0.97', k: 6, type: ['geometric', [400, 388, 376.36, 365.07], '0.97'], m: 8, N: 6, read: [3, 2, 5], prop: 8 },
  { F: 600, d: 35, n: 9, r: '0.98', k: 7, type: ['arithmetic', [720, 696, 672, 648]], m: 6, N: 5, read: [2, 5, 6], prop: 10 },
  { F: 500, d: 25, n: 11, r: '0.95', k: 9, type: ['neither', [800, 790, 770, 740]], m: 9, N: 8, read: [5, -1, 4], prop: 12 },
  { F: 625, d: 50, n: 6, r: '0.96', k: 5, type: ['geometric', [500, 480, 460.8, 442.37], '0.96'], m: 8, N: 7, read: [4, 3, 5], prop: 9 }
];
const LESSON_NUMS = new Set([-45, 525, 480, 300, 13, -40, 10, 576, 384, -48, 672, 0.98, 691.8, 612.8, 81.7, 12, 1620, 682.5, 685.8, 807.3, 3750, 21.5, 124.8, 840, 4000, 450, 8, 1200, 210, 5655, 600, 140]);
const fin = [];
ROUNDS.forEach((X, i) => {
  const q = Q.of(X.r), rn = Number(X.r), Fa = X.F - X.d;
  const v = {
    'f-ar-rule': `${Fa} − ${X.d}(n − 1)  =  ${X.F} − ${X.d}n`,
    'f-ar-term': X.F - X.d * X.n,
    'f-ar-recursive': `a₁ = ${Fa}, aₙ = aₙ₋₁ − ${X.d}`,
    'f-ge-ratio': rn,
    'f-ge-term': r1(new Q(X.F).mul(q.pow(X.k - 1)).num()),
    'f-ag-type': X.type[0],
    'f-se-arith': X.d * sumK(X.m),
    'f-se-geo': kWh(new Q(100 * X.F).mul(new Q(1).sub(q.pow(X.N))).div(new Q(1).sub(q))),
    'f-se-inf': r1(100 * X.F / (1 - rn) / 1000, 1),
    'f-sg-read': X.read[0] * sumK(X.read[2]) + X.read[1] * X.read[2],
    'f-sg-write': `${100 * X.F}(${X.r})^(k − 1), k = 1 to ${X.N}`,
    'f-sg-prop': X.F * X.prop - X.d * sumK(X.prop)
  };
  ok(`R${i + 1}: infinite ceiling exact`, new Q(100 * X.F).div(new Q(1).sub(q)).eq(new Q(Math.round(v['f-se-inf'] * 1000))) || new Q(100 * X.F).div(new Q(1).sub(q)).num() / 1000 === v['f-se-inf']);
  ok(`R${i + 1}: f-ar-rule expression check`, E.equivalent(`${Fa} - ${X.d}(n - 1)`, `${X.F} - ${X.d}n`) && !E.equivalent(`${Fa} - ${X.d}n`, `${X.F} - ${X.d}n`));
  ok(`R${i + 1}: f-sg-write expression check`, E.equivalent(`${100 * X.F}(${X.r})^(k - 1)`, `${100 * X.F}*${X.r}^(k-1)`) && !E.equivalent(`${100 * X.F}(${X.r})^k`, `${100 * X.F}(${X.r})^(k - 1)`));
  { const t1 = r1(100 * X.F * X.N / 1000), t2 = kWh(new Q(100 * X.F).mul(new Q(1).sub(q.pow(X.N - 1))).div(new Q(1).sub(q))), t3 = r1(new Q(X.F).mul(q.pow(X.k)).num()), t4 = r1(100 * X.F / rn / 1000, 1);
    ok(`R${i + 1}: traps more than 1.5% from answers (f-se-geo ${t1}, ${t2}; f-ge-term ${t3}; f-se-inf ${t4})`, Math.abs(t1 - v['f-se-geo']) > TT(t1) && Math.abs(t2 - v['f-se-geo']) > TT(t2) && Math.abs(t1 - t2) > TT(t1) && Math.abs(t3 - v['f-ge-term']) > TT(t3) && Math.abs(t4 - v['f-se-inf']) > TT(t4)); }
  ok(`R${i + 1}: f-sg-prop term by term`, [...Array(X.prop)].reduce((s, _, j) => s + X.F - X.d * (j + 1), 0) === v['f-sg-prop']);
  ok(`R${i + 1}: f-sg-read term by term`, [...Array(X.read[2])].reduce((s, _, j) => s + X.read[0] * (j + 1) + X.read[1], 0) === v['f-sg-read']);
  if (X.type[0] === 'geometric') ok(`R${i + 1}: the type sequence is geometric`, X.type[1].every((t, j) => near(r1(X.type[1][0] * Number(X.type[2]) ** j, 2), t, 0.001)));
  if (X.type[0] === 'arithmetic') ok(`R${i + 1}: arithmetic`, X.type[1].every((t, j) => t === X.type[1][0] - 24 * j));
  ok(`R${i + 1}: no number repeats a lesson answer`, ['f-ar-term', 'f-ge-term', 'f-se-arith', 'f-se-geo', 'f-se-inf', 'f-sg-read', 'f-sg-prop'].every(id => !LESSON_NUMS.has(v[id])), Object.values(v));
  ok(`R${i + 1}: traps ≠ answers`, X.F - X.d * (X.n - 1) !== v['f-ar-term'] && 1 - rn !== rn && X.d * X.m !== v['f-se-arith'] && X.F * X.prop - X.d * X.prop !== v['f-sg-prop'] && X.F - X.d * sumK(X.prop) !== v['f-sg-prop']);
  fin.push(v);
});
console.log('\n| Item | Round A | Round B | Round C | Round D |\n|---|---|---|---|---|');
for (const id of Object.keys(fin[0])) console.log(`| ${id} | ${fin.map(v => v[id]).join(' | ')} |`);
console.log('\n' + out.join('\n'));
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 Corrections to the research numbers

| Brief said | Recomputed | Why |
|---|---|---|
| "Capacity is still above 80% (600 Wh) after 11 blocks (0.98¹¹ ≈ 0.8007), and drops below it in block 12 (≈ 0.785)" | Capacity *during* block 12 is 0.98¹¹ × 750 = 600.55 Wh, still above 80%. It first drops below at the start of block 13 (588.54 Wh). | 0.98¹¹ is C₁₂, the capacity at the start of block 12 |
| "To end of life (11 blocks): Σ ≈ 747,000 Wh ≈ 747 kWh" | 12 blocks: ≈ 807,312 Wh ≈ 807.3 kWh (747.3 kWh is 11 blocks) | follows from the row above |
| "Linear fade of 15 Wh per block … also reaches 600 after 11 blocks" | 750 − 15(k − 1) = 600 at k = 11: after 10 blocks (1,000 cycles) | the linear model runs 10 blocks, 682.5 kWh |
| Lap model, reserve, the infinite ceiling (3,750 kWh) | unchanged | — |

### A10.3 Corrections at review (owner-approved 2026-12-05)

| Spec said | Corrected | Why |
|---|---|---|
| `ar-two-terms-a1`: 624 → `diff-sign` ("Going back to lap 1 adds energy.") | 480 → `diff-sign` (576 + 2(−48)); 624 → `two-term-gap` ("Lap 3 to lap 1 is two steps back, not one.") | 624 is a₂, one step back from lap 3, so it's a step-count slip; 480 is the sign slip the feedback describes |
| A9: "No final number repeats a lesson answer" | "No computed final value repeats a lesson answer", ratios excepted | `f-ge-ratio` = 0.98 in round B (= `ge-ratio`), and A10's own check already leaves `f-ge-ratio` out |
| A6 Lesson 4: `sg-constant` listed 4th in guided practice | accepted as built: it sits in the prediction reveal with the property items | the reveal groups the items the prediction answers; difficulty still rises |

## A11. Sources

From the approved brief (`curriculum/mtb-research/algebra-2-u8-sequences-and-series.md`):
- **F1, F2:** Bosch eBike Systems, "PowerTube / CompactTube", https://www.bosch-ebike.com/en/products/batteries/powertube-compacttube (section "For many years of service", footnotes 3 and 4)
- **F3, F4:** Bosch eBike Systems, "Your eBike Battery Guide" (EN-GB), https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Akku_Guide/Akku_Guide/Bosch-eBike-Akkuguide-EN-GB.pdf (PDF page 6)
- **F5:** Bosch eBike Systems, "Battery Guide 2022", https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Broschueren/MY2022/Bosch-eBike-Batteryguide-MY22-EN-RZ.pdf (PDF page 13)
- **F6:** Mishra et al., National Renewable Energy Laboratory, "Analysis of Degradation in Residential Battery Energy Storage Systems for Rate-Based Use-Cases", https://www.osti.gov/pages/servlets/purl/1603260 (PDF pages 23 and 25)
- **F7:** Bosch eBike Systems, "Batteries", https://www.bosch-ebike.com/en/products/batteries
- **Career:** O*NET 49-3091.00 Bicycle Repairers, https://www.onetonline.org/link/summary/49-3091.00

**Standards:** the Common Core pages linked in A2 (HSF/IF, HSF/BF, HSF/LE, HSA/SSE), confirmed 2026-12-05.

**Not used:**
- F8 (Bosch's care tips): the lab gives no care advice (disclaimer 3)
- the runner-up's facts (R1–R5, the eliminator bracket)
- the unverified retailer figures in the brief's §11

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `cycle-count`, at `learning-lab/cycle-count/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `alg2.arithmetic-sequences`
  - skills: all 13 in A2
  - `tracking.gameId: 'cycle-count'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `alg2.arithmetic-sequences` | `#laps` |
  | `alg2.geometric-sequences` | `#fade` |
  | `alg2.series` | `#lifetime` |
  | `alg2.summation-notation` | `#sigma` |

  Each goes in the activity's `stages`.
- **Where it's listed:** first on the four Algebra 2 Unit 8 topic pages. The Suspension & Systems Lab stays listed under Geometric Sequences and Series; it isn't replaced. The Ski Algebra 2 topic pages list Cycle Count under "Also in Mountain biking".
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other math labs do. With no `from`, Exit goes to `classes/algebra-2/arithmetic-sequences/`.
- **The topic hooks (owner's decision at Gate B):** replace the MTB hooks in `content/classes/curriculum.mjs` that describe training plans, which the MTB limits rule out:
  - Arithmetic Sequences: "An e-bike battery that uses the same energy every lap of a loop drops by the same number of watt hours each time: an arithmetic sequence."
  - Geometric Sequences: "A battery that keeps the same percentage of its capacity every 100 charges fades as a geometric sequence."
  - Series: "Adding up the energy a battery delivers over hundreds of charges is a series, and an infinite geometric series gives its theoretical ceiling."
  - Summation Notation (no MTB hook yet): "Σ notation writes a fleet's whole recharge total on one line."
  
  If the owner keeps the current hooks, nothing in `curriculum.mjs` changes.

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with:
  - four missions
  - the final with rounds A–D (the `final.firstTry` pass rule, 10 of 12)
  - the extension (the Battery Life Card)
  - the report
- **Questions:**
  - `ask.js` types `choice`, `number` (with `tolerance`), `fields` and `expression` (`expr.js`, with `vars` n or k).
  - The written answer `se-explain` uses the shared `writtenResponse`.
  - Options use a deterministic shuffle. No final item's right answer sits in the same option position in all four rounds (B7).
- **Math:**
  - **Arithmetic values and sums:** exact, with `frac.js` and whole numbers.
  - **Geometric values (Cₖ, Sₙ, S∞):** computed in floating point from the model, and rounded only for display and answers. Numbers like 0.98¹² overflow `frac.js`'s whole-number fractions. The tests recompute every one with exact BigInt rationals (A10.1). This is the same approach as the Suspension & Systems Lab's float layer.
  - **Expression answers:** `expr.js` `checkExpression`. It already accepts 750(0.98)^(k − 1) and its equivalent forms (checked 2026-12-05).
- **No new kit module is expected.**
  - **Σ display:** a small lab-local formatter writes Σ_{k=1}^{8} 45k with stacked limits (CSS), and gives screen readers "the sum, for k from 1 to 8, of 45k".
  - If the implementer finds the formatter belongs in the kit (later units may need it), they propose it in the report for the owner's sign-off.
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the steppers, sliders and `segs` pickers
  - `plot.js` for the fade chart and the partial-sums chart

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 lap planner | battery picker 500 / 625 / 750 (`segs`); Wh-per-lap stepper 30–60 by 5; lap stepper (arrow keys) | the gauge; the readings table with differences; the 20% reserve line; the explicit and recursive rules; laps before the reserve | aₙ = F − dn; floor(0.8F ÷ d) | 750 at 45 (the guest bike), 625 at 40 (the guide) | no | the gauge jumps, no drain animation |
| L2 fade bench | blocks slider 0–15; "keeps per block" stepper 0.96–0.99; "loses per block" stepper 10–20 Wh | both models on one chart with the 80% line; the table with differences and ratios; each model's end-of-life block | Cₖ = 750rᵏ⁻¹ and 750 − L(k − 1); the end-of-life rule (A4) | the lesson's pair (0.98 and 15 Wh) | no | none |
| L3 recharge tally | bikes stepper 2–12; Wh-per-lap stepper; "pair them up" toggle | each bike's energy; the pairs and their equal totals; n(a₁ + aₙ)/2 | d·k; d·m(m + 1)/2 | 8 bikes at 45 | no | pairs appear without animation |
| L3 lifetime meter | block stepper (arrow keys); model switch (geometric / linear); "keep going past 80%" switch | stacked block energies; the running total Sₙ; the end-of-life marker; the ceiling S∞; share of the ceiling | the series formulas; S∞ = a₁/(1 − r) | the lesson's battery | no | the stack redraws in one step |
| L4 sigma builder | term shape picker (a + dk, c·rᵏ⁻¹); number steppers; lower and upper limit steppers | the expanded terms (first four, …, last); the term count; the total; the properties panel (na + dΣk) | term by term and by the properties, which must agree | tonight's recharge; the linear lifetime; the geometric lifetime; the cycle count | no | none |

- The drawing never decides a result: every graded answer is checked against the model's numbers.
- Every on-screen number is computed (no typed-in values).
- **Charts:** each has a text description and a table of its points.

## B4. Progress, XP and reporting

- **Question kinds:** `cycle-count:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each lesson item is mapped to the skills in its A7 Skill column, and each final item to the skills in its A7 row.
- **Practice:**
  - two generated kinds per lesson: `p-ar-term`, `p-ar-laps`, `p-ge-term`, `p-ge-type`, `p-se-arith`, `p-se-geo`, `p-sg-eval`, `p-sg-count`
  - each sheet gets a question key, so it counts as new questions
  - 51 lesson items, 12 knowledge-check items, 8 practice kinds and 12 final items make **83 question kinds**. `se-explain` is a written answer, saved for the tutor, not a kind.
- **The final:** `cycle-count.final` in `supabase/rewards.sql`, with a `reward_activities` row `cycle-count` (type lab, course `alg2`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 report groups
  - the written answer (`se-explain`)
  - predictions made
  - buttons to revisit each mission
- **The tutor panel** lists `se-explain` with the label "What 807 kWh means, and why 3,750 kWh isn't a forecast".

## B5. Visual and accessibility requirements

- **Art:** original SVG only:
  - the tour loop as a simple map line
  - the battery gauge
  - the fade chart and the partial-sums chart
  - a plain e-MTB silhouette for the opening
  
  No photos are needed. If the owner adds photos of e-bikes or batteries, record their licensing and keep brand names and logos out of frame. No real battery or bike may be presented as Kestrel Ridge's.
- **Notation:**
  - subscripts (aₙ, Cₖ, Sₙ, S∞) and Σ with limits, all with spoken versions (`q.speak`): "a sub n", "C sub k", "the sum, for k from 1 to 8, of 45k"
  - the page font needs the symbol fallback for Σ, ∞ and the subscript characters, checked in a zoomed screenshot (as Drawing Board did for √ and ∠)
- **Marks:** the 80% line and the reserve line are dashed and labelled in words. The two models use different line styles (solid and dashed) and are named in a legend, never told apart by colour alone.
- **The framework's checklist** (§5) applies in full.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The battery, the tour company and every number in this lab are fictional classroom data. Real e-bike range depends on the rider, the support mode, the bike, temperature, wind and surface.`
2. `The capacity models are simplified. Real batteries don't lose exactly the same percentage every 100 charges, and they also age with time, even when not used. Bosch's published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer's, not a rule for every battery.`
3. `This lab isn't battery-care, charging or riding advice. Follow your battery manufacturer's instructions.`
4. `The infinite total is a mathematical ceiling. No real battery reaches it: batteries are usually retired at about 80% of their original capacity.`
5. `Real companies are mentioned as context only. Mathlete isn't affiliated with them.`

All five appear on the opening screen and on the Battery Life Card. Also:
- **String 1** appears in Lesson 1 beside the lap planner.
- **String 2** appears in Lesson 2 beside the fade bench.
- **String 4** appears in Lesson 3 beside the lifetime meter's ceiling, and with `se-infinite`'s solution.

If the owner chooses not to name Bosch (Gate B), string 2 becomes: `The capacity models are simplified. Real batteries don't lose exactly the same percentage every 100 charges, and they also age with time, even when not used. One major e-bike system maker's published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer's, not a rule for every battery.`

## B7. Acceptance criteria

1. **The tests, `scripts/test-cycle-count.mjs`,** recompute every A10 value independently, with exact BigInt rationals for the geometric values. They also check every question of every practice generator (all combinations) and every final round:
   - each question is well formed and accepts its own answer (and its equivalent forms)
   - every trap returns its own code and sits more than 1.5% (and more than the tolerance) from its answer
   - every multiple-choice item has exactly one right option
   - no final item's right option sits in the same position in all four rounds
   - no final number repeats a lesson answer
   - every misconception code is named in A8
2. Every one of the 13 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them. There are 83 kinds.
3. The four Algebra 2 Unit 8 topic pages list Cycle Count first and open the right mission. The course map no longer shows Arithmetic Sequences and Summation Notation as "nothing yet" for MTB.
4. The Ski Algebra 2 topic pages list it under "Also in Mountain biking".
5. Every interactive computes from the model; nothing is typed in.
6. The disclaimers in B6 are present, and check-site enforces them.
7. Everything works by keyboard, including the steppers, the lap planner, the fade bench and the sigma builder.
8. Feedback is announced; each chart has a text description and a table; Σ and the subscripts are read as words.
9. Reduced motion is respected.
10. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
11. `node scripts/check-site.mjs` and every offline suite pass.
12. The Battery Life Card prints on one Letter page in black, both blank and with a long written answer.
13. A browser run-through is done as a student, or recorded as not run. It covers:
    - every mission, with wrong and right answers
    - a reload
    - the final at 10 of 12
    - the Battery Life Card and its print
    - a focus check that no button loses keyboard focus after it's pressed
    - a zoomed screenshot of Σ, ∞ and the subscripts

## B8. Non-goals

- **No advice:** no battery-care, charging, storage or riding advice, no range promise for a real bike, and no recommendation of a battery size or support mode (disclaimer 3; the MTB limits). F8's care tips are not used.
- **No training plans:** no weekly distance or time increases (the MTB limits).
- **No real products:** no Bosch product, logo or model name is presented as Kestrel Ridge's battery. Bosch, NREL and O*NET are named only as sources.
- **No battery chemistry or physics:** no voltage, amp-hours, temperature effects or charging curves beyond the brief's quoted definitions.
- **No forecast:** the infinite sum is always labelled a ceiling (disclaimer 4), and the fade models are always labelled models (disclaimer 2).
- **Nothing from the runner-up:** no eliminator-bracket content.
- No new XP system, no AI grading and no mastery claims.
