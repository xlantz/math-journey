/* Shared helpers for every page. Load after data/*.js. A page sets on <body>:
   data-base   path back to the site root ("" at root, "../" one folder down)
   data-here   which nav link is current: home, chN, projects  */
window.SITE = {
  repo: "xlantz/math-journey",          // GitHub repo, used for the "edit my ideas" link
  branch: "main"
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

/* top navigation, built from the journey so new chapters appear by themselves */
const nav = document.getElementById("site");
if(nav){
  const here = document.body.dataset.here;
  const live = J.chapters.filter(c => c.folder);
  nav.setAttribute("aria-label", "Site");
  nav.innerHTML = `<a class="home" href="${B}index.html"${here==="home"?' aria-current="page"':''}>${logo}Math journey</a>` +
    live.map(c => `<a href="${B}${c.folder}/index.html"${here==="ch"+c.n?' aria-current="page"':''}>Chapter ${c.n}</a>`).join("") +
    `<a href="${B}projects/index.html"${here==="projects"?' aria-current="page"':''}>Projects</a>`;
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
<summary><span class="chip ${p.section==="capstone"?"ca":"cb"}">${sec}</span> ${esc(p.title)} <span class="hint" data-prog="${p.id}">${pr.done} / ${pr.total} ticked</span></summary>
${p.problem ? `<h3>The problem</h3><p>${esc(p.problem)}</p>` : ""}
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

/* open and scroll to #project-id when the page has it */
function openHash(){
  const id = location.hash.slice(1); if(!id) return;
  const d = document.getElementById(id);
  if(d && d.tagName === "DETAILS"){ d.open = true; d.scrollIntoView({block: "start"}) }
}
window.addEventListener("hashchange", openHash);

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

window.MJ = { B, J, P, esc, store, chapterOf, sectionOf, renderProject, progress, openHash, localIdeas, allIdeas, ideaCode, today };
})();
