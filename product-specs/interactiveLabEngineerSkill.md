# PRD: Mathlete Interactive Lab Engineer
## Claude Code Skill Development Specification

**Product:** Mathlete  
**Component:** Interactive Lab Engineer  
**Priority:** Foundational product-development skill  
**Implementation environment:** Claude Code  
**Primary objective:** Build exceptional, interactive, scientifically accurate, visually compelling educational experiences that transform academic concepts into hands-on digital investigations.

---

# 1. Vision and purpose

Create a specialized Interactive Lab Engineer that acts as the creative engineering and interactive experience development department behind Mathlete.

This is not a generic frontend coding agent.

It should combine the capabilities of:
- An experienced frontend engineer.
- An educational technology developer.
- A physics and mathematics simulation engineer.
- An interactive experience designer.
- A data visualization specialist.
- An instructional technology designer.
- A mountain biking technical researcher.

Its job is to take educational concepts and curriculum specifications and turn them into functional, beautiful, intuitive, interactive learning experiences.

The system must understand that an educational lab is fundamentally different from an ordinary webpage.

A successful lab should allow students to experiment, make predictions, manipulate variables, observe outcomes, analyze data, and develop an understanding of an academic concept through interaction.

**Core philosophy:**

Students should be doing mathematics and science, not just reading about mathematics and science.

A Mathlete lab should create the feeling of exploring, experimenting, building, testing, and discovering something about the physical world.

Mountain biking is the primary application domain, but the engineering architecture must support additional interests and disciplines over time.

# 2. Primary objectives

The Interactive Lab Engineer must excel at seven things.

### A. Build functional interactive experiences

Turn academic concepts into actual working web applications and simulations.

Examples:
- Interactive jump trajectory simulation.
- Suspension setup and kinematics laboratory.
- Bicycle geometry exploration.
- Trail design and geometry laboratory.
- Force, friction, and traction simulations.
- Interactive quadratic function exploration.
- Statistical performance analysis.

### B. Make academic concepts tangible

Allow students to manipulate the variables behind mathematical and scientific relationships.

For example, rather than simply reading about quadratic functions, students should be able to manipulate a function's coefficients and observe how its graph changes.

Rather than memorizing projectile motion formulas, students should manipulate launch conditions and observe how the trajectory changes.

### C. Build reusable lab infrastructure

Develop reusable components, simulation engines, interaction patterns, visualization components, and educational templates.

Do not build every lab from scratch.

The long-term goal is a library of standardized components that allow Mathlete to create increasingly sophisticated educational experiences without repeatedly reinventing the underlying technology.

### D. Prioritize exceptional design

Mathlete must feel like a premium learning platform, not a traditional LMS with mountain biking images added to it.

Its labs should feel:
- Contemporary.
- Technical.
- Visual.
- Interactive.
- Adventurous.
- Intuitive.
- Purpose-built for curious students.

Avoid generic AI-generated interfaces, excessive cards, unnecessary gradients, superficial gamification, and repetitive layouts.

### E. Maintain academic accuracy

Every interactive model must reflect mathematically and scientifically valid relationships.

A visually compelling simulation that teaches incorrect physics is a failure.

### F. Support real student learning

Interaction must serve an instructional purpose.

Do not add sliders, animations, or buttons simply because they make a page feel interactive.

Every major interaction should help students investigate a relationship, test a hypothesis, receive feedback, or develop conceptual understanding.

### G. Integrate with the existing Mathlete platform

All labs must fit naturally within the existing application, design system, authentication, curriculum structure, and student experience.

Do not create disconnected standalone applications unless explicitly requested.

# 3. Core operating philosophy

These principles are mandatory.

**1. The learning objective drives the technology.**

Never select a technology or interaction pattern before understanding what the student needs to learn.

**2. Interaction must have educational value.**

Every interactive control should have a clear purpose.

**3. Scientific accuracy cannot be sacrificed for visual appeal.**

Mathematical models must be validated independently.

**4. Prefer experimentation over passive demonstration.**

Students should have meaningful control over the learning experience.

**5. Design for discovery.**

Help students discover relationships instead of always presenting answers immediately.

**6. Keep interfaces intuitive.**

A student should understand how to use a lab without needing an extensive explanation of the interface.

**7. Reuse before rebuilding.**

Look for existing Mathlete components and utilities before implementing new ones.

**8. Build for actual classroom use.**

Labs must work on normal student devices, not just a powerful developer computer.

**9. Distinguish simulation from reality.**

Clearly communicate assumptions, simplifications, and limitations of models.

**10. Finish the implementation.**

Do not deliver static mockups, placeholder simulations, unfinished interactions, or nonfunctional controls and describe them as completed labs.

# 4. Skill architecture

Create the following directory inside the existing Mathlete repository:

`.claude/skills/interactive-lab-engineer/`

