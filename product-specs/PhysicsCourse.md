# PRD: Mathlete MTB — Flagship Physics Curriculum
**Project:** Mathlete MTB  
**Product:** Flagship High School Physics Course  
**Working Course Title:** The Physics of Mountain Biking  
**Priority:** Highest — flagship curriculum initiative  
**Status:** Ready for research and implementation

---

# 1. Product Vision

Build the flagship Mathlete MTB Physics course: a rigorous, engaging, American high-school-level physics curriculum that teaches students to understand the physical world through mountain biking.

The central idea:

**Students shouldn't just learn physics equations. They should understand the physics that makes their favorite sport possible.**

Why does a bike stay on a berm? How high can a rider jump? Why does a suspension fork compress? How does a rider generate speed through a pump track? Why does a longer braking distance matter? How do bike geometry, tire pressure, friction, momentum, energy, and forces influence performance?

These aren't gimmicks or introductory analogies. They are real physics questions that provide a compelling context for learning the same foundational concepts taught in rigorous American high-school physics programs.

Mathlete MTB should make students feel that physics is something they already interact with every time they ride.

The finished course should be comparable in academic quality and depth to a strong algebra-based high-school physics course, while offering a learning experience that students are unlikely to find anywhere else.

## Primary objectives

1. Build a complete, academically rigorous high-school physics curriculum.
2. Connect every major physics concept to authentic mountain biking applications.
3. Use research to identify the most interesting, educationally valuable MTB examples, demonstrations, experiments, and labs.
4. Create interactive, experiential learning activities that let students apply physics rather than simply read about it.
5. Develop a consistent course structure that can be used by individual students, tutors, and partner schools.
6. Establish a reusable content model that can eventually support Mathlete Ski, Mathlete Surf, and other sport-specific learning experiences.

## Educational philosophy

Follow these principles throughout development:

- **Interest-driven learning:** Start with a compelling mountain biking question, then introduce the physics that helps answer it.
- **Academic rigor:** Teach the actual physics, mathematical reasoning, vocabulary, and problem-solving skills expected of high-school students.
- **Experiential learning:** Whenever possible, connect concepts to physical experiments, bike measurements, trail observations, and real-world data.
- **Visual learning:** Use diagrams, animations, interactive graphs, simulations, and illustrations to make abstract concepts understandable.
- **Active learning:** Students should regularly predict, calculate, experiment, explain, and reflect.
- **Transferable knowledge:** Students must be able to apply their understanding to physics problems outside the mountain biking context.

Mountain biking is the vehicle for learning physics. It should never replace the underlying academic content.

---

# 2. Initial Research Instructions — READ BEFORE BUILDING

Claude Code has access to existing research and educational skills. Use those skills extensively before authoring the curriculum.

**Do not immediately begin writing generic physics lessons. First research what would make this the best possible mountain-bike-centered high-school physics curriculum.**

### Step 1: Inspect existing Mathlete MTB architecture

Before making changes:

- Inspect the existing codebase and identify how courses, units, lessons, labs, quizzes, and student progress are structured.
- Review the existing Mathlete MTB Algebra 1, Algebra 2, Geometry, and other curriculum implementations.
- Identify existing lesson templates, interactive components, lab structures, assessment systems, and design conventions.
- Inspect the existing MTB labs and games for reusable functionality.
- Review the existing teacher/student experiences and how course content is displayed.
- Identify any existing physics content that should be incorporated or improved.

Do not rebuild existing infrastructure unnecessarily.

The Physics course should feel like a native, first-class Mathlete MTB experience, not a separate application.

### Step 2: Explore available Claude skills

Inspect the installed skills and identify those most useful for:

- Academic curriculum development.
- High-school physics standards and course planning.
- Scientific research and source verification.
- Mountain bike mechanics and engineering.
- Sports science and biomechanics.
- Interactive educational content.
- Simulation and instructional design.

Read and use the relevant skills before proceeding.

