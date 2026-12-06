/* Claude's project ideas. One entry per project; the Projects page and chapter pages read this.
   Fields: id, chapter, section ("2.1" or "capstone"), title, time, materials, skills,
   parts: [{h, steps: [...]}], formula (optional), explain, mastery: [...], stretch (optional),
   submit (capstone), rubric (capstone). */
window.PROJECTS = [
{
  id: "ch2-2-1", chapter: 2, section: "2.1",
  title: "Map your home on a coordinate plane",
  time: "1.5 to 2 hrs",
  materials: "Tape measure, graph paper, ruler, pencil, Desmos.",
  skills: "Plotting ordered pairs in all four quadrants, the distance formula, the midpoint formula, graphing an equation by plotting points, finding x- and y-intercepts.",
  parts: [
    { h: "Part A: Build the map (30 min)", steps: [
      "Pick one room. Choose a spot near the middle as the origin (0, 0), such as a rug corner or table leg. Choose which wall direction is +x and which is +y.",
      "Measure 8 to 10 objects (door, bed corners, lamp, window edges, outlets) from the origin, in feet or inches. Objects behind or left of the origin get negative coordinates, so make sure you land something in <b>every quadrant</b>.",
      "Plot them on graph paper with a scale (for example, 1 square = 1 ft). Label each point with its name and coordinates."
    ] },
    { h: "Part B: Distances and midpoints (30 min)", steps: [
      "Pick 4 pairs of objects. Use the distance formula to predict the straight-line distance between each pair.",
      "Measure the real distance with the tape measure. Record predicted, measured, and percent difference in a table.",
      "Find the midpoint between 2 pairs with the midpoint formula. Go stand at (or put a coin on) that spot, and measure to confirm it really is halfway."
    ] },
    { h: "Part C: A path through the room (30 min)", steps: [
      "Write an equation for a straight path across your room, such as y = 0.5x − 2. Make a table of at least 5 points and graph it on your map.",
      "Find its x- and y-intercepts by hand (set y = 0, then x = 0). Tape a piece of string along the line on the floor and check which objects it passes near.",
      "Repeat with one curved path, such as y = x² − 4 or y = |x| − 3, plotting at least 7 points."
    ] }
  ],
  formula: "d = √((x₂ − x₁)² + (y₂ − y₁)²)     M = ((x₁ + x₂) / 2, (y₁ + y₂) / 2)",
  explain: "In 3 to 5 sentences, explain why the distance formula is just the Pythagorean theorem. Draw the right triangle for one of your pairs and label its legs with numbers from your map.",
  mastery: [
    "Map with 8+ labeled points, at least one in each quadrant and one on an axis",
    "Distance table with 4 predicted vs measured values, each within about 5%",
    "2 midpoints computed and physically checked",
    "One linear and one nonlinear path graphed from a table, intercepts found by hand",
    "Desmos screenshot matching your hand graph",
    "Explain-why paragraph with labeled triangle"
  ],
  stretch: "Your phone's map app uses latitude and longitude, which is a coordinate system too. Pick 3 nearby places and plot them using their coordinates (rounded) on a small grid."
},
{
  id: "ch2-2-2", chapter: 2, section: "2.2",
  title: "Phone plan and recipe equation solver",
  time: "1 to 1.5 hrs",
  materials: "Two real bills or price lists (phone, streaming, gym, ride-share), a recipe, graph paper.",
  skills: "Solving linear equations (including fractions and variables on both sides), rational equations that reduce to linear, slope, writing equations of lines (point-slope, slope-intercept, standard), parallel and perpendicular lines.",
  parts: [{ h: "Steps", steps: [
    "<b>Break-even (30 min).</b> Find two plans with a fixed fee plus a per-unit cost (for example, a gym at $10/month + $5/class vs $40/month unlimited). Write each as a linear equation, set them equal, and solve by hand for the break-even point. Graph both lines and mark where they cross.",
    "<b>Scale a recipe (20 min).</b> Take a recipe that serves 4. Write and solve an equation with fractions, such as (3/4)x + 1/2 = 5, to find how many batches you can make with the flour you actually have. Clear the fractions by multiplying by the LCD and show every step.",
    "<b>Lines on the wall (25 min).</b> Pick a staircase, ramp, or roof line. Measure rise and run, compute the slope, and write the line's equation in all three forms. Then write the equation of a line parallel to it through (0, 3) and one perpendicular to it through the origin. Graph all three."
  ] }],
  explain: "Why do perpendicular slopes multiply to −1? Use your graph: rotate your slope triangle 90° and explain what happens to rise and run.",
  mastery: [
    "Two cost equations, break-even solved algebraically and confirmed on a graph",
    "Fraction equation solved by clearing the LCD, with a check by substitution",
    "One measured slope written in point-slope, slope-intercept, and standard form",
    "Parallel and perpendicular lines found and graphed",
    "Explain-why paragraph"
  ]
},
{
  id: "ch2-2-3", chapter: 2, section: "2.3",
  title: "Model real household problems",
  time: "About 1.5 hrs",
  materials: "Tape measure, a timer, a recent receipt or utility bill.",
  skills: "Translating words into a linear equation, using formulas (perimeter, area, distance = rate × time), solving a formula for a given variable.",
  parts: [{ h: "Steps", steps: [
    "<b>Distance-rate-time (25 min).</b> Walk a measured stretch (a hallway or 50 ft of sidewalk) and time it. Compute your rate. Solve d = rt for t, then predict how long a trip to a known place (store, park) would take. Walk it and compare.",
    "<b>Fence or frame problem (25 min).</b> You have a fixed length of string (say 20 ft) to border a rectangular area whose length is 2 ft more than twice the width. Write and solve the equation, then actually lay the string out on the floor to check.",
    "<b>Your own word problem (30 min).</b> Write a word problem from your life (a bill, savings goal, tip, or mixing two drinks/cleaners at different strengths). Solve it, then rewrite the key formula solved for a different variable, such as solving A = P(1 + rt) for r."
  ] }],
  explain: "A model is only as good as its assumptions. List 2 assumptions your walking-time model made and how each could make the prediction wrong.",
  mastery: [
    "Walking prediction vs actual time, with percent error",
    "Rectangle equation set up from words, solved, and laid out physically",
    "One original word problem: variables defined, equation, solution, check",
    "One formula rearranged for a different variable",
    "Explain-why paragraph"
  ]
},
{
  id: "ch2-2-4", chapter: 2, section: "2.4",
  title: "Rotations with i on a paper plane",
  time: "1 to 1.5 hrs",
  materials: "Graph paper, a paper arrow (cut from cardstock) or a pen, a protractor if you have one.",
  skills: "Writing square roots of negatives with i, plotting complex numbers, adding, subtracting, multiplying, and dividing complex numbers (conjugates), simplifying powers of i.",
  parts: [{ h: "Steps", steps: [
    "<b>Build the complex plane (15 min).</b> Draw a grid with a real axis (horizontal) and imaginary axis (vertical). Plot 6 complex numbers, such as 3 + 2i, −1 + 4i, and −√(−16).",
    "<b>Multiplying by i is a quarter-turn (25 min).</b> Place your paper arrow from the origin to 3 + 2i. Multiply by i by hand, plot the result, and turn the arrow to point at it. Repeat four times and record what you see. Use this to explain why i⁴ = 1, then simplify i²⁷ and i¹⁰⁰ by dividing the exponent by 4.",
    "<b>Adding is sliding (15 min).</b> Show (3 + 2i) + (1 − 4i) by drawing the arrows tip to tail.",
    "<b>Division drill (20 min).</b> Divide 3 tricky pairs, such as (5 + 3i)/(2 − i), using the conjugate. Check each by multiplying back."
  ] }],
  explain: "Why does multiplying by the conjugate always produce a real number? Write (a + bi)(a − bi) out in general and explain each step.",
  mastery: [
    "Complex plane with 6 correctly plotted numbers",
    "Four rotations by i drawn, with the pattern of powers of i explained",
    "Tip-to-tail addition diagram",
    "3 divisions with conjugates, each checked by multiplication",
    "Explain-why paragraph with the general proof"
  ]
},
{
  id: "ch2-2-5", chapter: 2, section: "2.5",
  title: "Ball-toss parabola",
  time: "About 2 hrs",
  materials: "A small ball, phone with slow-motion video, painter's tape and tape measure to mark heights on a wall, scissors and a sheet of paper.",
  skills: "Solving quadratics by factoring, the square root property, completing the square, and the quadratic formula; using the discriminant; the Pythagorean theorem.",
  parts: [{ h: "Steps", steps: [
    "<b>Drop test (25 min).</b> Mark heights every foot on a wall with tape. Drop the ball from a measured height h (in feet). A dropped object follows height = h − 16t². Set it to 0 and use the <b>square root property</b> to predict the fall time. Film in slow motion and compare to the real time (count frames, or use the video scrubber).",
    "<b>Toss test (35 min).</b> Toss the ball up from hand height h₀ and film it. Measure the total time T until it hits the floor. In height = −16t² + v₀t + h₀, plug in t = T and height = 0 and solve for v₀. Then use the <b>quadratic formula</b> to predict both times the ball passes a tape mark (say 6 ft). Check against the video. Use the <b>discriminant</b> to find a mark the ball never reaches.",
    "<b>Box problem (25 min).</b> You want an open box with a base area of 24 square inches. Start from a rectangular sheet whose length is 2 inches more than its width, and cut 1-inch squares from each corner. Write a quadratic for the base area, solve it by <b>completing the square</b>, then make the box from paper and measure.",
    "<b>Factoring check (10 min).</b> Solve one quadratic from step 3 or your own by factoring as well, and confirm you get the same answers.",
    "<b>Pythagorean check (10 min).</b> Measure the width and height of your TV or laptop screen and use a² + b² = c² to predict the advertised diagonal."
  ] }],
  explain: "Derive the quadratic formula yourself by completing the square on ax² + bx + c = 0. Write one sentence explaining each step. This is your first full derivation.",
  mastery: [
    "Drop-time prediction vs video, with percent error",
    "v₀ found, two crossing times predicted and checked on video",
    "A height that gives a negative discriminant, and what that means physically",
    "Paper box built from a completed-the-square solution",
    "All four solving methods used at least once",
    "Quadratic formula derivation in your own words"
  ]
},
{
  id: "ch2-2-6", chapter: 2, section: "2.6",
  title: "Pendulum and the square-root equation",
  time: "About 1.5 hrs",
  materials: "String, a key ring or washer, tape, a phone stopwatch, a measuring cup, a cube-shaped box or container.",
  skills: "Radical equations (and extraneous solutions), rational exponents, factoring by grouping, absolute value equations, equations in quadratic form, rational equations.",
  parts: [{ h: "Steps", steps: [
    "<b>One-second pendulum (35 min).</b> A pendulum's swing time (one full back-and-forth) is T = 2π√(L/32), with L in feet and T in seconds. Solve this radical equation for L so that T = 1 second, and also T = 2 seconds. Build both with string and keys, time 10 swings, and divide by 10. Then solve √(L + 3) = L − 3 by hand and show which answer is extraneous, and why squaring created it.",
    "<b>Rational exponents (15 min).</b> Fill a cube-shaped container with water using a measuring cup to find its volume V (1 cup ≈ 14.44 cubic inches). Predict the side length with s = V^(1/3), then measure it.",
    "<b>Two workers (15 min).</b> Time how long it takes you to fold a load of laundry or wash dishes. Estimate how long someone else would take. Write and solve the rational equation 1/a + 1/b = 1/t for how long it takes together.",
    "<b>Mixed drill (20 min).</b> Solve one of each by hand: an absolute value equation (|2x − 5| = 9), factoring by grouping (x³ + 3x² − 4x − 12 = 0), and quadratic in form (x⁴ − 13x² + 36 = 0). Check each in Desmos by graphing both sides and reading the intersections."
  ] }],
  explain: "Explain why squaring both sides of an equation can create a false solution but adding the same number to both sides never can. Give a tiny example, like x = 3 versus x² = 9.",
  mastery: [
    "Pendulum lengths solved, built, and timed within about 5%",
    "Radical equation with an extraneous solution identified and explained",
    "Cube side predicted from volume with a rational exponent",
    "Work-rate rational equation from your own timing",
    "Absolute value, grouping, and quadratic-form equations solved and checked graphically",
    "Explain-why paragraph"
  ]
},
{
  id: "ch2-2-7", chapter: 2, section: "2.7",
  title: "Tolerance and budget limits",
  time: "1 to 1.5 hrs",
  materials: "A kitchen scale or measuring cups, a thermometer (or your thermostat), a grocery list, number-line strips drawn on paper.",
  skills: "Interval notation, properties of inequalities (flipping the sign when multiplying by a negative), compound inequalities, absolute value inequalities.",
  parts: [{ h: "Steps", steps: [
    "<b>Budget inequality (20 min).</b> You have a fixed amount (say $60) for groceries. Pick fixed items and one item you can buy in any quantity. Write and solve the linear inequality for how many you can buy. Write the answer in interval notation and on a number line, then explain why only whole numbers make sense.",
    "<b>Comfort zone (20 min).</b> Record your home's temperature 5 times over a day. Write a compound inequality for the range you find comfortable, such as 68 ≤ T ≤ 74. Rewrite it as an absolute value inequality |T − 71| ≤ 3. Convert it to Celsius by solving 68 ≤ (9/5)C + 32 ≤ 74.",
    "<b>Tolerance test (25 min).</b> Weigh 10 \"identical\" items (eggs, cookies, coins, or nuts). Choose a target weight and a tolerance, write |w − target| ≤ tolerance, and solve it. Which items pass? Then write the \"reject\" condition as a \"greater than\" absolute value inequality and show it gives two separate intervals (an \"or\" statement).",
    "<b>Sign flip (10 min).</b> Solve −3x + 7 &gt; 1 two ways: once by dividing by −3 and flipping, and once by moving x to the other side so you never divide by a negative. Confirm both give the same interval."
  ] }],
  explain: "Why does multiplying both sides of an inequality by a negative number reverse it? Use two specific numbers on a number line, such as 2 &lt; 5, and show what multiplying by −1 does to their positions.",
  mastery: [
    "Budget inequality solved, in interval notation and on a number line",
    "Temperature range as a compound inequality, an absolute value inequality, and in Celsius",
    "Tolerance data table with pass/fail, and both the \"less than\" and \"greater than\" absolute value forms solved",
    "Sign-flip problem solved two ways",
    "Explain-why paragraph"
  ]
},
{
  id: "ch2-cap", chapter: 2, section: "capstone",
  title: "Redesign a room (or garden) with math",
  time: "5 to 7 hrs over a week",
  materials: "Everything from the mini-projects, plus your 2.1 map if you want to reuse it.",
  skills: "Every Chapter 2 skill. You will plan a real rearrangement of one room, or a small garden or balcony, where every decision is backed by a Chapter 2 skill.",
  parts: [{ h: "The brief", steps: [
    "<b>Map it (2.1).</b> Draw the space on a coordinate plane with the origin at a corner of your choice. Plot every major object. Compute the walking distance between the 3 spots you use most (bed, desk, door) and the midpoint where a lamp or plant would light or reach both.",
    "<b>Rotate it (2.4).</b> Write each furniture corner as a complex number x + yi. Multiply by i to rotate one piece of furniture 90° about the origin, then add a complex number to slide it into its new place. Plot before and after.",
    "<b>Size it (2.5).</b> Pick a rug, planter bed, or desk mat that must have a set area, with a border of equal width around it that fits a fixed outer space. Example: a 6 ft by 8 ft floor zone holds a rug with area 24 sq ft and an even border. Write the quadratic, solve it with two different methods, and reject any answer that does not make physical sense.",
    "<b>Fit it (2.6).</b> A square item (a shelf cube or planter) must hold a set volume or area. Find its side with a radical or rational exponent. Then check the room's diagonal: will a long item (a mirror, a board) fit through the door at an angle? Use the Pythagorean theorem and a radical equation.",
    "<b>Pay for it (2.2, 2.3, 2.7).</b> Price the change from two stores or options with different fixed and per-item costs (for example, delivery fee vs no delivery). Find the break-even point. Set a budget and write the inequality for how many items you can afford, in interval notation.",
    "<b>Tolerances (2.7).</b> Pick one constraint with wiggle room, such as \"the walkway must be 3 ft wide, give or take 4 inches.\" Write it as an absolute value inequality, solve it, and measure your final layout to show it passes.",
    "<b>Build it (optional but best).</b> Actually move the furniture or lay out the bed with string, and photograph it next to your plan."
  ] }],
  submit: [
    "A 2 to 4 page report (handwritten and photographed is fine), one section per step, every equation solved by hand with a check.",
    "The before and after maps, plus Desmos screenshots where they help.",
    "A 5-minute recorded teach-back: explain steps 3 and 6 out loud as if teaching a friend. Teaching it is the strongest proof you know it.",
    "A one-paragraph reflection on which step was hardest and which section you'd reread."
  ],
  explain: "In your teach-back, explain why you rejected any answers in steps 3 and 4, not only how you found them.",
  mastery: [
    "Report with one section per step, every equation checked",
    "Before and after maps",
    "Two quadratic methods used in step 3",
    "5-minute teach-back recorded",
    "Reflection paragraph",
    "Scored at least 18 of 20 on the rubric"
  ],
  rubricNote: "Aim for at least 18 of 20 points. Below that, redo the weakest step before moving to Chapter 3.",
  rubric: [
    ["Correctness", "Every equation solved correctly and checked by substitution or graph", "Minor errors, or checks missing"],
    ["Setup", "Variables defined with units; equations clearly come from the real situation", "Some equations appear without explanation"],
    ["Range of methods", "All 7 sections used, including two quadratic methods", "1 to 2 sections skipped or thin"],
    ["Reasonableness", "Extraneous and impossible answers rejected with a reason", "Answers accepted without a sense check"],
    ["Communication", "Report and teach-back explain <i>why</i>, not only <i>how</i>", "Steps listed without reasons"]
  ]
}
];
