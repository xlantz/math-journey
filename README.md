# Alex's math journey

A static site (plain HTML, CSS and JavaScript, no build step) that grows with Alex's
self-study of OpenStax *Algebra and Trigonometry 2e*, on the way to proof-based math.
Hosted on GitHub Pages from the `main` branch root.

## Layout

```
index.html            Home: both tracks (where you are in each) and finished projects
algebra/index.html    Algebra & Trig tracker: the journey curve, current section, chapters, projects teaser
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
assets/site.css       Shared look (same tokens as the explainer pages)
assets/site.js        Shared nav, project renderer, checklist memory, ideas helpers
```

## Add a section explainer

1. Copy `ch2/2-1.html` to e.g. `ch2/2-2.html` and replace its content. Keep the
   `<nav class="site" id="site">` line, the `data-base="../"` on `<body>`, and the four
   `<script src>` lines before the page's own script.
2. In `data/journey.js`, set `page: "ch2/2-2.html"` on that section, and move `current`.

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
