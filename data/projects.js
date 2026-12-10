/* Claude's project ideas. One entry per project; the Projects page and chapter pages read this.
   Every project is practical and about real people: who it helps, what you hand them, and
   the math that backs it. They can be done anywhere, not only at home.
   Fields: id, chapter, section ("2.1" or "capstone"), title, problem (the story that sets up the
   question, shown first), who (the real person or group it
   helps), deliverable (what you hand them), time, materials, skills,
   parts: [{h, steps: [...]}], formula (optional), explain, mastery: [...], stretch (optional),
   submit (capstone), rubric (capstone), workbench (optional: path to an interactive project page). */
window.PROJECTS = [
{
  id: "ch2-2-1", chapter: 2, section: "2.1",
  title: "Find the fair meeting spot",
  problem: "Jordan lives across town from you, and Sam lives somewhere else again. Every time you meet, someone ends up driving twice as far, and it starts to feel unfair. Where is the spot that's truly halfway, and how can you show everyone it's fair? On top of that, which of you is close enough for the pizza place to deliver? A map is really a coordinate plane, so the midpoint and distance formulas answer both questions.",
  who: "Two or three friends or family members who live in different places and want to meet up.",
  deliverable: "A one-page map with everyone's coordinates, the halfway point, and a suggested place to meet, sent to the group.",
  time: "About 1.5 hrs",
  materials: "A maps app (screenshot of your area), graph paper or a printed grid, ruler, Desmos.",
  skills: "Plotting ordered pairs in all four quadrants, the distance formula, the midpoint formula, graphing a line from a table, finding x- and y-intercepts.",
  parts: [
    { h: "Part A: Put people on the grid (20 min)", steps: [
      "Screenshot a map that shows where each person lives. Pick a central landmark (a main intersection or your home) as the origin (0, 0), with east as +x and north as +y, 1 grid square = 1 mile (or 1 block).",
      "Read off each person's coordinates, plus 3 or 4 places people actually go (work, school, a favorite café). Get at least one point in <b>every quadrant</b>."
    ] },
    { h: "Part B: Meet halfway (30 min)", steps: [
      "For the two people who meet most often, use the <b>midpoint formula</b> to find the exact halfway point. Find a real café, park, or restaurant near it.",
      "Use the <b>distance formula</b> to compute each person's straight-line distance to that spot, so you can show it's fair.",
      "Compare with the driving or walking distance the maps app gives. Write one sentence on why the app's number is always longer."
    ] },
    { h: "Part C: Who's in range? (30 min)", steps: [
      "A pizza place or pharmacy near you delivers within a set radius (say 3 miles). Put it on your grid and use the distance formula to decide, for each person, in or out of range.",
      "A straight road or bus line runs through town. Write it as an equation (for example y = 0.5x − 2), make a table, and graph it. Find its intercepts: where it crosses your two main streets (the axes)."
    ] }
  ],
  formula: "d = √((x₂ − x₁)² + (y₂ − y₁)²)     M = ((x₁ + x₂) / 2, (y₁ + y₂) / 2)",
  explain: "Show the group, in 3 to 5 sentences and one drawing, why the straight-line distance formula is just the Pythagorean theorem: the east-west gap and north-south gap are the legs.",
  mastery: [
    "Map with every person and place labeled, at least one point in each quadrant",
    "Midpoint found and matched to a real meeting place",
    "Straight-line distances computed and compared with the maps app",
    "In-range or out-of-range decided for every person with the distance formula",
    "A road graphed from a table with both intercepts found by hand",
    "Map sent to the group, with the Pythagorean explanation"
  ],
  stretch: "Use real latitude and longitude for 3 places (rounded to 2 decimals) as coordinates. Why does the distance formula give an answer in degrees, and why is it only roughly right?"
},
{
  id: "ch2-2-2", chapter: 2, section: "2.2", workbench: "ch2/2-2-project.html",
  title: "Which plan actually saves money?",
  problem: "A friend is stuck choosing between two plans: one has a low monthly fee but charges for every use, the other costs more up front but has no extra charges. The salesperson says either one is \"a great deal.\" Which plan is actually cheaper for how your friend really lives, and at what point does the other one win? Each plan is a straight line, and the answer is where the two lines cross.",
  who: "A friend or family member deciding between two phone plans, gyms, streaming bundles, or ride options.",
  deliverable: "A short recommendation with a graph: \"Plan A is cheaper until you use more than ___; after that, Plan B.\"",
  time: "1 to 1.5 hrs",
  materials: "Two real price plans (ask the person which choice they're stuck on), graph paper or Desmos, a tape measure for the ramp step.",
  skills: "Solving linear equations (including fractions and variables on both sides), slope, writing equations of lines (point-slope, slope-intercept, standard), parallel and perpendicular lines.",
  parts: [{ h: "Steps", steps: [
    "<b>Interview (10 min).</b> Ask the person how much they use the thing each month (data, gym visits, rides). That's your x.",
    "<b>Break-even (30 min).</b> Write each plan as cost = fixed fee + rate × x. Set the two equal and solve by hand for the break-even point. Graph both lines and mark where they cross. Then tell the person which plan wins at <i>their</i> usage.",
    "<b>Fractions in real life (15 min).</b> A coworker splits a bill: they pay ⅓ of it plus a $12 share of the tip, and that came to $47. Write (1/3)x + 12 = 47, clear the fraction, and find the full bill. Make up one more from something that actually happened to you.",
    "<b>Is this ramp legal? (25 min).</b> Wheelchair ramps in the US must have a slope no steeper than 1/12 (1 inch of rise per 12 inches of run). Measure a ramp at a store, library, or school. Compute its slope, decide if it passes, and write its line in point-slope, slope-intercept, and standard form. Then write the line of a parallel handrail 3 ft higher, and a perpendicular line through the bottom of the ramp."
  ] }],
  explain: "Explain to the person, without the word \"slope,\" what the steeper line on your graph means for their wallet. Then explain why perpendicular slopes multiply to −1 by rotating your ramp's slope triangle 90°.",
  mastery: [
    "Two real plans written as equations, break-even solved and confirmed on a graph",
    "A clear recommendation given to the person at their actual usage",
    "A fraction equation from real life solved by clearing the LCD and checked",
    "A real ramp measured, judged against 1:12, and written in three forms",
    "Parallel and perpendicular lines found",
    "Explain-why answers in plain words"
  ]
},
{
  id: "ch2-2-3", chapter: 2, section: "2.3", workbench: "ch2/2-3-project.html",
  title: "Plan a group outing that adds up",
  problem: "A group wants to rent a cabin for a weekend and split the cost. Some people might drop out, two cars are leaving from different places, and nobody wants to be the one who shows up an hour early or gets stuck with a bigger share of the dinner bill. How many people need to come to keep everyone under budget, when should each car leave, and who owes what? Turning the plan into equations gives clear answers instead of guesses.",
  who: "A group of friends, coworkers, or family splitting a trip, a dinner, or a party.",
  deliverable: "A one-page plan for the group: cost per person, departure times, and the dinner split, with the math shown underneath.",
  time: "About 1.5 to 2 hrs",
  materials: "Nothing to look up: the scenario (Jordan's 30th birthday weekend at a lake cabin) gives every number, and the project page has a button that fills them in. Paper and a calculator. Swap in real numbers if you're planning a real outing.",
  skills: "Translating words into a linear equation, using formulas (distance = rate × time, perimeter, area), solving a formula for a given variable, percent problems.",
  parts: [{ h: "Steps", steps: [
    "<b>Split the cost (25 min).</b> The cabin is $640 plus an $80 cleaning fee, and food and kayaks are $35 per person. Nobody wants to pay more than $95. Write each person's share as (720 + 35n) / n and solve for how many people must come. Then find what each pays if only the 9 who said yes come.",
    "<b>Leave on time (25 min).</b> Sam drives 186 miles at 62 mph with a 20-minute stop; Priya drives 99 miles at 55 mph. Everyone arrives at 4:00 PM. Solve d = rt for t and find when each must leave. Priya can't leave before 2:30 PM: what speed would she need, and is it under the 65 mph limit?",
    "<b>Undo the receipt (20 min).</b> Dinner for 12 came to $162.24 after 8% tax and a 20% tip on the pre-tax price. Write 162.24 = p + 0.08p + 0.20p, solve for p, and find each person's share.",
    "<b>Biscuit's pen (15 min).</b> Ana has 60 ft of fence for her dog and wants the pen 6 ft longer than it is wide. Use P = 2L + 2W to find the width and length, then the area.",
    "<b>Your own (20 min).</b> Warm up with the pizza problem on the project page, then write a word problem from the outing or your own life and solve it with the variable defined and units on every number."
  ] }],
  explain: "Every model makes assumptions. Name 2 assumptions in the drive-time model (steady speed? no traffic?) and tell the group how each could make someone late. Then explain, without equations, why the cost per person keeps dropping as more people come but never gets down to $35.",
  mastery: [
    "Cost-per-person equation solved for the number of people, rounded the right way",
    "Departure times from d = rt (including the stop), and the speed Priya would need",
    "Pre-tax price recovered from the receipt and split fairly",
    "Biscuit's pen sized with the perimeter formula, with its area",
    "One original word problem with the variable defined, units, and a check",
    "Group plan written up in your own words",
    "Explain-why answers in plain words"
  ]
},
{
  id: "ch2-2-4", chapter: 2, section: "2.4",
  title: "Be the sound engineer: complex numbers in speakers",
  problem: "A friend wires two speakers to one amplifier, and the amp gets hot and shuts off. The labels say 8 ohms, so what went wrong? Speakers don't just resist current, they also push back in a way that shifts with the music, and engineers track both parts at once with a single complex number. How does wiring two speakers together change the load on the amp, and how much current flows?",
  who: "Anyone setting up speakers (a friend's car audio, a church or event sound system), and the electricians and engineers who use complex numbers every day.",
  deliverable: "A one-page cheat sheet that explains to a non-math friend why two speakers wired together change the load on an amplifier, with the complex-number math as proof.",
  time: "1 to 1.5 hrs",
  materials: "Paper, a calculator, a speaker label if you have one (it shows ohms, Ω). Optional: a 5-minute video on AC impedance.",
  skills: "Writing square roots of negatives with i, plotting complex numbers, adding, subtracting, multiplying, and dividing complex numbers (conjugates), simplifying powers of i.",
  parts: [{ h: "Steps", steps: [
    "<b>The real-world idea (10 min).</b> In AC circuits, engineers write a speaker's opposition to current (its impedance) as a complex number Z = R + Xi, where R is resistance and X is reactance, both in ohms. Its size is |Z| = √(R² + X²). Plot Z = 8 + 6i on the complex plane and show |Z| = 10 Ω.",
    "<b>Current from a 12-volt source (20 min).</b> Current is I = V / Z. Compute 12 / (8 + 6i) by multiplying by the conjugate. You should get 0.96 − 0.72i amps. Check: its size should be 12 ÷ 10 = 1.2 amps.",
    "<b>Two speakers (20 min).</b> In series, impedances add: (8 + 6i) + (4 − 3i). In parallel, Z = Z₁Z₂ / (Z₁ + Z₂). Compute both for two identical 8 + 6i speakers, and explain which wiring is harder on the amplifier.",
    "<b>Quarter-turns (15 min).</b> Game and animation programmers rotate things by multiplying by i. Rotate the point 3 + 2i by i four times, plot each, and use the pattern to simplify i²⁷ and i¹⁰⁰."
  ] }],
  explain: "Why does multiplying by the conjugate always give a real number? Write (a + bi)(a − bi) out in general and explain each step to your friend.",
  mastery: [
    "Impedance plotted and its size found with the Pythagorean theorem",
    "Current found by dividing complex numbers with the conjugate, and checked",
    "Series and parallel impedances computed and compared",
    "Four rotations by i drawn, with powers of i simplified",
    "Cheat sheet explained to someone who isn't studying math",
    "General proof for the conjugate"
  ]
},
{
  id: "ch2-2-5", chapter: 2, section: "2.5",
  title: "Price a bake sale and coach a free throw",
  problem: "The school bake sale wants to raise $210. Price the cookies too low and you don't make enough; price them too high and nobody buys. Meanwhile, a friend keeps missing free throws short. What price hits the goal, what price earns the most, and how high does the ball actually need to go? Both questions come down to the same shape, a parabola, and solving a quadratic equation.",
  who: "A school, club, or charity running a bake sale or fundraiser, and a friend or kid practicing basketball.",
  deliverable: "A pricing sheet for the organizers (\"charge $___ to raise $___\") and a short video breakdown for the player of how high and how long the ball flies.",
  time: "About 2 hrs",
  materials: "A phone with slow-motion video, a ball and a hoop (or any wall with a marked height), a tape measure, Desmos.",
  skills: "Solving quadratics by factoring, the square root property, completing the square, and the quadratic formula; using the discriminant; the Pythagorean theorem.",
  parts: [{ h: "Steps", steps: [
    "<b>Price the sale (30 min).</b> Organizers estimate that at a price of p dollars they'll sell 100 − 10p items. Revenue is p(100 − 10p). Find the prices that raise exactly $210 by <b>factoring</b>. Find the best price by <b>completing the square</b>. Use the <b>discriminant</b> to show whether $300 is even possible. Write the advice in one sentence for the organizers.",
    "<b>Drop test (20 min).</b> Drop a ball from a measured height h (in feet). It follows height = h − 16t². Set it to 0 and use the <b>square root property</b> to predict the fall time, then check it in slow motion.",
    "<b>Free throw (40 min).</b> Film a friend's shot from the side. Measure the release height h₀ and the time T until the ball would hit the floor (or estimate it from the video). Use height = −16t² + v₀t + h₀ to find v₀. Then use the <b>quadratic formula</b> to find both times the ball is at rim height, 10 ft. If the discriminant is negative, the shot can never reach the rim: tell the player what that means.",
    "<b>TV for a friend (10 min).</b> A friend's wall space is 48 in wide and 30 in tall. Use a² + b² = c² to find the biggest advertised TV size (the diagonal) that fits."
  ] }],
  explain: "Derive the quadratic formula yourself by completing the square on ax² + bx + c = 0. Write one sentence per step, as if you were teaching it.",
  mastery: [
    "Fundraiser prices found by factoring, best price by completing the square",
    "Discriminant used to answer whether a revenue goal is possible",
    "Drop-time prediction checked with slow-motion video",
    "Free-throw v₀ found and rim-height times computed with the quadratic formula",
    "TV size found with the Pythagorean theorem",
    "Quadratic formula derived in your own words"
  ]
},
{
  id: "ch2-2-6", chapter: 2, section: "2.6",
  title: "The formulas police, roommates, and investors use",
  problem: "After a fender-bender, a police officer measures the skid marks and says the driver was going about 46 mph. How can a tape measure tell speed? Some of the most useful formulas in real life have square roots, fractions, or powers in them: skid marks, two people sharing a job, how fast a home's value grew. How do you solve them, and how do you catch the fake answers that algebra sometimes produces?",
  who: "Drivers (how police estimate speed from skid marks), roommates or coworkers sharing a job, and anyone tracking savings or a home's price.",
  deliverable: "A 3-card \"real formulas\" set: each card has a real situation, the equation, the solved answer, and one line on what it means for the person.",
  time: "About 1.5 hrs",
  materials: "Paper or index cards, a phone timer, a calculator, Desmos.",
  skills: "Radical equations (and extraneous solutions), rational exponents, rational equations, absolute value equations, factoring by grouping, equations in quadratic form.",
  parts: [{ h: "Steps", steps: [
    "<b>Skid marks (25 min).</b> Accident investigators use s = √(30df): speed s in mph, skid length d in feet, and road drag factor f (about 0.7 on dry asphalt). Find the speed for 100 ft of skid. Then solve the radical equation for d: how long a skid would a car going 35 mph leave? Then solve √(x + 3) = x − 3 by hand and show which answer is extraneous, and why squaring created it.",
    "<b>Sharing the work (20 min).</b> Time yourself on a real job (cleaning a room, folding laundry, washing a car). Ask a friend or roommate how long it takes them. Solve 1/a + 1/b = 1/t to find how long it takes together. Then do it together and compare.",
    "<b>Growth rate (20 min).</b> Look up what a home, a car, or a savings balance was worth a few years ago and now. Solve A = P(1 + r)ᵗ for r using a rational exponent: r = (A/P)^(1/t) − 1. Tell the person their yearly growth rate.",
    "<b>Quick drill (15 min).</b> Solve one of each by hand: |2x − 5| = 9 (a reading that's 9 off a target of 2.5 in either direction), x³ + 3x² − 4x − 12 = 0 by grouping, and x⁴ − 13x² + 36 = 0. Check each in Desmos."
  ] }],
  explain: "Explain why squaring both sides of an equation can create a false solution, but adding the same number to both sides never can. Use x = 3 versus x² = 9.",
  mastery: [
    "Skid-mark speed found, and the radical equation solved for distance",
    "An extraneous solution identified and explained",
    "Work-together time predicted and tested with a real person",
    "A real growth rate found with a rational exponent",
    "Absolute value, grouping, and quadratic-form equations solved and checked",
    "Three cards finished and explained to someone"
  ]
},
{
  id: "ch2-2-7", chapter: 2, section: "2.7",
  title: "Safe ranges people rely on",
  problem: "Lots of real decisions aren't about one exact number, they're about a range. How many hours do you need to work to cover rent, at least? What score on the final keeps your B? Is a heart rate of 58 normal, and is a chip bag labeled 8 oz close enough to 8 oz? Inequalities give the whole range of answers that work, not just one.",
  who: "Someone working out how many hours they need to cover rent, a student who wants to know what grade they need, and family members checking their resting heart rate.",
  deliverable: "Three short answers handed to real people: \"You need at least ___ hours,\" \"You need ___ or better on the final,\" and \"Your heart rate is inside or outside the normal range.\"",
  time: "1 to 1.5 hrs",
  materials: "A real paycheck or wage, a real grade breakdown (yours or a friend's), a watch or phone timer, a kitchen scale for step 4.",
  skills: "Interval notation, properties of inequalities (flipping the sign when multiplying by a negative), compound inequalities, absolute value inequalities.",
  parts: [{ h: "Steps", steps: [
    "<b>Cover the bills (20 min).</b> Pick a real hourly wage and monthly costs (rent, phone, food). Write wage × h − deductions ≥ costs and solve for the hours h needed. Give the answer in interval notation and on a number line, and explain why it rounds up.",
    "<b>The grade you need (15 min).</b> Using a real course's weights, write the inequality for the final exam score needed to get at least a B (80%). Solve it. If the answer is above 100, say what that means.",
    "<b>Heart rate check (20 min).</b> A normal adult resting heart rate is 60 to 100 beats per minute. Write it as a compound inequality, then as |h − 80| ≤ 20. Count 3 or 4 willing people's pulses for 30 seconds and double. Who is inside the range? (This is a math exercise, not medical advice.)",
    "<b>Is the bag honest? (20 min).</b> Weigh 6 or more packaged items labeled with the same weight (chip bags, cereal boxes, candy bars). Pick a tolerance, write |w − label| ≤ tolerance, and solve it. Which pass? Write the \"reject\" condition as a greater-than absolute value inequality and show it gives two intervals (an \"or\" statement)."
  ] }],
  explain: "Why does multiplying both sides of an inequality by a negative number reverse it? Use 2 &lt; 5 on a number line and show what multiplying by −1 does to the two points.",
  mastery: [
    "Hours-needed inequality solved from real numbers, in interval notation",
    "Needed final-exam score found and interpreted",
    "Heart-rate range written as a compound and an absolute value inequality, with real readings classified",
    "Package-weight tolerance solved in both the less-than and greater-than forms",
    "Answers given to the people they're for",
    "Explain-why answer about the sign flip"
  ]
},
{
  id: "ch2-cap", chapter: 2, section: "capstone",
  title: "Plan and run a real fundraiser or group event",
  problem: "A club, team, or group of friends wants to put on an event or raise money, and they need someone to plan it. Where should it be so it's fair for everyone? Which vendor is cheaper? What should you charge? How many helpers do you need? Is the budget safe? This time you're the one making the calls, every decision backed by a Chapter 2 skill, and afterward you'll find out how close your predictions came to what actually happened.",
  who: "A real group: a club, a church, a team, coworkers, or friends raising money or throwing an event.",
  deliverable: "An event plan the organizers can actually use, then a short debrief comparing your predictions with what really happened.",
  time: "5 to 7 hrs over one to two weeks",
  materials: "Real prices and quotes, a maps app, a phone for photos and a teach-back video, Desmos.",
  skills: "Every Chapter 2 skill, used to make real decisions for real people.",
  parts: [{ h: "The brief", steps: [
    "<b>Pick the spot (2.1).</b> Put the organizers' or guests' locations on a coordinate grid. Use midpoints and the distance formula to choose a fair venue and show nobody travels much farther than anyone else.",
    "<b>Pick the vendor (2.2, 2.3).</b> Compare two real options with different fixed and per-unit costs (a caterer vs buying supplies, two venues, two printing shops). Find the break-even point and recommend one at your expected headcount. Work out the cost per person.",
    "<b>Set the price (2.5).</b> Write a demand estimate like sales = a − bp and a revenue model p(a − bp). Find the price that hits your goal, the price that earns the most, and use the discriminant to say whether a stretch goal is possible.",
    "<b>Staff it (2.6).</b> Time real setup tasks and use work-rate equations to decide how many helpers you need to finish setup in under an hour.",
    "<b>Sound check (2.4).</b> If you use speakers, compute the combined impedance of the setup with complex numbers and check it against what the amplifier allows. If not, explain how the event's sound system would be checked.",
    "<b>Set the limits (2.7).</b> Write the budget as an inequality, and one safety or comfort limit with wiggle room (room temperature, a crowd limit, a time window) as an absolute value inequality.",
    "<b>Run it and debrief.</b> Run the event (or a small version of it), then record what really happened: actual sales, costs, setup time. Compare each to your prediction and give the percent error."
  ] }],
  submit: [
    "The event plan as you gave it to the organizers, with each decision backed by its equation and a check.",
    "The before-and-after debrief table: predicted vs actual, with percent error.",
    "A 5-minute recorded teach-back explaining the pricing and staffing math to someone who wasn't involved.",
    "A one-paragraph reflection on which model was furthest off and why."
  ],
  explain: "In your teach-back, explain why you rejected any answers that made no real-world sense (negative prices, fractions of people, a goal with a negative discriminant), not only how you found them.",
  mastery: [
    "Venue chosen with midpoints and distances",
    "Vendor chosen with a break-even equation",
    "Price set with a quadratic model, solved two ways",
    "Helpers planned with a work-rate equation",
    "Budget and limits written as inequalities",
    "Predictions compared with what really happened, and teach-back recorded"
  ],
  rubricNote: "Aim for at least 18 of 20 points. Below that, redo the weakest step before moving to Chapter 3.",
  rubric: [
    ["Correctness", "Every equation solved correctly and checked by substitution or graph", "Minor errors, or checks missing"],
    ["Real-world setup", "Variables defined with units; every equation comes from real prices, times, or places", "Some numbers made up or unexplained"],
    ["Usefulness", "The organizers could act on the plan as written", "The plan needs the math explained before anyone could use it"],
    ["Reasonableness", "Impossible or extraneous answers rejected with a reason; predictions compared with reality", "Answers accepted without a sense check"],
    ["Communication", "Plan and teach-back explain <i>why</i>, not only <i>how</i>", "Steps listed without reasons"]
  ]
}
];
