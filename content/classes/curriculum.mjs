// ============================================================
// CLASSES: the curriculum (data only).
//
//   Course -> Unit -> Topic -> Skill
//
// Activities live in activities.mjs and point at skill ids, so one
// activity can serve several topics or courses, and topics can be added,
// moved or reordered here without touching any page code.
// Pages are generated from this file: after editing, run
//   node scripts/build-classes.mjs
//
// IDS ARE PERMANENT. Student progress is stored against skill ids, so:
//   - never change an id once published (change the title instead);
//   - moving a topic to another unit keeps its id;
//   - ids don't contain unit numbers, so reordering units is safe.
// Topic id = <course id>.<topic slug>; skill id = <topic id>.<skill slug>.
// The topic slug is also its address: /classes/<course slug>/<topic slug>/
//
// Topic fields:
//   slug, title, desc (one or two sentences),
//   hooks (the connection to each sport, content/sports.mjs): a plain
//         string is the mountain biking hook; { mtb: '…', ski: '…' } gives
//         one per sport. Leave a sport out where there isn't an honest
//         connection rather than invent one,
//   skills: ['slug: What the student will be able to do', ...]
//   prereq?: [topic ids] that help to know first
//
// SPORTS (product-specs/multiSportPlatform.md): every sport shares these
// courses, units, topics and skill ids. A course's top-level card,
// description and intro describe the math, for any sport; its `sports`
// block overrides them per sport (fields in SPORT_COPY_FIELDS).
// ============================================================

const T = (slug, title, desc, hooks, skills, extra) => ({ slug, title, desc, hooks: hooks || null, skills, ...(extra || {}) });

