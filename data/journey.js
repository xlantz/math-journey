/* The map of the journey. To add a new section page:
   1. Drop the page in its chapter folder (e.g. ch2/2-2.html, copy ch2/2-1.html as a start).
   2. Set that section's `page` below. Move `current` forward when you start a new section.
   To start a new chapter: copy ch2/index.html to chN/index.html, change CHAPTER_N in it,
   and set the chapter's `folder` below. */
window.JOURNEY = {
  book: "OpenStax Algebra and Trigonometry 2e",
  bookUrl: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
  current: "2.3",
  chapters: [
    { n: 1, title: "Prerequisites", short: "Prerequisites", status: "done",
      note: "Passed the Chapter 1 practice test in December 2026.",
      sections: [
        { id: "1.1", title: "Real numbers: algebra essentials" },
        { id: "1.2", title: "Exponents and scientific notation" },
        { id: "1.3", title: "Radicals and rational exponents" },
        { id: "1.4", title: "Polynomials" },
        { id: "1.5", title: "Factoring polynomials" },
        { id: "1.6", title: "Rational expressions" }
      ] },
    { n: 2, title: "Equations and inequalities", short: "Equations", status: "current", folder: "ch2",
      sections: [
        { id: "2.1", title: "The rectangular coordinate system and graphs", page: "ch2/2-1.html", project: "ch2-2-1" },
        { id: "2.2", title: "Linear equations in one variable", page: "ch2/2-2.html", project: "ch2-2-2" },
        { id: "2.3", title: "Models and applications", page: "ch2/2-3.html", project: "ch2-2-3" },
        { id: "2.4", title: "Complex numbers", project: "ch2-2-4" },
        { id: "2.5", title: "Quadratic equations", project: "ch2-2-5" },
        { id: "2.6", title: "Other types of equations", project: "ch2-2-6" },
        { id: "2.7", title: "Linear inequalities and absolute value inequalities", project: "ch2-2-7" }
      ],
      capstone: "ch2-cap" },
    { n: 3, title: "Functions", short: "Functions" },
    { n: 4, title: "Linear functions", short: "Linear" },
    { n: 5, title: "Polynomial and rational functions", short: "Polynomials" },
    { n: 6, title: "Exponential and logarithmic functions", short: "Exp & log" },
    { n: 7, title: "The unit circle: sine and cosine functions", short: "Unit circle" },
    { n: 8, title: "Periodic functions", short: "Periodic" },
    { n: 9, title: "Trigonometric identities and equations", short: "Identities" },
    { n: 10, title: "Further applications of trigonometry", short: "More trig" },
    { n: 11, title: "Systems of equations and inequalities", short: "Systems" },
    { n: 12, title: "Analytic geometry", short: "Conics" },
    { n: 13, title: "Sequences, probability, and counting theory", short: "Sequences" }
  ]
};
