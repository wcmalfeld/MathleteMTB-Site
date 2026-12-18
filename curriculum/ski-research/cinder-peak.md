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
| Tabletop 4 takeoff ramp | 3.0 m along its surface at 18°, slowing the skier at a modelled 4.0 m/s² (lip 0.927 m above the ramp's foot) | U2 | U1 | U2 spec B (Gate B 2026-12-17) |
| Tabletop 4 start poles | 10, 15, 20, 25 and 30 m up the inrun from its foot; v_foot² = 5L, v_lip² = 5L − 24 (20 m → 10.0 m/s at the foot, 8.72 m/s at the lip). The speed trap is two gates 1.00 m apart just before the lip, timed to 0.0001 s; its readings (0.1830, 0.1349, 0.1118, 0.0976, 0.0877 s) give v² ≈ 5L − 20 | U2 | U1 (uses the same readings) | U2 spec |
| Tabletop 4 design run | 25 m pole, 10.05 m/s at the lip; landing slope meets the flat at x ≈ 11.87 m; run-out at a modelled 3.0 m/s² (the design run reaches it at 12.0 m/s); the filmer's steady 9.0 m/s | U2 | — | U2 spec |
| The superpipe | 6.7 m walls, 18° pitch, 150 m long, 20 m coping to coping; quarter-circle transitions of radius 6.7 m and a 6.6 m flat; hits 20 m apart | U4 | U12 (context) | U4 spec |
| Gear sled bumper | 40 000 N/m (fictional, not a setting) | U4 | U5 (Soft Landings' springy bump would squeeze it 5.2 cm; nothing in U5 changes) | U4 spec |
| The speed track | the Face: straight 30°, 700 m, start house 2,300 m → 1,950 m; a flat 400 m braking zone; the Shoulder, a straight 20° lane; air 1.0 kg/m³ | U3 | — | U3 spec |
| The race hill | GS start 2,400 m, finish 2,000 m (400 m vertical); the ski-cross bank (12 m, 30°); the super-G crest (40 m) and compression (30 m). The race series' glacier venue (3,000 m) is a separate fictional place | U6 | — | U6 spec |
| Park Chair demand | 300 kW at 5.0 m/s (ΔT = 60 kN; 150 kN·m at the bullwheel) | U7 | U10, U11 | U7 spec B11 |
| Park Chair rope tensions | tight side 180 kN, slack side 120 kN | U7 | U10 (haul rope) | U7 spec B11 |
| Park Chair haul rope (waves) | 3.17 kg/m; a 100 m span between towers; model tension 120 kN (the slack side, from U7), so waves run at 194.6 m/s | U10 | — | U10 spec B9 (Gate B fix 2026-12-17) |
| Park Chair motor (through 75 : 1) | 1432 rpm, 2105 N·m, 316 kW | U7 | U11 | U7 spec B11 |
| The test skier | 75 kg with skis and boots, center of mass 0.94 m up (Soft Landings) | U5 | U7 (Spin Theory: two ski contacts 1.50 m apart, center of mass 0.70 m ahead of the tail contact; body 2.8 / 1.2 kg·m² arms wide / in; ski 2.0 kg, 1.70 m, 0.15 m off the spin axis) | U7 spec B11, A5 |
| Park Chair full line and motor | 2 400 riders/h at 80 kg (with gear) up a 400 m rise = 209.1 kW lifting, inside U7's 300 kW bullwheel demand; the other 90.9 kW is line losses (model, same up or down); motor 95% efficient (model): 316 kW output, 332.6 kW electrical | U11 | U7 (the 300 kW it sits inside), U10 | U11 spec A5 (Gate B fix 2026-12-17) |
| Snowmaking line, more points | a hydrant at 2,100 m, a booster at 2,050 m, the pond intake 4.0 m deep; new snow 70 kg/m³, machine snow 420 kg/m³ | U8 | U9 | U8 spec |
| Barometers | 81.6 kPa at the pump house (1,800 m), 76.7 kPa at the top hydrant (2,300 m), from the kit's NASA model | U8 | U9 | U8 brief A-model; U9 spec S5 |
| Tabletop 3 in-run | 17°, start poles 10–40 m every 5 m, speed trap at the lip | U12 | — | U12 spec B2 |
| Better Jump snow budget | 18 m² cross-section, 5 m wide | U12 | — | U12 spec B2 |
| Better Jump Design B | 12° kicker, 7.5 m deck, 15° landing dropping 1.5 m (a redesign on paper; Tabletop 3's own numbers don't change) | U12 | — | U12 spec B2 |



Pronouns are they/them unless a spec says otherwise. No real person's name.

| Name | Role | Units |
|---|---|---|
| **Marlo Senn** | Terrain-park crew lead (Soft Landings) | U1, U2, U4, U5, U7 (park half), U12 |
| **Idris Kane** | Speed-track chief of course | U3 |
| **Rhea Halvorsen** | Race-week course setter (first named Lindqvist; renamed at Gate B, 2026-12-17, because two MTB labs use that surname) | U6 |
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
