/* ================= LA CORNICE: barra, profili, finestre ================= */
const sig = k => `<svg class="sig"><use href="#s-${k}"/></svg>`;
const ICO = {
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-4 4-6 7.5-6s6.6 2 7.5 6"/>',
  mail: '<path d="M3.5 6h17v12h-17z"/><path d="M3.5 6l8.5 7 8.5-7"/>',
  chat: '<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>', more: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
  out: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', img: '<path d="M4 5h16v14H4z"/><circle cx="9" cy="10" r="2"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
  book: '<path d="M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5zM19 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>', star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/>', lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>', globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.2 3 13.8 0 17M12 3.5c-3 3.2-3 13.8 0 17"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>', plus: '<path d="M12 5v14M5 12h14"/>', home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  sound: '<path d="M4 10h4l5-4v12l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', mute: '<path d="M4 10h4l5-4v12l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'
};
const ico = (k, s = 18) => `<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k] || ICO.star}</svg>`;
const PLAYI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';

/* gli elementi: colore del sito sull'html */
function setEl(k) {
  if (k && EL[k]) H.setAttribute("data-el", k); else H.removeAttribute("data-el");
  sset("el", k || "");
  H.style.setProperty("--wfe", `url(#wg-${EL[k] ? k : "luce"})`);
  safe(renderMine, "mine"); safe(castHint, "hint");
}
const curEl = () => H.getAttribute("data-el") || "";

/* le definizioni SVG: simboli, ali, sfumature delle ali */
function defs() {
  if ($("#alf-defs")) return;
  const w = el("div", "", SYMBOLS_HTML + WINGS_HTML);
  w.id = "alf-defs"; w.setAttribute("aria-hidden", "true"); w.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  d.body.insertBefore(w, d.body.firstChild);
  const g = $("#wdefs");
  if (g) g.outerHTML = Object.keys(EL).map(k => `<linearGradient id="wg-${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgb(${EL[k].rgb})" stop-opacity=".03"/><stop offset=".45" stop-color="rgb(${EL[k].rgb})" stop-opacity=".2"/><stop offset="1" stop-color="rgb(${EL[k].rgb})" stop-opacity=".6"/></linearGradient>`).join("");
}
const wing = t => { const s = d.getElementById("w-" + t); return s ? `<svg viewBox="${s.getAttribute("viewBox")}" aria-hidden="true" focusable="false">${s.innerHTML}</svg>` : ""; };

/* ---------- la barra in alto ---------- */
const NAV = [["home", "Home", "/"], ["episodi", "Episodi", "/?pag=episodi"], ["cast", "Cast", "/?pag=cast"], ["mappa", "Luoghi", "/?pag=mappa"], ["biblioteca", "Biblioteca", "/?pag=biblioteca"], ["grimorio", "Grimorio", "/?pag=grimorio"]];
function topbar() {
  if ($("#alf-top")) return;
  const w = el("div", "alf alf-top");
  w.id = "alf-top";
  w.innerHTML = `<header class="topbar" id="top"><div class="in">
   <a class="logo" href="/" aria-label="Alfea, home"><b>ALFEA</b><span>Fate · GDR</span></a>
   <nav class="nav" aria-label="Principale">${NAV.map(([k, n, h]) => `<a href="${h}" data-nav="${k}">${n}</a>`).join("")}</nav>
   <div class="tools"><div class="ffbar" data-ffbar></div>
    <button class="tb" data-alf-search aria-label="Cerca">${ico("search", 19)}</button>
    <button class="me" id="me" aria-label="Cambia profilo"><span class="av">${sig("barriera")}</span><span id="myname">Profilo</span></button></div>
  </div></header>`;
  d.body.insertBefore(w, d.body.firstChild);
  const mw = $(".Fixed .menuwrap") || $(".menuwrap:not(.Ghost)");
  if (mw) { $("[data-ffbar]", w).appendChild(mw); popMenus(mw); }
  H.classList.add("alf-onebar");
  $("#me").onclick = openSoglia;
  $("[data-alf-search]", w).onclick = () => openPop("cerca");
  const page = bodyId() === "board" ? "home" : param("pag");
  $$(".nav a", w).forEach(a => a.classList.toggle("on", a.dataset.nav === page));
  const tb = $("#top");
  addEventListener("scroll", () => tb.classList.toggle("solid", scrollY > 40), { passive: true });
  tb.classList.toggle("solid", scrollY > 40);
}

