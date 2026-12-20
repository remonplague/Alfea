/* ================= LA PRIMA PAGINA: la serie ================= */
const TRN = ["Scintilla", "Ali", "Incanto"];
const TRD = ["La magia esce dalle mani, guidata dall'emozione.", "Il Rito delle Ali: volo breve, più effetto.", "La magia raggiunge chi è lontano. Nessuno lo ha, quest'anno."];
const PEL = { castello: "luce", dormitori: "mente", biblioteca: "mente", serre: "terra", lago: "acqua", barriera: "aria", bosco: "terra", aster: "fuoco", magix: "mente", fonterossa: "fuoco", torrenuvola: "mente", solaria: "luce", domino: "acqua", linphea: "terra", eraklyon: "aria", portale: "luce", vespro: "sangue" };
const prgb = id => EL[PEL[id] || "luce"].rgb;
const gioc = n => n === 1 ? "1 giocata" : n + " giocate";
const PREV0 = [["barriera", "1578147063111-9ffec96050cd", "23 settembre", "La Barriera canta", "La notte dell'equinozio arriva un ronzio basso, come un dito sul bordo di un bicchiere."], ["bosco", "1630695230041-8909e3204778", "Ottobre", "I Muti", "Bruciati che non attaccano. Restano al margine del Bosco, rivolti verso il castello."], ["lago", "1763084559105-da09d3e33d4c", "2 dicembre", "Isla scompare", "Le sue impronte bagnate finiscono sul pontile. Da quella notte il lago non riflette le stelle."], ["solaria", "1607675706981-67e3401b2281", "12 dicembre", "L'Osservatrice", "Solaria manda Lady Corisande Vey a sorvegliare la Preside. Ufficialmente, per proteggere Alfea."], ["domino", "1707657543705-3a0808e0241e", "16 dicembre", "Il ghiaccio di Domino", "Una spedizione di Fonte Rossa torna dal regno perduto: il ghiaccio canta con la voce della Barriera."]];
const OFF = [["regolamento", "1529684991332-3e055de04091", "s_bougie1", "Regolamento", "Annunci, regole, età minima 18 anni.", "/?f=" + SEC.regolamento],
  ["schede", "1535905313417-483b22cb9d03", "s_magie0", "Le schede", "Crea il tuo personaggio e scegli la tua Via.", "/?f=" + SEC.schede],
  ["bib", "1663729222408-13f44951492c", "s_livre7", "La Biblioteca", "Ambientazione, storia, la Dimensione Magica.", "/?pag=biblioteca"],
  ["grim", "1719674572373-af26318f86fb", "s_magie2", "Il Grimorio", "Forgiati nel Fato, la trasformazione, i dadi.", "/?pag=grimorio"],
  ["richieste", "1769096599848-017d9f9a0110", "s_chateau1", "Richieste", "Prestavolti, legami cercati, suite.", "/?f=" + SEC.richieste],
  ["sala", "1704903557310-07db072a9f52", "s_lune2", "Sala comune", "Off topic, giochi, chiacchiere.", "/?f=" + SEC.sala],
  ["archivio", "1476362555312-ab9e108a0b7e", "s_livre6", "Archivio", "Episodi conclusi e stagioni passate.", "/?f=" + SEC.archivio]];

/* numeri di una sezione, dall'indice di ForumFree */
function secInfo(f, root) {
  const li = $("li#f" + f, root || d), o = { tp: 0, rp: 0, who: "", when: "", where: "", href: "" };
  if (!li) return o;
  o.tp = nInt(txt($(".topics em", li))); o.rp = nInt(txt($(".replies em", li)));
  const w = $(".zz .where a", li), u = $(".zz .who a", li), t = $(".zz .when", li);
  if (w) { o.where = txt(w); o.href = w.getAttribute("href"); } if (u) o.who = txt(u); if (t) o.when = txt(t);
  return o;
}

