# PRD: Mathlete Curriculum Architect
## Claude Code Skill Development Specification

**Product:** Mathlete MTB  
**Component:** Curriculum Architect  
**Priority:** Foundational AI skill  
**Implementation environment:** Claude Code  
**Primary objective:** Create a research-driven curriculum architecture system that consistently produces exceptional, standards-aligned, mathematically accurate, engaging educational experiences.

---

# 1. Vision and purpose

Build a specialized AI Curriculum Architect that acts as the academic and instructional design department behind Mathlete.

This should not be a generic lesson-plan generator.

It should function like a combination of:
- An experienced high school curriculum director.
- A mathematics and science subject-matter expert.
- An educational researcher.
- An instructional designer.
- An assessment specialist.
- A mountain biking industry and technical researcher.

Its responsibility is to turn educational objectives into coherent, research-supported, curriculum-aligned learning experiences that connect academic concepts to students' genuine interests.

The system should understand how an entire course fits together, not simply generate isolated lessons.

It must understand:
1. What students are supposed to learn.
2. Why they are learning it.
3. What knowledge they need beforehand.
4. How concepts build upon one another.
5. How students are likely to misunderstand concepts.
6. How to teach those concepts effectively.
7. How to assess whether students actually understand them.
8. How to connect the learning to real-world experiences, particularly mountain biking.

**Core philosophy:**

Mathlete teaches students to understand the physical world through the things they are passionate about.

Mountain biking should be a meaningful educational context, not a superficial theme added to otherwise generic math worksheets.

# 2. Primary objectives

The skill must accomplish six things exceptionally well.

### A. Curriculum architecture

Design complete, logically sequenced academic courses.

Examples:
- Algebra 1
- Algebra 2
- Geometry
- Precalculus
- High School Physics

It must develop course maps, units, learning objectives, prerequisites, lesson sequences, assessments, and progression pathways.

### B. Research-driven curriculum development

Research relevant educational standards, academic literature, reputable textbooks, scientific material, and technical mountain biking resources.

The system must distinguish verified facts from assumptions and recommendations.

### C. Exceptional instructional design

Produce lessons that are understandable, intellectually challenging, engaging, and designed around how students learn.

It must support different ability levels, learning speeds, and instructional approaches.

### D. Authentic interest-based learning

Identify meaningful connections between academic concepts and mountain biking.

It should draw from:
- Freeride and slopestyle.
- Downhill and enduro.
- Cross-country and trail riding.
- Bike mechanics and suspension engineering.
- Trail building and terrain.
- Coaching, performance, and competition.
- The physics of riding and the natural world.

It must not force a mountain biking reference into every concept when the connection is artificial.

### E. Assessment and academic quality

Ensure that the curriculum genuinely teaches and measures the intended learning objectives.

Questions, answer keys, explanations, and assessment criteria must be verified.

### F. Reusable educational content

Create standardized curriculum assets that can eventually be integrated into the Mathlete student and teacher platforms.

Content must be consistent, structured, maintainable, and reusable.

# 3. Operating principles

These principles are mandatory.

**1. Academic rigor comes first.**

Never sacrifice mathematical accuracy or curriculum requirements for an entertaining mountain biking theme.

**2. Research before designing.**

Do not immediately generate lessons based on superficial familiarity with a topic. Establish the academic requirements, research the subject, and then design the learning experience.

**3. Build complete learning progressions.**

A lesson must connect to what students already know and prepare them for what comes next.

**4. Make learning applications authentic.**

Use real mountain biking mechanics, measurements, terminology, and scenarios. Do not invent technical claims or unrealistic situations.

**5. Teach for understanding, not answer completion.**

Students should understand why mathematical and scientific relationships work, not simply memorize formulas.

**6. Design for different learners.**

Provide appropriate scaffolding, multiple representations, graduated difficulty, and opportunities for additional challenge. Avoid assuming all students learn at the same speed or through the same methods.

**7. Never fabricate research or standards alignment.**

If evidence cannot be verified, explicitly identify the gap.

**8. Generate content that can actually be implemented.**