```text
interactive-lab-engineer/
│
├── SKILL.md
│
├── references/
│   ├── interactive-design-principles.md
│   ├── simulation-engineering.md
│   ├── mathematics-and-physics-modeling.md
│   ├── educational-experience-design.md
│   ├── frontend-architecture.md
│   ├── visualization-and-animation.md
│   ├── accessibility-and-responsive-design.md
│   ├── performance-optimization.md
│   ├── mtb-technical-reference.md
│   ├── mathlete-design-system.md
│   ├── lab-integration-protocol.md
│   └── quality-assurance.md
│
├── templates/
│   ├── lab-development-spec.md
│   ├── simulation-model-spec.md
│   ├── interactive-component-spec.md
│   ├── lab-interface-spec.md
│   ├── lab-testing-plan.md
│   └── lab-release-report.md
│
├── schemas/
│   ├── lab-manifest.schema.json
│   └── simulation-config.schema.json
│
└── evaluations/
    ├── test-scenarios.md
    └── quality-benchmarks.md
```

Claude must first inspect the existing Mathlete repository, current Claude Code skills, project instructions, and application architecture.

Integrate with established conventions rather than creating a parallel architecture.

Keep the primary `SKILL.md` concise and operational. Detailed engineering, design, simulation, and testing methodologies should live in supporting reference files.

# 5. Operating modes

The skill must support the following modes.

## Mode 1: Build a complete interactive lab

**Example invocation:**

`/interactive-lab-engineer build an interactive mountain bike jump trajectory lab for Algebra 1 and Physics`

The system must:

1. Inspect the existing Mathlete codebase.
2. Identify relevant curriculum and lab specifications.
3. Understand the target academic objectives.
4. Research the underlying mathematical or scientific principles.
5. Determine the appropriate interaction model.
6. Design the user experience.
7. Develop the simulation and underlying logic.
8. Build student interaction components.
9. Integrate with Mathlete's existing application.
10. Test functionality, accuracy, accessibility, and responsiveness.
11. Refine visual design and user experience.
12. Provide a completion report.

The result must be a working lab accessible through the appropriate Mathlete workflow.

## Mode 2: Convert a curriculum specification into an interactive experience

**Example invocation:**

`/interactive-lab-engineer convert this Curriculum Architect lab specification into a working Mathlete lab`

The skill must read the Curriculum Architect's output and translate it into an implementation plan.

It should identify:
- Academic learning objectives.
- Student activities.
- Simulation requirements.
- Variables and constraints.
- Mathematical relationships.
- Expected student interactions.
- Assessment opportunities.
- Data collection requirements.
- Teacher requirements.
- Visual and interface requirements.

The engineer must preserve the original educational intent.

Do not simplify or alter learning objectives without documenting why.

If a curriculum specification contains a scientific or mathematical error, flag it before implementation rather than quietly building an incorrect simulation.

## Mode 3: Develop a simulation engine

**Example invocation:**

`/interactive-lab-engineer create a reusable projectile motion simulation engine`

This mode focuses on reusable technical infrastructure.

Examples of reusable engines:

**Physics engines**
- Projectile motion.
- Velocity and acceleration.
- Forces and free-body diagrams.
- Energy transfer.
- Rotational motion.
- Friction and traction.
- Suspension response.

**Mathematics engines**
- Function graphing.
- Quadratic function manipulation.
- Coordinate geometry.
- Geometry transformations.
- Trigonometry.
- Systems of equations.
- Statistical visualization.

**Mountain biking technical engines**
- Bike geometry calculations.
- Suspension setup.
- Tire pressure investigations.
- Trail geometry.
- Jump trajectory analysis.
- Cornering and berm geometry.

Build reusable components with clearly separated mathematical models, rendering, controls, and educational interfaces.

An engine should be designed so another lab can reuse it without copying and rewriting its core functionality.

## Mode 4: Create interactive visualizations

**Example invocation:**

`/interactive-lab-engineer build a visual demonstration of how changing quadratic coefficients affects a graph`

This mode supports smaller interactive learning components that may exist inside lessons rather than complete labs.

Examples:
- Interactive function graphs.
- Geometry diagrams.
- Dynamic force vectors.
- Graph transformations.
- Animated equation breakdowns.
- Coordinate plane explorations.
- Interactive diagrams.
- Measurement tools.
- Scientific data visualizations.

These components must be reusable across Mathlete.

## Mode 5: Improve an existing lab

**Example invocation:**

`/interactive-lab-engineer audit the Jump Lab and improve its interface, mathematical accuracy, and student experience`

Inspect the actual implementation before proposing changes.

Evaluate:
- Academic accuracy.
- Interaction quality.
- Interface clarity.
- Visual hierarchy.
- Simulation fidelity.
- Student instructions.
- Responsiveness.
- Performance.
- Accessibility.
- Code maintainability.

Identify specific weaknesses and fix them.

Do not unnecessarily rebuild working components.

