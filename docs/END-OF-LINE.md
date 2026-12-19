# Electricity and Magnetism (End of Line)

**Mathlete MTB · Physics · Unit 11: Electricity and Magnetism** · `learning-lab/end-of-line/` (lab id `end-of-line`) · built 2026-12-19

- **Spec:** `lesson-specifications/approved/physics/physics-u11-electricity-magnetism-and-the-e-mtb.md` (Gate B 2026-12-18).
- **Research brief:** `curriculum/mtb-research/physics-u11-electricity-magnetism-and-the-e-mtb.md` (Gate A 2026-12-18).
- **Student-facing title:** "Electricity and Magnetism" (the unit title, owner 2026-12-19). It is one constant, `TITLE` in `logic/model.js`. "End of Line" stays only as the id and the route.

The student is an electrical test engineer at the fictional Tarnwell Cycles, taking the fictional T-36 e-MTB through six test stations before it ships. Dele Okoro (they/them) leads the line; Tomas Ferrand (he/him) runs the paint shop. Six lessons, one per Unit 11 topic, named by the topic (plain names, 2026-12-18):

1. **Charge and Electric Fields** (`#paint`): the powder-coat booth, Coulomb's law, fields, volts.
2. **Current, Resistance, and Ohm's Law** (`#harness`): the main cable, resistivity, the V–I tester.
3. **Series and Parallel Circuits** (`#pack`): 10S5P, the pack builder, internal resistance and sag.
4. **Electrical Power and Energy** (`#power`): current, heat, watt-hours, range, the climb, charging.
5. **Magnetism, Motors, and Generators** (`#motor`): the cable's field, the speed signal, the motor, induction, the regeneration claim.
6. **Electromagnetic Waves and Light** (`#radio`): Bluetooth, GPS and the headlight on one spectrum.

Then the **Unit 11 Final** (12 items, four rounds, pass 10 of 12 first try), the **Unit 11 Report** (one Letter page from saved answers, plus an Engineer page once the challenge is done), and the optional **Engineer challenge: the T-36 XL** (`#xl`, 10S6P), with an Engineer bench in every lesson. All six benches and the XL earn the **Unit 11 Challenge** badge. None of the Engineer work counts toward a lesson badge or the final.

## The spec check

- The spec's A10.1 script recomputes every value (2803 checks, 0 failed, plus 943 on the choice items). No spec number needed correcting.
- `scripts/test-end-of-line.mjs` Part 1 is that script; Part 2 compares the lab with it: the model through `electric.js` (and `waves.js` for c = fλ), every lesson, bench and challenge item, every practice sheet, every final round, B7 #3's units, the answer-box examples, hints, "an" before 8/11/18/80, the 23 skills, the misconception codes and slip groups, the worked examples, the workbench, the unlock table and gates, brands, workaround words, disclaimers, the report and the media spaces.
- **Spec coincidences kept as written** (numbers, not errors): `e-pt-zero`'s answer (1.0 mm) beside its 1 pC grain; three grain practice sheets whose force is 8.99 nN, the digits of k in the prompt; the 36 V across 6 Ω sheet (6 A); the pack card's 13S3P example (590 Wh) beside `e-pk-terminal-power` (589 W); the rated 250 W beside `pw-charge-fast` (250 W).

## How the lab keeps answers back (B3)

- **Readings:** every bench reading passes through `logic/unlock.js`. A reading inside the answer window of an unanswered item on its bench's list (`UNLOCK` in `logic/model.js`) shows "answer the question to unlock this reading" until that item is answered or its solution shown.
- **Chained prompts:** a question whose prompt or hints quote another item's answer waits for it (`GATES` in `logic/questions.js`), and so does a written answer's sample.
- **Workbench cards** use only the spec's worked-example numbers.

## Disclaimers (B6)

The five notes are constants in `logic/model.js` (fiction, battery, legal limit, powder gun, models) and appear on the opening page, the stations they belong to, and the top of the report. No brand appears outside `REFS`, and none of the speed-limit workaround words appears anywhere in the lab or its media spaces. The wheel bench has no control that changes the speed signal.

## Kit

- `lesson-kit/electric.js` (new; `scripts/test-electric.mjs`).
- `lesson-kit/quantity.js`: the electrical units (B2), including mΩ as milliohm; webers spelled as prefix + `wb` so the whiteboard check stays strict.

## Media spaces

`learning-lab/video-spaces/labs/end-of-line.js`: eight spaces, the opening page, one per lesson (after the workbench card named in B5) and the challenge.

## Files

```
learning-lab/end-of-line/
  index.html, main.js (the only file that talks to the site), end-of-line.js (the lessons on the mission shell)
  logic/model.js        model values, facts, disclaimers, worked examples, practice spaces, final rounds, UNLOCK
  logic/questions.js    the question bank (computed), misconceptions, slip groups, missions, practice, final
  logic/unlock.js       the reading locks and gates
  logic/workbench.js    23 workbench cards and the prefix card
  components/labs.js    the benches (paint booth, harness, V–I tester, pack builder, network, power board, cable,
                        wheel, motor, coil and generator, descent, spectrum strip, radio check, XL table)
  components/sheet.js   the drawings and the Unit 11 Report
  styles/end-of-line.css  scoped under .eol; print is one Letter page
scripts/test-end-of-line.mjs
```

## Tests

```
node scripts/test-end-of-line.mjs   # 2878 checks (Part 1: the spec's A10.1 script; Part 2: the lab against it, and the activity entry)
node scripts/test-electric.mjs
node scripts/test-quantity.mjs
node scripts/check-site.mjs         # the lab's LABS entry, disclaimers and placements, topic links, brands, workaround words, electric.js
```

## Wiring (2026-12-19)

- `content/classes/activities.mjs`: the `END_OF_LINE` map and the activity (home `phys1.electrical-power`, the six lesson routes, `4 hours (6 lessons)`). It is first on the six MTB Unit 11 topic pages and is the Unit 11 card on the Physics course page; on the Ski pages it is under "Also in MTB".
- `learning-lab/video-spaces/spaces.js`: the lab's file added to `LAB_FILES`; the six Unit 11 topic pages' hand-written spaces removed (none held an upload: `lesson_videos` had 0 rows on 2026-12-19). The topic pages keep their space ids with the builder's generated words.
- `supabase/rewards.sql`: the activity row (`Electricity and Magnetism`, lab, phys1, 6 sessions) and `end-of-line.final` (`Electricity and Magnetism: Unit 11 Final`, the 12 final ids), in the inserts and in the plain-names update block. The Unit 11 Challenge badge is the lab's own (like the other Physics labs'), not a database achievement.
- `scripts/check-site.mjs`: the `LABS` entry, the five disclaimers and where they show, the topic links, the brand and workaround-word checks, the wheel bench, the model on the kit, `electric.js` pure and naming no lab, and the kit-coupling names.
- `curriculum/mtb-research/used-concepts.md`: the lab's row.
- Built: `build-classes`, `build-catalog`, `build-mistakes`, `build-knowledge-base`.
- `js/progress.js` is unchanged: `other-unit` has a name in the kit's mistake list (`lesson-kit/mistakes.js`), so it is saved like any named mistake (`docs/MISTAKES.md`).

## Setup SQL

After the owner approves them, re-run in order: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.
