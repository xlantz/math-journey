/* Checks the practice pages' math. Run: node tests/practice.test.js [section prefix]
   Every generator runs many times: its own answer must be accepted, all its math must read,
   its picture must draw, and equation-type answers are re-checked by substitution. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
global.MX = require(root + "/assets/mathcore.js"); const FIG = require(root + "/assets/figs.js");
require(root + "/data/chapter-projects.js"); require(root + "/data/chapter-projects-calc.js");
require(root + "/data/chapter-projects.js"); require(root + "/data/chapter-projects-adv.js");
fs.readdirSync(root + "/data/practice").forEach(f => require(root + "/data/practice/" + f));
const T = require(root + "/data/track.js"), {check, ev, T: tex, setSeed} = MX, pre = process.argv[2] || "", katex = require(root + "/assets/katex/katex.min.js");
let bad = 0, n = 0; const seen = {}, fail = (k, m) => { bad++; seen[k] = (seen[k]||0)+1; if(seen[k] < 4) console.log("FAIL", k, m) };
/* what the page shows must mean what was written: read the TeX back and compare values, so a lost parenthesis or sign is caught */
const back = t => { let s = t.replace(/\{,\}|\\mathopen\{\}/g,"").replace(/([a-zA-Z])_\{(\w)\}/g,"$1_$2"), p; do { p = s; s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g, "root_($1)($2)").replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)").replace(/([\^_])\{([^{}]*)\}/g, "$1($2)") } while(s !== p);
  return s.replace(/\\left\|/g,"|(").replace(/\\right\|/g,")|").replace(/\\left|\\right/g,"").replace(/\\cdot|\\,/g,"*").replace(/\\pm/g,"±").replace(/\\le\b/g,"<=").replace(/\\ge\b/g,">=").replace(/\\ne\b/g,"!=").replace(/\\infty/g,"inf").replace(/\\/g," ") };