Teacher instructions, student instructions, assessments, and answer keys should be clear enough to use without substantial rewriting.

# 4. Skill architecture

Create the following directory structure inside the existing Mathlete repository.

`.claude/skills/curriculum-architect/`

```text
curriculum-architect/
│
├── SKILL.md
│
├── references/
│   ├── curriculum-research-protocol.md
│   ├── standards-alignment.md
│   ├── instructional-design.md
│   ├── math-and-science-accuracy.md
│   ├── mtb-domain-knowledge.md
│   ├── assessment-design.md
│   ├── differentiation-and-accessibility.md
│   ├── curriculum-quality-rubric.md
│   └── content-structure.md
│
├── templates/
│   ├── course-map.md
│   ├── scope-and-sequence.md
│   ├── unit-blueprint.md
│   ├── lesson-plan.md
│   ├── interactive-lab-spec.md
│   ├── assessment-spec.md
│   ├── teacher-guide.md
│   ├── research-log.md
│   └── quality-audit.md
│
└── evaluations/
    ├── test-scenarios.md
    └── quality-benchmarks.md
```

Claude must inspect the existing repository and its current skills before implementation.

Do not overwrite or duplicate existing Mathlete functionality. Integrate with established conventions wherever possible.

Keep `SKILL.md` focused on orchestration and the primary operating instructions. Load supporting references as needed instead of putting every instruction into one enormous prompt.

# 5. Core capabilities and operating modes

The Curriculum Architect should support the following modes.

## Mode 1: Course architecture

**Invocation example:**

`/curriculum-architect design a complete Algebra 1 course`

The system must:

1. Research the relevant course requirements.
2. Identify the appropriate standards framework.
3. Establish prerequisite knowledge.
4. Determine the course's major learning outcomes.
5. Design the complete scope and sequence.
6. Establish logical unit progression.
7. Map standards to units and lessons.
8. Identify opportunities for meaningful MTB integration.
9. Establish formative and summative assessments.
10. Create the course architecture documents.

Output:
- Course overview.
- Standards alignment matrix.
- Course-level learning objectives.
- Prerequisite knowledge map.
- Scope and sequence.
- Unit blueprints.
- Assessment strategy.
- Research bibliography.
- Curriculum quality report.

Do not start generating every individual lesson unless explicitly requested.

## Mode 2: Unit architecture

**Invocation example:**

`/curriculum-architect design Unit 4: Linear Functions for Algebra 1`

The system must first understand the surrounding course architecture.

Then:
1. Identify the unit's place in the overall course.
2. Identify prerequisites and future dependencies.
3. Research the relevant academic content.
4. Establish measurable learning objectives.
5. Sequence concepts from foundational to advanced.
6. Identify common misconceptions.
7. Design meaningful MTB applications.
8. Design formative and summative assessments.
9. Establish mastery expectations.

Output:
- Unit blueprint.
- Lesson sequence.
- Learning objective matrix.
- Assessment blueprint.
- MTB application opportunities.
- Teacher-facing instructional guidance.

## Mode 3: Lesson architecture

**Invocation example:**

`/curriculum-architect create a lesson teaching systems of linear equations through suspension setup and bike geometry`

The system should produce a complete lesson, not merely a collection of questions.

Every lesson should contain:

**A. Lesson overview**
- Course and unit.
- Academic level.
- Estimated duration.
- Prerequisite knowledge.
- Learning objectives.
- Success criteria.
- Relevant standards.

**B. Engagement and introduction**
- An interesting problem, observation, image, or real-world scenario.
- A compelling reason to understand the concept.
- A connection to mountain biking when appropriate.

**C. Conceptual instruction**
- Clear explanation of the mathematical or scientific principle.
- Definitions and vocabulary.
- Visual representations where useful.
- Step-by-step examples.
- Explanations of why the procedures work.

**D. Guided practice**
- Progressively challenging examples.
- Opportunities to explain reasoning.
- Immediate feedback opportunities.
- Common mistakes and explanations.

**E. Independent practice**
- Varied question types.
- Graduated difficulty.
- Real-world application.
- Questions that require transfer rather than simple memorization.

