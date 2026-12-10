/* Alex's finished projects: the real work, in Alex's own numbers and words.
   One entry per finished project. `project` is the id from data/projects.js.
   points: [name, x, y, kind]  kind: "person" or "place" (places are only plotted)
   distances / midpoints: pairs of person names with the values Alex worked out.
   Or, for a project without a map: parts: [{h, given, said (Alex's words), math: [lines], correction, help}],
   plus optional plans: [[name, fee, perUse], ...] with usage, breakEven, xmax, xstep, unit, who for a graph. */
window.MY_WORK = [
{
  project: "ch2-2-1",
  title: "Halfway meeting spots in Manassas",
  finished: "2026-12-06",
  image: "work/ch2-2-1-manassas-map.jpg",
  imageAlt: "Map of Manassas with a coordinate grid, City Hall at the origin, and pins for Jim, Sam, Tony, a pizza place and a cafe",
  scale: "Each dark grid line is about 0.25 mi from the next. The lighter lines are half marks. City Hall is the origin.",
  correction: "After a recheck against the map, Jim's point was corrected from (1.5, 0.75) to (1.5, −0.75). His distances and midpoints are updated, and every conclusion still holds (the Jim and Sam halfway point is still around Sumner Lake).",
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
  explain: "We're basically using the length of the hypotenuse of a right triangle to find the distance between two points. That's how the Pythagorean theorem connects to the distance formula (the distance formula is a Cartesian two-point form of the theorem).",
  conclusions: [
    "Jim and Tony are the closest to each other.",
    "Jim and Sam are the furthest from each other.",
    "Jim is the closest to the pizza place.",
    "Sam is the closest to the cafe.",
    "If Jim and Sam wanted to meet up halfway, they would need to go to Sumner Lake.",
    "If Jim and Tony wanted to meet up halfway, they would need to meet up around City Hall.",
    "If Sam and Tony wanted to meet up halfway, they would need to meet up around the Dunkin' Donuts on Sudley Rd."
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
      said: "total cost per month = monthly cost (# of months) + (cost per visit)(# of visits), FlexFit = $93 per month and IronWorks = $82.5",
      math: ["FlexFit at 13 visits: 15 + 6(13) = $93", "IronWorks at 13 visits: 50 + 2.5(13) = $82.50"],
      help: "The break-even. Setting 15 + 6x = 50 + 2.5x gives 3.5x = 35, so x = 10 visits. Under 10 visits FlexFit is cheaper; over 10, IronWorks. At 13 visits IronWorks saves Maria $10.50 a month, about $126 a year." },
    { h: "2. Fractions in real life",
      given: "A coworker paid 1/3 of the bill plus $12 toward the tip, $47 in all. A roommate paid 2/5 of the groceries plus $6 for snacks, $38 in all.",
      said: "The whole bill without tip was $105. I subtracted the 47(coworker's portion) from 12(coworker's tip) = $35(coworker's paid portion) I then multiplied 35 by 3 since the coworker paid 1/3 of the bill which then came out to 105. The second one came out to $80 for the whole bill. i basically did the same thing except with these numbers.",
      math: ["(1/3)x + 12 = 47  →  (1/3)x = 35  →  x = 105", "(2/5)x + 6 = 38  →  (2/5)x = 32  →  x = 80"],
      correction: "The subtraction is 47 − 12 = 35 (the $12 tip taken off the $47 total). The answers $105 and $80 are both right." },
    { h: "3. Is the library ramp legal?",
      given: "The ramp rises 30 inches over a run of 330 inches.",
      said: "wouldn't the 30 rise over a 300 run mean that the slope would be 1/11, so it's steeper than the 1/12 rule?",
      math: ["m = 30/330 = 1/11 ≈ 0.091, steeper than 1/12 ≈ 0.083, so it fails", "To pass, a 30 in rise needs a run of at least 30 × 12 = 360 in (30 ft)"],
      correction: "Alex wrote a 300 in run; the ramp's run is 330 in. 30/330 is the 1/11 Alex found (30/300 would be 1/10), so the conclusion holds: the ramp is too steep." },
    { h: "Handrail and perpendicular, for a rebuilt 1:12 ramp",
      said: "a parallel handrail would have the same slope (1/12), a perpendicular line would have the inverse slope (-12) and 36 higher means that the y-intercept would be 36 up/more positive",
      math: ["Ramp: y = (1/12)x", "Handrail (parallel): y = (1/12)x + 36", "Perpendicular through the bottom: y = −12x"],
      correction: "Alex first typed the intercept as 35 and fixed it to 36. Alex used the 1:12 legal ramp here rather than the 1:11 library ramp. The perpendicular slope is the negative reciprocal: flip 1/12 to 12 and change the sign." }
  ],
  conclusions: [
    "At 13 visits a month, IronWorks is cheaper for Maria ($82.50 vs $93).",
    "The coworker's whole bill was $105 and the grocery bill was $80.",
    "The library ramp (1/11) is steeper than the 1/12 rule, so it isn't legal. It would need a 360 in run.",
    "A handrail parallel to a 1:12 ramp has slope 1/12 and sits 36 higher; a perpendicular line has slope −12."
  ],
  explain: "Also, what slope means for someone's wallet is it's at what rate you're paying something, which means paying more or less depending on how often you do something. The gym scenario puts that in perspective that the person is paying $6 per visit."
}
];