function homeHTML(C) {
  const off = OFF.map(([k, img, ic, t, p, h]) => { const inf = SEC[k] ? secInfo(SEC[k]) : null; return `<a class="ogt" href="${h}"><span class="badge-ic">${icon(ic)}</span><img loading="lazy" src="${U(img, 900)}" alt=""><small>${inf ? (inf.tp === 1 ? "1 topic" : inf.tp + " topic") : k === "bib" ? "13 capitoli" : "8 Vie · 3 stadi"}</small><b>${esc(t)}</b><span>${esc(p)}</span></a>`; }).join("");
  const soon = C.soon || { t: "La Notte più Lunga", p: "Solstizio d'inverno. Il Coro dei Dodici proverà a ritessere la Barriera, con o senza il permesso della Preside. La Congrega del Vespro ha un altro piano. E il ghiaccio di Domino ha cominciato a cantare.", img: "1707657543705-3a0808e0241e" };
  return `<section class="bill" id="hero">
  <div class="bgph" aria-hidden="true"><img src="${U("1765714928910-f6746f35e4b6", 2400)}" alt="" fetchpriority="high"></div>
  <div class="poster" id="poster" aria-label="Il poster: cinque fate, cinque magie"></div>
  <canvas id="fx" aria-hidden="true"></canvas><div class="bshade" aria-hidden="true"></div>
  <div class="bcontent">
   <div class="orig"><span class="dia" aria-hidden="true"></span>Un GDR play by forum</div>
   <div class="fate" aria-hidden="true">Fate · La saga continua</div>
   <h1 class="atitle">ALFEA</h1>
   <div class="meta"><b class="fit" id="fit">Per ogni magia</b><span>2026</span><span class="age">18+</span><span>Stagione III</span><span class="box" id="ep-count">Episodi in corso</span></div>
   <p class="syn">Quattro anni dopo la Saga, la Barriera che protegge Alfea ha cominciato a cantare. Otto Muti aspettano al margine del Bosco, Isla Merrow è scomparsa nel lago, e Solaria ha mandato un'Osservatrice. <span id="ev-line"></span></p>
   <div class="bact">
    <a class="pbtn play" id="play-first" href="/?f=${SEC.lago}">${PLAYI}<span>Gioca</span></a>
    <button class="pbtn inf" data-det="lago">${ico("star", 22).replace('class="ico"', 'class="ico" style="display:none"')}<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10.5v6M12 7.2v.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>Altre info</button>
    <button class="pbtn ghost" id="sigla-open"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9v6l5-3z"/></svg>Guarda la sigla</button>
   </div>
   <div class="genre"><span>Fantasy</span><span>Teen drama</span><span>Mistero</span><span>Magia elementale</span></div>
  </div>
  <div class="rating" aria-hidden="true"><b>18+</b><span>Violenza, linguaggio, temi adulti</span></div>
  <div class="phint" id="phint">Passa sopra una fata per vederla trasformarsi</div>
 </section>
 <div class="rows">
  <section class="row" id="episodi"><div class="rh"><h2>Continua a giocare</h2><span class="rs">Stagione III · in onda</span><div class="arrows"><button data-rail="eps" data-d="-1" aria-label="Indietro">‹</button><button data-rail="eps" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail" id="eps"><div class="rail-load">Carico gli episodi…</div></div></section>
  <section class="row" id="top10"><div class="rh"><h2>Le 10 giocate più seguite <em>oggi</em></h2><div class="arrows"><button data-rail="t10" data-d="-1" aria-label="Indietro">‹</button><button data-rail="t10" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail t10" id="t10"></div></section>
  <section class="row" id="cast"><div class="rh"><h2>Il cast</h2><span class="rs">Personaggi originali · passa sopra un ritratto</span><div class="arrows"><button data-rail="castrail" data-d="-1" aria-label="Indietro">‹</button><button data-rail="castrail" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail" id="castrail"></div><p class="cast-hint" id="cast-hint"></p></section>
  <section class="row" id="luoghi"><div class="rh"><h2>La Dimensione Magica</h2><div class="zones" id="zones" role="group" aria-label="Filtra i luoghi"></div><div class="arrows"><button data-rail="plist" data-d="-1" aria-label="Indietro">‹</button><button data-rail="plist" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail places4" id="plist"></div></section>
  <section class="row" id="precedenti"><div class="rh"><h2>Nelle puntate precedenti</h2><span class="rs">La serie si è fermata dopo due stagioni. La terza la scrivete voi.</span></div><div class="rail" id="prev"></div></section>
  <section class="soon" id="prossimamente"><div class="soon-ph" aria-hidden="true"><img loading="lazy" src="${U(soon.img, 2200)}" alt=""></div><div class="soon-in"><div class="kick">Prossimamente · evento</div><h2 class="h2">${esc(soon.t).replace(/più Lunga$/, "<em>più Lunga</em>")}</h2><p>${esc(soon.p)}</p><div class="soon-row"><div class="cd" id="ev-n"></div><button class="pbtn inf" id="remind" aria-pressed="${sget("remind") === "1"}">${ico("bell", 22)}<span>${sget("remind") === "1" ? "Ti avviseremo" : "Ricordamelo"}</span></button></div></div></section>
  <section class="row" id="fuori"><div class="rh"><h2>Dietro le quinte</h2><span class="rs">Regolamento, schede, ambientazione e sistema</span></div><div class="rail og">${off}</div></section>
  <section class="band" id="cronaca"><div class="cron-bg"><img loading="lazy" src="${U("1476362555312-ab9e108a0b7e", 2000)}" alt=""></div><div class="wrap" style="position:relative"><div class="kick">La Cronaca</div><h2 class="h2">Gli <em>Orologi</em> della stagione</h2><div class="cron"><div><p class="lede" style="margin-top:0">Ogni giocata chiusa sposta qualcosa. Sette forze si muovono attorno ad Alfea, da Solaria a Torre Nuvola, e una non ha ancora un nome.</p><div class="suites" id="suites"></div><p class="luce-hint">Le Fate della Luce giurano di vedere frasi scritte nella nebbia, sopra il lago.</p></div><div class="factions" id="factions"></div></div></div></section>
 </div>`;
}

/* ---------- il poster ---------- */
let demoT = 0, demoI = 0, demoStop = false;
function renderPoster(cast, C) {
  const want = (C.poster.length ? C.poster : ["Noor Haddad", "Isla Merrow", "Rhea Calloway", "Seren Aldaine", "Tobias Fenn"]).slice(0, 5);
  const proto = protoChars();
  const pick = want.map(n => cast.find(c => fold(c.nome) === fold(n)) || cast.find(c => fold(c.nome).indexOf(fold(n).split(" ")[0]) === 0) || proto.find(c => fold(c.nome) === fold(n))).filter(Boolean);
  while (pick.length < 5 && cast.length > pick.length) { const c = cast.find(x => pick.indexOf(x) < 0); if (!c) break; pick.push(c); }
  const center = pick.findIndex(c => c.el === "fuoco");
  const order = pick.slice(); if (center > -1 && center !== 2 && order.length === 5) { const [c] = order.splice(center, 1); order.splice(2, 0, c); }
  $("#poster").innerHTML = order.map((c, i) => {
    const [, x, y, w, h, z] = POSTER[i] || POSTER[0], e = elOfC(c), lost = /scompars/i.test(c.npc || c.stato || "") || (c.k === "isla" && c.proto);
    return `<a class="fp${lost ? " lost" : ""}" href="${c.t ? "/?t=" + c.t : "/#cast"}" data-k="${esc(c.k)}" data-el="${c.el}" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%;--z:${z};--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"});--dl:${(.25 + i * .14).toFixed(2)}s" aria-label="${esc(c.nome)}, ${esc(e.n)}${lost ? ", scomparsa" : ""}: apri la scheda"><span class="wg">${wing(c.tr >= 2 ? "incanto" : "ali")}</span><span class="ph"><img src="${esc(imgOf(c, 720, 1100))}" alt="" referrerpolicy="no-referrer"><i class="tint"></i><i class="lit"></i>${lost ? '<i class="ripple"></i>' : ""}</span><span class="orb"></span>${lost ? '<span class="tag">Scomparsa</span>' : ""}<span class="nm"><b>${esc(c.nome)}</b><span>${esc(e.n)} · ${lost ? "scomparsa" : TRN[Math.max(0, c.tr)] || ""}</span></span></a>`;
  }).join("");
  setTimeout(measureOrbs, 1700);
}
function posterDemo(loop) {
  clearTimeout(demoT); const fps = $$(".fp"); if (!fps.length) return; demoI = 0; demoStop = false;
  const step = () => { if (demoStop) return; fps.forEach(f => f.classList.remove("open")); if (demoI >= fps.length && !loop) return; fps[demoI % fps.length].classList.add("open"); demoI++; demoT = setTimeout(step, loop ? 2800 : 1500); };
  demoT = setTimeout(step, 1800);
}
function stopDemo() { demoStop = true; clearTimeout(demoT); $$(".fp.open").forEach(f => f.classList.remove("open")); const h = $("#phint"); if (h) h.style.opacity = 0; }

