# Alex's math journey

A static site (plain HTML, CSS and JavaScript, no build step) that grows with Alex's
self-study of OpenStax *Algebra and Trigonometry 2e*, on the way to proof-based math.
Hosted on GitHub Pages from the `main` branch root.

## Layout

```
index.html            Home: the journey roadmap, current section, chapters, projects teaser
ch2/index.html        Chapter page (sections, capstone, Alex's ideas for the chapter)
ch2/2-1.html          Section explainer (interactive, self-contained styles)
ch2/2-2-project.html  Interactive project page (set `workbench` on the project in projects.js to link it)
stats/index.html      Statistics side track tracker (same as the home page, fed by data/stats.js)
stats/ch1/index.html  Statistics chapter page (section tracker), fed by data/stats.js
stats/1-sampling-data.html  Statistics Chapter 1 explainer (self-contained styles, like the section pages)
projects/index.html   All project ideas: Claude's and Alex's, with tickable checklists
data/journey.js       Chapters, sections, which pages exist, and the current section
data/projects.js      Claude's project write-ups (mini-projects and capstones)
data/my-ideas.js      Alex's own ideas (edit on GitHub to make them permanent)
practice/index.html   Fast track: the route from algebra to Econ PhD and master's level math, progress, reviews
practice/section.html Practice for one section (?s=alg-2.4) or all due reviews (?review=1)
practice/test.html    Chapter test (?c=alg-2)
practice/harvard.html The Harvard plan: official requirements, advice, courses for credit, timeline, checklist
practice/masters.html The master's project guide: topics, 12-week plan, checklist, oral exam questions
practice/project.html Chapter project with given numbers (?c=alg-2)
data/track.js         Every course, chapter and section on the route, with book links
data/practice/*.js    The problem generators, one entry per section
data/chapter-projects.js  The chapter projects
assets/mathcore.js    Reads typed math, renders it, checks answers
assets/figs.js        Graphs, number lines, unit circles, triangles, bar charts
assets/practice.js    Mastery rules (RULE at the top), answer box, progress storage
assets/katex/         KaTeX 0.16.11 (MIT license), for math notation
tests/practice.test.js    Run `node tests/practice.test.js` after changing any problem
assets/site.css       Shared look (same tokens as the explainer pages)
assets/site.js        Shared nav, project renderer, checklist memory, ideas helpers
```

## Add a section explainer

1. Copy `ch2/2-1.html` to e.g. `ch2/2-2.html` and replace its content. Keep the
   `<nav class="site" id="site">` line, the `data-base="../"` on `<body>`, and the four
   `<script src>` lines before the page's own script.
2. In `data/journey.js`, set `page: "ch2/2-2.html"` on that section, and move `current`.

## Open a new course for practice

1. In `data/track.js`, give the course `chapters` and set `ready: true`.
2. Add `data/practice/<course>.js`. Copy the shape of `alg-a.js`: each skill has an id, a name, an idea and a
   function that returns a fresh question, answer, steps and optional picture. Write original problems and never copy
   them from a textbook.
3. Add its `<script>` tag to the four pages in `practice/`, add its projects to `data/chapter-projects-adv.js`, and run the tests.
   For proofs use `A.o(lines, extra)` (put lines in order) and `A.pf(...points)` (write it, then tick off each point); see `proofs.js`.

Never change a skill's id once it's live: saved progress is stored under it.

## Start a new chapter

1. Copy `ch2/index.html` to `chN/index.html`; change `data-here="chN"` and `data-ch="N"` on `<body>`.
2. In `data/journey.js`, give the chapter `folder: "chN"`, `status: "current"`, its `sections`
   (each with a `project` id) and a `capstone` id. Mark the finished chapter `status: "done"`.
3. Add the chapter's projects to `data/projects.js`.

## Add one of Alex's ideas

Add a line inside the brackets in `data/my-ideas.js`:

```js
{ title: "Ladder angle", chapter: 2, section: "2.5", note: "Find the safest lean.", added: "2026-12-06" },
```

The Projects page's "Add your idea" form saves ideas in the browser right away and has a
"Copy as code" button that produces exactly this line.

## Caching

GitHub Pages caches files for about 10 minutes. When you change a file in `assets/` or `data/`, bump the `?v=` number on its `<script>`/`<link>` tags in every page so browsers fetch the new copy.