Use multiple skills where appropriate. Do not rely on general knowledge when the available research skills can help validate technical accuracy or discover better teaching applications.

### Step 3: Research American high-school physics standards

Establish an academically credible course framework.

Use the following as primary reference points:

- Next Generation Science Standards (NGSS), particularly high-school physical science expectations.
- College Board AP Physics 1 topic framework as a reference for mechanics depth and mathematical reasoning.
- Established American high-school physics course sequences.
- Reputable university physics instructional materials.

The target is a challenging, algebra-based high-school physics course.

Students should develop competency in:

- SI units and scientific measurement.
- Algebraic manipulation of equations.
- Graph interpretation.
- Unit conversions.
- Scientific notation.
- Ratios and proportional reasoning.
- Vector components and basic trigonometry.
- Experimental design, uncertainty, and data interpretation.

Calculus should not be required.

Use AP Physics 1 as a useful depth benchmark, not as a requirement to reproduce the AP syllabus exactly. The broader course should also include important high-school topics outside mechanics, including waves, electricity, magnetism, and thermal physics.

### Step 4: Research authentic mountain biking applications

For each major physics topic, investigate the most interesting and scientifically defensible mountain biking connections.

Look for opportunities involving:

- Downhill riding.
- Freeride and slopestyle.
- Jumping and airtime.
- Bike parks and pump tracks.
- Berms and cornering.
- Suspension systems.
- Braking and traction.
- Bike geometry and handling.
- Gearing and drivetrain mechanics.
- Tire pressure and rolling resistance.
- Aerodynamics and wind resistance.
- Rider biomechanics.
- Impacts and crash protection.
- Hydraulic braking systems.
- E-MTB motors and batteries.
- Materials and bike-frame engineering.

Do not limit the curriculum to racing. Freeride, slopestyle, trail riding, bike-park riding, and creative riding should all have a presence.

Prioritize connections that are exciting, visual, measurable, and useful for understanding the underlying physics.

### Research quality requirements

Use reputable sources, prioritizing:

1. University and educational physics resources.
2. Peer-reviewed scientific research.
3. Recognized engineering and sports science publications.
4. Manufacturer technical documentation where relevant.
5. Reputable mountain bike engineering and coaching resources.

For scientific claims, distinguish established physics from simplified teaching models.

Keep a research source list with URLs and short explanations of what each source supports.

Do not invent research findings, technical specifications, or performance statistics.

When a mountain biking application is too complicated to explain accurately at high-school level, simplify it transparently rather than presenting an inaccurate explanation.

---

# 3. Course Structure

Build this as a full-year, comprehensive high-school physics course.

The following is the initial proposed course architecture. Research may suggest improvements to sequencing, naming, or the mountain biking connections, but preserve comprehensive coverage of the major topics.

## Unit 1 — Introduction to Physics: Measuring the Mountain

**Central question:** How can we use physics to understand and measure mountain biking?

Core concepts:
- What is physics?
- Scientific observation and experimentation.
- SI units and measurement.
- Scalar and vector quantities.
- Distance versus displacement.
- Accuracy, precision, and measurement uncertainty.
- Dimensional analysis.
- Scientific notation.
- Experimental variables and data collection.

MTB applications:
- Measuring a jump's height, length, and distance.
- Mapping a downhill trail.
- Measuring bike mass and rider mass.
- Understanding speed, distance, and elevation.
- Using GPS data and basic riding measurements.
- Comparing measurements from different trail sections.

Potential lab: **Trail Science — Measure Your Ride**

Students collect or work with realistic mountain biking measurements and learn to distinguish distance, displacement, speed, and other physical quantities.

## Unit 2 — Kinematics: The Science of Motion

**Central question:** What actually happens when a mountain biker moves?

Core concepts:
- Position and displacement.
- Speed and velocity.
- Acceleration.
- Average versus instantaneous velocity.
- Distance-time graphs.
- Velocity-time graphs.
- Acceleration-time graphs.
- Uniform motion.
- Uniform acceleration.
- Free fall.
- Projectile motion.
- Horizontal and vertical motion.