/* i menu di ForumFree diventano icone che aprono una finestra */
const PK = { account: ["Il mio account", "user"], msg: ["Messenger", "mail"], disc: ["Discussioni", "chat"], notif: ["Notifiche", "bell"], admin: ["Amministrazione", "gear"], mod: ["Moderazione", "shield"], more: ["Altro", "more"] };
function popKind(li) {
  const a = $(":scope > a", li); if (!a) return "";
  if (a.className && /(^|\s)user\d+/.test(a.className)) return "account";
  const t = fold(a.getAttribute("title") || txt(a));
  if (/messenger|posta/.test(t)) return "msg"; if (/notific/.test(t)) return "notif"; if (/amministraz|pannello/.test(t)) return "admin";
  if (/moderaz/.test(t)) return "mod"; if (/discussion/.test(t)) return "disc"; return "more";
}
function popMenus(mw) {
  $$("ul.left > li.menu", mw).forEach(li => {
    const kind = popKind(li), a = $(":scope > a", li);
    if (!a || li.dataset.alf) return;
    li.dataset.alf = kind; li.classList.add("alf-mi", "alf-mi-" + kind);
    const keep = el("span", "alf-mi-orig"); while (a.firstChild) keep.appendChild(a.firstChild);
    const badge = $(".count, .badge, em, sup", keep);
    a.innerHTML = `<span class="alf-mi-ico">${ico(PK[kind] ? PK[kind][1] : "more", 19)}</span><span class="alf-mi-lab">${esc(PK[kind] ? PK[kind][0] : txt(keep))}</span>`;
    a.appendChild(keep); a.title = PK[kind] ? PK[kind][0] : txt(keep);
    if (badge && nInt(txt(badge))) a.insertAdjacentHTML("beforeend", `<span class="badge">${nInt(txt(badge))}</span>`);
    if (!$(":scope > ul", li)) return;
    a.setAttribute("aria-haspopup", "dialog");
    a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); openMenuPop(li, kind, a); }, true);
  });
}
function openMenuPop(li, kind, trigger) {
  const ul = $(":scope > ul", li), top = $(":scope > a", li); if (!ul) return;
  const links = [], groups = [{ h: "", items: [] }];
  const add = (a, label) => { links.push(a); const href = a.getAttribute("href") || "#"; groups[groups.length - 1].items.push(`<a class="li" href="${esc(/^javascript:/i.test(href) ? "#" : href)}" data-i="${links.length - 1}"${a.target ? ' target="_blank" rel="noopener"' : ""}><b>${esc(label)}</b></a>`); };
  const th = top.getAttribute("href") || "";
  if (th && !/^(#|javascript:)/i.test(th) && kind === "account") add(top, "Il mio profilo");
  $$(":scope > li", ul).forEach(x => {
    const sub = $(":scope > ul", x), a = $(":scope > a", x), label = txt(a || x);
    if (sub) { groups.push({ h: label, items: [] }); $$("a", sub).forEach(s2 => { if (txt(s2)) add(s2, txt(s2)); }); groups.push({ h: "", items: [] }); return; }
    if (a && label) add(a, label);
  });
  const nick = kind === "account" ? txt($(".alf-mi-orig .nick", top)) : "";
  const body = groups.filter(g => g.items.length).map(g => (g.h ? `<h4 class="pgh">${esc(g.h)}</h4>` : "") + g.items.join("")).join("");
  openPopRaw(nick || (PK[kind] || [kind])[0], body, trigger, (e, it) => {
    const orig = links[+it.getAttribute("data-i")]; if (!orig) return false;
    const hr = orig.getAttribute("href") || "";
    if (!hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick")) { e.preventDefault(); closePop(); setTimeout(() => orig.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })), 30); return true; }
    return false;
  });
}

/* ---------- finestre (pop-up): niente blocco dello scroll ---------- */
let POPCB = null, lastFocus = null;
function popShell() {
  let p = $("#alf-pop");
  if (p) return p;
  const w = el("div", "alf"); w.innerHTML = `<div class="pop" id="alf-pop" hidden><div class="popc" role="dialog" aria-modal="true" aria-labelledby="alf-pop-t"><header><h3 id="alf-pop-t">Finestra</h3><button class="tb" id="alf-pop-x" aria-label="Chiudi">${ico("close", 18)}</button></header><div class="popb" id="alf-pop-b"></div></div></div>`;
  d.body.appendChild(w); p = $("#alf-pop");
  $("#alf-pop-x").onclick = closePop;
  p.addEventListener("click", e => { if (e.target === p) { closePop(); return; } const it = e.target.closest("[data-i]"); if (it && POPCB && POPCB(e, it)) return; if (e.target.closest("a[href]") && !e.target.closest("[data-i]")) closePop(); });
  return p;
}
function openPopRaw(title, html, trigger, cb) {
  const p = popShell(); lastFocus = trigger || d.activeElement; POPCB = cb || null;
  $("#alf-pop-t").textContent = title; $("#alf-pop-b").innerHTML = html; p.hidden = false;
  setTimeout(() => { const f = $("#alf-pop-b input, #alf-pop-b a, #alf-pop-x"); if (f) f.focus({ preventScroll: true }); }, 30);
}
function closePop() { const p = $("#alf-pop"); if (!p || p.hidden) return; p.hidden = true; POPCB = null; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
function openPop(k) {
  if (k === "cerca") {
    openPopRaw("Cerca", `<input type="search" id="alf-q" placeholder="Luoghi, personaggi, episodi, capitoli" aria-label="Cerca" style="width:100%"><div id="alf-qres" style="display:grid;gap:8px"><p class="small muted" style="margin:0">Prova «lago», «Magix» o «Seren».</p></div>`);
    const i = $("#alf-q"); let tm = 0;
    i.oninput = () => { clearTimeout(tm); tm = setTimeout(() => search(i.value).then(h => { $("#alf-qres").innerHTML = h; }), 180); };
    i.onkeydown = e => { if (e.key === "Enter" && i.value.trim().length > 1) location.href = "/?act=Search&q=" + encodeURIComponent(i.value.trim()) + "&f=&CODE=01"; };
  }
}
function search(raw) {
  const qq = fold(raw); if (qq.length < 2) return Promise.resolve('<p class="small muted" style="margin:0">Scrivi almeno due lettere.</p>');
  const r = [];
  SEZ.forEach(s => { if (SEC[s.id] && fold(s.n + " " + s.s + " " + s.d).indexOf(qq) > -1) r.push(["/?f=" + SEC[s.id], s.n, "Luogo · " + s.g]); });
  return Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    eps.forEach(e => { if (fold(e.title + " " + e.desc).indexOf(qq) > -1) r.push(["/?t=" + e.t, e.title, "Episodio " + epCode(e.n)]); });
    cs.forEach(c => { if (fold(c.nome + " " + c.origine + " " + c.via).indexOf(qq) > -1) r.push([c.t ? "/?t=" + c.t : "/#cast", c.nome, "Personaggio · " + (c.via || "")]); });
    r.push(["/?act=Search&alfq=" + encodeURIComponent(raw.trim()), "Cerca «" + raw.trim() + "» ovunque, anche nei messaggi", "Ricerca completa"]);
    return r.slice(0, 14).map(([h, t, k]) => `<a class="li" style="grid-template-columns:1fr auto" href="${esc(h)}"><b>${esc(t)}</b><span>${esc(k)}</span></a>`).join("");
  });
}

/* ---------- notifiche in basso ---------- */
function toast(t1, sub, go, k) {
  let box = $("#alf-toasts");
  if (!box) { const w = el("div", "alf"); w.innerHTML = '<div class="toasts" id="alf-toasts" aria-live="polite"></div>'; d.body.appendChild(w); box = $("#alf-toasts"); }
  const t = el("div", "toast"); t.setAttribute("role", "status");
  t.innerHTML = `${sig(k || curEl() || "barriera")}<div>${esc(t1)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
  const rm = () => { t.classList.add("out"); setTimeout(() => t.remove(), 400); };
  t.onclick = () => { if (go) location.href = go; rm(); };
  box.append(t); setTimeout(rm, 7000); while (box.children.length > 3) box.firstElementChild.remove();
}

/* ---------- l'ora di Alfea ---------- */
function moonPhase(dt) { const lp = 2551443, ref = new Date(Date.UTC(1970, 0, 7, 20, 35)), ph = (((dt - ref) / 1000 % lp) + lp) % lp / lp; return ["Luna nuova", "Luna crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Luna calante"][Math.floor(ph * 8 + .5) % 8]; }
function evText() { const now = new Date(), ev = new Date(now.getFullYear(), 11, 21), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dd = Math.round((ev - today) / 864e5); return { dd, txt: dd > 1 ? `tra ${dd} giorni` : dd === 1 ? "domani" : dd === 0 ? "stanotte" : dd > -8 ? "in corso" : "il 21 dicembre" }; }
function statusPill() {
  if ($("#alf-status")) return;
  const w = el("div", "alf"); w.innerHTML = `<div class="status" id="alf-status" aria-live="off"><i class="dot"></i><b id="st-time"></b><i class="sep"></i><span id="st-state"></span><i class="sep opt"></i><span class="opt" id="st-moon"></span><i class="sep opt2"></i><span class="opt2" id="st-ev"></span></div>`;
  d.body.appendChild(w);
  const tick = () => { const dt = new Date(), h = dt.getHours(), wd = dt.getDay(), days = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
    $("#st-time").textContent = `${days[wd]} ${pad(h)}:${pad(dt.getMinutes())}`;
    $("#st-state").textContent = h >= 22 || h < 6 ? "Coprifuoco" : wd > 0 && wd < 6 && h >= 8 && h < 16 ? "Lezioni" : "Tempo libero";
    $("#st-moon").textContent = moonPhase(dt); $("#st-ev").textContent = "Notte più Lunga " + evText().txt; };
  tick(); setInterval(tick, 30000);
}

/* ---------- profili: chi entra ad Alfea ---------- */
const PROF = [["fuoco", "fire0"], ["acqua", "water0"], ["terra", "earth0"], ["aria", "air0"], ["mente", "mind0"], ["luce", "light0"], ["spec", "specialists0"]];
function sogliaShell() {
  if ($("#soglia")) return $("#soglia");
  const w = el("div", "alf");
  w.innerHTML = `<div class="soglia prof" id="soglia" hidden role="dialog" aria-modal="true" aria-labelledby="sg-t"><div class="pglow" aria-hidden="true"></div><div class="in"><div class="brand" aria-hidden="true">ALFEA</div><h1 id="sg-t">Chi entra ad Alfea?</h1><div class="profiles" id="els"></div><p class="pick" id="pick"></p><button class="guest" id="skip">Entra senza scegliere</button></div><div class="intro" id="intro" aria-hidden="true"><i class="ray"></i><b>ALFEA</b><small>Stagione III</small></div></div>`;
  d.body.appendChild(w);
  const s = $("#soglia");
  $("#els").addEventListener("pointerover", e => { const b = e.target.closest(".pf"); if (!b) return; const k = b.dataset.el; s.style.setProperty("--pg", EL[k] ? EL[k].rgb : "200,210,255"); $("#pick").textContent = EL[k] ? VIA(k).p : "Lascia scegliere alla Barriera. Non sbaglia quasi mai."; });
  $("#els").addEventListener("click", e => { const b = e.target.closest(".pf"); if (!b) return; let k = b.dataset.el;
    if (k === "caso") { const ks = PROF.map(p => p[0]); k = ks[Math.floor(Math.random() * ks.length)]; }
    setEl(k); s.style.setProperty("--pg", EL[k].rgb); b.classList.add("sel"); s.classList.add("chose");
    if (reduce) { closeSoglia(); return; }
    setTimeout(() => s.classList.add("play"), 620); setTimeout(closeSoglia, 2500); });
  $("#skip").onclick = closeSoglia;
  return s;
}
function openSoglia() {
  const s = sogliaShell(); s.classList.remove("chose", "play", "out"); s.style.removeProperty("--pg");
  $("#els").innerHTML = PROF.map(([k, ic]) => { const e = EL[k]; return `<button class="pf" data-el="${k}" style="--c:${e.c};--rgb:${e.rgb}" aria-pressed="${curEl() === k}"><span class="sq"><img src="${T(ic)}" alt="">${sig(k)}</span><b>${esc(e.n)}</b><small>${k === "spec" ? "Fonte Rossa" : esc(VIA(k).n)}</small></button>`; }).join("") + `<button class="pf pq" data-el="caso"><span class="sq">${sig("barriera")}</span><b>Non lo so</b><small>Sceglie la Barriera</small></button>`;
  $("#pick").textContent = "Ogni profilo è una magia: cambia i colori del sito, i tuoi poteri e quello che vedi nei luoghi.";
  lastFocus = d.activeElement; s.hidden = false; H.classList.add("alf-soglia-on");
  setTimeout(() => { const f = $(".pf", s); if (f) f.focus({ preventScroll: true }); }, 60);
}
function closeSoglia() {
  const s = $("#soglia"); if (!s || s.hidden) return; sset("seen", "1"); s.classList.add("out");
  setTimeout(() => { s.hidden = true; s.classList.remove("chose", "play", "out"); H.classList.remove("alf-soglia-on"); if (bodyId() === "board") { safe(() => posterDemo(!matchMedia("(hover:hover)").matches), "demo"); } }, reduce ? 0 : 550);
}
function renderMine() {
  const k = curEl(), e = EL[k], n = $("#myname"), a = $("#me .av");
  if (n) n.textContent = e ? e.n : "Profilo";
  if (a) a.innerHTML = e ? icon(pack(k)[0]) : sig("barriera");
  const f = $("#fit"); if (f) f.textContent = e ? (k === "spec" ? "Scelto per uno Specialista" : `Scelto per ${VIA(k).n.replace("Fata", "una Fata").replace("Strega", "una Strega")}`) : "Per ogni magia";
}
function seenHTML(id) {
  const k = curEl();
  if (!EL[k]) return `<div class="seen none">${sig("barriera")}<small>La tua magia</small><p>Scegli un profilo: ogni magia vede qualcosa di diverso in questo luogo.</p></div>`;
  const t = (LAYERS[id] || {})[k] || (k === "sangue" ? "La tua magia non vede: prende. Qui c'è qualcosa da prendere." : "Non dovresti essere qui. Eppure la tua magia ti ci ha portato.");
  return `<div class="seen">${sig(k)}<small>${SEE[k]}</small><p>${esc(t)}</p></div>`;
}
