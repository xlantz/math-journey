/* Alex's finished projects: the real work, in Alex's own numbers and words.
   One entry per finished project. `project` is the id from data/projects.js.
   points: [name, x, y, kind]  kind: "person" or "place" (places are only plotted)
   distances / midpoints: pairs of person names with the values Alex worked out.
   Or, for a project without a map: parts: [{h, given, said (Alex's words), math: [lines]}],
   plus optional plans: [[name, fee, perUse], ...] with usage, breakEven, xmax, xstep, unit, who for a graph. */
window.MY_WORK = [
{
  project: "ch2-2-1",
  title: "Halfway meeting spots in Manassas",
  finished: "2026-12-06",
  image: "work/ch2-2-1-manassas-map.jpg",
  imageAlt: "Map of Manassas with a coordinate grid, City Hall at the origin, and pins for Jim, Sam, Tony, a pizza place and a cafe",
  scale: "Each dark grid line is about 0.25 mi from the next. The lighter lines are half marks. City Hall is the origin.",
  points: [
    ["Jim", 1.5, -0.75, "person"],
    ["Sam", -3, 4, "person"],
    ["Tony", -1.5, -0.5, "person"],
    ["Pizza place", 1, 1, "place"],
    ["Cafe", -3, 2, "place"],
    ["City Hall", 0, 0, "place"]
  ],
  distances: [["Jim", "Sam", "6.54"], ["Jim", "Tony", "3.01"], ["Sam", "Tony", "4.74"]],
  midpoints: [["Jim", "Sam", "(−0.75, 1.63)"], ["Jim", "Tony", "(0, −0.63)"], ["Sam", "Tony", "(−2.25, 1.75)"]],
  explain: "We're using the length of the hypotenuse of a right triangle to find the distance between two points. That's how the Pythagorean theorem connects to the distance formula: the distance formula is the theorem written for two points on a coordinate plane.",
  conclusions: [
    "Jim and Tony are the closest to each other.",
    "Jim and Sam are the farthest from each other.",
    "Jim is closest to the pizza place.",
    "Sam is closest to the cafe.",
    "If Jim and Sam wanted to meet halfway, they would go to Sumner Lake.",
    "If Jim and Tony wanted to meet halfway, they would meet around City Hall.",
    "If Sam and Tony wanted to meet halfway, they would meet around the Dunkin' Donuts on Sudley Rd."
  ]
},
{
  project: "ch2-2-2",
  title: "Aunt Maria's gym, two bills, and the library ramp",
  finished: "2026-12-10",
  intro: "Practice scenario: Aunt Maria goes to the gym about 13 times a month and is choosing between FlexFit ($15 a month plus $6 a visit) and IronWorks ($50 a month plus $2.50 a visit).",
  who: "Maria", unit: "visits", usage: 13, breakEven: 10, xmax: 20, xstep: 5,
  plans: [["FlexFit", 15, 6], ["IronWorks", 50, 2.5]],
  parts: [
    { h: "1. Which gym saves Maria money?",
      said: "Total cost = (monthly fee)(# of months) + (cost per visit)(# of visits). For one month at 13 visits, FlexFit costs $93 and IronWorks costs $82.50.",
      math: ["FlexFit at 13 visits: 15 + 6(13) = $93", "IronWorks at 13 visits: 50 + 2.5(13) = $82.50", "Break-even: 15 + 6x = 50 + 2.5x  →  3.5x = 35  →  x = 10 visits", "Under 10 visits FlexFit is cheaper; over 10, IronWorks. At 13 visits IronWorks saves $10.50 a month, about $126 a year."] },
    { h: "2. Fractions in real life",
      given: "A coworker paid 1/3 of the bill plus $12 toward the tip, $47 in all. A roommate paid 2/5 of the groceries plus $6 for snacks, $38 in all.",
      said: "The whole bill without the tip was $105. I subtracted the $12 (the coworker's tip) from $47 (the coworker's total) to get $35 (the coworker's share of the bill). Then I multiplied 35 by 3, since the coworker paid 1/3 of the bill, which came out to $105. The second one came out to $80 for the whole bill. I did the same thing, just with those numbers.",
      math: ["(1/3)x + 12 = 47  →  (1/3)x = 35  →  x = 105", "(2/5)x + 6 = 38  →  (2/5)x = 32  →  x = 80"] },
    { h: "3. Is the library ramp legal?",
      given: "The ramp rises 30 inches over a run of 330 inches.",
      said: "The 30 rise over a 330 run means the slope is 1/11, so it's steeper than the 1/12 rule.",
      math: ["m = 30/330 = 1/11 ≈ 0.091, steeper than 1/12 ≈ 0.083, so it fails", "To pass, a 30 in rise needs a run of at least 30 × 12 = 360 in (30 ft)"] },
    { h: "Handrail and perpendicular, for a rebuilt 1:12 ramp",
      said: "A parallel handrail would have the same slope (1/12), and a perpendicular line would have the negative reciprocal slope (−12). Being 36 higher means the handrail's y-intercept is 36 more.",
      math: ["Ramp: y = (1/12)x", "Handrail (parallel): y = (1/12)x + 36", "Perpendicular through the bottom: y = −12x"] }
  ],
  conclusions: [
    "At 13 visits a month, IronWorks is cheaper for Maria ($82.50 vs $93).",
    "The coworker's whole bill was $105 and the grocery bill was $80.",
    "The library ramp (1/11) is steeper than the 1/12 rule, so it isn't legal. It would need a 360 in run.",
    "A handrail parallel to a 1:12 ramp has slope 1/12 and sits 36 higher; a perpendicular line has slope −12."
  ],
  explain: "For someone's wallet, slope means the rate at which you're paying for something, so you pay more or less depending on how often you do it. The gym scenario puts that in perspective: at FlexFit, the person pays $6 per visit."
}
];
