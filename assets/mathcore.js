/* Math engine for the practice pages: reads typed math, shows it as real notation, and checks answers.
   No page code in here, so tests/ can run it in Node. Expressions are plain text such as
   "(3x-1)/(x+2)", "2sqrt(5)", "x^(2/3)", "sin(2x)". */
(function(root){
"use strict";
const FN = ["arcsin","arccos","arctan","asin","acos","atan","sinh","cosh","tanh","sqrt","cbrt","root","sin","cos","tan","sec","csc","cot","log","exp","ln"];
const CONST = ["theta","alpha","beta","lambda","sigma","delta","gamma","rho","mu","phi","inf","pi"];
const ALIAS = {asin:"arcsin", acos:"arccos", atan:"arctan"};
class MathError extends Error {}
const bad = m => { throw new MathError(m) };

function norm(s){
  return String(s).replace(/[−–—]/g,"-").replace(/[×·⋅]/g,"*").replace(/÷/g,"/").replace(/²/g,"^2").replace(/³/g,"^3").replace(/⁴/g,"^4")
    .replace(/√/g,"sqrt").replace(/∞/g,"inf").replace(/infinity|infty|\boo\b/gi,"inf").replace(/π/g,"pi").replace(/θ/g,"theta").replace(/λ/g,"lambda").replace(/σ/g,"sigma").replace(/μ|µ/g,"mu").replace(/ρ/g,"rho").replace(/δ/g,"delta").replace(/γ/g,"gamma").replace(/α/g,"alpha").replace(/β/g,"beta")
    .replace(/≤|=</g,"<=").replace(/≥/g,">=").replace(/≠/g,"!=").replace(/∪/g,"U").replace(/\*\*/g,"^").replace(/\u00a0/g," ").trim();
}
function lex(s){
  const out = []; let i = 0; s = norm(s);
  while(i < s.length){
    const c = s[i], rest = s.slice(i); let m;
    if(/\s/.test(c)){ i++; continue }
    if((m = /^(\d+\.?\d*|\.\d+)/.exec(rest))){ out.push({t:"n", v:parseFloat(m[1]), s:m[1]}); i += m[1].length; continue }
    if(/[a-zA-Z]/.test(c)){
      const low = rest.toLowerCase(), f = FN.find(x => low.startsWith(x));
      if(f){ out.push({t:"f", v:ALIAS[f] || f}); i += f.length; continue }
      const k = CONST.find(x => low.startsWith(x));
      if(k){ out.push({t:"v", v:k}); i += k.length; continue }
      m = /^[a-zA-Z](_[a-zA-Z0-9])?/.exec(rest); out.push({t:"v", v:m[0]}); i += m[0].length; continue;
    }
    if((m = /^(<=|>=|!=)/.exec(rest))){ out.push({t:m[1]}); i += 2; continue }
    if("+-*/^()[]{}|=<>±!_'".includes(c)){ out.push({t: "[{".includes(c) ? "(" : "]}".includes(c) ? ")" : c}); i++; continue }
    bad(`I can't read "${c}"`);
  }
  return out;
}
function parse(src){
  const T = lex(src); let p = 0, bars = 0;
  if(!T.length) bad("Type an answer first");
  const peek = () => T[p] ? T[p].t : null, eat = t => { if(peek() !== t) bad(t === ")" ? "A parenthesis is not closed" : `Expected ${t}`); return T[p++] };
  const REL = ["=","<",">","<=",">=","!="];
  function rel(){ const parts = [add()], ops = []; while(REL.includes(peek())){ ops.push(T[p++].t); parts.push(add()) } return ops.length ? {k:"rel", parts, ops} : parts[0] }
  function add(){
    let a = peek() === "±" ? (p++, {k:"pm", a:{k:"n", v:0}, b:term()}) : term();
    while(["+","-","±"].includes(peek())){ const o = T[p++].t; a = {k: o === "±" ? "pm" : o, a, b:term()} } return a;
  }
  const starts = t => t === "n" || t === "v" || t === "f" || t === "(" || (t === "|" && !bars);
  function term(){
    let a = unary();
    for(;;){
      const t = peek();
      if(t === "*" || t === "/"){ p++; a = {k:t, a, b:unary()} }
      else if(starts(t) && !(t === "n" && T[p-1].t === "n")) a = {k:"*", imp:true, a, b:power()};
      else return a;
    }
  }
  function unary(){ if(peek() === "-"){ p++; return {k:"neg", a:unary()} } if(peek() === "+"){ p++; return unary() } return power() }
  function expo(){ if(peek() === "-"){ p++; return {k:"neg", a:expo()} } return power() }
  function power(){ let a = atom(); while(peek() === "!"){ p++; a = {k:"!", a} } if(peek() === "^"){ p++; a = {k:"^", a, b:expo()} } return a }
  function atom(){
    const t = T[p]; if(!t) bad("Something is missing at the end");
    if(t.t === "n"){ p++; return {k:"n", v:t.v, s:t.s} }
    if(t.t === "v"){ p++; return {k:"v", v:t.v} }
    if(t.t === "("){ p++; const sv = bars; bars = 0; const a = rel(); eat(")"); bars = sv; return {...a, par:true} }
    if(t.t === "|"){ p++; bars++; const a = add(); eat("|"); bars--; return {k:"abs", a} }
    if(t.t === "f"){
      p++; let base = null, pw = null, name = t.v;
      if(peek() === "_"){ p++; base = atom() }
      if(peek() === "^"){ p++; pw = expo(); if(pw.k === "neg" && pw.a.v === 1 && ["sin","cos","tan"].includes(name)){ name = "arc" + name; pw = null } }
      let a;
      if(peek() === "(") a = atom();
      else if(["sqrt","cbrt","root"].includes(name)) a = atom();
      else { a = unary(); while(peek() === "n" || peek() === "v") a = {k:"*", imp:true, a, b:power()} }
      const f = {k:"f", f:name, a, base}; return pw ? {k:"^", a:f, b:pw} : f;
    }
    bad(`Something is missing near "${t.t}"`);
  }
  const r = rel(); if(p < T.length) bad(T[p].t === ")" ? "There is an extra )" : "I couldn't read that"); return r;
}

/* ---------- complex arithmetic ---------- */
const C = {
  add:(a,b)=>[a[0]+b[0],a[1]+b[1]], sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],
  mul:(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
  div:(a,b)=>{ if(!b[1]) return [a[0]/b[0],a[1]/b[0]]; const d=b[0]*b[0]+b[1]*b[1]; return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d] },
  exp:a=>{ const r=Math.exp(a[0]); return a[1]?[r*Math.cos(a[1]),r*Math.sin(a[1])]:[r,0] },
  ln:a=>a[1]===0&&a[0]>0?[Math.log(a[0]),0]:[Math.log(Math.hypot(a[0],a[1])),Math.atan2(a[1],a[0])],
  sqrt:a=>{ if(!a[1]) return a[0]>=0?[Math.sqrt(a[0]),0]:[0,Math.sqrt(-a[0])]; const r=Math.hypot(a[0],a[1]),s=Math.sqrt((r+a[0])/2); return [s,(a[1]<0?-1:1)*Math.sqrt((r-a[0])/2)] },
  pow:(a,b)=>{
    if(!a[1]&&!b[1]){
      if(a[0]>=0||Number.isInteger(b[0])) return [Math.pow(a[0],b[0]),0];
      for(const q of [3,5,7,9]){ const n=b[0]*q; if(Math.abs(n-Math.round(n))<1e-9) return [(Math.round(n)%2?-1:1)*Math.pow(-a[0],b[0]),0] }
    }
    if(!b[1]&&Number.isInteger(b[0])&&Math.abs(b[0])<=60){ let r=[1,0]; for(let i=0;i<Math.abs(b[0]);i++) r=C.mul(r,a); return b[0]<0?C.div([1,0],r):r }
    if(!a[0]&&!a[1]) return [0,0];
    return C.exp(C.mul(b,C.ln(a)));
  }
};
const real1 = f => a => a[1] ? [NaN,NaN] : [f(a[0]),0];
const F = {
  sqrt:C.sqrt, cbrt:real1(Math.cbrt), ln:C.ln, exp:C.exp, sin:real1(Math.sin), cos:real1(Math.cos), tan:real1(Math.tan),
  sec:real1(x=>1/Math.cos(x)), csc:real1(x=>1/Math.sin(x)), cot:real1(x=>Math.cos(x)/Math.sin(x)),
  arcsin:real1(Math.asin), arccos:real1(Math.acos), arctan:real1(Math.atan), sinh:real1(Math.sinh), cosh:real1(Math.cosh), tanh:real1(Math.tanh)
};
function evalN(n, env){
  switch(n.k){
    case "n": return [n.v,0];
    case "v": if(env && env[n.v] !== undefined) return Array.isArray(env[n.v]) ? env[n.v] : [env[n.v],0];
      if(n.v === "pi") return [Math.PI,0]; if(n.v === "e") return [Math.E,0]; if(n.v === "i") return [0,1]; if(n.v === "inf") return [Infinity,0]; bad(`Unexpected letter ${n.v}`);
    case "+": return C.add(evalN(n.a,env),evalN(n.b,env));
    case "-": return C.sub(evalN(n.a,env),evalN(n.b,env));
    case "pm": { const b = evalN(n.b,env); return (env && env._pm === -1 ? C.sub : C.add)(evalN(n.a,env),b) }
    case "*": return C.mul(evalN(n.a,env),evalN(n.b,env));
    case "/": return C.div(evalN(n.a,env),evalN(n.b,env));
    case "neg": { const a = evalN(n.a,env); return [-a[0],a[1]?-a[1]:0] }
    case "^": return C.pow(evalN(n.a,env),evalN(n.b,env));
    case "!": { let v = evalN(n.a,env)[0], r = 1; for(let i=2;i<=v;i++) r*=i; return [r,0] }
    case "abs": { const a = evalN(n.a,env); return [Math.hypot(a[0],a[1]),0] }
    case "f": { const a = evalN(n.a,env);
      if(n.f === "log") return C.div(C.ln(a), n.base ? C.ln(evalN(n.base,env)) : [Math.LN10,0]);
      if(n.f === "root"){ return C.pow(a, C.div([1,0], n.base ? evalN(n.base,env) : [2,0])) }
      return F[n.f](a) }
    case "rel": bad("Leave out the = sign here");
  }
}
const cache = new Map();
const P = s => { let a = cache.get(s); if(!a){ a = parse(s); if(cache.size > 4000) cache.clear(); cache.set(s,a) } return a };
/* real value of an expression string (NaN when it is not real) */
const ev = (s, env) => { const v = evalN(P(String(s)), env); return Math.abs(v[1]) < 1e-9 ? v[0] : NaN };
const walk = (n, f) => { if(!n || typeof n !== "object") return; f(n); ["a","b","base"].forEach(k => n[k] && walk(n[k], f)); (n.parts||[]).forEach(x => walk(x, f)) };
const varsOf = n => { const s = new Set(); walk(n, x => { if(x.k === "v" && !["pi","e","i","inf"].includes(x.v)) s.add(x.v) }); return [...s] };
const has = (n, pred) => { let r = false; walk(n, x => { if(pred(x)) r = true }); return r };

/* ---------- expression -> TeX, tidying 1x, +0 and "+ -3" ---------- */
const GREEK = {theta:"\\theta",alpha:"\\alpha",beta:"\\beta",lambda:"\\lambda",sigma:"\\sigma",delta:"\\delta",gamma:"\\gamma",rho:"\\rho",mu:"\\mu",phi:"\\phi",pi:"\\pi",inf:"\\infty"};
const isZero = n => (n.k === "n" && n.v === 0) || (n.k === "neg" && isZero(n.a)) || (n.k === "*" && (isZero(n.a)||isZero(n.b))) || (n.k === "/" && isZero(n.a));
function sign(n){ /* pull a leading minus out: returns [negative?, node] */
  if(n.k === "neg"){ const [s,m] = sign(n.a); return [!s, m] }
  if(n.k === "*"){ const [s,a] = sign(n.a), [t,b] = n.b.k === "neg" ? sign(n.b) : [false,n.b]; return s||t ? [s!==t, {...n, a, b}] : [false,n] }
  if(n.k === "/"){ const [s,a] = sign(n.a), [t,b] = n.b.k === "neg" ? sign(n.b) : [false,n.b]; return s||t ? [s!==t, {...n, a, b}] : [false,n] }
  return [false,n];
}
function terms(n, neg, out){
  if(n.k === "+"){ terms(n.a, neg, out); terms(n.b, neg, out) }
  else if(n.k === "-"){ terms(n.a, neg, out); if(n.b.k === "+" || n.b.k === "-") out.push([!neg, n.b, "par"]); else terms(n.b, !neg, out) }
  else { const [s,m] = sign(n); if((m.k === "+" || m.k === "-") && s) out.push([neg!==s, m, "par"]); else if(m.k === "+" || m.k === "-") terms(m, neg!==s, out); else out.push([neg!==s, m]) }
  return out;
}
const par = s => `\\left(${s}\\right)`;
function factors(n, out){ if(n.k === "*"){ factors(n.a,out); const st = out.length; factors(n.b,out); if(!n.imp && out[st]) out[st].dot = true } else out.push({n}); return out }
function tx(n, inExp){
  switch(n.k){
    case "n": return n.s && n.s.includes(".") ? n.s : numStr(n.v);
    case "v": return GREEK[n.v] || (n.v.includes("_") ? n.v.replace("_","_{")+"}" : n.v);
    case "+": case "-": {
      let ts = terms(n,false,[]); const nz = ts.filter(t => !isZero(t[1])); ts = nz.length ? nz : [ts[0]];
      return ts.map(([s,m,pr],i) => (s ? (i ? " - " : "-") : (i ? " + " : "")) + (pr ? par(tx(m,inExp)) : tx(m,inExp))).join("");
    }
    case "pm": return (isZero(n.a) ? "" : tx(n.a,inExp)) + " \\pm " + tx(n.b,inExp);
    case "neg": { const [s,m] = sign(n); return (s ? "-" : "") + (["+","-","pm"].includes(m.k) ? par(tx(m,inExp)) : tx(m,inExp)) }
    case "*": {
      const [s,m] = sign(n); if(s) return "-" + tx(m,inExp);
      let fs = factors(n,[]); if(fs.length > 1){ const k = fs.filter(f => !(f.n.k === "n" && f.n.v === 1)); fs = k.length ? k : [fs[0]] }
      let r = "", prev = null;
      fs.forEach(f => {
        const sum = ["+","-","pm","neg","rel"].includes(f.n.k), t = sum && fs.length > 1 ? par(tx(f.n,inExp)) : tx(f.n,inExp);
        const frac = x => x && x.k === "/";
        r += (prev && (/^[\d.]/.test(t) || (frac(prev.n) && frac(f.n)) || (f.dot && prev.n.k === "n" && f.n.k === "/")) ? " \\cdot " : prev && prev.n.k === "f" && !/^\\left/.test(t) ? "\\," : prev && /[a-z]$/.test(r) && /^[a-zA-Z]/.test(t) ? " " : "") + t; prev = f });
      return r;
    }
    case "/": { const [s,m] = sign(n); if(s) return "-" + tx(m,inExp);
      if(inExp){ const w = x => ["+","-","*","/","pm"].includes(x.k) ? "("+tx(x,true)+")" : tx(x,true); return w(n.a)+"/"+w(n.b) }
      return `\\frac{${tx(n.a)}}{${tx(n.b)}}` }
    case "^": {
      if(n.b.k === "n" && n.b.v === 1) return tx(n.a,inExp);
      if(n.a.k === "f" && !["sqrt","cbrt","root","exp"].includes(n.a.f) && n.b.k === "n") return fx(n.a, `^{${tx(n.b,true)}}`, inExp);
      const b = tx(n.a,inExp), wrap = !(n.a.k === "n" || n.a.k === "v" || n.a.k === "abs"); return `${wrap ? par(b) : b}^{${tx(n.b,true)}}`;
    }
    case "!": return (["n","v"].includes(n.a.k) ? tx(n.a) : par(tx(n.a))) + "!";
    case "call": return `${tx(n.a)}\\mathopen{}${par(tx(n.b,inExp))}`;
    case "abs": return `\\left|${tx(n.a,inExp)}\\right|`;
    case "f": return fx(n,"",inExp);
    case "rel": return n.parts.map((x,i) => (i ? " " + ({"<=":"\\le",">=":"\\ge","!=":"\\ne"}[n.ops[i-1]] || n.ops[i-1]) + " " : "") + tx(x)).join("");
  }
}
function fx(n, pw, inExp){
  const a = tx(n.a,inExp);
  if(n.f === "sqrt") return `\\sqrt{${a}}`; if(n.f === "cbrt") return `\\sqrt[3]{${a}}`; if(n.f === "root") return `\\sqrt[${tx(n.base)}]{${a}}`;
  if(n.f === "exp") return `e^{${tx(n.a,true)}}`;
  const nm = n.f.startsWith("arc") ? `\\${n.f.slice(3)}^{-1}` : "\\" + n.f, simple = n.a.k === "v" || (n.a.k === "n");
  return `${nm}${n.base ? `_{${tx(n.base)}}` : ""}${pw}${simple ? " " + a : par(a)}`;
}
const numStr = v => { if(!isFinite(v)) return v > 0 ? "\\infty" : "-\\infty"; const s = String(+v.toFixed(10)), [w,d] = s.split("."); return w.length > 4 ? w.replace(/\B(?=(\d{3})+$)/g,"{,}") + (d ? "." + d : "") : s };
function splitTop(s, seps){
  const out = []; let d = 0, cur = "";
  for(const c of s){ if("([{<".includes(c) && c !== "<") d++; if(")]}".includes(c)) d--; if(!d && seps.includes(c)){ out.push(cur); cur = "" } else cur += c }
  out.push(cur); return out;
}
/* f(4) is a function value, not f times 4: find these before any sign or 1 is tidied away */
const FV = new Set([..."fghpqrsuvABCDFGHJKLMNPQRSTVW"]), isFn = n => (n.k === "v" && FV.has(n.v)) || (n.k === "^" && n.a.k === "v" && FV.has(n.a.v) && n.b.k === "neg");
function call(n){
  if(n.k !== "*" || !n.imp) return n; if(n.a.k === "neg" && !n.a.par) return {k:"neg", a:call({...n, a:n.a.a})};
  if(n.b.k === "^" && n.b.a.par && n.a.k === "v" && "fgh".includes(n.a.v)) return {k:"^", a:{k:"call", a:n.a, b:n.b.a}, b:n.b.b};
  if(!n.b.par) return n; if(n.a.k === "v" && !n.a.par && call({...n.b, par:false}).k === "call") return {k:"call", a:n.a, b:n.b};
  if(isFn(n.a)) return {k:"call", a:n.a, b:n.b};
  return n.a.k === "*" && !n.a.par && isFn(n.a.b) ? {...n, a:n.a.a, b:{k:"call", a:n.a.b, b:n.b}} : n;
}
/* drop a power of 1, a factor of 1 in front and a division by 1 before showing */
function tidy(n){
  n = call(n); const m = {...n}; ["a","b","base"].forEach(k => { if(n[k] && typeof n[k] === "object") m[k] = tidy(n[k]) }); if(n.parts) m.parts = n.parts.map(tidy);
  if(m.k === "*"){ const u = x => x.k === "n" && x.v === 1 && x.s === "1" ? 1 : x.k === "neg" && x.a.k === "n" && x.a.v === 1 ? -1 : 0, b = {...m.b, par:true}; if(u(m.a) === 1) return b; if(u(m.a) === -1) return {k:"neg", a:b, par:n.par}; if(u(m.b) === 1) return {...m.a, par:true}; if(u(m.b) === -1) return {k:"neg", a:{...m.a, par:true}, par:n.par} }
  const one = m.b && m.b.k === "n" && m.b.v === 1; return one && (m.k === "^" || (m.k === "/" && m.a.k !== "n")) ? {...m.a, par:true} : m;
}
/* text -> TeX, also handling points, intervals, unions, lists and matrices */
function T(src){
  const nv = /^([^<>=]+)=(<.*>)$/.exec(String(src)); if(nv) return `${T(nv[1])} = ${T(nv[2])}`; /* before norm, which reads =< as at most */
  let s = norm(src);
  if(s === "none") return "\\text{no solution}";
  if(s === "all") return "(-\\infty, \\infty)";
  if(/U/.test(s)) return splitTop(s,"U").map(x => T(x)).join(" \\cup ");
  if(/;/.test(s)) return "\\begin{bmatrix}" + s.replace(/^\[|\]$/g,"").split(";").map(r => splitTop(r,",").map(x => T(x)).join(" & ")).join(" \\\\ ") + "\\end{bmatrix}";
  const fv = /^([a-zA-Z])\(([a-z](?:,[a-z])+)\)(?:=(.*))?$/.exec(s); if(fv) return `${fv[1]}(${fv[2]})${fv[3] ? " = " + T(fv[3]) : ""}`;
  const v = /^<(.*)>$/.exec(s); if(v) return `\\left\\langle ${splitTop(v[1],",").map(T).join(", ")}\\right\\rangle`;
  const cs = splitTop(s,","); if(cs.length > 1) return cs.map(T).join(",\\; ");
  const m = /^([(\[])(.*)([)\]])$/.exec(s);
  if(m){ const inner = splitTop(m[2],","); if(inner.length > 1) return `\\left${m[1]}${inner.map(T).join(", ")}\\right${m[3]}` }
  return tx(tidy(P(s)));
}

/* ---------- answers ---------- */
const O = (kind, s, o) => ({kind, s:String(s), ...(o||{})});
const A = {
  n:(s,o)=>O("num",s,o),            // one number: "5/3", "2sqrt(5)", "3-2i". o.tol: allowed rounding, o.unit
  L:(s,o)=>O("list",s,o),           // all solutions: "2,-3" or "none"
  x:(s,o)=>O("expr",s,o),           // an expression with letters. o.fac: needed factors, o.expand, o.C, o.pos, o.test
  q:(s,o)=>O("eq",s,o),             // an equation such as "x^2+y^2=25"
  iv:(s,o)=>O("iv",s,o),            // interval notation: "(-inf,3]U(5,inf)", "all", "none"
  p:(s,o)=>O("pts",s,o),            // points or vectors: "(3,-2)" or "(1,2),(3,4)". o.dir: any nonzero multiple will do
  m:(s,o)=>O("mat",s,o),            // matrix "1,2;3,4"
  c:(right,...wrong)=>({kind:"choice", s:right, right, wrong}),
  /* the lines of a proof, to be put in order. A nested list holds lines that can go in any order. extra: lines that don't belong */
  o:(lines,extra=[])=>{ const rank = lines.flatMap((l,i) => [].concat(l).map(() => i)), all = lines.flat(); return {kind:"order", s:all.map((_,i) => i).join(","), lines:all, rank, extra} },
  /* a proof written by the learner, who then ticks off each point after seeing the model */
  pf:(...points)=>({kind:"proof", s:"all", points})
};
const NONE = /^(no( real)? (sol\w*|answers?|intervals?)|none|dne|does not exist|undefined|empty( set)?|∅|\{\s*\})$/i, ALL = /^(all( real)?( numbers?)?|all reals?|R|ℝ|always true)$/i;
const FNAMES = n => { const s = new Set(); walk(n, x => { if(x.k === "f") s.add(x.f) }); return s };
const sqfree = v => { if(!Number.isInteger(v)) return true; for(let d=2;d*d<=Math.abs(v);d++) if(v % (d*d) === 0) return false; return true };
function guard(node, spec, canon){ /* right value, wrong form: a nudge, never a miss */
  const okF = FNAMES(canon), okPow = has(canon, x => x.k === "^");
  for(const f of FNAMES(node)) if(!["sqrt","cbrt","root"].includes(f) && !okF.has(f)) return `Work out the ${f} part and type the value.`;
  if(!okPow && has(node, x => x.k === "^")) return "Work out the power and type the value.";
  if(has(node, x => x.k === "!") && !has(canon, x => x.k === "!")) return "Work out the factorial and type the value.";
  if(has(node, x => x.k === "f" && x.f === "sqrt" && x.a.k === "neg")) return "Pull the negative out of the root as i.";
  if(spec.surd && has(node, x => x.k === "f" && x.f === "sqrt" && x.a.k === "n" && !sqfree(x.a.v))) return "Right value, but the root still has a perfect square inside. Simplify it.";
  if(spec.std){ if(has(node, x => x.k === "/" && has(x.b, y => y.k === "v" && y.v === "i"))) return "Right value, but clear the i out of the denominator.";
    let mult = false; walk(node, x => { if(x.k === "*" && has(x.a, y => y.v === "i") && has(x.b, y => y.v === "i")) mult = true }); if(mult) return "Right value, but multiply it out to a + bi." }
  if(spec.reduced && node.k === "/" && node.a.k === "n" && node.b.k === "n"){ const g=(a,b)=>b?g(b,a%b):a; if(g(node.a.v,node.b.v) > 1) return "Right value, but reduce the fraction." }
  return null;
}
const close = (a,b,t) => !isFinite(a[0]) || !isFinite(b[0]) ? a[0] === b[0] : Math.abs(a[0]-b[0]) <= t && Math.abs(a[1]-b[1]) <= t;
function tolFor(raw, v, spec){
  if(spec.tol) return spec.tol; const m = [...raw.matchAll(/\.(\d+)/g)].map(x => x[1].length);
  const base = 1e-7 * Math.max(1, Math.hypot(v[0],v[1])); return m.length ? Math.max(base, 0.501 * Math.pow(10, -Math.max(...m))) : base;
}
const fewDec = raw => { const m = [...raw.matchAll(/\.(\d+)/g)].map(x => x[1].length); return m.length && Math.max(...m) < 2 };
function stripNum(s, spec){
  s = norm(s).replace(/\$/g,"").replace(/(\d),(?=\d{3}(\D|$))/g, spec.kind === "num" ? "$1" : "$1,").replace(/^[a-zA-Z](_?\d)?(\([a-z0-9]\))?\s*=\s*/,"");
  if(spec.unit) s = s.replace(new RegExp("\\s*(" + spec.unit + ")\\.?$","i"),"");
  return s.replace(/\s*(degrees?|°|%|percent|dollars?|units?|feet|ft|inches|in|miles|mi|mph|hours?|hrs?|people|years?|yrs?|days?|minutes?|min|seconds?|sec|meters?|radians?|rad)$/i,"").trim();
}
const pmVals = node => has(node, x => x.k === "pm") ? [evalN(node,{_pm:1}), evalN(node,{_pm:-1})] : [evalN(node)];
function parseList(str, spec){ return splitTop(str.replace(/\s+(or|and)\s+/gi,",").replace(/;/g,","),",").map(x => x.trim()).filter(Boolean).map(x => { const c = stripNum(x, {...spec, kind:"list"}); return {raw:c, node:parse(c)} }) }
function inter(s){ /* interval or inequality text -> [[lo,hi,loClosed,hiClosed]] */
  s = norm(s); if(ALL.test(s) || s === "all") return [[-Infinity,Infinity,false,false]]; if(NONE.test(s)) return [];
  const out = [], num = x => { const v = ev(x); if(Number.isNaN(v)) bad("I couldn't read an endpoint"); return v };
  if(/[<>]|!=/.test(s)){
    s.split(/\s+or\s+|,|U/i).forEach(part => {
      let n = parse(part); if(n.k !== "rel") bad("I couldn't read that inequality");
      const isV = x => x.k === "v" && !["pi","e","inf"].includes(x.v), val = x => evalN(x)[0];
      if(n.ops.length === 1){ let [a,b] = n.parts, o = n.ops[0]; if(isV(b) && !isV(a)){ [a,b] = [b,a]; o = {"<":">",">":"<","<=":">=",">=":"<="}[o] || o } if(!isV(a)) bad("Put the variable alone on one side"); const v = val(b);
        if(o === "!=") out.push([-Infinity,v,false,false],[v,Infinity,false,false]); else if(o[0] === "<") out.push([-Infinity,v,false,o === "<="]); else out.push([v,Infinity,o === ">=",false]) }
      else { let [a,,b] = n.parts, [o1,o2] = n.ops; if(!isV(n.parts[1])) bad("Put the variable in the middle"); if(o1[0] === ">"){ [a,b] = [b,a]; [o1,o2] = [o2,o1] } out.push([val(a),val(b),o1.includes("="),o2.includes("=")]) }
    });
  } else {
    splitTop(s.replace(/\s+or\s+|\s+u\s+/gi,"U"),"U").forEach(part => {
      const m = /^\s*([(\[])(.*)([)\]])\s*$/.exec(part), c = m && splitTop(m[2],","); if(!c || c.length !== 2) bad("Use interval notation, like (-inf, 3] or (2, 5)");
      out.push([num(c[0]),num(c[1]),m[1] === "[" && isFinite(num(c[0])),m[3] === "]" && isFinite(num(c[1]))]);
      if(out[out.length-1][0] > out[out.length-1][1]) bad("Write the smaller number first");
    });
  }
  out.sort((a,b) => a[0]-b[0]); const r = [];
  out.forEach(v => { const l = r[r.length-1]; if(l && (v[0] < l[1] || (v[0] === l[1] && (v[2]||l[3])))){ if(v[1] > l[1]){ l[1] = v[1]; l[3] = v[3] } } else r.push([...v]) }); return r;
}
function tuples(s){
  s = norm(s).replace(/<(.*?)>/g,"($1)").replace(/^\s*(\w+\s*=\s*)/,"").trim(); if(!/^[(\[]/.test(s) || splitTop(s,",").length > 1 && !splitTop(s,",").every(x => /^\s*[(\[]/.test(x))) s = "(" + s + ")";
  return splitTop(s.replace(/\)\s*(and|or|;)?\s*\(/gi,"),("),",").map(x => { const m = /^\s*[(\[](.*)[)\]]\s*$/.exec(x); if(!m) bad("Type it like (3, -2)"); return splitTop(m[1],",").map(y => { y = y.replace(/^\s*[a-z]\s*=/i,""); return {raw:y, node:parse(y)} }) });
}
const SAMP = [0.37,1.13,-0.71,2.29,-1.57,0.83,3.19,-2.43,1.71,0.19], mix = (i,j,pos) => { const v = SAMP[(i*3+j*7+i*j)%10] + 0.013*i + 0.029*j; return pos ? Math.abs(v)+0.05 : v };
function countFac(n){ /* how many variable factors are multiplied at the top level */
  if(n.k === "neg") return countFac(n.a); if(n.k === "*") return countFac(n.a) + countFac(n.b);
  if(!varsOf(n).length) return 0; if(n.k === "^" && n.b.k === "n" && Number.isInteger(n.b.v)) return countFac(n.a) * n.b.v; return 1;
}
/* returns {ok:true} | {ok:false} | {redo:"message"} (unreadable or wrong form: not counted as a miss) */
function check(spec, input){
  try{
    if(spec.kind === "proof") return {ok: input === "all"};
    if(spec.kind === "order"){ const g = String(input).split(",").filter(x => x !== "").map(Number), w = g.findIndex((v,i) => spec.rank[v] === undefined || spec.rank[v] !== spec.rank[i]); if(!g.length) return {redo:"Tap the lines in the order they should go."};
      return w < 0 && g.length === spec.lines.length ? {ok:true} : {ok:false, note: w < 0 ? "Good so far, but the proof isn't finished." : `Line ${w+1} is the first one out of place.`} }
    let s = norm(input); if(!s) return {redo:"Type an answer first."};
    if(spec.kind === "choice") return {ok: input === spec.right};
    if(spec.kind === "iv"){ const a = inter(spec.s), b = inter(s); return {ok: a.length === b.length && a.every((v,i) => [0,1].every(k => v[k] === b[i][k] || Math.abs(v[k]-b[i][k]) < 1e-6 * Math.max(1,Math.abs(v[k]))) && v[2] === b[i][2] && v[3] === b[i][3])} }
    if(spec.kind === "num" || spec.kind === "list"){
      if(NONE.test(s)) return spec.kind === "num" && /inf/.test(spec.s) ? {redo:"It does fail to be a number. Say which way it goes: inf or -inf."} : {ok: spec.s === "none"};
      if(ALL.test(s)) return {ok: spec.s === "all"};
      if(["none","all"].includes(spec.s)){ parseList(s,spec); return {ok:false} }
      const want = spec.kind === "num" ? [{raw:spec.s, node:parse(spec.s)}] : parseList(spec.s,{});
      const got = spec.kind === "num" ? [{raw:stripNum(s,spec)}].map(x => ({...x, node:parse(x.raw)})) : parseList(s,spec);
      for(const g of got) if(varsOf(g.node).length) return {redo:"Type only the value, without a letter in it."};
      const W = want.flatMap(w => pmVals(w.node).map(v => ({v}))), G = got.flatMap(g => pmVals(g.node).map(v => ({v, raw:g.raw, node:g.node})));
      if(spec.kind === "num" && G.length > 1) return {redo:"This one has a single answer."};
      const hit = g => W.findIndex(w => close(g.v,w.v,tolFor(g.raw,w.v,spec)));
      const hs = G.map(hit);
      if(hs.every(h => h >= 0) && new Set(hs).size === new Set(W.map((_,i) => W.findIndex(w => close(w.v,W[i].v,1e-9)))).size){
        for(const g of G){ if(!spec.tol && fewDec(g.raw) && !close(g.v, W[hit(g)].v, 1e-7)) return {redo:"Close. Give the exact value or at least 2 decimals."};
          const m = guard(g.node, spec, want.length === 1 ? want[0].node : {k:"rel",parts:want.map(w => w.node)}); if(m) return {redo:m} }
        return {ok:true};
      }
      if(spec.kind === "list" && hs.every(h => h >= 0)) return {ok:false, note:"What you have is right, but it isn't the whole list."};
      return {ok:false};
    }
    if(spec.kind === "expr"){
      s = s.replace(/^\s*([a-zA-Z](_\w)?('|\^\(?-1\)?|\^-1)*(\([a-z]\))?|dy\/dx)\s*=\s*/,""); if(spec.C) s = s.replace(/\+\s*[cCkK]\s*$/,"");
      const a = parse(spec.C ? spec.s.replace(/\+\s*C\s*$/,"") : spec.s), b = parse(s), va = varsOf(a), vs = [...new Set([...va, ...(spec.vars||[])])];
      const extra = varsOf(b).filter(v => !vs.includes(v)); if(extra.length) return {redo:`I didn't expect the letter ${extra[0]} here.`};
      if(b.k === "rel") return {redo:"Type just the expression, without an equals sign in it."};
      let ok = 0, off = null, fail = false;
      for(let i = 0; i < 48 && ok < 7; i++){ const env = {}; vs.forEach((v,j) => env[v] = mix(i,j,spec.pos || i%3===0) * (i > 23 ? .1 : i > 11 ? 2.7 : 1)); const x = evalN(a,env), y = evalN(b,env);
        if(!isFinite(x[0]) || !isFinite(x[1]) || (!spec.cx && Math.abs(x[1]) > 1e-9)) continue; if(!isFinite(y[0]) || !isFinite(y[1])){ fail = true; break }
        const d = C.sub(y,x), t = 1e-6 * Math.max(1, Math.hypot(x[0],x[1])); if(spec.C){ d[1] = 0; if(off === null) off = d; else if(!close(d,off,t*10)){ fail = true; break } } else if(!close(x,y,t)){ fail = true; break } ok++ }
      if(fail || ok < (spec.C ? 3 : 1)) return {ok:false};
      if(spec.fac && (["+","-","pm"].includes(b.k) || countFac(b) < spec.fac)) return {redo:"Equal, but not fully factored yet."};
      if(spec.expand && has(b, x => (x.k === "*" && [x.a,x.b].some(y => ["+","-"].includes(y.k))) || (x.k === "^" && ["+","-","*"].includes(x.a.k)))) return {redo:"Equal, but multiply it out and combine like terms."};
      if(spec.test){ const m = spec.test(s, b); if(m) return {redo:m} }
      return {ok:true, note: spec.C && !/\+\s*[cCkK]\s*$/.test(norm(input)) ? "Remember the + C." : ""};
    }
    if(spec.kind === "eq"){
      const a = parse(spec.s), b = parse(s); if(b.k !== "rel" || b.ops[0] !== "=") return {redo:"Type a full equation, with an = sign."};
      const f = (n,e) => C.sub(evalN(n.parts[0],e),evalN(n.parts[1],e)), vs = [...new Set([...varsOf(a),...varsOf(b)])]; let r = null, ok = 0;
      for(let i = 0; i < 12; i++){ const env = {}; vs.forEach((v,j) => env[v] = mix(i,j)); const x = f(a,env)[0], y = f(b,env)[0]; if(!isFinite(x)||!isFinite(y)) continue; if(Math.abs(x) < 1e-6){ if(Math.abs(y) > 1e-5) return {ok:false}; continue } const q = y/x; if(r === null) r = q; if(Math.abs(q-r) > 1e-6*Math.max(1,Math.abs(r)) || Math.abs(q) < 1e-9) return {ok:false}; ok++ }
      return {ok: ok > 3};
    }
    if(spec.kind === "pts"){
      if(NONE.test(s)) return {ok: spec.s === "none"}; if(spec.s === "none") return {ok:false};
      const W = tuples(spec.s), G = tuples(s); if(G[0].length !== W[0].length) return {redo:`Type it like (${W[0].map((_,i) => "abc"[i]).join(", ")}).`};
      if(spec.dir){ const w = W[0].map(x => evalN(x.node)[0]), g = G[0].map(x => evalN(x.node)[0]), i = w.findIndex(x => Math.abs(x) > 1e-9), k = g[i]/w[i]; if(g.every(x => Math.abs(x) < 1e-9)) return {redo:"It can't be the zero vector."}; return {ok: G.length === 1 && Math.abs(k) > 1e-9 && g.every((x,j) => Math.abs(x-k*w[j]) <= Math.max(1e-6*Math.abs(k)*Math.max(1,Math.abs(w[j])), tolFor(G[0][j].raw,[x,0],spec)))} }   /* any nonzero multiple */
      const same = (g,w) => g.length === w.length && g.every((x,i) => { const v = evalN(w[i].node); return close(evalN(x.node), v, tolFor(x.raw,v,spec)) });
      const ok = G.length === W.length && W.every(w => G.some(g => same(g,w))); return {ok, note: !ok && G.length < W.length && G.every(g => W.some(w => same(g,w))) ? "Right so far, but there is another one." : ""};
    }
    if(spec.kind === "mat"){
      const rows = t => t.trim().replace(/^\[+|\]+$/g,"").replace(/\]\s*,?\s*\[/g,";").split(/[;\n]/).filter(r => r.trim()).map(r => (r.includes(",") ? r.split(",") : r.trim().split(/\s+/)).map(x => ev(x)));
      const W = rows(spec.s), G = rows(s); if(G.length !== W.length || G.some((r,i) => r.length !== W[i].length)) return {redo:`This needs ${W.length} row${W.length>1?"s":""} of ${W[0].length}. Type it like ${W.map((r,i) => r.map((_,j) => "abcdefghi"[i*r.length+j]).join(", ")).join("; ")}`};
      return {ok: W.every((r,i) => r.every((v,j) => Math.abs(v-G[i][j]) < Math.max(1e-6, spec.tol||0)))};
    }
  }catch(e){ if(e instanceof MathError) return {redo: e.message + "."}; throw e }
}

/* ---------- random numbers and number text, used by the problem generators ---------- */
let seed = (Date.now() ^ (Math.random()*1e9)) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t>>>15), t|1); t ^= t + Math.imul(t ^ (t>>>7), t|61); return ((t ^ (t>>>14))>>>0)/4294967296 };
const R = (a,b) => a + Math.floor(rnd()*(b-a+1));
const Z = (a,b) => { let v; do v = R(a,b); while(!v); return v };
const pick = a => a[R(0,a.length-1)];
const shuffle = a => { a = [...a]; for(let i=a.length-1;i>0;i--){ const j = R(0,i); [a[i],a[j]] = [a[j],a[i]] } return a };
const some = (a,k) => shuffle(a).slice(0,k);
const gcd = (a,b) => { a=Math.abs(a); b=Math.abs(b); while(b) [a,b]=[b,a%b]; return a };
const fr = (a,b=1) => { if(b<0){ a=-a; b=-b } const g = gcd(a,b)||1; a/=g; b/=g; return b === 1 ? String(a) : `${a<0?"-":""}${Math.abs(a)}/${b}` };
const sq = n => { let o = 1; for(let d=Math.floor(Math.sqrt(n));d>1;d--) if(n%(d*d)===0){ o=d; break } const r = n/(o*o); return [o,r] };
const surd = n => { const [o,r] = sq(n); return r === 1 ? String(o) : (o === 1 ? "" : o) + `sqrt(${r})` };
/* polynomial text from coefficients, highest power first */
const poly = (c,v="x") => { const n = c.length-1, t = []; c.forEach((a,i) => { if(!a) return; const p = n-i, m = Math.abs(a); t.push((a<0 ? "-" : t.length ? "+" : "") + (p && m === 1 ? "" : m) + (p ? v + (p>1 ? "^"+p : "") : "")) }); return t.join("") || "0" };
const pmul = (a,b) => { const r = Array(a.length+b.length-1).fill(0); a.forEach((x,i) => b.forEach((y,j) => r[i+j]+=x*y)); return r };
const round = (v,d=2) => String(+(+v).toFixed(d));

/* calculus text: raw TeX for limits and integrals, and polynomials as coefficient lists (highest power first) */
const wrapSum = f => { const n = P(norm(f)); return ["+","-","pm"].includes(n.k) ? par(T(f)) : T(f) };
const int = (f,v="x") => `$$\\displaystyle\\int ${wrapSum(f)}\\,d${v}$$`;
const dint = (f,a,b,v="x") => `$$\\displaystyle\\int_{${T(a)}}^{${T(b)}} ${wrapSum(f)}\\,d${v}$$`;
const lim = (f,a,v="x",side="") => `$$\\displaystyle\\lim_{${v}\\to ${T(a)}${side ? `^{${side}}` : ""}} ${wrapSum(f)}$$`;
const dpoly = c => c.length < 2 ? [0] : c.slice(0,-1).map((a,i) => a*(c.length-1-i));
const pval = (c,x) => c.reduce((t,a) => t*x+a, 0);

const api = {int, dint, lim, dpoly, pval, parse, evalN, ev, T, A, check, varsOf, norm, inter, MathError, R, Z, pick, shuffle, some, gcd, fr, sq, surd, poly, pmul, round, rnd, setSeed:s => { seed = s>>>0 }};
if(typeof module !== "undefined" && module.exports) module.exports = api; else root.MX = api;
})(typeof window !== "undefined" ? window : globalThis);
