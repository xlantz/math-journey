/* Shared helpers for every page. Load after data/*.js. A page sets on <body>:
   data-base   path back to the site root ("" at root, "../" one folder down)
   data-here   which nav link is current: home, chN, projects  */
window.SITE = {
  repo: "xlantz/math-journey",          // GitHub repo, used for the "edit my ideas" link
  branch: "main",
  home: "https://xlantz.github.io/"     // Alex's personal site, linked at the end of the top bar
};
(function(){
const B = document.body.dataset.base || "";
const J = window.JOURNEY, P = window.PROJECTS || [];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d){ try{ const v = localStorage.getItem("mj:" + k); return v == null ? d : JSON.parse(v) }catch(e){ return d } },
  set(k, v){ try{ localStorage.setItem("mj:" + k, JSON.stringify(v)); return true }catch(e){ return false } }
};
const chapterOf = n => J.chapters.find(c => c.n === n);
const sectionOf = id => { for(const c of J.chapters) for(const s of (c.sections||[])) if(s.id === id) return {c, s}; return null };
const logo = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V3M3 21h18" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M5 18C9 17 12 12 20 5" stroke="#ff5a67" stroke-width="2.4" fill="none"/><circle cx="20" cy="5" r="2.6" fill="#ffc23d"/></svg>`;

/* top navigation, built from the journey so new chapters appear by themselves.
   Its styles live here too, so every page (including section pages with inline CSS) gets the same bar. */
const nav = document.getElementById("site");
if(nav){
  const here = document.body.dataset.here;
  const live = J.chapters.filter(c => c.folder);
  const cur = (p) => here === p ? ' aria-current="page"' : '';
  const st = document.createElement("style");
  st.textContent = `