/* ---------- la magia sul poster (canvas) ---------- */
let hero, fx, xc, W = 0, Hh = 0, running = false, heroVis = true, orbs = [];
const parts = [], ptr = { x: 0, y: 0, on: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const SPAWN = { fuoco: () => ({ vx: rnd(-.5, .5), vy: rnd(-1.9, -.7), r: rnd(1, 2.8), d: rnd(.01, .02), c: Math.random() < .5 ? "255,120,50" : "255,200,100", k: "dot" }), acqua: () => ({ vx: rnd(-.5, .5), vy: rnd(-1.2, -.3), r: rnd(1, 2.2), d: .012, c: "120,210,255", k: "bub" }), terra: () => ({ vx: rnd(-.9, .9), vy: rnd(-1, -.2), r: rnd(2, 3.4), d: .009, c: Math.random() < .6 ? "110,225,140" : "210,230,120", k: "leaf", a: rnd(0, 6), va: rnd(-.08, .08) }), aria: () => ({ vx: rnd(1.6, 3.4), vy: rnd(-.6, .2), r: rnd(8, 20), d: .02, c: "200,235,255", k: "line" }), mente: () => ({ vx: 0, vy: -.25, r: 2, d: .018, c: "190,150,255", k: "ring", g: rnd(.45, .9) }), luce: () => ({ vx: rnd(-.7, .7), vy: rnd(-.9, .3), r: rnd(1.4, 3), d: .018, c: "255,225,120", k: "star" }), sangue: () => ({ vx: rnd(-.2, .2), vy: rnd(.6, 1.5), r: rnd(1.2, 2), d: .012, c: "226,50,70", k: "dot" }), spec: () => ({ vx: rnd(-.3, .3), vy: rnd(-.6, -.2), r: rnd(.8, 1.4), d: .02, c: "230,236,240", k: "dot" }) };
const RATE = { fuoco: .9, acqua: .45, terra: .3, aria: .25, mente: .08, luce: .7, spec: .15, sangue: .5 };
function emit(arr, k, x, y, mult) { if (reduce || !SPAWN[k]) return; let n = RATE[k] * (mult || 1); while (n > 0) { if (n >= 1 || Math.random() < n) { const p = SPAWN[k](); p.x = x + rnd(-10, 10); p.y = y + rnd(-8, 8); p.l = 1; arr.push(p); } n -= 1; } if (arr.length > 420) arr.splice(0, arr.length - 420); }
function drawParts(ctx, arr) {
  for (let i = arr.length - 1; i >= 0; i--) { const p = arr[i]; p.x += p.vx; p.y += p.vy; p.l -= p.d; if (p.l <= 0) { arr.splice(i, 1); continue; }
    ctx.fillStyle = ctx.strokeStyle = `rgba(${p.c},${p.l.toFixed(3)})`;
    if (p.k === "dot") { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    else if (p.k === "bub") { ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.6, 0, 7); ctx.stroke(); }
    else if (p.k === "leaf") { p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.7, p.r * .7, 0, 0, 7); ctx.fill(); ctx.restore(); }
    else if (p.k === "line") { ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(p.x - p.r * .5, p.y - 4, p.x - p.r, p.y); ctx.stroke(); }
    else if (p.k === "ring") { p.r += p.g; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.stroke(); }
    else { const s = p.r * (1 + Math.sin(p.l * 14) * .45); ctx.beginPath(); ctx.moveTo(p.x, p.y - s * 2.2); ctx.lineTo(p.x + s * .4, p.y - s * .4); ctx.lineTo(p.x + s * 2.2, p.y); ctx.lineTo(p.x + s * .4, p.y + s * .4); ctx.lineTo(p.x, p.y + s * 2.2); ctx.lineTo(p.x - s * .4, p.y + s * .4); ctx.lineTo(p.x - s * 2.2, p.y); ctx.lineTo(p.x - s * .4, p.y - s * .4); ctx.closePath(); ctx.fill(); } }
}
function size() { if (!hero) return; const r = hero.getBoundingClientRect(); W = r.width; Hh = r.height; if (!W || !Hh) return; const dpr = Math.min(devicePixelRatio || 1, 1.5); fx.width = Math.round(W * dpr); fx.height = Math.round(Hh * dpr); xc.setTransform(dpr, 0, 0, dpr, 0, 0); measureOrbs(); }
function measureOrbs() { if (!hero) return; const hr = hero.getBoundingClientRect(); orbs = $$(".fp").map(b => { const o = $(".orb", b).getBoundingClientRect(); return { k: b.dataset.el, x: o.left + o.width / 2 - hr.left, y: o.top + o.height / 2 - hr.top, lost: b.classList.contains("lost"), b }; }); }
function frame() {
  if (!running) return;
  for (const o of orbs) { const hot = o.b.matches(":hover") || o.b.classList.contains("open"); emit(parts, o.k, o.x, o.y, o.lost ? .15 : hot ? 3 : 1); }
  xc.clearRect(0, 0, W, Hh); xc.globalCompositeOperation = "lighter";
  const k = curEl();
  if (ptr.on && EL[k]) { const R = 120, col = EL[k].rgb, g = xc.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, R); g.addColorStop(0, `rgba(${col},.2)`); g.addColorStop(1, `rgba(${col},0)`); xc.fillStyle = g; xc.fillRect(ptr.x - R, ptr.y - R, R * 2, R * 2); }
  drawParts(xc, parts); requestAnimationFrame(frame);
}
function fxRun(on) { const want = on && heroVis && !reduce; if (want && !running) { running = true; size(); requestAnimationFrame(frame); } else if (!want) running = false; }
function heroFx() {
  hero = $("#hero"); fx = $("#fx"); xc = fx.getContext("2d");
  new IntersectionObserver(es => { heroVis = es[0].isIntersecting; fxRun(true); }).observe(hero);
  new ResizeObserver(() => size()).observe(hero);
  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; const k = curEl(); if (EL[k]) emit(parts, k, ptr.x, ptr.y, 1.6); });
  hero.addEventListener("pointerleave", () => { ptr.on = false; });
  $("#poster").addEventListener("pointerenter", e => { if (e.pointerType === "mouse") stopDemo(); });
  fxRun(true);
}

