# Problem Shuffler

Flash-card practice for keeping the math for life. Pick subjects and sections (mix them freely),
get a shuffled deck dealt evenly from easy, medium and hard, ask for one step at a time, and see
every step when an answer is wrong. Built phone-first.

It is written so it can be lifted into its own app later: the problems are plain JSON, and the
answer checker (`engine.js`) has no page code in it.

```
shuffler/
  index.html               the page (setup → one problem at a time → results)
  engine.js                answer checker + math renderer, works in a browser or Node
  problems/catalog.json    subjects > chapters > sections, each pointing at a file
  problems/<subject>/<section>.json   the problems for one section
  tools/check.mjs          validator: run before every push
  vendor/katex/            KaTeX 0.19.1 (MIT), served locally so it works offline
```

## A section file

```json
{
 "subject": "algebra-trig", "chapter": 2, "section": "2.2",
 "title": "Linear equations in one variable",
 "problems": [
  {
   "id": "at-2.2-e1",
   "level": "easy",
   "prompt": "Solve $3x - 7 = 11$.",
   "answer": "$x = 6$",
   "accept": ["6"],
   "steps": ["Add 7 to both sides: $3x = 18$.", "Divide both sides by 3: $x = 6$."],
   "verify": {"solves": "3x-7=11"}
  }
 ]
}
```

| Field | Meaning |
|---|---|
| `id` | Never change or reuse it: results on the device are saved by id. Pattern `<subject short>-<section>-<e/m/h><n>`. |
| `level` | `easy`, `medium` or `hard`. **Every section has the same number of each** (4/4/4 so far). |
| `prompt`, `answer`, `steps` | Text with math between `$...$` in LaTeX (rendered by KaTeX). Write `\$` for a dollar sign. |
| `accept` | What a person would type, calculator style: `3x^2-2x+1`, `sqrt(5)`, `(4,-1)`, `4.5*10^3`. Any equivalent form counts, so one entry is usually enough. |
| `form` | Optional extra rule: `factored` (must be a product), `sci` (scientific notation), `text` (exact words, e.g. `no solution`, quadrant names). |
| `order` | `"any"` when several answers may come in any order (`5, -3`). |
| `tol` | Allowed rounding for decimal answers, e.g. `0.01`. |
| `verify` | Optional proof the answer is right, checked by `tools/check.mjs`: `{"same": "expression"}` (the answer must equal it) or `{"solves": "lhs=rhs"}` (x = answer must make it true). |

## Add a section

1. Write `problems/<subject>/<section>.json` with equal easy/medium/hard counts.
2. Add it to `problems/catalog.json` under its chapter (add the chapter if new).
3. For a new subject, add it to `catalog.json` (or drop its `"soon": true`).
4. Run `node shuffler/tools/check.mjs` and fix anything it lists.
5. Bump `V` in `index.html` and the `?v=` on its script tags so phones fetch the new files.
