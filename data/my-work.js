/* Alex's finished projects: the real work, in Alex's own numbers and words.
   One entry per finished project. `project` is the id from data/projects.js.
   points: [name, x, y, kind]  kind: "person" or "place" (places are only plotted)
   distances / midpoints: pairs of person names with the values Alex worked out. */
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
}
];