/* ---------- le righe ---------- */
function epCard(e, info, i) {
  const s = SEZ.find(x => x.id === e.place) || {}, who = info && info.pgs && info.pgs.length ? info.pgs : [];
  const c = who[0] ? elOfC(who[0]) : EL[PEL[e.place] || "luce"], prog = info && info.clk ? Math.round(info.clk[0] / info.clk[1] * 100) : Math.min(100, 8 + e.replies * 6);
  const mom = info && info.mom ? info.mom : "";
  return `<a class="epc" href="/?t=${e.t}" style="--epc:${c.c}"><div class="th16"><img loading="lazy" src="${U(SIMG[e.place], 720)}" alt=""><span class="ecode">${epCode(e.n)} · ${esc(s.n || "")}</span>${mom ? `<span class="chip mom ${/coprif|notte/i.test(mom) ? "night" : "day"}">${esc(mom)}</span>` : ""}<span class="playi">${PLAYI}</span></div><div class="prog" aria-label="${info && info.clk ? "Orologio " + info.clk[0] + " su " + info.clk[1] : "Avanzamento"}"><i style="width:${prog}%"></i></div><div class="b"><h3>${esc(e.title)}</h3><p class="syn2">${esc((info && info.syn) || e.desc || "Un nuovo episodio della Stagione III.")}</p><div class="m"><span class="faces">${who.slice(0, 4).map(avC).join("")}</span><span>${esc(ago(e.last) || "")}</span></div></div></a>`;
}
const avC = c => `<span class="av" style="--c:${elOfC(c).c}" title="${esc(c.nome)}"><img loading="lazy" src="${esc(imgOf(c, 120, 120))}" alt="" referrerpolicy="no-referrer"></span>`;
/* sinossi, personaggi, momento e orologio dal primo post */
function epInfo(e, byT) {
  const key = "ep-" + e.t + "-" + e.replies, hit = ss(key);
  if (hit) return Promise.resolve(Object.assign(hit, { pgs: (hit.pgt || []).map(t => byT[t]).filter(Boolean) }));
  return msgs(e.t).then(ms => {
    const first = ms[0] ? unHtml(ms[0].content || "") : "";
    const pgt = []; ms.forEach(m => { const mm = String(m.content || "").match(PGRE); if (mm && pgt.indexOf(mm[1]) < 0) pgt.push(mm[1]); });
    const clk = first.match(/orologio:?\s*(\d+)\s*\/\s*(\d+)/i), mom = (first.match(/momento:\s*([^\n]+)/i) || [])[1] || "";
    const syn = first.replace(PGALL, " ").split("\n").map(s => s.trim()).filter(s => s && !/^(orologio|momento|personaggi|obiettivo|luogo)\s*:/i.test(s) && !/^\[/.test(s)).join(" ").replace(/\s+/g, " ").slice(0, 190);
    const out = { syn, clk: clk ? [+clk[1], +clk[2]] : null, mom: mom.trim().slice(0, 20), pgt };
    ss(key, out); return Object.assign({}, out, { pgs: pgt.map(t => byT[t]).filter(Boolean) });
  }).catch(() => ({}));
}
function renderEps(eps, cast) {
  const byT = {}; cast.forEach(c => { if (c.t) byT[c.t] = c; });
  const live = eps.filter(e => e.f !== SEC.archivio).slice().sort((a, b) => b.last - a.last).slice(0, 10);
  const box = $("#eps");
  $("#ep-count").textContent = eps.length ? (eps.length === 1 ? "1 episodio" : eps.length + " episodi") : "In arrivo";
  if (!live.length) { box.innerHTML = `<div class="rail-empty"><b>La Stagione III comincia con il primo post.</b><span>Scegli un luogo nella Dimensione Magica e apri il primo episodio.</span></div>`; return; }
  box.innerHTML = live.map((e, i) => epCard(e, null, i)).join("");
  const pf = $("#play-first"); if (pf) { pf.href = "/?t=" + live[0].t; $("span", pf).textContent = "Gioca " + epCode(live[0].n); }
  pool(live, 4, (e, i) => epInfo(e, byT).then(info => { const old = box.children[i]; if (old) old.outerHTML = epCard(e, info, i); }));
}
function renderTop(eps) {
  const top = eps.slice().sort((a, b) => b.replies - a.replies || b.last - a.last).slice(0, 10);
  const box = $("#t10"); if (!top.length) { $("#top10").hidden = true; return; }
  box.innerHTML = top.map((e, i) => { const r = prgb(e.place), c = EL[PEL[e.place] || "luce"].c, s = SEZ.find(x => x.id === e.place) || {};
    return `<a class="t1" href="/?t=${e.t}" style="--c:${c};--rgb:${r}" aria-label="Numero ${i + 1}: ${esc(e.title)}"><span class="n" aria-hidden="true">${i + 1}</span><span class="cv"><img loading="lazy" src="${U(SIMG[e.place], 420, 640)}" alt="">${Date.now() - e.last < 864e5 ? '<span class="nb">IN<b>ONDA</b></span>' : ""}<span class="tt">${esc(e.title)}<small>${esc(s.n || "")} · ${e.replies} risposte</small></span></span></a>`; }).join("");
}
function renderCast(cast) {
  $("#castrail").innerHTML = cast.map(c => { const e = elOfC(c), lost = /scompars/i.test(c.npc || ""), lv = c.npc ? ["npc", c.npc] : c.tr < 0 ? null : ["s" + c.tr, TRN[c.tr]];
    return `<a class="cc${c.tr >= 1 ? " hw" : ""}${lost ? " lostc" : ""}" href="${c.t ? "/?t=" + c.t : "#cast"}" style="--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"})"><span class="wt">${c.tr >= 1 ? wing(c.tr >= 2 ? "incanto" : "ali") : ""}</span><span class="ph"><img loading="lazy" src="${esc(imgOf(c, 460, 660))}" alt="Prestavolto di ${esc(c.nome)}" referrerpolicy="no-referrer"></span><span class="el">${sig(c.el || "barriera")}${esc(e.n || "?")}</span>${lv ? `<span class="lv ${lv[0]}">${esc(lv[1])}</span>` : ""}<span class="cap"><h3>${esc(c.nome)}</h3><span class="or">${esc(c.via || VIA(c.el).n)}${c.anno ? " · " + esc(c.anno) : ""}</span>${c.pensiero ? `<span class="th">${esc(c.pensiero)}</span>` : ""}${c.voce ? `<span class="rum">${esc(c.voce)}</span>` : ""}</span></a>`; }).join("")
    + (isGuest() ? "" : `<a class="cc cc-new" href="/?f=${SEC.schede}"><span class="ph"></span><span class="cap"><h3>Il tuo personaggio</h3><span class="or">Crea una scheda e scegli la tua Via</span></span></a>`);
  castHint();
}
function castHint() { const h = $("#cast-hint"); if (!h) return; const k = curEl(); h.textContent = k === "mente" ? "Sei della Mente: passando sopra un ritratto senti cosa pensa." : k === "aria" ? "Sei dell'Aria: passando sopra un ritratto senti le voci di corridoio." : "Chi ha le Ali le mostra quando ci passi sopra. La Mente sente i pensieri, l'Aria le voci di corridoio."; }
const ZONES = ["Tutti", "Alfea", "Oltre la Barriera", "Dimensione Magica", "I Regni", "Il Primo Mondo"]; let zone = "Tutti";
function renderPlaces() {
  $("#plist").innerHTML = SEZ.filter(s => SEC[s.id]).map(s => { const inf = secInfo(SEC[s.id]);
    return `<a class="plc" href="/?f=${SEC[s.id]}" data-det="${s.id}" data-z="${esc(s.g)}" style="--rgb:${prgb(s.id)}"><img loading="lazy" src="${U(SIMG[s.id], 760)}" alt=""><span class="zt">${esc(s.g)}</span><span class="ic3">${PICON[s.id].map(x => `<span><img loading="lazy" src="${T(x)}" alt=""></span>`).join("")}</span><span class="pb"><b>${esc(s.n)}</b><span>${esc(s.s)} · ${gioc(inf.tp)}</span></span></a>`; }).join("");
  $("#zones").innerHTML = ZONES.map(z => `<button aria-pressed="${z === zone}">${esc(z)}</button>`).join("");
  $("#zones").onclick = e => { const b = e.target.closest("button"); if (!b) return; zone = b.textContent; $$("#zones button").forEach(x => x.setAttribute("aria-pressed", x === b)); $$("#plist .plc").forEach(c => c.classList.toggle("hide", zone !== "Tutti" && c.dataset.z !== zone)); $("#plist").scrollTo({ left: 0 }); };
}
function renderPrev(C) {
  const list = C.prev.length ? C.prev.map(p => [p.id, p.img, p.when, p.t, p.p]) : PREV0;
  $("#prev").innerHTML = list.map(([id, img, dd, t, p]) => `<a class="pv" href="${SEC[id] ? "/?f=" + SEC[id] : "#"}"${SEC[id] ? ` data-det="${id}"` : ""}><img loading="lazy" src="${U(img || SIMG[id], 760)}" alt=""><span class="c"><small>${esc(dd)}</small><b>${esc(t)}</b><span>${esc(p)}</span></span></a>`).join("");
}
function renderFactions(C) {
  const list = C.clocks.length ? C.clocks : FAC.map((f, i) => ({ i, n: f.n, l: f.l, c: f.c, seg: f.seg, f: f.f, h: f.h }));
  $("#factions").innerHTML = list.map((f, i) => { const hid = f.h && sget("vespro") !== "1"; return `<div class="fac${hid ? " hidden" : ""}">${clock(f.seg, f.f, 56)}<span class="fi">${icon(hid ? "s_lune2" : FICON[i % FICON.length])}</span><div><b>${hid ? "Una fazione senza nome" : esc(f.n)}</b><span>${hid ? "Qualcuno disegna una falce di luna rovesciata nei bagni del terzo piano." : esc(f.l)}</span></div><div class="cl">${hid ? "???" : esc(f.c)}<small>${f.f} su ${f.seg}</small></div></div>`; }).join("");
  $("#suites").innerHTML = SUITES.map(s => `<div class="su"><span class="ty">${esc(s.t)}</span><b>${esc(s.n)}</b><div class="meter"><span>Fama</span>${track(s.fama, 6)}<span>Sospetto</span>${track(s.sos, 9)}</div></div>`).join("");
}
function clock(n, f, size) { const r = size / 2 - 2, c = size / 2, ri = r * .42; let s = ""; for (let i = 0; i < n; i++) { const g = .035, a0 = i / n * Math.PI * 2 - Math.PI / 2 + g, a1 = (i + 1) / n * Math.PI * 2 - Math.PI / 2 - g, P = (rr, a) => `${(c + rr * Math.cos(a)).toFixed(2)} ${(c + rr * Math.sin(a)).toFixed(2)}`; s += `<path d="M${P(ri, a0)}L${P(r, a0)}A${r} ${r} 0 0 1 ${P(r, a1)}L${P(ri, a1)}A${ri} ${ri} 0 0 0 ${P(ri, a0)}Z" style="fill:${i < f ? "var(--el)" : "rgba(238,242,239,.08)"};fill-opacity:${i < f ? .9 : 1}"/>`; } return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Orologio: ${f} su ${n}">${s}</svg>`; }
const track = (n, m, c = "") => `<span class="track ${c}" aria-label="${n} su ${m}">${Array.from({ length: m }, (_, i) => `<i${i < n ? ' class="f"' : ""}></i>`).join("")}</span>`;
const dots = (n, m = 4) => `<span class="dots" aria-label="${n} su ${m}">${Array.from({ length: m }, (_, i) => `<i${i < n ? ' class="f"' : ""}></i>`).join("")}</span>`;
function countdown() {
  const e = evText(), n = $("#ev-n");
  if (n) n.innerHTML = e.dd > 1 ? `${e.dd}<small>giorni</small>` : e.dd === 1 ? `1<small>giorno · domani</small>` : e.dd === 0 ? `Oggi<small>al tramonto</small>` : e.dd > -8 ? `Ora<small>in corso</small>` : `21<small>dicembre</small>`;
  const l = $("#ev-line"); if (l) l.textContent = `La Notte più Lunga è ${e.txt}.`;
}

/* ---------- il dettaglio di un luogo (finestra) ---------- */
let detFocus = null;
function detShell() {
  if ($("#alf-det")) return $("#alf-det");
  const w = el("div", "alf"); w.innerHTML = `<div class="det" id="alf-det" hidden><div class="detc" role="dialog" aria-modal="true" aria-labelledby="det-t"><button class="detx" id="det-x" aria-label="Chiudi">${ico("close", 20)}</button><div id="det-b"></div></div></div>`;
  d.body.appendChild(w); const dd = $("#alf-det");
  $("#det-x").onclick = closeDet; dd.addEventListener("click", e => { if (e.target === dd) closeDet(); });
  return dd;
}
function detHTML(s, eps, cast) {
  const rgb = prgb(s.id), inf = secInfo(SEC[s.id]), mine = eps.filter(e => e.place === s.id).sort((a, b) => b.last - a.last), open = mine.filter(e => !/closed|chius|^0$/i.test(e.status) || true).length;
  const byT = {}; cast.forEach(c => { if (c.t) byT[c.t] = c; });
  const list = mine.length ? mine.map((e, i) => `<a class="dr" href="/?t=${e.t}"><span class="k">${i + 1}</span><span class="tn"><img loading="lazy" src="${U(SIMG[s.id], 320)}" alt=""><span class="pr"><i style="width:${Math.min(100, 8 + e.replies * 6)}%"></i></span></span><span><b>${esc(epCode(e.n))} · ${esc(e.title)}</b><span>${esc(e.desc || "")}${e.desc ? " · " : ""}${e.replies} risposte · aperta da ${esc(e.startBy)}</span></span><span class="w">${esc(ago(e.last))}</span></a>`).join("")
    : `<div class="dr-empty">Nessun episodio, per ora. Il primo lo apri tu.</div>`;
  return `<div class="dh" style="--rgb:${rgb}"><img src="${U(SIMG[s.id], 1500)}" alt=""><div class="dt"><span class="zt">${esc(s.g)}</span><h2 id="det-t">${esc(s.n)}</h2><div class="bact"><a class="pbtn play" href="/?f=${SEC[s.id]}">${PLAYI}Entra</a>${isGuest() ? "" : `<a class="pbtn inf" href="/?act=Post&CODE=00&f=${SEC[s.id]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Apri una giocata</a>`}</div></div></div>
  <div class="db" style="--rgb:${rgb}"><div><div class="meta2"><span class="hot">${open === 1 ? "1 episodio" : open + " episodi"}</span><span>${inf.rp} risposte</span><span class="box">${s.sub.length} sottosezioni</span>${inf.when ? `<span>ultimo post ${esc(inf.when.replace(/,.*$/, ""))}</span>` : ""}</div><p>${esc(s.d)}</p>${seenHTML(s.id)}</div>
  <aside><div><b>Dove:</b> ${s.sub.map(esc).join(", ")}</div><div><b>In una riga:</b> ${esc(s.s)}</div><div class="mbv" style="display:flex;gap:6px">${PICON[s.id].map(x => `<span style="width:42px;height:42px;border-radius:4px;overflow:hidden;display:block"><img src="${T(x)}" alt="" style="width:100%;height:100%;object-fit:cover"></span>`).join("")}</div></aside></div>
  <div class="dl" style="--rgb:${rgb}"><h3>Episodi <small>girati qui</small></h3>${list}</div>`;
}
function openDet(id) {
  const s = SEZ.find(x => x.id === id); if (!s || !SEC[id]) return;
  const dd = detShell(); detFocus = d.activeElement;
  $("#det-b").innerHTML = detHTML(s, [], []); dd.hidden = false; dd.scrollTop = 0; setTimeout(() => $("#det-x").focus({ preventScroll: true }), 40);
  Promise.all([episodes().catch(() => []), castList()]).then(([eps, cast]) => { if (!dd.hidden) $("#det-b").innerHTML = detHTML(s, eps, cast); });
}
function closeDet() { const dd = $("#alf-det"); if (!dd || dd.hidden) return; dd.hidden = true; if (detFocus && detFocus.focus && d.contains(detFocus)) detFocus.focus({ preventScroll: true }); }

/* ---------- la sigla: immagini, effetti e musica fatta nel browser ---------- */
const SIG = [{ img: SIMG.barriera, cap: "Quattro anni fa, dodici fate hanno ritessuto la Barriera.", fx: "luce" }, { img: SIMG.lago, cap: "Quest'autunno ha cominciato a cantare.", fx: "acqua" }, { img: SIMG.bosco, cap: "Al margine del Bosco, i Muti aspettano.", fx: "aria" }, { cut: 0 }, { cut: 1 }, { cut: 2 }, { cut: 3 }, { cut: 4 }, { isla: 1, cap: "Isla Merrow è scesa nel lago. Non è più tornata.", fx: "acqua" }, { img: SIMG.torrenuvola, cap: "Solaria vuole Alfea. Torre Nuvola vuole il perdono.", fx: "mente" }, { img: SIMG.domino, wings: 1, cap: "Prima delle Ali, c'è la scintilla.", fx: "luce" }, { title: 1 }];
let sgT = [], sgI = -1, sgFocus = null, sgCast = [], sgRaf = 0, sgParts = [], sgFx = "luce";
const sigDur = s => s.cut != null ? 850 : s.title ? 0 : 3800;
function sigShell() {
  if ($("#sigla")) return $("#sigla");
  const w = el("div", "alf");
  w.innerHTML = `<div class="sigla" id="sigla" hidden role="dialog" aria-modal="true" aria-label="La sigla di Alfea"><div class="sg-stage" id="sg-stage"></div><canvas class="sg-fx" id="sg-fx" aria-hidden="true"></canvas><i class="sg-flash" id="sg-flash"></i><div class="sg-cap" id="sg-cap" aria-live="polite"></div><div class="sg-bar"><i id="sg-prog"></i></div><button class="sg-x" id="sg-x" aria-label="Chiudi la sigla">${ico("close", 20)}</button><button class="sg-snd" id="sg-snd" aria-label="Audio"></button><button class="sg-skip" id="sg-skip">Salta intro</button></div>`;
  d.body.appendChild(w);
  $("#sg-x").onclick = sigClose; $("#sg-skip").onclick = () => { sgT.forEach(clearTimeout); sgT = []; sigShow(SIG.length - 1); };
  $("#sg-snd").onclick = () => { const m = sget("mute") === "1" ? "0" : "1"; sset("mute", m); sndIcon(); MUS.mute(m === "1"); };
  $("#sigla").addEventListener("click", e => { if (e.target.closest("[data-sg-close]")) sigClose(); });
  return $("#sigla");
}
function sndIcon() { const b = $("#sg-snd"); if (b) { const m = sget("mute") === "1"; b.innerHTML = ico(m ? "mute" : "sound", 20); b.setAttribute("aria-label", m ? "Attiva l'audio" : "Togli l'audio"); } }
function sigOpen() {
  const g = sigShell(); sgFocus = d.activeElement; sndIcon();
  castList().then(cast => {
    const want = ["rhea", "seren", "noor", "tobias", "caspian"];
    sgCast = want.map(k => cast.find(c => c.k === k)).filter(Boolean); cast.forEach(c => { if (sgCast.length < 5 && sgCast.indexOf(c) < 0 && c.k !== "isla") sgCast.push(c); });
    const isla = cast.find(c => c.k === "isla") || protoChars().find(c => c.k === "isla");
    const wr = EL[curEl()] ? EL[curEl()].rgb : "255,211,77", wk = EL[curEl()] ? curEl() : "luce";
    $("#sg-stage").innerHTML = SIG.map((s, i) => {
      if (s.title) return `<div class="sg-s atitle" data-i="${i}"><b>ALFEA</b><span>Stagione III · La Notte più Lunga</span><a class="pbtn play" href="${$("#play-first") ? $("#play-first").getAttribute("href") : "/"}" data-sg-close>${PLAYI}Gioca ora</a></div>`;
      if (s.cut != null) { const c = sgCast[s.cut]; if (!c) return `<div class="sg-s cut" data-i="${i}"></div>`; const e = elOfC(c); return `<div class="sg-s cut" data-i="${i}" style="--rgb:${e.rgb}"><img src="${esc(imgOf(c, 1400, 900))}" alt="" referrerpolicy="no-referrer"><i class="flash"></i><div class="who"><b>${esc(firstName(c.nome))}</b><span>${esc(e.n)}</span></div></div>`; }
      if (s.isla) return `<div class="sg-s cut" data-i="${i}" style="--rgb:47,184,255"><img src="${esc(imgOf(isla, 1400, 900))}" alt="" referrerpolicy="no-referrer"><i class="flash" style="opacity:.55"></i></div>`;
      return `<div class="sg-s" data-i="${i}" style="${s.wings ? `--rgb:${wr};--wf:url(#wg-${wk})` : ""}"><img src="${U(s.img, 2000)}" alt="">${s.wings ? `<div class="wbig">${wing("incanto")}</div>` : ""}</div>`;
    }).join("");
    g.hidden = false; H.classList.add("alf-sigla-on"); sgI = -1;
    MUS.start(sget("mute") === "1");
    sgParts = []; sigFxLoop(); sigNext(); setTimeout(() => $("#sg-skip").focus({ preventScroll: true }), 60);
  });
}
function sigShow(i) {
  sgI = i; const s = SIG[i];
  $$(".sg-s").forEach(x => x.classList.toggle("on", +x.dataset.i === i));
  $("#sg-cap").innerHTML = s.cap ? `<p>${esc(s.cap)}</p>` : "";
  const tot = SIG.reduce((a, x) => a + sigDur(x), 0), done = SIG.slice(0, i).reduce((a, x) => a + sigDur(x), 0), bar = $("#sg-prog");
  bar.style.transition = "none"; bar.style.width = (done / tot * 100) + "%";
  requestAnimationFrame(() => { bar.style.transition = `width ${sigDur(s)}ms linear`; bar.style.width = (s.title ? 100 : (done + sigDur(s)) / tot * 100) + "%"; });
  $("#sg-skip").hidden = !!s.title;
  const c = s.cut != null ? sgCast[s.cut] : null;
  sgFx = c ? c.el : s.fx || (s.title ? "luce" : "luce");
  const fl = $("#sg-flash"); fl.style.setProperty("--rgb", c ? elOfC(c).rgb : s.title ? "255,255,255" : "200,210,255"); fl.classList.remove("go"); void fl.offsetWidth; if (c || s.title || i === 0) fl.classList.add("go");
  MUS.cue(s, i, c);
  if (s.title) setTimeout(() => { const a = $(".sg-s.atitle .pbtn"); if (a) a.focus({ preventScroll: true }); }, 300);
}
function sigNext() { const n = sgI + 1; if (n >= SIG.length) return; sigShow(n); if (!SIG[n].title) sgT.push(setTimeout(sigNext, sigDur(SIG[n]))); }
function sigClose() { sgT.forEach(clearTimeout); sgT = []; const g = $("#sigla"); if (!g || g.hidden) return; g.hidden = true; H.classList.remove("alf-sigla-on"); $("#sg-stage").innerHTML = ""; cancelAnimationFrame(sgRaf); MUS.stop(); if (sgFocus && sgFocus.focus) sgFocus.focus({ preventScroll: true }); }
function sigFxLoop() {
  const cv = $("#sg-fx"), ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5);
  const rs = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }; rs();
  const loop = () => { if ($("#sigla").hidden) return;
    if (cv.width !== Math.round(innerWidth * dpr)) rs();
    const n = SIG[sgI] && SIG[sgI].title ? 4 : 2;
    for (let i = 0; i < n; i++) { if (!reduce) emit(sgParts, sgFx, Math.random() * innerWidth, innerHeight * (.55 + Math.random() * .5), 1.2); }
    ctx.clearRect(0, 0, innerWidth, innerHeight); ctx.globalCompositeOperation = "lighter"; drawParts(ctx, sgParts);
    sgRaf = requestAnimationFrame(loop); };
  sgRaf = requestAnimationFrame(loop);
}

