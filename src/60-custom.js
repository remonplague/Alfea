/* ================= LE PAGINE NUOVE ================= */
const ZLIST = ["Alfea", "Oltre la Barriera", "Dimensione Magica", "I Regni", "Il Primo Mondo"];
const zoneOf = id => (SEZ.find(s => s.id === id) || {}).g || "";
function customPage() {
  const box = $("#alf-page"); if (!box) return false;
  const k = box.getAttribute("data-page") || param("pag"), fn = CUSTOM[k]; if (!fn) return false;
  const w = el("div", "alf alf-pagex alf-cpage alf-pg-" + k);
  const cont = $(".container"); cont.parentNode.insertBefore(w, cont);
  H.classList.add("alf-is-page", "alf-has-head");
  fn(w); return true;
}
const loading = t => `<div class="dr-empty">${t || "Un momento…"}</div>`;

/* ---------- tutti gli episodi ---------- */
function pgEpisodi(w) {
  w.innerHTML = miniHead(U(SIMG.lago, 2000), crumbs([["Episodi"]]), "Tutti gli <em>episodi</em>", "Stagione III · La Notte più Lunga. Ogni giocata è un episodio: scegli da dove cominciare.",
    `<div class="ep-tools"><div class="seg" id="epz"><button aria-pressed="true" data-z="">Ovunque</button>${ZLIST.map(z => `<button data-z="${esc(z)}">${esc(z)}</button>`).join("")}</div>
     <div class="ep-tools2"><label class="sel">${ico("user", 16)}<select id="eppg"><option value="">Tutti i personaggi</option></select></label><div class="seg" id="epo"><button aria-pressed="true" data-o="new">Più recenti</button><button data-o="num">In ordine</button><button data-o="hot">Più risposte</button></div></div></div>`)
    + `<div class="wrap"><div class="ep-sum" id="epsum"></div><div class="epg" id="epg">${loading("Sto riavvolgendo la stagione…")}</div></div>`;
  let Z = "", O = "new", P = "", EPS = [];
  const draw = () => {
    let l = EPS.filter(e => (!Z || zoneOf(e.place) === Z) && (!P || (e.info && (e.info.pgt || []).indexOf(P) > -1)));
    l = l.slice().sort((a, b) => O === "num" ? a.n - b.n : O === "hot" ? b.replies - a.replies : (b.last || 0) - (a.last || 0));
    $("#epg").innerHTML = l.length ? l.map((e, i) => epCard(e, e.info, i)).join("") : '<div class="dr-empty">Nessun episodio con questi filtri.</div>';
    const rep = EPS.reduce((a, e) => a + (e.replies || 0) + 1, 0);
    $("#epsum").innerHTML = `<span><b>${EPS.length}</b> episodi</span><span><b>${rep}</b> messaggi</span><span><b>${new Set(EPS.map(e => e.place)).size}</b> luoghi</span>${l.length !== EPS.length ? `<span class="muted">${l.length} mostrati</span>` : ""}`;
  };
  w.addEventListener("click", e => {
    const z = e.target.closest("#epz button"), o = e.target.closest("#epo button");
    if (z) { Z = z.dataset.z; $$("#epz button").forEach(x => x.setAttribute("aria-pressed", x === z)); draw(); }
    if (o) { O = o.dataset.o; $$("#epo button").forEach(x => x.setAttribute("aria-pressed", x === o)); draw(); }
  });
  $("#eppg").addEventListener("change", e => { P = e.target.value; draw(); });
  Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    const byT = {}; cs.forEach(c => { if (c.t) byT[c.t] = c; });
    $("#eppg").innerHTML += cs.filter(c => c.t).map(c => `<option value="${c.t}">${esc(c.nome)}</option>`).join("");
    EPS = eps; draw();
    pool(eps, 4, e => epInfo(e, byT).then(i => { e.info = i; })).then(draw);
  });
}

