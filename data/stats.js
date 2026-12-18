/* The statistics side track, shaped like data/journey.js so its hub and chapter pages
   work the same way. To add a chapter page: copy stats/ch1/index.html to stats/chN/index.html,
   change data-ch on <body>, set the chapter's `folder`, `status` and `sections` below.
   Move `current` forward as Alex works through the sections. */
window.STATS = {
  book: "OpenStax Introductory Statistics 2e",
  bookUrl: "https://openstax.org/details/books/introductory-statistics-2e",
  goal: "Statistical thinking",
  current: "1.1",
  chapters: [
    { n: 1, title: "Sampling and data", short: "Sampling", status: "current", folder: "stats/ch1",
      sections: [
        { id: "1.1", title: "Definitions of statistics, probability, and key terms", page: "stats/1-sampling-data.html#terms" },
        { id: "1.2", title: "Data, sampling, and variation in data and sampling", page: "stats/1-sampling-data.html#types" },
        { id: "1.3", title: "Frequency, frequency tables, and levels of measurement", page: "stats/1-sampling-data.html#freq" },
        { id: "1.4", title: "Experimental design and ethics", page: "stats/1-sampling-data.html#experiments" }
      ] },
    { n: 2, title: "Descriptive statistics", short: "Describing data" },
    { n: 3, title: "Probability topics", short: "Probability" },
    { n: 4, title: "Discrete random variables", short: "Discrete RVs" },
    { n: 5, title: "Continuous random variables", short: "Continuous RVs" },
    { n: 6, title: "The normal distribution", short: "Normal" },
    { n: 7, title: "The central limit theorem", short: "CLT" },
    { n: 8, title: "Confidence intervals", short: "Confidence" },
    { n: 9, title: "Hypothesis testing with one sample", short: "Tests: 1 sample" },
    { n: 10, title: "Hypothesis testing with two samples", short: "Tests: 2 samples" },
    { n: 11, title: "The chi-square distribution", short: "Chi-square" },
    { n: 12, title: "Linear regression and correlation", short: "Regression" },
    { n: 13, title: "F distribution and one-way ANOVA", short: "ANOVA" }
  ]
};