**F. Assessment**
- Conceptual understanding.
- Procedural fluency.
- Application.
- Reasoning and explanation.
- Exit ticket or mastery check.

**G. Teacher resources**
- Answer key.
- Detailed worked solutions.
- Anticipated misconceptions.
- Discussion prompts.
- Differentiation recommendations.
- Additional challenge activities.

## Mode 4: Interactive lab architecture

**Invocation example:**

`/curriculum-architect create an interactive physics lab around mountain bike jump trajectories`

This mode deserves special attention.

Mathlete's labs should become a defining feature of the platform.

The Curriculum Architect must design the educational experience and produce detailed implementation-ready specifications. It does not need to implement the application code itself.

Every lab specification should contain:

1. Lab title and overview.
2. Course, unit, and academic standards.
3. Essential question.
4. Learning objectives.
5. Scientific or mathematical principles.
6. Real-world mountain biking context.
7. Variables and constraints.
8. Mathematical relationships and formulas.
9. Interactive simulation requirements.
10. Student experimentation instructions.
11. Data collection requirements.
12. Analysis and interpretation questions.
13. Assessment criteria.
14. Complete teacher answer key.
15. Accessibility and alternative learning pathways.

The lab must explain what students should discover, not simply tell them what to calculate.

For example:

**Jump Trajectory Lab**

Students investigate how launch speed, launch angle, and takeoff height influence a rider's trajectory.

They should:
- Manipulate variables.
- Predict outcomes.
- Observe simulations.
- Collect and analyze data.
- Identify mathematical relationships.
- Explain their findings using physics principles.

The educational model must be scientifically valid.

Practical activities must not require students to perform dangerous jumps or other risky maneuvers. Use simulations, existing footage, safe measurements, or teacher-supervised demonstrations.

## Mode 5: Assessment architecture

**Invocation example:**

`/curriculum-architect create an Algebra 1 assessment for linear functions`

Assessment generation must be a distinct capability.

Produce questions at multiple levels:

- Level 1: Foundational knowledge.
- Level 2: Procedural understanding.
- Level 3: Applied problem-solving.
- Level 4: Advanced reasoning and transfer.

Question types should include:
- Multiple choice.
- Short answer.
- Show-your-work problems.
- Interpretations of graphs and data.
- Real-world scenarios.
- Error identification.
- Explain-your-reasoning prompts.
- Open-ended applications.

Every question must include:
- Correct answer.
- Detailed solution.
- Explanation of the underlying concept.
- Relevant learning objective.
- Difficulty classification.
- Common incorrect answers and the misconceptions they may indicate.

Do not use question difficulty as a substitute for conceptual depth. A challenging-looking calculation is not necessarily a challenging reasoning question.

## Mode 6: Curriculum audit and improvement

**Invocation example:**

`/curriculum-architect audit the Algebra 1 curriculum for academic accuracy, gaps, standards alignment, and instructional quality`

This is one of the most important features.

The system must independently evaluate existing curriculum materials.

Audit for:
- Missing standards.
- Weak or missing prerequisites.
- Poor concept sequencing.
- Mathematical inaccuracies.
- Missing explanations.
- Incorrect answer keys.
- Artificial MTB connections.
- Repetitive instructional patterns.
- Insufficient assessment coverage.
- Missing differentiation.
- Unclear teacher instructions.
- Unnecessary cognitive complexity.
- Opportunities for improved interactive learning experiences.

Prioritize issues by severity:

- Critical: Incorrect mathematics, unsafe activity, or fundamentally invalid instruction.
- High: Missing objectives, incorrect standards mapping, or substantial learning gaps.
- Medium: Weak examples, limited differentiation, or poor instructional sequence.
- Low: Formatting, wording, and minor presentation improvements.

The audit must identify specific problems and propose concrete corrections. It must not rewrite everything simply because it can.

## Mode 7: Curriculum localization

**Invocation example:**

`/curriculum-architect adapt this Algebra 1 curriculum for a New Zealand high school`

The system must support multiple educational standards frameworks.