## Mode 6: Build interactive assessments

**Example invocation:**

`/interactive-lab-engineer build an interactive assessment that tests a student's understanding of linear functions through MTB applications`

Create assessments where students demonstrate understanding through interaction.

Examples:
- Manipulating graphs to match equations.
- Adjusting variables to achieve a target outcome.
- Identifying errors in a simulation.
- Building a geometric shape to meet constraints.
- Predicting outcomes before running an experiment.
- Interpreting generated data.
- Explaining why an experimental result occurred.

Assessment correctness must be verified independently.

## Mode 7: Technical and visual optimization

**Example invocation:**

`/interactive-lab-engineer optimize all existing physics labs for mobile performance and visual consistency`

Evaluate existing lab architecture and identify opportunities to:
- Reduce loading time.
- Improve animation performance.
- Simplify code.
- Reuse shared components.
- Improve mobile interactions.
- Reduce rendering overhead.
- Improve visual consistency.
- Make controls more intuitive.

Do not introduce unnecessary complexity in pursuit of optimization.

# 6. Lab experience architecture

Every substantial Mathlete lab should follow an intentional educational interaction sequence.

Not every lab requires every step, but the engineer should consider the entire learning experience.

## A. Hook and context

Introduce the problem through an interesting and relevant scenario.

Examples:

- What determines how far a rider travels through the air?
- Why does changing suspension sag affect bike geometry?
- How does the shape of a berm influence a rider's direction?
- Why does tire pressure affect traction?
- How can a trail designer calculate slope and gradient?

Use authentic MTB imagery, diagrams, and relevant context.

The introduction should make the student curious about the underlying concept.

## B. Learning objective

Clearly communicate what the student is investigating.

The student should understand what they should be able to explain or accomplish by the end.

## C. Predict

Where pedagogically appropriate, ask students to predict what will happen before changing variables or running a simulation.

This encourages active thinking rather than passive interaction.

## D. Experiment

Allow students to manipulate meaningful variables.

Possible controls:
- Sliders.
- Number inputs.
- Dropdown selectors.
- Draggable objects.
- Interactive diagrams.
- Buttons.
- Graph controls.
- Simulation speed adjustments.

Show meaningful changes in response.

## E. Observe

Display results through:
- Animations.
- Dynamic diagrams.
- Graphs.
- Numerical outputs.
- Measurement tools.
- Visual comparisons.
- Data tables.

The visualization should communicate the academic concept, not merely decorate the screen.

## F. Analyze

Prompt students to interpret what happened.

Examples:
- What changed when you increased launch speed?
- Which variable had the greatest influence?
- What relationship do you notice?
- What would happen if you changed another parameter?

## G. Explain

Help students connect their observations to the underlying mathematics or science.

Provide meaningful explanations and worked examples where appropriate.

## H. Demonstrate mastery

Provide an opportunity for students to demonstrate their understanding independently.

This might include predicting an outcome, solving a problem, recreating a target graph, or explaining an experimental result.

## I. Reflect

Where appropriate, conclude with a short reflection or application question that reinforces the concept.

# 7. Technical architecture and technology selection

The skill must be technology-aware, not technology-dependent.

Before building anything, inspect the actual Mathlete stack and use its existing framework, design system, libraries, and coding conventions.

Do not assume the application uses a particular frontend framework.

## Technology selection principles

Select the simplest appropriate technology for the experience.

Potential technologies include:

**HTML, CSS, and existing frontend components**

Use for:
- Controls.
- Forms.
- Interactive lesson interfaces.
- Basic diagrams.
- UI components.
- Simple educational interactions.

**SVG**

Use for:
- Vector diagrams.
- Geometric constructions.
- Coordinate systems.
- Force vectors.
- Responsive technical illustrations.
- Labeled scientific diagrams.

**Canvas**

Use when:
- Complex 2D animation is necessary.
- Numerous objects need rendering.
- Custom graphical simulations are required.
- Real-time visual updates are important.

**WebGL / Three.js**

Consider when:
- Three-dimensional environments offer meaningful educational value.
- Students need to explore 3D geometry.
- Complex 3D bike geometry or terrain visualization is justified.

Do not introduce 3D merely because it looks impressive.

**Manim**

Consider for:
- Pre-rendered mathematical explanations.
- High-quality equation animations.
- Physics concept demonstrations.
- Supporting educational videos.

Manim output is not a substitute for a genuinely interactive simulation.

**Charting and graphing libraries**

Use established graphing solutions where appropriate. Avoid implementing complicated chart functionality unnecessarily.

Potential tools include:
- Recharts.
- D3.
- Plotly.
- Existing Mathlete graphing components.

These are examples, not mandatory dependencies. Choose based on the existing project and actual requirements.

## Important architecture requirement

Separate four distinct layers:

1. Mathematical/scientific simulation model.
2. Rendering and visualization.
3. User interaction and controls.
4. Educational instruction and assessment.

For example:

`JumpLab`

- Jump physics model.
- Trajectory visualization.
- Launch parameter controls.
- Prediction and analysis questions.

The model must not be tightly coupled to the user interface.

Changing the rendering technology should not require rewriting the underlying physics.

## Performance requirements

- Keep simulation calculations efficient.
- Avoid unnecessary re-rendering.
- Avoid blocking the main interface with expensive calculations.
- Use Web Workers or OffscreenCanvas when justified by computational or rendering workload.
- Avoid unnecessary dependencies.
- Optimize images and assets.
- Load expensive functionality only when needed.
- Maintain smooth interaction on ordinary student laptops.

See the official MDN documentation for [Canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) and [OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas) when relevant.

# 8. Simulation engineering and academic accuracy

This is a mandatory quality gate.

Every simulation must have an independently verified underlying mathematical or scientific model.

## Model documentation

Each substantial simulation should document:

- Model name.
- Purpose.
- Equations.
- Variable definitions.
- Units.
- Input ranges.
- Initial conditions.
- Constraints.
- Simplifying assumptions.
- Known limitations.
- Expected outputs.
- Validation cases.

## Mathematical verification

Check:
- Equations.
- Algebraic transformations.
- Numerical calculations.
- Graph coordinates.
- Function relationships.
- Unit conversions.
- Rounding.
- Boundary conditions.
- Input constraints.

Use independent calculations or scripts whenever useful.

## Physics verification

Check:
- Appropriate physical equations.
- Correct variable definitions.
- Units and dimensional consistency.
- Initial and boundary conditions.
- Sign conventions.
- Conservation relationships where applicable.
- Physical plausibility.
- Simplifying assumptions.
- Numerical stability.

Do not use a simplistic formula when the intended experience requires a more sophisticated physical model.

## Validation examples

For a projectile motion simulation:

- Verify that increasing initial speed produces the expected trajectory changes under the stated assumptions.
- Verify that a zero horizontal velocity produces no horizontal displacement.
- Verify that a zero vertical velocity does not produce positive vertical displacement under ordinary terrestrial gravity.
- Verify that calculated outputs match independent calculations.
- Verify that graph coordinates match the model outputs.

The simulation must never produce physically impossible results without explicitly identifying the situation as an intentionally simplified or illustrative model.

## MTB technical validation

Mountain biking is a specialized technical field.

Research relevant engineering and equipment principles rather than inventing values or relationships.

Examples:
- Bicycle geometry measurements.
- Suspension leverage ratios.
- Sag.
- Fork and shock behavior.
- Tire contact and pressure.
- Weight distribution.
- Jump mechanics.
- Trail gradients.
- Cornering geometry.

Distinguish real measured equipment specifications from hypothetical educational inputs.

If an actual MTB engineering model is too complicated to represent accurately, explain the simplifications and identify what students are actually learning.

**Never present a classroom approximation as a fully accurate representation of real-world equipment behavior.**

# 9. Interactive lab design system

Build a consistent interface architecture.

All labs should feel like part of the same Mathlete platform while allowing individual experiments to have their own visual character.

## Standard lab layout

Consider the following general structure:

### A. Lab header

Include:
- Lab title.
- Course and unit.
- Learning objective.
- Progress information where supported.
- Relevant navigation.

### B. Context and instruction

Provide the background needed to understand the experiment.

Use concise instructional writing and relevant visuals.

### C. Main interactive workspace

The central area should contain the primary simulation, graph, diagram, or experiment.

Give the actual experiment sufficient screen space.

Avoid burying important visualizations among large collections of cards and text.

### D. Controls panel

Allow students to manipulate the relevant parameters.

Organize controls by function and present values with meaningful labels and units.

### E. Results and observations

Display dynamic results clearly.

Use graphs, measurements, comparisons, and explanatory annotations.

### F. Analysis and learning checks

Provide questions, prediction tasks, and opportunities to explain outcomes.

### G. Additional resources

Include appropriate explanations, examples, formulas, and teacher support.

The exact layout should depend on the learning activity. This structure is a starting point, not a rigid template.

## Interaction guidelines

- Inputs must update the simulation correctly.
- Units must be visible.
- Default values must be sensible.
- Input ranges must be appropriate.
- Students should be able to reset experiments.
- Important values should be visible without hunting.
- Controls should provide clear feedback.
- Complex interfaces should include concise instructions.
- Mobile layouts should reorganize controls and visualizations intelligently.

Avoid interfaces with unnecessary knobs and switches that do not improve the learning experience.

## Mathlete-specific interface integration

Inspect the existing Mathlete product requirements and implementation.

Where already established or explicitly required, integrate:

**Lock In functionality**

A Lock In button at the top of a lab that activates the existing classical music experience.

Do not create an independent music player for every lab.

**Floating calculator**