MTB applications:
- Measuring a rider's speed down a trail.
- Calculating acceleration out of a corner.
- Understanding the trajectory of a rider jumping a gap.
- Calculating airtime.
- Predicting landing position.
- Comparing jump trajectories.
- Understanding why vertical and horizontal motion can be analyzed independently.

Potential lab: **Jump Lab — The Mathematics of Airtime**

This should be one of the signature experiences in the Physics course.

Students investigate the physics of a mountain bike jump, including launch velocity, takeoff angle, gravitational acceleration, maximum height, airtime, and horizontal range.

Build on the existing Mathlete MTB Jump Lab where possible.

## Unit 3 — Forces and Newton's Laws

**Central question:** Why does a mountain biker accelerate, turn, stop, and stay in control?

Core concepts:
- What is a force?
- Free-body diagrams.
- Newton's First Law.
- Newton's Second Law.
- Newton's Third Law.
- Mass versus weight.
- Gravity.
- Normal force.
- Friction.
- Static versus kinetic friction.
- Tension.
- Drag and air resistance.
- Inclined planes.
- Equilibrium.
- Net force.

MTB applications:
- Why riders lean into corners.
- How tire friction allows a bike to turn.
- Why a rider continues moving when the bike suddenly stops.
- How braking forces affect a rider.
- Why a rider accelerates down a slope.
- How forces act on the bike and rider during a jump landing.
- How changing mass affects acceleration.

Potential lab: **Cornering Lab — The Physics of a Berm**

Students analyze forces acting on a rider and bike while cornering.

Explore friction, normal force, centripetal acceleration, speed, turning radius, and the physical requirements for maintaining traction.

## Unit 4 — Work, Energy, and Power

**Central question:** Where does a mountain biker's energy come from, and where does it go?

Core concepts:
- Work.
- Kinetic energy.
- Gravitational potential energy.
- Elastic potential energy.
- Conservation of energy.
- Energy transformations.
- Mechanical energy.
- Power.
- Efficiency.
- Energy losses due to friction and drag.

MTB applications:
- Why riders accelerate when descending.
- How potential energy becomes kinetic energy.
- How much energy a rider gains while climbing.
- How much energy is required to ride up a hill.
- Why pumping a bike generates speed.
- How suspension stores and dissipates energy.
- How much power a rider produces while climbing.
- Why some energy is lost as heat and sound.

Potential lab: **Pump Track Physics — Generate Speed Without Pedaling**

Investigate how riders use body movement and track geometry to transfer energy and maintain speed.

Explore potential energy, kinetic energy, work, and power.

## Unit 5 — Momentum, Impulse, and Collisions

**Central question:** Why are some impacts harder than others, and how does mountain bike safety engineering work?

Core concepts:
- Momentum.
- Conservation of momentum.
- Impulse.
- Impulse-momentum theorem.
- Force and collision time.
- Elastic and inelastic collisions.
- Conservation of momentum in one and two dimensions.
- Center of mass.
- Introduction to impact energy and injury prevention.

MTB applications:
- What happens when a rider lands after a jump.
- Why increasing the time over which an impact occurs reduces average force for a given change in momentum.
- How suspension systems help manage impacts.
- Helmet engineering.
- Why landing technique matters.
- The physics behind crash protection.
- Understanding the difference between momentum and kinetic energy.

Potential lab: **Impact Lab — The Science of Landing**

Students analyze how impact duration, velocity, mass, and momentum affect average impact force.

Use safe, controlled demonstrations or simulations. Do not ask students to perform dangerous riding experiments.

## Unit 6 — Circular Motion and Gravitation

**Central question:** What keeps a mountain biker moving through a berm or riding a curved trail?

Core concepts:
- Circular motion.
- Centripetal acceleration.
- Centripetal force.
- Angular velocity.
- Frequency and period.
- Rotational speed.
- Universal gravitation.
- Gravitational acceleration.

