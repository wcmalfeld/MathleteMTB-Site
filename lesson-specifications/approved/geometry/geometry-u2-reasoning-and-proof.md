---
slug: geometry-u2-reasoning-and-proof
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-08
approval_note: "Approved in chat (Gate B): chose “Approve, with hooks (Recommended)” for “Center Line: The Alignment Table”, including the four proposed Unit 2 topic hooks."
previous: curriculum/mtb-research/geometry-u2-reasoning-and-proof.md
---

# Lesson specification: Center Line: The Alignment Table

**Mathlete MTB · Geometry · Unit 2: Reasoning and Proof**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-08: the owner chose "Alignment table (Recommended)" and asked to "go with all your recommendations". That covers:
> - the concept: a bike shop's frame-inspection table, where a real gauge's if-then rules, a fictional inspection log and the frame's two mirror-image rear triangles carry the whole unit
> - naming Park Tool as the source of the real rules, with no logo or product photos
> - hub widths as classroom assumptions
> - the brief's four disclaimers
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F14).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Logical Reasoning → Conditional Statements → Geometric Proofs → Congruence Statements. It's also the shop's order: read the log, read the rules, prove what the numbers mean, then compare the two sides.
> - **One model runs through all four lessons:** the ten-frame inspection log (A5), the gauge's rules (F3–F5, F8) and the frame's two triangles, △HSL and △HSR.
> - **The congruence of the two triangles is given, never proved** (brief A2). Proving triangles congruent (SSS, SAS…) is Unit 3, Panel Point's unit. This lab writes congruences, names corresponding parts and uses CPCTC.
> - **Truth values are computed from data.** Each statement about frames is checked against the log, so "true", "false" and every counterexample come from the model, not from the author.
> - **The final has 12 items, three per lesson,** and covers all 12 skills. Pass: **10 of 12** on the first try (83%). Every value can be found by hand.
> - **Two new kit modules,** `logic.js` (conditionals over a set of cases) and `congruence.js` (congruence statements and their correspondence), plus two new question types, `congruence` and `proof` (B2).
> - **Proposed topic hooks** for the four Unit 2 topics, which have none yet (B1). Adding them is the owner's call.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 2: Reasoning and Proof |
| Lessons | 1. Logical Reasoning (`geo.logical-reasoning`) · 2. Conditional Statements (`geo.conditional-statements`) · 3. Geometric Proofs (`geo.geometric-proofs`) · 4. Congruence Statements (`geo.congruence-statements`) |
| Module name | **Center Line: The Alignment Table** (short name **Center Line**). Lab id `center-line`. Checked 2026-12-08: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/` or `lesson-specifications/` uses "Center Line", "Fennwick" or "Rue Okonjo". A frame is aligned when its rear triangle sits on the bike's center line (F11). |
| Student role | Inspection tech at **Fennwick Cycle Works** (fictional), a bike shop with a frame-inspection table. **Rue Okonjo** (fictional; they/them), the shop's head mechanic, signs off each frame. |
| Artifact | **Inspection Report:** a one-page report for one frame from the log, built from the student's saved answers (A9). |
| Estimated time | 30 minutes per lesson (4 lessons), 20 minutes for the final, 10 for the report: about 2.5 hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels the Geometry labs use) |

## A2. Standards and learning objectives

Standards were confirmed on the Common Core site (thecorestandards.org) on 2026-12-08, on the HSG-CO page and the Standards for Mathematical Practice page.
- **MP3** says students "make conjectures and build a logical progression of statements to explore the truth of their conjectures", "can recognize and use counterexamples" and "reason inductively about data".
- **HSG-CO.B.7** is "use the definition of congruence in terms of rigid motions to show that two triangles are congruent if and only if corresponding pairs of sides and corresponding pairs of angles are congruent".
- **HSG-CO.C.9** is "prove theorems about lines and angles", and its theorems include "points on a perpendicular bisector of a line segment are exactly those equidistant from the segment's endpoints".
- **Not on the HSG-CO page:** the words "conditional", "two-column", "paragraph", "inductive" and "deductive". Conditional statements and the properties of equality are standard Geometry content, but no Common Core code names them. They're marked "related" to MP3 or HSG-CO.C.9.
- **HSA-REI.A.1** (explaining each step of solving an equation) wasn't opened, so it's marked **unverified**.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.logical-reasoning.inductive` | I can make a conjecture from a pattern in the shop's log, and say why a pattern alone doesn't prove it. | [MP3](https://www.thecorestandards.org/Math/Practice/) ("reason inductively about data"; "make conjectures") |
| 1 | `geo.logical-reasoning.counterexamples` | I can find the one frame that disproves a conjecture. | [MP3](https://www.thecorestandards.org/Math/Practice/) ("recognize and use counterexamples") |
| 1 | `geo.logical-reasoning.deductive` | I can apply a rule to a reading to reach a conclusion, and spot a conclusion that doesn't follow. | Related: [MP3](https://www.thecorestandards.org/Math/Practice/) ("a logical progression of statements") |
| 2 | `geo.conditional-statements.if-then` | I can rewrite a rule in if-then form and name its hypothesis and conclusion. | Related: [MP3](https://www.thecorestandards.org/Math/Practice/) |
| 2 | `geo.conditional-statements.related-conditionals` | I can write the converse, inverse and contrapositive of a conditional, and join a true conditional and its true converse into a biconditional. | Related: [MP3](https://www.thecorestandards.org/Math/Practice/); [HSG-CO.B.7](https://www.thecorestandards.org/Math/Content/HSG/CO/) (an "if and only if" statement) |
| 2 | `geo.conditional-statements.truth-values` | I can decide whether a conditional is true, and back up "false" with a counterexample. | [MP3](https://www.thecorestandards.org/Math/Practice/) |
| 3 | `geo.geometric-proofs.properties-of-equality` | I can name the property of equality or congruence that justifies a step. | Related: [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/); HSA-REI.A.1 (unverified) |
| 3 | `geo.geometric-proofs.two-column` | I can complete a two-column proof with a reason for every statement. | [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/) (prove theorems about lines and angles) |
| 3 | `geo.geometric-proofs.paragraph-proofs` | I can write the same argument as a paragraph proof, and tell a valid one from one that assumes what it proves. | [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 4 | `geo.congruence-statements.write-congruence` | I can write a congruence statement with the vertices in matching order. | [HSG-CO.B.7](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 4 | `geo.congruence-statements.corresponding-parts` | I can name the side or angle that corresponds to a given one. | [HSG-CO.B.7](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 4 | `geo.congruence-statements.cpctc` | I can use CPCTC in a proof and to find a missing measure. | [HSG-CO.B.7](https://www.thecorestandards.org/Math/Content/HSG/CO/) |

All 12 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Center Line helps a student who lacks it |
|---|---|---|
| Naming points, segments and angles (∠HSL, segment SL) | Geometry Unit 1 (`geo.points-lines-planes`; Drawing Board) | Lesson 4's workbench names each part of △HSL with the drawing beside it. |
| The segment addition postulate and midpoints | Geometry Unit 1 (`geo.segments-and-angles`) | Lesson 3's first proof recaps both on the hub's axle, L–M–R. |
| Solving one- and two-step equations | Algebra 1 Unit 2 (`alg1.multi-step-equations`) | Lesson 3 solves 2x + 7.5 = 67.5 step by step, naming each property. |
| A triangle has three sides and three angles | Geometry Unit 1 | Lesson 4 lists all six parts of each triangle before matching them. Angle sums aren't needed (they're Unit 3). |

## A4. Real-world sport context

**The scenario.** Fennwick Cycle Works (fictional) keeps a frame-inspection table. Frames come in after a crash, a knock in shipping or a trade-in, and Rue Okonjo (fictional) asks the same question each time: *are the left and right sides of the rear triangle the same, and how do you know?* The student keeps the shop's log, applies the gauge's rules, proves what the numbers mean and writes the report.

**What's real (from the brief):**
- **The gauge and its procedure.** Park Tool's FAI-2 "quickly and easily determines if the rear triangle is properly aligned". It sits on "the frame's left side head tube and seat tube" with its pointer touching "the left rear dropout", so it "has three points of contact with the frame" (F1). Then, "without changing the position of the indicator", it goes on the right side (F2).
- **The three rules, word for word** (F3–F5):
  - "If the FAI-2 has the same three points of contact with the head tube, seat tube and dropout of the frame, the rear triangle is aligned."
  - "If the FAI-2 contacts the head tube and dropout but there is a gap between the FAI-2 and the seat tube, the rear triangle is right of center and out of alignment."
  - "If the FAI-2 contacts the head tube and seat tube but there is a gap between the FAI-2 indicator and the right dropout, the rear triangle is left of center and out of alignment."
- **Materials** (F6): "Frames made of steel or titanium can sometimes be cold-set (bent) to correct alignment problems." "Do not attempt to correct alignment problems on frames made of carbon fiber or aluminum."
- **Symmetry and order** (F7): "The FAI-2 compares left and right side of the frame for symmetry." "Generally, dropout alignment should be inspected after checking the frame."
- **The 2 mm guide** (F8): a gap "under 2mm" means "a wheel will sit within 1mm of center"; Park Tool says to "check with the frame manufacturer for specific tolerances".
- **The dropout gauge** (F9, F10): the FFG-2 "determines whether rear frame or front fork dropouts are aligned and parallel", "measures dropout widths from 100 to 160 mm", and "is not intended for thru axle frames or forks". "When the manufacturer advises against bending, the FFG-2 should only be used to check dropout alignment."
- **The center plane** (F11, F12): "Taking the hub width and dividing by two defines the mid plane or center of the bike." The over-locknut dimension is "the width of the hub where it contacts the face of the dropouts".
- **Careers** (F13, F14): Bicycle Repairers "Repair and service bicycles" and "Align wheels" (O*NET 49-3091.00). Inspectors "Measure dimensions of products to verify conformance to specifications, using measuring instruments, such as rulers, calipers, gauges, or micrometers" (O*NET 51-9061.00).

**Modeling assumptions (from the brief):**
- **A1.** The frame is drawn as points: H (the head-tube contact), S (the seat-tube contact), and L and R (the dropout contacts). The two sides make △HSL and △HSR, which share side HS.
- **A2.** "The same three points of contact on both sides" is modelled as **△HSL ≅ △HSR**, given.
- **A3.** The rules are quoted exactly. Truth values of converses, inverses and contrapositives are judged **within the model**. In particular, the model treats F3's converse as true, so F3 becomes a biconditional in this lab.
- **A4.** Hubs are 130, 135 and 148 mm (centers at 65, 67.5 and 74 mm), and other widths in the final and practice are classroom numbers between 100 and 160 mm (the FFG-2's range, F9). Gaps are read to 0.5 mm. The shop's pass line is **under 2 mm**, quoting Park Tool's guide for its gauge (F8).
- **A5.** The inspection log is fictional.

**The shop's policy (fictional):** a frame **passes the rear-triangle check** if the gauge shows the same three points of contact, or a gap under 2 mm (F8). It **passes inspection** if it passes the rear-triangle check *and* its dropouts are parallel (F7, F9).

**Fictional elements:**
- Fennwick Cycle Works and Rue Okonjo
- the ten frames, their materials, hubs, readings and results
- the shop's pass policy
- the triangles' measurements in Lesson 4 (HS = 610 mm, SL = 151 mm, HL = 679 mm; 111°, 12°, 57°), drawn not to scale
- the second pair of triangles (△ABC and △EFD) and every final round

Real organizations (Park Tool and O*NET) are named only as sources.

**Disclaimers (word for word, from the brief §10):**
1. "The shop, its frames and its inspection log are made up for this lab."
2. "The gauge rules are quoted from Park Tool's published instructions as real examples of if-then rules. Mathlete isn't affiliated with Park Tool."
3. "This lab is about reasoning, not repair. It doesn't teach you to check, bend or fix a real frame, and it can't tell you whether a frame is safe to ride. That's a job for a professional mechanic and the frame's manufacturer. Never try to bend a carbon or aluminium frame."
4. "Hub widths and gaps are rounded classroom numbers. Park Tool's 1–2 mm guide is for its own gauge, not a rule for every frame."

## A5. The central model

**The inspection log** (fictional; all ten frames). "Reading" is what the gauge shows on the right side: the same three contacts, a gap at the seat tube, or a gap at the right dropout (F3–F5).

| Frame | Material | Hub (mm) | Reading | Gap (mm) | Dropouts parallel? | Side (F3–F5) | Rear-triangle check | Inspection |
|---|---|---|---|---|---|---|---|---|
| 1 | steel | 135 | same contacts | 0 | yes | aligned | pass | **pass** |
| 2 | aluminium | 148 | same contacts | 0 | yes | aligned | pass | **pass** |
| 3 | carbon | 148 | gap at dropout | 1 | yes | left | pass (under 2 mm) | **pass** |
| 4 | steel | 135 | gap at seat tube | 3 | yes | right | out | **fail** |
| 5 | titanium | 135 | same contacts | 0 | yes | aligned | pass | **pass** |
| 6 | carbon | 148 | same contacts | 0 | yes | aligned | pass | **pass** |
| 7 | aluminium | 148 | same contacts | 0 | **no** | aligned | pass | **fail** |
| 8 | steel | 130 | gap at dropout | 4 | yes | left | out | **fail** |
| 9 | carbon | 148 | gap at seat tube | 1.5 | yes | right | pass (under 2 mm) | **pass** |
| 10 | steel | 130 | same contacts | 0 | yes | aligned | pass | **pass** |

**What the log is built to show** (all computed, A10):
- On frames 1–6, "every frame that passes the rear-triangle check has parallel dropouts" holds. Frame 7 is its only counterexample. This is why Park Tool checks the dropouts separately, after the frame (F7).
- "Every frame with a gap fails" is already broken in frames 1–6, by frame 3 (a 1 mm gap is inside the 2 mm guide).
- **S1:** "If a frame has parallel dropouts, then it passes inspection" is **false** (frames 4 and 8). Its converse is **true**, its inverse is **true**, and its contrapositive is **false**.
- **S2:** "If a frame is carbon, then it passes inspection" is **true in the log** (frames 3, 6, 9). Its converse is false (frame 1 is the first counterexample). Ten frames can't prove S2 for every carbon frame.
- Over every pair of the log's statements, a conditional and its contrapositive always agree, and so do the converse and the inverse (checked for all 144 pairs).

**The rules as conditionals:**

| | Hypothesis (p) | Conclusion (q) | Source |
|---|---|---|---|
| R1 | the gauge has the same three points of contact on both sides | the rear triangle is aligned | F3 |
| R2 | the gauge touches the head tube and dropout, with a gap at the seat tube | the rear triangle is right of center and out of alignment | F4 |
| R3 | the gauge touches the head tube and seat tube, with a gap at the right dropout | the rear triangle is left of center and out of alignment | F5 |
| R4 | the gap is under 2 mm | the wheel will sit within 1 mm of center | F8 |
| R5 | a frame is made of carbon fiber or aluminum | do not attempt to correct its alignment problems | F6 |
| R6 | a frame or fork has thru axles | the FFG-2 isn't intended for it | F9 |

- **R5's converse is false.** "If you shouldn't attempt to correct a frame's alignment, then it's carbon fiber or aluminum" fails for a steel frame whose manufacturer advises against bending (F6: "always check with the frame manufacturer"; F10).
- **R1's converse** is taken as true in the model (A3), so R1 is a biconditional here: "The gauge has the same three points of contact on both sides if and only if the rear triangle is aligned."

**The center plane** (F11, F12): each dropout face is half the hub width from the center plane.

| Hub w (mm) | 130 | 135 | 148 |
|---|---|---|---|
| Center to each dropout face, w ÷ 2 (mm) | 65 | 67.5 | 74 |

**The two triangles** (A1, A2; fictional measurements, not to scale):
- **△HSL** (left) and **△HSR** (right) share HS = 610 mm.
- SL = SR = 151 mm and HL = HR = 679 mm (law of sines from the angles, to the nearest mm; the triangle inequality holds).
- ∠HSL = ∠HSR = 111°, ∠SHL = ∠SHR = 12°, ∠HLS = ∠HRS = 57°. These add to 180°, but the lesson doesn't use the angle sum, which is Unit 3.
- **The correspondence:** H ↔ H, S ↔ S, L ↔ R. So **△HSL ≅ △HSR**, and any order that keeps it is accepted (△SHL ≅ △SHR, △LHS ≅ △RHS, and so on: 6 orders).
- **The second pair:** two frames built from the same drawing (fictional). △ABC ≅ △EFD, with A ↔ E, B ↔ F, C ↔ D.

**The center-line proof.** If SL = SR, then S is equidistant from L and R, so S lies on the perpendicular bisector of LR (the converse of the perpendicular bisector theorem, HSG-CO.C.9). If HL = HR as well, H lies on it too. Two points determine a line, so **line HS is the perpendicular bisector of LR**: the frame's center line passes through the head tube and the seat tube, halfway between the dropouts. That is what "aligned" means in this model.

## A6. Lessons: progressive teaching sequence

### Lesson 1: The Log (`geo.logical-reasoning`)

1. **Hook:** "Rue drops a clipboard on the table: 'Six frames this week, and every one that passed the gauge had straight dropouts. Can we stop checking dropouts?' Four more frames are waiting."
2. **Objectives:** `inductive`, `counterexamples`, `deductive`.
3. **Concepts and explanations:**
   - **Inductive reasoning.**
     - *Simple:* look at cases, spot a pattern and make a conjecture: a statement you think is true.
     - *Advanced:* a conjecture fits the cases you've seen. More cases make it more believable, but no number of cases proves it for every case.
     - *Common errors:* treating "it worked every time so far" as proof (`pattern-is-proof`).
   - **Counterexamples.**
     - *Simple:* one case that fits the "if" part but not the "then" part disproves the conjecture.
     - *Advanced:* a counterexample must meet the hypothesis. A frame that doesn't pass the gauge can't be a counterexample to "every frame that passes the gauge…".
     - *Common errors:* picking a case that doesn't meet the hypothesis (`counter-misses-hypothesis`); thinking you need several counterexamples (`need-many-counters`).
   - **Deductive reasoning.**
     - *Simple:* start from a rule that's accepted, apply it to a fact, and the conclusion must follow.
     - *Advanced:*
       - **The law of detachment:** if p → q is true and p is true, then q is true.
       - **The law of syllogism:** if p → q and q → r, then p → r.
       - **Not valid:** "q is true, so p is true" (affirming the conclusion).
     - *Common errors:* reasoning backwards from the conclusion (`affirm-conclusion`).
4. **Predict first:** "Frames 1–6: every one that passed the gauge had parallel dropouts. Will frames 7–10 keep the pattern?" (Yes, all four / At least one breaks it / Can't tell until we check.) It's revealed by the log.
5. **Worked example: frame 4.**
   - **The fact:** the gauge touches the head tube and the dropout, and there's a 3 mm gap at the seat tube.
   - **The rule:** R2 (F4) says that if so, "the rear triangle is right of center and out of alignment".
   - **The conclusion (detachment):** frame 4's rear triangle is right of center.
   - **The pass line:** 3 mm isn't under 2 mm (F8), so frame 4 is out of the shop's tolerance and fails.
   - **In context:** this is deduction. The conclusion follows from the rule, whatever frames come next.
6. **Interactive activity: the log table.**
   - **The log:** frames appear one at a time. The student writes a conjecture from a menu of statements and watches which frames fit it.
   - **"Find a counterexample"** highlights the frames that meet the hypothesis and asks which one breaks the conclusion.
   - **"Apply a rule"** shows a reading, and the student drags (or picks) the rule that fits, then the conclusion.
   - **Discovery:** examples suggest; one counterexample disproves; a rule decides.
7. **Guided practice:** `lr-pattern`, `lr-conj-1`, `lr-counter-1`, `lr-counter-2`, `lr-enough`, `lr-detach`, `lr-detach-2`, `lr-syllogism`, `lr-invalid`, `lr-which`, `lr-write` (A7).
8. **Knowledge check:** `kc-lr-1`, `kc-lr-2`, `kc-lr-3`.
9. **Independent practice: "New log sheet"** (`p-lr-log`): a generated six-frame log and a conjecture that fits frames 1–5. The student picks the counterexample (always exactly one, frame 6 on the sheet, shown in a shuffled order). 40 sheets.
10. **Completion:** badge **Counterexample**.

### Lesson 2: The Rules (`geo.conditional-statements`)

1. **Hook:** "Rue points at the gauge's instruction sheet: 'Three sentences. Every one is an if-then. Read them like a mathematician and you'll know exactly what each reading means, and what it doesn't.'"
2. **Objectives:** `if-then`, `related-conditionals`, `truth-values`.
3. **Concepts and explanations:**
   - **If-then form.**
     - *Simple:* "If p, then q." p is the hypothesis and q is the conclusion. R1–R6 are already in this form, or nearly.
     - *Advanced:* a rule written as a plain sentence ("Do not attempt to correct alignment problems on frames made of carbon fiber or aluminum", F6) can be rewritten: "If a frame is made of carbon fiber or aluminum, then do not attempt to correct its alignment problems."
     - *Common errors:* swapping hypothesis and conclusion (`swap-hyp-concl`).
   - **Converse, inverse, contrapositive.**
     - *Simple:* converse q → p (swap); inverse not p → not q (negate both); contrapositive not q → not p (swap and negate).
     - *Advanced:* a conditional and its contrapositive are always both true or both false, and so are the converse and the inverse. The log shows it for every pair of statements (A5).
     - *Common errors:* confusing the inverse and the contrapositive (`inverse-contra`); negating only one part (`half-negated`).
   - **Truth values.**
     - *Simple:* a conditional is false only when the hypothesis is true and the conclusion false. One such case, a counterexample, makes it false.
     - *Advanced:* "true in the log" means no frame in the log is a counterexample. A rule from a source (F3–F6) is taken as true. A conditional whose converse is also true can be joined into a biconditional, "p if and only if q".
     - *Common errors:* assuming a true conditional has a true converse (`converse-assumed`); calling a statement true because one case fits (`one-case-true`).
4. **Predict first:** "S1: 'If a frame has parallel dropouts, then it passes inspection.' True or false in the log?" (True / False / Can't tell.) Revealed by the log.
5. **Worked example: S1 and its family.**
   - **S1:** false. Frame 4 has parallel dropouts but fails (a 3 mm seat-tube gap).
   - **The converse:** "If a frame passes inspection, then its dropouts are parallel." True: by the shop's policy, passing needs parallel dropouts.
   - **The inverse:** "If a frame's dropouts aren't parallel, then it doesn't pass." True.
   - **The contrapositive:** "If a frame doesn't pass, then its dropouts aren't parallel." False: frame 4 again.
   - **In context:** parallel dropouts are needed to pass, but not enough. That's why the shop runs both checks.
6. **Interactive activity: the statement builder.**
   - **The statement:** the student picks a hypothesis and a conclusion (from the log's statements) and a form: conditional, converse, inverse or contrapositive. The sentence is built from the parts, with "not" inserted where the form needs it.
   - **"Check against the log"** marks each frame as fitting, not applying, or a counterexample, and gives the truth value.
   - **Discovery:** contrapositives agree with the original; converses can differ.
7. **Guided practice:** `cs-hyp`, `cs-ifthen-1`, `cs-ifthen-2`, `cs-converse`, `cs-inverse`, `cs-contra`, `cs-truth-s1`, `cs-truth-conv`, `cs-truth-contra`, `cs-equiv`, `cs-r5-conv`, `cs-bicond`, `cs-bicond-def`, `cs-write` (A7).
8. **Knowledge check:** `kc-cs-1`, `kc-cs-2`, `kc-cs-3`.
9. **Independent practice: "New rule sheet"** (`p-cs-forms`): one of 8 conditionals × converse, inverse or contrapositive. The student picks the right form from four. 24 sheets.
10. **Completion:** badge **Contrapositive**.

### Lesson 3: The Proof (`geo.geometric-proofs`)

1. **Hook:** "A customer asks why the shop measures from the middle of the hub. Rue: 'Because the bike's center line is exactly half the hub width from each dropout. Don't tell them, prove it.'"
2. **Objectives:** `properties-of-equality`, `two-column`, `paragraph-proofs`.
3. **Concepts and explanations:**
   - **Properties of equality and congruence.**
     - *Simple:* the moves you're allowed:
       - **Reflexive:** a = a
       - **Symmetric:** if a = b, then b = a
       - **Transitive:** if a = b and b = c, then a = c
       - **Substitution:** equal things can replace each other
       - **Addition, subtraction, multiplication and division:** do the same to both sides
     - *Advanced:* the same reflexive, symmetric and transitive properties hold for congruence (≅) of segments and angles. HS ≅ HS (reflexive) is why the two triangles can share a side.
     - *Common errors:* naming "transitive" for a swap (`symmetric-transitive`); calling a division step "substitution" (`wrong-property`).
   - **Two-column proofs.**
     - *Simple:* each statement in the left column has a reason in the right: given, a definition, a postulate, a property or a theorem.
     - *Advanced:* the last statement is what you set out to prove, and no statement uses it before it's proved.
     - *Common errors:* using the thing to be proved as a reason (`circular`); a statement with no reason (`missing-reason`).
   - **Paragraph proofs.**
     - *Simple:* the same steps and reasons, written as sentences in order.
     - *Common errors:* skipping the reason ("so LM = 67.5" with no "by the division property") (`missing-reason`).
   - **A theorem to use** (given in the lesson, HSG-CO.C.9): a point equidistant from a segment's endpoints lies on its perpendicular bisector.
4. **Predict first:** "The hub is 135 mm between the dropout faces. How far is each face from the bike's center line?" (135 / 67.5 / 270 / It depends on the frame.)
5. **Worked example: the half-hub proof.**
   - **Given:** LR = 135 mm; M is the midpoint of LR. **Prove:** LM = 67.5 mm.

     | Statement | Reason |
     |---|---|
     | 1. M is the midpoint of LR | Given |
     | 2. LM = MR | Definition of midpoint |
     | 3. LM + MR = LR | Segment Addition Postulate |
     | 4. LM + LM = LR | Substitution Property (2 into 3) |
     | 5. LR = 135 | Given |
     | 6. 2·LM = 135 | Substitution Property (5 into 4), and combining like terms |
     | 7. LM = 67.5 | Division Property of Equality |

   - **In context:** this is F11's rule ("dividing by two defines the mid plane"), proved rather than quoted.
6. **Interactive activity: the proof bench.**
   - **The table:** a two-column proof with some statements or reasons blank. Each blank is chosen from a reason bank, or from a statement bank.
   - **"Check"** marks each row, and names the mistake for a wrong row.
   - **"Read as a paragraph"** turns the finished table into a paragraph proof.
   - **Discovery:** every step needs a reason, and the reasons chain from the givens to the goal.
7. **Guided practice:** `gp-prop-1`, `gp-prop-2`, `gp-prop-3`, `gp-prop-4`, `gp-mid`, `gp-mid-148`, `gp-proof-1`, `gp-solve`, `gp-solve-why`, `gp-proof-2`, `gp-proof-3`, `gp-para-valid`, `gp-para` (A7).
8. **Knowledge check:** `kc-gp-1`, `kc-gp-2`, `kc-gp-3`.
9. **Independent practice:**
   - `p-gp-mid`: a hub width from 100 to 160 mm (not the lesson's or the final's widths), asking for the center distance. 55 sheets.
   - `p-gp-solve`: ax + b = w ÷ 2, asking for x (whole or a half). 42 sheets.
10. **Completion:** badge **QED**.

### Lesson 4: The Mirror (`geo.congruence-statements`)

1. **Hook:** "The gauge compares the left side with the right (F7). Rue: 'If the two rear triangles are the same triangle, every part on the left has a matching part on the right. Write down which goes with which, and the report writes itself.'"
2. **Objectives:** `write-congruence`, `corresponding-parts`, `cpctc`.
3. **Concepts and explanations:**
   - **Congruence statements.**
     - *Simple:* △HSL ≅ △HSR means H matches H, S matches S and L matches R. The order of the letters is the matching.
     - *Advanced:* the same congruence can be written in 6 orders, as long as matching vertices stay in matching places (△SLH ≅ △SRH).
     - *Common errors:* letters in the wrong order (`order-mismatch`); listing vertices alphabetically (`alphabetical`).
   - **Corresponding parts.**
     - *Simple:* read the matching from the statement. In △HSL ≅ △HSR, side SL goes with SR, and ∠HLS goes with ∠HRS.
     - *Advanced:* the shared side HS corresponds to itself (reflexive).
     - *Common errors:* matching by position in the drawing instead of by the statement (`by-picture`).
   - **CPCTC.**
     - *Simple:* corresponding parts of congruent triangles are congruent. Once △HSL ≅ △HSR is known, every matching pair is equal.
     - *Advanced:* CPCTC is used *after* the triangles are known to be congruent, never to show they are. Here the congruence is given by the gauge's reading (A2); proving it from sides and angles is Unit 3.
     - *Common errors:* using CPCTC on parts that don't correspond (`non-corresponding`); using it to prove the triangles congruent (`cpctc-backwards`).
4. **Predict first:** "On the left the stay meets the dropout at 57°. What will the gauge's matching angle on the right be?" (57° / 123° / Can't tell / 180° − 57° − 12°.)
5. **Worked example: the left and right stays.**
   - **Given:** △HSL ≅ △HSR (A2). **Prove:** SL ≅ SR and ∠HLS ≅ ∠HRS.

     | Statement | Reason |
     |---|---|
     | 1. △HSL ≅ △HSR | Given |
     | 2. SL ≅ SR | CPCTC |
     | 3. ∠HLS ≅ ∠HRS | CPCTC |

   - **With numbers:** SL = 151 mm, so SR = 151 mm. ∠HLS = 57°, so ∠HRS = 57°.
   - **In context:** the two stays are the same length and meet their dropouts at the same angle: the mirror image the gauge looks for.
6. **Interactive activity: the mirror.**
   - **The drawing:** △HSL and △HSR (not to scale), with every side and angle labelled.
   - **"Match a part"** highlights a part on one side and asks for its partner. Matched pairs get the same tick marks or arcs (with a label too, not colour alone).
   - **"Write the statement"** checks a typed congruence statement and shows the matching it implies, so a wrong order shows which letters don't line up.
   - **Discovery:** the statement's letter order carries every matching pair.
7. **Guided practice:** `cg-write`, `cg-write-2`, `cg-part-side`, `cg-part-angle`, `cg-part-from-statement`, `cg-shared`, `cg-cpctc-val`, `cg-cpctc-alg`, `cg-cpctc-angle`, `cg-cpctc-len`, `cg-proof`, `cg-not-cpctc`, `cg-para` (A7).
8. **Knowledge check:** `kc-cg-1`, `kc-cg-2`, `kc-cg-3`.
9. **Independent practice:**
   - `p-cg-part`: a congruence statement with random letters, asking for the part matching a given side or angle.
   - `p-cg-cpctc`: (ax + b)° = (cx + d)° for corresponding angles, asking for the angle. 2,663 sheets possible; the lab draws from them.
10. **Completion:** badge **Mirror Match**.

## A7. Question bank (every question)

**Formats:**
- Types follow `teaching-framework.md` §4, plus two new types (B2):
  - `congruence`: a typed congruence statement
  - `proof`: a two-column table with blanks chosen from banks
- "Choice" lists the right option first in this table only. In the lab, options are shuffled (B7).
- **Numbers** are exact. 67.5 also accepts 135/2.
- **Congruence answers** accept any of the 6 orders that keep the correspondence. They accept "△", "triangle" or nothing before each name, and "≅", "=~" or "~=" between, with any spacing and case (B2).
- **Log items:** the log (A5) is on screen whenever an item refers to a frame.
- **Skills** use the short ids of A2.

### Lesson 1: The Log

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `lr-pattern` | inductive | Beginner | number | The log's hubs are 130, 135 and 148 mm, and the shop measured their centers at 65, 67.5 and 74 mm from each dropout face. Make a conjecture: where's the center on a 140 mm hub, in mm? | 70 | 70 | 1. Compare each pair. 2. 65 is what part of 130? 3. Half. | Each center is half the hub: 140 ÷ 2 = 70 mm. Lesson 3 proves it. | 140 → `whole-not-half` → "That's the whole hub. The pattern halves it." · 35 → `quarter` → "That's a quarter. Check 130 → 65." |
| `lr-conj-1` | inductive | Beginner | choice | Frames 1–6 only. Which conjecture fits every one of them? Options: every frame that passes the rear-triangle check has parallel dropouts; every carbon frame shows a gap on the gauge; every steel frame fails inspection; every frame with a 148 mm hub is aluminium. | every frame that passes the rear-triangle check has parallel dropouts | — | 1. Test each against frames 1–6. 2. Frame 6 is carbon with no gap. 3. Frame 1 is steel and passes. | Frames 1, 2, 3, 5 and 6 pass the check, and all have parallel dropouts. Each other option is broken by a frame in 1–6. | carbon gap → `one-case-true` → "Frame 3 fits, but frame 6 doesn't." · steel fails → `one-case-true` → "Frame 4 fits, but frame 1 doesn't." · 148 alu → `one-case-true` → "Frame 2 fits, but frames 3 and 6 don't." |
| `lr-counter-1` | counterexamples | Intermediate | choice | Frames 7–10 arrive. Which one is a counterexample to that conjecture? Options: frame 7; frame 8; frame 9; frame 10. | frame 7 | — | 1. A counterexample passes the check… 2. …but has dropouts that aren't parallel. 3. Look at the dropout column. | Frame 7 passes the rear-triangle check (same contacts) but its dropouts aren't parallel. One frame is enough. | frame 8 → `counter-misses-hypothesis` → "Frame 8 doesn't pass the check, so the conjecture doesn't apply to it." · frame 9 → `counter-fits` → "Frame 9 passes and its dropouts are parallel: it fits." · frame 10 → `counter-fits` → "Frame 10 fits the conjecture." |
| `lr-counter-2` | counterexamples | Intermediate | choice | Another conjecture: "every frame that shows a gap on the gauge fails inspection." Which of frames 3–6 disproves it? | frame 3 | — | 1. Which frames show a gap? 2. Frames 3 and 4. 3. Did both fail? | Frame 3 shows a 1 mm gap but passes: under 2 mm is inside the guide (F8). | frame 4 → `counter-fits` → "Frame 4 has a gap and fails: it fits." · frame 5 → `counter-misses-hypothesis` → "Frame 5 shows no gap." · frame 6 → `counter-misses-hypothesis` → "Frame 6 shows no gap." |
| `lr-enough` | inductive | Intermediate | choice | All three carbon frames in the log passed. Does that prove every carbon frame will pass? Options: no, examples can't prove a statement about every frame; yes, three out of three is proof; yes, because carbon can't be bent; no, because frame 9 had a gap. | no, examples can't prove… | — | 1. Is this inductive or deductive? 2. What could the next frame do? 3. One counterexample would break it. | Three cases support the conjecture but can't prove it. The next carbon frame could fail. | three of three → `pattern-is-proof` → "A pattern suggests; it doesn't prove." · can't be bent → `irrelevant-fact` → "F6 is about correcting frames, not about passing." · frame 9 → `counter-fits` → "Frame 9 passed: it isn't a counterexample." |
| `lr-detach` | deductive | Beginner | choice | Frame 4: the gauge touches the head tube and the dropout, with a 3 mm gap at the seat tube. Using R2 (F4), what follows? Options: the rear triangle is right of center; it's left of center; it's aligned; nothing follows. | right of center | — | 1. Find the rule whose "if" matches. 2. R2. 3. Its "then". | R2's hypothesis is true for frame 4, so its conclusion is: right of center and out of alignment (detachment). | left → `left-right` → "A seat-tube gap means right of center (F4). A dropout gap means left (F5)." · aligned → `ignore-rule` → "Same contacts would be needed for aligned (F3)." · nothing → `no-deduction` → "The rule's 'if' is true, so its 'then' must be." |
| `lr-detach-2` | deductive | Intermediate | choice | Frame 8: the gauge touches the head tube and the seat tube, with a 4 mm gap at the right dropout. What does the shop conclude? Options: left of center, outside the 2 mm guide, so it fails; right of center, so it fails; left of center but within the guide, so it passes; aligned. | left of center, outside the 2 mm guide, so it fails | — | 1. R3 (F5). 2. 4 mm against the 2 mm guide (F8). 3. Both together. | R3 gives left of center; 4 mm isn't under 2 mm, so it's out of tolerance and fails. | right → `left-right` → "A dropout gap means left of center (F5)." · within → `guide-misread` → "The guide is under 2 mm. 4 mm is over it." · aligned → `ignore-rule` → "There's a gap, so it isn't aligned." |
| `lr-syllogism` | deductive | Advanced | choice | Rule: "If there's a seat-tube gap, the rear triangle is right of center and out of alignment" (F4). Shop policy: "If a rear triangle is out of alignment by 2 mm or more, the frame doesn't pass." What can you conclude? Options: if there's a seat-tube gap of 2 mm or more, the frame doesn't pass; if a frame doesn't pass, it has a seat-tube gap; if there's no seat-tube gap, the frame passes; if the frame is right of center, it has a seat-tube gap. | if there's a seat-tube gap of 2 mm or more, the frame doesn't pass | — | 1. Chain the two rules. 2. The first one's "then" is the second's "if". 3. p → q, q → r gives p → r. | The law of syllogism chains them. | doesn't pass → gap → `affirm-conclusion` → "That runs backwards. Frame 8 failed with no seat-tube gap." · no gap → passes → `inverse-assumed` → "That's an inverse, and frame 7 breaks it." · right → gap → `converse-assumed` → "That's a converse of the rule, not a conclusion from both." |
| `lr-invalid` | deductive | Advanced | choice | Someone says: "Frame 8 failed inspection, so its gauge must have shown a seat-tube gap." Is that valid? Options: no, it reasons from the conclusion back to one cause, and frame 8 had a dropout gap; yes, by R2; yes, every failed frame has a gap; no, because frame 8 passed. | no, it reasons from the conclusion… | — | 1. What did frame 8 show? 2. Does failing tell you which gap? 3. Frame 7 failed with no gap at all. | Failing has several causes (frames 4, 7, 8). Arguing from the conclusion to one cause isn't valid. | by R2 → `affirm-conclusion` → "R2 goes from the gap to the result, not back." · every failed has a gap → `one-case-true` → "Frame 7 failed with same contacts." · passed → `misread-log` → "Check the log: frame 8 failed." |
| `lr-which` | deductive | Beginner | choice | Which of these is deductive reasoning? Options: using F5's rule to decide frame 8 is left of center; noticing that the last six frames all had parallel dropouts; guessing a 140 mm hub's center from three others; seeing that every carbon frame so far passed. | using F5's rule… | — | 1. Deductive starts from a rule. 2. Inductive starts from cases. 3. Which one applies a rule? | Applying an accepted rule to a fact is deduction. The others reason from cases. | the other three → `ind-ded` → "That's inductive: a pattern from cases." |
| `lr-write` | inductive, deductive | Advanced | written | Rue asks: "Six good frames in a row. Why do we still check the dropouts?" Answer in two or three sentences, using the words *conjecture* and *counterexample*. | (written) | — | 1. What did frames 1–6 suggest? 2. What did frame 7 show? 3. What does F7 say about the order of checks? | Sample: "Frames 1–6 suggested a conjecture, that a frame passing the gauge has straight dropouts. Frame 7 is a counterexample: it passed the gauge but its dropouts weren't parallel. A pattern can't prove the rule, so the dropouts are checked separately, after the frame (F7)." | — |
| `kc-lr-1` | inductive | Beginner | number | Using the same pattern, where's the center of a 120 mm hub, in mm? | 60 | 60 | 1. 130 → 65. 2. Half. 3. 120 ÷ 2. | 120 ÷ 2 = 60 mm. | 120 → `whole-not-half` → "Halve it." · 30 → `quarter` → "That's a quarter." |
| `kc-lr-2` | counterexamples | Intermediate | choice | Conjecture: "every frame with a 148 mm hub passes inspection." Which frame disproves it? Options: frame 7; frame 2; frame 9; frame 4. | frame 7 | — | 1. Which frames have 148 mm hubs? 2. 2, 3, 6, 7, 9. 3. Which failed? | Frame 7 has a 148 mm hub and failed. | frame 2 → `counter-fits` → "Frame 2 passed." · frame 9 → `counter-fits` → "Frame 9 passed (1.5 mm is under 2 mm)." · frame 4 → `counter-misses-hypothesis` → "Frame 4 has a 135 mm hub." |
| `kc-lr-3` | deductive | Intermediate | choice | Frame 9: a 1.5 mm gap at the seat tube, the head tube and dropout touching. What does the shop conclude? Options: right of center, but within the 2 mm guide; left of center, within the guide; right of center and outside the guide; aligned. | right of center, but within the 2 mm guide | — | 1. Which gap? 2. R2 (F4). 3. 1.5 against 2 (F8). | R2 gives right of center; 1.5 mm is under 2 mm, so it passes the check. | left → `left-right` → "A seat-tube gap is right of center." · outside → `guide-misread` → "1.5 is under 2." · aligned → `ignore-rule` → "There's a gap." |

### Lesson 2: The Rules

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `cs-hyp` | if-then | Beginner | choice | R1 (F3): "If the FAI-2 has the same three points of contact with the head tube, seat tube and dropout of the frame, the rear triangle is aligned." What's the hypothesis? Options: the gauge has the same three points of contact; the rear triangle is aligned; the frame is steel; the dropouts are parallel. | the gauge has the same three points of contact | — | 1. The hypothesis follows "if". 2. It's what's checked. 3. The conclusion follows "then". | The hypothesis is the part after "if". | aligned → `swap-hyp-concl` → "That's the conclusion, after the comma." · steel / dropouts → `irrelevant-fact` → "That isn't in R1." |
| `cs-ifthen-1` | if-then | Beginner | choice | Rewrite F6 in if-then form: "Do not attempt to correct alignment problems on frames made of carbon fiber or aluminum." Options: If a frame is made of carbon fiber or aluminum, then do not attempt to correct its alignment problems; If you don't correct a frame's alignment, then it's carbon fiber or aluminum; If a frame is steel, then correct it; If a frame has alignment problems, then it's carbon fiber or aluminum. | If a frame is made of carbon fiber or aluminum, then do not attempt… | — | 1. Which frames does the rule talk about? 2. That's the "if". 3. The instruction is the "then". | The condition (the material) is the hypothesis; the instruction is the conclusion. | swapped → `swap-hyp-concl` → "That reverses the rule." · steel → `inverse-assumed` → "F6 says steel *can sometimes* be cold-set, and only with the maker's advice." · problems → carbon → `irrelevant-fact` → "Any material can have alignment problems." |
| `cs-ifthen-2` | if-then | Intermediate | choice | Rewrite F9: "The FFG-2 … is not intended for thru axle frames or forks." Options: If a frame or fork has thru axles, then the FFG-2 isn't intended for it; If the FFG-2 isn't intended for a frame, then it has thru axles; If a frame has dropouts, then it has thru axles; If a frame is carbon, then the FFG-2 isn't intended for it. | If a frame or fork has thru axles, then the FFG-2 isn't intended for it | — | 1. What kind of frame is the sentence about? 2. Thru-axle ones. 3. That's the "if". | As written. | swapped → `swap-hyp-concl` → "That's the converse." · carbon → `irrelevant-fact` → "The FFG-2 can measure carbon dropouts (F9 says it can't correct them)." · dropouts → `irrelevant-fact` → "Not what F9 says." |
| `cs-converse` | related-conditionals | Beginner | choice | S1: "If a frame has parallel dropouts, then it passes inspection." Its converse? Options: If a frame passes inspection, then it has parallel dropouts; If a frame doesn't have parallel dropouts, then it doesn't pass; If a frame doesn't pass, then its dropouts aren't parallel; If a frame passes, then its dropouts aren't parallel. | If a frame passes inspection, then it has parallel dropouts | — | 1. Converse: swap. 2. No "not". 3. q → p. | Swap the hypothesis and the conclusion. | inverse → `inverse-contra` → "That negates both: the inverse." · contrapositive → `inverse-contra` → "That swaps and negates: the contrapositive." · half → `half-negated` → "A converse adds no 'not'." |
| `cs-inverse` | related-conditionals | Intermediate | choice | S1's inverse? (Same four options.) | If a frame doesn't have parallel dropouts, then it doesn't pass | — | 1. Inverse: negate both. 2. Keep the order. 3. not p → not q. | Negate both parts and keep the order. | converse → `inverse-contra` → "That swaps; the inverse negates." · contrapositive → `inverse-contra` → "That also swaps." · half → `half-negated` → "Negate both." |
| `cs-contra` | related-conditionals | Intermediate | choice | S1's contrapositive? (Same four options.) | If a frame doesn't pass, then its dropouts aren't parallel | — | 1. Swap and negate. 2. not q → not p. 3. "Doesn't pass" first. | Swap and negate both. | inverse → `inverse-contra` → "The contrapositive swaps as well." · converse → `inverse-contra` → "Negate both too." · half → `half-negated` → "Negate both." |
| `cs-truth-s1` | truth-values | Intermediate | choice | Is S1 true in the log? Options: false: frame 4 is a counterexample; true; false: frame 7 is a counterexample; false: frame 2 is a counterexample. | false: frame 4 is a counterexample | — | 1. Find frames with parallel dropouts. 2. Did they all pass? 3. Frame 4 had a 3 mm gap. | Frame 4 has parallel dropouts and fails, so S1 is false. (Frame 8 is another.) | true → `one-case-true` → "Most parallel frames passed, but not all." · frame 7 → `counter-misses-hypothesis` → "Frame 7's dropouts aren't parallel, so S1 doesn't apply to it." · frame 2 → `counter-fits` → "Frame 2 passed." |
| `cs-truth-conv` | truth-values | Intermediate | choice | Is S1's converse true in the log? Options: true: every frame that passed has parallel dropouts; false: frame 7 is a counterexample; false: frame 4 is a counterexample; false: frame 1 is a counterexample. | true | — | 1. "If it passes, then parallel." 2. Look at every frame that passed. 3. Any not parallel? | Every passing frame has parallel dropouts (the shop's policy requires it). | frame 7 / 4 → `counter-misses-hypothesis` → "That frame failed, so the converse doesn't apply." · frame 1 → `counter-fits` → "Frame 1 passed and is parallel." |
| `cs-truth-contra` | truth-values | Advanced | choice | And S1's contrapositive? Options: false: frame 8 is a counterexample; true; false: frame 7 is a counterexample; false: frame 10 is a counterexample. | false: frame 8 is a counterexample | — | 1. "If it doesn't pass, its dropouts aren't parallel." 2. Which failed frames are parallel? 3. Same truth as S1. | Frame 8 failed with parallel dropouts. The contrapositive has the same truth value as S1. | true → `contra-differs` → "A contrapositive always matches the original." · frame 7 → `counter-fits` → "Frame 7 failed and isn't parallel: it fits." · frame 10 → `counter-misses-hypothesis` → "Frame 10 passed." |
| `cs-equiv` | related-conditionals | Intermediate | choice | Which always has the same truth value as the original conditional? Options: the contrapositive; the converse; the inverse; none of them. | the contrapositive | — | 1. Compare S1 and its family. 2. Which matched S1? 3. Check S2 too. | A conditional and its contrapositive always agree (A5: all 144 pairs). | converse / inverse → `converse-assumed` → "S1 was false and its converse true." · none → `contra-differs` → "S1 and its contrapositive were both false." |
| `cs-r5-conv` | truth-values | Advanced | choice | R5's converse: "If you shouldn't attempt to correct a frame's alignment, then it's carbon fiber or aluminum." True? Options: false: a steel frame whose maker advises against bending is a counterexample; true, because R5 is true; true for every frame in the log; false, because steel can always be bent. | false: a steel frame whose maker advises against bending… | — | 1. Could a steel frame be one you shouldn't correct? 2. F6: "Always check with the frame manufacturer". 3. F10: "When the manufacturer advises against bending…" | Not carbon or aluminum, yet not to be corrected: the converse is false. | true because R5 → `converse-assumed` → "A true rule doesn't make its converse true." · log → `irrelevant-fact` → "The log doesn't record repairs." · always → `overgeneral` → "F6 says steel can *sometimes* be cold-set." |
| `cs-bicond` | related-conditionals | Advanced | choice | In this lab's model, R1 and its converse are both true (A3). Which biconditional joins them? Options: The gauge has the same three points of contact on both sides if and only if the rear triangle is aligned; The rear triangle is aligned if the frame is steel; The gauge shows a gap if and only if the frame is carbon; If the gauge has the same contacts, then the dropouts are parallel. | …if and only if the rear triangle is aligned | — | 1. "If and only if" joins p → q and q → p. 2. Use R1's two parts. 3. No new ideas. | Both directions hold in the model, so "p if and only if q". | steel / carbon → `irrelevant-fact` → "Use R1's own parts." · dropouts → `ignore-rule` → "That's a different statement, and frame 7 breaks it." |
| `cs-bicond-def` | related-conditionals | Intermediate | choice | Which is the definition of a midpoint written as a biconditional? Options: M is the midpoint of LR if and only if M is on LR and LM = MR; If LM = MR, then M is the midpoint of LR; M is the midpoint of LR if and only if LM = 67.5; If M is on LR, then M is the midpoint. | M is the midpoint of LR if and only if M is on LR and LM = MR | — | 1. A definition works both ways. 2. Two conditions. 3. "On LR" matters. | A good definition is a biconditional. | LM = MR only → `missing-condition` → "M could be off the segment." · 67.5 → `example-not-definition` → "That's one hub, not the definition." · on LR → `missing-condition` → "Any point on LR isn't the midpoint." |
| `cs-write` | related-conditionals | Advanced | written | Write the contrapositive of R2 in your own words, and say whether it's true. | (written) | — | 1. Swap. 2. Negate both. 3. Same truth as R2. | Sample: "If the rear triangle isn't right of center and out of alignment, then the gauge doesn't show a seat-tube gap with the head tube and dropout touching. It's true, because R2 is." | — |
| `kc-cs-1` | related-conditionals | Beginner | choice | R3's contrapositive? Options: If the rear triangle isn't left of center, then the gauge doesn't show a gap at the right dropout (with the head tube and seat tube touching); If the rear triangle is left of center, then there's a gap at the right dropout; If there's no gap at the right dropout, then the rear triangle isn't left of center; If the rear triangle is right of center, then there's a gap at the seat tube. | If the rear triangle isn't left of center, then… no gap… | — | 1. Swap. 2. Negate both. 3. Start with "isn't left of center". | not q → not p. | converse → `inverse-contra` → "That swaps but doesn't negate." · inverse → `inverse-contra` → "That negates but doesn't swap." · R2 → `irrelevant-fact` → "That's a different rule." |
| `kc-cs-2` | truth-values | Intermediate | choice | S2: "If a frame is carbon, then it passes inspection." True in the log? Options: true in the log; false: frame 3 is a counterexample; false: frame 9 is a counterexample; false: frame 6 is a counterexample. | true in the log | — | 1. Carbon frames: 3, 6, 9. 2. Did each pass? 3. Frame 9's 1.5 mm is under 2. | All three carbon frames passed. | frame 3 / 9 → `guide-misread` → "Its gap is under 2 mm, so it passed." · frame 6 → `counter-fits` → "Frame 6 passed." |
| `kc-cs-3` | truth-values | Intermediate | choice | S2's converse: "If a frame passes inspection, then it's carbon." True in the log? Options: false: frame 1 is a counterexample; true in the log; false: frame 6 is a counterexample; false: frame 7 is a counterexample. | false: frame 1 is a counterexample | — | 1. Passing frames: 1, 2, 3, 5, 6, 9, 10. 2. Are they all carbon? 3. Frame 1 is steel. | Frame 1 passed and is steel. | true → `converse-assumed` → "S2 is true; its converse needn't be." · frame 6 → `counter-fits` → "Frame 6 is carbon." · frame 7 → `counter-misses-hypothesis` → "Frame 7 failed." |

### Lesson 3: The Proof

Reason bank (every proof item draws its blanks from this list): Given · Definition of midpoint · Segment Addition Postulate · Substitution Property · Combining like terms · Addition, Subtraction, Multiplication and Division Properties of Equality · Reflexive, Symmetric and Transitive Properties (of equality, and of congruence) · Converse of the Perpendicular Bisector Theorem · Through any two points there is exactly one line · CPCTC · Definition of congruent segments.

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `gp-prop-1` | properties-of-equality | Beginner | choice | "LM = MR, so MR = LM." Which property? Options: Symmetric; Reflexive; Transitive; Substitution. | Symmetric | — | 1. Nothing new is used. 2. The sides swap. 3. a = b → b = a. | Symmetric Property of Equality. | Transitive → `symmetric-transitive` → "Transitive needs three things." · Reflexive → `wrong-property` → "Reflexive is a = a." · Substitution → `wrong-property` → "Nothing is replaced." |
| `gp-prop-2` | properties-of-equality | Beginner | choice | "HS ≅ HS." Which property? Options: Reflexive; Symmetric; Transitive; Definition of midpoint. | Reflexive | — | 1. One segment. 2. Compared with itself. 3. a ≅ a. | Reflexive Property of Congruence: the shared side. | Symmetric → `wrong-property` → "Symmetric swaps two different things." · others → `wrong-property` → "Only one segment is involved." |
| `gp-prop-3` | properties-of-equality | Intermediate | choice | "LM = MR and LM + MR = LR, so LM + LM = LR." Which property? Options: Substitution; Transitive; Addition Property; Segment Addition Postulate. | Substitution | — | 1. MR was replaced. 2. By what? 3. Something equal to it. | Substitution Property: LM replaces MR. | Transitive → `symmetric-transitive` → "Nothing is chained; MR is replaced." · Addition → `wrong-property` → "Nothing is added to both sides." · Segment Addition → `wrong-property` → "That gave LM + MR = LR, the step before." |
| `gp-prop-4` | properties-of-equality | Beginner | choice | "2·LM = 135, so LM = 67.5." Which property? Options: Division Property of Equality; Subtraction Property; Substitution; Symmetric. | Division Property of Equality | — | 1. What was done to both sides? 2. ÷ 2. 3. Name it. | Divide both sides by 2. | Substitution → `wrong-property` → "Nothing is replaced: both sides are divided." · others → `wrong-property` → "Look at what happens to both sides." |
| `gp-mid` | properties-of-equality | Beginner | number | A 135 mm hub: how far is each dropout face from the center line, in mm? | 67.5 | 67.5; 135/2 | 1. The center is the midpoint. 2. LM = MR. 3. 2·LM = 135. | 135 ÷ 2 = 67.5 mm (F11). | 135 → `whole-not-half` → "That's the whole width." · 270 → `doubled` → "Halve, don't double." · 33.75 → `quarter` → "Halve once." |
| `gp-mid-148` | properties-of-equality | Beginner | number | A 148 mm hub? | 74 | 74 | 1. Same proof. 2. 2·LM = 148. 3. ÷ 2. | 148 ÷ 2 = 74 mm. | 148 → `whole-not-half` → "Halve it." · 296 → `doubled` → "Halve, don't double." |
| `gp-proof-1` | two-column | Intermediate | proof | The half-hub proof (A6, Lesson 3's worked example) with the reasons for statements 2, 3, 4 and 7 blank. | Definition of midpoint; Segment Addition Postulate; Substitution Property; Division Property of Equality | — | 1. Statement 2 comes from what a midpoint is. 2. Statement 3 splits a segment. 3. Statement 7 undoes "× 2". | As the worked example. | row 3 "Definition of midpoint" → `wrong-property` → "That gave LM = MR; this row splits LR into two pieces." · row 7 "Substitution" → `wrong-property` → "Both sides are divided by 2." · row 4 "Transitive" → `symmetric-transitive` → "MR is replaced by LM: substitution." |
| `gp-solve` | properties-of-equality | Intermediate | number | On the 135 mm hub, a spacer stack puts LM = 2x + 7.5 mm. Solve for x. | 30 | 30 | 1. LM = 67.5. 2. 2x + 7.5 = 67.5. 3. Subtract, then divide. | 2x = 60 (Subtraction Property); x = 30 (Division Property). | 37.5 → `add-not-subtract` → "Subtract 7.5 from both sides first." · 26.25 → `divide-first` → "Undo the + 7.5 before ÷ 2; or divide every term." |
| `gp-solve-why` | properties-of-equality | Intermediate | choice | In 2x + 7.5 = 67.5 → 2x = 60, which property? Options: Subtraction Property of Equality; Division Property; Substitution; Addition Property. | Subtraction Property of Equality | — | 1. What happened to 7.5? 2. On both sides. 3. Name it. | 7.5 is subtracted from both sides. | Addition → `wrong-property` → "Nothing was added." · others → `wrong-property` → "Look at what happens to both sides." |
| `gp-proof-2` | two-column, properties-of-equality | Intermediate | proof | Given: SL ≅ T and SR ≅ T, where T is the shop's template length for that stay. Prove: SL ≅ SR. Rows: 1. SL ≅ T (blank); 2. SR ≅ T (Given); 3. T ≅ SR (blank); 4. SL ≅ SR (blank). | Given; Symmetric Property of Congruence; Transitive Property of Congruence | — | 1. Row 1 is in the givens. 2. Row 3 swaps row 2. 3. Row 4 chains 1 and 3. | Given; symmetric; transitive. | row 3 "Transitive" → `symmetric-transitive` → "Row 3 only swaps one statement." · row 4 "Symmetric" → `symmetric-transitive` → "Row 4 chains two statements." · row 4 "CPCTC" → `cpctc-backwards` → "No triangles are involved here." |
| `gp-proof-3` | two-column | Advanced | proof | Given: SL = SR and HL = HR. Prove: line HS is the perpendicular bisector of LR. Rows: 1. SL = SR (Given); 2. S is on the perpendicular bisector of LR (blank); 3. HL = HR (blank); 4. H is on the perpendicular bisector of LR (blank); 5. line HS is the perpendicular bisector of LR (blank). | Converse of the Perpendicular Bisector Theorem; Given; Converse of the Perpendicular Bisector Theorem; Through any two points there is exactly one line | — | 1. A point equidistant from L and R… 2. …is on the perpendicular bisector. 3. Two points fix one line. | As the A5 center-line proof. | row 2 "Definition of midpoint" → `wrong-property` → "S isn't on LR; it's equidistant from L and R." · row 5 "Given" → `circular` → "Row 5 is what we're proving." · row 5 "Transitive" → `wrong-property` → "Two points on one line: one line through them." |
| `gp-para-valid` | paragraph-proofs | Advanced | choice | Which paragraph proof of "LM = 67.5" is valid? Options: (a) "M is the midpoint, so LM = MR by definition. By segment addition, LM + MR = LR. Substituting, 2·LM = 135, and dividing by 2, LM = 67.5." (b) "LM = 67.5 because the center is half the hub, so LM = 67.5." (c) "The log shows 130 → 65 and 148 → 74, so LM = 67.5." (d) "LM = MR. So LM = 67.5." | (a) | — | 1. Which gives a reason for every step? 2. Which uses the goal as a reason? 3. Which is a pattern? | (a) states each step with its reason. | (b) → `circular` → "It uses what it's proving." · (c) → `pattern-is-proof` → "That's inductive: examples, not proof." · (d) → `missing-reason` → "It skips segment addition and the division." |
| `gp-para` | paragraph-proofs | Advanced | written | Write `gp-proof-2` as a paragraph proof. | (written) | — | 1. Start with the givens. 2. Then the swap. 3. Then the chain. | Sample: "We're given SL ≅ T and SR ≅ T. By the symmetric property, T ≅ SR. Since SL ≅ T and T ≅ SR, the transitive property gives SL ≅ SR, so the two stays match the template and each other." | — |
| `kc-gp-1` | properties-of-equality | Beginner | choice | "If ∠1 ≅ ∠2 and ∠2 ≅ ∠3, then ∠1 ≅ ∠3." Which property? Options: Transitive; Symmetric; Reflexive; Substitution. | Transitive | — | 1. Three angles. 2. Chained. 3. a ≅ b, b ≅ c. | Transitive Property of Congruence. | Symmetric → `symmetric-transitive` → "Symmetric swaps two." · others → `wrong-property` → "It chains three." |
| `kc-gp-2` | properties-of-equality | Beginner | number | A 130 mm hub: center to each dropout face, in mm? | 65 | 65 | 1. Midpoint. 2. ÷ 2. 3. 130 ÷ 2. | 65 mm. | 130 → `whole-not-half` → "Halve it." · 260 → `doubled` → "Halve, don't double." |
| `kc-gp-3` | two-column | Intermediate | proof | Given: LM = MR, LM = 74. Prove: MR = 74. Rows: 1. LM = MR (Given); 2. LM = 74 (Given); 3. MR = LM (blank); 4. MR = 74 (blank). | Symmetric Property of Equality; Transitive Property of Equality (or Substitution) | Substitution also accepted for row 4 | 1. Row 3 swaps row 1. 2. Row 4 chains 3 and 2. 3. Or substitutes. | Symmetric; transitive (substitution is also valid). | row 3 "Transitive" → `symmetric-transitive` → "Row 3 only swaps." · row 4 "Given" → `circular` → "MR = 74 is what we're proving." |

### Lesson 4: The Mirror

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `cg-write` | write-congruence | Beginner | congruence | The gauge matches H with H, S with S and the left dropout L with the right dropout R. Write the congruence statement for the left and right triangles. | △HSL ≅ △HSR | any of the 6 orders keeping H↔H, S↔S, L↔R | 1. Start with △HSL. 2. Write each partner in the same place. 3. L's partner is R. | △HSL ≅ △HSR. | △HSL ≅ △HRS → `order-mismatch` → "That matches S with R. Keep partners in the same place." · △HSL ≅ △SHR → `order-mismatch` → "That matches H with S." · △HLS ≅ △HSR → `order-mismatch` → "L is now in second place on the left but not its partner on the right." |
| `cg-write-2` | write-congruence | Intermediate | congruence | Two frames from the same drawing: A matches E, B matches F, C matches D. Write the congruence statement starting with △ABC. | △ABC ≅ △EFD | any of the 6 orders keeping A↔E, B↔F, C↔D | 1. △ABC ≅ △___. 2. A's partner first. 3. Then B's, then C's. | △ABC ≅ △EFD. | △ABC ≅ △DEF → `alphabetical` → "Alphabetical order isn't the matching. A's partner is E." · △ABC ≅ △EDF → `order-mismatch` → "B's partner is F, not D." |
| `cg-part-side` | corresponding-parts | Beginner | choice | In △HSL ≅ △HSR, which side corresponds to SL? Options: SR; HR; HS; LR. | SR | — | 1. S is 2nd, L is 3rd. 2. 2nd and 3rd on the right. 3. S and R. | SL ↔ SR. | HR → `non-corresponding` → "HR matches HL." · HS → `non-corresponding` → "HS matches itself." · LR → `by-picture` → "LR isn't a side of either triangle." |
| `cg-part-angle` | corresponding-parts | Intermediate | choice | Which angle corresponds to ∠HLS? Options: ∠HRS; ∠HSR; ∠SHR; ∠HLR. | ∠HRS | — | 1. The vertex is L. 2. L ↔ R. 3. ∠H_S with R in the middle. | ∠HLS ↔ ∠HRS. | ∠HSR → `non-corresponding` → "That's the angle at S." · ∠SHR → `non-corresponding` → "That's the angle at H." · ∠HLR → `by-picture` → "That isn't an angle of either triangle." |
| `cg-part-from-statement` | corresponding-parts | Intermediate | choice | △PQR ≅ △XZY. Which side corresponds to QR? Options: ZY; ZX; XY; QX. | ZY | — | 1. Q is 2nd, R is 3rd. 2. 2nd and 3rd on the right. 3. Z and Y. | QR ↔ ZY. | ZX → `non-corresponding` → "ZX matches QP." · XY → `alphabetical` → "Read the statement, not the alphabet." · QX → `by-picture` → "That mixes the triangles." |
| `cg-shared` | corresponding-parts | Beginner | choice | Which side belongs to both triangles and corresponds to itself? Options: HS; SL; HL; HR. | HS | — | 1. Which two letters are in both names? 2. H and S. 3. Reflexive. | HS ↔ HS (reflexive). | others → `non-corresponding` → "That side belongs to one triangle only." |
| `cg-cpctc-val` | cpctc | Beginner | number | SL = 151 mm. How long is SR, in mm? | 151 | 151 | 1. SL ↔ SR. 2. CPCTC. 3. Equal. | SR = 151 mm (CPCTC). | 610 → `non-corresponding` → "That's HS." · 679 → `non-corresponding` → "That's HL." |
| `cg-cpctc-alg` | cpctc | Intermediate | number | On another frame, m∠HSL = (3x + 6)° and m∠HSR = (4x − 29)°. Solve for x. | 35 | 35 | 1. The angles correspond. 2. 3x + 6 = 4x − 29. 3. Subtract 3x; add 29. | 3x + 6 = 4x − 29 → x = 35 (CPCTC, then the properties of equality). | −23 → `sign-slip` → "Add 29 to both sides: 35, not −23." · 5 → `sign-slip` → "6 + 29 = 35." |
| `cg-cpctc-angle` | cpctc | Intermediate | number | And the angle, in degrees? | 111 | 111 | 1. Put x = 35 back. 2. 3(35) + 6. 3. Check 4(35) − 29. | 111°, both ways. | 35 → `x-not-angle` → "That's x. Put it back into 3x + 6." · 69 → `supplement` → "Corresponding angles are equal, not supplementary." |
| `cg-cpctc-len` | cpctc | Advanced | number | HL = (2y + 79) mm and HR = (3y − 221) mm. How long is HL, in mm? | 679 | 679 | 1. HL ↔ HR. 2. 2y + 79 = 3y − 221. 3. y = 300. | y = 300, so HL = 2(300) + 79 = 679 mm. | 300 → `x-not-angle` → "That's y. Put it back." · 1,358 → `added-sides` → "HL and HR are equal; don't add them." |
| `cg-proof` | cpctc, two-column | Intermediate | proof | Given: △HSL ≅ △HSR. Prove: SL = SR. Rows: 1. △HSL ≅ △HSR (blank); 2. SL ≅ SR (blank); 3. SL = SR (blank). | Given; CPCTC; Definition of congruent segments | — | 1. Row 1 is given. 2. Row 2 uses the congruence. 3. ≅ segments have = lengths. | As written. | row 2 "Reflexive" → `wrong-property` → "SL and SR are different segments." · row 1 "CPCTC" → `cpctc-backwards` → "CPCTC needs the triangles' congruence first." |
| `cg-not-cpctc` | cpctc | Advanced | choice | Which does △HSL ≅ △HSR NOT give you? Options: HL ≅ SR; HL ≅ HR; ∠SHL ≅ ∠SHR; SL ≅ SR. | HL ≅ SR | — | 1. Check each pair against the matching. 2. H↔H, S↔S, L↔R. 3. HL ↔ HR. | HL and SR don't correspond, so CPCTC says nothing about them. | any other → `non-corresponding` → "That pair does correspond: CPCTC gives it." |
| `cg-para` | cpctc, paragraph-proofs | Advanced | written | Write a paragraph proof for the report: the two stays meet their dropouts at the same angle. | (written) | — | 1. Start from the given congruence. 2. Which angles correspond? 3. CPCTC. | Sample: "The gauge's reading gives △HSL ≅ △HSR. ∠HLS and ∠HRS are corresponding angles, so by CPCTC ∠HLS ≅ ∠HRS: the left and right stays meet their dropouts at the same angle." | — |
| `kc-cg-1` | write-congruence | Beginner | congruence | J matches T, K matches R, M matches S. Write the congruence starting with △JKM. | △JKM ≅ △TRS | any of the 6 orders keeping J↔T, K↔R, M↔S | 1. △JKM ≅ △___. 2. J's partner first. 3. T, R, S. | △JKM ≅ △TRS. | △JKM ≅ △RST → `alphabetical` → "Use the matching, not the alphabet." · △JKM ≅ △TSR → `order-mismatch` → "K's partner is R." |
| `kc-cg-2` | corresponding-parts | Intermediate | choice | In △ABC ≅ △EFD, which angle corresponds to ∠C? Options: ∠D; ∠F; ∠E; ∠C. | ∠D | — | 1. C is 3rd. 2. 3rd on the right. 3. D. | ∠C ↔ ∠D. | ∠F / ∠E → `non-corresponding` → "C is third; its partner is third too." · ∠C → `by-picture` → "∠C is in the first triangle only." |
| `kc-cg-3` | cpctc | Intermediate | number | Corresponding angles: (5x + 7)° and (6x − 11)°. The angle, in degrees? | 97 | 97 | 1. Set equal. 2. x = 18. 3. Put it back. | 5x + 7 = 6x − 11 → x = 18; 5(18) + 7 = 97°. | 18 → `x-not-angle` → "That's x." · 25 → `sign-slip` → "7 + 11 = 18, so x = 18." |

### Final certification (12 items; four rounds, the same items with new content; A10 has every round)

Every value can be found by hand. Each round has its own five-frame mini-log (fictional), shown on screen.

| ID | Lesson | Skills | Level | Type | Prompt (round content in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-lr-conj` | 1 | `inductive` | Intermediate | choice | Frames 1–4 of {round log}: which conjecture fits all four? | {the one that fits} | each other option is broken within frames 1–4 → `one-case-true` |
| `f-lr-counter` | 1 | `counterexamples` | Intermediate | choice | Frame 5 arrives. Which frame is a counterexample to that conjecture? (frames 2–5) | frame 5 | a frame that misses the hypothesis → `counter-misses-hypothesis` · a frame that fits → `counter-fits` |
| `f-lr-deduce` | 1 | `deductive` | Intermediate | choice | {a reading}. What does the shop conclude? | {side, and inside or outside the 2 mm guide} | the other side → `left-right` · the other side of the guide → `guide-misread` |
| `f-cs-ifthen` | 2 | `if-then` | Beginner | choice | Rewrite in if-then form: {sentence}. | {the if-then} | swapped → `swap-hyp-concl` |
| `f-cs-form` | 2 | `related-conditionals` | Intermediate | choice | {conditional}. Its {converse / inverse / contrapositive}? | {that form} | the other two forms → `inverse-contra` · one part negated → `half-negated` |
| `f-cs-truth` | 2 | `truth-values` | Intermediate | choice | {conditional}, over the round's five frames: true or false? | {true, or false with its counterexample} | a frame missing the hypothesis → `counter-misses-hypothesis` · a frame that fits → `counter-fits` |
| `f-gp-mid` | 3 | `properties-of-equality` | Beginner | number | A {w} mm hub: center to each dropout face, in mm? | {w ÷ 2} | w → `whole-not-half` · 2w → `doubled` |
| `f-gp-reason` | 3 | `two-column`, `properties-of-equality` | Intermediate | choice | Which reason justifies {step}? | {property} | the near-miss property → `symmetric-transitive` or `wrong-property` |
| `f-gp-solve` | 3 | `properties-of-equality`, `paragraph-proofs` | Intermediate | number | On the {w} mm hub, LM = ({a}x + {b}) mm. Solve for x. | {(w ÷ 2 − b) ÷ a} | (w ÷ 2 + b) ÷ a → `add-not-subtract` · w ÷ 2a − b → `divide-first` |
| `f-cg-write` | 4 | `write-congruence` | Intermediate | congruence | {three matchings}. Write the congruence starting with {first triangle}. | {statement} | wrong orders → `order-mismatch` |
| `f-cg-part` | 4 | `corresponding-parts` | Intermediate | choice | In {statement}, which {side / angle} corresponds to {part}? | {its partner} | a non-partner → `non-corresponding` |
| `f-cg-cpctc` | 4 | `cpctc` | Intermediate | number | Corresponding angles: ({a}x + {b})° and ({c}x + {d})°. The angle, in degrees? | {the angle} | x → `x-not-angle` · 180 − angle → `supplement` |

`gp-para`, `cg-para`, `lr-write` and `cs-write` are the unit's written answers. The paragraph-proof skill is also checked in the final through `f-gp-solve`, which shows its working as a paragraph after it's answered.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `pattern-is-proof` | Treats a pattern of cases as proof | L1, L3, final | "Examples suggest; only a rule or a proof decides." |
| `one-case-true` | Calls a general statement true because some cases fit | L1, L2, final | "It has to hold for every case. Find the one that doesn't." |
| `counter-misses-hypothesis` | Picks a "counterexample" that doesn't meet the hypothesis | L1, L2, final | "A counterexample must meet the 'if' part and fail the 'then'." |
| `counter-fits` | Picks a case that fits the statement | L1, L2, final | "That case agrees with it. Look for one that breaks it." |
| `need-many-counters` | Thinks several counterexamples are needed | L1 | "One is enough." |
| `whole-not-half` | Gives the whole hub for the center distance | L1, L3, final | "The center is half the hub width (F11)." |
| `quarter` | Halves twice | L1, L3 | "Halve once." |
| `doubled` | Doubles instead of halving | L3, final | "Halve, don't double." |
| `irrelevant-fact` | Uses a fact the rule doesn't mention | L1, L2 | "Stick to what the rule says." |
| `left-right` | Mixes up which gap means which side | L1, final | "Seat-tube gap: right of center (F4). Dropout gap: left of center (F5)." |
| `ignore-rule` | Ignores the rule that applies | L1, L2 | "Find the rule whose 'if' matches the reading." |
| `no-deduction` | Thinks nothing follows when a rule's hypothesis is true | L1 | "If the 'if' is true, the 'then' must be." |
| `guide-misread` | Misreads "under 2 mm" | L1, L2, final | "Under 2 mm is inside the guide (F8); 2 mm or more is outside." |
| `affirm-conclusion` | Reasons from the conclusion back to the hypothesis | L1 | "p → q doesn't give q → p. Frame 7 failed with no gap." |
| `inverse-assumed` | Assumes the inverse is true | L1, L2 | "not p → not q needn't hold." |
| `converse-assumed` | Assumes a true conditional has a true converse | L1, L2 | "Check the converse separately: S2 is true, its converse isn't." |
| `ind-ded` | Mixes up inductive and deductive reasoning | L1 | "Inductive: from cases. Deductive: from a rule." |
| `misread-log` | Misreads the log | L1 | "Check the frame's row again." |
| `swap-hyp-concl` | Swaps the hypothesis and conclusion | L2, final | "The hypothesis is the condition; the conclusion is what follows." |
| `inverse-contra` | Confuses the converse, inverse and contrapositive | L2, final | "Converse: swap. Inverse: negate. Contrapositive: both." |
| `half-negated` | Negates only one part | L2, final | "Negate both parts." |
| `contra-differs` | Thinks a contrapositive can differ in truth | L2 | "A conditional and its contrapositive always agree." |
| `overgeneral` | Overstates a source ("always", "every") | L2 | "Read the source's exact words: 'can sometimes'." |
| `missing-condition` | Leaves a condition out of a definition | L2 | "A definition needs every condition, both ways." |
| `example-not-definition` | Gives an example as a definition | L2 | "One case isn't the definition." |
| `symmetric-transitive` | Confuses the symmetric and transitive properties | L3, final | "Symmetric swaps two; transitive chains three." |
| `wrong-property` | Names the wrong property or reason | L3, L4, final | "Look at exactly what changed in the step." |
| `circular` | Uses the statement being proved as a reason | L3 | "You can't use what you're proving." |
| `missing-reason` | Leaves a step without a reason | L3 | "Every statement needs a reason." |
| `add-not-subtract` | Adds instead of subtracting to undo + b | L3, final | "Undo + b by subtracting b from both sides." |
| `divide-first` | Divides only part of the equation | L3, final | "Undo + b first, or divide every term." |
| `order-mismatch` | Writes a congruence with partners in the wrong places | L4, final | "Partners go in the same position in both names." |
| `alphabetical` | Writes the second triangle in alphabetical order | L4 | "Use the matching, not the alphabet." |
| `non-corresponding` | Pairs parts that don't correspond | L4, final | "Read the partners from the statement's letter order." |
| `by-picture` | Matches by the drawing or names a non-part | L4 | "Read it from the statement." |
| `cpctc-backwards` | Uses CPCTC to prove triangles congruent | L3, L4 | "CPCTC needs the congruence first." |
| `sign-slip` | Slips a sign solving the equation | L4 | "Do the same to both sides; check by substituting." |
| `x-not-angle` | Gives x (or y) instead of the measure | L4, final | "Put x back into the expression." |
| `supplement` | Gives the supplement for a corresponding angle | L4, final | "Corresponding angles are equal." |
| `added-sides` | Adds corresponding sides | L4 | "Corresponding sides are equal, not added." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - There are four rounds, A to D, each with a new mini-log and new statements. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown.
  - Every value can be found by hand. No final number repeats a lesson number answer (A10).
- **Skills in the final:** all 12. The A7 final table maps each item to its skills.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Alignment Inspector**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Inspection Report.** One printable Letter page for a frame the student picks from the log, built from saved work with no recalculation:
  - **The reading and the verdict:** the frame's row of the log, the rule applied and the conclusion (`lr-detach` or `lr-detach-2`, or `kc-lr-3`)
  - **The rule:** R2 and its contrapositive (`cs-write`)
  - **The center:** the half-hub proof table (`gp-proof-1`) and the frame's center distance
  - **The mirror:** the congruence statement (`cg-write`) and the paragraph proof (`cg-para`)
  - **Why both checks:** the student's `lr-write`
  - **Sources:** F1–F14, and all four disclaimers

## A10. Answer keys (verified)

Every value below was computed by the script in A10.1, run on 2026-12-08:
- truth values, counterexamples and the right option of every computable choice item from the log (A5) and the rules (F3–F5, F8)
- every number with the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`)
- every congruence item by its vertex correspondence (all 6 accepted orders, and every trap order rejected)

```
node center-line-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 119 passed, 0 failed.
```

The script checks:
- **The log:** every frame's side, check and inspection result.
- **Every computable choice item** (`lr-conj-1`, `lr-counter-1`, `lr-counter-2`, `cs-truth-s1`, `cs-truth-conv`, `cs-truth-contra`, `kc-cs-2`, `kc-cs-3`): each option's truth is computed, and exactly one is right.
- **The family facts:** S1 false, its converse and inverse true, its contrapositive false; S2 true with a false converse; contrapositives and inverses agree with the original and the converse on all 144 statement pairs.
- **Every number answer** and that no trap equals it.
- **The triangles:** the angles, the law-of-sines lengths (151 and 679 mm) and the triangle inequality.
- **Every congruence item and corresponding part.**
- **Every final round:** exactly one conjecture fits frames 1–4; frame 5 is the only counterexample; each truth item has at most one counterexample; every x is whole or a half; every CPCTC angle is between 20° and 160° with a whole x; no final number repeats a lesson answer; each round uses a different hub.
- **Every practice space** has at least 24 sheets.

Items checked by review rather than by the script: the property and reason items (`gp-prop-*`, `gp-solve-why`, `kc-gp-1`, `f-gp-reason`), the proof tables' reasons, the if-then and form items (`cs-hyp`, `cs-ifthen-*`, `cs-converse`, `cs-inverse`, `cs-contra`, `cs-equiv`, `cs-r5-conv`, `cs-bicond*`, `kc-cs-1`, `f-cs-ifthen`, `f-cs-form`), `lr-enough`, `lr-detach*`, `lr-syllogism`, `lr-invalid`, `lr-which`, `gp-para-valid` and the written items. Each of their wrong options is a named misconception. The B2 kit module `logic.js` makes the form items computable in the lab, and its tests check them.

**The final, rounds A–D:**

| Item | A | B | C | D |
|---|---|---|---|---|
| Mini-log (material, reading, gap, dropouts, hub) | 1 steel same 0 par 135 · 2 carbon same 0 par 148 · 3 aluminium seat 3 par 148 · 4 steel same 0 par 130 · 5 titanium same 0 **not** par 135 | 1 carbon same 0 par 148 · 2 steel drop 1 par 135 · 3 aluminium same 0 par 148 · 4 steel seat 4 par 130 · 5 carbon drop 3 par 148 | 1 aluminium same 0 par 148 · 2 steel same 0 par 135 · 3 titanium drop 1.5 par 135 · 4 carbon same 0 par 148 · 5 steel seat 3 par 130 | 1 steel seat 1 par 130 · 2 carbon same 0 par 148 · 3 steel same 0 par 135 · 4 aluminium same 0 par 148 · 5 steel seat 3 par 130 |
| `f-lr-conj` options (first is right) | passes the check → parallel dropouts; steel → fails; 148 mm → passes; carbon → shows a gap | carbon → passes; gap → fails; aluminium → fails; 148 mm → shows a gap | parallel → passes; steel → 148 mm hub; gap → fails; carbon → shows a gap | steel → passes; aluminium → fails; carbon → shows a gap; 148 mm → steel |
| `f-lr-counter` | frame 5 | frame 5 | frame 5 | frame 5 |
| `f-lr-deduce` | seat-tube gap 2.5 mm → right of center, outside the guide (fails) | dropout gap 3.5 mm → left, outside (fails) | same contacts → aligned | dropout gap 1 mm → left, within the guide (passes the check) |
| `f-cs-ifthen` | "Frames made of steel or titanium can sometimes be cold-set" (F6) → If a frame is made of steel or titanium, then it can sometimes be cold-set | "Dropout alignment should be inspected after checking the frame" (F7) → If you're inspecting dropout alignment, then the frame has already been checked | "A gap under 2 mm means a wheel will sit within 1 mm of center" (F8) → If the gap is under 2 mm, then the wheel will sit within 1 mm of center | "A 148 mm hub has its center 74 mm from each dropout face" (A5) → If a hub is 148 mm wide, then its center is 74 mm from each dropout face |
| `f-cs-form` | R2 → its converse: If the rear triangle is right of center and out of alignment, then the gauge shows a seat-tube gap (with the head tube and dropout touching) | R5 → its contrapositive: If you may attempt to correct a frame's alignment problems, then it isn't made of carbon fiber or aluminum | "If M is the midpoint of LR, then LM = MR" → its inverse: If M isn't the midpoint of LR, then LM ≠ MR | R6 → its converse: If the FFG-2 isn't intended for a frame or fork, then it has thru axles |
| `f-cs-truth` | "If a frame has parallel dropouts, then it passes" → false: frame 3 | "If a frame is steel, then it fails" → false: frame 2 | "If a frame passes the rear-triangle check, then it passes inspection" → true | "If a frame shows a gap, then it fails" → false: frame 1 |
| `f-gp-mid` | 142 → 71 | 110 → 55 | 150 → 75 | 100 → 50 |
| `f-gp-reason` | "LM = MR, so MR = LM" → Symmetric | "SL ≅ T and T ≅ SR, so SL ≅ SR" → Transitive | "2·LM = 150, so LM = 75" → Division | "LM + MR = LR and LM = MR, so LM + LM = LR" → Substitution |
| `f-gp-solve` | 2x + 4 = 71 → 33.5 (traps 37.5, 31.5) | 2x + 5 = 55 → 25 (30, 22.5) | 5x + 5 = 75 → 14 (16, 10) | 4x + 2 = 50 → 12 (13, 10.5) |
| `f-cg-write` | D↔M, E↔N, F↔P → △DEF ≅ △MNP (traps △DEF ≅ △NMP, △DEF ≅ △PNM) | R↔W, S↔Y, T↔X → △RST ≅ △WYX (△RST ≅ △WXY, △RST ≅ △XYW) | G↔P, H↔Q, K↔R → △GHK ≅ △PQR (△GHK ≅ △QPR, △GHK ≅ △PRQ) | U↔Z, V↔X, W↔Y → △UVW ≅ △ZXY (△UVW ≅ △XYZ, △UVW ≅ △ZYX) |
| `f-cg-part` | △DEF ≅ △MNP, side EF → NP | △RST ≅ △WYX, ∠S → ∠Y | △GHK ≅ △PQR, side GK → PR | △UVW ≅ △ZXY, ∠W → ∠Y |
| `f-cg-cpctc` | (3x + 14)° = (5x − 34)° → x = 24, 86° (traps 24, 94) | (4x + 9)° = (6x − 51)° → x = 30, 129° (30, 51) | (2x + 31)° = (3x − 12)° → x = 43, 117° (43, 63) | (5x + 12)° = (7x − 40)° → x = 26, 142° (26, 38) |

**Practice spaces** (A6 item 9), each checked sheet by sheet:

| Kind | Sheets | Range | Traps |
|---|---|---|---|
| `p-lr-log` | 40 | six-frame logs from a fixed seed: a conjecture fits frames 1–5 and frame 6 is its only counterexample | frames that miss the hypothesis; frames that fit |
| `p-cs-forms` | 24 | 8 conditionals (R1–R6, S1, S2) × converse, inverse, contrapositive | the other two forms; a half-negated one |
| `p-gp-mid` | 55 | hub widths 100–160 mm, not 100, 120, 130, 135, 140 or 148 | w; 2w |
| `p-gp-solve` | 42 | a ∈ {2, 3, 4, 5}, b ∈ {1, 2, 2.5, 3, 4, 5, 7.5}, w ∈ {130, 135, 142, 148}, x whole or a half | (w ÷ 2 + b) ÷ a; w ÷ 2a − b |
| `p-cg-part` | 36 per letter set | random letters; 6 correspondences × 6 parts (3 sides, 3 angles). Not in the A10 script: checked sheet by sheet by the lab's tests (B7) | the other two parts of the same kind |
| `p-cg-cpctc` | 2,663 | (ax + b) = (cx + d), 2 ≤ a < c ≤ 8, x 8–40, angle 30–150° | x; 180 − angle |

**Corrections to the research numbers.** The brief's facts (F1–F14) are used as given. Its classroom numbers are kept: 130, 135 and 148 mm hubs, and the under-2 mm pass line. Added for the lesson (all fictional, A5):
- the ten-frame log
- the triangles' measurements (610, 151 and 679 mm; 111°, 12°, 57°), computed with the law of sines so the drawing is consistent
- the final's hub widths (142, 110, 150 and 100 mm, inside the FFG-2's 100–160 mm range, F9)

### A10.1 The script

`center-line-keys.mjs`, run from the repository root with `node center-line-keys.mjs "$PWD"`:

```js
// Center Line (Geometry U2, Reasoning and Proof): every answer in the spec, recomputed.
// Run from the repository root: node center-line-keys.mjs "$PWD"
// Truth values, counterexamples and the right option of every computable choice item come
// from the fictional inspection log (A5) and the rules (F3–F6, F8); numbers use the kit's
// exact fractions.
const ROOT = process.argv[2];
const { Frac } = await import(ROOT + '/learning-lab/lesson-kit/frac.js');
let pass = 0, fail = 0;
const ok = (name, c, d) => { if (c) pass++; else { fail++; console.log('FAIL ' + name + (d !== undefined ? '  ' + JSON.stringify(d) : '')); } };
const F = x => Frac.of(x);
const half = w => F(w).div(F(2));
const num = f => f.valueOf();

// ---------- the model: rules and the shop's pass line ----------
// reading: 'same' (same three points of contact), 'seat' (gap at the seat tube), 'drop' (gap at the right dropout)
const side = f => f.reading === 'same' ? 'aligned' : f.reading === 'seat' ? 'right' : 'left';   // F3, F4, F5
const triOK = f => f.reading === 'same' || f.gap < 2;                                              // F8: under 2 mm
const passes = f => triOK(f) && f.parallel;                                                        // shop policy (fictional)
const P = {   // predicates students meet, with their wording
  triOK: [triOK, 'passes the rear-triangle check'], parallel: [f => f.parallel, 'has parallel dropouts'],
  passes: [passes, 'passes inspection'], fails: [f => !passes(f), 'fails inspection'],
  carbon: [f => f.material === 'carbon', 'is carbon'], steel: [f => f.material === 'steel', 'is steel'],
  alu: [f => f.material === 'aluminium', 'is aluminium'], h148: [f => f.hub === 148, 'has a 148 mm hub'],
  gap: [f => f.gap > 0, 'shows a gap on the gauge'], same: [f => f.reading === 'same', 'shows the same three points of contact'],
  right: [f => side(f) === 'right', 'is right of center'], left: [f => side(f) === 'left', 'is left of center'],
};
const holds = (frames, p, q) => frames.every(f => !P[p][0](f) || P[q][0](f));
const counters = (frames, p, q) => frames.filter(f => P[p][0](f) && !P[q][0](f)).map(f => f.id);

// ---------- the inspection log (A5, fictional) ----------
const mk = (id, material, reading, gap, parallel, hub) => ({ id, material, reading, gap, parallel, hub });
const LOG = [
  mk(1, 'steel', 'same', 0, true, 135), mk(2, 'aluminium', 'same', 0, true, 148), mk(3, 'carbon', 'drop', 1, true, 148),
  mk(4, 'steel', 'seat', 3, true, 135), mk(5, 'titanium', 'same', 0, true, 135), mk(6, 'carbon', 'same', 0, true, 148),
  mk(7, 'aluminium', 'same', 0, false, 148), mk(8, 'steel', 'drop', 4, true, 130), mk(9, 'carbon', 'seat', 1.5, true, 148),
  mk(10, 'steel', 'same', 0, true, 130),
];
const first6 = LOG.slice(0, 6), later = LOG.slice(6);
console.log('Log: ' + LOG.map(f => `${f.id}:${f.material}/${f.reading}${f.gap ? ' ' + f.gap : ''}/${f.parallel ? 'par' : 'NOT par'}/${f.hub} → ${side(f)}, ${triOK(f) ? 'tri ok' : 'tri out'}, ${passes(f) ? 'PASS' : 'FAIL'}`).join('\n     '));
ok('log: passes are 1, 2, 3, 5, 6, 9, 10', LOG.filter(passes).map(f => f.id).join() === '1,2,3,5,6,9,10');
ok('log: sides', LOG.map(side).join() === 'aligned,aligned,left,right,aligned,aligned,aligned,left,right,aligned');

// ---------- choice items whose truth is computed ----------
const choice = (id, opts, note = '') => {    // opts: [text, isCorrect]
  const right = opts.filter(o => o[1]);
  ok(id + ': exactly one right option', right.length === 1, opts.map(o => o[1]));
  ok(id + ': options are distinct', new Set(opts.map(o => o[0])).size === opts.length);
  return right[0] && right[0][0];
};
const KEY = {};
// Lesson 1
KEY['lr-conj-1'] = choice('lr-conj-1', [
  ['Every frame that passes the rear-triangle check has parallel dropouts.', holds(first6, 'triOK', 'parallel')],
  ['Every carbon frame shows a gap on the gauge.', holds(first6, 'carbon', 'gap')],
  ['Every steel frame fails inspection.', holds(first6, 'steel', 'fails')],
  ['Every frame with a 148 mm hub is aluminium.', holds(first6, 'h148', 'alu')]]);
ok('lr-counter-1: frames 7–10 break the conjecture only at frame 7', counters(later, 'triOK', 'parallel').join() === '7');
KEY['lr-counter-1'] = choice('lr-counter-1', [7, 8, 9, 10].map(n => ['Frame ' + n, counters(LOG, 'triOK', 'parallel').includes(n)]));
ok('lr-counter-2: "every frame with a gap fails" is already broken in frames 1–6, only by frame 3', counters(first6, 'gap', 'fails').join() === '3');
KEY['lr-counter-2'] = choice('lr-counter-2', [3, 4, 5, 6].map(n => ['Frame ' + n, counters(first6, 'gap', 'fails').includes(n)]));
ok('lr-enough: all three carbon frames pass (true in the log, yet not proved)', LOG.filter(P.carbon[0]).map(f => f.id).join() === '3,6,9' && holds(LOG, 'carbon', 'passes'));
ok('lr-detach: frame 4 reads seat-tube gap → right of center (F4)', side(LOG[3]) === 'right');
ok('lr-detach-2: frame 8 reads a 4 mm dropout gap → left of center (F5), 4 ≥ 2 so out of tolerance → fails', side(LOG[7]) === 'left' && !triOK(LOG[7]) && !passes(LOG[7]));
ok('lr-invalid: "frame 8 failed, so it had a seat-tube gap" is false (it had a dropout gap), and frame 7 failed with none', LOG[7].reading === 'drop' && !passes(LOG[6]) && LOG[6].reading === 'same');
// Lesson 2: S1 = "If a frame has parallel dropouts, then it passes inspection."
const forms = (frames, p, q) => ({ cond: holds(frames, p, q), conv: holds(frames, q, p),
  inv: frames.every(f => P[p][0](f) || !P[q][0](f)), contra: frames.every(f => P[q][0](f) || !P[p][0](f)) });
const S1 = forms(LOG, 'parallel', 'passes');
ok('S1 in the log: statement false, converse true, inverse true, contrapositive false', !S1.cond && S1.conv && S1.inv && !S1.contra, S1);
ok('S1: its counterexamples are frames 4 and 8', counters(LOG, 'parallel', 'passes').join() === '4,8');
KEY['cs-truth-s1'] = choice('cs-truth-s1', [['True', S1.cond], ...[4, 7, 2].map(n => ['False: frame ' + n + ' is a counterexample', !S1.cond && counters(LOG, 'parallel', 'passes').includes(n)])]);
KEY['cs-truth-conv'] = choice('cs-truth-conv', [['True: every frame that passed has parallel dropouts', S1.conv], ...[7, 4, 1].map(n => ['False: frame ' + n + ' is a counterexample', !S1.conv && counters(LOG, 'passes', 'parallel').includes(n)])]);
KEY['cs-truth-contra'] = choice('cs-truth-contra', [['True', S1.contra], ...[8, 7, 10].map(n => ['False: frame ' + n + ' is a counterexample', !S1.contra && LOG.some(f => f.id === n && !passes(f) && f.parallel)])]);
const S2 = forms(LOG, 'carbon', 'passes');
ok('S2 ("If a frame is carbon, then it passes"): true in the log; converse false (frame 1 is the first counterexample)', S2.cond && !S2.conv && counters(LOG, 'passes', 'carbon')[0] === 1, S2);
KEY['kc-cs-2'] = choice('kc-cs-2', [['True in the log', S2.cond], ['False: frame 3 is a counterexample', !S2.cond && counters(LOG, 'carbon', 'passes').includes(3)], ['False: frame 9 is a counterexample', !S2.cond && counters(LOG, 'carbon', 'passes').includes(9)], ['False: frame 6 is a counterexample', !S2.cond && counters(LOG, 'carbon', 'passes').includes(6)]]);
KEY['kc-cs-3'] = choice('kc-cs-3', [['True in the log', S2.conv], ['False: frame 1 is a counterexample', !S2.conv && counters(LOG, 'passes', 'carbon').includes(1)], ['False: frame 6 is a counterexample', !S2.conv && counters(LOG, 'passes', 'carbon').includes(6)], ['False: frame 7 is a counterexample', !S2.conv && counters(LOG, 'passes', 'carbon').includes(7)]]);
ok('every conditional and its contrapositive agree, and converse and inverse agree, on every pair of predicates over the log',
  Object.keys(P).every(p => Object.keys(P).every(q => { const x = forms(LOG, p, q); return x.cond === x.contra && x.conv === x.inv; })));

// ---------- numbers ----------
const NUM = {};
const numItem = (id, value, traps = []) => {
  NUM[id] = num(value);
  traps.forEach(t => ok(`${id}: trap ${t} isn't the answer`, Math.abs(t - num(value)) > 1e-9));
  return num(value);
};
numItem('lr-pattern', half(140), [140, 35]);                          // 130→65, 135→67.5, 148→74, so 140 → 70
ok('lr-pattern: the log\'s measured centres are half the hub (65, 67.5, 74)', [130, 135, 148].map(w => num(half(w))).join() === '65,67.5,74');
numItem('kc-lr-1', half(120), [120, 30]);
numItem('gp-mid', half(135), [135, 270, 33.75]);
numItem('gp-mid-148', half(148), [148, 296]);
numItem('kc-gp-2', half(130), [130, 260]);
// gp-solve: LM = 2x + 7.5 on a 135 mm hub → 2x + 7.5 = 67.5
const solve = (a, b, c) => F(c).sub(F(b)).div(F(a));                  // a·x + b = c
numItem('gp-solve', solve(2, F(15).div(F(2)), half(135)), [num(F(135).sub(F(15).div(F(2))).div(F(2))), 37.5]);
ok('gp-solve: x = 30', NUM['gp-solve'] === 30);
// Lesson 4: the frame's triangles (fictional, not to scale): ∠HSL 111°, ∠SHL 12°, ∠HLS 57°, HS = 610 mm
const deg = x => x * Math.PI / 180, HS = 610;
const SL = Math.round(HS * Math.sin(deg(12)) / Math.sin(deg(57))), HL = Math.round(HS * Math.sin(deg(111)) / Math.sin(deg(57)));
ok('the triangle\'s angles add to 180° (shown, not asked: angle sum is Unit 3)', 111 + 12 + 57 === 180);
ok('law of sines gives SL ≈ 151 and HL ≈ 679 (so the drawing is consistent)', SL === 151 && HL === 679, [SL, HL]);
ok('triangle inequality holds for 610, 151, 679', 610 + 151 > 679 && 151 + 679 > 610 && 610 + 679 > 151);
numItem('cg-cpctc-val', F(SL), [610, 679]);
numItem('cg-cpctc-alg', F(-29 - 6).div(F(3 - 4)), [-23, 5]);               // 3x + 6 = 4x − 29 → x = (−29 − 6) ÷ (3 − 4) = 35
ok('cg-cpctc-alg: 3x + 6 = 4x − 29 gives x = 35, and the angle is 111°', 3 * 35 + 6 === 4 * 35 - 29 && 3 * 35 + 6 === 111);
numItem('cg-cpctc-angle', F(111), [35, 69]);
ok('cg-cpctc-len: 2y + 79 = 3y − 221 → y = 300 and HL = 679', 2 * 300 + 79 === 679 && 3 * 300 - 221 === 679);
numItem('cg-cpctc-len', F(679), [300, 1358]);
numItem('kc-cg-3', F(5 * 18 + 7), [18, 25]);                          // 5x + 7 = 6x − 11 → x = 18, angle 97
ok('kc-cg-3: 5x + 7 = 6x − 11 → x = 18, angle 97°', 5 * 18 + 7 === 6 * 18 - 11 && NUM['kc-cg-3'] === 97);

// ---------- congruence statements ----------
// "ABC ≅ DEF" means A↔D, B↔E, C↔F. A statement is right if its correspondence is the expected one, in any vertex order.
const corr = s => { const [a, b] = s.split('≅'); return Object.fromEntries([...a].map((v, i) => [v, b[i]])); };
const same = (s, t) => { const x = corr(s), y = corr(t); return Object.keys(x).length === 3 && Object.keys(x).every(k => x[k] === y[k]); };
const perms = s => { const [a, b] = s.split('≅'); return [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => a[i]).join('') + '≅' + p.map(i => b[i]).join('')); };
const cong = (id, answer, traps) => {
  const acc = perms(answer);
  ok(id + ': all 6 orderings accepted', acc.every(s => same(s, answer)));
  traps.forEach(t => ok(`${id}: trap ${t} is rejected`, !same(t, answer)));
  return acc;
};
cong('cg-write', 'HSL≅HSR', ['HSL≅HRS', 'HSL≅SHR', 'HLS≅HSR']);
cong('cg-write-2', 'ABC≅EFD', ['ABC≅DEF', 'ABC≅EDF']);           // A↔E, B↔F, C↔D
ok('cg-write-2: A↔E, B↔F, C↔D', JSON.stringify(corr('ABC≅EFD')) === '{"A":"E","B":"F","C":"D"}');
cong('kc-cg-1', 'JKM≅TRS', ['JKM≅RST', 'JKM≅TSR']);               // J↔T, K↔R, M↔S
const partOf = (stmt, seg) => { const m = corr(stmt); return [...seg].map(v => m[v]).join(''); };
ok('cg-part-side: SL ↔ SR', partOf('HSL≅HSR', 'SL') === 'SR');
ok('cg-part-angle: ∠HLS ↔ ∠HRS', partOf('HSL≅HSR', 'HLS') === 'HRS');
ok('cg-part-from-statement: in PQR ≅ XZY, QR ↔ ZY', partOf('PQR≅XZY', 'QR') === 'ZY');
ok('kc-cg-2: in ABC ≅ EFD, ∠C ↔ ∠D', partOf('ABC≅EFD', 'C') === 'D');
ok('cg-shared: HS is the shared side (corresponds to itself)', partOf('HSL≅HSR', 'HS') === 'HS');
ok('cg-not-cpctc: HL ↔ HR, so "HL ≅ SR" is not a corresponding pair', partOf('HSL≅HSR', 'HL') === 'HR' && partOf('HSL≅HSR', 'HL') !== 'SR');

// ---------- the final, rounds A–D ----------
const ROUNDS = {
  A: { frames: [mk(1, 'steel', 'same', 0, true, 135), mk(2, 'carbon', 'same', 0, true, 148), mk(3, 'aluminium', 'seat', 3, true, 148), mk(4, 'steel', 'same', 0, true, 130), mk(5, 'titanium', 'same', 0, false, 135)],
       conj: [['triOK', 'parallel'], ['steel', 'fails'], ['h148', 'passes'], ['carbon', 'gap']], deduce: { reading: 'seat', gap: 2.5 },
       truth: ['parallel', 'passes'], hub: 142, solve: [2, 4, 'hub'], cong: ['DEF≅MNP', ['DEF≅NMP', 'DEF≅PNM']], part: ['DEF≅MNP', 'EF'], cpctc: [3, 14, 5, -34] },
  B: { frames: [mk(1, 'carbon', 'same', 0, true, 148), mk(2, 'steel', 'drop', 1, true, 135), mk(3, 'aluminium', 'same', 0, true, 148), mk(4, 'steel', 'seat', 4, true, 130), mk(5, 'carbon', 'drop', 3, true, 148)],
       conj: [['carbon', 'passes'], ['gap', 'fails'], ['alu', 'fails'], ['h148', 'gap']], deduce: { reading: 'drop', gap: 3.5 },
       truth: ['steel', 'fails'], hub: 110, solve: [2, 5, 'hub'], cong: ['RST≅WYX', ['RST≅WXY', 'RST≅XYW']], part: ['RST≅WYX', 'S'], cpctc: [4, 9, 6, -51] },
  C: { frames: [mk(1, 'aluminium', 'same', 0, true, 148), mk(2, 'steel', 'same', 0, true, 135), mk(3, 'titanium', 'drop', 1.5, true, 135), mk(4, 'carbon', 'same', 0, true, 148), mk(5, 'steel', 'seat', 3, true, 130)],
       conj: [['parallel', 'passes'], ['steel', 'h148'], ['gap', 'fails'], ['carbon', 'gap']], deduce: { reading: 'same', gap: 0 },
       truth: ['triOK', 'passes'], hub: 150, solve: [5, 5, 'hub'], cong: ['GHK≅PQR', ['GHK≅QPR', 'GHK≅PRQ']], part: ['GHK≅PQR', 'GK'], cpctc: [2, 31, 3, -12] },
  D: { frames: [mk(1, 'steel', 'seat', 1, true, 130), mk(2, 'carbon', 'same', 0, true, 148), mk(3, 'steel', 'same', 0, true, 135), mk(4, 'aluminium', 'same', 0, true, 148), mk(5, 'steel', 'seat', 3, true, 130)],
       conj: [['steel', 'passes'], ['alu', 'fails'], ['carbon', 'gap'], ['h148', 'steel']], deduce: { reading: 'drop', gap: 1 },
       truth: ['gap', 'fails'], hub: 100, solve: [4, 2, 'hub'], cong: ['UVW≅ZXY', ['UVW≅XYZ', 'UVW≅ZYX']], part: ['UVW≅ZXY', 'W'], cpctc: [5, 12, 7, -40] },
};
const FINAL = {};
for (const [r, R] of Object.entries(ROUNDS)) {
  const f4 = R.frames.slice(0, 4), all = R.frames, A = {};
  // f-lr-conj: exactly one conjecture holds on frames 1–4
  const truths = R.conj.map(([p, q]) => holds(f4, p, q));
  ok(`${r} f-lr-conj: exactly one conjecture fits frames 1–4`, truths.filter(Boolean).length === 1, truths);
  const k = truths.indexOf(true), [p, q] = R.conj[k];
  A['f-lr-conj'] = `Every frame that ${P[p][1]} ${P[q][1].replace(/^is /, 'is ')}`;
  // f-lr-counter: frame 5 is the only counterexample to it
  ok(`${r} f-lr-counter: frame 5 is the only counterexample to that conjecture`, counters(all, p, q).join() === '5', counters(all, p, q));
  A['f-lr-counter'] = 'Frame 5';
  // f-lr-deduce
  const d = { ...R.deduce }; A['f-lr-deduce'] = side(d) + (d.reading === 'same' ? '' : (d.gap < 2 ? ', within the 2 mm guide' : ', outside the 2 mm guide'));
  // f-cs-truth: over all five frames, with its counterexamples
  const [tp, tq] = R.truth, cx = counters(all, tp, tq);
  A['f-cs-truth'] = cx.length ? 'False: frame ' + cx[0] + (cx.length > 1 ? ' (or ' + cx.slice(1).join(', ') + ')' : '') : 'True';
  ok(`${r} f-cs-truth: a single counterexample or none, so the options stay unambiguous`, cx.length <= 1, cx);
  // f-gp-mid and f-gp-solve
  A['f-gp-mid'] = num(half(R.hub));
  const [a, b] = R.solve, x = solve(a, b, half(R.hub));
  A['f-gp-solve'] = num(x);
  ok(`${r} f-gp-solve: x is whole or a half (${a}x + ${b} = ${num(half(R.hub))})`, Number.isInteger(num(x) * 2) && num(x) > 0, num(x));
  ok(`${r} f-gp-solve traps differ: (c + b)/a and c/a − b`, num(F(num(half(R.hub)) + b).div(F(a))) !== num(x) && num(half(R.hub)) / a - b !== num(x));
  // f-cg-write
  cong(`${r} f-cg-write`, R.cong[0], R.cong[1]); A['f-cg-write'] = R.cong[0];
  A['f-cg-part'] = partOf(R.part[0], R.part[1]);
  // f-cg-cpctc: (a·x + b)° = (c·x + d)°, give the angle
  const [ca, cb, cc, cd] = R.cpctc, X = (cd - cb) / (ca - cc), ang = ca * X + cb;
  ok(`${r} f-cg-cpctc: x whole, angle between 20 and 160 and equal both ways`, Number.isInteger(X) && X > 0 && ang > 20 && ang < 160 && cc * X + cd === ang, [X, ang]);
  ok(`${r} f-cg-cpctc: the trap x isn't the angle`, X !== ang);
  A['f-cg-cpctc'] = ang; A['f-cg-cpctc-x'] = X;
  FINAL[r] = A;
}
const lessonNums = new Set(Object.values(NUM));
ok('no final number repeats a lesson number answer', Object.values(FINAL).every(A => ['f-gp-mid', 'f-gp-solve', 'f-cg-cpctc'].every(k => !lessonNums.has(A[k]))),
  Object.values(FINAL).map(A => ['f-gp-mid', 'f-gp-solve', 'f-cg-cpctc'].map(k => A[k])));
ok('each final round uses a different hub', new Set(Object.values(ROUNDS).map(R => R.hub)).size === 4);

// ---------- practice spaces ----------
const SP = {};
SP.gpMid = []; for (let w = 100; w <= 160; w++) if (![130, 135, 148, 140, 120, 100].includes(w)) SP.gpMid.push(w);
SP.gpSolve = []; for (const a of [2, 3, 4, 5]) for (const b of [1, 2, 2.5, 3, 4, 5, 7.5]) for (const w of [130, 135, 142, 148]) { const x = num(solve(a, b, half(w))); if (Number.isInteger(x * 2) && x > 0 && num(F(num(half(w)) + b).div(F(a))) !== x) SP.gpSolve.push([a, b, w, x]); }
SP.cgCpctc = []; for (let a = 2; a <= 6; a++) for (let c = a + 1; c <= 8; c++) for (let X = 8; X <= 40; X++) for (const b of [-10, 4, 9, 15, 22]) { const ang = a * X + b, d = ang - c * X; if (ang > 30 && ang < 150 && d !== b && X !== ang) SP.cgCpctc.push([a, b, c, d, X, ang]); }
SP.csForms = 8 * 3;   // 8 conditionals × converse / inverse / contrapositive
// p-lr-log: random 6-frame logs (seeded) with a conjecture that fits frames 1–5 and exactly one counterexample at frame 6
let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
const MATS = ['steel', 'aluminium', 'carbon', 'titanium'], READ = [['same', 0], ['same', 0], ['same', 0], ['seat', 1], ['seat', 3], ['drop', 1.5], ['drop', 4]], HUBS = [130, 135, 148];
SP.lrLog = 0; const pairs = [['triOK', 'parallel'], ['carbon', 'passes'], ['steel', 'fails'], ['h148', 'passes'], ['gap', 'fails'], ['parallel', 'passes']];
for (let t = 0; t < 4000 && SP.lrLog < 40; t++) {
  const fr = Array.from({ length: 6 }, (_, i) => { const [rd, g] = READ[rnd(READ.length)]; return mk(i + 1, MATS[rnd(4)], rd, g, rnd(5) !== 0, HUBS[rnd(3)]); });
  const [p, q] = pairs[rnd(pairs.length)];
  if (fr.slice(0, 5).some(f => P[p][0](f)) && holds(fr.slice(0, 5), p, q) && counters(fr, p, q).join() === '6') SP.lrLog++;
}
ok('practice spaces have at least 24 sheets each', SP.gpMid.length >= 24 && SP.gpSolve.length >= 24 && SP.cgCpctc.length >= 24 && SP.csForms >= 24 && SP.lrLog >= 24,
  { gpMid: SP.gpMid.length, gpSolve: SP.gpSolve.length, cgCpctc: SP.cgCpctc.length, csForms: SP.csForms, lrLog: SP.lrLog });

console.log('Lesson number answers: ' + JSON.stringify(NUM));
console.log('Choice keys: ' + JSON.stringify(KEY));
for (const [r, A] of Object.entries(FINAL)) console.log(`Round ${r}: ${JSON.stringify(A)}`);
console.log('Practice spaces: ' + JSON.stringify({ gpMid: SP.gpMid.length, gpSolve: SP.gpSolve.length, cgCpctc: SP.cgCpctc.length, csForms: SP.csForms, lrLog: SP.lrLog }));
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
Log: 1:steel/same/par/135 → aligned, tri ok, PASS
     2:aluminium/same/par/148 → aligned, tri ok, PASS
     3:carbon/drop 1/par/148 → left, tri ok, PASS
     4:steel/seat 3/par/135 → right, tri out, FAIL
     5:titanium/same/par/135 → aligned, tri ok, PASS
     6:carbon/same/par/148 → aligned, tri ok, PASS
     7:aluminium/same/NOT par/148 → aligned, tri ok, FAIL
     8:steel/drop 4/par/130 → left, tri out, FAIL
     9:carbon/seat 1.5/par/148 → right, tri ok, PASS
     10:steel/same/par/130 → aligned, tri ok, PASS
Lesson number answers: {"lr-pattern":70,"kc-lr-1":60,"gp-mid":67.5,"gp-mid-148":74,"kc-gp-2":65,"gp-solve":30,"cg-cpctc-val":151,"cg-cpctc-alg":35,"cg-cpctc-angle":111,"cg-cpctc-len":679,"kc-cg-3":97}
Choice keys: {"lr-conj-1":"Every frame that passes the rear-triangle check has parallel dropouts.","lr-counter-1":"Frame 7","lr-counter-2":"Frame 3","cs-truth-s1":"False: frame 4 is a counterexample","cs-truth-conv":"True: every frame that passed has parallel dropouts","cs-truth-contra":"False: frame 8 is a counterexample","kc-cs-2":"True in the log","kc-cs-3":"False: frame 1 is a counterexample"}
Round A: {"f-lr-conj":"Every frame that passes the rear-triangle check has parallel dropouts","f-lr-counter":"Frame 5","f-lr-deduce":"right, outside the 2 mm guide","f-cs-truth":"False: frame 3","f-gp-mid":71,"f-gp-solve":33.5,"f-cg-write":"DEF≅MNP","f-cg-part":"NP","f-cg-cpctc":86,"f-cg-cpctc-x":24}
Round B: {"f-lr-conj":"Every frame that is carbon passes inspection","f-lr-counter":"Frame 5","f-lr-deduce":"left, outside the 2 mm guide","f-cs-truth":"False: frame 2","f-gp-mid":55,"f-gp-solve":25,"f-cg-write":"RST≅WYX","f-cg-part":"Y","f-cg-cpctc":129,"f-cg-cpctc-x":30}
Round C: {"f-lr-conj":"Every frame that has parallel dropouts passes inspection","f-lr-counter":"Frame 5","f-lr-deduce":"aligned","f-cs-truth":"True","f-gp-mid":75,"f-gp-solve":14,"f-cg-write":"GHK≅PQR","f-cg-part":"PR","f-cg-cpctc":117,"f-cg-cpctc-x":43}
Round D: {"f-lr-conj":"Every frame that is steel passes inspection","f-lr-counter":"Frame 5","f-lr-deduce":"left, within the 2 mm guide","f-cs-truth":"False: frame 1","f-gp-mid":50,"f-gp-solve":12,"f-cg-write":"UVW≅ZXY","f-cg-part":"Y","f-cg-cpctc":142,"f-cg-cpctc-x":26}
Practice spaces: {"gpMid":55,"gpSolve":42,"cgCpctc":2663,"csForms":24,"lrLog":40}

Checks: 119 passed, 0 failed.
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u2-reasoning-and-proof.md`):
- **F1–F6:** FAI-2 Frame Alignment Indicator instructions, Park Tool, https://www.parktool.com/assets/doc/product/FAI-2_instructions.pdf
- **F7, F8:** Frame Alignment, Park Tool, https://www.parktool.com/en-us/blog/repair-help/frame-alignment
- **F9:** FFG-2 Frame and Fork End Alignment Gauge Set, Park Tool, https://www.parktool.com/en-us/product/frame-and-fork-end-alignment-gauge-set-ffg-2
- **F10:** FFG-2 instructions, Park Tool, https://www.parktool.com/assets/doc/product/FFG-2_instructions.pdf
- **F11:** Chainline Concepts, Park Tool, https://www.parktool.com/en-us/blog/repair-help/chainline-concepts
- **F12:** Determining Spoke Length for Wheel Building, Park Tool, https://www.parktool.com/en-us/blog/repair-help/determining-spoke-length-for-wheel-building
- **F13:** O*NET 49-3091.00 Bicycle Repairers, https://www.onetonline.org/link/summary/49-3091.00
- **F14:** O*NET 51-9061.00 Inspectors, Testers, Sorters, Samplers, and Weighers, https://www.onetonline.org/link/summary/51-9061.00

**Standards:** https://www.thecorestandards.org/Math/Content/HSG/CO/ and https://www.thecorestandards.org/Math/Practice/, confirmed 2026-12-08.

**Not used:**
- the runner-up's facts (UCI Part 4, F15–F18)
- everything in the brief's §11 marked not verified (Boost and other hub standards, the FAI-2 on thru-axle frames)

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `center-line`, at `learning-lab/center-line/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted)
  - `type: 'lab'`
  - home topic `geo.logical-reasoning`
  - skills: all 12 in A2
  - `tracking.gameId: 'center-line'`
- **Mission routes** (each in the activity's `stages`):

  | Topic | Route | Stage label |
  |---|---|---|
  | `geo.logical-reasoning` | `#log` | Lesson 1: The Log |
  | `geo.conditional-statements` | `#rules` | Lesson 2: The Rules |
  | `geo.geometric-proofs` | `#proof` | Lesson 3: The Proof |
  | `geo.congruence-statements` | `#mirror` | Lesson 4: The Mirror |

- **Where it's listed:** first on the four Geometry Unit 2 topic pages, and as Unit 2's card on the Geometry course page. The Ski Geometry topic pages list it under "Also in Mountain biking". It replaces nothing.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other labs do. With no `from`, Exit goes to `classes/geometry/logical-reasoning/`.
- **Proposed topic hooks** (`content/classes/curriculum.mjs`; the four are `null` now). Adding them is the owner's decision at Gate B:
  - Logical Reasoning: "Six frames pass the alignment gauge with straight dropouts. Does the seventh? Only a counterexample, or a rule, can tell you."
  - Conditional Statements: "A frame alignment gauge's instructions are if-then rules: if there's a gap at the seat tube, the rear triangle is right of center."
  - Geometric Proofs: "Half the hub width either side of the bike's center line: a short proof behind every frame inspection."
  - Congruence Statements: "A frame's left and right rear triangles should be mirror images: congruent, part for part."
- **Lock In, the calculator and Fresh start:** the page loads `js/lock-in.js`, `js/calculator.js`, `js/continue.js` and the kit's Fresh start like every mission lab (check-site enforces them). The calculator steps aside on the final automatically.

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with:
  - four missions
  - the final with rounds A–D (the `final.firstTry` pass rule, 10 of 12)
  - the extension (the Inspection Report)
  - the report
- **Questions:** `ask.js` types `choice`, `number` and the written answer. Choice options use a deterministic shuffle.
- **New kit module `learning-lab/lesson-kit/logic.js`** (pure, no DOM, no lab names):
  - `conditional(p, q)`: a conditional from two statements `{ text, negText, test }`
  - `form(c, kind)`: `'converse' | 'inverse' | 'contrapositive'`, returning the new conditional and its sentence
  - `holdsOver(c, cases)`, `counterexamples(c, cases)`, `biconditional(c)`
  - its own unit tests (`scripts/test-logic.mjs`, offline), including the A5 family facts and "contrapositive agrees" over a generated set
- **New kit module `learning-lab/lesson-kit/congruence.js`** (pure):
  - `parseCongruence(text)`: accepts "△ABC ≅ △DEF", "triangle ABC ≅ triangle DEF", "ABC=~DEF", "abc ~= def"; returns the two vertex lists or an "unreadable" result that isn't counted as an attempt
  - `correspondence(stmt)`, `sameCorrespondence(a, b)`, `partner(stmt, part)`
  - unit tests in `scripts/test-congruence.mjs`
- **New `ask.js` question types:**
  - `congruence`: a text box with a "Reads as: △HSL ≅ △HSR" preview and "≅" and "△" tiles. Graded by `sameCorrespondence`; trap orders get their codes.
  - `proof`: a two-column table. Each blank is a select from the item's bank (reasons, or statements). The item is right when every blank is right; feedback names each wrong row and its code. Rows read aloud as "Statement 3: …; reason: …".
  - Both are generic (no lab names) and added to the kit's tests and to check-site's kit-independence list.
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the pickers and tabs
- **Drawing:**
  - Original SVG from the model: the top view of the rear triangle with H, S, L, R, M and the center line, and the two triangles with their labels, tick marks and arcs.
  - No graded answer reads a drawn position.
- **Look:**
  - The MTB lab palette, scoped under one root class (`.cl`).
  - A generic frame drawing: no real frame, brand, logo or tool. The gauge is drawn as a generic bar and pointer, labelled "alignment gauge", never as a Park Tool product.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 log table | "Next frame" button; conjecture picker; "Find a counterexample"; "Apply a rule" (rule picker, then conclusion picker) | which frames meet the hypothesis, fit, or break it; the rule's conclusion | the log, `holdsOver`, `counterexamples` | frames 1–6; all ten | no | frames appear without animation |
| L2 statement builder | hypothesis picker, conclusion picker, form tabs (arrow keys) | the built sentence; each frame's mark (fits / doesn't apply / counterexample); the truth value | `logic.js` | S1; S2; R1 | no | none |
| L3 proof bench | a select per blank; "Check"; "Read as a paragraph" | each row's mark and feedback; the paragraph | the proof's rows and bank | the half-hub proof; the template proof | the proof items are graded | none |
| L4 mirror | part picker (arrow keys); "Write the statement" box | the highlighted part and its partner; the matching implied by a typed statement | `congruence.js` | △HSL ≅ △HSR; △ABC ≅ △EFD | the typed statement items are graded | none |

The drawing never decides a result: every graded answer is checked against the model.

## B4. Progress, XP and reporting

- **Question kinds:** `center-line:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each lesson item is mapped to the skills in its A7 Skill column, and each final item to the skills in its row.
- **Practice:**
  - generated kinds: `p-lr-log`, `p-cs-forms`, `p-gp-mid`, `p-gp-solve`, `p-cg-part`, `p-cg-cpctc`
  - each sheet gets a question key, so it counts as new questions
  - 63 lesson items, 12 final items and 6 practice kinds make **81 question kinds**
- **The final:** `center-line.final` in `supabase/rewards.sql`, with a `reward_activities` row `center-line` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups:
    - patterns and counterexamples
    - rules and deduction
    - conditionals and their forms
    - properties and reasons
    - congruence and corresponding parts
  - the written answers (`lr-write`, `cs-write`, `gp-para`, `cg-para`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only. No photos are needed. If the owner adds a photo of a frame on an alignment table, record its licensing and make sure no brand shows.
- **Notation:**
  - Triangles as "△HSL", congruence as "≅", angles as "∠HLS" and segments as "SL", with `speakNotation` reading "triangle", "is congruent to" and "angle".
  - Conditionals keep the source's spelling in quotes ("center", "aluminum"); the lab's own text uses the site's spelling.
- **Marks:** matched parts use tick marks and arcs plus a text label ("matches SR"), never colour alone. Log marks use ✓, ✗ and "—" with words.
- **The log** is a real table with headers, readable by screen readers, and stays on screen (or one tap away) for every item that refers to it.
- **The framework's checklist** (§5) applies in full. Each drawing has a text description and a table of its parts.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The shop, its frames and its inspection log are made up for this lab.`
2. `The gauge rules are quoted from Park Tool's published instructions as real examples of if-then rules. Mathlete isn't affiliated with Park Tool.`
3. `This lab is about reasoning, not repair. It doesn't teach you to check, bend or fix a real frame, and it can't tell you whether a frame is safe to ride. That's a job for a professional mechanic and the frame's manufacturer. Never try to bend a carbon or aluminium frame.`
4. `Hub widths and gaps are rounded classroom numbers. Park Tool's 1–2 mm guide is for its own gauge, not a rule for every frame.`

All four appear on the opening screen and on the Inspection Report. Also:
- **Strings 2 and 3** appear in Lesson 2 beside the rules.
- **String 4** appears in Lesson 3 beside the hub.

## B7. Acceptance criteria

1. **The tests, `scripts/test-center-line.mjs`,** recompute every A10 value independently with the kit (including `logic.js` and `congruence.js`). They also check every question of every practice sheet and every final round:
   - each question is well-formed and accepts its own answer (and, for congruence items, all 6 orders)
   - no trap equals its answer, and every trap order of a congruence item is rejected
   - every multiple-choice item has exactly one right option, computed from the log where A10 says so
   - no final number repeats a lesson answer
   - every misconception code is named in A8
2. **`scripts/test-logic.mjs` and `scripts/test-congruence.mjs`** cover the new modules and the two new question types. The existing offline suites still pass, unchanged.
3. Every one of the 12 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
4. The four Geometry Unit 2 topic pages list Center Line first and open the right mission. The Geometry course page shows Unit 2's card. The course map no longer shows Unit 2 as "nothing yet" for MTB.
5. The Ski Geometry topic pages list it under "Also in Mountain biking".
6. Every truth value, counterexample and answer is computed from the model; nothing is typed in.
7. The disclaimers in B6 are present, and check-site enforces them.
8. Everything works by keyboard, including the proof selects, the part picker and the statement builder.
9. Feedback is announced; each drawing has a text description and a table; the log is a real table.
10. Reduced motion is respected.
11. At 390 px there's no sideways scroll (the log scrolls inside its own box if needed, with its first column fixed), and touch targets are ≥ 44 px.
12. `node scripts/check-site.mjs` and every offline suite pass.
13. **The Inspection Report prints on one Letter page in black,** both blank and with long written answers.
14. A browser run-through is done as a student, or recorded as not run. It covers every mission with wrong and right answers (including a wrong-order congruence and a wrong proof row), a reload, the final at 10 of 12 with the calculator hidden, the report and its print, a focus check after every button, a zoomed screenshot of △, ≅ and ∠, and the Lock In, calculator and Fresh start buttons.

## B8. Non-goals

- **No repair or setup advice** (disclaimer 3; the MTB limits): nothing on how to check, bend, cold-set or fix a frame, what tools fit which frame, or whether a frame is safe to ride. The gauge's rules are used only as statements to reason about.
- **No real products as the shop's:** the gauge is drawn generically. Park Tool is named only as the source of the quoted rules, without its logo or product photos.
- **No triangle-congruence criteria:** SSS, SAS, ASA, AAS and HL are Unit 3. The congruence is given.
- **No angle sums:** the triangle's angles are shown, not summed (Unit 3).
- **No claims about real tolerances or hub standards:** 1–2 mm is Park Tool's guide for its gauge, and the hub widths are classroom numbers.
- **Nothing from the runner-up:** no UCI rules.
- No new XP system, no AI grading and no mastery claims.