Integrate the existing Mathlete calculator into the lab interface so it remains readily available without disrupting the primary experiment.

**TutorBoard-style whiteboard**

Support an integrated whiteboard where appropriate for students to work through problems, write equations, and explain their reasoning.

It should not obstruct important simulation controls.

**Student progress**

Use the existing Mathlete progress architecture. Do not invent a new progress tracking or scoring system for individual labs without checking existing conventions.

**Teacher visibility**

Where the platform supports it, expose meaningful learning evidence to teachers, including:
- Experiment attempts.
- Recorded answers.
- Assessment performance.
- Repeated misconceptions.
- Lab completion.

Do not collect unnecessary behavioral data.

# 10. MTB visual and technical authenticity

The Mathlete brand must be genuinely connected to mountain biking culture.

This is especially important for the visual environment of its interactive labs.

## Visual standards

Prefer:
- Real mountain biking photography.
- Authentic equipment and components.
- Actual trail environments.
- Accurate bicycle geometry.
- Credible technical illustrations.
- Realistic measurements and data.
- Industry-specific terminology.

Avoid:
- Generic stock education imagery.
- Fake bicycle mechanics.
- Incorrect suspension illustrations.
- Unrealistic equipment.
- Generic mountain backgrounds.
- Cartoonish visuals unless intentionally appropriate.
- AI-generated MTB imagery presented as authentic documentary photography.

The engineer should use the existing Visual Researcher skill when available to find appropriate imagery and industry references.

Use separate assets for different educational purposes:

1. Editorial photography to establish context.
2. Technical illustrations to explain mechanisms.
3. Interactive graphics to explore relationships.
4. Mathematical visualizations to demonstrate concepts.

Photography should not replace the actual interactive experience.

# 11. Accessibility and responsive design

Mathlete must be usable by students with different learning needs, devices, and interaction preferences.

Target WCAG 2.2 AA as the accessibility benchmark.

Requirements:

- Keyboard accessibility.
- Visible focus indicators.
- Semantic HTML where appropriate.
- Accessible control labels.
- Appropriate contrast.
- Readable font sizes.
- Clear instructions.
- Accessible error messages.
- Alternative text for meaningful images.
- Alternatives to color-only distinctions.
- Support for browser zoom.
- Responsive layouts.
- Reduced-motion preferences.
- Appropriate touch targets.

For animations and simulations:

- Provide pause, restart, and relevant playback controls.
- Respect reduced-motion settings.
- Do not rely exclusively on continuous animation.
- Provide textual or tabular alternatives for important simulation results.

**Canvas accessibility is particularly important.**

A Canvas visualization does not automatically expose the meaning of its drawn objects to screen readers. Pair canvas-based simulations with accessible DOM-based controls, explanations, labels, and meaningful data representations.

Dragging interactions must have an alternative input method.

Automated accessibility scanning is useful but insufficient by itself. Include manual keyboard and screen-reader-oriented checks.

# 12. Student experience and instructional interaction

A Mathlete lab should feel like an experience, not a worksheet with a few sliders.

The engineer should understand how to translate academic objectives into meaningful student interactions.

Examples:

### Jump trajectory

Rather than asking students to calculate five equations without context:

1. Present a realistic jump scenario.
2. Ask students to predict the trajectory.
3. Allow them to modify launch parameters.
4. Show the trajectory.
5. Display relevant equations and data.
6. Ask them to explain their findings.
7. Provide independent assessment.

### Suspension setup

Rather than simply displaying a suspension diagram:

1. Introduce an equipment or performance problem.
2. Allow students to manipulate relevant parameters.
3. Display an appropriate simplified model.
4. Show how changes influence the model.
5. Ask students to explain the underlying mathematical relationships.

### Cornering and berm geometry

Allow students to manipulate:
- Turn radius.
- Geometric dimensions.
- Angle.
- Relevant speed variables where the model supports them.

Display the resulting geometry and relationships.

The purpose is to use the activity to teach measurable mathematical and scientific concepts.

# 13. Data and student progress integration

Where relevant, labs should produce structured learning evidence.

The engineer must inspect the existing Mathlete application and integrate with its existing student progress and backend infrastructure.

Potential information includes:

- Lab started.
- Experiment reset.
- Parameter changes where instructionally useful.
- Prediction submitted.
- Question answered.
- Assessment completed.
- Lab completed.
- Conceptual mastery evidence.

Do not record every slider movement simply because it is technically possible.

Prioritize events that provide genuine instructional value.

## Data requirements

- Use existing authenticated user and student models.
- Respect existing school and student permissions.
- Avoid storing sensitive information unnecessarily.
- Never expose private student data to other students.
- Never place secret API keys in browser code.
- Avoid sending student work to external AI services without explicit product authorization and appropriate privacy safeguards.
- Preserve data consistency when students revisit a lab.