export const COURSES = [
  // ======================================================== ALGEBRA 1
  {
    id: 'alg1', slug: 'algebra-1', name: 'Algebra 1', order: 1,
    card: 'Explore equations, variables, functions, graphs and linear relationships, from expressions and systems to exponents, quadratics and statistics.',
    description: 'Learn the fundamentals of algebra: expressions, equations and inequalities, linear functions, systems, exponents, polynomials, quadratics and statistics.',
    intro: 'Learn how equations, graphs and mathematical relationships describe the way things change, one unit at a time.',
    sports: {
      mtb: {
        art: 'climb',
        // A course can have a photo cover instead of its line drawing (any shape; shown whole), in assets/classes/.
        cover: { src: 'assets/classes/algebra-1-cover.jpg', width: 1200, height: 800,
          alt: 'Algebra 1 cover: a rider in a white full-face helmet leans the bike sideways as it leaves a dirt jump at a bike park, with an orange water truck and green hillside behind, and the Mathlete MTB logo in the corner' },
        card: 'Explore equations, variables, functions, graphs, and linear relationships through trail gradients, speed, distance, elevation, and riding scenarios.',
        description: 'Learn the fundamentals of algebra through real-world mountain biking problems involving speed, elevation, distance, jumps, and trail design.',
        intro: 'Explore Algebra 1 through the world of mountain biking. Learn how equations, graphs, and mathematical relationships help explain speed, elevation, jumps, and trail design.'
      },
      ski: {
        // The owner's own photo (assets/ski/milesHoriz.JPG), a skier carving through a burst of snow, with the Mathlete Ski logo top left like MTB's cover (owner 2026-12-17). No credit line, since it's the owner's.
        cover: { src: 'assets/classes/ski-algebra-1-cover.jpg', width: 1200, height: 800,
          alt: 'Algebra 1 cover: a skier in a pink jacket and black helmet carves a turn, throwing a wall of sunlit snow into the air, with another skier behind and the Mathlete Ski logo in the corner' },
        card: 'Explore equations, variables, functions, graphs and linear relationships through slope steepness, lift rides, snowfall, speed and race times on the mountain.',
        description: 'Learn the fundamentals of algebra through real-world skiing problems involving slopes, lifts, snow, speed and race timing.',
        intro: 'Explore Algebra 1 through the world of skiing. Learn how equations, graphs and mathematical relationships help explain lift rides, slope steepness, snowfall and race times.'
      }
    },
    concepts: ['Expressions', 'Equations', 'Linear functions', 'Systems', 'Exponents', 'Quadratics', 'Statistics'],
    units: [
      { slug: 'foundations-of-algebra', title: 'Foundations of Algebra', topics: [
        T('variables-and-expressions', 'Variables and Expressions', 'Use letters to stand for quantities that change, and write expressions that describe a situation.',
          'A ride’s total time is distance ÷ speed. Writing it as d ÷ s lets one expression describe every ride.',
          ['write-expressions: Write an expression from a description in words', 'identify-parts: Identify variables, coefficients, constants and terms', 'interpret-expressions: Explain what an expression means in context']),
        T('evaluating-expressions', 'Evaluating Expressions', 'Substitute values for variables and work out the result.',
          'Plug a rider’s average speed and a trail’s length into a time expression to predict a lap time.',
          ['substitute-values: Substitute values into an expression', 'evaluate-with-negatives: Evaluate expressions with negatives, fractions and decimals', 'evaluate-formulas: Evaluate real-world formulas']),
        T('order-of-operations', 'Order of Operations', 'Apply the agreed order (grouping, exponents, multiplication and division, addition and subtraction) so every expression has one value.',
          'Total climbing = laps × (gain per lap) + warm-up climb. Doing the steps in the right order gives the right total.',
          ['apply-order: Simplify numerical expressions using the order of operations', 'grouping-symbols: Work with parentheses, brackets and fraction bars', 'spot-errors: Find and fix order-of-operations mistakes']),
        T('properties-of-real-numbers', 'Properties of Real Numbers', 'Use the commutative, associative, distributive, identity and inverse properties to rewrite and simplify expressions.',
          null,
          ['classify-numbers: Classify numbers as natural, whole, integer, rational or irrational', 'name-properties: Identify and use the commutative, associative and identity properties', 'distributive-property: Use the distributive property to expand and combine like terms'])
      ] },
      { slug: 'solving-equations-and-inequalities', title: 'Solving Equations and Inequalities', topics: [
        T('one-step-equations', 'One-Step Equations', 'Undo a single operation to find the value of a variable.',
          'If 3 laps took 42 minutes, 3t = 42 gives the time for one lap.',
          ['inverse-operations: Solve equations using inverse operations', 'check-solutions: Check a solution by substitution', 'write-one-step: Write and solve a one-step equation from a situation']),
        T('multi-step-equations', 'Multi-Step Equations', 'Combine like terms, distribute and undo operations in order to solve equations with several steps.',
          'A bike park day pass plus rentals: 45 + 12h = 105 tells you how many hours of rental fit the budget.',
          ['solve-multi-step: Solve equations that need two or more steps', 'distribute-and-combine: Distribute and combine like terms before solving', 'model-and-solve: Write and solve multi-step equations from situations']),
        T('variables-on-both-sides', 'Variables on Both Sides', 'Collect variable terms on one side to solve equations where the variable appears twice, including ones with no solution or infinitely many.',
          'When will a rider starting 2 km behind but riding faster catch up? Set both positions equal and solve.',
          ['collect-variables: Solve equations with variables on both sides', 'special-cases: Recognize equations with no solution or infinitely many solutions', 'catch-up-problems: Solve “when are they equal” problems']),
        T('literal-equations', 'Literal Equations', 'Rearrange a formula to solve for a different variable.',
          'Rearrange d = rt to t = d / r to find how long a descent takes at a given speed.',
          ['solve-for-variable: Solve a formula for a given variable', 'rearrange-formulas: Rearrange real-world formulas (d = rt, grade = rise / run)', 'use-rearranged: Use a rearranged formula to answer a question']),
        T('inequalities', 'Inequalities', 'Solve and graph inequalities, remembering to flip the sign when multiplying or dividing by a negative.',
          'A trail must stay under a 10% grade: rise ÷ run ≤ 0.10 tells you the longest run a given rise needs.',
          ['solve-inequalities: Solve one- and multi-step inequalities', 'graph-inequalities: Graph solutions on a number line', 'compound-inequalities: Solve and interpret compound inequalities', 'model-constraints: Write inequalities for real-world limits'])
      ] },
      { slug: 'linear-relationships', title: 'Linear Relationships', topics: [
        T('coordinate-plane', 'Coordinate Plane', 'Locate points using an x- and y-axis, and describe the four quadrants.',
          'A trail profile is a graph: horizontal distance on x, elevation on y.',
          ['read-axes: Identify the axes, origin and quadrants', 'name-points: Read the coordinates of a point', 'scales: Read graphs whose axes use different scales']),
        T('graphing-ordered-pairs', 'Graphing Ordered Pairs', 'Plot points from ordered pairs and tables, and read patterns in them.',
          'Plot elevation readings from a ride as (distance, elevation) points to see the shape of the climb.',
          ['plot-points: Plot ordered pairs on a coordinate plane', 'table-to-graph: Graph a table of values', 'describe-patterns: Describe a pattern in plotted points']),
        T('slope-and-rate-of-change', 'Slope and Rate of Change', 'Slope measures how much one quantity changes for each unit of change in another: rise over run.',
          'Every trail has a gradient. When you’re riding downhill, you’re experiencing negative elevation change over horizontal distance. Understanding slope helps us describe just how steep a trail really is.',
          ['slope-as-rate: Understand slope as a rate of change', 'calculate-two-points: Calculate slope using two points', 'interpret-sign: Interpret positive and negative slope', 'real-world-slope: Understand slope in real-world scenarios, including percentage grade'],
          { prereq: ['alg1.coordinate-plane'] }),
        T('positive-and-negative-slope', 'Positive and Negative Slope', 'Classify slopes as positive, negative, zero or undefined, and connect each to the direction of a line.',
          'Climbing, descending, flat and a vertical drop are the four kinds of slope on a trail profile.',
          ['classify-slope: Classify a slope as positive, negative, zero or undefined', 'direction: Connect the sign of slope to the direction of a line', 'undefined-slope: Explain why a vertical line has undefined slope']),
        T('linear-relationships', 'Linear Relationships', 'Recognize a constant rate of change in tables, graphs, equations and situations.',
          'A steady-grade fire road gains the same elevation every 100 ft: that constant rate is what makes it linear.',
          ['constant-rate: Recognize a constant rate of change', 'linear-from-table: Decide whether a table is linear', 'compare-representations: Connect tables, graphs, equations and words']),
        T('proportional-relationships', 'Proportional Relationships', 'Relationships of the form y = kx: a constant ratio, and a line through the origin.',
          'Distance at a steady pace is proportional to time; gear ratio ties pedal turns to wheel turns.',
          ['constant-of-proportionality: Find the constant of proportionality', 'proportional-or-not: Decide whether a relationship is proportional', 'write-y-equals-kx: Write and use y = kx'])
      ] },
      { slug: 'linear-equations-and-functions', title: 'Linear Equations and Functions', topics: [
        T('writing-linear-equations', 'Writing Linear Equations', 'Write the equation of a line from a slope and a point, two points, a table, a graph or a description.',
          'A trail starts at 1,800 ft and climbs at 6%: y = 0.06x + 1,800.',
          ['from-slope-and-point: Write an equation from a slope and a point', 'from-two-points: Write an equation from two points', 'from-context: Write an equation from a real-world description']),
        T('slope-intercept-form', 'Slope-Intercept Form', 'y = mx + b: read the slope m and y-intercept b, and use them to graph.',
          'Elevation = grade × distance + starting elevation is slope-intercept form.',
          ['identify-m-and-b: Identify slope and y-intercept from y = mx + b', 'interpret-m-and-b: Explain what m and b mean in context', 'rewrite-to-slope-intercept: Rewrite an equation in slope-intercept form']),
        T('point-slope-form', 'Point-Slope Form', 'y − y₁ = m(x − x₁): write a line from any point on it and its slope.',
          'You know your elevation at a trail sign and the grade from there: point-slope form describes the rest of the climb.',
          ['write-point-slope: Write an equation in point-slope form', 'convert-forms: Convert between point-slope and slope-intercept form', 'choose-a-form: Choose a useful form for a problem']),
        T('graphing-linear-equations', 'Graphing Linear Equations', 'Graph lines from slope and intercept, from intercepts, or from a table.',
          'Graph two trails’ elevation models on the same axes to see which climbs faster.',
          ['graph-slope-intercept: Graph a line from its slope and y-intercept', 'graph-intercepts: Graph using x- and y-intercepts', 'horizontal-vertical: Graph horizontal and vertical lines']),
        T('domain-and-range', 'Domain and Range', 'Describe the inputs and outputs that make sense for a function.',
          'A trail model only makes sense from the trailhead to the summit: that interval is its domain.',
          ['find-domain-range: Find domain and range from a graph, table or set of pairs', 'reasonable-domain: Choose a reasonable domain for a real-world model', 'interval-notation: Write domain and range with inequalities or interval notation']),
        T('function-notation', 'Function Notation', 'Use f(x) to name functions, evaluate them, and interpret statements like f(3) = 12.',
          'If E(d) is elevation after d ft of trail, E(500) is your elevation after 500 ft.',
          ['is-it-a-function: Decide whether a relation is a function', 'evaluate-f-of-x: Evaluate functions written in f(x) notation', 'interpret-notation: Interpret function notation in context'])
      ] },
      { slug: 'systems-of-equations', title: 'Systems of Equations', topics: [
        T('graphing-systems', 'Graphing Systems', 'Solve two linear equations at once by finding where their graphs meet.',
          'Two riders’ position-time lines cross where one catches the other.',
          ['solve-by-graphing: Solve a system by graphing', 'number-of-solutions: Recognize systems with one, none or infinitely many solutions', 'interpret-intersection: Interpret the intersection point in context']),
        T('substitution', 'Substitution', 'Solve a system by replacing one variable with an expression from the other equation.',
          null,
          ['solve-by-substitution: Solve a system by substitution', 'choose-variable: Choose which variable to substitute', 'check-system-solution: Check a solution in both equations']),
        T('elimination', 'Elimination', 'Add or subtract equations (after scaling if needed) to eliminate a variable.',
          null,
          ['solve-by-elimination: Solve a system by elimination', 'scale-equations: Multiply equations to line up coefficients', 'choose-method: Choose between graphing, substitution and elimination']),
        T('applications-of-systems', 'Applications of Systems', 'Model situations with two unknowns and solve them.',
          'Compare two bike park passes (season vs per-day) to find when they cost the same.',
          ['model-with-systems: Write a system from a situation', 'break-even: Solve break-even and comparison problems', 'mixture-and-rate: Solve mixture and rate problems'])
      ] },
      { slug: 'exponents-and-exponential-relationships', title: 'Exponents and Exponential Relationships', topics: [
        T('exponent-rules', 'Exponent Rules', 'Multiply, divide and raise powers; work with zero and negative exponents.',
          null,
          ['product-quotient-rules: Use the product and quotient rules', 'power-rules: Use power of a power and power of a product', 'zero-negative-exponents: Simplify zero and negative exponents']),
        T('scientific-notation', 'Scientific Notation', 'Write very large and very small numbers as a × 10ⁿ, and compute with them.',
          null,
          ['convert-notation: Convert between standard and scientific notation', 'compute-scientific: Multiply and divide in scientific notation', 'compare-magnitudes: Compare quantities in scientific notation']),
        T('exponential-growth', 'Exponential Growth', 'Model quantities that grow by the same percent each period: y = a(1 + r)ˣ.',
          'A trail network’s ridership growing 15% a year is exponential, not linear.',
          ['identify-growth: Identify exponential growth from tables, graphs and equations', 'write-growth-model: Write a growth model from a starting value and rate', 'linear-vs-exponential: Tell linear growth from exponential growth']),
        T('exponential-decay', 'Exponential Decay', 'Model quantities that shrink by the same percent each period: y = a(1 − r)ˣ.',
          'A bike’s resale value dropping 20% a year decays exponentially.',
          ['identify-decay: Identify exponential decay', 'write-decay-model: Write a decay model', 'half-life-style: Estimate when a decaying quantity reaches a target'])
      ] },
      { slug: 'polynomials-and-factoring', title: 'Polynomials and Factoring', topics: [
        T('adding-and-subtracting-polynomials', 'Adding and Subtracting Polynomials', 'Name polynomials by degree and number of terms, and add or subtract them.',
          null,
          ['classify-polynomials: Classify polynomials by degree and number of terms', 'add-polynomials: Add polynomials', 'subtract-polynomials: Subtract polynomials, distributing the negative']),
        T('multiplying-polynomials', 'Multiplying Polynomials', 'Multiply monomials, binomials and polynomials, including special products.',
          null,
          ['multiply-binomials: Multiply binomials', 'special-products: Use square-of-a-sum and difference-of-squares patterns', 'multiply-polynomials: Multiply polynomials with more terms']),
        T('factoring-expressions', 'Factoring Expressions', 'Factor out the greatest common factor and factor by grouping.',
          null,
          ['gcf: Factor out the greatest common factor', 'grouping: Factor by grouping', 'check-factoring: Check factoring by multiplying back']),
        T('factoring-quadratics', 'Factoring Quadratics', 'Factor trinomials like x² + bx + c and ax² + bx + c, and special patterns.',
          null,
          ['factor-x2-bx-c: Factor x² + bx + c', 'factor-ax2-bx-c: Factor ax² + bx + c', 'special-patterns: Factor perfect squares and differences of squares'])
      ] },
      { slug: 'quadratic-equations-and-functions', title: 'Quadratic Equations and Functions', topics: [
        T('graphing-quadratics', 'Graphing Quadratics', 'Graph y = ax² + bx + c and describe its parabola: opening direction, width, intercepts.',
          'A pump-track roller’s side profile can be modelled by a downward parabola: 12 ft long, 18 inches tall.',
          ['graph-parabola: Graph a quadratic function', 'effect-of-a: Describe how a changes the parabola', 'read-features: Read intercepts and the maximum or minimum from a graph', 'recognize-parabola: Recognize a quadratic function and its parabola', 'equation-forms: Connect vertex, standard and factored form to the same graph']),
        T('vertex-and-axis-of-symmetry', 'Vertex and Axis of Symmetry', 'Find the vertex and axis of symmetry of a parabola, and interpret the vertex as a maximum or minimum.',
          'A roller’s vertex is its crest: 6 ft along and 18 inches tall, on the axis of symmetry.',
          ['find-vertex: Find the vertex using x = −b / 2a', 'axis-of-symmetry: Find and use the axis of symmetry', 'interpret-vertex: Interpret the vertex in context']),
        T('solving-quadratics-by-factoring', 'Factoring Quadratics', 'Solve quadratic equations by factoring and the zero-product property.',
          'Factor a roller’s height equation to find where it meets the trail and where to set the markers.',
          ['zero-product: Solve quadratics using the zero-product property', 'standard-form-first: Rewrite in standard form before factoring', 'interpret-roots: Interpret the solutions in context']),
        T('quadratic-formula', 'Quadratic Formula', 'Solve any quadratic with x = (−b ± √(b² − 4ac)) / 2a, and use the discriminant.',
          'Find where a roller is exactly 1 ft high, or use the discriminant to show it never gets that high.',
          ['use-formula: Solve quadratics with the quadratic formula', 'discriminant: Use the discriminant to count real solutions', 'choose-method: Choose a solving method']),
        T('applications-of-quadratic-functions', 'Applications of Quadratic Functions', 'Use quadratic models for projectile motion, area and optimization.',
          'Optimize a pump-track construction zone with 60 ft of fencing, and model dirt thrown from a tire with r(t) = −16t² + 8t + 1.',
          ['projectile-motion: Solve projectile-motion problems', 'maximize-minimize: Find maximum and minimum values in context', 'reasonable-answers: Decide which solutions make sense'])
      ] },
      { slug: 'data-and-statistics', title: 'Data and Statistics', topics: [
        T('data-representation', 'Data Representation', 'Display and summarize data with dot plots, histograms and box plots, using center and spread.',
          'Compare your lap times across a season: what’s typical, and how consistent are you?',
          ['choose-display: Choose and make an appropriate data display', 'center-and-spread: Find mean, median, range and interquartile range', 'compare-distributions: Compare two data sets']),
        T('scatter-plots', 'Scatter Plots', 'Plot paired data to look for relationships between two variables.',
          'Plot trail grade against average speed for a set of rides.',
          ['make-scatter: Make a scatter plot from paired data', 'describe-association: Describe the direction and form of an association', 'outliers: Spot outliers and clusters']),
        T('correlation', 'Correlation', 'Describe how strongly two variables move together, and why correlation is not causation.',
          null,
          ['strength-direction: Describe correlation as positive, negative or none, strong or weak', 'correlation-coefficient: Interpret a correlation coefficient', 'not-causation: Explain why correlation doesn’t prove causation']),
        T('lines-of-best-fit', 'Lines of Best Fit', 'Fit a line to data, interpret its slope and intercept, and use it to predict.',
          'Fit a line to grade-vs-speed data to predict your speed on a new climb.',
          ['fit-line: Draw or calculate a line of best fit', 'interpret-fit: Interpret its slope and intercept in context', 'predict-and-residuals: Make predictions and judge them with residuals'])
      ] }
    ]
  },

  // ======================================================== ALGEBRA 2
  {
    id: 'alg2', slug: 'algebra-2', name: 'Algebra 2', order: 2,
    card: 'Explore advanced algebra, quadratic functions, polynomials, exponential relationships and mathematical modeling.',
    description: 'Build on Algebra 1 by exploring more advanced equations, functions, polynomials, and mathematical relationships.',
    intro: 'Explore Algebra 2: the functions engineers, scientists and coaches use to describe how things change.',
    sports: {
      mtb: {
        art: 'jump',
        cover: { src: 'assets/classes/algebra-2-cover.jpg', width: 768, height: 512,
          alt: 'Algebra 2 cover: a long row of mountain bikes hangs on a shuttle trailer on a gravel lot under a clear blue sky in Scotland, with the shuttle driver standing beside it, and the Mathlete MTB logo in the corner' },
        card: 'Explore advanced algebra, quadratic functions, polynomials, exponential relationships, and mathematical modeling through jump trajectories, suspension behavior, speed, and performance data.',
        intro: 'Explore Algebra 2 through jump trajectories, suspension, speed and performance data: the same functions engineers and coaches use to describe how bikes and riders behave.'
      },
      ski: {
        // The owner's own photo (assets/photos/Ski/carveLowVis.JPG), a skier carving out of thick fog, cropped to 3:2 with the Mathlete Ski logo top left over the trees (a soft shadow keeps it readable on the fog) (owner 2026-12-17). No credit line, since it's the owner's.
        cover: { src: 'assets/classes/ski-algebra-2-cover.jpg', width: 1200, height: 800,
          alt: 'Algebra 2 cover: in black and white, a skier leans into a carved turn on a groomed slope, almost lost in thick fog, with pine trees fading behind and the Mathlete Ski logo in the corner' },
        card: 'Explore advanced algebra, quadratic functions, polynomials, exponential relationships and modeling through jumps, snowpack, seasons, lift systems and race data.',
        description: 'Build on Algebra 1 through skiing: equations, functions, polynomials and the models that describe snow, lifts, jumps and racing.',
        intro: 'Explore Algebra 2 through jumps, snowpack, seasons and race data: the functions that describe how snow, skis and skiers change.'
      }
    },
    concepts: ['Functions', 'Quadratics', 'Polynomials', 'Rational functions', 'Logarithms', 'Sequences', 'Probability'],
    units: [
      { slug: 'equations-and-inequalities', title: 'Equations and Inequalities', topics: [
        T('solving-equations-and-modeling-constraints', 'Solving Equations and Modeling Constraints', 'Turn real constraints into equations and inequalities, solve them, check every candidate, and decide what the answer means.',
          'Race prep runs on constraints: sag inside a 25–30% window, a stage time to beat, a climb you can only measure from the side. Each one is an equation or inequality to solve.',
          ['model-with-equations: Translate a real situation into an equation or inequality', 'compound-inequalities: Solve compound inequalities and write them in interval notation', 'rational-inequalities: Solve a rational inequality using the sign of the variable',
           'check-solutions: Check a solution by substituting it into the original equation', 'interpret-solutions: Decide what a solution means in context, and whether it makes sense', 'domain-restrictions: Apply domain restrictions to a model', 'no-real-solution: Recognize when an equation has no real solution'],
          { prereq: ['alg1.multi-step-equations'] }),
        T('linear-equations-review', 'Linear Equations Review', 'Solve linear equations and inequalities fluently, including literal equations.',
          null,
          ['solve-linear: Solve multi-step linear equations', 'solve-linear-inequalities: Solve linear inequalities', 'rearrange-formulas: Rearrange formulas for a variable']),
        T('absolute-value-equations', 'Absolute Value Equations', 'Solve |ax + b| = c and related inequalities by splitting into cases.',
          'A tire pressure must be within 2 psi of 25: |p − 25| ≤ 2.',
          ['solve-abs-equations: Solve absolute value equations', 'solve-abs-inequalities: Solve absolute value inequalities', 'tolerance-problems: Model tolerances with absolute value']),
        T('complex-numbers', 'Complex Numbers', 'Work with i = √−1: add, subtract, multiply and divide complex numbers.',
          null,
          ['define-i: Simplify powers of i and square roots of negatives', 'complex-arithmetic: Add, subtract and multiply complex numbers', 'divide-complex: Divide complex numbers using conjugates']),
        T('radical-equations', 'Radical Equations', 'Solve equations with square roots and other radicals, checking for extraneous solutions.',
          null,
          ['isolate-and-square: Isolate the radical and raise both sides to a power', 'extraneous: Identify extraneous solutions', 'rational-exponents: Solve equations with rational exponents']),
        T('rational-equations', 'Rational Equations', 'Solve equations with variable denominators by clearing fractions.',
          'Two riders building a trail together: combined work rates lead to rational equations.',
          ['clear-denominators: Solve by multiplying by the least common denominator', 'excluded-values: Find excluded values and extraneous solutions', 'work-rate: Solve work-rate problems'])
      ] },
      { slug: 'functions', title: 'Functions', topics: [
        T('function-notation', 'Function Notation', 'Use and interpret f(x), including piecewise functions.',
          'Distance along a trail goes in, elevation comes out: E(d) is the trail’s elevation profile, and E(1.5) = 2500 is a sentence about the ride.',
          ['evaluate-functions: Evaluate functions, including piecewise functions', 'interpret-notation: Interpret function notation in context', 'piecewise: Write and graph piecewise functions',
           'input-output: Identify the input and output (independent and dependent variables) and decide whether a relation is a function', 'read-graphs-tables: Evaluate and interpret functions from graphs and tables', 'increasing-decreasing: Identify increasing and decreasing intervals, maximums and minimums']),
        T('domain-and-range', 'Domain and Range', 'Find domain and range for a variety of functions, using interval notation.',
          null,
          ['domain-restrictions: Find domain restrictions (division by zero, even roots)', 'range-from-graph: Find range from a graph', 'interval-notation: Use interval notation',
           'domain-in-context: Choose and interpret the domain and range of a real-world model']),
        T('transformations-of-functions', 'Transformations of Functions', 'Shift, stretch, compress and reflect graphs: y = a f(b(x − h)) + k.',
          'Moving a jump’s takeoff, or making it taller, transforms the same flight-path function.',
          ['shifts: Shift graphs vertically and horizontally', 'stretches-reflections: Stretch, compress and reflect graphs', 'describe-transformations: Describe a transformation from an equation']),
        T('inverse-functions', 'Inverse Functions', 'Find and graph inverses, and decide when a function has one.',
          'If speed is a function of gear, the inverse tells you which gear gives a target speed.',
          ['find-inverse: Find the inverse of a function', 'verify-inverse: Verify inverses by composition', 'one-to-one: Decide whether an inverse is a function',
           'horizontal-line-test: Use the horizontal line test', 'restrict-domain: Restrict a domain so a function has an inverse']),
        T('composite-functions', 'Composite Functions', 'Combine functions by composition, f(g(x)), and by arithmetic.',
          'Cadence → wheel speed → bike speed is a chain of functions: a composition.',
          ['compose: Evaluate and simplify composite functions', 'decompose: Write a function as a composition', 'operations-on-functions: Add, subtract, multiply and divide functions',
           'composition-order: Explain why the order of composition matters (units and meaning)'])
      ] },
      { slug: 'linear-systems-and-matrices', title: 'Linear Systems and Matrices', topics: [
        T('systems-of-equations', 'Systems of Equations', 'Solve and interpret systems of two equations, including nonlinear ones.',
          'How many berms and jumps can a trail crew build with exactly its crew hours and machine hours? Two resources, two equations, one build plan.',
          ['solve-two-variable: Solve two-variable systems by any method', 'linear-quadratic: Solve linear–quadratic systems', 'systems-of-inequalities: Graph systems of inequalities',
           'model-systems: Write a system of equations from a situation', 'graph-systems: Solve a system by graphing and read the intersection', 'substitution: Solve a system by substitution', 'elimination: Solve a system by elimination',
           'classify-systems: Decide whether a system has one solution, none or infinitely many', 'interpret-solution: Interpret and check a solution in context']),
        T('three-variable-systems', 'Three-Variable Systems', 'Solve systems of three linear equations in three unknowns.',
          'Add rock gardens and soil loads to the berm-and-jump plan: three features, three resources, three equations.',
          ['eliminate-to-two: Reduce a three-variable system to two variables', 'solve-three: Solve three-variable systems', 'model-three: Model situations with three unknowns',
           'augmented-matrix: Write a system as an augmented matrix', 'row-operations: Use row operations (Gaussian elimination) to solve a system']),
        T('matrix-operations', 'Matrix Operations', 'Add, subtract, scale and multiply matrices; find determinants and inverses of 2×2 matrices.',
          'One matrix product turns a park’s feature counts and resource prices into its total cost.',
          ['add-scale: Add, subtract and scale matrices', 'multiply-matrices: Multiply matrices', 'determinant-inverse: Find a 2×2 determinant and inverse',
           'dimensions: Identify matrix dimensions and when a product is defined']),
        T('applications-of-matrices', 'Applications of Matrices', 'Use matrices to organize data and solve systems.',
          'Write a whole park plan as AX = B and solve it with an inverse matrix.',
          ['matrix-equations: Solve systems with matrix equations', 'organize-data: Use matrices to organize and combine data', 'transformations-matrices: Represent transformations with matrices'])
      ] },
      { slug: 'quadratic-functions', title: 'Quadratic Functions', topics: [
        T('quadratic-graphs', 'Quadratic Graphs', 'Graph quadratics in standard, vertex and factored form, and connect each form to features.',
          'A jump’s flight path: the vertex is peak height, the x-intercepts are takeoff and landing.',
          ['graph-forms: Graph quadratics from standard, vertex and factored form', 'key-features: Identify vertex, axis, intercepts and direction', 'fit-quadratic: Write a quadratic from features or points',
           'recognize-quadratic: Recognize a quadratic relationship from a table, graph or rule', 'convert-forms: Convert between standard, vertex and factored form', 'transformations: Describe how a, h and k transform y = x²',
           'factor-zeros: Factor a quadratic and use the zero-product property', 'quadratic-models: Build and interpret quadratic models in context', 'domain-range: Find a quadratic model’s domain and range']),
        T('vertex-form', 'Vertex Form', 'y = a(x − h)² + k: read and use the vertex directly.',
          'Vertex form puts a jump’s peak height and where it happens right in the equation.',
          ['read-vertex-form: Read the vertex and direction from vertex form', 'write-vertex-form: Write a quadratic in vertex form', 'apply-vertex-form: Use vertex form to solve problems']),
        T('completing-the-square', 'Completing the Square', 'Rewrite quadratics in vertex form and solve equations by completing the square.',
          'Rewrite a jump’s equation so its peak height and where it happens are right there in the formula.',
          ['complete-square: Complete the square', 'convert-to-vertex: Convert standard form to vertex form', 'solve-by-completing: Solve equations by completing the square',
           'square-root-property: Solve equations using the square root property']),
        T('quadratic-formula', 'Quadratic Formula', 'Solve with the quadratic formula and connect it to completing the square.',
          'When does a rider land? Set the height equation equal to the landing height and solve.',
          ['use-formula: Solve with the quadratic formula', 'discriminant: Use the discriminant', 'projectile-landing: Solve projectile problems for time',
           'derive-formula: Explain how the quadratic formula comes from completing the square', 'interpret-solutions: Choose the solutions that make sense in context']),
        T('complex-solutions', 'Complex Solutions', 'Find and interpret complex solutions of quadratic equations.',
          'Ask when a jump reaches a height it never gets to: the equation still has solutions, they’re just complex.',
          ['complex-roots: Find complex solutions with the quadratic formula', 'conjugate-pairs: Recognize conjugate pairs', 'graph-meaning: Explain what complex roots mean for a graph'])
      ] },
      { slug: 'polynomial-functions', title: 'Polynomial Functions', topics: [
        T('polynomial-operations', 'Polynomial Operations', 'Add, subtract, multiply and divide polynomials, including long and synthetic division.',
          null,
          ['operate: Add, subtract and multiply polynomials', 'long-division: Divide polynomials using long division', 'synthetic-division: Use synthetic division',
           'expand-factored: Expand a factored polynomial into standard form']),
        T('polynomial-graphs', 'Polynomial Graphs', 'Sketch polynomial graphs from degree, leading coefficient, zeros and multiplicity.',
          'A pump track’s rollers and dips are a polynomial profile: the degree caps the turning points, and the zeros are where it crosses the reference line.',
          ['end-behavior: Determine end behavior', 'zeros-multiplicity: Use zeros and multiplicity to sketch graphs', 'turning-points: Find the maximum number of turning points',
           'identify-polynomial: Recognize polynomial functions', 'degree-leading: Identify the degree and leading coefficient', 'sign-intervals: Find where a polynomial is above or below zero',
           'polynomial-models: Interpret a polynomial model in context']),
        T('factoring-higher-degree-polynomials', 'Factoring Higher-Degree Polynomials', 'Factor cubics and quartics using grouping, patterns and known factors.',
          null,
          ['sum-difference-cubes: Factor sums and differences of cubes', 'quadratic-form: Factor polynomials in quadratic form', 'factor-with-known-root: Factor using a known root']),
        T('roots-and-zeros', 'Roots and Zeros', 'Find real and complex zeros; use the rational root theorem and the fundamental theorem of algebra.',
          null,
          ['rational-root-theorem: List possible rational roots', 'find-all-zeros: Find all zeros of a polynomial', 'fundamental-theorem: Use the fundamental theorem of algebra',
           'zeros-factors: Connect zeros and factors']),
        T('remainder-and-factor-theorems', 'Remainder and Factor Theorems', 'Use P(a) to find remainders and test factors.',
          null,
          ['remainder-theorem: Use the remainder theorem', 'factor-theorem: Use the factor theorem to test factors', 'build-polynomials: Write a polynomial from its zeros'])
      ] },
      { slug: 'rational-and-radical-functions', title: 'Rational and Radical Functions', topics: [
        T('rational-expressions', 'Rational Expressions', 'Simplify, multiply, divide, add and subtract rational expressions.',
          null,
          ['simplify-rational: Simplify rational expressions', 'multiply-divide: Multiply and divide rational expressions', 'add-subtract: Add and subtract with unlike denominators']),
        T('rational-equations-applications', 'Rational Equations', 'Solve rational equations and use them to model rates, averages and inverse variation.',
          'Average speed over an out-and-back ride (fast down, slow up) is a rational equation, not a simple average.',
          ['solve-rational-eq: Solve rational equations', 'inverse-variation: Model inverse variation', 'average-speed: Solve average-speed and rate problems',
           'rational-models: Model a situation with a rational function']),
        T('radical-functions', 'Radical Functions', 'Graph square-root and cube-root functions and their transformations.',
          null,
          ['graph-radicals: Graph square- and cube-root functions', 'radical-transformations: Transform radical graphs', 'radical-domain: Find domain and range of radical functions',
           'evaluate-radicals: Evaluate radical functions', 'rational-exponent-form: Convert between radical and rational exponent form', 'simplify-radicals: Simplify radical expressions',
           'radical-models: Interpret a radical model in context']),
        T('graphing-rational-functions', 'Graphing Rational Functions', 'Sketch rational functions using intercepts, asymptotes and holes.',
          'An enduro stage time T(v) = 8 + 360/v never drops below the 8-minute transition, however fast you ride: a horizontal asymptote.',
          ['intercepts-holes: Find intercepts and holes', 'sketch-rational: Sketch rational functions', 'reciprocal-transformations: Transform y = 1/x',
           'evaluate-rational: Evaluate and interpret rational functions', 'rational-domain: Find the algebraic and contextual domain of a rational function']),
        T('asymptotes', 'Asymptotes', 'Find vertical, horizontal and slant asymptotes and explain behavior near them.',
          null,
          ['vertical-asymptotes: Find vertical asymptotes', 'horizontal-asymptotes: Find horizontal asymptotes from degrees', 'slant-asymptotes: Find slant asymptotes'])
      ] },
      { slug: 'exponential-and-logarithmic-functions', title: 'Exponential and Logarithmic Functions', topics: [
        T('exponential-functions', 'Exponential Functions', 'Graph y = abˣ, including base e, and describe asymptotes and growth.',
          null,
          ['graph-exponentials: Graph exponential functions', 'base-e: Use the natural base e', 'exponential-transformations: Transform exponential graphs',
           'exp-domain-asymptote: Find the domain, range and asymptote of an exponential function', 'continuous-models: Use continuous models with base e']),
        T('exponential-growth-and-decay', 'Exponential Growth and Decay', 'Model growth and decay, including compound and continuous interest.',
          'A shock’s rebound peaks shrinking by the same fraction each cycle, or a race series’ entries growing each season.',
          ['growth-decay-models: Write growth and decay models', 'compound-interest: Use compound and continuous interest formulas', 'compare-models: Compare exponential and linear models',
           'growth-factor: Identify initial values and growth or decay factors', 'solve-for-time: Solve for time with logarithms']),
        T('logarithms', 'Logarithms', 'Understand logarithms as inverses of exponentials; convert between forms and evaluate.',
          null,
          ['log-exponential-forms: Convert between logarithmic and exponential form', 'evaluate-logs: Evaluate logarithms', 'graph-logs: Graph logarithmic functions',
           'natural-common-logs: Evaluate common and natural logarithms', 'log-inverse: Use logarithms as inverses of exponentials', 'log-domain: Find the domain of a logarithmic function']),
        T('logarithmic-properties', 'Logarithmic Properties', 'Use product, quotient and power properties and change of base.',
          null,
          ['expand-condense: Expand and condense logarithms', 'change-of-base: Use change of base', 'solve-exp-log: Solve exponential and logarithmic equations']),
        T('applications', 'Applications', 'Use exponential and logarithmic models: half-life, doubling time, pH, decibels.',
          null,
          ['doubling-half-life: Find doubling time and half-life', 'log-scales: Interpret logarithmic scales', 'model-data: Fit exponential models to data',
           'sound-level: Calculate sound intensity levels in decibels'])
      ] },
      { slug: 'sequences-and-series', title: 'Sequences and Series', topics: [
        T('arithmetic-sequences', 'Arithmetic Sequences', 'Sequences with a common difference: explicit and recursive rules.',
          'An e-bike battery that uses the same energy every lap of a loop drops by the same number of watt hours each time: an arithmetic sequence.',
          ['common-difference: Find the common difference and next terms', 'explicit-rule: Write the explicit rule aₙ = a₁ + (n − 1)d', 'recursive-rule: Write a recursive rule']),
        T('geometric-sequences', 'Geometric Sequences', 'Sequences with a common ratio.',
          'A battery that keeps the same percentage of its capacity every 100 charges fades as a geometric sequence.',
          ['common-ratio: Find the common ratio and next terms', 'geometric-rule: Write aₙ = a₁rⁿ⁻¹', 'arith-or-geom: Decide whether a sequence is arithmetic, geometric or neither',
           'recursive-geometric: Write a recursive rule for a geometric sequence']),
        T('series', 'Series', 'Add the terms of arithmetic and geometric sequences, including infinite geometric series.',
          'Adding up the energy a battery delivers over hundreds of charges is a series, and an infinite geometric series gives its theoretical ceiling.',
          ['arithmetic-series: Find sums of arithmetic series', 'geometric-series: Find sums of finite geometric series', 'infinite-geometric: Decide when an infinite geometric series converges, and find its sum']),
        T('summation-notation', 'Summation Notation', 'Read and write sums with sigma notation.',
          'Σ notation writes a fleet’s whole recharge total on one line.',
          ['read-sigma: Expand and evaluate sums in sigma notation', 'write-sigma: Write a series in sigma notation', 'sigma-properties: Use properties of sums'])
      ] },
      { slug: 'probability-and-statistics', title: 'Probability and Statistics', topics: [
        T('probability', 'Probability', 'Find probabilities of single and compound events, including independent events.',
          'What fraction of simulated stage attempts hit the target split, or were on a dry course, or both? The addition rule counts the overlap once.',
          ['basic-probability: Find theoretical and experimental probabilities', 'compound-events: Find probabilities of compound events', 'independent-events: Decide whether events are independent',
           'sample-spaces: Describe sample spaces, unions, intersections and complements', 'mutually-exclusive: Identify mutually exclusive events', 'addition-rule: Use the addition rule',
           'multiplication-rule: Use the multiplication rule for independent events']),
        T('conditional-probability', 'Conditional Probability', 'Find P(A | B) from tables and diagrams.',
          'Given a rider finished in the top 10, how likely were they on a lighter bike? Two-way tables answer it.',
          ['two-way-tables: Use two-way tables', 'conditional-formula: Use P(A | B) = P(A and B) / P(B)', 'interpret-conditional: Interpret conditional probabilities',
           'joint-marginal: Find joint and marginal relative frequencies']),
        T('combinations-and-permutations', 'Combinations and Permutations', 'Count arrangements and selections.',
          'How many podium orders are possible from 12 racers? How many ways to choose 3 trails from 8?',
          ['counting-principle: Use the fundamental counting principle', 'permutations: Count permutations', 'combinations: Count combinations']),
        T('statistical-analysis', 'Statistical Analysis', 'Use the normal distribution, sampling and margin of error to draw conclusions.',
          'Are your new tires really faster? Compare lap times with an eye on variation.',
          ['normal-distribution: Use the normal distribution and z-scores', 'sampling-methods: Evaluate sampling methods and bias', 'margin-of-error: Interpret margin of error',
           'center-spread: Compare center and spread with mean, median, range, IQR and standard deviation', 'empirical-rule: Apply the empirical rule', 'percentiles: Find and interpret percentiles',
           'populations-samples: Distinguish populations and samples, and estimate proportions', 'sampling-distributions: Describe sampling distributions and standard error',
           'study-design: Distinguish surveys, observational studies and randomized experiments', 'randomization-tests: Use a randomization simulation to judge statistical significance',
           'evaluate-claims: Evaluate statistical claims, including causation'])
      ] }
    ]
  },

  // ======================================================== GEOMETRY
  {
    id: 'geo', slug: 'geometry', name: 'Geometry', order: 3,
    card: 'Explore angles, triangles, circles, transformations, area, volume and spatial reasoning.',
    description: 'Discover how geometry explains shapes, angles, distances and three-dimensional objects, from first definitions to proof.',
    intro: 'Explore Geometry: angles, triangles and circles, and the reasoning that proves what is true about them.',
    sports: {
      mtb: {
        art: 'frame',
        cover: { src: 'assets/classes/geometry-cover.jpg', width: 1200, height: 1029,
          alt: 'Geometry cover: a mountain bike in front of a dirt jump, with triangle ABC drawn on its frame and a 64° head angle marked, beside the topics angles and triangles, circles, area and volume, and proofs' },
        card: 'Explore angles, triangles, circles, transformations, area, volume, and spatial reasoning through bike design, trail construction, jump shapes, and mountain bike geometry.',
        description: 'Discover how geometry explains mountain bike design, trail construction, angles, jumps, distances, and three-dimensional objects.',
        intro: 'Explore Geometry through bike frames, wheels, berms and jumps. Angles, triangles and circles are in every part of the bike and every feature on the trail.'
      },
      ski: {
        card: 'Explore angles, triangles, circles, transformations, area, volume and spatial reasoning through ski design, slope angles, trail maps and terrain-park features.',
        description: 'Discover how geometry explains ski shapes, slope angles, carved turns, trail maps, halfpipes and the shape of the mountain itself.',
        intro: 'Explore Geometry through skis, slopes and terrain parks. Angles, triangles and circles are in every turn, every trail map and every feature on the hill.'
      }
    },
    concepts: ['Angles', 'Proof', 'Triangles', 'Transformations', 'Similarity', 'Circles', 'Area and volume'],
    units: [
      { slug: 'foundations-of-geometry', title: 'Foundations of Geometry', topics: [
        T('points-lines-and-planes', 'Points, Lines, and Planes', 'Use the undefined terms of geometry and the notation for naming figures.',
          null,
          ['name-figures: Name points, lines, rays, segments and planes', 'intersections: Describe intersections of lines and planes', 'postulates: Use basic postulates about points, lines and planes']),
        T('segments-and-angles', 'Segments and Angles', 'Measure and construct segments and angles; use the segment and angle addition postulates.',
          'Head-tube and seat-tube angles are the first numbers on any bike geometry chart.',
          ['segment-addition: Use the segment addition postulate', 'measure-angles: Measure and classify angles', 'angle-addition: Use the angle addition postulate']),
        T('angle-relationships', 'Angle Relationships', 'Complementary, supplementary, vertical and linear-pair angles.',
          'A slacker head angle changes the angle between fork and ground: supplementary angles at work.',
          ['complementary-supplementary: Use complementary and supplementary angles', 'vertical-angles: Use vertical angles', 'solve-angle-equations: Write and solve equations from angle relationships']),
        T('parallel-and-perpendicular-lines', 'Parallel and Perpendicular Lines', 'Angles formed by a transversal, and conditions that make lines parallel or perpendicular.',
          null,
          ['transversal-angles: Name and use angle pairs formed by a transversal', 'prove-parallel: Use angle pairs to show lines are parallel', 'perpendicular: Use properties of perpendicular lines'])
      ] },
      { slug: 'reasoning-and-proof', title: 'Reasoning and Proof', topics: [
        T('logical-reasoning', 'Logical Reasoning', 'Inductive and deductive reasoning, and counterexamples.',
          'Six frames pass the alignment gauge with straight dropouts. Does the seventh? Only a counterexample, or a rule, can tell you.',
          ['inductive: Make conjectures by inductive reasoning', 'counterexamples: Disprove a conjecture with a counterexample', 'deductive: Draw conclusions by deductive reasoning']),
        T('conditional-statements', 'Conditional Statements', 'If-then statements, their converse, inverse and contrapositive, and biconditionals.',
          'A frame alignment gauge’s instructions are if-then rules: if there’s a gap at the seat tube, the rear triangle is right of center.',
          ['if-then: Write statements in if-then form', 'related-conditionals: Write converse, inverse and contrapositive', 'truth-values: Decide whether statements are true']),
        T('geometric-proofs', 'Geometric Proofs', 'Write two-column and paragraph proofs using definitions, postulates and theorems.',
          'Half the hub width either side of the bike’s center line: a short proof behind every frame inspection.',
          ['properties-of-equality: Use properties of equality and congruence', 'two-column: Write two-column proofs', 'paragraph-proofs: Write paragraph proofs']),
        T('congruence-statements', 'Congruence Statements', 'Write congruence statements and use corresponding parts.',
          'A frame’s left and right rear triangles should be mirror images: congruent, part for part.',
          ['write-congruence: Write congruence statements', 'corresponding-parts: Identify corresponding parts', 'cpctc: Use CPCTC in proofs'])
      ] },
      { slug: 'triangles', title: 'Triangles', topics: [
        T('triangle-classification', 'Triangle Classification', 'Classify triangles by sides and by angles.',
          'A bike’s main frame is two triangles: the front triangle and the rear triangle.',
          ['by-sides: Classify triangles by sides', 'by-angles: Classify triangles by angles', 'triangle-inequality: Use the triangle inequality']),
        T('triangle-angle-relationships', 'Triangle Angle Relationships', 'Angle sum and exterior angle theorems.',
          'Knowing two angles of a frame’s front triangle fixes the third.',
          ['angle-sum: Use the triangle angle sum theorem', 'exterior-angle: Use the exterior angle theorem', 'isosceles-angles: Use base angles of isosceles triangles']),
        T('triangle-congruence', 'Triangle Congruence', 'Prove triangles congruent with SSS, SAS, ASA, AAS and HL.',
          null,
          ['congruence-criteria: Choose SSS, SAS, ASA, AAS or HL', 'prove-congruent: Prove triangles congruent', 'use-congruence: Use congruent triangles to find measures']),
        T('similar-triangles', 'Similar Triangles', 'Prove triangles similar (AA, SAS~, SSS~) and use proportions.',
          'Measure a tall tree for a trail feature using shadows and similar triangles.',
          ['similarity-criteria: Prove triangles similar', 'proportions: Use proportional sides to find lengths', 'indirect-measurement: Solve indirect-measurement problems']),
        T('pythagorean-theorem', 'Pythagorean Theorem', 'a² + b² = c² for right triangles, and its converse.',
          'A trail’s length along the surface is the hypotenuse of its rise and run.',
          ['find-sides: Find a missing side of a right triangle', 'converse: Use the converse to test for right triangles', 'pythagorean-applications: Solve distance and length problems']),
        T('special-right-triangles', 'Special Right Triangles', '45-45-90 and 30-60-90 triangles and their side ratios.',
          null,
          ['forty-five: Use 45-45-90 ratios', 'thirty-sixty: Use 30-60-90 ratios', 'special-applications: Solve problems with special right triangles'])
      ] },
      { slug: 'quadrilaterals-and-polygons', title: 'Quadrilaterals and Polygons', topics: [
        T('properties-of-quadrilaterals', 'Properties of Quadrilaterals', 'Classify quadrilaterals and use their properties.',
          null,
          ['classify-quadrilaterals: Classify quadrilaterals', 'quadrilateral-hierarchy: Explain how quadrilateral types are related', 'trapezoids-kites: Use properties of trapezoids and kites']),
        T('parallelograms', 'Parallelograms', 'Properties of parallelograms and ways to prove a quadrilateral is one.',
          'A four-bar suspension linkage moves through a series of quadrilaterals.',
          ['parallelogram-properties: Use sides, angles and diagonals of parallelograms', 'prove-parallelogram: Prove a quadrilateral is a parallelogram', 'coordinate-parallelograms: Check parallelograms on a coordinate grid']),
        T('rectangles-and-rhombuses', 'Rectangles and Rhombuses', 'Special parallelograms: rectangles, rhombuses and squares.',
          null,
          ['rectangle-properties: Use properties of rectangles', 'rhombus-properties: Use properties of rhombuses', 'square-properties: Use properties of squares']),
        T('regular-polygons', 'Regular Polygons', 'Name polygons and find measures in regular polygons.',
          'A chainring’s teeth sit at the corners of a regular polygon.',
          ['name-polygons: Name and classify polygons', 'regular-angle-measures: Find angle measures in regular polygons', 'regular-area: Find the area of regular polygons']),
        T('interior-and-exterior-angles', 'Interior and Exterior Angles', 'Polygon angle-sum theorems.',
          null,
          ['interior-sum: Use (n − 2) × 180°', 'exterior-sum: Use the 360° exterior angle sum', 'find-n: Find the number of sides from an angle measure'])
      ] },
      { slug: 'transformations', title: 'Transformations', topics: [
        T('translations', 'Translations', 'Slide figures with vectors and coordinate rules.',
          null,
          ['translate: Translate figures on a grid', 'translation-rules: Write translation rules', 'vector-notation: Describe translations with vectors']),
        T('reflections', 'Reflections', 'Reflect figures over lines, including the axes and y = x.',
          null,
          ['reflect: Reflect figures over a line', 'reflection-rules: Use coordinate rules for reflections', 'compose-reflections: Compose reflections']),
        T('rotations', 'Rotations', 'Rotate figures about a point.',
          'A wheel turning, a crank arm sweeping round: rotations about a center.',
          ['rotate: Rotate figures about the origin', 'rotation-rules: Use rules for 90°, 180° and 270° rotations', 'rotational-symmetry: Find rotational symmetry']),
        T('dilations', 'Dilations', 'Enlarge or reduce figures by a scale factor from a center.',
          null,
          ['dilate: Dilate figures by a scale factor', 'scale-factor: Find a scale factor', 'dilation-properties: Explain what dilations preserve']),
        T('symmetry', 'Symmetry', 'Line and rotational symmetry.',
          null,
          ['line-symmetry: Find lines of symmetry', 'rotational-order: Find the order of rotational symmetry', 'symmetry-in-design: Use symmetry in design'])
      ] },
      { slug: 'similarity-and-scale', title: 'Similarity and Scale', topics: [
        T('scale-factors', 'Scale Factors', 'Use scale factors to relate similar figures and their perimeters, areas and volumes.',
          null,
          ['find-scale-factor: Find and use a scale factor', 'perimeter-area-ratios: Use ratios of perimeters and areas', 'volume-ratios: Use ratios of volumes']),
        T('proportional-reasoning', 'Proportional Reasoning', 'Set up and solve proportions in geometric situations.',
          null,
          ['set-up-proportions: Set up proportions', 'side-splitter: Use the triangle proportionality theorem', 'proportion-applications: Solve real-world proportion problems']),
        T('similar-figures', 'Similar Figures', 'Decide whether figures are similar and find missing measures.',
          null,
          ['test-similarity: Decide whether figures are similar', 'missing-measures: Find missing sides and angles', 'similarity-transformations: Describe similarity transformations']),
        T('scale-drawings', 'Scale Drawings', 'Read and make scale drawings and maps.',
          'A trail map at 1:24,000: measure on the map, work out the real distance.',
          ['read-scale: Use a scale to find real lengths', 'make-scale-drawing: Make a scale drawing', 'map-distances: Find distances on maps'])
      ] },
      { slug: 'circles', title: 'Circles', topics: [
        T('circumference', 'Circumference', 'C = πd: the distance around a circle.',
          'One turn of a 29-inch wheel rolls the bike about π × 29 inches forward.',
          ['find-circumference: Find circumference from radius or diameter', 'find-radius: Find radius from circumference', 'rolling-distance: Solve rolling-distance problems']),
        T('area-of-circles', 'Area of Circles', 'A = πr² and areas of sectors.',
          null,
          ['circle-area: Find the area of a circle', 'sector-area: Find the area of a sector', 'composite-circles: Find areas of shapes made with circles']),
        T('arc-length', 'Arc Length', 'Find the length of part of a circle from its central angle.',
          'The distance a crank pedal travels through a quarter turn is an arc length.',
          ['arc-length-degrees: Find arc length from a central angle in degrees', 'arc-measure: Find arc measures', 'arc-applications: Solve arc-length problems']),
        T('central-and-inscribed-angles', 'Central and Inscribed Angles', 'Relationships between central angles, inscribed angles and their arcs.',
          null,
          ['central-angles: Use central angles and arcs', 'inscribed-angles: Use the inscribed angle theorem', 'inscribed-polygons: Use inscribed quadrilaterals and triangles']),
        T('tangents-and-secants', 'Tangents and Secants', 'Properties of tangent lines and angles and segments formed by secants.',
          'A chain leaves the chainring along a tangent line.',
          ['tangent-properties: Use tangent–radius perpendicularity', 'tangent-segments: Use congruent tangent segments', 'secant-angles-segments: Use angle and segment relationships for secants'])
      ] },
      { slug: 'area-and-volume', title: 'Area and Volume', topics: [
        T('area-of-two-dimensional-figures', 'Area of Two-Dimensional Figures', 'Areas of triangles, quadrilaterals and other polygons.',
          'Slice a hillside trail straight across and the dirt a crew digs out is a triangle. Its area starts every drainage plan.',
          ['polygon-areas: Find areas of triangles and quadrilaterals', 'area-formulas: Choose and apply area formulas', 'area-on-grid: Find areas on a coordinate grid']),
        T('surface-area', 'Surface Area', 'Surface areas of prisms, cylinders, pyramids, cones and spheres.',
          'How much fabric wraps a culvert pipe? Unroll the pipe: it’s a rectangle as wide as the pipe is round.',
          ['prisms-cylinders: Find surface areas of prisms and cylinders', 'pyramids-cones: Find surface areas of pyramids and cones', 'spheres: Find surface areas of spheres']),
        T('volume', 'Volume', 'Volumes of prisms, cylinders, pyramids, cones and spheres.',
          'A culvert, a gravel pile and a rock in a spillway: a cylinder, a cone and a sphere, and each volume tells a trail crew how much to haul.',
          ['prism-cylinder-volume: Find volumes of prisms and cylinders', 'pyramid-cone-volume: Find volumes of pyramids and cones', 'sphere-volume: Find volumes of spheres']),
        T('composite-figures', 'Composite Figures', 'Break complicated shapes and solids into simpler ones.',
          'The dirt that goes back around a culvert is the trench minus the pipe: a composite you find by subtracting.',
          ['decompose-2d: Find areas of composite figures', 'decompose-3d: Find volumes of composite solids', 'subtract-regions: Subtract regions to find areas and volumes']),
        T('three-dimensional-geometry', 'Three-Dimensional Geometry', 'Cross-sections, nets and solids of revolution.',
          'The Forest Service’s standard trail drawings are cross-sections: slice a trail, or a culvert, and read its shape.',
          ['cross-sections: Describe cross-sections of solids', 'nets: Match nets to solids', 'solids-of-revolution: Identify solids of revolution'])
      ] },
      { slug: 'coordinate-geometry', title: 'Coordinate Geometry', topics: [
        T('distance-formula', 'Distance Formula', 'd = √((x₂ − x₁)² + (y₂ − y₁)²), the Pythagorean theorem on a grid.',
          'Straight-line distance between two points on a trail map grid.',
          ['use-distance: Find the distance between two points', 'distance-and-pythagoras: Connect the distance formula to the Pythagorean theorem', 'perimeter-on-grid: Find perimeters on a grid']),
        T('midpoint-formula', 'Midpoint Formula', 'The midpoint of a segment and finding an endpoint from a midpoint.',
          'Race rules put an arrow 10 m before and 10 m after each junction, so on a straight the junction is their midpoint.',
          ['find-midpoint: Find the midpoint of a segment', 'find-endpoint: Find an endpoint from a midpoint', 'midpoint-applications: Use midpoints in problems']),
        T('slope-review', 'Slope Review', 'Slope from two points, and slopes of parallel and perpendicular lines.',
          'Trail grade is slope: rise over run.',
          ['calculate-slope: Calculate slope from two points', 'parallel-perpendicular-slopes: Use slopes of parallel and perpendicular lines', 'classify-with-slope: Classify figures using slope'],
          { prereq: ['alg1.slope-and-rate-of-change'] }),
        T('equations-of-lines', 'Equations of Lines', 'Write equations of lines, including parallel and perpendicular lines.',
          'A spectator crossing drawn straight across a race course is a perpendicular line, and it has an equation on the map.',
          ['write-line-equations: Write equations in slope-intercept and point-slope form', 'parallel-perpendicular-lines: Write equations of parallel and perpendicular lines', 'perpendicular-bisectors: Find perpendicular bisectors']),
        T('coordinate-proofs', 'Coordinate Proofs', 'Prove geometric properties with coordinates.',
          'Four stakes mark a race’s start box. Their coordinates can prove it’s a rectangle big enough for the rules.',
          ['place-figures: Place figures on a coordinate plane', 'prove-with-coordinates: Prove properties using distance, midpoint and slope', 'classify-on-grid: Classify triangles and quadrilaterals on a grid'])
      ] }
    ]
  },

  // ======================================================== PRECALCULUS
  {
    id: 'precalc', slug: 'precalculus', name: 'Precalculus', order: 4,
    card: 'Explore advanced functions, trigonometry, periodic behavior, vectors and mathematical modeling.',
    description: 'Explore advanced mathematical relationships, trigonometry, functions and mathematical modeling, in preparation for calculus.',
    intro: 'Explore Precalculus: rotation is trigonometry, motion is a vector, and change over time is a function.',
    sports: {
      mtb: {
        art: 'wheel',
        cover: { src: 'assets/classes/precalculus-cover.jpg', width: 1200, height: 675,
          alt: 'Pre-Calculus cover: a mountain bike wheel in dry grass, with a unit-circle triangle drawn from the hub showing angle θ, cos θ, sin θ and the point (cos θ, sin θ), beside the topics functions, trigonometry, the unit circle, and sequences and series' },
        card: 'Explore advanced functions, trigonometry, periodic behavior, vectors, and mathematical modeling through jumps, trail profiles, rotational movement, and mountain biking physics.',
        description: 'Explore advanced mathematical relationships, trigonometry, functions, and mathematical modeling through the physics and geometry of mountain biking.',
        intro: 'Explore Precalculus through jumps, wheels and trail profiles: rotation is trigonometry, speed off a lip is a vector, and a rolling wheel traces a parametric curve.'
      },
      ski: {
        card: 'Explore advanced functions, trigonometry, periodic behavior, vectors and modeling through turns, slope angles, daylight and seasons, and the motion of a skier.',
        description: 'Explore advanced mathematical relationships, trigonometry, functions and modeling through the geometry and motion of skiing.',
        intro: 'Explore Precalculus through turns, slopes and seasons: a slope angle is trigonometry, a skier’s velocity is a vector, and daylight through the winter is a periodic function.'
      }
    },
    concepts: ['Functions', 'Trigonometry', 'Periodic functions', 'Vectors', 'Parametric equations', 'Polar', 'Limits'],
    units: [
      { slug: 'advanced-functions', title: 'Advanced Functions', topics: [
        T('function-transformations', 'Function Transformations', 'Combine shifts, stretches and reflections of any parent function.',
          null,
          ['parent-functions: Recognize the parent functions', 'combined-transformations: Apply combinations of transformations', 'transformation-from-graph: Write a transformed function from a graph']),
        T('polynomial-functions', 'Polynomial Functions', 'Review polynomial functions, their graphs and modeling uses.',
          null,
          ['polynomial-review: Identify degree, leading coefficient and zeros', 'polynomial-models: Model data with polynomial functions', 'polynomial-inequalities: Solve polynomial inequalities']),
        T('rational-functions-overview', 'Rational Functions', 'Recognize rational functions and their domains as a family of functions.',
          null,
          ['identify-rational: Identify rational functions', 'rational-domain: Find domains of rational functions', 'rational-models: Use rational functions in models']),
        T('inverse-functions', 'Inverse Functions', 'Find inverses, restrict domains, and connect graphs by reflection in y = x.',
          null,
          ['inverse-algebra: Find inverses algebraically', 'restrict-domain: Restrict a domain so an inverse exists', 'inverse-graphs: Graph inverses']),
        T('composition-of-functions', 'Composition of Functions', 'Compose and decompose functions, with domains.',
          'Pedal cadence → wheel rpm → ground speed: each step is a function, the whole is a composition.',
          ['compose-functions: Compose functions and find the domain', 'decompose-functions: Decompose functions', 'chain-of-models: Build chained real-world models'])
      ] },
      { slug: 'polynomial-and-rational-functions', title: 'Polynomial and Rational Functions', topics: [
        T('polynomial-behavior', 'Polynomial Behavior', 'Increasing and decreasing intervals, local extrema and turning points.',
          null,
          ['intervals: Find increasing and decreasing intervals', 'local-extrema: Estimate local maxima and minima', 'sketch-polynomials: Sketch polynomial functions']),
        T('roots-and-zeros', 'Roots and Zeros', 'Find all zeros, real and complex, and use them to factor.',
          null,
          ['all-zeros: Find all zeros of a polynomial', 'complex-zeros: Find complex zeros and conjugate pairs', 'zeros-to-factors: Write a polynomial in factored form']),
        T('end-behavior', 'End Behavior', 'Describe what a function does as x → ±∞.',
          null,
          ['polynomial-end: Describe polynomial end behavior', 'rational-end: Describe rational end behavior', 'limit-notation: Write end behavior with limit notation']),
        T('rational-functions-graphing', 'Rational Functions', 'Analyze and graph rational functions fully.',
          null,
          ['analyze-rational: Find intercepts, holes and asymptotes', 'graph-rational: Graph rational functions', 'rational-inequalities: Solve rational inequalities']),
        T('asymptotes', 'Asymptotes', 'Vertical, horizontal and oblique asymptotes, and behavior near them.',
          null,
          ['find-asymptotes: Find all asymptotes', 'behavior-near: Describe behavior near a vertical asymptote', 'cross-horizontal: Decide whether a graph crosses its horizontal asymptote'])
      ] },
      { slug: 'exponential-and-logarithmic-functions', title: 'Exponential and Logarithmic Functions', topics: [
        T('exponential-models', 'Exponential Models', 'Build and use exponential models, including continuous growth.',
          null,
          ['build-exponential: Build exponential models from data', 'continuous-growth: Use continuous growth models', 'interpret-parameters: Interpret parameters in context']),
        T('logarithmic-models', 'Logarithmic Models', 'Use logarithmic functions to model and linearize data.',
          null,
          ['log-models: Build logarithmic models', 'linearize: Linearize exponential data with logarithms', 'log-scales: Work with logarithmic scales']),
        T('logarithmic-properties', 'Logarithmic Properties', 'Use log properties to solve equations.',
          null,
          ['log-properties: Apply product, quotient and power properties', 'solve-exponential: Solve exponential equations', 'solve-logarithmic: Solve logarithmic equations']),
        T('applications', 'Applications', 'Apply exponential and logarithmic models to growth, decay and cooling.',
          null,
          ['growth-decay: Solve growth and decay problems', 'newtons-cooling: Use Newton’s law of cooling', 'logistic: Interpret logistic growth'])
      ] },
      { slug: 'trigonometry', title: 'Trigonometry', topics: [
        T('degrees-and-radians', 'Degrees and Radians', 'Measure angles in radians and convert between units.',
          'A wheel turning one radian rolls forward exactly one radius.',
          ['convert-units: Convert between degrees and radians', 'arc-length-radians: Use s = rθ', 'angular-speed: Find angular and linear speed']),
        T('unit-circle', 'Unit Circle', 'Define sine and cosine as coordinates on the unit circle.',
          'Follow a valve stem as the wheel turns: its height traces sine.',
          ['unit-circle-values: Find exact values on the unit circle', 'reference-angles: Use reference angles', 'signs-by-quadrant: Determine signs by quadrant']),
        T('sine-cosine-and-tangent', 'Sine, Cosine, and Tangent', 'The six trigonometric functions of any angle.',
          null,
          ['six-functions: Evaluate all six trigonometric functions', 'exact-values: Find exact values for special angles', 'calculator-values: Use a calculator in degree and radian mode']),
        T('right-triangle-trigonometry', 'Right Triangle Trigonometry', 'SOH-CAH-TOA: find sides and angles of right triangles.',
          'The angle of a trail with a 20% grade is tan⁻¹(0.20) ≈ 11.3°.',
          ['soh-cah-toa: Find missing sides with trig ratios', 'inverse-trig-angles: Find angles with inverse trig', 'elevation-depression: Solve angle of elevation and depression problems']),
        T('trigonometric-identities', 'Trigonometric Identities', 'Prove and use fundamental identities.',
          null,
          ['pythagorean-identities: Use Pythagorean identities', 'sum-difference: Use sum and difference formulas', 'double-angle: Use double-angle formulas'])
      ] },
      { slug: 'trigonometric-functions', title: 'Trigonometric Functions', topics: [
        T('graphing-sine-and-cosine', 'Graphing Sine and Cosine', 'Graph y = a sin(b(x − h)) + k and y = a cos(b(x − h)) + k.',
          'A pedal’s height above the ground as you ride is a sine curve.',
          ['graph-sin-cos: Graph sine and cosine', 'key-points: Use key points to sketch a period', 'write-from-graph: Write an equation from a graph']),
        T('periodic-functions', 'Periodic Functions', 'Recognize and model repeating behavior.',
          'Bumps in a rhythm section repeat at a regular spacing: a periodic profile.',
          ['identify-periodic: Identify periodic functions', 'model-periodic: Model periodic data', 'other-trig-graphs: Graph tangent and the reciprocal functions']),
        T('amplitude-and-period', 'Amplitude and Period', 'Find and interpret amplitude and period.',
          'Cadence sets the period of the pedal’s height; crank length sets its amplitude.',
          ['amplitude: Find and interpret amplitude', 'period: Find and interpret period', 'frequency: Relate period and frequency']),
        T('phase-shifts', 'Phase Shifts', 'Horizontal and vertical shifts of trig graphs.',
          'Left and right pedals are the same curve shifted by half a turn.',
          ['phase-shift: Find phase shift', 'midline: Find the midline', 'combine-shifts: Graph with combined shifts']),
        T('inverse-trigonometric-functions', 'Inverse Trigonometric Functions', 'Evaluate and graph inverse sine, cosine and tangent with restricted domains.',
          null,
          ['evaluate-inverse: Evaluate inverse trig functions', 'restricted-domains: Explain the restricted domains', 'solve-trig-equations: Solve trigonometric equations'])
      ] },
      { slug: 'trigonometric-applications', title: 'Trigonometric Applications', topics: [
        T('law-of-sines', 'Law of Sines', 'Solve non-right triangles with a/sin A = b/sin B = c/sin C, including the ambiguous case.',
          null,
          ['law-of-sines: Use the law of sines', 'ambiguous-case: Handle the ambiguous SSA case', 'sines-applications: Solve applied problems']),
        T('law-of-cosines', 'Law of Cosines', 'c² = a² + b² − 2ab cos C for any triangle.',
          'Find a bike’s wheelbase from its chainstay, front-center and the angle between them.',
          ['law-of-cosines: Use the law of cosines', 'find-angles-sss: Find angles from three sides', 'triangle-area-trig: Find triangle area with ½ab sin C']),
        T('solving-triangles', 'Solving Triangles', 'Choose the right tool to find every side and angle.',
          null,
          ['choose-law: Choose between right-triangle trig, sines and cosines', 'solve-completely: Solve triangles completely', 'check-reasonableness: Check that a solution is reasonable']),
        T('bearings-and-angles', 'Bearings and Angles', 'Navigation with bearings.',
          'Navigate between trail junctions using compass bearings and distances.',
          ['read-bearings: Read and write bearings', 'bearing-triangles: Solve bearing problems with triangles', 'navigation: Plan a route with bearings']),
        T('applications-of-trigonometry', 'Applications of Trigonometry', 'Heights, distances and angles in real situations.',
          'Measure a jump’s face angle and height with a phone and trigonometry.',
          ['heights-distances: Find heights and distances', 'angle-problems: Solve multi-step angle problems', 'model-with-trig: Choose a trig model for a situation'])
      ] },
      { slug: 'vectors', title: 'Vectors', topics: [
        T('vector-components', 'Vector Components', 'Break a vector into horizontal and vertical parts.',
          'A rider leaving a lip at 25 km/h and 35° splits into forward speed and upward speed.',
          ['components: Find horizontal and vertical components', 'component-form: Write vectors in component form', 'components-in-context: Interpret components in context']),
        T('vector-magnitude', 'Vector Magnitude', 'Find the length and direction of a vector.',
          null,
          ['magnitude: Find magnitude', 'direction-angle: Find direction angle', 'unit-vectors: Find unit vectors']),
        T('vector-addition', 'Vector Addition', 'Add and subtract vectors graphically and with components.',
          null,
          ['add-graphically: Add vectors graphically', 'add-components: Add vectors with components', 'resultant: Find a resultant']),
        T('direction-and-velocity', 'Direction and Velocity', 'Use vectors for velocity and force problems.',
          'Wind and rider speed combine into one ground velocity: a vector sum.',
          ['velocity-vectors: Solve velocity problems', 'force-vectors: Solve force problems', 'dot-product: Use the dot product to find angles'])
      ] },
      { slug: 'parametric-and-polar-functions', title: 'Parametric and Polar Functions', topics: [
        T('parametric-equations', 'Parametric Equations', 'Describe motion with x(t) and y(t).',
          'A rider’s position in the air: x(t) = v cos θ · t, y(t) = h + v sin θ · t − 16t² (feet, seconds).',
          ['write-parametric: Write parametric equations for motion', 'eliminate-parameter: Eliminate the parameter', 'projectile-parametric: Model projectile motion parametrically']),
        T('parametric-graphs', 'Parametric Graphs', 'Graph parametric curves and read direction and timing.',
          'A point on a rolling tire traces a cycloid, a classic parametric curve.',
          ['graph-parametric: Graph parametric curves', 'orientation: Show direction of motion', 'cycloid: Describe the cycloid']),
        T('polar-coordinates', 'Polar Coordinates', 'Locate points with (r, θ) and convert to and from rectangular form.',
          null,
          ['plot-polar: Plot points in polar coordinates', 'convert-points: Convert points between polar and rectangular', 'convert-equations: Convert equations between forms']),
        T('polar-graphs', 'Polar Graphs', 'Graph circles, roses, cardioids and spirals.',
          null,
          ['graph-polar: Graph polar equations', 'polar-families: Recognize roses, limaçons and cardioids', 'polar-symmetry: Use symmetry to graph'])
      ] },
      { slug: 'sequences-series-and-limits', title: 'Sequences, Series, and Limits', topics: [
        T('arithmetic-and-geometric-sequences', 'Arithmetic and Geometric Sequences', 'Rules, terms and recursive definitions.',
          null,
          ['sequence-rules: Write explicit and recursive rules', 'identify-type: Identify the type of sequence', 'sequence-models: Model with sequences']),
        T('series', 'Series', 'Sums of finite and infinite series; sigma notation.',
          null,
          ['finite-sums: Find finite sums', 'infinite-geometric: Find infinite geometric sums', 'sigma: Use sigma notation']),
        T('mathematical-limits', 'Mathematical Limits', 'What value a function approaches; one-sided limits and limits at infinity.',
          'Average speed over a shorter and shorter stretch approaches your speed at one instant.',
          ['estimate-limits: Estimate limits from tables and graphs', 'one-sided: Find one-sided limits', 'limits-at-infinity: Find limits at infinity']),
        T('introduction-to-calculus-concepts', 'Introduction to Calculus Concepts', 'Instantaneous rate of change and area under a curve.',
          'Speed is the rate of change of distance; distance is the area under a speed–time graph.',
          ['instantaneous-rate: Estimate instantaneous rate of change', 'tangent-lines: Interpret the slope of a tangent line', 'area-under-curve: Estimate area under a curve'])
      ] }
    ]
  }
];
