# PRD: Mathlete Visual Researcher
## Claude Code Skill — MTB Education Photography Discovery & Curation

**Project:** Mathlete MTB  
**Feature:** Visual Researcher Skill  
**Type:** Claude Code Agent Skill  
**Priority:** High  
**Primary Objective:** Automatically discover, evaluate, curate, and organize the most relevant mountain-bike-related photographs for Mathlete courses, units, and individual learning labs.

---

# 1. Vision

Build a specialized visual research skill that acts as the creative director and photography researcher for the Mathlete MTB platform.

The skill should take any Mathlete course, unit, lesson, or learning lab and identify the best real-world mountain-bike imagery to support its educational objectives.

Every image should serve a purpose.

Rather than searching for generic mountain-bike photography, the skill should understand the underlying educational concept and find photographs that visually communicate the relationship between that concept and mountain biking.

Examples:

- Geometry → trail construction, bridge structures, wheel geometry, angles, alignment, trail mapping.
- Algebra → suspension setup, jump trajectories, gear ratios, speed calculations, bike mechanics.
- Physics → forces, momentum, energy transfer, projectile motion, friction, suspension dynamics.
- Statistics → race data, trail performance, speed distributions, elevation profiles.
- Biology → human biomechanics, muscle systems, cardiovascular performance, ecosystems.
- Environmental science → trail erosion, drainage, soil composition, watershed systems.

The goal is to make Mathlete feel like a premium outdoor education platform, not a traditional educational website with mountain-bike images added afterward.

# 2. Core Requirements

The skill must be capable of:

1. Inspecting a Mathlete course, unit, or learning lab to understand its educational purpose.
2. Translating academic learning objectives into mountain-bike-related visual concepts.
3. Researching and discovering relevant photographs across the internet.
4. Evaluating image quality, educational relevance, composition, and visual variety.
5. Selecting the strongest photographs for a cohesive photo pack.
6. Downloading actual image files when technically and legally permitted.
7. Organizing images into a downloadable folder with descriptive filenames.
8. Producing a source manifest with original URLs, attribution, and licensing information.
9. Recommending a hero/cover image independently from supporting lesson images.
10. Delivering a polished visual research report explaining why each image was selected.

# 3. Skill Architecture

Create a Claude Code skill with the following structure:

```text
.claude/
  skills/
    mathlete-visual-researcher/
      SKILL.md
      references/
        visual-standards.md
        image-evaluation.md
        subject-mapping.md
        licensing-guidelines.md
      scripts/
        search_images.py
        download_images.py
        validate_images.py
        create_photo_pack.py
```

The skill should be callable through natural language.

Example commands:

- "Find the best cover photo for the Geometry Center Line unit."
- "Build a six-photo pack for the Panel Point lab."
- "Research imagery for the entire Algebra 1 course."
- "Find supporting photography for this Physics lesson."
- "Generate a downloadable photo pack for Wayfinder."

The skill should infer the appropriate workflow based on the request.

# 4. Step One: Understand the Educational Context

This is the most important part of the skill.

Before searching for images, the agent must understand what the student is actually learning.

When given a Mathlete URL:

1. Open the URL using the available browser tools.
2. Navigate the actual learning lab or course page.
3. Inspect the title, description, lesson content, learning objectives, activities, and any available instructional material.
4. Identify the academic concepts being taught.
5. Identify the mountain-bike application of those concepts.
6. Generate a list of potential visual subjects before searching.

If the page is inaccessible, use the local Mathlete repository to find the corresponding lesson content, PRD, or course configuration.

Never pretend to have inspected content that was inaccessible.

The agent should distinguish between:

- Academic concepts.
- Practical mountain-bike applications.
- Visual subjects that communicate those applications.

**Example:**

Input:
`https://www.mathletemtb.com/learning-lab/panel-point/`

Possible interpretation:

- Academic concept: geometric points, lines, segments, and spatial relationships.
- MTB application: laying out and constructing a trail bridge.
- Visual subjects: bridge framework, timber connections, bridge deck, structural geometry, construction process, finished bridge.

The agent should use the actual lesson content to verify these interpretations rather than assuming every lab follows its name.

# 5. Step Two: Develop a Visual Research Strategy

Before searching, generate 5–10 possible image concepts.

Evaluate each concept based on:

| Criterion | Importance |
|---|---|
| Connection to learning objective | Critical |
| Mountain-bike relevance | Critical |
| Visual storytelling | High |
| Photographic quality | High |
| Variety compared with other images | High |
| Educational usefulness | High |

The skill should prioritize photographs that show the actual subject being studied.

Examples:

**Geometry — Wayfinder**

- Aerial views of mountain-bike trail networks.
- Trail intersections and directional signs.
- Topographic trail maps.
- Riders navigating trail junctions.
- Trail markers and directional arrows.
- Winding singletrack through mountainous terrain.

**Physics — Jump Lab**

- Side-profile photographs of riders airborne.
- Mountain-bike jump construction.
- Suspension compression and rebound.
- Riders landing jumps.
- Dirt jump takeoff and landing transitions.
- Mountain-bike motion captured from different angles.

**Algebra — Suspension Setup**

- Close-ups of rear suspension linkages.
- Shock adjustment mechanisms.
- Suspension workshop setups.
- Riders navigating technical terrain.
- Suspension compression under load.
- Mountain-bike engineering details.

The agent should avoid repeatedly selecting the same generic image of a rider jumping a bike.

# 6. Step Three: Discover and Research Images

Use available image-search tools and web research capabilities.

Potential sources include:

- Unsplash
- Pexels
- Wikimedia Commons
- Flickr (license-filtered)
- Red Bull content (subject to licensing)
- Pinkbike
- MTB trail associations
- Bike park websites
- Bicycle manufacturer websites
- Professional outdoor photography portfolios
- Relevant educational and engineering photography archives

Search strategy:

1. Search for the specific visual concept.
2. Search for alternative descriptions and photographic angles.
3. Explore multiple image sources.
4. Identify high-resolution candidates.
5. Inspect the actual photographs whenever possible.
6. Record the original image URL and source page.
7. Record licensing information where available.

Use specific searches rather than generic queries.

Bad:
`mountain bike photos`

Good:
`mountain bike timber bridge construction side profile exposed structural beams`

Good:
`topographic mountain bike trail map contour lines directional route markers`

Good:
`mountain bike rear suspension linkage close up engineering photography`

The skill should search broadly enough to find excellent imagery but remain tightly focused on the lesson's educational objectives.

# 7. Step Four: Evaluate and Rank Images

Develop an image evaluation system.

Score each candidate from 1–10 across the following dimensions:

| Dimension | Description |
|---|---|
| Educational relevance | Does the image help communicate the lesson? |
| MTB authenticity | Is the subject genuinely connected to mountain biking? |
| Composition | Is the photograph visually compelling? |
| Image quality | Is it sharp, well-lit, and sufficiently high resolution? |
| Visual distinctiveness | Does it add something different to the photo pack? |
| Platform suitability | Would it look good inside Mathlete? |

Calculate a weighted score:

- Educational relevance: 30%
- MTB authenticity: 20%
- Composition: 15%
- Image quality: 15%
- Visual distinctiveness: 10%
- Platform suitability: 10%

Reject images that:

- Are low resolution.
- Are heavily watermarked.
- Are duplicate or nearly identical photographs.
- Have irrelevant subjects.
- Are illustrations when real photography is requested.
- Contain distracting text or graphics.
- Have unclear source attribution.
- Cannot be accessed or verified.

Do not confuse search-result thumbnails with actual downloadable image files.

# 8. Step Five: Build the Photo Pack

Default photo pack size: 6 images.

Allow the user to request different quantities.

Recommended default composition:

**Image 1 — Context**
A photograph that establishes the real-world environment or problem.

**Image 2 — Technical Detail**
A close-up of the relevant mechanical, geometric, or scientific subject.

**Image 3 — Overhead Perspective**
An aerial or top-down view that provides spatial understanding.

**Image 4 — Construction or Application**
A photograph showing the subject being built, measured, adjusted, or used.

**Image 5 — Human Interaction**
A rider, trail builder, mechanic, or other person interacting with the subject.

**Image 6 — Finished Experience**
An exciting photograph showing the completed feature, successful application, or riding experience.

These are suggested roles, not mandatory categories. The actual lesson should determine the final composition.

Avoid forcing an image into a category if it doesn't contribute educational value.

# 9. Step Six: Hero Image Selection

In addition to supporting images, independently recommend the best cover photograph for the lab or unit.

