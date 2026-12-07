// Checks every problem file before it goes live. Run from the repo root:
//   node shuffler/tools/check.mjs
// It fails if a section has unequal easy/medium/hard counts, a field is missing, an id repeats,
// any math fails to render, the checker can't accept the problem's own answers,
// or a `verify` rule shows the answer is wrong.
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";
const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const S = require(join(root, "engine.js"));
const katex = require(join(root, "vendor/katex/katex.min.js"));
const cat = JSON.parse(readFileSync(join(root, "problems/catalog.json"), "utf8"));
const LEVELS = ["easy", "medium", "hard"], ids = new Set();
let bad = 0, total = 0;
const fail = (where, msg) => { bad++; console.log(`✗ ${where}: ${msg}`) };
function tex(where, s){
  const parts = String(s).replace(/\\\$/g, "").split("$");
  if(parts.length % 2 === 0) return fail(where, "unclosed $ in: " + s);
  parts.forEach((p, i) => { if(i % 2) try{ katex.renderToString(p, {throwOnError: true}) }catch(e){ fail(where, `math won't render: ${p} (${e.message})`) } });
}
for(const sub of cat.subjects) for(const ch of sub.chapters) for(const sec of ch.sections){
  const f = JSON.parse(readFileSync(join(root, "problems", sec.file), "utf8"));
  const where = `${sub.id} ${sec.id}`;
  if(f.subject !== sub.id || f.section !== sec.id || f.chapter !== ch.n) fail(where, "subject/chapter/section in the file don't match catalog.json");
  const n = Object.fromEntries(LEVELS.map(l => [l, 0]));
  for(const p of f.problems){
    const w = `${where} ${p.id}`; total++;
    if(ids.has(p.id)) fail(w, "duplicate id"); ids.add(p.id);
    if(!LEVELS.includes(p.level)) fail(w, "level must be easy, medium or hard"); else n[p.level]++;
    for(const k of ["id", "prompt", "answer", "accept", "steps"]) if(!p[k] || (Array.isArray(p[k]) && !p[k].length)) fail(w, "missing " + k);
    [p.prompt, p.answer, ...(p.steps || [])].forEach(s => tex(w, s));
    for(const a of p.accept || []) if(!S.check(a, p).ok) fail(w, `checker rejects its own accepted answer "${a}"`);
    const v = p.verify;
    if(v && v.same && !S.check(v.same, {...p, form: undefined}).ok) fail(w, `answer ${p.accept[0]} is not equal to ${v.same}`);
    if(v && v.solves && !S.satisfies(v.solves, "x", p.accept[0])) fail(w, `x = ${p.accept[0]} does not solve ${v.solves}`);
  }
  if(new Set(LEVELS.map(l => n[l])).size !== 1) fail(where, `unequal levels: ${LEVELS.map(l => l + " " + n[l]).join(", ")}`);
}
console.log(bad ? `\n${bad} problem(s) found in ${total} problems.` : `All ${total} problems pass.`);
process.exit(bad ? 1 : 0);
