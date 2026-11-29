I wrote a second brief for Precalc Unit 5 and dropped pedal clearance. The first brief stays as it is, marked `rejected`. The new one is `curriculum/mtb-research/precalculus-u5-trigonometric-functions-v2.md` (`status: proposed`).

**What I recommend: a Riding Season Planner.** The student plans the year for a fictional youth MTB club that rides Minneapolis's real Theodore Wirth trails. They build two sine curves from real data for the same city:
- **Day length:** `D(t) = 12.2 + 3.4 sin(2π(t − 80)/365)` hours, from NOAA's method checked against timeanddate.
- **Monthly mean temperature:** `T(m) = 45 − 29 cos(π(m − 1)/6)` °F, from the 1991–2020 normals published by the Minnesota DNR.

These replace pedal clearance's small millimetre measurements with round numbers, and each one has a plain meaning: average day length, how much summer and winter differ, one year, the equinox. The two decisions are real:
- **When can the club ride after school without lights?** Students solve this with arcsin. Minnesota law requires lights at night.
- **When does the mean temperature cross freezing?** Students solve this with arccos. The Minneapolis Park Board closes these trails for the freeze/thaw "until temps are consistently above freezing and trail tread is dry."

The skill that covers phase shifts gets a real example: temperature peaks about 25 days after daylight does. The cosine also misses the real fall temperatures by up to about 4.5 °F, which gives students something to discuss about how good the model is.

**Runner-up: a fat-bike tide window.** Tides 12 h 25 min apart give excellent period and frequency work. But fat-bike beach riding is a niche, West Coast tides don't follow a single clean sine curve, and I didn't get real tide predictions for a station.

**What I couldn't verify:**
- The U.S. Naval Observatory's daylight tables wouldn't load. Day lengths rely on timeanddate (Tier B) plus NOAA's published equations, which I ran myself and which matched timeanddate to within 14 seconds.
- I couldn't read the Utah trail-counter report.
- The Vermont mud-season guidance showed up only in search results, so I didn't use it.

**Open questions:**
1. **Approve a concept?** The Riding Season Planner is recommended and the fat-bike tide window is the runner-up. Please approve one by name, or pick another.
2. **What did "too fiddly" mean?** I took it to mean too many small hardware measurements. This concept is simpler but less about the bike itself. If you meant something else, tell me.
3. **Tangent and reciprocal graphs:** these are again the weak link. Is a labelled extension about how long a tree's shadow is on the trail (a cotangent graph) OK, or should that skill go in a separate non-MTB mini-activity?
4. **Topic hooks:** three Unit 5 hooks in the course map mention pedals. Should they be updated when the lab ships?
5. **City:** Minneapolis, or another trail town? Another town would need new sources.
6. **Units:** °F and hours only, or °C too?

If you approve one, the next step is `author-mathlete-lesson`.