.site{display:flex;align-items:center;gap:4px 22px;font:700 15px Outfit,system-ui,sans-serif;margin-bottom:18px;padding-bottom:10px;border-bottom:1px solid #2c4c63}
.site a,.site summary{color:#eef5fa;text-decoration:none;padding:10px 0;white-space:nowrap;cursor:pointer}
.site a:hover,.site summary:hover{color:#ffc23d}
.site a:focus-visible,.site summary:focus-visible{outline:2px solid #ffc23d;outline-offset:3px;border-radius:4px}
.site a[aria-current],.site .menu.on>summary{color:#ffc23d}
.site .home{margin-right:auto;display:flex;align-items:center;gap:8px}
.site .home svg{width:22px;height:22px;flex:none}
.site .ext{display:flex;align-items:center;gap:5px;padding-left:22px;border-left:1px solid #2c4c63}
.site .ext svg{width:12px;height:12px;flex:none;opacity:.75}
.site .menu{position:relative;background:none;padding:0;margin:0;border-radius:0}
.site .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.site .menu summary{list-style:none;font:inherit;min-height:0;display:flex;align-items:center;gap:5px}
.site .menu summary::-webkit-details-marker{display:none}
.site .menu summary::after{content:"";width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg)}
.site .menu[open] summary::after{transform:translateY(1px) rotate(-135deg)}
.site .menu div{position:absolute;right:0;top:100%;z-index:20;min-width:200px;display:grid;padding:6px;background:#0e1822;border:1px solid #2c4c63;border-radius:10px;box-shadow:0 10px 30px #0008}
.site .menu div a{padding:9px 12px;border-radius:6px}
.site .menu div a:hover{background:#152331}
@media(max-width:520px){.site{gap:4px 16px;font-size:14.5px}.site .ext{padding-left:16px}.site .home .full{display:none}}
@media(max-width:360px){.site .ext .lbl{display:none}}`;
  document.head.appendChild(st);
  const chLink = c => `<a href="${B}${c.folder}/index.html"${cur("ch"+c.n)}>Chapter ${c.n}</a>`;
  /* one live chapter: a plain link. Two or more: a small "Chapters" menu so the bar never grows */
  const chapters = live.length <= 1 ? live.map(chLink).join("") :
    `<details class="menu${live.some(c => here === "ch"+c.n) ? " on" : ""}"><summary>Chapters</summary><div>${
      live.map(c => `<a href="${B}${c.folder}/index.html"${cur("ch"+c.n)}>Chapter ${c.n}: ${esc(c.short || c.title)}</a>`).join("")}</div></details>`;
  const arrow = `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>`;
  nav.setAttribute("aria-label", "Site");
  nav.innerHTML = `<a class="home" href="${B}index.html"${cur("home")}>${logo}<span>Math<span class="full"> journey</span></span></a>` +
    chapters +
    `<a href="${B}projects/index.html"${cur("projects")}>Projects</a>` +
    `<a class="ext" href="${SITE.home}" title="Alex's personal site"><span class="lbl">My site</span>${arrow}<span class="sr">(Alex's personal site)</span></a>`;
  /* close the chapters menu when tapping elsewhere or pressing Escape */
  const menu = nav.querySelector(".menu");
  if(menu){
    document.addEventListener("click", e => { if(!menu.contains(e.target)) menu.open = false });
    document.addEventListener("keydown", e => { if(e.key === "Escape") menu.open = false });
  }
}

/* proof-of-mastery ticks are remembered in this browser */
function ticks(id){ return store.get("tick:" + id, []) }
function progress(p){ const t = ticks(p.id); return { done: p.mastery.filter((_, i) => t[i]).length, total: p.mastery.length } }

/* full project write-up */
function renderProject(p, open){
  const sec = p.section === "capstone" ? `Chapter ${p.chapter} capstone` : `Section ${p.section}`;
  const t = ticks(p.id), pr = progress(p);
  const parts = p.parts.map(pt => `<h3>${pt.h}</h3><ol>${pt.steps.map(s => `<li>${s}</li>`).join("")}</ol>`).join("");
  const rub = p.rubric ? `<h3>Rubric</h3><p>${p.rubricNote||""}</p><div class="scroll"><table><thead><tr><th>Criterion</th><th>4 points (mastery)</th><th>2 points (developing)</th></tr></thead><tbody>${p.rubric.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>` : "";
  return `<details class="proj" id="${p.id}"${open?" open":""}>
<summary><span class="chip ${p.section==="capstone"?"ca":"cb"}">${sec}</span> ${esc(p.title)} ${workFor(p.id) ? `<a class="chip cdone" href="${B}projects/index.html#work-${p.id}">Done: see my work</a> ` : ""}<span class="hint" data-prog="${p.id}">${pr.done} / ${pr.total} ticked</span></summary>
${p.problem ? `<h3>The problem</h3><p>${esc(p.problem)}</p>` : ""}
${p.workbench ? `<p><a class="chip cb" style="font-size:17px;padding:6px 14px;text-decoration:none" href="${B}${esc(p.workbench)}">Open the interactive project page &rarr;</a></p>` : ""}
<div class="meta"><span><b>Time:</b> ${esc(p.time)}</span><span><b>Materials:</b> ${esc(p.materials)}</span></div>
${p.who ? `<p><b>Who it helps:</b> ${esc(p.who)}</p>` : ""}
${p.deliverable ? `<p><b>What you hand them:</b> ${esc(p.deliverable)}</p>` : ""}
<p><b>Skills:</b> ${esc(p.skills)}</p>
${parts}
${p.formula ? `<div class="formula">${esc(p.formula)}</div>` : ""}
${p.submit ? `<h3>What to submit</h3><ul>${p.submit.map(s => `<li>${s}</li>`).join("")}</ul>` : ""}
<h3>Explain why</h3><p>${p.explain}</p>
<h3>Proof of mastery</h3>
<div class="bar" aria-hidden="true"><i data-bar="${p.id}" style="width:${pr.total ? 100*pr.done/pr.total : 0}%"></i></div>
<ul class="check">${p.mastery.map((m, i) => `<li><label><input type="checkbox" data-p="${p.id}" data-i="${i}"${t[i]?" checked":""}><span>${m}</span></label></li>`).join("")}</ul>
${p.stretch ? `<p><b>Stretch:</b> ${p.stretch}</p>` : ""}
${rub}
</details>`;
}
document.addEventListener("change", e => {
  const c = e.target.closest("input[data-p]"); if(!c) return;
  const id = c.dataset.p, t = ticks(id); t[+c.dataset.i] = c.checked; store.set("tick:" + id, t);
  const p = P.find(x => x.id === id), pr = progress(p);
  document.querySelectorAll(`[data-prog="${id}"]`).forEach(el => el.textContent = `${pr.done} / ${pr.total} ticked`);
  document.querySelectorAll(`[data-bar="${id}"]`).forEach(el => el.style.width = (100*pr.done/pr.total) + "%");
});

/* Alex's finished work (data/my-work.js) */
const W = window.MY_WORK || [];
function workFor(id){ return W.find(w => w.project === id) }
const fmt = n => String(Math.abs(n - Math.round(n)) < 1e-9 ? Math.round(n) : +n.toFixed(3)).replace("-", "−");
/* a finished project written as parts (no map): plans graph optional */
function plansSvg(w){
  const [A, Bp] = w.plans, x1 = w.xmax, c = (p, x) => p[1] + p[2]*x;
  const ymax = Math.ceil(Math.max(c(A, x1), c(Bp, x1)) / 20) * 20, Wd = 600, H = 380, L = 62, R = 20, T = 18, Bm = 46;
  const X = x => L + x / x1 * (Wd - L - R), Y = y => H - Bm - y / ymax * (H - T - Bm);
  let g = "";
  for(let x = 0; x <= x1; x += w.xstep) g += `<line class="${x ? "gl" : "ax"}" x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(ymax)}"/><text x="${X(x)}" y="${Y(0)+20}" text-anchor="middle">${x}</text>`;
  for(let y = 0; y <= ymax; y += 20) g += `<line class="${y ? "gl" : "ax"}" x1="${X(0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}"/><text x="${X(0)-8}" y="${Y(y)+4}" text-anchor="end">$${y}</text>`;
  g += `<text x="${(L+Wd-R)/2}" y="${H-8}" text-anchor="middle">${esc(w.unit)} per month</text>`;
  const ln = (p, col) => `<line x1="${X(0)}" y1="${Y(c(p,0))}" x2="${X(x1)}" y2="${Y(c(p,x1))}" style="stroke:var(--${col});stroke-width:3.5"/><text class="lab" x="${X(x1)-6}" y="${Y(c(p,x1)) + (c(p,x1) >= c(p===A?Bp:A,x1) ? -10 : 22)}" text-anchor="end" style="fill:var(--${col})">${esc(p[0])}</text>`;
  g += ln(A, "a") + ln(Bp, "b");
  g += `<line x1="${X(w.usage)}" y1="${Y(0)}" x2="${X(w.usage)}" y2="${Y(ymax)}" style="stroke:var(--m);stroke-width:2.5;stroke-dasharray:7 6"/><text x="${X(w.usage)+6}" y="${T+14}" style="fill:var(--m)">${esc(w.who)}: ${w.usage}</text>`;
  g += `<circle cx="${X(w.usage)}" cy="${Y(c(A,w.usage))}" r="6" style="fill:var(--a)"/><circle cx="${X(w.usage)}" cy="${Y(c(Bp,w.usage))}" r="6" style="fill:var(--b)"/>`;
  const be = w.breakEven; g += `<circle cx="${X(be)}" cy="${Y(c(A,be))}" r="9" style="fill:var(--bg);stroke:var(--m);stroke-width:3"/><text class="lab" x="${X(be)-12}" y="${Y(c(A,be))-14}" text-anchor="end">break-even (${be}, $${c(A,be)})</text>`;
  return `<div class="fig" style="aspect-ratio:600/380"><svg viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Both plans' monthly cost as lines, crossing at the break-even">${g}</svg></div>`;
}
/* each finished project is a collapsible card: the summary shows its title, a click opens the full work */
function workHead(w, p, sec){
  return `<details class="work panel" id="work-${esc(w.project)}">
<summary><span class="chip cdone">Finished ${esc(w.finished)}</span>${sec ? ` <span class="chip cb">${sec}</span>` : ""} <span class="wtitle">${esc(w.title)}</span></summary>
${p ? `<p class="hint" style="margin-top:0">Project: <a href="#${p.id}">${esc(p.title)}</a></p>` : ""}`;
}
function renderParts(w, p, sec){
  return `${workHead(w, p, sec)}
${w.intro ? `<p>${esc(w.intro)}</p>` : ""}
${w.plans ? plansSvg(w) : ""}
${w.parts.map(pt => `<h3 style="margin-top:18px">${esc(pt.h)}</h3>${pt.given ? `<p class="hint">${esc(pt.given)}</p>` : ""}${pt.said ? `<blockquote class="said">${esc(pt.said)}</blockquote>` : ""}${pt.math ? `<div class="formula" style="white-space:pre-wrap">${esc(pt.math.join("\n"))}</div>` : ""}${pt.correction ? `<p class="hint"><b>Corrected:</b> ${esc(pt.correction)}</p>` : ""}${pt.help ? `<p class="hint"><b>Worked out with Claude:</b> ${esc(pt.help)}</p>` : ""}`).join("")}
${w.conclusions ? `<h3 style="margin-top:18px">Conclusions</h3><ul>${w.conclusions.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
${w.explain ? `<h3>Explain why</h3><blockquote class="said">${esc(w.explain)}</blockquote>` : ""}
</details>`;
}
function renderWork(w){
  const p = P.find(x => x.id === w.project);
  const sec = p ? (p.section === "capstone" ? `Chapter ${p.chapter} capstone` : `Section ${p.section}`) : "";
  if(w.parts) return renderParts(w, p, sec);
  const people = w.points.filter(q => q[3] === "person");
  const pairs = w.distances.map(d => d.slice(0, 2));
  const mid = (a, b) => (w.midpoints.find(m => m[0] === a && m[1] === b) || [])[2] || "";
  const miles = d => w.unit ? ` <span class="hint">≈ ${(+d * w.unit).toFixed(2)} ${esc(w.unitName)}</span>` : "";
  return `${workHead(w, p, sec)}
<div class="two">
<div><div class="fig"><svg class="wplot" data-w="${esc(w.project)}" role="img" aria-label="Alex's points plotted on a coordinate plane"></svg></div>
<div class="btns" role="group" aria-label="Show a pair">${pairs.map((pr, i) => `<button data-wp="${esc(w.project)}" data-i="${i}"${i === 0 ? ' class="on"' : ""}>${esc(pr[0])} &amp; ${esc(pr[1])}</button>`).join("")}<button data-wp="${esc(w.project)}" data-i="-1">All</button></div>
<p class="hint">Pick a pair to see its distance (solid line) and halfway point (amber diamond).</p></div>
<div><a href="${B}${esc(w.image)}"><img class="wmap" src="${B}${esc(w.image)}" alt="${esc(w.imageAlt)}"></a>
<p class="hint" style="margin-top:8px">${esc(w.scale)} Tap the map to open it full size.</p></div>
</div>
<div class="key">
<div><h3>Points</h3><table class="tight"><tbody>${w.points.map(q => `<tr><td>${esc(q[0])}</td><td class="num">(${fmt(q[1])}, ${fmt(q[2])})</td></tr>`).join("")}</tbody></table></div>
<div><h3>Distances</h3><p class="hint">In grid units, at the scale of the picture</p><table class="tight"><tbody>${w.distances.map(d => `<tr><td>${esc(d[0])} &amp; ${esc(d[1])}</td><td class="num">${esc(d[2])}${miles(d[2])}</td></tr>`).join("")}</tbody></table></div>
<div><h3>Midpoints</h3><p class="hint">In grid units, at the scale of the picture</p><table class="tight"><tbody>${w.midpoints.map(m => `<tr><td>${esc(m[0])} &amp; ${esc(m[1])}</td><td class="num">${esc(m[2])}</td></tr>`).join("")}</tbody></table></div>
</div>
${w.correction ? `<p class="hint" style="margin-top:14px"><b>Corrected:</b> ${esc(w.correction)}</p>` : ""}
<h3 style="margin-top:18px">Conclusions</h3>
<ul>${w.conclusions.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
${w.explain ? `<h3>Explain why</h3><blockquote class="said">${esc(w.explain)}</blockquote>` : ""}
</details>`;
}
/* live plot for each finished-work card */
const wsel = {};
function drawWork(svg){
  const w = workFor(svg.dataset.w); if(!w) return;
  const Wd = svg.clientWidth, H = svg.clientHeight; if(!Wd) return;
  const R = Math.ceil(Math.max(...w.points.map(q => Math.max(Math.abs(q[1]), Math.abs(q[2])))) + 1);
  const S = Math.min(Wd, H), pad = S < 420 ? 14 : 24, u = (S - 2*pad) / (2*R), ox = Wd/2, oy = H/2;
  const X = x => ox + x*u, Y = y => oy - y*u;
  let g = "";
  for(let i = -2*R; i <= 2*R; i++){ if(!i) continue; const v = i/2, c = i % 2 ? "gl" : "gl5"; g += `<line class="${c}" x1="${X(v)}" y1="${Y(R)}" x2="${X(v)}" y2="${Y(-R)}"/><line class="${c}" x1="${X(-R)}" y1="${Y(v)}" x2="${X(R)}" y2="${Y(v)}"/>` }
  g += `<line class="ax" x1="${X(-R)}" y1="${Y(0)}" x2="${X(R)}" y2="${Y(0)}"/><line class="ax" x1="${X(0)}" y1="${Y(-R)}" x2="${X(0)}" y2="${Y(R)}"/>`;
  for(let i = -R; i <= R; i++){ if(!i) continue; g += `<text x="${X(i)}" y="${Y(0)+17}" text-anchor="middle">${fmt(i)}</text><text x="${X(0)-7}" y="${Y(i)+4}" text-anchor="end">${fmt(i)}</text>` }
  const pt = n => w.points.find(q => q[0] === n);
  const k = wsel[w.project] ?? 0;
  const show = k < 0 ? w.distances : [w.distances[k]];
  show.forEach(d => {
    const A = pt(d[0]), Bp = pt(d[1]); if(!A || !Bp) return;
    const mx = (A[1]+Bp[1])/2, my = (A[2]+Bp[2])/2;
    g += `<line class="${k < 0 ? "leg" : "hyp"}" x1="${X(A[1])}" y1="${Y(A[2])}" x2="${X(Bp[1])}" y2="${Y(Bp[2])}"/>`;
    g += `<rect class="pm" x="${X(mx)-7}" y="${Y(my)-7}" width="14" height="14" transform="rotate(45 ${X(mx)} ${Y(my)})"/>`;
    if(k >= 0) g += `<text class="lab" x="${X(mx)+12}" y="${Y(my)+18}">M (${fmt(mx)}, ${fmt(my)})</text>`;
  });
  const cls = ["pa", "pb", "pm"];
  let pi = 0;
  w.points.forEach(q => {
    const x = X(q[1]), y = Y(q[2]), right = q[1] <= R - 2;
    if(q[3] === "person"){ g += `<circle class="${cls[pi++ % 3]}" cx="${x}" cy="${y}" r="9"/>` }
    else g += `<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="2" style="fill:var(--bg);stroke:var(--ink);stroke-width:2.5"/>`;
    const pl = q[3] !== "person";
    g += `<text class="${pl ? "" : "lab"}" x="${x + (right ? 13 : -13)}" y="${pl ? y + 20 : y - 10}" text-anchor="${right ? "start" : "end"}">${esc(q[0])}</text>`;
  });
  svg.innerHTML = g;
}
const workObs = new ResizeObserver(es => es.forEach(e => drawWork(e.target)));
function mountWork(root){ (root || document).querySelectorAll("svg.wplot").forEach(s => workObs.observe(s)) }
document.addEventListener("click", e => {
  const b = e.target.closest("button[data-wp]"); if(!b) return;
  wsel[b.dataset.wp] = +b.dataset.i;
  b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(`svg.wplot[data-w="${b.dataset.wp}"]`).forEach(drawWork);
});

/* open and scroll to #project-id when the page has it */
function openHash(){
  const id = location.hash.slice(1); if(!id) return;
  const d = document.getElementById(id);
  if(d && d.tagName === "DETAILS"){ d.open = true; d.scrollIntoView({block: "start"}) }
  else if(d) d.scrollIntoView({block: "start"});
}
window.addEventListener("hashchange", openHash);
/* clicking a link to the hash already in the address bar fires no hashchange, so open its card anyway */
document.addEventListener("click", e => {
  const a = e.target.closest('a[href*="#"]'); if(!a || a.pathname !== location.pathname) return;
  if(a.hash && a.hash === location.hash) setTimeout(openHash);
});

/* local ideas (this browser only) plus the permanent list in data/my-ideas.js */
function localIdeas(){ return store.get("ideas", []) }
function allIdeas(){
  return [...(window.MY_IDEAS||[]).map(x => ({...x, saved: "site"})), ...localIdeas().map(x => ({...x, saved: "local"}))];
}
function ideaCode(i){
  const q = s => JSON.stringify(String(s ?? ""));
  return `  { title: ${q(i.title)}, chapter: ${+i.chapter||0}, section: ${q(i.section)}, note: ${q(i.note)}, added: ${q(i.added)} },`;
}
function today(){ const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}` }

window.MJ = { B, J, P, W, workFor, renderWork, mountWork, esc, store, chapterOf, sectionOf, renderProject, progress, openHash, localIdeas, allIdeas, ideaCode, today };
})();