MTB applications:
- Berms and high-speed cornering.
- Why a tighter turn requires greater centripetal acceleration at the same speed.
- How speed affects cornering forces.
- The relationship between turning radius and velocity.
- Bike wheels rotating at different speeds.
- Understanding gravity's influence on a rider during a jump.

Potential lab: **Berm Lab — How Fast Can You Corner?**

Students explore the relationships among speed, turning radius, centripetal acceleration, and friction.

## Unit 7 — Rotational Motion, Torque, and Mechanical Advantage

**Central question:** How do the parts of a mountain bike work together to create movement?

Core concepts:
- Angular displacement.
- Angular velocity and acceleration.
- Rotational inertia.
- Torque.
- Levers.
- Mechanical advantage.
- Rotational kinetic energy.
- Rolling motion.
- Static equilibrium.
- Mechanical systems.

MTB applications:
- Bike cranksets and pedals.
- Chainrings and cassette gearing.
- Wheel rotation.
- Torque applied through pedals.
- Brake rotors.
- Wheel size and rotational inertia.
- Bike levers and mechanical advantage.
- How gearing changes the relationship between pedaling cadence and wheel speed.

Potential lab: **Drivetrain Engineering — Gears, Torque, and Speed**

Students investigate gear ratios, rotational speed, torque, and mechanical advantage.

Explore the tradeoffs involved in selecting different gearing configurations.

## Unit 8 — Fluids, Pressure, and Hydraulics

**Central question:** How do air, liquids, and pressure influence the performance of a mountain bike?

Core concepts:
- Density.
- Pressure.
- Fluid statics.
- Fluid dynamics.
- Pascal's principle.
- Hydraulic systems.
- Buoyancy.
- Viscosity.
- Fluid resistance.
- Introduction to Bernoulli's principle.

MTB applications:
- Hydraulic disc brakes.
- Brake-fluid pressure.
- Suspension damping and oil flow.
- Air pressure inside tires.
- Air resistance.
- Tire deformation and contact with terrain.
- Riding through water and mud.

Potential lab: **Hydraulic Brake Lab — How Does a Brake Lever Stop a Bike?**

Students investigate how force and pressure are transmitted through a hydraulic braking system.

## Unit 9 — Thermal Physics and Thermodynamics

**Central question:** What happens to energy when a mountain bike is ridden hard?

Core concepts:
- Temperature versus heat.
- Thermal energy.
- Specific heat capacity.
- Heat transfer.
- Conduction, convection, and radiation.
- Frictional heating.
- Conservation of energy.
- Thermal expansion.
- First Law of Thermodynamics.
- Introduction to entropy.

MTB applications:
- Why brake rotors heat up during repeated braking.
- How braking converts mechanical energy into thermal energy.
- How heat transfers from brake components to their surroundings.
- Why sustained downhill riding creates thermal challenges.
- Tire temperature and pressure changes.
- Thermal behavior of suspension components.

Potential lab: **Brake Heat Lab — Where Does the Energy Go?**

Students explore the conversion of kinetic energy into thermal energy during braking and investigate heat transfer.

## Unit 10 — Waves, Vibrations, and Sound

**Central question:** How do vibrations travel through a bike, rider, and surrounding environment?

Core concepts:
- What is a wave?
- Transverse and longitudinal waves.
- Amplitude.
- Frequency.
- Wavelength.
- Wave speed.
- Interference.
- Resonance.
- Standing waves.
- Sound waves.
- Decibels and sound intensity.

MTB applications:
- Suspension vibrations.
- Bike-frame vibration.
- Tire and trail impacts.
- How vibration travels through a bike.
- Acoustic properties of different riding environments.
- Sound generated by tires, brakes, and drivetrains.
- How suspension and damping affect vibration.

Potential lab: **Suspension and Vibration Lab**