/* la colonna sonora: re minore, archi sintetici, campane, colpi sui tagli e un accordo finale */
const MUS = (() => {
  let ac = null, master = null, verb = null, bus = null, nodes = [], muted = false, t0 = 0;
  const N = m => 440 * Math.pow(2, (m - 69) / 12);
  function impulse(sec) { const len = ac.sampleRate * sec, b = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const ch = b.getChannelData(c); for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); } return b; }
  function init() {
    if (ac) return true;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    ac = new C(); master = ac.createGain(); master.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3;
    verb = ac.createConvolver(); verb.buffer = impulse(3.6);
    const wet = ac.createGain(); wet.gain.value = .55; bus = ac.createGain();
    bus.connect(comp); bus.connect(verb); verb.connect(wet); wet.connect(comp); comp.connect(master); master.connect(ac.destination);
    return true;
  }
  const keep = n => { nodes.push(n); return n; };
  function pad(midi, at, dur, vol, type) {
    const o1 = keep(ac.createOscillator()), o2 = keep(ac.createOscillator()), f = ac.createBiquadFilter(), g = ac.createGain();
    o1.type = o2.type = type || "sawtooth"; o1.frequency.value = N(midi); o2.frequency.value = N(midi); o2.detune.value = 9; o1.detune.value = -7;
    f.type = "lowpass"; f.frequency.setValueAtTime(380, at); f.frequency.linearRampToValueAtTime(1500, at + dur * .7); f.Q.value = .7;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + Math.min(1.6, dur * .4)); g.gain.setValueAtTime(vol, at + dur * .75); g.gain.linearRampToValueAtTime(0, at + dur + .8);
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(bus); o1.start(at); o2.start(at); o1.stop(at + dur + 1); o2.stop(at + dur + 1);
  }
  function bell(midi, at, vol) {
    const o = keep(ac.createOscillator()), o2 = keep(ac.createOscillator()), g = ac.createGain();
    o.type = "sine"; o2.type = "sine"; o.frequency.value = N(midi); o2.frequency.value = N(midi) * 2.76;
    const g2 = ac.createGain(); g2.gain.value = .25;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .006); g.gain.exponentialRampToValueAtTime(.0008, at + 2.4);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus); o.start(at); o2.start(at); o.stop(at + 2.5); o2.stop(at + 2.5);
  }
  function boom(at, vol, deep) {
    const o = keep(ac.createOscillator()), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(deep ? 90 : 140, at); o.frequency.exponentialRampToValueAtTime(deep ? 32 : 45, at + .5);
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.001, at + (deep ? 1.8 : .9));
    o.connect(g); g.connect(bus); o.start(at); o.stop(at + 2);
  }
  function noise(at, dur, vol, from, to) {
    const len = Math.max(1, Math.floor(ac.sampleRate * dur)), b = ac.createBuffer(1, len, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    const s = keep(ac.createBufferSource()), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b;
    f.type = "bandpass"; f.Q.value = 1.4; f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + dur);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur);
    s.connect(f); f.connect(g); g.connect(bus); s.start(at); s.stop(at + dur + .05);
  }
  const PROG = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 57, 60], [48, 55, 60, 64]];
  const ELN = { fuoco: 74, acqua: 79, terra: 72, aria: 81, mente: 77, luce: 86, spec: 69, sangue: 70 };
  return {
    start(m) {
      if (!init()) return; muted = !!m; if (ac.state === "suspended") ac.resume();
      t0 = ac.currentTime + .05; master.gain.cancelScheduledValues(t0); master.gain.setValueAtTime(0, t0); master.gain.linearRampToValueAtTime(muted ? 0 : .85, t0 + 1.2);
      /* drone e accordi: quattro accordi da 3,8 secondi, poi si ricomincia piano sotto i tagli */
      pad(38, t0, 26, .05, "sawtooth"); pad(45, t0 + 2, 24, .035, "triangle");
      PROG.forEach((ch, i) => ch.forEach(n => pad(n, t0 + i * 3.8, 4.4, .028, i % 2 ? "triangle" : "sawtooth")));
      /* campane in re minore, sempre più fitte */
      const sc = [62, 65, 67, 69, 72, 74, 77, 79, 81, 84];
      for (let i = 0; i < 26; i++) bell(sc[Math.floor(Math.random() * sc.length)], t0 + 1.2 + i * (i < 12 ? .9 : .45) + Math.random() * .2, .05);
      noise(t0, 3.8, .05, 300, 2400);
    },
    cue(s, i, c) {
      if (!ac || muted) return; const at = ac.currentTime + .02;
      if (s.cut != null) { boom(at, .5, false); bell(c ? ELN[c.el] || 76 : 76, at + .02, .09); noise(at, .5, .07, 4000, 900); }
      else if (s.title) { boom(at, .9, true); noise(at - .6, .65, .12, 400, 6000); [38, 50, 57, 62, 65, 69, 74].forEach((n, k) => pad(n, at, 6, k < 2 ? .07 : .04, k % 2 ? "triangle" : "sawtooth")); [86, 89, 93, 98].forEach((n, k) => bell(n, at + .25 + k * .14, .06)); }
      else if (s.isla) { boom(at, .35, true); bell(62, at, .07); bell(69, at + .4, .05); }
      else if (s.wings) { noise(at, 2.6, .08, 300, 7000); [74, 77, 81, 86].forEach((n, k) => bell(n, at + .3 + k * .32, .06)); }
      else if (i > 0) { noise(at, 1.1, .06, 600, 3000); boom(at + .9, .25, true); }
    },
    mute(m) { muted = m; if (!ac) return; const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(m ? 0 : .85, t + .3); },
    stop() { if (!ac) return; const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + .6); const old = nodes; nodes = []; setTimeout(() => old.forEach(n => { try { n.stop(); } catch (e) {} }), 800); }
  };
})();

