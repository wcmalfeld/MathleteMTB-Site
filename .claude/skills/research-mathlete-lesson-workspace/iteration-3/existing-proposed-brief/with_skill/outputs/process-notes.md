# Process notes

1. Read the skill: `.claude/skills/research-mathlete-lesson/SKILL.md`.
2. Read the input brief from the eval's `files/` folder. For this test it stands in for `curriculum/mtb-research/geometry-u1-foundations-of-geometry.md`. Frontmatter: `status: proposed`, with no `sport:` line.
3. **Resolved the sport.** The request names MTB. In `content/sports.mjs`, `mtb` is `available` and `courses: null`, so it offers every course, Geometry included. The research folder `curriculum/mtb-research/` exists (README.md, used-concepts.md, sources.md).
4. **Resolved the slug** per `curriculum/workflow.md`: `<course>-u<n>-<unit-slug>`. That gives `geometry-u1-foundations-of-geometry`, the same as the existing brief's.
5. **Checked for an existing brief.** It exists and is `proposed`. The skill says: show the owner its recommendation, ask whether to revise, keep or start over, and don't write a second brief. Decision: no new brief, no web research and no edits.
6. **Checked coverage** in `curriculum/course-map/geometry.md`. Unit 1 has no MTB activity, and all four topics say "nothing yet". The only Geometry lab is Map the Line (Unit 9). So there's no "already covered" question to ask.
7. **Checked `used-concepts.md`.** "Bike fit and frame geometry" is on the not-yet-used list (line 30), which matches the brief's claim.
8. **Spotted small issues** to raise with the owner, not fix:
   - no `sport: mtb` in the frontmatter (it defaults to mtb, so it's fine)
   - the rules line uses an old path for source-guidelines (now `curriculum/source-guidelines.md`)
   - §1 calls Unit 9 "Slope Review", but the course map says "Coordinate Geometry"
9. **Wrote `response.md`.** It gives the recommendation, the runner-up, the unverified items, the open questions, and ends by asking whether to revise, keep or start over. No files in the repo were created or changed. The eval's graders were not read.
