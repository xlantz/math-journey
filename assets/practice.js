/* Practice engine for the pages in practice/. Needs mathcore.js, figs.js, track.js, data/practice/*.js, site.js and KaTeX.
   How mastery works (change the numbers in RULE):
   - a skill is "solid" after 3 right in a row. A quick-check answer that is right the first time counts as 2.
   - then it comes back for review 2 days later and again 7 days after that. Right both times: "mastered".
   - a mastered skill returns every 30 days. Any miss sends the skill back to practice. */
window.PR = (function(){
const {store, B, esc} = MJ, {T, check, setSeed} = MX, DAY = 864e5;
const RULE = {solid:3, quick:2, gaps:[2,7,30], testN:20, pass:.85};
const skills = {}; Object.entries(PRACTICE).forEach(([k,s]) => s.skills.forEach(x => { x.sec = k; skills[x.id] = x }));

/* progress, saved in this browser under mj:pr */
let P = store.get("pr", {}); const save = () => store.set("pr", P);
const get = id => P[id] || {k:0,n:0,c:0};
function status(id){ const s = get(id); if(!s.s) return s.n ? "started" : "new"; if(s.d && s.d <= Date.now()) return "due"; return s.r >= 2 ? "mastered" : "solid" }
function record(id, ok, mode){
  const s = {...get(id)}, was = status(id), now = Date.now(); s.n++; if(ok) s.c++; s.t = now;
  if(!ok){ s.k = 0; delete s.s; delete s.d; s.r = 0 }
  else if(s.s){ if(was === "due"){ s.r = (s.r||0) + 1; s.d = now + RULE.gaps[Math.min(s.r, 2)] * DAY } }
  else { s.k = mode === "quick" && s.n === 1 ? RULE.quick : s.k + 1; if(s.k >= RULE.solid){ s.s = now; s.r = 0; s.d = now + RULE.gaps[0] * DAY } }
  P[id] = s; save(); return {was, now: status(id)};
}
const due = () => Object.keys(P).filter(id => skills[id] && status(id) === "due");
const isSolid = id => !!get(id).s;
function secInfo(key){ const sk = PRACTICE[key] ? PRACTICE[key].skills : []; return {total:sk.length, solid:sk.filter(s => isSolid(s.id)).length, mastered:sk.filter(s => get(s.id).s && get(s.id).r >= 2).length, tried:sk.reduce((t,s) => t + get(s.id).n, 0), sk} }

/* math in text: [[plain text math]] and $$TeX$$ */
const kt = (t, d) => { try{ return katex.renderToString(t, {displayMode:!!d, throwOnError:false}) }catch(e){ return esc(t) } };
/* plain text keeps its powers readable too: e^(iθ) becomes e with a raised iθ */
const sup = h => h.replace(/\^(?:\(((?:[^()]|\([^()]*\))*)\)|(-?[\p{L}\p{N}∞]+))/gu, (_,a,b) => `<sup>${a ?? b}</sup>`);
const M = h => String(h).split(/(\$\$[\s\S]+?\$\$|\[\[[\s\S]+?\]\](?!\]))/).map(p => { if(p.startsWith("$$")) return kt(p.slice(2,-2)); if(!p.startsWith("[[")) return sup(p); try{ return kt(T(p.slice(2,-2))) }catch(e){ return esc(p.slice(2,-2)) } }).join("");
const ansHtml = a => a.kind === "choice" ? M(a.right) : a.kind === "order" ? `<ol class="work">${a.lines.map(l => `<li>${M(l)}</li>`).join("")}</ol>` : a.kind === "proof" ? `a proof with all of these: ${a.points.map(M).join("; ")}` : kt(T(a.s));

/* what to type, and which keys to offer, by kind of answer */
const HINT = {num:"A number, like 5/3 or 2√5", list:"Every solution, like 2, -3", expr:"An expression, like 3x^2 - 1", eq:"An equation, like y = 2x + 1", iv:"Like (-∞, 3] ∪ (5, ∞), or x ≤ 3 or x > 5", pts:"Like (3, -2)", mat:"Like 1, 2; 3, 4"};
function keysFor(a){ const s = a.s, k = [];
  if(a.kind === "iv") return ["(","[",")","]","∞","-∞","∪",",","≤","≥"];
  if(/sqrt|cbrt|root/.test(s) || a.kind === "num" || a.kind === "list") k.push("√("); if(/cbrt/.test(s)) k.push("cbrt("); if(/\bi\b|\di|\)i/.test(s)) k.push("i"); if(/pi/.test(s) || a.kind === "pts") k.push("π"); if(a.kind === "list") k.push("±", ","); if(/ln/.test(s)) k.push("ln("); if(/sin|cos|tan|sec|csc|cot/.test(s)) k.push("sin(","cos(","tan(");
  if(/e\^/.test(s)) k.push("e^("); if(a.kind === "expr" || a.kind === "eq") k.push("^"); if(a.kind === "mat") k.push(",",";"); if(a.kind === "pts") k.push(","); k.push("(",")","/","-"); return [...new Set(k)];
}
/* one answer box. onDone(ok) fires once, on a right or wrong answer; unreadable input never counts */
let bid = 0;
function answerBox(el, a, onDone, opt){
  opt = opt || {}; const id = "ab" + (++bid);
  if(a.kind === "choice"){
    const o = MX.shuffle([a.right, ...a.wrong]); el.innerHTML = `<div class="opts" role="group" aria-label="Choices">${o.map((x,i) => `<button type="button" data-i="${i}"><span>${M(x)}</span></button>`).join("")}</div>`;
    el.querySelectorAll("button").forEach(b => b.onclick = () => { const ok = o[b.dataset.i] === a.right; if(!opt.retry || ok) el.querySelectorAll("button").forEach((x,i) => { x.disabled = true; if(!opt.blind){ if(o[i] === a.right) x.classList.add("right"); else if(x === b) x.classList.add("wrong") } }); else b.classList.add("wrong"); if(opt.blind) b.classList.add("on"); onDone(ok, o[b.dataset.i], "") });
    return {focus(){ el.querySelector("button").focus({preventScroll:true}) }, lock(){ el.querySelectorAll("button").forEach((x,i) => { x.disabled = true; if(o[i] === a.right) x.classList.add("right") }) }};
  }
  if(a.kind === "order"){
    const all = [...a.lines, ...a.extra], left = MX.shuffle(all.map((_,i) => i)), got = []; let shut = false;
    el.innerHTML = `<p class="hint">Tap the lines in order. Tap a line in your proof to take it back.${a.extra.length ? ` ${a.extra.length === 1 ? "One line doesn't" : a.extra.length + " lines don't"} belong.` : ""}</p><ol class="mine" aria-label="Your proof"></ol><div class="opts pool" role="group" aria-label="Lines to use"></div><div class="btns"><button type="button" class="on chk">Check</button></div>`;
    const mine = el.querySelector(".mine"), pool = el.querySelector(".pool"), draw = () => { mine.innerHTML = got.map(i => `<li><button type="button" data-i="${i}"><span>${M(all[i])}</span></button></li>`).join(""); pool.innerHTML = left.filter(i => !got.includes(i)).map(i => `<button type="button" data-i="${i}"><span>${M(all[i])}</span></button>`).join("") };
    const lock = () => { shut = true; el.querySelectorAll("button").forEach(b => b.disabled = true) }; draw();
    pool.onclick = e => { const b = e.target.closest("button"); if(!b || shut) return; got.push(+b.dataset.i); draw(); const f = pool.querySelector("button") || el.querySelector(".chk"); f.focus({preventScroll:true}) };
    mine.onclick = e => { const b = e.target.closest("button"); if(!b || shut) return; got.splice(got.indexOf(+b.dataset.i), 1); draw(); pool.querySelector("button").focus({preventScroll:true}) };
    el.querySelector(".chk").onclick = () => { if(shut) return; const r = check(a, got.join(",")); if(r.redo){ if(opt.fb){ opt.fb.className = "fb redo"; opt.fb.textContent = r.redo } return } if(!opt.retry || r.ok) lock(); onDone(r.ok, got.map((i,n) => `${n+1}. ${all[i]}`).join("\n"), r.note || "") };
    return {focus(){ (pool.querySelector("button") || el.querySelector(".chk")).focus({preventScroll:true}) }, lock(){ if(!shut && opt.value){ got.splice(0, got.length, ...a.lines.map((_,i) => i)); draw() } lock() }};
  }
  if(a.kind === "proof"){
    let shut = false; el.innerHTML = `<textarea class="field" id="${id}" aria-label="Your proof" placeholder="Write your proof here, or on paper.">${esc(opt.value || "")}</textarea><div class="btns"><button type="button" class="on cmp">I'm done, compare</button></div><div class="grade" hidden><h4>A model proof</h4>${workHtml(opt.model || [])}<h4>Does yours have each point?</h4>${a.points.map((x,i) => `<label class="tick"><input type="checkbox" data-point="${i}"> <span>${M(x)}</span></label>`).join("")}<p class="hint">A different proof is fine if every step follows. Be strict: a point you only meant to write doesn't count.</p><div class="btns"><button type="button" class="on fin">Grade it</button></div></div>`;
    const tx = el.querySelector("textarea"), g = el.querySelector(".grade"), lock = () => { shut = true; tx.readOnly = true; el.querySelectorAll("button,input").forEach(b => b.disabled = true) };
    tx.oninput = () => { if(opt.onType) opt.onType(tx.value) };
    el.querySelector(".cmp").onclick = e => { g.hidden = false; e.target.parentElement.hidden = true; g.querySelector("input").focus({preventScroll:true}) };
    el.querySelector(".fin").onclick = () => { if(shut) return; const n = g.querySelectorAll("input:checked").length, ok = n === a.points.length; if(!opt.retry || ok) lock(); onDone(ok, tx.value.trim() || "(on paper)", ok ? "" : `${n} of ${a.points.length} points.`) };
    return {focus(){ tx.focus({preventScroll:true}) }, lock};
  }
  el.innerHTML = `<form class="ans"><input id="${id}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer" placeholder="${esc(HINT[a.kind])}"><button class="on" type="submit">Check</button></form><div class="keys" role="group" aria-label="Math keys">${keysFor(a).map(k => `<button type="button" data-k="${esc(k)}">${esc(k.length > 1 ? k.replace("(","") : k)}</button>`).join("")}</div><div class="see" aria-hidden="true"></div>`;
  const inp = el.querySelector("input"), see = el.querySelector(".see"), fb = opt.fb;
  const show = () => { const v = inp.value.trim(); if(!v){ see.innerHTML = ""; return } try{ see.innerHTML = "You typed: " + kt(T(v.replace(/\s+(or|and)\s+/g,", "))) }catch(e){ see.innerHTML = "" } };
  if(opt.value) { inp.value = opt.value; show() }
  inp.oninput = () => { show(); if(fb && fb.classList.contains("redo")) fb.textContent = ""; if(opt.onType) opt.onType(inp.value) };
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s; inp.value = inp.value.slice(0,s) + b.dataset.k + inp.value.slice(e); inp.focus({preventScroll:true}); inp.setSelectionRange(s+b.dataset.k.length, s+b.dataset.k.length); inp.oninput() });
  let shut = false; const lock = () => { shut = true; inp.disabled = true; el.querySelectorAll("button").forEach(b => b.disabled = true) };
  el.querySelector("form").onsubmit = e => { e.preventDefault(); if(shut) return; const r = check(a, inp.value); if(r.redo){ if(fb){ fb.className = "fb redo"; fb.textContent = r.redo } return } if(!opt.retry || r.ok) lock(); onDone(r.ok, inp.value, r.note || "") };
  return {focus(){ inp.focus({preventScroll:true}) }, lock};
}
const workHtml = (steps, fig) => `<ol class="work">${steps.map(s => `<li>${M(s)}</li>`).join("")}</ol>${fig ? FIG(fig) : ""}`;
const pips = id => { const s = status(id), g = get(id); if(s === "mastered") return `<span class="pips mastered">Mastered</span>`; if(s === "due") return `<span class="pips solid">Review <i class="on"></i><i class="on"></i><i class="on"></i></span>`; return `<span class="pips ${s === "solid" ? "solid" : ""}" aria-label="${s === "solid" ? "Solid" : `${Math.min(3,g.k)} of 3 in a row`}">${[0,1,2].map(i => `<i class="${s === "solid" || i < g.k ? "on" : ""}"></i>`).join("")}</span>` };
const meter = key => { const i = secInfo(key); return `<span class="meter" aria-label="${i.solid} of ${i.total} skills solid">${i.sk.map(s => `<i class="${get(s.id).r >= 2 && isSolid(s.id) ? "g" : isSolid(s.id) ? "s" : get(s.id).n ? "p" : ""}"></i>`).join("")}</span>` };