/* ---------- avvio della prima pagina ---------- */
function home() {
  const board = $(".container > ul.board") || $("ul.board"); if (!board) return;
  d.body.classList.add("at-home");
  const C = homeCfg();
  const wrap = el("div", "alf alf-home"); wrap.id = "alf-home"; wrap.innerHTML = homeHTML(C);
  const cont = $(".container");
  cont.parentNode.insertBefore(wrap, cont);
  H.classList.add("alf-is-home");
  renderPlaces(); renderPrev(C); renderFactions(C); countdown(); renderMine();
  heroFx();
  castList().then(cast => {
    renderPoster(cast, C); renderCast(cast);
    if (sget("seen") || isGuest()) posterDemo(!matchMedia("(hover:hover)").matches);
    episodes().then(eps => { renderEps(eps, cast); renderTop(eps); }).catch(() => { $("#eps").innerHTML = '<div class="rail-empty"><b>Gli episodi non si sono caricati.</b><span>Ricarica la pagina tra poco.</span></div>'; });
  });
  $("#sigla-open").onclick = sigOpen;
  $("#remind").onclick = e => { const b = e.currentTarget, on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); sset("remind", on ? "1" : "0"); $("span", b).textContent = on ? "Ti avviseremo" : "Ricordamelo"; if (on) toast("Ti avviseremo al tramonto del 21", "La Notte più Lunga · evento", null, "luce"); };
  if (/^#(episodi|cast|luoghi|top10|precedenti|prossimamente|fuori|cronaca)$/.test(location.hash)) setTimeout(() => { const t = d.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }, 400);
}