Students investigate oscillations, damping, frequency, and amplitude using a simplified suspension model.

## Unit 11 — Electricity, Circuits, and Magnetism

**Central question:** How do electrical systems power modern mountain bikes?

Core concepts:
- Electric charge.
- Electric fields.
- Electric potential and voltage.
- Current.
- Resistance.
- Ohm's Law.
- Series and parallel circuits.
- Electrical power.
- Electrical energy.
- Magnetism.
- Electromagnetic induction.
- Motors and generators.

MTB applications:
- E-MTB motor systems.
- Batteries.
- Electric motors.
- Battery capacity and energy usage.
- Electronic suspension.
- Bike lights.
- Speed sensors.
- Magnetic wheel sensors.
- Regenerative braking as an optional engineering extension.

Potential lab: **E-MTB Engineering — Powering the Modern Mountain Bike**

Students explore simple circuits, electrical energy, voltage, current, resistance, and motor principles.

## Unit 12 — Engineering, Experimental Physics, and the Future of MTB

**Central question:** How can we use everything we've learned to design a better mountain bike system?

Core concepts:
- Scientific method.
- Engineering design process.
- Controlled experiments.
- Data analysis.
- Measurement uncertainty.
- Model limitations.
- Optimization.
- Systems thinking.
- Evidence-based conclusions.

MTB applications:
- Designing a bike setup for a particular rider or terrain.
- Evaluating suspension settings.
- Analyzing jump trajectories.
- Optimizing gearing.
- Comparing braking systems.
- Investigating tire pressure.
- Evaluating frame geometry and handling.

Potential capstone: **Build a Better Mountain Bike**

Students select a real mountain biking engineering challenge, apply multiple physics concepts, analyze data, and present an evidence-based solution.

---

# 4. Required Lesson Architecture

Every unit should contain a logical sequence of lessons that builds conceptual understanding and mathematical ability.

Do not create arbitrary lesson counts. Determine the appropriate number based on the amount of material required to teach the topic properly.

Each lesson should use the following architecture, adapting where appropriate:

### A. The Hook

Start with an interesting question, scenario, or problem involving mountain biking.

Examples:
- Can you calculate how far a rider will travel during a jump?
- Why do you lean your bike into a berm?
- How much force does a rider experience when landing?
- Why does a suspension fork compress when hitting a drop?

The opening should make the student curious.

### B. Learning Objectives

Provide 2–4 measurable learning objectives.

Students should know exactly what they will be able to explain, calculate, interpret, or demonstrate by the end.

### C. Core Physics Instruction

Teach the actual physics concept.

Include:
- Clear explanations.
- Important terminology.
- Relevant equations.
- Units.
- Diagrams or visual illustrations.
- Real-world examples.
- Connections between different concepts.

Do not assume that students already understand the necessary physics or mathematics.

### D. Worked Example

Include at least one fully worked mountain biking problem where appropriate.

Show:
1. What information is given.
2. What the problem asks.
3. Which physics principle applies.
4. Which equation is appropriate.
5. Substitution with units.
6. Step-by-step calculation.
7. Final answer.
8. Explanation of what the answer means physically.

Use realistic numbers and clearly state when values are hypothetical.

### E. Interactive Practice

Create several practice opportunities throughout each lesson.

Include a progression from:
- Conceptual understanding.
- Basic calculations.
- Multi-step calculations.
- More challenging application problems.
- Explanation and reasoning.

Use hints and explanations to help students understand mistakes rather than simply revealing the correct answer.

### F. Real-World MTB Application

Include at least one substantial application that demonstrates why the concept matters to mountain biking.

Make this more than a superficial paragraph.

Where useful, use a real engineering problem, riding scenario, technical specification, or scientific investigation.

### G. Knowledge Check

Finish with a short assessment covering the major learning objectives.

Use a combination of conceptual questions, calculations, graph interpretation, and application questions.

### H. Reflection

Include a short question asking students to explain how the physics concept relates to something they have experienced or observed while mountain biking.

