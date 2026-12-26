/* Checks the practice pages' math. Run: node tests/practice.test.js [section prefix]
   Every generator runs many times: its own answer must be accepted, all its math must read,
   its picture must draw, and equation-type answers are re-checked by substitution. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
global.MX = require(root + "/assets/mathcore.js"); const FIG = require(root + "/assets/figs.js");
require(root + "/data/chapter-projects.js");
fs.readdirSync(root + "/data/practice").forEach(f => require(root + "/data/practice/" + f));
const T = require(root + "/data/track.js"), {check, ev, T: tex, setSeed} = MX, pre = process.argv[2] || "", katex = require(root + "/assets/katex/katex.min.js");
let bad = 0, n = 0; const seen = {}, fail = (k, m) => { bad++; seen[k] = (seen[k]||0)+1; if(seen[k] < 3) console.log("FAIL", k, m) };
const render = (k, h) => { String(h).replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { try{ katex.renderToString(t,{throwOnError:true,strict:"ignore"}) }catch(e){ fail(k, "tex " + t + " " + e.message) } return "" }).replace(/\[\[([\s\S]+?)\]\](?!\])/g, (_, s) => { try{ katex.renderToString(tex(s),{throwOnError:true,strict:"ignore"}) }catch(e){ fail(k, "math " + s + " " + e.message) } return "" }); if(/\bundefined,|NaN|-?Infinity\b(?! always)|\[object/.test(h)) fail(k, "text " + h) };
/* substitute answers back into "Solve [[equation]]" questions and look for missed real solutions */
function resub(k, q, a){
  const m = /^Solve[^[]*\[\[([^\]]+)\]\]/.exec(q); if(!m || !["list","iv"].includes(a.kind)) return; let r; try{ r = MX.parse(m[1]) }catch(e){ return } if(r.k !== "rel") return;
  const vs = MX.varsOf(r); if(vs.length !== 1) return; const at = x => r.parts.map(p => { try{ const v = MX.evalN(p,{[vs[0]]:x}); return Math.abs(v[1]) < 1e-9 ? v[0] : NaN }catch(e){ return NaN } });
  const holds = x => { const v = at(x); return r.ops.every((o,i) => { const d = v[i]-v[i+1]; return o === "=" ? Math.abs(d) < 1e-6 : o === "<" ? d < 0 : o === ">" ? d > 0 : o === "<=" ? d <= 1e-9 : d >= -1e-9 }) };
  if(a.kind === "iv"){ const iv = MX.inter(a.s), inn = x => iv.some(v => x > v[0] && x < v[1]); for(let x = -30.137; x < 30; x += .37) if(holds(x) !== inn(x)) return fail(k, `resub ${q} => ${a.s} at ${x}`); return }
  const dom = /0\s*<=|\[0/.test(q); if(dom) return;
  const sol = a.s === "none" ? [] : a.s.split(",").map(s => MX.evalN(MX.parse(s)));
  sol.forEach(s => { const v = r.parts.map(p => MX.evalN(p,{[vs[0]]:s})); if(Math.hypot(v[0][0]-v[1][0], v[0][1]-v[1][1]) > 1e-6*Math.max(1,Math.abs(v[0][0]))) fail(k, `resub ${q} => ${a.s}`) });
  const reals = sol.filter(s => !s[1]).map(s => s[0]); if(/sin|cos|tan/.test(m[1])) return; let p = null; for(let x = -40.0123; x < 40; x += .0217){ const v = at(x), d = v[0]-v[1]; if(p !== null && isFinite(d) && isFinite(p) && d*p < 0 && Math.abs(d) < 5 && Math.abs(p) < 5 && !reals.some(s => Math.abs(s-x) < .06)) return fail(k, `missed root near ${x.toFixed(2)}: ${q} => ${a.s}`); p = d }
}
for(const [key, sec] of Object.entries(PRACTICE)){
  if(!key.startsWith(pre)) continue; if(!T.sec[key]) fail(key, "not in track.js");
  if(sec.viz){ const lo = {}, hi = {}, mid = {}; for(const [k,v] of Object.entries(sec.viz.sl)){ lo[k]=v[1]; hi[k]=v[2]; mid[k]=v[4] } for(const p of [lo,mid,hi]){ try{ [FIG(sec.viz.f(p)), sec.viz.f2 ? FIG(sec.viz.f2(p)) : ""].forEach(g => { if(/NaN|undefined/.test(g)) fail(key, "viz draws NaN " + JSON.stringify(p)) }); render(key+" viz", sec.viz.say(p)) }catch(e){ fail(key, "viz " + e.message + JSON.stringify(p)) } } }
  for(const s of sec.skills){ render(s.id, s.idea); const qs = new Set();
    for(let i = 0; i < 150; i++){ setSeed(i*7919+13); n++; let r; try{ r = s.gen() }catch(e){ fail(s.id, "gen " + e.stack.split("\n").slice(0,2).join(" ")); continue }
      const [q,a,steps,fig] = r; qs.add(q + a.s); try{ [q,...steps].forEach(h => render(s.id, h)); if(a.kind === "choice"){ const o = [a.right,...a.wrong]; o.forEach(h => render(s.id, h)); if(new Set(o).size !== o.length) fail(s.id, "duplicate choice " + o) } else { try{ tex(a.s) }catch(e){ fail(s.id, "ans tex " + a.s + " " + e.message) } }
        const c = check(a, a.s); if(!c.ok) fail(s.id, `own answer refused: ${q} => ${a.s} ${JSON.stringify(c)}`); if(!["choice"].includes(a.kind) && a.s !== "17" && check(a, a.kind === "eq" ? "x=17.3" : a.kind === "iv" ? "(17,18)" : "917.31").ok) fail(s.id, "accepts junk " + a.s);
        const g = FIG(fig); if(/NaN|undefined/.test(g)) fail(s.id, "figure NaN " + JSON.stringify(fig)); if(i < 60) resub(s.id, q, a);
      }catch(e){ fail(s.id, e.stack.split("\n").slice(0,3).join(" ") + " | " + q) } }
    if(qs.size < (r => 5)()) console.log("few variants", s.id, qs.size);
  }
}
if(typeof PROJ !== "undefined") for(const [k,p] of Object.entries(PROJ)){ if(!k.startsWith(pre)) continue; [p.story,p.decide,p.explain].forEach(h => render("proj "+k, h)); p.tasks.forEach((t,i) => { const id = `proj ${k} ${i+1}`; render(id,t.q); t.steps.forEach(s => render(id,s)); if(!check(t.a, t.a.s).ok) fail(id, "own answer refused " + JSON.stringify(check(t.a,t.a.s))); if(/NaN|undefined/.test(FIG(t.fig))) fail(id,"fig") }) }
const miss = T.courses.filter(c => c.ready).flatMap(c => c.chapters.flatMap(h => h.secs)).filter(s => s.key.startsWith(pre) && !PRACTICE[s.key]).map(s => s.key); if(miss.length) console.log("sections without practice:", miss.join(" "));
console.log(`${n} problems, ${Object.values(PRACTICE).reduce((t,s) => t+s.skills.length,0)} skills, ${bad} failures`); process.exit(bad ? 1 : 0);