/* ---------- l'annuario ---------- */
function pgCast(w) {
  const ELS = ["fuoco", "acqua", "terra", "aria", "mente", "luce", "spec"];
  w.innerHTML = miniHead(U(SIMG.castello, 2000), crumbs([["Il cast"]]), "L'annuario di <em>Alfea</em>", "Fate, Specialisti e qualcuno che non dovrebbe esserci. Ogni volto è un giocatore.",
    `<div class="ep-tools"><div class="seg els" id="cel"><button aria-pressed="true" data-e="">Tutti</button>${ELS.map(k => `<button data-e="${k}" style="--c:${EL[k].c}">${sig(k)}${EL[k].n}</button>`).join("")}</div>
     <div class="ep-tools2"><label class="reg-q">${ico("search", 18)}<input id="cq" type="search" placeholder="Nome, origine, suite…" autocomplete="off"></label><div class="seg" id="ca"><button aria-pressed="true" data-a="">Ogni anno</button><button data-a="I anno">I anno</button><button data-a="II anno">II anno</button><button data-a="III anno">III anno</button></div></div></div>`)
    + `<div class="wrap"><div class="cgrid big" id="cg">${loading("Sto aprendo l'annuario…")}</div>
      <section class="psec"><div class="psec-h"><h2>Prestavolti occupati</h2><a class="more" href="/?f=${SEC.prestavolti}">Prenota il tuo</a></div><div class="pvt" id="pvt"></div></section>
      <section class="psec"><div class="psec-h"><h2>Le suite</h2><a class="more" href="/?f=${SEC.legami}">Chiedi una stanza</a></div><div class="suitesx" id="suitesx"></div></section></div>`;
  let E = "", A = "", CS = [];
  const draw = () => {
    const q = fold(($("#cq").value || "").trim());
    const l = CS.filter(c => (!E || c.el === E) && (!A || fold(c.anno || "") === fold(A)) && (!q || fold([c.nome, c.origine, c.suite, c.via, c.player].join(" ")).indexOf(q) > -1));
    $("#cg").innerHTML = l.length ? l.map(c => ccard(c)).join("") : '<div class="dr-empty">Nessuno corrisponde.</div>';
  };
  w.addEventListener("click", e => {
    const b = e.target.closest("#cel button"), a = e.target.closest("#ca button");
    if (b) { E = b.dataset.e; $$("#cel button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); }
    if (a) { A = a.dataset.a; $$("#ca button").forEach(x => x.setAttribute("aria-pressed", x === a)); draw(); }
  });
  $("#cq").addEventListener("input", draw);
  castList().then(cs => {
    CS = cs; draw();
    $("#pvt").innerHTML = `<div class="pvt-h"><span>Prestavolto</span><span>Personaggio</span><span>Giocatore</span></div>` + cs.map(c => `<a class="pvt-r" href="${c.t ? "/?t=" + c.t : "#"}"><span><img loading="lazy" src="${esc(imgOf(c, 80, 80))}" alt="" referrerpolicy="no-referrer"><span class="${c.pv ? "" : "nopv"}">${esc(c.pv || "Volto non indicato")}</span></span><span style="color:${elOfC(c).c}">${esc(c.nome)}</span><span>${esc(c.player || "—")}</span></a>`).join("");
    const bySuite = {}; cs.forEach(c => { const s = c.suite || "Senza suite"; (bySuite[s] = bySuite[s] || []).push(c); });
    $("#suitesx").innerHTML = Object.keys(bySuite).map(s => { const meta = SUITES.find(x => fold(x.n) === fold(s)) || {}; return `<div class="suite"><div class="suite-h"><b>${esc(s)}</b>${meta.t ? `<span>${esc(meta.t)}</span>` : ""}</div><div class="suite-m">${bySuite[s].map(c => `<a href="${c.t ? "/?t=" + c.t : "#"}" style="--c:${elOfC(c).c}"><img loading="lazy" src="${esc(imgOf(c, 120, 120))}" alt="" referrerpolicy="no-referrer"><span>${esc(firstName(c.nome))}</span></a>`).join("")}</div>${meta.fama != null ? `<div class="suite-s"><span>Fama ${meta.fama}</span><span>Sospetto ${meta.sos}</span></div>` : ""}</div>`; }).join("");
  });
}

/* ---------- la mappa ---------- */
const MAPXY = { castello: [560, 420], dormitori: [470, 330], biblioteca: [650, 320], serre: [430, 500], lago: [640, 545], barriera: [330, 250], bosco: [255, 470], aster: [150, 300], portale: [150, 720],
  magix: [1000, 400], fonterossa: [905, 590], torrenuvola: [1085, 215], solaria: [1350, 180], domino: [1465, 430], linphea: [1330, 660], eraklyon: [1200, 770] };
const MAPL = [["castello", "dormitori"], ["castello", "biblioteca"], ["castello", "serre"], ["castello", "lago"], ["serre", "bosco"], ["bosco", "aster"], ["barriera", "aster"], ["bosco", "portale"], ["castello", "magix", 1], ["magix", "fonterossa"], ["magix", "torrenuvola"], ["magix", "solaria", 1], ["magix", "domino", 1], ["fonterossa", "eraklyon", 1], ["solaria", "domino"], ["domino", "linphea"], ["linphea", "eraklyon"], ["fonterossa", "linphea", 1]];
const ZLAB = { "Alfea": [560, 158], "Oltre la Barriera": [205, 190], "Dimensione Magica": [960, 140], "I Regni": [1480, 575], "Il Primo Mondo": [150, 615] };
const ZONEC = { "Alfea": [560, 430, 300], "Oltre la Barriera": [200, 400, 220], "Dimensione Magica": [1000, 400, 240], "I Regni": [1330, 470, 290], "Il Primo Mondo": [150, 720, 140] };
function pgMappa(w) {
  let stars = ""; const r = rng(77); for (let i = 0; i < 160; i++) stars += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(r() * 900).toFixed(0)}" r="${(r() * 1.4 + .3).toFixed(2)}" opacity="${(r() * .6 + .2).toFixed(2)}"/>`;
  const curve = (a, b, bend) => { const [x1, y1] = MAPXY[a], [x2, y2] = MAPXY[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - (bend ? 90 : 18); return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`; };
  w.innerHTML = miniHead(U(SIMG.barriera, 2000), crumbs([["La mappa"]]), "La mappa dell'<em>Oltremondo</em>", "Da Alfea ai Regni, passando per il Bosco dove nessuno dovrebbe andare. Tocca un luogo per entrarci.",
    `<div class="ep-tools"><div class="seg" id="mz"><button aria-pressed="true" data-z="">Tutto</button>${ZLIST.map(z => `<button data-z="${esc(z)}">${esc(z)}</button>`).join("")}</div></div>`)
    + `<div class="wrap"><div class="map" id="map"><svg id="mapsvg" viewBox="0 0 1600 900" role="img" aria-label="Mappa dei luoghi di gioco">
      <defs><radialGradient id="mg-z"><stop offset="0" stop-color="#9fb4ff" stop-opacity=".16"/><stop offset="1" stop-color="#9fb4ff" stop-opacity="0"/></radialGradient>
      <filter id="mglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <rect width="1600" height="900" fill="#05070d"/><g fill="#dfe6ff">${stars}</g>
      ${Object.keys(ZONEC).map(z => { const [x, y, rr] = ZONEC[z]; return `<circle cx="${x}" cy="${y}" r="${rr}" fill="url(#mg-z)"/><text class="mz-l" x="${(ZLAB[z] || [x])[0]}" y="${(ZLAB[z] || [0, y - rr * .78])[1]}" text-anchor="middle">${esc(z.toUpperCase())}</text>`; }).join("")}
      <circle class="m-bar" cx="560" cy="430" r="250" fill="none"/>
      <g class="m-lines">${MAPL.map(([a, b, bend]) => `<path d="${curve(a, b, bend)}" data-a="${a}" data-b="${b}"/>`).join("")}</g>
      <g id="mnodes">${SEZ.map(s => { const [x, y] = MAPXY[s.id] || [0, 0], c = EL[PEL[s.id] || "luce"].c; return `<g class="mn" data-id="${s.id}" data-z="${esc(s.g)}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${esc(s.n)}"><circle r="26" fill="${c}" opacity=".22" filter="url(#mglow)"/><circle class="mn-p" r="16" fill="none" stroke="${c}"/><circle r="7" fill="${c}"/><text y="44" text-anchor="middle">${esc(s.n)}</text><text class="mn-c" y="62" text-anchor="middle" data-cnt="${s.id}"></text></g>`; }).join("")}</g>
     </svg><aside class="map-card" id="mapcard" hidden></aside></div>
     <div class="map-list" id="maplist"></div></div>`;
  const svg = $("#mapsvg"), card = $("#mapcard"); let VB = [0, 0, 1600, 900], EPS = [];
  const setVB = (to, ms) => { const from = VB.slice(), t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / (ms || 600)), e = 1 - Math.pow(1 - k, 3); VB = from.map((v, i) => v + (to[i] - v) * e); svg.setAttribute("viewBox", VB.map(v => v.toFixed(1)).join(" ")); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const focusZone = z => { if (!z) return setVB([0, 0, 1600, 900]); const [x, y, rr] = ZONEC[z], s = rr * 2.6; setVB([x - s * .89, y - s / 2, s * 1.78, s]); };
  const open = id => {
    const s = SEZ.find(x => x.id === id); if (!s) return;
    const mine = EPS.filter(e => e.place === id).sort((a, b) => (b.last || 0) - (a.last || 0)), rgb = prgb(id);
    card.hidden = false; card.style.setProperty("--rgb", rgb);
    card.innerHTML = `<button class="mc-x" aria-label="Chiudi">${ico("close", 18)}</button><div class="mc-ph"><img src="${U(SIMG[id], 900)}" alt=""></div><div class="mc-b"><span class="zt">${esc(s.g)}</span><h3>${esc(s.n)}</h3><p class="mc-s">${esc(s.s)}</p><p>${esc(s.d)}</p>${s.sub && s.sub.length ? `<div class="mc-sub">${s.sub.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
      <div class="mc-eps">${mine.length ? mine.slice(0, 3).map(e => `<a href="/?t=${e.t}"><em>${epCode(e.n)}</em>${esc(e.title)}</a>`).join("") : '<span class="muted small">Nessun episodio, per ora.</span>'}</div>
      <div class="bact">${SEC[id] ? `<a class="pbtn play" href="/?f=${SEC[id]}">${PLAYI}Entra</a>` : ""}<a class="pbtn inf" href="/?pag=episodi">Episodi</a></div></div>`;
    $$(".mn", svg).forEach(n => n.classList.toggle("on", n.dataset.id === id));
    $$(".m-lines path", svg).forEach(p => p.classList.toggle("on", p.dataset.a === id || p.dataset.b === id));
  };
  svg.addEventListener("click", e => { const n = e.target.closest(".mn"); if (n) open(n.dataset.id); });
  svg.addEventListener("keydown", e => { const n = e.target.closest(".mn"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(n.dataset.id); } });
  card.addEventListener("click", e => { if (e.target.closest(".mc-x")) { card.hidden = true; $$(".mn.on, .m-lines .on", svg).forEach(x => x.classList.remove("on")); } });
  w.addEventListener("click", e => { const z = e.target.closest("#mz button"), li = e.target.closest("[data-open]"); if (z) { $$("#mz button").forEach(x => x.setAttribute("aria-pressed", x === z)); focusZone(z.dataset.z); } if (li) { const s = SEZ.find(x => x.id === li.dataset.open); focusZone(s.g); open(s.id); $("#map").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } });
  let drag = null;
  svg.addEventListener("pointerdown", e => { if (e.target.closest(".mn")) return; drag = [e.clientX, e.clientY, VB.slice()]; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener("pointermove", e => { if (!drag) return; const k = VB[2] / svg.clientWidth; VB = [drag[2][0] - (e.clientX - drag[0]) * k, drag[2][1] - (e.clientY - drag[1]) * k, VB[2], VB[3]]; svg.setAttribute("viewBox", VB.join(" ")); });
  svg.addEventListener("pointerup", () => drag = null);
  svg.addEventListener("wheel", e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const k = e.deltaY > 0 ? 1.12 : .89, nw = Math.min(1600, Math.max(360, VB[2] * k)), nh = nw * 900 / 1600, rc = svg.getBoundingClientRect(), px = (e.clientX - rc.left) / rc.width, py = (e.clientY - rc.top) / rc.height; VB = [VB[0] + (VB[2] - nw) * px, VB[1] + (VB[3] - nh) * py, nw, nh]; svg.setAttribute("viewBox", VB.join(" ")); }, { passive: false });
  $("#maplist").innerHTML = ZLIST.map(z => `<div class="ml-z"><h3>${esc(z)}</h3>${SEZ.filter(s => s.g === z).map(s => `<button data-open="${s.id}"><img loading="lazy" src="${U(SIMG[s.id], 200)}" alt=""><span><b>${esc(s.n)}</b><em>${esc(s.s)}</em></span><i data-cnt2="${s.id}"></i></button>`).join("")}</div>`).join("");
  episodes().catch(() => []).then(eps => { EPS = eps; SEZ.forEach(s => { const n = eps.filter(e => e.place === s.id).length; $$(`[data-cnt="${s.id}"]`).forEach(t => t.textContent = n ? n + (n === 1 ? " episodio" : " episodi") : ""); $$(`[data-cnt2="${s.id}"]`).forEach(t => t.textContent = n || ""); }); });
}

/* ---------- la rete dei legami ---------- */
function pgLegami(w) {
  w.innerHTML = miniHead(U(SIMG.dormitori, 2000), crumbs([["Legami"]]), "La rete dei <em>legami</em>", "Chi copre le spalle a chi, e chi aspetta il momento giusto. Passa su un volto per vedere i suoi fili.",
    `<div class="lg-key"><span class="p">Alleato</span><span class="m">Rivale</span><span class="s">Stessa suite</span></div>`)
    + `<div class="wrap"><div class="lg" id="lg">${loading("Sto tendendo i fili…")}</div></div>`;
  castList().then(cs => {
    cs = cs.filter(c => c.nome); if (!cs.length) { $("#lg").innerHTML = '<div class="dr-empty">Nessun personaggio, ancora.</div>'; return; }
    const find = n => { const f = fold(n); return cs.find(c => fold(c.nome) === f) || cs.find(c => fold(firstName(c.nome)) === fold(firstName(n))); };
    const E = []; cs.forEach(a => (a.legami || []).forEach(([n, s, dsc]) => { const b = find(n); if (b && b !== a) E.push({ a, b, s, dsc }); }));
    cs.forEach((a, i) => cs.forEach((b, j) => { if (j > i && a.suite && a.suite === b.suite) E.push({ a, b, s: "s", dsc: a.suite }); }));
    const W = 1200, Hh = 760, N = cs.length; const P = cs.map((c, i) => ({ c, x: W / 2 + Math.cos(i / N * 6.283) * 300, y: Hh / 2 + Math.sin(i / N * 6.283) * 250, vx: 0, vy: 0 }));
    const idx = c => cs.indexOf(c);
    for (let it = 0; it < 420; it++) {
      P.forEach((p, i) => P.forEach((q, j) => { if (i >= j) return; const dx = p.x - q.x, dy = p.y - q.y, d2 = Math.max(400, dx * dx + dy * dy), f = 90000 / d2, dd = Math.sqrt(d2); p.vx += dx / dd * f; p.vy += dy / dd * f; q.vx -= dx / dd * f; q.vy -= dy / dd * f; }));
      E.forEach(e => { const p = P[idx(e.a)], q = P[idx(e.b)], dx = q.x - p.x, dy = q.y - p.y, dd = Math.max(1, Math.hypot(dx, dy)), f = (dd - (e.s === "s" ? 220 : 280)) * .018; p.vx += dx / dd * f; p.vy += dy / dd * f; q.vx -= dx / dd * f; q.vy -= dy / dd * f; });
      P.forEach(p => { p.vx += (W / 2 - p.x) * .004; p.vy += (Hh / 2 - p.y) * .004; p.x += p.vx * .5; p.y += p.vy * .5; p.vx *= .6; p.vy *= .6; p.x = Math.max(70, Math.min(W - 70, p.x)); p.y = Math.max(70, Math.min(Hh - 80, p.y)); });
    }
    const xs = P.map(p => p.x), ys = P.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    P.forEach(p => { p.x = 90 + (x1 > x0 ? (p.x - x0) / (x1 - x0) : .5) * (W - 180); p.y = 80 + (y1 > y0 ? (p.y - y0) / (y1 - y0) : .5) * (Hh - 180); });
    const pathOf = e => { const p = P[idx(e.a)], q = P[idx(e.b)], mx = (p.x + q.x) / 2 + (q.y - p.y) * .12, my = (p.y + q.y) / 2 - (q.x - p.x) * .12; return `M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
    $("#lg").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" class="lg-svg"><defs>${P.map((p, i) => `<clipPath id="lgc${i}"><circle r="34"/></clipPath>`).join("")}</defs>
      <g class="lg-e">${E.map((e, i) => `<path class="${e.s === "+" ? "p" : e.s === "s" ? "s" : "m"}" d="${pathOf(e)}" data-a="${idx(e.a)}" data-b="${idx(e.b)}"/>`).join("")}</g>
      <g>${P.map((p, i) => `<g class="lg-n" data-i="${i}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})" tabindex="0"><circle r="40" fill="${elOfC(p.c).c}" opacity=".25"/><circle r="37" fill="none" stroke="${elOfC(p.c).c}" stroke-width="2"/><image href="${esc(imgOf(p.c, 160, 160))}" x="-34" y="-34" width="68" height="68" clip-path="url(#lgc${i})" preserveAspectRatio="xMidYMid slice"/><text y="58" text-anchor="middle">${esc(firstName(p.c.nome))}</text></g>`).join("")}</g></svg>
      <aside class="lg-card" id="lgcard"><p class="muted" style="margin:0">Passa su un volto, o toccalo.</p></aside>`;
    const show = i => {
      const c = cs[i], mine = E.filter(e => e.a === c || e.b === c);
      $$(".lg-e path").forEach(p => { const on = +p.dataset.a === i || +p.dataset.b === i; p.classList.toggle("on", on); p.classList.toggle("off", !on); });
      $$(".lg-n").forEach(n => n.classList.toggle("dim", +n.dataset.i !== i && !mine.some(e => idx(e.a) === +n.dataset.i || idx(e.b) === +n.dataset.i)));
      $("#lgcard").style.setProperty("--c", elOfC(c).c);
      $("#lgcard").innerHTML = `<div class="lgc-h"><img src="${esc(imgOf(c, 160, 160))}" alt="" referrerpolicy="no-referrer"><div><b>${esc(c.nome)}</b><span>${esc(c.via || "")}${c.suite ? " · " + esc(c.suite) : ""}</span></div></div>${mine.length ? mine.map(e => { const o = e.a === c ? e.b : e.a, dir = e.a === c ? "" : " <small>(visto da " + esc(firstName(e.a.nome)) + ")</small>"; return `<div class="lgc-r ${e.s === "+" ? "p" : e.s === "s" ? "s" : "m"}"><i>${e.s === "+" ? "+" : e.s === "s" ? "◇" : "−"}</i><div><b>${esc(o.nome)}${dir}</b><span>${esc(e.dsc || "")}</span></div></div>`; }).join("") : '<p class="muted small">Ancora nessun legame scritto.</p>'}${c.t ? `<a class="more" href="/?t=${c.t}">Apri la scheda</a>` : ""}`;
    };
    const reset = () => { $$(".lg-e path").forEach(p => p.classList.remove("on", "off")); $$(".lg-n").forEach(n => n.classList.remove("dim")); };
    $("#lg").addEventListener("mouseover", e => { const n = e.target.closest(".lg-n"); if (n) show(+n.dataset.i); });
    $("#lg").addEventListener("focusin", e => { const n = e.target.closest(".lg-n"); if (n) show(+n.dataset.i); });
    $("#lg").addEventListener("click", e => { const n = e.target.closest(".lg-n"); if (n) show(+n.dataset.i); else if (!e.target.closest("#lgcard")) reset(); });
  });
}

/* ---------- il Sussurro di Alfea ---------- */
const aLuogo = n => { const m = String(n).match(/^(Il|Lo|La|I|Gli|Le|L')\s*(.*)$/); if (!m) return (/^[AEIOU]/i.test(n) ? "ad " : "a ") + n; return ({ Il: "al ", Lo: "allo ", La: "alla ", I: "ai ", Gli: "agli ", Le: "alle ", "L'": "all'" })[m[1]] + m[2]; };
function pgSussurri(w) {
  const today = new Date(), mesi = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  w.innerHTML = `<section class="gz"><div class="wrap"><div class="gz-mast"><span>Edizione della notte · ${today.getDate()} ${mesi[today.getMonth()]} ${today.getFullYear()}</span><h1>Il Sussurro</h1><span>Tutto quello che ad Alfea si dice a bassa voce · ${moonPhase(today)}</span></div>
    <div class="gz-g" id="gz">${loading("Origlio dietro le porte…")}</div>
    <div class="gz-foot"><p>Hai sentito qualcosa? Il Sussurro non rivela mai le fonti.</p><a class="pbtn play" href="/?act=Post&CODE=00&f=${SEC.sala}">${ico("pen", 20)}Lascia un sussurro</a></div></div></section>`;
  Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    const byT = {}; cs.forEach(c => { if (c.t) byT[c.t] = c; });
    return pool(eps.slice(-8), 4, e => epInfo(e, byT).then(i => { e.info = i; })).then(() => [eps, cs]);
  }).then(([eps, cs]) => {
    const items = [];
    const lost = cs.find(c => /scompars/i.test(c.npc || ""));
    if (lost) items.push({ big: 1, k: "Prima pagina", t: `Dov'è ${firstName(lost.nome)}?`, x: `${lost.nome} non si vede ${lost.suite ? "nella " + lost.suite : "in giro"} da settimane. La sua stanza è chiusa a chiave. La Preside dice che «è a casa». Nessuno a casa sua risponde al telefono.`, img: imgOf(lost, 900, 600), h: lost.t ? "/?t=" + lost.t : "" });
    eps.slice().reverse().forEach(e => { const s = SEZ.find(x => x.id === e.place) || {}, who = (e.info && e.info.pgs) || []; if (!who.length) return; const names = who.map(c => firstName(c.nome)); const mom = (e.info && e.info.mom) || "";
      items.push({ k: "Avvistamenti", t: `${names.slice(0, -1).join(", ")}${names.length > 1 ? " e " : ""}${names.slice(-1)} ${/coprif|notte/i.test(mom) ? "dopo il coprifuoco" : ""} ${s.n ? aLuogo(s.n) : ""}`.replace(/\s+/g, " ").trim(), x: (e.info && e.info.syn ? e.info.syn.slice(0, 150) + "…" : e.desc) + " Chi sa, parli.", img: U(SIMG[e.place], 700), h: "/?t=" + e.t }); });
    cs.filter(c => c.voce).forEach(c => items.push({ k: "Si dice", t: c.nome, x: c.voce, img: imgOf(c, 500, 600), h: c.t ? "/?t=" + c.t : "", el: c.el }));
    FAC.slice(0, 3).forEach(f => items.push({ k: "Dalle stanze del potere", t: f.n, x: `${f.l ? f.l + ". " : ""}${f.c || ""}. Chi tiene il conto dice: ${f.f || 0} su ${f.seg || 0}.`, small: 1 }));
    $("#gz").innerHTML = items.map((it, i) => `<article class="gz-i${it.big ? " big" : ""}${it.small ? " small" : ""}"${it.el ? ` style="--c:${EL[it.el].c}"` : ""}>${it.img ? `<div class="gz-ph"><img loading="lazy" src="${esc(it.img)}" alt="" referrerpolicy="no-referrer"></div>` : ""}<span class="gz-k">${esc(it.k)}</span><h2>${esc(it.t)}</h2><p>${esc(it.x)}</p>${it.h ? `<a class="more" href="${esc(it.h)}">Leggi tutto</a>` : ""}</article>`).join("") || '<div class="dr-empty">Stanotte nessuno parla.</div>';
  });
}

/* ---------- crea il personaggio ---------- */
const GRP = [["Intuito", ["Studiare", "Scrutare", "Rintracciare", "Distillare"]], ["Prodezza", ["Combattere", "Sgattaiolare", "Manovrare", "Spezzare"]], ["Animo", ["Evocare", "Persuadere", "Comandare", "Sintonizzare"]]];
function pgCrea(w) {
  const S = ls("creator") || { el: "", nome: "", anno: "I anno", origine: "", emozione: "", suite: "", img: "", pv: "", az: {}, ab: "", l1: "", l1s: "+", l2: "", l2s: "-", pensiero: "", voce: "", rifugio: "", storia: "" };
  const save = () => ls("creator", S);
  const used = () => Object.keys(S.az).reduce((a, k) => a + (S.az[k] || 0), 0);
  const viaDot = () => S.el === "spec" ? "Combattere" : S.el ? "Evocare" : "";
  w.innerHTML = miniHead(U(SIMG.biblioteca, 2000), crumbs([["Crea il personaggio"]]), "Crea il tuo <em>personaggio</em>", "Sette pallini, una Via, due legami e un segreto. Alla fine la scheda è pronta da pubblicare.") + `<div class="wrap crea">
    <div class="cr-steps" id="crs">${["La Via", "Chi sei", "Le azioni", "Abilità e legami", "La storia"].map((s, i) => `<button data-s="${i}"${i ? "" : ' class="on"'}><i>${i + 1}</i>${s}</button>`).join("")}</div>
    <div class="cr-g"><div class="cr-f" id="crf"></div><aside class="cr-p"><div id="crcard"></div><div class="cr-out"><button class="pbtn play" id="crpub">${ico("pen", 20)}Pubblica in revisione</button><button class="pbtn inf" id="crcopy">Copia la scheda</button><button class="linkb" id="crreset">Ricomincia</button></div><p class="small muted" id="crmsg"></p></aside></div></div>`;
  let step = 0;
  const field = (k, label, ph, ta) => `<label class="cr-l"><span>${label}</span>${ta ? `<textarea data-k="${k}" rows="${ta}" placeholder="${esc(ph)}">${esc(S[k] || "")}</textarea>` : `<input data-k="${k}" value="${esc(S[k] || "")}" placeholder="${esc(ph)}">`}</label>`;
  const forms = [
    () => `<h2>Scegli la tua Via</h2><p class="muted">La Via è l'elemento, ma anche il modo in cui stai al mondo.</p><div class="cr-vie">${VIE.filter(v => v.id !== "sangue").map(v => `<button class="cr-via${S.el === v.id ? " on" : ""}" data-el="${v.id}" style="--c:${EL[v.id].c}"><span class="mbv">${pack(v.id).slice(0, 2).map(x => `<span>${icon(x)}</span>`).join("")}</span><b>${sig(v.id)}${esc(v.n)}</b><em>${esc(v.p)}</em></button>`).join("")}</div>`,
    () => `<h2>Chi sei</h2>${field("nome", "Nome e cognome", "Es. Mara Lindqvist")}<div class="cr-2"><label class="cr-l"><span>Anno</span><select data-k="anno">${["I anno", "II anno", "III anno"].map(a => `<option${S.anno === a ? " selected" : ""}>${a}</option>`).join("")}</select></label><label class="cr-l"><span>Suite</span><select data-k="suite"><option value="">Da decidere</option>${SUITES.map(s => `<option${S.suite === s.n ? " selected" : ""}>${esc(s.n)}</option>`).join("")}</select></label></div>${field("origine", "Origine", "Es. Changeling, cresciuta a Oslo")}${S.el === "spec" ? "" : field("emozione", "Emozione-ancora", "Rabbia, nostalgia, paura…")}<div class="cr-2">${field("img", "Prestavolto (link all'immagine)", "https://…")}${field("pv", "Prestavolto (nome)", "Es. Anya Taylor-Joy")}</div>`,
    () => `<h2>Le azioni</h2><p class="muted">Hai <b id="crleft">${7 - used()}</b> pallini da distribuire, massimo due per azione. In più la tua Via ti dà un pallino in <b>${viaDot() || "…"}</b>.</p><div class="cr-az">${GRP.map(([g, as]) => `<div><h3>${g}</h3>${as.map(a => { const n = (S.az[a] || 0) + (a === viaDot() ? 1 : 0); return `<div class="cr-a"><span>${a}</span><span class="cr-d" data-a="${a}">${[1, 2, 3].map(i => `<button class="${i <= n ? "on" : ""}${a === viaDot() && i === 1 ? " vdot" : ""}" data-n="${i}" aria-label="${a} ${i}"></button>`).join("")}</span></div>`; }).join("")}</div>`).join("")}</div>`,
    () => { const v = VIA(S.el); return `<h2>Abilità e legami</h2><p class="muted">Scegli un'abilità della tua Via e due persone: una che ti copre le spalle, una che non sopporti.</p><div class="cr-ab">${(v.a || []).map(([t, dsc]) => `<button class="${S.ab === t ? "on" : ""}" data-ab="${esc(t)}"><b>${esc(t)}</b><span>${esc(dsc)}</span></button>`).join("") || '<p class="muted">Prima scegli la Via.</p>'}</div><div class="cr-2">${field("l1", "Legame positivo · Nome: perché", "Rhea Calloway: mi ha coperto al lago")}${field("l2", "Legame negativo · Nome: perché", "Seren Aldaine: mi ha umiliato a lezione")}</div>`; },
    () => `<h2>La storia</h2>${field("pensiero", "Cosa pensa (una frase)", "Se non mi guardano, non possono vedermi tremare.")}${field("voce", "Voce di corridoio", "Dicono che…")}${field("rifugio", "Rifugio", "Il posto dove va quando tutto brucia")}${field("storia", "Storia", "Da dove viene, cosa vuole, cosa nasconde.", 8)}`
  ];
  const sheet = () => { const v = VIA(S.el), az = {}; GRP.forEach(([, as]) => as.forEach(a => az[a] = (S.az[a] || 0) + (a === viaDot() ? 1 : 0)));
    const L = [`Nome: ${S.nome}`, `Elemento: ${S.el ? EL[S.el].n : ""}`, `Via: ${v.n || ""}`, `Anno: ${S.anno}`, `Origine: ${S.origine}`, `Emozione: ${S.el === "spec" ? "nessuna, è uno Specialista" : S.emozione}`, `Suite: ${S.suite}`, `Trasformazione: ${S.el === "spec" ? "nessuna" : "Scintilla"}`, `Prestavolto: ${S.img}`, `Prestavolto nome: ${S.pv}`, `Pensiero: ${S.pensiero}`, `Voce: ${S.voce}`];
    GRP.forEach(([g, as]) => L.push(`${g}: ${as.map(a => a + " " + az[a]).join(", ")}`));
    L.push("Stress: 0", "Fiamma: 0", `Abilità: ${S.ab}`, "Legami:"); if (S.l1) L.push("+ " + S.l1); if (S.l2) L.push("- " + S.l2.replace(/^-\s*/, ""));
    L.push(`Rifugio: ${S.rifugio}`, `Storia: ${S.storia}`); return L.join("\n"); };
  const card = () => { const c = parseSheet(sheet()); c.nome = S.nome || "Il tuo personaggio"; c.tr = S.el === "spec" ? -1 : 0; $("#crcard").innerHTML = ccard(c, "cr-cc") + `<div class="cr-chk">${[["Via", S.el], ["Nome", S.nome], ["Pallini", used() === 7], ["Abilità", S.ab], ["Legami", S.l1 && S.l2], ["Prestavolto", S.img]].map(([n, ok]) => `<span class="${ok ? "ok" : ""}">${ok ? "✓" : "·"} ${n}</span>`).join("")}</div>`; };
  const go = s => { step = s; $$("#crs button").forEach((b, i) => { b.classList.toggle("on", i === s); b.classList.toggle("done", i < s); }); $("#crf").innerHTML = forms[s]() + `<div class="cr-nav">${s ? `<button class="pbtn inf" data-go="${s - 1}">Indietro</button>` : "<span></span>"}${s < 4 ? `<button class="pbtn play" data-go="${s + 1}">Avanti</button>` : ""}</div>`; card(); };
  w.addEventListener("click", e => {
    const t = e.target; let b;
    if ((b = t.closest("#crs button"))) go(+b.dataset.s);
    else if ((b = t.closest("[data-go]"))) { go(+b.dataset.go); $(".crea").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
    else if ((b = t.closest(".cr-via"))) { S.el = b.dataset.el; if (S.el === "spec") S.emozione = ""; save(); go(0); }
    else if ((b = t.closest(".cr-d button"))) { const a = b.parentNode.dataset.a, base = a === viaDot() ? 1 : 0, want = Math.max(0, +b.dataset.n - base), cur = S.az[a] || 0, nv = want === cur ? Math.max(0, cur - 1) : want; if (nv > 2) return toast("Massimo due pallini", "Alla creazione nessuna azione supera due (più quello della Via)."); if (used() - cur + nv > 7) return toast("Pallini finiti", "Ne hai sette in tutto: togline uno da un'altra azione."); S.az[a] = nv; save(); go(2); }
    else if ((b = t.closest("[data-ab]"))) { S.ab = b.dataset.ab; save(); go(3); }
    else if (t.closest("#crcopy")) { navigator.clipboard.writeText(sheet()).then(() => toast("Scheda copiata", "Incollala nelle Schede in revisione.")); }
    else if (t.closest("#crreset")) { if (confirm("Ricominciare da capo?")) { ls("creator", null); location.reload(); } }
    else if (t.closest("#crpub")) { if (!S.nome || !S.el) return toast("Mancano dei pezzi", "Servono almeno la Via e il nome."); ls("sheet-draft", { title: S.nome, desc: VIA(S.el).n + " · " + S.anno, body: sheet(), at: Date.now() }); location.href = "/?act=Post&CODE=00&f=" + SEC.revisione; }
  });
  w.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; S[k] = e.target.value; save(); card(); });
  go(0);
}

/* ---------- la presidenza ---------- */
function pgStaff(w) {
  w.innerHTML = miniHead(U(SIMG.castello, 2000), crumbs([["La Presidenza"]]), "La <em>Presidenza</em>", "Chi tiene in piedi il castello, e come trovarlo.") + `<div class="wrap"><div class="stf" id="stf">${loading("Bussiamo all'ufficio della Preside…")}</div>
   <section class="psec pf-grid"><div class="pbox"><h3>Come funziona</h3><ul class="stf-l"><li><b>Schede</b>: pubblicale nelle <a href="/?f=${SEC.revisione}">Schede in revisione</a>. Lo staff risponde entro tre giorni.</li><li><b>Prestavolti</b>: prenotali in <a href="/?f=${SEC.prestavolti}">Prestavolti</a> prima di scrivere la scheda.</li><li><b>Episodi</b>: chiunque può aprirne uno. Scrivi nel primo post il Momento e, se serve, l'Orologio.</li><li><b>Dubbi</b>: un messaggio privato a uno di noi, o la <a href="/?f=${SEC.sala}">Sala comune</a>.</li></ul></div><div class="pbox"><h3>Le tre regole d'oro</h3><ol class="stf-l"><li>Il personaggio non è il giocatore: in gioco tutto, fuori gioco gentilezza.</li><li>Niente autoconclusivi sugli altri: chiedi prima di decidere per qualcuno.</li><li>Rispondi entro dieci giorni, o avvisa: gli altri ti aspettano.</li></ol><a class="more" href="/?f=${SEC.regolamento}">Il regolamento completo</a></div></section></div>`;
  getDoc("/?act=Members").then(doc => {
    const rows = $$(".members ol.big_list > li", doc).filter(li => /amministratore|moderatore/i.test(li.className));
    return chars().catch(() => []).then(cs => {
      $("#stf").innerHTML = rows.length ? rows.map(li => { const a = $(".bb h3 a", li), img = $(".aa img", li), nick = txt(a), mine = cs.filter(c => fold(c.player) === fold(nick)), mid = ((a && a.className.match(/user(\d+)/)) || [])[1] || "";
        return `<div class="stf-c"><span class="u-av">${img ? `<img src="${esc(img.getAttribute("src"))}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</span><div><span class="zt">${esc(txt($(".bb div", li)) || "Staff")}</span><h3>${esc(nick)}</h3><p class="muted small">${mine.length ? "Gioca " + mine.map(c => esc(firstName(c.nome))).join(", ") : "Nessun personaggio in gioco"}</p><div class="bact"><a class="pbtn play" href="/?act=Msg&CODE=04&MID=${mid}">${ico("mail", 18)}Scrivi</a><a class="pbtn inf" href="${esc(a.getAttribute("href"))}">Profilo</a></div></div></div>`; }).join("") : '<div class="dr-empty">Lo staff è in riunione.</div>';
    });
  }).catch(() => { $("#stf").innerHTML = '<div class="dr-empty">Non riesco a leggere lo staff, ora.</div>'; });
}

/* ---------- primi passi ---------- */
function pgGuida(w) {
  const steps = [["Leggi la Biblioteca", "Dieci minuti per capire dove sei: la Barriera, i Bruciati, chi comanda.", "/?pag=biblioteca", "book"], ["Scegli un volto", "Prenota il prestavolto prima di tutto, così nessuno te lo ruba.", "/?f=" + SEC.prestavolti, "user"], ["Crea il personaggio", "Il creatore ti guida passo passo e prepara la scheda già compilata.", "/?pag=crea", "pen"], ["Aspetta il via", "Lo staff legge la scheda e la sposta nelle approvate. Intanto passa in Sala comune.", "/?f=" + SEC.revisione, "shield"], ["Gioca il primo episodio", "Entra in un luogo, apri un episodio o chiedi di unirti a uno.", "/?pag=episodi", "play"]];
  const codes = [["[pg:123456]", "All'inizio del post: dice con quale personaggio scrivi (il numero è quello della sua scheda). Accanto al post compare il ritratto."], ["[tira 3d Evocare rischiosa standard]", "Un tiro di dadi. Il risultato dipende dal messaggio ed è uguale per tutti, anche se modifichi."], ["Momento: Coprifuoco", "Nel primo post dell'episodio: Mattina, Pomeriggio, Sera, Coprifuoco…"], ["Orologio: 1/4 Siamo stati visti", "Nel primo post: un orologio della giocata, che lo staff fa avanzare."], ["[sms:Rhea]Sei sveglia?[/sms]", "Un messaggio sul telefono. Senza nome è un messaggio che mandi tu."], ["[lettera:Da Solaria]Testo[/lettera]", "Una lettera vera, su carta."], ["[pensiero]Testo[/pensiero]", "Quello che il personaggio pensa e non dice."], ["[ricordo:Aster Dell, 16 anni fa]Testo[/ricordo]", "Un flashback."], ["[png:Preside Ashcombe]Testo[/png]", "Una battuta di un personaggio non giocante."], ["[incanto:Fiamma viva]Testo[/incanto]", "Il momento in cui la magia esplode."], ["[nota]Testo[/nota]", "Una nota fuori gioco, per gli altri giocatori."], ["[musica:Titolo - Artista]", "La canzone della scena."]];
  const faq = [["Quanti personaggi posso avere?", "Due all'inizio. Il terzo dopo tre mesi di gioco attivo."], ["Posso giocare un personaggio canon?", "No: Bloom, Stella e gli altri esistono solo come storia passata. Tutti i personaggi sono originali."], ["Ogni quanto devo rispondere?", "Entro dieci giorni. Se non puoi, scrivilo con una [nota] e gli altri ti aspettano."], ["Come funzionano i dadi?", "Tiri tanti d6 quanti i pallini dell'azione e tieni il più alto: 6 successo, 4-5 successo con un prezzo, 1-3 fallimento. Il Grimorio ha il tiradadi."], ["Posso giocare una Strega di Sangue?", "Non dalla scheda. Qualcuno, forse, ci arriva giocando."]];
  w.innerHTML = miniHead(U(SIMG.portale, 2000), crumbs([["Primi passi"]]), "Primi passi ad <em>Alfea</em>", "Tutto quello che serve per arrivare alla prima scena, senza perdersi nei corridoi.") + `<div class="wrap">
   <div class="gd-steps">${steps.map(([t, x, h, ic], i) => `<a class="gd-s" href="${h}"><i>${i + 1}</i>${ico(ic, 22)}<b>${t}</b><span>${x}</span></a>`).join("")}</div>
   <section class="psec"><div class="psec-h"><h2>I codici del forum</h2></div><p class="muted">Scrivili nel post così come sono: il sito li trasforma. Qui sotto vedi il risultato.</p><div class="gd-codes">${codes.map(([c, x]) => `<div class="gd-c"><code>${esc(c)}</code><p>${x}</p><div class="gd-demo tg-demo" data-demo="${esc(c)}"></div></div>`).join("")}</div></section>
   <section class="psec"><div class="psec-h"><h2>Domande frequenti</h2></div><div class="gd-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section></div>`;
  $$(".gd-demo", w).forEach(x => { const c = x.dataset.demo; if (/^\[(sms|lettera|pensiero|ricordo|png|incanto|nota|musica)/.test(c)) { x.innerHTML = esc(c); richTags(x.parentNode); } else x.remove(); });
}

/* ---------- la cronologia ---------- */
function pgCrono(w) {
  w.innerHTML = miniHead(U(SIMG.aster, 2000), crumbs([["Cronologia"]]), "La <em>cronologia</em>", "Da Aster Dell a stanotte. Le date che contano, e gli episodi che le hanno scritte.") + `<div class="wrap"><div class="tlx" id="tlx">${loading()}</div></div>`;
  episodes().catch(() => []).then(eps => {
    const ev = TL.map(([a, b, n]) => ({ k: "lore", a, b, now: n }));
    const html = ev.map(e => `<div class="tlx-i${e.now ? " now" : ""}"><span class="tlx-d">${esc(e.a)}</span><div class="tlx-b"><p>${esc(e.b)}</p></div></div>`).join("")
      + `<div class="tlx-i sea"><span class="tlx-d">Stagione III</span><div class="tlx-b"><p><b>La Notte più Lunga</b> · in onda</p></div></div>`
      + eps.map(e => { const s = SEZ.find(x => x.id === e.place) || {}; return `<a class="tlx-i tep" href="/?t=${e.t}"><span class="tlx-d">${epCode(e.n)}</span><div class="tlx-b"><img loading="lazy" src="${U(SIMG[e.place], 300)}" alt=""><p><b>${esc(e.title)}</b><span>${esc(s.n || "")}${e.desc ? " · " + esc(e.desc) : ""}</span></p></div></a>`; }).join("");
    $("#tlx").innerHTML = html;
  });
}
const CUSTOM = { episodi: pgEpisodi, cast: pgCast, mappa: pgMappa, legami: pgLegami, sussurri: pgSussurri, crea: pgCrea, staff: pgStaff, guida: pgGuida, cronologia: pgCrono };