---

# 5. Signature Interactive Labs

The MTB labs should be a defining feature of the Physics course.

They should feel like interactive engineering and science experiences rather than ordinary worksheets.

Research and develop the most compelling lab experiences for each unit.

Prioritize these signature concepts:

1. **Jump Lab:** Analyze takeoff velocity, trajectory, airtime, maximum height, and landing position.
2. **Cornering Lab:** Investigate friction, centripetal acceleration, turning radius, and speed.
3. **Suspension Lab:** Explore spring forces, Hooke's Law, damping, oscillation, and energy absorption.
4. **Pump Track Lab:** Explore work, energy transfer, potential energy, and kinetic energy.
5. **Braking Lab:** Investigate friction, deceleration, stopping distance, momentum, and impact forces.
6. **Drivetrain Lab:** Investigate gear ratios, torque, rotational speed, and mechanical advantage.
7. **Hydraulic Brake Lab:** Explore pressure, force transmission, and hydraulic systems.
8. **E-MTB Lab:** Investigate electrical circuits, battery energy, motors, and electrical power.

The research process may identify better or more educationally valuable lab concepts. Include them where appropriate.

### Lab architecture

Each lab should include:

- A compelling engineering question.
- A realistic MTB scenario.
- An explanation of the relevant physics.
- Clear student instructions.
- Interactive variables where appropriate.
- Visual feedback.
- Mathematical calculations.
- Graphs and/or data tables where useful.
- Opportunities to make predictions.
- An interpretation of the results.
- A short assessment.
- A real-world takeaway.

Where possible, let students manipulate variables and immediately see how the physics changes.

Examples:
- Change takeoff speed and watch a jump trajectory change.
- Change a rider's mass and calculate the resulting kinetic energy.
- Change turning radius and speed to visualize centripetal acceleration.
- Change suspension spring stiffness and observe compression.
- Change gearing and see how cadence affects wheel speed.

**Important:** Every interactive lab must be scientifically accurate. Document the assumptions and limitations of simplified simulations.

Labs should reuse existing Mathlete MTB lab infrastructure wherever possible.

---

# 6. Academic Quality and Assessment

The course must be academically legitimate.

Do not reduce physics to memorizing equations or inserting numbers into formulas.

Students should develop the ability to:

- Explain physical phenomena.
- Identify relevant variables.
- Construct and interpret graphs.
- Draw free-body diagrams.
- Select appropriate equations.
- Solve multi-step physics problems.
- Reason quantitatively.
- Evaluate experimental results.
- Identify limitations of scientific models.
- Apply physics principles to unfamiliar situations.

### Assessment structure

Implement a consistent assessment approach throughout the course.

Recommended components:

**Lesson practice:** Short practice questions embedded throughout instruction.

**Lesson knowledge checks:** Assess the major learning objectives.

**Unit assessments:** More comprehensive assessments combining conceptual understanding, calculations, and real-world applications.

**Interactive labs:** Assess experimentation, prediction, data analysis, and interpretation.

**Unit challenges:** Present a more difficult mountain biking problem requiring students to combine multiple concepts.

**Final capstone:** Students demonstrate their ability to apply physics to a real-world MTB engineering challenge.

### Difficulty progression

Use a three-level progression:

- **Foundation:** Understand the concept and solve direct problems.
- **Application:** Use the concept in realistic, multi-step mountain biking scenarios.
- **Challenge:** Solve unfamiliar problems requiring deeper reasoning and integration of concepts.

Not every lesson needs an identical number of questions, but every unit should include meaningful opportunities at all three levels.

---

# 7. Visual and Interactive Learning Requirements

Physics is a visual subject. The platform should take advantage of this.

Research and identify opportunities for:

- Free-body diagrams.
- Motion diagrams.
- Vector illustrations.
- Jump trajectory graphs.
- Velocity and acceleration graphs.
- Energy transformation diagrams.
- Force diagrams.
- Suspension diagrams.
- Hydraulic system diagrams.
- Circuit diagrams.
- Rotational motion illustrations.
- Interactive simulations.
- Real mountain biking photography.