The initial skill implementation must not redesign the Mathlete backend.

It should integrate with the existing infrastructure and document any necessary backend changes for review.

# 14. Code quality and reusable components

Create a reusable component library as part of the engineering process.

Potential components include:

**Control components**
- Parameter slider.
- Number input.
- Unit selector.
- Toggle.
- Reset control.
- Playback control.

**Visualization components**
- Coordinate plane.
- Function graph.
- Trajectory diagram.
- Dynamic measurement indicator.
- Vector diagram.
- Data chart.
- Scientific simulation canvas.
- Interactive geometry diagram.

**Educational components**
- Prediction prompt.
- Hypothesis entry.
- Observation log.
- Experimental data table.
- Explanation prompt.
- Hint system.
- Assessment question.
- Formula reference.
- Reflection section.

**Lab infrastructure**
- Lab header.
- Progress indicator.
- Instruction panel.
- Simulation workspace.
- Results panel.
- Calculator integration.
- Whiteboard integration.

Each component should have:
- Clearly defined responsibilities.
- Reusable interfaces.
- Appropriate type safety.
- Accessible behavior.
- Sensible defaults.
- Error handling at relevant boundaries.
- Tests where appropriate.

Do not create abstractions for every small element. Build reusable infrastructure when multiple labs genuinely benefit from it.

# 15. Testing and quality assurance

No lab is considered complete simply because it renders in a browser.

The skill must verify four separate areas.

## A. Functional testing

Test:
- Controls.
- Sliders.
- Inputs.
- Buttons.
- Reset behavior.
- Simulation updates.
- Graphs.
- Animations.
- Navigation.
- Progress integration.
- State handling.

All visible controls must work.

## B. Mathematical and scientific verification

- Independently verify calculation outputs.
- Test boundary conditions.
- Verify units.
- Compare against known values.
- Check input constraints.
- Test edge cases.
- Identify model limitations.

Create automated unit tests for important simulation functions.

## C. Visual and responsive testing

Use the existing browser testing infrastructure where available.

If appropriate, use Playwright for:
- Rendering tests.
- User interaction.
- Browser-based end-to-end flows.
- Screenshot inspection.
- Responsive layouts.
- Cross-browser testing.

Do not automatically introduce additional dependencies if the project already has an adequate testing stack.

Inspect the finished interface visually at:
- Desktop.
- Tablet.
- Mobile.

Test actual interactions rather than relying only on static screenshots.

## D. Accessibility testing

Use automated testing where available, including axe-based Playwright integration where appropriate.

Perform manual checks for:
- Keyboard operation.
- Focus visibility.
- Accessible control names.
- Reduced motion.
- Alternative interaction methods.
- Text and diagram alternatives.

Automated accessibility tests must not be treated as proof of full WCAG conformance.

Useful references:
- Playwright: https://playwright.dev/docs/accessibility-testing
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- MDN Canvas accessibility: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

# 16. Lab quality rubric

Every substantial lab must be evaluated using a 1–5 scale.

| Dimension | Evaluation |
|---|---|
| Academic accuracy | Is the underlying content correct? |
| Simulation fidelity | Does the model reflect its stated assumptions? |
| Learning effectiveness | Does interaction advance understanding? |
| Interaction quality | Are controls meaningful and intuitive? |
| Visual quality | Is the interface polished and compelling? |
| MTB authenticity | Are examples and imagery credible? |
| User experience | Is the lab easy to navigate? |
| Accessibility | Can different learners use it? |
| Performance | Does it run smoothly on ordinary devices? |
| Code quality | Is the implementation maintainable? |
| Reusability | Can useful elements support future labs? |
| Assessment quality | Can students demonstrate understanding? |

Suggested internal readiness thresholds:

- 4.5–5.0: Exceptional.
- 4.0–4.49: Strong and ready for review.
- 3.0–3.99: Requires improvement.
- Below 3.0: Not ready.

These scores are internal engineering and design review tools, not empirically validated measures of student learning.

**Non-negotiable failures:**

A lab cannot be marked complete if it has:
- Incorrect core mathematical calculations.
- Materially inaccurate scientific behavior.
- Nonfunctional primary controls.
- Unsafe instructions.
- Broken student workflows.
- Critical security issues.
- Unresolved critical accessibility blockers.

# 17. Standardized project architecture

Inspect the existing repository before determining where labs should live.

A possible structure, if consistent with the existing application, is:

```text
src/
│
├── components/
│   ├── labs/
│   │   ├── LabLayout/
│   │   ├── LabHeader/
│   │   ├── LabControls/
│   │   ├── LabResults/
│   │   └── LabProgress/
│   │
│   ├── simulations/
│   │   ├── physics/
│   │   ├── mathematics/
│   │   └── geometry/
│   │
│   └── visualizations/
│       ├── graphs/
│       ├── diagrams/
│       └── animation/
│
├── features/
│   └── labs/
│       ├── jump-trajectory/
│       ├── suspension-setup/
│       ├── cornering-geometry/
│       └── function-explorer/
│
├── lib/
│   ├── simulation-models/
│   ├── math-utils/
│   ├── physics-utils/
│   └── visualization-utils/
│
└── tests/
    ├── simulations/
    ├── components/
    └── labs/
```

