/* Pictures for the practice pages. FIG(spec) returns an <svg> string.
   plane:  {x:[-6,6], y:[-6,6], f:["x^2-1",...], pts:[[x,y,"label",cls]], vl:[x], hl:[y], seg:[[x1,y1,x2,y2,cls]],
            vec:[[x1,y1,x2,y2,"label",cls]], par:[["cos(t)","sin(t)",0,6.283]], shade:{f:"x^2",g:"0",a:0,b:2}, xl:"x", yl:"y", eq:true}
   line:   {line:"[-2,5)", x:[-8,8], pts:[[3,"3"]]}
   unit:   {unit:angleInRadians, label:"5pi/6"}
   tri:    {tri:[A,B,C sides a,b,c], lab:{a,b,c,A,B,C}, right:true}
   bars:   {bars:[1,2,3], labels:["1","2","3"], hi:[index]} */
(function(root){
const {ev, T, inter} = root.MX || require("./mathcore.js");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p };
const lab = v => { const s = String(+v.toFixed(6)); return s.replace("-","−") };
const COL = ["var(--a)","var(--b)","var(--ok)","var(--m)"];
let uid = 0;
function plane(o){
  const W = 480, id = "cp" + (++uid); let [x0,x1] = o.x || [-6,6], [y0,y1] = o.y || [-6,6]; const m = {l:14,r:14,t:14,b:14};
  if(x0 > 0) m.l = 44; if(y0 > 0) m.b = 32;
  const H = o.eq ? Math.min(620, Math.max(200, (W-m.l-m.r)*(y1-y0)/(x1-x0)+m.t+m.b)) : (o.h || 380), ux = (W-m.l-m.r)/(x1-x0), uy = (H-m.t-m.b)/(y1-y0);
  const X = x => m.l + (x-x0)*ux, Y = y => H - m.b - (y-y0)*uy, n1 = v => v.toFixed(1);
  const sx = o.sx || nice((x1-x0)/9), sy = o.sy || nice((y1-y0)/9); let g = "", tl = "";
  const ay = y0 <= 0 && y1 >= 0 ? 0 : y0, ax = x0 <= 0 && x1 >= 0 ? 0 : x0;
  for(let i = Math.ceil(x0/sx - 1e-9); i*sx <= x1 + 1e-9; i++){ const v = i*sx; g += `<line class="gl" x1="${n1(X(v))}" y1="${m.t}" x2="${n1(X(v))}" y2="${H-m.b}"/>`; if(Math.abs(v-ax) > 1e-9) tl += `<text x="${n1(X(v))}" y="${n1(Math.min(H-2, Y(ay)+16))}" text-anchor="middle">${esc(o.xt ? o.xt(v) : lab(v))}</text>` }
  for(let i = Math.ceil(y0/sy - 1e-9); i*sy <= y1 + 1e-9; i++){ const v = i*sy; g += `<line class="gl" x1="${m.l}" y1="${n1(Y(v))}" x2="${W-m.r}" y2="${n1(Y(v))}"/>`; if(Math.abs(v-ay) > 1e-9) tl += `<text x="${n1(X(ax)-6)}" y="${n1(Y(v)+4)}" text-anchor="${X(ax) < 26 ? "start" : "end"}"${X(ax) < 26 ? ` dx="12"` : ""}>${lab(v)}</text>` }
  g += `<line class="ax" x1="${m.l}" y1="${n1(Y(ay))}" x2="${W-m.r}" y2="${n1(Y(ay))}"/><line class="ax" x1="${n1(X(ax))}" y1="${m.t}" x2="${n1(X(ax))}" y2="${H-m.b}"/>`;
  let b = "";
  const safe = (f,e) => { try{ const v = ev(f,e); return isFinite(v) ? v : NaN }catch(_){ return NaN } };
  if(o.shade){ const s = o.shade, N = 80; let p = "", q = ""; for(let i=0;i<=N;i++){ const x = s.a+(s.b-s.a)*i/N; p += `${i?"L":"M"}${n1(X(x))} ${n1(Y(safe(s.f,{x})))}`; q = `L${n1(X(x))} ${n1(Y(safe(s.g||"0",{x})))}` + q } b += `<path d="${p}${q}Z" style="fill:var(--b);opacity:.22"/>` }
  if(o.rects){ o.rects.forEach(r => { const [a,c,h] = r; b += `<rect x="${n1(X(a))}" y="${n1(Math.min(Y(h),Y(0)))}" width="${n1((c-a)*ux)}" height="${n1(Math.abs(h)*uy)}" style="fill:var(--b);opacity:.25;stroke:var(--b)"/>` }) }
  (o.vl||[]).forEach(v => b += `<line x1="${n1(X(v))}" y1="${m.t}" x2="${n1(X(v))}" y2="${H-m.b}" class="leg"/>`); (o.hl||[]).forEach(v => b += `<line x1="${m.l}" y1="${n1(Y(v))}" x2="${W-m.r}" y2="${n1(Y(v))}" class="leg"/>`);
  const trace = (pt, N, col, dash) => { let d = "", on = false, last = null; for(let i=0;i<=N;i++){ const [x,y] = pt(i/N); if(!isFinite(x)||!isFinite(y)){ on = false; last = null; continue } const px = X(x), py = Y(y); if(last && Math.abs(py-last[1]) > H*1.6) on = false; const cy = Math.max(-3*H, Math.min(4*H, py)); d += `${on?"L":"M"}${n1(px)} ${n1(cy)}`; on = true; last = [px,py] } b += `<path d="${d}" style="fill:none;stroke:${col};stroke-width:3${dash?";stroke-dasharray:7 6":""}"/>` };
  (o.f||[]).forEach((f,i) => { const dash = f[0] === "~"; if(dash) f = f.slice(1); trace(t => { const x = x0+(x1-x0)*t; return [x, safe(f,{x})] }, 320, COL[i%4], dash) });
  (o.pw||[]).forEach(([f,a,c],i) => trace(t => { const x = a+(c-a)*t; return [x, safe(f,{x})] }, 120, o.pwc ? COL[i%4] : COL[0]));
  (o.par||[]).forEach(([fx,fy,a,c],i) => trace(t => { const v = a+(c-a)*t; return [safe(fx,{t:v}), safe(fy,{t:v})] }, 360, COL[i%4]));
  (o.seg||[]).forEach(s => b += `<line x1="${n1(X(s[0]))}" y1="${n1(Y(s[1]))}" x2="${n1(X(s[2]))}" y2="${n1(Y(s[3]))}" class="${s[4]||"leg"}"/>`);
  let top = "";
  (o.vec||[]).forEach((v,i) => { const col = v[5] ? `var(--${v[5]})` : COL[i%4], a = Math.atan2(Y(v[3])-Y(v[1]), X(v[2])-X(v[0])), ex = X(v[2]), ey = Y(v[3]); if(Math.hypot(ex-X(v[0]),ey-Y(v[1])) < 2) return;
    b += `<line x1="${n1(X(v[0]))}" y1="${n1(Y(v[1]))}" x2="${n1(ex-9*Math.cos(a))}" y2="${n1(ey-9*Math.sin(a))}" style="stroke:${col};stroke-width:3.5"/><polygon points="${n1(ex)},${n1(ey)} ${n1(ex-13*Math.cos(a-.4))},${n1(ey-13*Math.sin(a-.4))} ${n1(ex-13*Math.cos(a+.4))},${n1(ey-13*Math.sin(a+.4))}" style="fill:${col}"/>`; if(v[4]) top += label(ex,ey,v[4]) });
  function label(px,py,t){ const r = px < W-90; return `<text class="lab" x="${n1(px+(r?10:-10))}" y="${n1(Math.max(16,py-9))}" text-anchor="${r?"start":"end"}">${esc(t)}</text>` }
  (o.pts||[]).forEach(p => { const open = p[3] === "o"; top += `<circle cx="${n1(X(p[0]))}" cy="${n1(Y(p[1]))}" r="6.5" style="fill:${open?"var(--bg)":"var(--m)"};stroke:${open?"var(--a)":"var(--bg)"};stroke-width:${open?3:2}"/>`; if(p[2]) top += label(X(p[0]),Y(p[1]),p[2]) });
  if(o.xl) top += `<text class="lab" x="${W-m.r-4}" y="${n1(Y(ay)-8)}" text-anchor="end">${esc(o.xl)}</text>`; if(o.yl) top += `<text class="lab" x="${n1(X(ax)+8)}" y="${m.t+12}">${esc(o.yl)}</text>`;
  return svg(W, H, `<defs><clipPath id="${id}"><rect x="${m.l}" y="${m.t}" width="${W-m.l-m.r}" height="${H-m.t-m.b}"/></clipPath></defs>${g}<g clip-path="url(#${id})">${b}</g>${tl}${top}`, o.alt || "Graph");
}
const svg = (W,H,body,alt) => `<svg class="pfig" viewBox="0 0 ${W} ${Math.round(H)}" role="img" aria-label="${esc(alt)}">${body}</svg>`;
function line(o){
  const W = 480, H = 92, y = 44; let iv = o.line ? inter(o.line) : []; let ends = iv.flatMap(v => [v[0],v[1]]).filter(isFinite).concat((o.pts||[]).map(p => p[0]));
  let [a,b] = o.x || (ends.length ? [Math.floor(Math.min(...ends,0)-3), Math.ceil(Math.max(...ends,0)+3)] : [-6,6]); const X = v => 20+(Math.max(a,Math.min(b,v))-a)/(b-a)*(W-40), st = Math.max(nice((b-a)/12), b-a > 12 ? 1 : (b-a)/12 < .3 ? .25 : 1);
  let g = `<line class="ax" x1="8" y1="${y}" x2="${W-8}" y2="${y}"/>`; for(let v = Math.ceil(a/st)*st; v <= b+1e-9; v += st) g += `<line class="ax" x1="${X(v)}" y1="${y-6}" x2="${X(v)}" y2="${y+6}"/><text x="${X(v)}" y="${y+26}" text-anchor="middle">${lab(v)}</text>`;
  iv.forEach(v => { const l = isFinite(v[0]) ? X(v[0]) : 8, r = isFinite(v[1]) ? X(v[1]) : W-8; g += `<line x1="${l}" y1="${y}" x2="${r}" y2="${y}" style="stroke:var(--a);stroke-width:7"/>`; if(!isFinite(v[0])) g += `<polygon points="2,${y} 16,${y-9} 16,${y+9}" class="pa"/>`; if(!isFinite(v[1])) g += `<polygon points="${W-2},${y} ${W-16},${y-9} ${W-16},${y+9}" class="pa"/>`;
    [[0,l],[1,r]].forEach(([k,px]) => { if(isFinite(v[k])) g += `<circle cx="${px}" cy="${y}" r="8" style="fill:${v[k+2]?"var(--a)":"var(--bg)"};stroke:var(--a);stroke-width:3"/>` }) });
  (o.pts||[]).forEach(p => g += `<circle cx="${X(p[0])}" cy="${y}" r="8" class="pb"/><text class="lab" x="${X(p[0])}" y="${y-16}" text-anchor="middle">${esc(p[1] ?? lab(p[0]))}</text>`);
  return svg(W,H,g,"Number line");
}
function unit(o){
  const W = 360, c = 180, r = 130, t = o.unit, px = c+r*Math.cos(t), py = c-r*Math.sin(t); let g = `<circle cx="${c}" cy="${c}" r="${r}" style="fill:none;stroke:var(--grid2);stroke-width:3"/><line class="ax" x1="14" y1="${c}" x2="${W-14}" y2="${c}"/><line class="ax" x1="${c}" y1="14" x2="${c}" y2="${W-14}"/>`;
  for(let k=0;k<24;k++){ if(k%2 && k%3) continue; const a = k*Math.PI/12; g += `<circle cx="${c+r*Math.cos(a)}" cy="${c-r*Math.sin(a)}" r="3" style="fill:var(--mut)"/>` }
  const N = Math.max(8, Math.ceil(Math.abs(t)*12)); let d = ""; for(let i=0;i<=N;i++){ const a = t*i/N, rr = 28+4*Math.abs(a)/Math.PI; d += `${i?"L":"M"}${(c+rr*Math.cos(a)).toFixed(1)} ${(c-rr*Math.sin(a)).toFixed(1)}` }
  g += `<path d="${d}" style="fill:none;stroke:var(--m);stroke-width:3"/><line x1="${c}" y1="${c}" x2="${px}" y2="${py}" style="stroke:var(--ink);stroke-width:3"/><line x1="${c}" y1="${c}" x2="${px}" y2="${c}" style="stroke:var(--b);stroke-width:5"/><line x1="${px}" y1="${c}" x2="${px}" y2="${py}" style="stroke:var(--a);stroke-width:5"/><circle cx="${px}" cy="${py}" r="7" class="pm"/>`;
  if(o.label) g += `<text class="lab" x="${c+r*1.16*Math.cos(t)}" y="${c-r*1.16*Math.sin(t)+5}" text-anchor="middle">${esc(o.label)}</text>`; g += `<text class="lab" x="16" y="24" style="fill:var(--b)">cos</text><text class="lab" x="56" y="24" style="fill:var(--a)">sin</text>`;
  return svg(W,W,g,"Unit circle");
}
function tri(o){
  const [a,b,c] = o.tri, W = 440, L = o.lab||{}; /* A at left, B at right, C on top; side a is across from A */
  const cx = (b*b+c*c-a*a)/(2*c), cy = Math.sqrt(Math.max(0,b*b-cx*cx)), lo = Math.min(0,cx), hi = Math.max(c,cx), k = Math.min((W-110)/(hi-lo), 230/cy), H = cy*k+80; const X = x => 55+((W-110)-(hi-lo)*k)/2+(x-lo)*k, Y = y => H-40-y*k;
  const A = [X(0),Y(0)], B = [X(c),Y(0)], Cc = [X(cx),Y(cy)], mid = (p,q) => [(p[0]+q[0])/2,(p[1]+q[1])/2], G = [(A[0]+B[0]+Cc[0])/3,(A[1]+B[1]+Cc[1])/3];
  const out = (p,d) => { const v = [p[0]-G[0],p[1]-G[1]], l = Math.hypot(...v)||1; return [p[0]+v[0]/l*d, p[1]+v[1]/l*d+5] }, inn = (p,d) => { const v = [G[0]-p[0],G[1]-p[1]], l = Math.hypot(...v)||1; return [p[0]+v[0]/l*d, p[1]+v[1]/l*d+5] };
  let g = `<polygon points="${A} ${B} ${Cc}" style="fill:color-mix(in srgb,var(--b) 14%,transparent);stroke:var(--ink);stroke-width:3;stroke-linejoin:round"/>`; const tt = (p,s,cl) => s === undefined ? "" : `<text class="lab" x="${p[0]}" y="${p[1]}" text-anchor="middle" ${cl||""}>${esc(s)}</text>`;
  if(o.right){ const at = {A,B,C:Cc}[o.right === true ? "B" : o.right], oth = [A,B,Cc].filter(p => p !== at), u = oth.map(p => { const v = [p[0]-at[0],p[1]-at[1]], l = Math.hypot(...v); return [v[0]/l*16,v[1]/l*16] }); g += `<path d="M${at[0]+u[0][0]} ${at[1]+u[0][1]}l${u[1][0]} ${u[1][1]}l${-u[0][0]} ${-u[0][1]}" style="fill:none;stroke:var(--ink);stroke-width:2"/>` }
  g += tt(out(mid(B,Cc),18),L.a) + tt(out(mid(A,Cc),18),L.b) + tt(out(mid(A,B),18),L.c) + tt(inn(A,44),L.A,'style="fill:var(--a)"') + tt(inn(B,44),L.B,'style="fill:var(--a)"') + tt(inn(Cc,36),L.C,'style="fill:var(--a)"');
  return svg(W,H,g,"Triangle");
}
function bars(o){
  const W = 480, H = 260, n = o.bars.length, mx = Math.max(...o.bars.map(Math.abs)), mn = Math.min(0,...o.bars), sp = mx - mn || 1, bw = (W-40)/n; const Y = v => 26+(mx-v)/sp*(H-62); let g = `<line class="ax" x1="14" y1="${Y(0)}" x2="${W-14}" y2="${Y(0)}"/>`;
  o.bars.forEach((v,i) => { const x = 20+i*bw; g += `<rect x="${x+bw*.12}" y="${Math.min(Y(v),Y(0))}" width="${bw*.76}" height="${Math.abs(Y(v)-Y(0))}" rx="3" style="fill:${(o.hi||[]).includes(i)?"var(--m)":"var(--b)"}"/>`; if(n < 14) g += `<text x="${x+bw/2}" y="${Math.min(Y(v),Y(0))-6}" text-anchor="middle">${esc(o.vals ? o.vals[i] : lab(+v.toFixed(3)))}</text>`; if(o.labels) g += `<text x="${x+bw/2}" y="${H-10}" text-anchor="middle">${esc(o.labels[i])}</text>` });
  return svg(W,H,g,"Bar chart");
}
const FIG = o => !o ? "" : o.line !== undefined ? line(o) : o.unit !== undefined ? unit(o) : o.tri ? tri(o) : o.bars ? bars(o) : plane(o);
if(typeof module !== "undefined" && module.exports) module.exports = FIG; else root.FIG = FIG;
})(typeof window !== "undefined" ? window : globalThis);