The hero image should:

- Have a strong visual subject.
- Communicate the topic immediately.
- Work well in a wide 16:9 crop.
- Have sufficient negative space for potential interface overlays.
- Feel premium and authentic.
- Avoid unnecessary visual clutter.

Provide three recommendations when enough good candidates exist.

Explain:

1. Why the image is relevant.
2. What makes its composition effective.
3. How it connects to the learning objectives.
4. Whether it would work better as a hero image or supporting image.

The agent should make a clear first-choice recommendation.

# 10. Step Seven: Download and Organize Images

This is a critical requirement.

The skill must not simply return a list of URLs.

It should attempt to download the actual selected image files into a local folder within the Mathlete project.

Suggested output:

```text
photo-packs/
  geometry/
    wayfinder/
      01-trail-network.jpg
      02-trail-intersection.jpg
      03-topographic-map.jpg
      04-navigation-challenge.jpg
      05-directional-signage.jpg
      06-finished-trail-ride.jpg
      README.md
      sources.csv

    panel-point/
      01-bridge-context.jpg
      02-bridge-framework.jpg
      03-overhead-layout.jpg
      04-structural-connections.jpg
      05-construction-process.jpg
      06-finished-bridge.jpg
      README.md
      sources.csv
```

The skill should:

- Download original or appropriately sized image files.
- Preserve the original aspect ratio.
- Prefer high-resolution images.
- Validate file formats.
- Check that files are not corrupted.
- Remove duplicate files.
- Generate descriptive filenames.
- Create a ZIP archive of the completed pack.

Preferred formats:
- JPG/JPEG for photographs.
- PNG when transparency or image characteristics require it.
- WebP when appropriate for web delivery.

Do not silently substitute a thumbnail when a full-resolution source is unavailable.

If an image cannot be downloaded, include its source URL in the manifest and clearly identify it as a link-only result.

# 11. Step Eight: Licensing and Attribution

This must be taken seriously because Mathlete is a commercial educational platform.

The skill must distinguish between:

1. Public domain.
2. Creative Commons licenses.
3. Royalty-free commercial licenses.
4. Editorial-only images.
5. Copyrighted images with no verified reuse permission.
6. Unknown licensing status.

Important rules:

- Never assume an image is free to use because it appears in Google Images.
- Never assume an image is free to use because it is publicly accessible.
- Never remove watermarks.
- Never bypass paywalls or download restrictions.
- Never represent an unknown license as commercially usable.
- Preserve attribution requirements.
- Record license URLs and relevant usage restrictions.
- Flag images requiring a separate commercial license.

Each image must have an entry in the source manifest:

```text
Filename:
Description:
Original Image URL:
Source Website:
Photographer:
License:
License URL:
Commercial Use Permitted:
Attribution Required:
Download Status:
```

Prioritize commercially usable imagery whenever possible.

If the best visual candidate is copyrighted or editorial-only, the agent can still recommend it as a visual reference but must not include it as an approved production asset.

# 12. Step Nine: Final Deliverable

Every completed request should produce:

**A. Visual Research Summary**

A concise explanation of:
- What the lesson teaches.
- Which MTB concepts connect to it.
- The visual direction selected.
- Why the chosen images work together.

**B. Hero Image Recommendation**

The strongest cover photograph, with a clear explanation.

**C. Photo Pack**

A folder containing the actual downloaded images whenever available.

**D. Source Manifest**

A CSV documenting the image sources, photographers, licensing, and download status.

**E. README**

A short guide describing:
- Each image.
- Its intended educational purpose.
- Suggested placement within the course or lesson.
- Licensing considerations.

**F. ZIP Archive**

A downloadable ZIP containing the entire photo pack.

The agent should provide a clear summary of any images that could not be downloaded or whose commercial usage has not been verified.

# 13. Visual Standards

The visual identity of Mathlete should remain consistent across the platform.

**Photography direction:**

- Authentic mountain-bike culture.
- Premium outdoor editorial photography.
- Real-world trail environments.
- Natural lighting where possible.
- Strong compositions.
- Diverse perspectives.
- Technical detail when educationally relevant.
- Adventurous, exploratory atmosphere.

**Avoid:**

- Generic stock photography.
- Cartoon-style educational graphics.
- Excessive graphic overlays.
- Obvious AI-generated-looking photographs.
- Repetitive rider-jumping imagery.
- Low-quality screenshots.
- Unrelated cycling imagery.