/* a slider picture for a section */
function explorer(el, viz){
  const p = {}, st = MJ.store; Object.entries(viz.sl).forEach(([k,v]) => p[k] = v[4]);
  el.innerHTML = `<div class="two"><div class="exf"></div><div><div>${Object.entries(viz.sl).map(([k,v]) => `<label class="sl"><span>${esc(v[0])}</span><input type="range" data-v="${k}" min="${v[1]}" max="${v[2]}" step="${v[3]}" value="${v[4]}"><output>${v[4]}</output></label>`).join("")}</div><p class="say" aria-live="polite" style="margin-top:14px;font-size:18px"></p></div></div>`;
  const draw = () => { el.querySelector(".exf").innerHTML = FIG(viz.f(p)) + (viz.f2 ? FIG(viz.f2(p)) : ""); el.querySelector(".say").innerHTML = M(viz.say(p)) };
  el.querySelectorAll("input").forEach(i => i.oninput = () => { p[i.dataset.v] = +i.value; i.nextElementSibling.textContent = i.value; draw() }); draw();
}
/* progress as text, to move it between devices */
const pack = () => btoa(unescape(encodeURIComponent(JSON.stringify({pr:P, tests:store.get("tests",{}), proj:Object.fromEntries(Object.keys(window.PROJ||{}).map(k => [k, store.get("proj:"+k, null)]).filter(x => x[1]))}))));
function unpack(t){ const o = JSON.parse(decodeURIComponent(escape(atob(t.trim())))); if(!o || typeof o.pr !== "object") throw 0;
  Object.entries(o.pr).forEach(([id,s]) => { if(skills[id] && s && typeof s === "object" && (!P[id] || (s.t||0) > (P[id].t||0))) P[id] = {k:+s.k||0,n:+s.n||0,c:+s.c||0,r:+s.r||0,t:+s.t||0,...(s.s?{s:+s.s}:{}),...(s.d?{d:+s.d}:{})} }); save();
  const t0 = store.get("tests",{}); Object.entries(o.tests||{}).forEach(([k,v]) => { if(TRACK.chap[k] && (!t0[k] || +v.best > t0[k].best)) t0[k] = {best:+v.best, n:+v.n, date:String(v.date).slice(0,10)} }); store.set("tests", t0);
  Object.entries(o.proj||{}).forEach(([k,v]) => { if(window.PROJ && PROJ[k] && !store.get("proj:"+k,null)) store.set("proj:"+k, v) }) }
return {RULE, skills, get, status, record, due, isSolid, secInfo, M, kt, ansHtml, answerBox, workHtml, pips, meter, explorer, pack, unpack, save};
})();