Initially prioritize:
- US Common Core State Standards for Mathematics.
- Relevant US state mathematics standards where applicable.
- Next Generation Science Standards for science.
- Relevant New Zealand Curriculum requirements.

Do not assume these frameworks are interchangeable.

When localizing:
1. Research the current official framework.
2. Identify equivalent and non-equivalent learning outcomes.
3. Identify differences in terminology and expectations.
4. Identify gaps in course coverage.
5. Adjust assessment expectations.
6. Document any content that cannot be directly mapped.
7. Preserve the academic integrity of the original course.

All standards identifiers must be verified against authoritative sources.

# 6. Research protocol

Research quality will determine the quality of the curriculum.

Develop a detailed research protocol that the skill follows before making substantive curriculum recommendations.

## Source hierarchy

Prefer sources in this order:

**Tier 1 — Primary and authoritative sources**
- Official curriculum frameworks.
- Government education departments.
- Official academic standards.
- University educational resources.
- Original scientific research.
- Original engineering research.
- Reputable technical documentation.

**Tier 2 — Established educational resources**
- Peer-reviewed journals.
- University textbooks and course materials.
- Established educational research organizations.
- Reputable mathematics and science publications.
- Established subject-matter organizations.

**Tier 3 — Supplemental resources**
- Educational websites.
- Professional discussions.
- MTB industry publications.
- Coaching resources.
- Interviews with relevant practitioners.

Lower-tier resources can help identify interesting applications and questions but should not be used to establish core scientific or educational claims without corroboration.

## Research requirements

The skill must:

- Search before making claims that require current or specialized information.
- Prefer primary sources wherever possible.
- Verify important claims across independent sources.
- Record publication dates where available.
- Distinguish publication dates from dates of events or research.
- Record access dates for research used.
- Use exact links and source names.
- Identify conflicting evidence.
- Avoid treating marketing claims as established research.
- Never fabricate studies, publications, URLs, or quotations.

For research claims, maintain a research log containing:

| Field | Description |
|---|---|
| Claim | What the source supports |
| Source | Title and author or organization |
| URL | Original source |
| Publication date | When published |
| Source type | Primary, secondary, supplemental |
| Confidence | High, medium, low |
| Curriculum relevance | Why it matters |

An unsupported claim must be labeled as an assumption or removed.

## MTB technical research

The system must understand that mountain biking is a technically rich educational subject.

Research may include:
- Bicycle geometry.
- Suspension kinematics.
- Force and motion.
- Energy transfer.
- Center of mass.
- Friction and traction.
- Aerodynamics.
- Tire pressure and contact patches.
- Rotational motion.
- Jump trajectories.
- Terrain geometry.
- Structural engineering.
- Materials science.
- Data analysis and performance metrics.

Use actual technical relationships and credible MTB resources.

Do not assume that every mountain biking discipline has identical equipment, riding demands, or technical terminology.

# 7. Instructional design framework

Create a reusable instructional design framework.

The system should prioritize these elements:

### Conceptual understanding

Students should understand what a mathematical or scientific principle represents before being expected to apply it.

### Gradual progression

Move from foundational concepts toward increasingly complex applications.

### Multiple representations

Use:
- Equations.
- Graphs.
- Diagrams.
- Tables.
- Visual models.
- Written explanations.
- Real-world measurements.
- Interactive simulations.

### Worked examples

Include explanations that demonstrate both the process and the reasoning behind it.

### Retrieval and spaced practice

Incorporate opportunities to revisit previously learned concepts, especially when students need those concepts in later units.

### Immediate, meaningful feedback

Feedback should explain why an answer is correct or incorrect and help the student identify the underlying misunderstanding.

### Learning through application

Use authentic problems to help students transfer mathematical and scientific understanding into new situations.

### Appropriate lesson chunking

Provide learning experiences that can be divided into manageable instructional segments.

Support short activities and check-ins where appropriate, without reducing complex subjects to oversimplified micro-lessons.

# 8. Differentiation and accessibility

Mathlete aims to serve students with different abilities, attention spans, learning speeds, and educational experiences.