const vals = (s, i) => { const n = MX.parse(s), e = {}; MX.varsOf(n).forEach(v => e[v] = 0.83+0.037*(v.charCodeAt(0)-64)+0.11*(v.charCodeAt(2)%7||0)+0.21*i); return (n.k === "rel" ? n.parts : [n]).map(x => MX.evalN(x,e)) };
const seenTex = new Set();
function faithful(k, s, t){ if(/(?:^|[^a-z\\])(?:[a-z] ){3,}[a-z]\b/.test(t)) fail(k, "a word was split into letters: " + t);
  if(seenTex.has(s) || /[;U]|^\s*[\[(<].*,|,/.test(s) || /begin|langle|text/.test(t) || /[fgh]\([^()]*\)\^/.test(s)) return; seenTex.add(s); let a; try{ a = [vals(s,0),vals(s,1)] }catch(e){ return }
  let b; try{ b = [vals(back(t),0),vals(back(t),1)] }catch(e){ return fail(k, `reads back badly: ${s} -> ${t} (${e.message})`) }
  if(a.some((x,i) => x.length !== b[i].length || x.some((v,j) => [0,1].some(c => isFinite(v[c]) && Math.abs(v[c]-b[i][j][c]) > 1e-6*Math.max(1,Math.abs(v[c])))))) fail(k, `shows something else: ${s} -> ${t}`);
}
const render = (k, h) => { String(h).replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { try{ katex.renderToString(t,{throwOnError:true,strict:"ignore"}) }catch(e){ fail(k, "tex " + t + " " + e.message) } return "" }).replace(/\[\[([\s\S]+?)\]\](?!\])/g, (_, s) => { try{ faithful(k, s, tex(s)); katex.renderToString(tex(s),{throwOnError:true,strict:"ignore"}) }catch(e){ fail(k, "math " + s + " " + e.message) } return "" }); if(/\bundefined,|NaN|-?Infinity\b(?! always)|\[object/.test(h)) fail(k, "text " + h) };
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
/* calculus answers carry chk, and are re-checked with numbers: a derivative by a small step, an integral by summing or by differentiating it, a limit by getting close */
const simp = (f, a, b, n = 2000) => { const h = (b-a)/n; let t = f(a)+f(b); for(let i = 1; i < n; i++) t += f(a+i*h)*(i%2 ? 4 : 2); return t*h/3 };
function calc(k, q, a){
  const [t, f, x, y, v = "x"] = a.chk, F = (s,w = "x") => u => ev(s, {[w]:u}), near = (p,r,e) => Math.abs(p-r) <= e*Math.max(1,Math.abs(r)), no = m => fail(k, `calc ${t}: ${q} => ${a.s} ${m||""}`);
  if(t === "d" || t === "int"){ const w = x || "x", lo = F(t === "d" ? f : a.s.replace(/\+C$/,""), w), hi = F(t === "d" ? a.s : f, w); let c = 0; for(const p of [.05,.11,.17,.31,.77,1.23,1.9,2.6,-.42,-1.37]){ const h = 1e-5, d = (lo(p+h)-lo(p-h))/(2*h), s = hi(p); if(!isFinite(d) || !isFinite(s)) continue; c++; if(!near(d,s,1e-4)) return no(`at ${p}: ${d} vs ${s}`) } if(c < 2) no("no sample points") }
  if(t === "def"){ const r = simp(F(f,v), ev(x), ev(y)); if(!near(r, ev(a.s), 1e-4)) no(r) }
  if(t === "lim"){ const at = ev(x), s = ev(a.s), g = F(f), e = isFinite(at) ? (y === "-" ? [at-1e-4] : y === "+" ? [at+1e-4] : [at-1e-4,at+1e-4]) : [Math.sign(at)*1e4]; e.forEach(p => { const r = g(p); if(isFinite(s) ? !near(r,s,3e-3) : !(r*Math.sign(s) > 40)) no(r) }) }
  if(t === "imp"){ let c = 0; const G = (p,r) => ev(f,{x:p,y:r}), h = 1e-5; for(const [p,r] of [[.7,1.3],[1.4,.6],[2.1,1.7]]){ const d = -(G(p+h,r)-G(p-h,r))/(G(p,r+h)-G(p,r-h)), s = ev(a.s,{x:p,y:r}); if(!isFinite(d) || !isFinite(s)) continue; c++; if(!near(d,s,1e-4)) no(d) } if(!c) no("no sample points") }
  if(t === "pd"){ let c = 0; for(const [p,r] of [[.7,1.3],[1.4,.6],[2.1,1.7]]){ const h = 1e-5, G = d => ev(f, x === "x" ? {x:p+d,y:r} : {x:p,y:r+d}), d = (G(h)-G(-h))/(2*h), w = ev(a.s,{x:p,y:r}); if(!isFinite(d) || !isFinite(w)) continue; c++; if(!near(d,w,1e-4)) return no(d) } if(!c) no("no sample points") }
  if(t === "dbl"){ const [, , p, r, lo, hi] = a.chk, v = simp(u => simp(w => ev(f,{x:u,y:w}), ev(lo,{x:u}), ev(hi,{x:u}), 40), ev(p), ev(r), 40); if(!near(v, ev(a.s), 1e-5)) no(v) }
  if(t === "sum"){ let r = 0; for(let i = x; i < 160; i++){ const w = ev(f,{n:i}); if(isFinite(w)) r += w } if(!near(r, ev(a.s), 1e-4)) no(r) }
  if(t === "limn"){ const r = ev(f,{n:1e5}); if(!near(r, ev(a.s), 3e-3)) no(r) }
  if(["mv","inv","eig","evec","nul","rank","ls","sim"].includes(t)) linear(k, q, a, no);
  if(t === "ode"){ const g = u => ev(a.s,{x:u}); let c = 0; for(const u of [.13,.41,.87,-.32]){ const h = 1e-3, y = g(u), P = (g(u+h)-g(u-h))/(2*h), Q = (g(u+h)-2*y+g(u-h))/(h*h), v = ev(f,{x:u,y,p:P,q:Q}); if(![y,P,Q,v].every(isFinite)) continue; c++; if(Math.abs(v) > 2e-3*(1+Math.abs(y)+Math.abs(P)+Math.abs(Q))) return no(`residual ${v} at ${u}`) } if(!c) no("no sample points"); if(x){ if(!near(g(x[0]),x[1],1e-7)) no("start"); if(x.length > 2 && !near((g(x[0]+1e-5)-g(x[0]-1e-5))/2e-5,x[2],1e-4)) no("start slope") } }
  if(t === "val"){ if(!near(ev(f), ev(a.s), x || 1e-6)) no(ev(f)) }
}
/* linear algebra answers are put back into the matrix they came from */
function linear(k, q, a, no){
  const [t, X, y, flat] = a.chk, num = s => s.split(",").map(u => ev(u)), vec = () => num(a.s.replace(/[<>()]/g,"")), rows = () => a.s.split(";").map(num), eq = (p,r) => Math.abs(p-r) < 1e-8;
  const dot = (p,r) => p.reduce((s,u,i) => s+u*r[i],0), mv = (M,p) => M.map(r => dot(r,p)), mul = (M,N) => M.map(r => N[0].map((_,j) => r.reduce((s,u,i) => s+u*N[i][j],0))), same = (M,N) => M.every((r,i) => r.every((u,j) => eq(u,N[i][j])));
  const det = M => M.length === 1 ? M[0][0] : M[0].reduce((s,u,j) => s+(j%2?-1:1)*u*det(M.slice(1).map(r => r.filter((_,i) => i !== j))),0), cols = M => M[0].map((_,j) => M.map(r => r[j]));
  if(t === "mv" && !mv(X,vec()).every((u,i) => eq(u,y[i]))) no();
  if(t === "inv" && !same(mul(X,rows()), X.map((r,i) => r.map((_,j) => +(i===j))))) no();
  if(t === "sim" && !same(mul(y,rows()), mul(X,y))) no();
  if(t === "eig"){ const l = num(a.s), tr = X.reduce((s,r,i) => s+r[i],0); if(!l.every(v => eq(det(X.map((r,i) => r.map((u,j) => u-(i===j?v:0)))),0))) no(); if(l.length === X.length && !eq(l.reduce((s,u) => s+u,0),tr)) no("trace") }
  if(t === "evec"){ const w = vec(); if(!w.some(Boolean) || !mv(X,w).every((u,i) => eq(u,y*w[i]))) no() }
  if(t === "nul"){ const w = vec(); if(!w.some(Boolean) || !mv(X,w).every(u => eq(u,0))) no() }
  if(t === "ls"){ const w = vec(), fit = flat ? w : mv(X,w); if(!cols(X).every(c => eq(dot(c,y.map((u,i) => u-fit[i])),0))) no(); if(flat && !X.every((r,i) => X.every((s,j) => eq(r[0]*w[j],s[0]*w[i])))) no("off the line") }
  if(t === "rank"){ /* biggest square piece with a nonzero determinant */ const sub = (n,m) => m === 0 ? [[]] : n < m ? [] : [...sub(n-1,m), ...sub(n-1,m-1).map(c => [...c,n-1])]; let r = 0; for(let m = 1; m <= Math.min(X.length,X[0].length); m++) if(sub(X.length,m).some(R => sub(X[0].length,m).some(C => !eq(det(R.map(i => C.map(j => X[i][j]))),0)))) r = m; if(r !== ev(a.s)) no(r) }
}
/* proofs: lines must differ, a swap must be refused unless the two lines may go in any order, and a model must come with points to tick */
function proofOk(k, a, steps){
  if(a.kind === "proof"){ a.points.forEach(h => render(k, h)); if(a.points.length < 2 || steps.length < 2) fail(k, "thin proof"); return }
  const o = [...a.lines, ...a.extra]; o.forEach(h => render(k, h)); if(new Set(o).size !== o.length) fail(k, "duplicate line"); if(a.lines.length < 3) fail(k, "too few lines");
  a.lines.slice(1).forEach((_,i) => { const g = a.lines.map((_,j) => j); [g[i],g[i+1]] = [g[i+1],g[i]]; if(check(a, g.join(",")).ok !== (a.rank[i] === a.rank[i+1])) fail(k, "swap of line " + (i+1)) });
  if(check(a, a.s + "," + a.lines.length).ok || check(a, a.s.slice(0,-2)).ok) fail(k, "accepts a proof of the wrong length");
}
for(const [key, sec] of Object.entries(PRACTICE)){
  if(!key.startsWith(pre)) continue; if(!T.sec[key]) fail(key, "not in track.js");
  if(sec.viz){ const lo = {}, hi = {}, mid = {}; for(const [k,v] of Object.entries(sec.viz.sl)){ lo[k]=v[1]; hi[k]=v[2]; mid[k]=v[4] } for(const p of [lo,mid,hi]){ try{ [FIG(sec.viz.f(p)), sec.viz.f2 ? FIG(sec.viz.f2(p)) : ""].forEach(g => { if(/NaN|undefined/.test(g)) fail(key, "viz draws NaN " + JSON.stringify(p)) }); render(key+" viz", sec.viz.say(p)) }catch(e){ fail(key, "viz " + e.message + JSON.stringify(p)) } } }
  for(const s of sec.skills){ render(s.id, s.idea); const qs = new Set();
    for(let i = 0; i < 150; i++){ setSeed(i*7919+13); n++; let r; try{ r = s.gen() }catch(e){ fail(s.id, "gen " + e.stack.split("\n").slice(0,2).join(" ")); continue }
      const [q,a,steps,fig] = r; qs.add(q + a.s); try{ [q,...steps].forEach(h => render(s.id, h)); if(a.kind === "choice"){ const o = [a.right,...a.wrong]; o.forEach(h => render(s.id, h)); if(new Set(o).size !== o.length) fail(s.id, "duplicate choice " + o) } else if(a.kind === "order" || a.kind === "proof") proofOk(s.id, a, steps); else { try{ faithful(s.id, a.s, tex(a.s)) }catch(e){ fail(s.id, "ans tex " + a.s + " " + e.message) } }
        const c = check(a, a.s); if(!c.ok) fail(s.id, `own answer refused: ${q} => ${a.s} ${JSON.stringify(c)}`); if(!["choice"].includes(a.kind) && a.s !== "17" && check(a, a.kind === "eq" ? "x=17.3" : a.kind === "iv" ? "(17,18)" : "917.31").ok) fail(s.id, "accepts junk " + a.s);
        const g = FIG(fig); if(/NaN|undefined/.test(g)) fail(s.id, "figure NaN " + JSON.stringify(fig)); if(i < 60) resub(s.id, q, a); if(a.chk && i < 60) calc(s.id, q, a);
      }catch(e){ fail(s.id, e.stack.split("\n").slice(0,3).join(" ") + " | " + q) } }
    if(qs.size < (r => 5)()) console.log("few variants", s.id, qs.size);
  }
}
if(typeof PROJ !== "undefined") for(const [k,p] of Object.entries(PROJ)){ if(!k.startsWith(pre)) continue; [p.story,p.decide,p.explain].forEach(h => render("proj "+k, h)); p.tasks.forEach((t,i) => { const id = `proj ${k} ${i+1}`; render(id,t.q); if(["order","proof"].includes(t.a.kind)) proofOk(id,t.a,t.steps); if(t.a.chk) calc(id,t.q,t.a); t.steps.forEach(s => render(id,s)); if(!check(t.a, t.a.s).ok) fail(id, "own answer refused " + JSON.stringify(check(t.a,t.a.s))); if(/NaN|undefined/.test(FIG(t.fig))) fail(id,"fig") }) }
const miss = T.courses.filter(c => c.ready).flatMap(c => c.chapters.flatMap(h => h.secs)).filter(s => s.key.startsWith(pre) && !PRACTICE[s.key]).map(s => s.key); if(miss.length) console.log("sections without practice:", miss.join(" "));
console.log(`${n} problems, ${Object.values(PRACTICE).reduce((t,s) => t+s.skills.length,0)} skills, ${bad} failures`); process.exit(bad ? 1 : 0);