The objective is to make students feel like they are entering a real mountain-bike environment and investigating something meaningful.

# 14. Course-Level Research Mode

The skill should eventually support research across an entire Mathlete course.

For example:

Input:
"Build a visual photography library for the entire Geometry course."

The skill should:

1. Inspect all Geometry units and learning labs.
2. Identify the individual educational themes.
3. Develop unique photography strategies for each.
4. Avoid duplicate imagery across units unless repetition is intentional.
5. Create separate photo packs for each lab.
6. Recommend a hero image for each unit.
7. Organize everything into a course-level photography library.

Example:

```text
photo-packs/
  geometry/
    center-line/
    panel-point/
    wayfinder/
    ...
    course-library.zip
```

The goal is to create a coherent visual experience across an entire course while giving every learning lab its own identity.

# 15. Technical Implementation Requirements

Claude Code should inspect the existing Mathlete repository before implementing this skill.

Determine:

- Existing project structure.
- Available browser automation.
- Existing web-search integrations.
- Available image-search tools.
- Existing image storage conventions.
- Existing asset management workflows.
- Existing Claude Code skills that could be reused.

Reuse existing infrastructure whenever possible.

Do not introduce unnecessary dependencies.

Potential implementation tools:

- Browser automation for inspecting Mathlete pages.
- Search APIs or browser search for discovering photographs.
- Python scripts for downloading and validating image files.
- Pillow for image inspection and dimension validation.
- CSV/Markdown generation for documentation.
- ZIP utilities for packaging photo packs.

Implement graceful fallbacks when search or download providers are unavailable.

Never fabricate search results, image metadata, photographer names, licensing information, or successful downloads.

# 16. Interaction Design

The skill should operate autonomously whenever the request provides enough information.

Examples:

**User:** "Find the best cover photo for Center Line."

Expected behavior:
- Inspect the lesson.
- Research relevant imagery.
- Present the strongest candidates.
- Recommend one.
- Explain the reasoning.

**User:** "Build a photo pack for Wayfinder."

Expected behavior:
- Inspect the lab.
- Generate a visual research strategy.
- Discover and evaluate images.
- Download the best six eligible images.
- Create a ZIP.
- Return the folder and source manifest.

**User:** "Build photography for the Geometry course."

Expected behavior:
- Research all units.
- Create distinct visual identities.
- Build individual photo packs.
- Package the course library.

Do not ask the user to specify every visual detail. Use creative judgment and the established Mathlete visual standards.

Only ask questions when an essential piece of information is missing or when a consequential decision cannot reasonably be inferred.

# 17. Success Criteria

The skill is successful when it can:

- Understand the educational context of a Mathlete learning lab.
- Identify meaningful MTB applications of academic concepts.
- Find highly relevant, visually compelling photographs.
- Produce genuinely diverse image selections.
- Recommend strong cover imagery.
- Download actual usable image files when permitted.
- Verify file integrity and image quality.
- Document original sources and licensing.
- Generate organized downloadable photo packs.
- Scale the process across entire Mathlete courses.

**The ultimate standard:**

A student should be able to look at the photographs in a Mathlete lesson and immediately understand that the academic concepts they are studying have real applications in the mountain-bike world.

The photography should make the learning experience more immersive, more interesting, and more connected to the sport they love.

---

# 18. Implementation Instructions for Claude Code

Before writing code:

1. Inspect the existing repository and Claude Code skill conventions.
2. Identify available image-search and browser capabilities.
3. Determine the most reliable way to retrieve original image files.
4. Identify legal and technical limitations of each image source.
5. Propose the skill architecture and implementation plan.

Then implement the complete skill, including SKILL.md, reference documentation, scripts, and any required configuration.

Test the finished skill against three real Mathlete learning labs:

- Geometry: Center Line
- Geometry: Panel Point
- Geometry: Wayfinder

For each test, verify that the skill can inspect the lesson, identify its actual learning objectives, discover relevant imagery, evaluate candidates, and produce an organized photo pack with source documentation.

Do not mark a test successful merely because image URLs were returned. Verify actual downloads, image integrity, and licensing metadata.

The final implementation should be reusable, reliable, and capable of supporting every future Mathlete course and learning lab.