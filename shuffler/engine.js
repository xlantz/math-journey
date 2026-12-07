/* Problem Shuffler engine: answer checking and math rendering.
   No page code in here, so a future app can reuse it as is (browser or Node).
   Answers are typed in calculator style: 3x^2-2x+1, sqrt(2), (5,-1), 4.5*10^3, no solution.
   Two answers are the same when they agree at several random values of every variable,
   so 2x+x^2 and x^2+2x both count. */
(function(root){
"use strict";

/* ---------- typing clean-up ---------- */
const SUP = {"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-"};
function clean(s){
  return String(s ?? "").toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/[×·⋅∙]/g, "*").replace(/÷/g, "/")
    .replace(/√/g, "sqrt").replace(/∛/g, "cbrt").replace(/π/g, "pi")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^(" + [...m].map(c => SUP[c]).join("") + ")")
    .replace(/\$/g, "").replace(/[{]/g, "(").replace(/[}]/g, ")")
    .replace(/[\[]/g, "(").replace(/[\]]/g, ")")
    .replace(/\s+/g, " ").trim().replace(/\.$/, "");
}
const squash = s => clean(s).replace(/\s+/g, "");

/* ---------- parser: + - * / ^, parentheses, implicit multiplication ---------- */
const FUNCS = ["sqrt", "cbrt"], CONSTS = {pi: Math.PI};
function tokenize(s){
  const t = []; let i = 0;
  while(i < s.length){
    const c = s[i];
    if(c === " "){ i++; continue }
    const num = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if(num){ t.push({k: "n", v: parseFloat(num[1])}); i += num[1].length; continue }
    if(/[a-z]/.test(c)){
      const rest = s.slice(i), f = FUNCS.find(f => rest.startsWith(f)), k = Object.keys(CONSTS).find(k => rest.startsWith(k));
      if(f){ t.push({k: "f", v: f}); i += f.length; continue }
      if(k){ t.push({k: "n", v: CONSTS[k]}); i += k.length; continue }
      t.push({k: "v", v: c}); i++; continue;
    }
    if("+-*/^()".includes(c)){ t.push({k: c}); i++; continue }
    throw new Error("Can't read '" + c + "'");
  }
  return t;
}
function parse(src){
  const t = tokenize(clean(src)); let p = 0;
  const peek = () => t[p], eat = k => { if(t[p] && t[p].k === k){ p++; return true } return false };
  const starts = x => x && (x.k === "n" || x.k === "v" || x.k === "f" || x.k === "(");
  function expr(){
    let a = term();
    for(;;){
      if(eat("+")) a = {t: "+", a, b: term()};
      else if(eat("-")) a = {t: "-", a, b: term()};
      else return a;
    }
  }
  function term(){
    let a = unary();
    for(;;){
      if(eat("*")) a = {t: "*", a, b: unary()};
      else if(eat("/")) a = {t: "/", a, b: unary()};
      else if(starts(peek())) a = {t: "*", a, b: power(), imp: true};
      else return a;
    }
  }
  function unary(){
    if(eat("-")) return {t: "neg", a: unary()};
    if(eat("+")) return unary();
    return power();
  }
  function power(){
    const a = primary();
    return eat("^") ? {t: "^", a, b: unary()} : a;
  }
  function primary(){
    const x = t[p++];
    if(!x) throw new Error("Unfinished answer");
    if(x.k === "n") return {t: "n", v: x.v};
    if(x.k === "v") return {t: "v", v: x.v};
    if(x.k === "f") return {t: "f", f: x.v, a: power()};
    if(x.k === "("){ const e = expr(); if(!eat(")")) throw new Error("Missing )"); return e }
    throw new Error("Unexpected '" + x.k + "'");
  }
  const e = expr();
  if(p < t.length) throw new Error("Extra '" + t[p].k + "'");
  return e;
}
function evaluate(n, env){
  switch(n.t){
    case "n": return n.v;
    case "v": return env[n.v];
    case "+": return evaluate(n.a, env) + evaluate(n.b, env);
    case "-": return evaluate(n.a, env) - evaluate(n.b, env);
    case "*": return evaluate(n.a, env) * evaluate(n.b, env);
    case "/": return evaluate(n.a, env) / evaluate(n.b, env);
    case "neg": return -evaluate(n.a, env);
    case "^": {
      const a = evaluate(n.a, env), b = evaluate(n.b, env);
      if(a < 0 && !Number.isInteger(b)){ const q = Math.round(1 / b); if(Math.abs(1 / b - q) < 1e-9 && q % 2) return -Math.pow(-a, b) }
      return Math.pow(a, b);
    }
    case "f": { const a = evaluate(n.a, env); return n.f === "sqrt" ? Math.sqrt(a) : Math.cbrt(a) }
  }
  return NaN;
}
function vars(n, s = new Set()){
  if(n.t === "v") s.add(n.v);
  if(n.a) vars(n.a, s); if(n.b) vars(n.b, s);
  return s;
}

/* deterministic pseudo-random values so a check always gives the same verdict */
function sameValue(u, k, tol){
  let seed = 7, valid = 0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const vs = [...new Set([...vars(u), ...vars(k)])];
  for(let i = 0; i < 8; i++){
    const env = {}; vs.forEach(v => env[v] = 0.35 + 2.9 * rnd());
    const a = evaluate(u, env), b = evaluate(k, env);
    if(!isFinite(a) || !isFinite(b)){ if(isFinite(a) !== isFinite(b)) return false; continue }
    const ok = tol ? Math.abs(a - b) <= tol : Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
    if(!ok) return false;
    valid++;
    if(!vs.length) break;
  }
  return valid > 0;
}

/* ---------- lists: points, several solutions ---------- */
function stripOuter(s){
  s = s.trim();
  if(s[0] !== "(" || s[s.length - 1] !== ")") return s;
  let d = 0;
  for(let i = 0; i < s.length; i++){ if(s[i] === "(") d++; else if(s[i] === ")") d--; if(d === 0 && i < s.length - 1) return s }
  return s.slice(1, -1);
}
function topSplit(s){
  const out = []; let d = 0, cur = "";
  for(const c of s){ if(c === "(") d++; if(c === ")") d--; if(c === "," && d === 0){ out.push(cur); cur = "" } else cur += c }
  out.push(cur);
  return out.map(x => x.trim()).filter(Boolean);
}
const dropLabel = s => s.replace(/^\s*[a-z]\s*=\s*/, "");
function items(s){
  s = clean(s).replace(/\s+(or|and)\s+/g, ",").replace(/;/g, ",");
  const inner = stripOuter(s);
  const parts = topSplit(inner);
  if(parts.length > 1 && inner !== s) return {point: true, parts};
  return {point: false, parts: topSplit(s)};
}
function sameItem(u, k, opt){
  const iu = items(u), ik = items(k);
  if(iu.parts.length > 1 || ik.parts.length > 1) return sameList(iu.parts, ik.parts, opt, iu.point || ik.point);
  try{
    const a = parse(dropLabel(iu.parts[0] || "")), b = parse(dropLabel(ik.parts[0] || ""));
    if(opt.form === "factored" && !isProduct(a)) return false;
    return sameValue(a, b, opt.tol);
  }catch(e){ return false }
}
function sameList(us, ks, opt, ordered){
  if(us.length !== ks.length) return false;
  if(ordered || opt.order !== "any") return us.every((u, i) => sameItem(u, ks[i], opt));
  const used = new Set();
  return ks.every(k => { const i = us.findIndex((u, j) => !used.has(j) && sameItem(u, k, opt)); if(i < 0) return false; used.add(i); return true });
}
function isProduct(n){
  if(n.t === "neg") return isProduct(n.a);
  return n.t === "*" || n.t === "^";
}
function sciOK(s){
  const m = /^(-?\d+(?:\.\d+)?)\*10\^\(?(-?\d+)\)?$/.exec(squash(s).replace(/(\d)x10/, "$1*10"));
  return !!m && Math.abs(+m[1]) >= 1 && Math.abs(+m[1]) < 10;
}

/* ---------- the public check ----------
   problem.accept : list of answers typed the way a person would type them
   problem.form   : "factored" | "sci" | "text"  (optional extra rules)
   problem.order  : "any" when several solutions may come in any order
   problem.tol    : allowed rounding (absolute), for answers that may be decimals
   returns {ok: true|false, why: short reason when it can't read the answer} */
function check(input, problem){
  const raw = String(input ?? "").trim();
  if(!raw) return {ok: false, empty: true, why: "Type an answer first."};
  const accept = problem.accept && problem.accept.length ? problem.accept : [problem.answer];
  const typed = problem.form === "sci" ? clean(raw).replace(/(\d)\s*x\s*10/, "$1*10") : raw;
  if(accept.some(a => squash(a) === squash(typed))) return {ok: true};
  if(problem.form === "text") return {ok: false};
  if(problem.form === "sci" && !sciOK(typed)) return {ok: false, why: "Write it as a number from 1 to 10 times a power of 10, like 4.5*10^3."};
  const opt = {form: problem.form, order: problem.order, tol: problem.tol};
  let readable = true;
  const leaves = s => { const it = items(s); return it.parts.length > 1 ? it.parts.flatMap(leaves) : it.parts.map(dropLabel) };
  try{ leaves(typed).forEach(parse) }catch(e){ readable = false }
  if(accept.some(a => sameItem(typed, a, opt))) return {ok: true};
  if(problem.form === "factored"){ try{ if(!isProduct(parse(dropLabel(items(typed).parts[0])))) return {ok: false, why: "That isn't written as a product of factors yet."} }catch(e){} }
  return readable ? {ok: false} : {ok: false, why: "Couldn't read that. Try a form like 3x^2-2, sqrt(5), or (4,-1)."};
}

/* ---------- show math: text with $...$ around LaTeX, \$ for a dollar sign ---------- */
function html(text, katex){
  const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const parts = String(text ?? "").replace(/\\\$/g, "\u0000").split("$");
  return parts.map((p, i) => {
    p = p.replace(/\u0000/g, "$");
    if(i % 2 === 0) return esc(p);
    if(katex) try{ return katex.renderToString(p, {throwOnError: true}) }catch(e){}
    return `<code>${esc(p)}</code>`;
  }).join("");
}

/* solve-check helper for tools/check.mjs: does value make "lhs = rhs" true? */
function satisfies(eq, name, value){
  const [l, r] = eq.split("=");
  const env = {}; env[name] = evaluate(parse(value), {});
  const a = evaluate(parse(l), env), b = evaluate(parse(r), env);
  return isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
}

const api = {check, html, parse, evaluate, sameValue, satisfies, clean};
if(typeof module === "object" && module.exports) module.exports = api;
else root.Shuffler = api;
})(typeof window !== "undefined" ? window : globalThis);