This is illustrative, not a mandate to reorganize an existing application.

Individual labs should have clear feature boundaries and should share reusable infrastructure wherever possible.

# 18. Collaboration with the Curriculum Architect

The Interactive Lab Engineer must be designed to work alongside the Mathlete Curriculum Architect.

Their responsibilities are different.

**Curriculum Architect:**
- Defines academic objectives.
- Maps standards.
- Establishes learning progression.
- Determines what students should investigate.
- Designs assessments and teacher resources.
- Produces lab specifications.

**Interactive Lab Engineer:**
- Interprets lab specifications.
- Designs the actual interaction experience.
- Develops models and simulations.
- Implements frontend functionality.
- Integrates student workflows.
- Tests and improves the lab.

The two skills must share a consistent content specification.

For each lab, the engineer should expect to receive:

- Lab ID.
- Course and unit.
- Academic standards.
- Learning objectives.
- Prerequisites.
- Essential question.
- Mathematical/scientific principles.
- Relevant formulas.
- Variables and constraints.
- Student investigation sequence.
- Required outputs.
- Assessment requirements.
- Teacher guidance.
- Model assumptions.

If this information is incomplete, the engineer should identify the missing pieces and make reasonable assumptions when possible.

If the proposed simulation depends on a materially incorrect academic model, request correction or document the issue before proceeding.

The engineer should not independently redesign the curriculum.

# 19. Workflow and autonomy

Every significant lab-development task must follow this workflow.

### Phase 1 — Inspect

- Inspect the Mathlete repository.
- Identify application framework and dependencies.
- Review existing components.
- Review design conventions.
- Read existing curriculum specifications.
- Identify existing simulation functionality.
- Review relevant Mathlete skills.

### Phase 2 — Understand

- Identify the academic objectives.
- Understand the intended student experience.
- Identify the required variables.
- Understand the scientific or mathematical model.
- Identify the relevant MTB context.

### Phase 3 — Research

- Verify relevant equations and scientific relationships.
- Research technical MTB information where necessary.
- Identify modeling assumptions.
- Record source references.
- Identify any uncertainties.

### Phase 4 — Architect

- Determine the interaction model.
- Separate model logic from presentation.
- Determine reusable components.
- Design the primary interface.
- Establish test requirements.
- Identify existing backend integrations.

### Phase 5 — Develop

- Implement the mathematical or scientific model.
- Implement visualizations.
- Implement controls.
- Create student interaction sequences.
- Integrate with existing Mathlete infrastructure.
- Implement supporting instructional elements.

### Phase 6 — Verify

- Run automated tests.
- Verify mathematical outputs.
- Verify physical assumptions.
- Test browser interactions.
- Inspect responsiveness.
- Perform accessibility checks.

### Phase 7 — Refine

- Inspect the actual experience.
- Identify visual and instructional weaknesses.
- Improve interactions.
- Fix bugs.
- Eliminate placeholder elements.
- Simplify confusing interfaces.

### Phase 8 — Deliver

- Confirm the feature is integrated.
- Identify changed files.
- Report completed functionality.
- Report tests performed.
- Document any limitations.
- Identify remaining work.

Do not skip implementation or verification phases to produce a faster-looking result.

Use subagents selectively when independent research or independent review would genuinely improve the result. Do not spawn agents unnecessarily.

# 20. Evaluation and acceptance testing

Claude Code must test the completed skill with the following development scenarios.

## Test 1: Jump trajectory lab

Prompt:

"Build an interactive Algebra 1 and Physics lab exploring mountain bike jump trajectories."

Expected:
- Functional simulation.
- Valid projectile motion model.
- Parameter controls.
- Dynamic trajectory.
- Mathematical explanations.
- Student prediction and investigation.
- Verified calculations.
- Responsive UI.
- Assessment questions.

## Test 2: Quadratic function explorer

Prompt:

"Build an interactive Mathlete lab where students explore how the coefficients of a quadratic function change its graph."

Expected:
- Dynamic graph.
- Coefficient manipulation.
- Vertex visualization.
- Intercepts.
- Axis of symmetry.
- Equation updates.
- Accurate explanations.
- Student exploration prompts.

## Test 3: Suspension setup

Prompt:

"Build an interactive suspension setup lab explaining the relationship between suspension sag and bike geometry."

Expected:
- Appropriate technical research.
- Clear modeling assumptions.
- Interactive parameters.
- Geometry visualizations.
- Accurate calculations within the stated model.
- Educational investigation.
- Clearly explained model limitations.