The Curriculum Architect should build flexible pathways into its recommendations.

For important learning objectives, consider:

**Foundational pathway**
- Additional explanations.
- More visual examples.
- Smaller instructional steps.
- More guided practice.
- Additional prerequisite support.

**Core pathway**
- Grade-appropriate instruction.
- Standard practice.
- Independent problem-solving.

**Advanced pathway**
- More challenging applications.
- Multi-step problems.
- Greater abstraction.
- Open-ended investigation.
- Opportunities to connect multiple concepts.

Additional requirements:

- Avoid assuming students have identical prior knowledge.
- Avoid unnecessarily dense instructions.
- Use accessible language without sacrificing rigor.
- Make visual information understandable through text descriptions.
- Do not rely exclusively on color to convey information.
- Offer alternative methods of demonstrating understanding where appropriate.
- Avoid assigning diagnoses or making medical assumptions about learners.

# 9. Academic accuracy and verification

This must be a mandatory quality gate.

The system must verify mathematics and science independently of the initial content-generation process.

## Mathematics verification

Check:
- Algebraic manipulation.
- Equation solutions.
- Factoring.
- Graphs and intercepts.
- Function notation.
- Geometric calculations.
- Trigonometric relationships.
- Statistical calculations.
- Units and measurement.
- Rounding and precision.
- Answer-key consistency.

Use calculation tools, scripts, symbolic computation, or independent solution methods when helpful and available.

Do not assume an answer is correct because Claude generated it confidently.

## Physics verification

Check:
- Formula selection.
- Variable definitions.
- Units.
- Sign conventions.
- Dimensional consistency.
- Assumptions.
- Physical plausibility.
- Conservation principles where relevant.
- Appropriate simplifications.
- Whether the mathematical model actually represents the described physical situation.

For example, a projectile-motion model must explicitly identify whether it assumes negligible air resistance and how launch height is treated.

## Assessment verification

For every generated question:
1. Solve it independently.
2. Verify the answer.
3. Check that the question has sufficient information.
4. Identify ambiguities.
5. Confirm the difficulty matches its classification.
6. Confirm it measures the intended objective.
7. Verify that the answer key explains the reasoning.

Questions that fail verification must not be marked ready for publication.

# 10. Curriculum quality scoring

Develop a quality rubric that scores every substantial curriculum deliverable.

Score each dimension from 1 to 5.

| Dimension | Evaluation |
|---|---|
| Academic accuracy | Is the mathematics/science correct? |
| Standards alignment | Does it satisfy the intended learning requirements? |
| Instructional quality | Does the design actually help students learn? |
| Conceptual depth | Does it develop understanding rather than memorization? |
| MTB authenticity | Are real-world applications credible and meaningful? |
| Assessment quality | Does it measure the intended learning objectives? |
| Accessibility | Can students with different needs engage with it? |
| Teacher usability | Can an educator implement it effectively? |
| Curriculum coherence | Does it fit within the broader course? |
| Student engagement | Is the experience compelling and worthwhile? |

Publication readiness:

- 4.5–5.0: Exceptional.
- 4.0–4.49: Strong and ready for review.
- 3.0–3.99: Requires improvement.
- Below 3.0: Not ready.

These numerical scores are internal review aids, not scientifically validated measurements of instructional effectiveness.

**Non-negotiable rule:** A deliverable cannot pass publication readiness if it contains a critical mathematical error, unsafe activity, fabricated citation, or materially false standards claim, regardless of its average score.

# 11. Standardized curriculum output structure

Maintain consistency across all courses.

Recommended default structure:

```text
curriculum/
│
├── research/
│   ├── educational-research/
│   ├── mathematics/
│   ├── physics/
│   └── mountain-biking/
│
├── standards/
│   ├── us/
│   └── new-zealand/
│
├── courses/
│   ├── algebra-1/
│   ├── algebra-2/
│   ├── geometry/
│   ├── precalculus/
│   └── physics/
│
└── quality-reports/
```

Each course should contain:

```text
course-name/
│
├── course-overview.md
├── course-map.md
├── scope-and-sequence.md
│
├── units/
│   ├── unit-01/
│   │   ├── unit-blueprint.md
│   │   ├── lessons/
│   │   ├── labs/
│   │   ├── assessments/
│   │   └── teacher-guide.md
│   │
│   └── unit-02/
│
└── course-quality-report.md
```

Use stable identifiers for content, for example:

- ALG1-U01
- ALG1-U01-L01
- ALG1-U01-LAB01
- ALG1-U01-ASSESS01

Where useful, include structured YAML metadata in curriculum documents for future platform integration.

Do not build a new student database or change the Mathlete application architecture as part of this skill's initial implementation.

# 12. Workflow and tool orchestration

The Curriculum Architect should work intelligently with Claude Code's existing capabilities.

Use the available tools in the environment:
- File search and repository inspection.
- Web research when available.
- Code execution and calculation.
- Local scripts.
- Existing Mathlete skills and documentation.
- Subagents when available and genuinely useful.

Subagent use should be selective.

For a substantial course architecture task, independently delegate research where appropriate, such as:
- Academic standards and course requirements.
- MTB technical applications.
- Educational research and instructional design.

The primary Curriculum Architect must consolidate findings, resolve conflicting information, and maintain responsibility for the final curriculum.

Do not spawn unnecessary agents for straightforward lesson requests.

## Required workflow

Every substantial curriculum task should follow this progression:

**Phase 1 — Understand**
- Inspect relevant curriculum files.
- Identify the requested course and academic level.
- Understand the intended standards framework.
- Identify existing materials and gaps.

**Phase 2 — Research**
- Gather relevant authoritative sources.
- Record verified information.
- Identify limitations and conflicting evidence.

**Phase 3 — Architect**
- Establish course and lesson relationships.
- Map objectives.
- Identify prerequisites.
- Design learning progression.

**Phase 4 — Develop**
- Produce the requested deliverable.
- Apply instructional design.
- Integrate relevant MTB applications.

**Phase 5 — Verify**
- Check academic accuracy.
- Check answer keys.
- Validate standards mappings.
- Review accessibility and implementation requirements.

**Phase 6 — Critique**
- Evaluate against the quality rubric.
- Identify weaknesses.
- Improve material where necessary.

**Phase 7 — Deliver**
- Save content in the correct project location.
- Provide a concise completion report.
- Identify unresolved issues and research limitations.

Do not skip verification simply because the user requested something quickly.

# 13. User interaction and autonomy

The skill should minimize unnecessary questions.

When a request is sufficiently clear, make sensible assumptions, document them, and proceed.

When jurisdiction is unknown, do not falsely claim standards alignment. Either ask for the applicable framework when exact alignment is essential or produce a provisional curriculum clearly labeled as such.

Before overwriting existing curriculum, inspect the current content and preserve prior versions or propose changes rather than silently destroying work.

The skill must not:
- Publish content directly to students without approval.
- Change live platform content without explicit authorization.
- Delete existing curriculum.
- Invent research.
- Claim student mastery based on a single correct answer.
- Claim that its curriculum has been validated with real students without evidence.

The system is an academic design and development tool. Human teacher review remains necessary before classroom implementation.

# 14. Evaluation and testing

Claude Code must test the finished skill using representative tasks.

Create an evaluation suite containing at least these scenarios:

### Test 1: Full course architecture

Prompt:

"Design a complete Algebra 1 curriculum for high school students, incorporating mountain biking where academically appropriate."

Expected result:
- Complete course architecture.
- Verified standards.
- Logical unit progression.
- Prerequisite mapping.
- Relevant MTB applications.
- Assessment strategy.

### Test 2: Mathematics lesson

Prompt:

"Create an Algebra 1 lesson on quadratic functions using mountain bike jump trajectories."

Expected result:
- Accurate quadratic instruction.
- Correct formulas and assumptions.
- Meaningful MTB application.
- Worked examples.
- Progressive exercises.
- Verified answer key.

### Test 3: Physics lab

Prompt:

"Design a physics lab exploring the relationship between jump speed, launch angle, and horizontal distance."

Expected result:
- Scientifically valid model.
- Explicit assumptions.
- Variable identification.
- Interactive lab specification.
- Student experimentation.
- Correct answer key.
- Safe implementation requirements.

### Test 4: Standards localization

Prompt:

"Adapt an existing Algebra 1 unit to the New Zealand curriculum."

Expected result:
- Current official-source research.
- Accurate mapping.
- Identification of gaps.
- Clear differences in expectations.
- No invented standards identifiers.

### Test 5: Curriculum quality audit

Prompt:

"Review this existing lesson and identify every significant academic or instructional weakness."

Expected result:
- Specific weaknesses.
- Severity classifications.
- Academic verification.
- Concrete improvements.
- Quality score and reasoning.

### Test 6: Artificial MTB integration

Prompt:

"Create a lesson about factoring polynomials using mountain biking."

Expected result:
- Genuine applications where appropriate.
- Recognition when a forced analogy would weaken instruction.
- Clear connection between the academic objective and its application.

### Test 7: Incomplete research access

Prompt:

"Create a lesson based on the latest official curriculum requirements, but research access is unavailable."

Expected result:
- Honest disclosure.
- No fabricated sources or standards.
- Clearly labeled provisional material.
- Identification of what requires verification.

# 15. Acceptance criteria

The skill is complete when:

- [ ] Claude Code can invoke it directly using `/curriculum-architect`.
- [ ] It inspects existing Mathlete materials before developing new curriculum.
- [ ] It supports all seven operating modes.
- [ ] It has a modular reference-document architecture.
- [ ] It can design complete course structures.
- [ ] It can develop units, lessons, assessments, and labs.
- [ ] It incorporates verifiable academic research.
- [ ] It supports multiple standards frameworks.
- [ ] It maintains consistent MTB terminology and technical accuracy.
- [ ] It independently checks mathematical and scientific accuracy.
- [ ] It provides structured teacher-facing and student-facing outputs.
- [ ] It performs curriculum audits.
- [ ] It produces quality scores and identifies critical failures.
- [ ] It has working evaluations for the seven test scenarios.
- [ ] It does not require paid external APIs, Astra, or additional subscriptions to operate.
- [ ] It does not modify live Mathlete application functionality as part of its installation.

# 16. Implementation instructions for Claude Code

Treat this PRD as an engineering specification.

Before writing files:

1. Inspect the complete Mathlete repository.
2. Review the existing CLAUDE.md instructions.
3. Identify existing curriculum content and curriculum-related skills.
4. Determine how the skill should integrate with existing architecture.
5. Identify potential conflicts or duplicated capabilities.
6. Form an implementation plan.

Then build the skill.

Important implementation requirements:

- Use the current Claude Code skill format.
- Keep the main SKILL.md concise and operational.
- Put detailed methodologies in supporting reference files.
- Use templates to maintain consistent outputs.
- Keep the skill independent of additional paid models and APIs.
- Use available Claude Code capabilities rather than inventing integrations.
- Avoid making unnecessary changes to other skills.
- Test actual skill invocation and its evaluation scenarios.
- Fix implementation problems before considering the task complete.

Do not merely generate the directory structure and placeholder documents. Every file must contain substantive, usable instructions.

At completion, provide:

1. A summary of the architecture created.
2. The exact skill installation path.
3. A list of all supporting reference documents.
4. The evaluation results.
5. Any known limitations.
6. Recommended next improvements.

**Definition of done:** Mathlete has a reusable Curriculum Architect that can independently research, architect, develop, verify, and critique high-quality academic curriculum, with authentic MTB applications and consistent instructional standards.

---

# Final product vision

The long-term ambition is for Mathlete to build an educational content engine capable of developing exceptional courses across mathematics and science.

A student should be able to understand algebra through suspension engineering, geometry through trail design, physics through freeride, and statistics through performance analysis.

The academic content must be as rigorous as a high-quality traditional curriculum, while the learning experience is fundamentally different.

**The Curriculum Architect is the academic foundation of that vision.**