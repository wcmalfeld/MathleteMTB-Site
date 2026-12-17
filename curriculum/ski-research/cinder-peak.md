# Cinder Peak: the Ski Physics setting

On 2026-12-17 the owner approved the eleven Ski Physics concepts with "approve all 11 concepts, use Cinder Peak". So every Mathlete Ski Physics lab is set at **Cinder Peak**, the fictional mountain from Soft Landings (Unit 5). This file is the setting's reference. Each spec takes its names, places and recurring characters from here, so the labs tell one story.

**Everything here is fictional.** Real resorts, events, companies and people appear in labs only as context from a research brief, never as part of Cinder Peak. Every lab keeps its own fiction note: "Cinder Peak and its park are made up for this lesson…" (Soft Landings' `FICTION_NOTE`).

## The mountain

| Place | Used by | Fixed facts (fictional) |
|---|---|---|
| **Cinder Peak** (the resort) | all | A mid-size mountain. Its numbers (elevations, vertical, lift lengths) are each lab's classroom numbers, labelled fictional or simplified. A lab that needs an elevation states it in its spec and adds it to this table. |
| **Cinder Peak Terrain Park** | U1, U2, U4, U5, U7, U12 | The park crew shapes and inspects its features. |
| **Tabletop 3** | U5 (built), U12 | 20° kicker, 6 m flat deck, 30° landing dropping 4 m, then flat run-out (Soft Landings A5). **Don't change its numbers.** U12 redesigns it, as a sequel. |
| **Tabletop 4** (new, medium) | U1, U2 | The crew's newest jump. U2's brief proposes 18° takeoff, 5 m deck, 27° landing dropping 3.5 m. **U2's spec fixes its design numbers**, and U1 surveys the same jump: its measured values are those design values plus measurement error. |
| **The big-air kicker** | U7 | The park's biggest jump, where spins are filmed. |
| **The superpipe** | U4 | Built to the published FIS World Cup dimensions (brief U4), as a fictional pipe. |
| **The Park Chair** (chairlift) | U7 (drive), U10 (haul rope), U11 (side mission) | The lift that serves the park. Its bullwheel, drive and haul rope are model values, labelled. U7's spec fixes the bullwheel radius and rope speed; U10 and U11 reuse them. |
| **The speed track** | U3 | A homologation-style speed-skiing track on the mountain's steepest face (fictional). |
| **The race hill** | U6 | Where race week's giant slalom and super-G are set. |
| **The snowcat crew and grooming fleet** | U8, U9 | Night grooming and the blade hydraulics. |
| **The snowmaking system** (pond, pump house, compressors, guns) | U8 (water pressure), U9 (thermal) | U8's spec fixes the pump house and line elevations; U9 reuses them. |
| **The workshop** | U10 | The test bench for ski vibration. |
| **The radio test bench** | U11 | A bench in the patrol building's gear room where electronics are tested. It is a physics bench only; nobody searches anywhere. |

## Shared numbers, fixed now so parallel specs agree (2026-12-17)

These come from the approved briefs' assumptions. A spec may refine a value only if it owns it (the owner unit), and must then say so in its open questions.

| Number | Value (fictional or model, labelled) | Owner | Also used by | From |
|---|---|---|---|---|
| Tabletop 4 takeoff | 18° ramp, takeoff along the ramp (no pop) | U2 | U1 | U2 brief A1–A5 |
| Tabletop 4 deck | 5 m flat at lip height | U2 | U1 | U2 brief |
| Tabletop 4 landing | 27° straight slope dropping 3.5 m, then flat bottom | U2 | U1 | U2 brief |
| Tabletop 4 inrun | 18°, modelled constant acceleration 2.5 m/s²; start poles every 5 m | U2 | U1, U12 (method) | U2 brief A2 |
| Tabletop 4 speed trap | two photo-gates 1 m apart at the lip | U2 | U1 | U2 brief |
| Park Chair bullwheel | 5.0 m diameter (r = 2.5 m), rope speed 5.0 m/s, model gearbox 75 : 1 at 95% | U7 | U10, U11 | U7 brief A5–A6 |
| Snowmaking line | pump house 1,800 m, top hydrant 2,300 m (500 m vertical) | U8 | U9 | U8 brief A9 |



Pronouns are they/them unless a spec says otherwise. No real person's name.

| Name | Role | Units |
|---|---|---|
| **Marlo Senn** | Terrain-park crew lead (Soft Landings) | U1, U2, U4, U5, U7 (park half), U12 |
| **Idris Kane** | Speed-track chief of course | U3 |
| **Rhea Lindqvist** | Race-week course setter | U6 |
| **Sol Varga** | Lift maintenance lead | U7 (Lift Room), U10 (haul rope), U11 (side mission) |
| **Tavi Okafor** | Snowcat operator, night grooming | U8 |
| **Juno Arkell** | Snowmaking lead | U8 (water line), U9 |
| **Pip Moreau** | Workshop test technician | U10 |
| **Noor Haddad** | Radio test engineer | U11 |
| "the crew's test skier" | Unnamed test skier | every park lab |

The student's role is set by each spec: the analyst, technician or engineer who answers that character's question.

## Shared rules

- **The Ski limits** (`README.md` → Limits) apply in every lab:
  - no terrain or snow-safety decisions
  - no equipment settings: no DIN, wax, tuning or boot advice
  - no speed or technique advice
  - real resorts and events are context only
- **Park labs carry Soft Landings' safety note** ("This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews…").
- **g = 9.8 m/s²** everywhere, as in the MTB Physics course.
- **When a lab fixes a Cinder Peak number another lab also uses,** that lab's spec owns the number. The table above says which spec that is, and later specs reuse the value rather than invent a second one.