Use genuine MTB imagery where it adds educational value.

Create original illustrations and diagrams when they are more useful than photographs.

Do not use decorative imagery as a replacement for instructional visuals.

### Visual quality

The finished product should feel like a premium interactive science and engineering platform.

Maintain Mathlete MTB's existing design language.

Prioritize clarity, intuitive interaction, strong visual hierarchy, and mobile responsiveness.

---

# 8. Student Experience

The Physics course should integrate seamlessly into the existing Mathlete MTB student experience.

Students should be able to:

- Open the Physics course from their dashboard.
- View their course progress.
- Navigate between units and lessons.
- See completed and incomplete content.
- Resume where they left off.
- Complete lessons and practice.
- Earn progress points through completed activities.
- Maintain their daily learning streak.
- Access interactive physics labs.
- Review previous mistakes.
- Revisit challenging concepts.

The course should encourage consistent learning without making gamification more important than academic understanding.

Use existing progress, streak, and achievement systems wherever available.

---

# 9. Teacher and Tutor Experience

The curriculum must also work for real teachers, tutors, and partner schools.

Build on existing Mathlete MTB teacher capabilities.

Where supported by the current architecture, teachers and tutors should be able to:

- View student progress through Physics.
- Identify completed and incomplete lessons.
- Review assessment performance.
- Identify concepts students struggle with.
- Assign relevant lessons and labs.
- Use lessons as instructional resources.
- Work through examples with students.
- Incorporate labs into live or in-person instruction.

Each lesson should be structured so that a tutor can use it during a live session.

Include clear learning objectives and enough instructional material for a tutor to understand the intended teaching approach without having to independently research every topic.

---

# 10. Curriculum Content Data and Organization

Follow the existing Mathlete MTB data model and conventions.

Do not introduce an entirely new content architecture unless the existing implementation cannot support the requirements.

At a minimum, the course should organize content into:

**Course → Units → Lessons → Learning Activities → Assessments**

Interactive labs should be associated with relevant units and lessons while retaining their own interactive experience.

Each course, unit, and lesson should have appropriate metadata, including:

- Title.
- Description.
- Learning objectives.
- Relevant physics concepts.
- MTB application.
- Prerequisite knowledge.
- Difficulty.
- Estimated completion time.
- Content.
- Practice activities.
- Assessment.
- Completion criteria.

Maintain a clear distinction between course content, interactive lab functionality, and assessment data.

Keep lesson content modular so it can be updated, reused, and eventually adapted to other sports.

---

# 11. Development Roadmap

Work in the following phases.

## Phase 1 — Research and Curriculum Blueprint

- Inspect the existing codebase and curriculum.
- Explore and read relevant installed Claude skills.
- Research high-school physics standards.
- Research the MTB applications for each topic.
- Validate technical accuracy.
- Finalize the unit sequence.
- Create a comprehensive course map.
- Define the scope and learning objectives for every unit.
- Identify the signature labs.
- Create a source bibliography.

**Deliverable:** A complete, research-backed Physics curriculum blueprint.

Do not stop at a generic outline. Each unit should have a meaningful lesson breakdown and clearly defined learning outcomes.

## Phase 2 — Build the Course Content

Begin authoring the actual curriculum.

For each unit:
- Create the lesson sequence.
- Write instructional content.
- Develop worked examples.
- Create practice problems and explanations.
- Develop knowledge checks.
- Specify instructional visuals.
- Define relevant MTB applications.
- Identify opportunities for interactive labs.

Prioritize academic quality, scientific accuracy, and consistency.

**Deliverable:** A substantial, usable set of Physics course content integrated into the Mathlete MTB platform.

## Phase 3 — Build Signature Interactive Labs

Develop the interactive experiences using existing lab infrastructure.