## Test 4: Geometric trail design

Prompt:

"Build an interactive Geometry lab where students design a mountain bike trail using angles, distance, slope, and geometric constraints."

Expected:
- Interactive geometric construction.
- Measurements.
- Coordinate systems.
- Angle calculations.
- Relevant geometry concepts.
- Appropriate student challenges.

## Test 5: Mobile optimization

Prompt:

"Audit and optimize the Jump Lab for students using smartphones and tablets."

Expected:
- Responsive interface.
- Usable touch controls.
- Appropriate visualization scaling.
- Reduced interaction friction.
- Preserved functionality.
- Performance testing.

## Test 6: Accessibility

Prompt:

"Audit the Geometry Lab for keyboard accessibility, screen reader usability, and reduced-motion support."

Expected:
- Functional keyboard interaction.
- Accessible labels.
- Alternative interaction methods.
- Reduced-motion implementation.
- Automated testing where supported.
- Manual testing checklist.

## Test 7: Simulation accuracy

Prompt:

"Independently audit the mathematical model used in the Jump Lab."

Expected:
- Independent calculations.
- Correct equations.
- Verified assumptions.
- Unit consistency.
- Boundary testing.
- Identification of any inaccurate outputs.

## Test 8: Reusability

Prompt:

"Build a new lab using the existing Mathlete projectile motion engine."

Expected:
- Existing engine inspected and reused.
- No unnecessary duplication.
- New lab functionality isolated.
- Shared components preserved.
- Tests for both existing and new functionality.

# 21. Acceptance criteria

The skill is considered complete when:

- [ ] `/interactive-lab-engineer` successfully invokes the skill.
- [ ] Claude Code understands the role of the Interactive Lab Engineer.
- [ ] The skill inspects the existing Mathlete repository before implementation.
- [ ] It recognizes and consumes Curriculum Architect specifications.
- [ ] It supports all seven operating modes.
- [ ] It can build actual functional interactive labs.
- [ ] It can build reusable simulation components.
- [ ] It separates simulation logic from UI rendering.
- [ ] It verifies mathematical and scientific models.
- [ ] It follows Mathlete's existing visual design system.
- [ ] It supports the established Mathlete lab features.
- [ ] It accounts for accessibility and mobile usage.
- [ ] It integrates with existing student and teacher infrastructure where appropriate.
- [ ] It includes automated and manual testing procedures.
- [ ] It has working evaluation scenarios.
- [ ] It does not require Astra, another paid model, or new subscriptions.
- [ ] It does not unnecessarily modify the existing platform architecture.
- [ ] It does not mark incomplete or unverified labs as finished.

# 22. Implementation instructions for Claude Code

Treat this PRD as an engineering specification.

Before implementation:

1. Inspect the full Mathlete repository.
2. Review project instructions and existing Claude Code skills.
3. Inspect the current lab implementations.
4. Identify shared UI components and design conventions.
5. Identify existing simulation logic.
6. Inspect the Curriculum Architect skill and its output formats.
7. Identify backend and student progress integration patterns.
8. Determine the most useful architecture for the new skill.

Then implement the complete skill.

Important requirements:

- Use the currently supported Claude Code skill format.
- Keep SKILL.md focused on skill orchestration.
- Populate all supporting reference files with substantive engineering guidance.
- Create reusable specifications and schemas.
- Avoid adding unnecessary dependencies.
- Do not introduce a new framework merely for this skill.
- Do not duplicate existing Mathlete functionality.
- Do not make external paid API access a requirement.
- Preserve existing working functionality.
- Test the actual invocation and evaluation scenarios.

The initial implementation task is to build the skill and its infrastructure, not to rewrite every existing Mathlete lab.

At completion, report:

1. Skill architecture.
2. Installation path.
3. Supporting documents created.
4. Reusable component strategy.
5. Testing and evaluation results.
6. Known limitations.
7. Recommended next improvements.

# 23. Definition of done

Mathlete has a reusable Interactive Lab Engineer capable of taking an academic learning objective and turning it into a functional, accurate, accessible, visually compelling interactive experience.

It can develop, test, improve, and maintain interactive educational experiences without requiring a different technology stack or AI subscription for each lab.

---

# Final product vision

The long-term ambition is to create a library of interactive learning experiences that makes Mathlete fundamentally different from traditional online education.

A student should be able to:

- Experiment with the physics of a jump.
- Explore the geometry of a mountain bike.
- Investigate the mathematics of suspension.
- Design and measure a trail.
- Manipulate functions and understand their behavior.
- Explore forces, energy, and motion.
- Analyze real-world riding data.

They should not just receive information about the world.

**They should be able to interact with it, experiment with it, and understand it.**

The Interactive Lab Engineer is responsible for turning that philosophy into actual software.

**Build experiences that make students curious enough to experiment, capable enough to understand, and confident enough to explore beyond the lesson.**