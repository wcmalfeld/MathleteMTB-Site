# Standards

- **`index.md` (generated):** the standards and open-textbook sections each live lab cites, from the labs' reference lists (`node scripts/build-knowledge-base.mjs`). Change a lab's `REFS` and re-run; don't edit by hand.
- **Mathematics:** aligned to the Common Core State Standards for high-school mathematics (HSN, HSA, HSF, HSG, HSS). The official text is at https://www.thecorestandards.org/Math/. OpenStax books are the free reference texts.
- **Physics:** one full-year course, benchmarked to AP Physics 1 and covering the NGSS high-school physical science performance expectations. The map from standard to unit is in `../../product-specs/physicsCourseBlueprint.md` §2.

**How the skills use standards:** `author-mathlete-lesson` cites a standard code only after confirming it on the official site, with a link. Otherwise it writes "unverified" and never guesses a code.

**Not built yet:** a skill-level standards map (each course-map skill id → its standard code). This needs owner input: which standards set the courses should follow (Common Core or a state's), and confirmation of the mappings. When agreed, add `<course>-standards-map.md` here.