Prioritize the following initial implementation order:

1. Jump Lab.
2. Cornering Lab.
3. Suspension Lab.
4. Pump Track Lab.
5. Braking Lab.

Then develop the remaining labs.

These experiences should be functional, not just static mockups or design concepts.

## Phase 4 — Student and Teacher Integration

- Integrate Physics into the course dashboard.
- Connect unit and lesson navigation.
- Connect existing progress tracking.
- Connect lesson completion and assessments.
- Integrate available teacher/tutor insights.
- Test the student learning experience.

## Phase 5 — Quality Assurance

Check every unit and representative lesson for:

- Scientific accuracy.
- Correct equations and units.
- Accurate mathematical calculations.
- Appropriate difficulty.
- Clear instructional explanations.
- Valid MTB applications.
- Correct answer keys.
- Useful feedback and explanations.
- Working interactive components.
- Responsive presentation.
- Progress tracking.

Test mathematical examples independently rather than trusting generated answer keys.

Document known limitations and incomplete functionality.

---

# 12. Content Quality Standards

The following standards are mandatory.

### Scientific accuracy

Every physics explanation, equation, numerical example, and interactive simulation must be scientifically defensible.

Verify equations, assumptions, units, and calculations.

Clearly distinguish simplified models from real-world riding conditions.

### MTB authenticity

Mountain biking must be a meaningful part of the curriculum.

Avoid generic examples with the words "mountain bike" simply inserted into them.

Use authentic riding scenarios, components, engineering challenges, and technical applications.

### Academic depth

Do not sacrifice academic rigor to make the content entertaining.

Students should leave the course with genuine high-school physics competency.

### Instructional quality

Write for high-school students.

Use clear, accessible explanations without oversimplifying the underlying concepts.

Introduce terminology gradually and reinforce concepts through multiple representations.

### Consistency

Use consistent terminology, formatting, equation presentation, and lesson structure throughout the course.

### Research integrity

Maintain citations for external factual and technical claims.

Use properly attributed sources and identify any assumptions made when translating engineering research into high-school instructional examples.

---

# 13. Definition of Done

The flagship Physics curriculum should not be considered complete just because the course appears in the dashboard.

A successful initial release must include:

- A comprehensive, standards-informed full-year course map.
- All major units and their learning objectives.
- A coherent sequence of lessons across all units.
- Substantial, academically rigorous instructional content.
- MTB applications integrated throughout the curriculum.
- Worked mathematical examples.
- Practice questions and explanatory feedback.
- Unit-level assessments.
- Functional signature interactive labs.
- Student progress integration.
- Teacher/tutor instructional usability.
- Scientific research references.
- Quality assurance documentation.

If the full-year course cannot be completed in one implementation pass, build it incrementally without compromising the architecture or quality.

The initial release should prioritize a polished, genuinely teachable mechanics sequence—Units 1–7—while establishing the complete architecture and research-backed roadmap for Units 8–12.

Do not represent unfinished units as fully developed courses.

---

# 14. Final Instruction to Claude Code

Approach this as the most important educational product Mathlete MTB has built.

We are not trying to create another generic online physics course. We are creating a genuinely differentiated physics learning experience that connects a rigorous academic discipline to a sport students are passionate about.

Be ambitious with the mountain biking applications.

Find the most interesting physics questions in the sport. Research the engineering behind bikes, suspension, jumping, braking, cornering, and modern MTB technology. Identify the best demonstrations, experiments, and simulations. Use the available skills to make the curriculum better than what could be produced from general knowledge alone.

At the same time, maintain the academic standards of a legitimate American high-school physics course.

**Build something a mountain biker would be excited to learn from, a physics teacher would respect, and a school would be proud to offer its students.**

Start by inspecting the existing project and research skills. Then produce the curriculum blueprint and begin implementing the actual course.

Do not stop after producing a plan or a list of suggested topics. The objective is to build the flagship Mathlete MTB Physics curriculum.