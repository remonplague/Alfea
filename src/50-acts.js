/* ================= LE PAGINE DI FORUMFREE, RIVESTITE ================= */
const ACT = () => String(param("act") || "").toLowerCase();
const HOMEURL = "https://alfeaprovegdr.forumfree.it";
const OFFSITE = location.host !== "alfeaprovegdr.forumfree.it" && /forumfree\.it$/.test(location.host);
function mountHead(html, cls) {
  const w = el("div", "alf " + (cls || "")); w.innerHTML = html;
  const cont = $(".container"); cont.parentNode.insertBefore(w, cont);
  H.classList.add("alf-has-head"); return w;
}
const crumbs = list => [`<a href="/">Home</a>`].concat(list.map(([n, h]) => h ? `<a href="${esc(h)}">${esc(n)}</a>` : `<span class="cur">${esc(n)}</span>`)).join("<span>/</span>");
const miniHead = (img, crumb, title, lede, extra) => `<div class="phead mini"><div class="ph"><img src="${esc(img)}" alt="" referrerpolicy="no-referrer"></div><div class="shade"></div><div class="wrap"><div class="crumb">${crumb}</div><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}${extra || ""}</div></div>`;
/* la carta di un personaggio, uguale ovunque */
function ccard(c, extraCls) {
  const e = elOfC(c), lost = /scompars/i.test(c.npc || ""), im = imgOf(c, 460, 660);
  const href = c.t ? "/?t=" + c.t : "/?pag=cast";
  return `<a class="cc${c.tr >= 1 && !lost ? " hw" : ""}${lost ? " lostc" : ""}${extraCls ? " " + extraCls : ""}" href="${href}" style="--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"})" data-el="${esc(c.el || "")}"><span class="wt">${c.tr >= 1 && !lost ? wing(c.tr >= 2 ? "incanto" : "ali") : ""}</span><span class="ph">${im ? `<img loading="lazy" src="${esc(im)}" alt="" referrerpolicy="no-referrer">` : ""}</span><span class="el">${sig(c.el || "barriera")}${esc(e.n || "Scheda")}</span>${c.npc ? `<span class="lv npc">${esc(c.npc)}</span>` : c.tr >= 0 && c.el ? `<span class="lv s${c.tr}">${TRN[c.tr]}</span>` : ""}<span class="cap"><h3>${esc(c.nome)}</h3><span class="or">${esc(c.via || "")}${c.anno ? " · " + esc(c.anno) : ""}${c.player ? " · di " + esc(c.player) : ""}</span></span></a>`;
}
/* una riga-episodio, per gli elenchi */
function epRow(e, i, extra) {
  const s = SEZ.find(x => x.id === e.place) || {}, off = !s.id && e.f ? OFF[OFFK[e.f]] : null, im = s.id ? U(SIMG[s.id], 320) : off ? U(off[1], 320) : "";
  return `<a class="dr" href="/?t=${e.t}"><span class="k">${i + 1}</span><span class="tn">${im ? `<img loading="lazy" src="${im}" alt="">` : ""}<span class="pr"><i style="width:${Math.min(100, 8 + (e.replies || 0) * 6)}%"></i></span></span><span><b>${e.n ? `<em class="epn">${epCode(e.n)}</em> ` : ""}${esc(e.title)}</b><span>${s.n ? esc(s.n) + " · " : ""}${e.desc ? esc(e.desc) + " · " : ""}${e.replies === 1 ? "1 risposta" : (e.replies || 0) + " risposte"}${extra ? " · " + extra : ""}</span></span><span class="w">${e.last ? esc(ago(e.last)) : ""}</span></a>`;
}

/* ---------- il profilo: un fascicolo ---------- */
function profilePage() {
  const P = $(".profile"); if (!P) return false;
  const nick = txt($(".nick", P)), avi = $(".avatar img", P), av = avi ? avi.getAttribute("src") : "";
  const status = txt($(".u_status dd", P)), online = /online/i.test(status), mid = param("MID") || "";
  const dd = cls => { const x = $("dl." + cls + " dd", P); return x ? txt(x) : ""; };
  const group = dd("profile-group") || "Studente", posts = (dd("profile-posts").match(/[\d.]+/) || ["0"])[0], joined = dd("profile-joined"), last = dd("profile-lastaction");
  const mine = mid && mid === myId();
  const mp = $$("a", P).find(a => /act=Msg&(amp;)?CODE=04/i.test(a.getAttribute("href") || "") || /MID=/.test(a.getAttribute("href") || "") && /Msg/.test(a.getAttribute("href") || ""));
  const tabs = $$("ul.tabs li", P).map(li => txt(li));
  const head = mountHead(`<section class="pf-hero">
    <div class="pf-bg"><img id="pf-bgimg" src="${U(SIMG.dormitori, 2000)}" alt=""></div><div class="shade"></div>
    <div class="wrap">
      <div class="crumb">${crumbs([["Il registro", "/?act=Members"], [nick]])}</div>
      <div class="pf-id">
        <div class="pf-av${online ? " on" : ""}">${av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</div>
        <div class="pf-main"><span class="zt">Fascicolo di Alfea · n. ${esc(mid)}</span><h1>${esc(nick)}</h1>
          <div class="meta2"><span class="hot">${esc(group)}</span><span class="pf-dot${online ? " on" : ""}">${online ? "Al castello adesso" : "Fuori dal castello"}</span>${joined ? `<span>Iscritto il ${esc(joined)}</span>` : ""}</div>
          <div class="bact">${mine ? `<a class="pbtn play" href="/?act=UserCP&CODE=01">${ico("user", 20)}Modifica profilo</a>` : mp ? `<a class="pbtn play" href="${esc(mp.getAttribute("href"))}">${ico("mail", 20)}Scrivigli</a>` : ""}<a class="pbtn inf" href="/?act=Search&CODE=02&MID=${esc(mid)}">${ico("chat", 20)}Le sue discussioni</a></div>
        </div>
      </div>
      <div class="pf-stats"><div><b>${esc(posts)}</b><span>Messaggi</span></div><div><b id="pf-nc">·</b><span>Personaggi</span></div><div><b id="pf-ne">·</b><span>Episodi aperti</span></div><div><b class="sm">${esc(last ? last.replace(/,.*$/, "") : "—")}</b><span>Ultimo passaggio</span></div></div>
    </div></section>
    <div class="wrap pf-body">
      <section class="psec"><div class="psec-h"><h2>I suoi personaggi</h2><a class="more" href="/?pag=cast">Tutto il cast</a></div><div class="cgrid" id="pf-chars"><div class="dr-empty">Sto leggendo le schede…</div></div></section>
      <section class="psec"><div class="psec-h"><h2>Gli episodi che ha aperto</h2></div><div id="pf-eps"><div class="dr-empty">Sto sfogliando le giocate…</div></div></section>
      <section class="psec pf-grid"><div class="pbox"><h3>Il fascicolo</h3><dl class="pf-dl" id="pf-dl"></dl></div><div class="pbox"><h3>Firma</h3><div class="pf-sig" id="pf-sig"></div></div></section>
    </div>`, "alf-prof");
  const dl = $("#pf-dl", head);
  $$(".main_list > li", P).forEach((li, i) => {
    if (/tracker|firma/i.test(tabs[i] || "")) return;
    $$("dl", li).forEach(x => { const k = txt($("dt", x)), v = $("dd", x); if (!k || !v || !txt(v) && !$("img,a", v) || /^stato$/i.test(k)) return; const dt = el("dt", "", esc(k)), dv = el("dd"); [...v.childNodes].forEach(n => dv.appendChild(n.cloneNode(true))); dl.appendChild(dt); dl.appendChild(dv); });
  });
  const sigi = tabs.findIndex(t => /firma/i.test(t)), sigLi = sigi > -1 ? $$(".main_list > li", P)[sigi] : null, sigBox = $("#pf-sig", head);
  if (sigLi && txt(sigLi).replace(/firma/i, "").trim()) [...(($("dd", sigLi) || sigLi).childNodes)].forEach(n => sigBox.appendChild(n.cloneNode(true))); else sigBox.innerHTML = '<p class="muted small" style="margin:0">Nessuna firma, per ora.</p>';
  (P.closest("[class*=box_]") || P).classList.add("alf-orig");
  chars().catch(() => []).then(list => {
    const mineC = list.filter(c => fold(c.player) === fold(nick));
    $("#pf-nc").textContent = mineC.length;
    $("#pf-chars").innerHTML = mineC.length ? mineC.map(c => ccard(c)).join("") : `<div class="dr-empty">Nessun personaggio approvato.${mine ? ' <a href="/?pag=crea">Creane uno</a>.' : ""}</div>`;
    const c0 = mineC.find(c => c.img); if (c0) { const b = $("#pf-bgimg"); b.src = imgOf(c0, 1600); b.classList.add("pc"); head.style.setProperty("--rgb", elOfC(c0).rgb); }
  });
  episodes().catch(() => []).then(eps => {
    const my = eps.filter(e => fold(e.startBy) === fold(nick)).reverse();
    $("#pf-ne").textContent = my.length;
    $("#pf-eps").innerHTML = my.length ? my.slice(0, 8).map((e, i) => epRow(e, i)).join("") : '<div class="dr-empty">Ancora nessun episodio aperto.</div>';
  });
  return true;
}

/* ---------- il registro degli utenti ---------- */
function membersPage() {
  const rows = $$(".members ol.big_list > li"); if (!$(".members")) return false;
  const head = mountHead(miniHead(U(SIMG.castello, 2000), crumbs([["Il registro"]]), "Il registro di <em>Alfea</em>", "Chi ha varcato la Barriera, e con quanti volti.",
    `<div class="reg-tools"><label class="reg-q">${ico("search", 18)}<input id="reg-q" type="search" placeholder="Cerca un nome…" autocomplete="off"></label><div class="seg" id="reg-g"><button aria-pressed="true" data-g="">Tutti</button><button data-g="amministratore">Staff</button><button data-g="pg">Con personaggio</button></div></div>`) + `<div class="wrap"><div class="reg-grid" id="reg-grid"></div><div class="reg-form" id="reg-form"></div></div>`, "alf-reg");
  const data = rows.map(li => { const a = $(".bb h3 a", li) || $(".nick a", li), img = $(".aa img", li); return { nick: txt(a), href: a ? a.getAttribute("href") : "#", av: img ? img.getAttribute("src") : "", group: txt($(".bb div b", li) || $(".bb div", li)), posts: txt($(".xx", li)), joined: txt($(".yy .when", li) || $(".yy", li)), staff: /amministratore|moderatore/i.test(li.className), mini: $$(".zz a, .mini_buttons a", li).map(x => x.getAttribute("href")).filter(Boolean) }; });
  const grid = $("#reg-grid", head);
  const draw = cs => {
    const q = fold(($("#reg-q").value || "").trim()), g = ($("#reg-g [aria-pressed=true]") || {}).dataset ? $("#reg-g [aria-pressed=true]").dataset.g : "";
    const list = data.filter(u => (!q || fold(u.nick).indexOf(q) > -1) && (!g || (g === "pg" ? cs.some(c => fold(c.player) === fold(u.nick)) : u.staff)));
    grid.innerHTML = list.length ? list.map(u => { const mine = cs.filter(c => fold(c.player) === fold(u.nick)), c0 = mine[0], rgb = c0 ? elOfC(c0).rgb : "200,210,255";
      return `<a class="ucard" href="${esc(u.href)}" style="--rgb:${rgb}"><span class="u-bg">${c0 ? `<img loading="lazy" src="${esc(imgOf(c0, 600, 400))}" alt="" referrerpolicy="no-referrer">` : ""}</span><span class="u-av">${u.av ? `<img src="${esc(u.av)}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</span><b>${esc(u.nick)}</b><span class="u-g">${esc(u.group || "Studente")}</span><span class="u-meta"><span><i>${esc(u.posts)}</i>messaggi</span><span><i>${esc(u.joined)}</i>iscrizione</span></span>${mine.length ? `<span class="u-pg">${mine.slice(0, 6).map(c => `<img loading="lazy" title="${esc(c.nome)}" src="${esc(imgOf(c, 120, 120))}" alt="${esc(c.nome)}" referrerpolicy="no-referrer">`).join("")}${mine.length > 6 ? `<em>+${mine.length - 6}</em>` : ""}</span>` : `<span class="u-pg none">Nessun personaggio</span>`}</a>`; }).join("") : '<div class="dr-empty">Nessuno con questo nome.</div>';
  };
  let CS = [];
  $("#reg-q", head).addEventListener("input", () => draw(CS));
  $("#reg-g", head).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#reg-g button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(CS); });
  const form = $(".members .title.bottom form"); if (form) $("#reg-form", head).appendChild(form);
  draw([]); chars().catch(() => []).then(cs => { CS = cs; draw(cs); });
  $(".members").classList.add("alf-orig");
  return true;
}

/* ---------- chi c'è al castello ---------- */
function onlinePage() {
  if (!$(".online")) return false;
  const rows = $$(".online ol.big_list > li");
  const head = mountHead(miniHead(U(SIMG.lago, 2000), crumbs([["Al castello adesso"]]), "Al castello <em>adesso</em>", "Chi è sveglio dopo il coprifuoco, e dove si trova.") + `<div class="wrap"><div class="onl-grid" id="onl"></div><div class="reg-form" id="onl-form"></div></div>`, "alf-onl");
  const where = h4 => {
    if (!h4) return ["", ""]; const a = $$("a", h4).map(x => x.getAttribute("href") || "").join(" ");
    const f = (a.match(/[?&]f=(\d+)/) || [])[1], t = (a.match(/[?&]t=(\d+)/) || [])[1], p = f ? placeOf(f) : null;
    return [p ? p.n : "", t ? "/?t=" + t : f ? "/?f=" + f : ""];
  };
  $("#onl", head).innerHTML = rows.map(li => {
    const guest = /visitatore|anonim/i.test(li.className), a = $(".bb h3 a", li), img = $(".aa img", li), what = $(".yy .what", li), [pl, go] = where(what);
    const nick = guest ? "Un'ombra oltre la Barriera" : txt(a) || txt($(".bb h3", li)).replace(/\s*\*$/, "");
    return `<div class="onl${guest ? " ghost" : ""}"><span class="u-av">${!guest && img ? `<img src="${esc(img.getAttribute("src"))}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</span><div><b>${a && !guest ? `<a href="${esc(a.getAttribute("href"))}">${esc(nick)}</a>` : esc(nick)}</b><span class="onl-w">${esc(txt(what) || "Vaga per i corridoi")}</span>${pl ? `<a class="chip on" href="${esc(go)}">${ico("pin", 14)}${esc(pl)}</a>` : ""}</div><span class="w">${esc(txt($(".yy .when", li)).replace(/^.*,\s*/, ""))}</span></div>`;
  }).join("") || '<div class="dr-empty">Il castello dorme.</div>';
  const form = $(".online .title.bottom form"); if (form) $("#onl-form", head).appendChild(form);
  $(".online").classList.add("alf-orig");
  return true;
}

/* ---------- elenchi di discussioni (attive, di un utente) ---------- */
function topicListPage() {
  const rows = $$(".forum ol.big_list > li").filter(li => $(".bb a, h3 a", li)); if (!$(".forum ol.big_list")) return false;
  const mid = param("MID"), pop = param("pop"), title = mid ? "Le discussioni di un giocatore" : pop ? "Le più seguite" : "Discussioni <em>attive</em>";
  const head = mountHead(miniHead(U(SIMG.bosco, 2000), crumbs([[mid ? "Discussioni di un giocatore" : "Discussioni attive"]]), title, mid ? "Tutto quello che ha aperto, dal più recente." : "Dove si sta scrivendo in questo momento.",
    `<div class="bact" style="margin-top:20px"><a class="pbtn inf" href="/?act=Search&CODE=getactive">Attive</a><a class="pbtn inf" href="/?act=Search&CODE=getactive&pop=1">Popolari</a><a class="pbtn inf" href="/?pag=episodi">Tutti gli episodi</a></div>`) + `<div class="wrap alf-offlist"><div id="alf-rows"></div></div>`, "alf-tl");
  const list = rows.map(li => { const a = $("h3 a", li) || $(".bb a", li), inA = $$(".bb a", li).find(x => /[?&]f=\d+/.test(x.getAttribute("href") || "")), f = inA ? (inA.getAttribute("href").match(/[?&]f=(\d+)/) || [])[1] : "";
    const r = rowInfo(li, f); r.place = f ? KEY_BY_F[f] : ""; r.where = inA ? txt(inA) : ""; return r; });
  episodes().catch(() => []).then(eps => {
    const by = {}; eps.forEach(e => by[e.t] = e.n);
    $("#alf-rows", head).innerHTML = list.length ? list.map((e, i) => { e.n = by[e.t]; return epRow(e, i, e.place ? "" : esc(e.where)); }).join("") : '<div class="dr-empty">Niente di nuovo, per ora.</div>';
  });
  $(".forum").classList.add("alf-orig");
  return true;
}

/* ---------- messenger e pannello (anche su msg.forumfree.it) ---------- */
function cpPage() {
  const cp = $(".cp"); if (!cp) return false;
  const isMsg = bodyId() === "msg", title = isMsg ? "La tua <em>posta</em>" : "Il tuo <em>armadietto</em>";
  const tabs = $$(".cp > ul.tabs a").map(a => [txt(a), a.getAttribute("href"), a.closest("li").classList.contains("current")]);
  mountHead(miniHead(U(isMsg ? SIMG.torrenuvola : SIMG.dormitori, 2000), crumbs([[isMsg ? "Messaggi" : "Pannello"]]), title, isMsg ? "Biglietti passati sotto la porta, lettere che nessuno deve leggere." : "Profilo, avatar, firma e impostazioni: tutto quello che porti con te.",
    `<nav class="cp-tabs">${tabs.map(([n, h, on]) => `<a href="${esc(h)}"${on ? ' class="on"' : ""}>${esc(n)}</a>`).join("")}</nav>`), "alf-cp");
  H.classList.add("alf-is-cp");
  return true;
}

/* ---------- la ricerca: dentro Alfea, non su Google ---------- */
let SRC_IDX = null;
function searchIndex() {
  if (SRC_IDX) return SRC_IDX;
  const docs = [];
  const parse = (html, page, label) => { const box = el("div"); box.innerHTML = html; $$("h2, h3", box).forEach(h => { let t = "", n = h.nextElementSibling; while (n && !/^H[23]$/.test(n.tagName) && t.length < 1400) { t += " " + txt(n); n = n.nextElementSibling; } const sec = h.closest("[id]"); docs.push({ k: "lib", t: txt(h), s: label, x: t.trim(), h: "/?pag=" + page + (sec && sec.id ? "#" + sec.id : "") }); }); };
  parse(BIB_HTML, "biblioteca", "Biblioteca"); parse(GRIM_HTML, "grimorio", "Grimorio");
  SEZ.forEach(s => docs.push({ k: "luogo", t: s.n, s: "Luogo · " + s.g, x: s.s + " " + s.d + " " + (s.sub || []).join(" "), h: SEC[s.id] ? "/?f=" + SEC[s.id] : "/?pag=mappa", img: U(SIMG[s.id], 240) }));
  VIE.forEach(v => docs.push({ k: "lib", t: v.n, s: "Via · Grimorio", x: v.p + " " + v.a.map(a => a.join(" ")).join(" "), h: "/?pag=grimorio" }));
  FAC.forEach(f => docs.push({ k: "lib", t: f.n, s: "Fazione", x: (f.l || "") + " " + (f.c || ""), h: "/#fazioni" }));
  SRC_IDX = Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    eps.forEach(e => docs.push({ k: "ep", t: e.title, s: "Episodio " + epCode(e.n) + ((SEZ.find(x => x.id === e.place) || {}).n ? " · " + SEZ.find(x => x.id === e.place).n : ""), x: e.desc + " " + e.startBy, h: "/?t=" + e.t, img: SIMG[e.place] ? U(SIMG[e.place], 240) : "", e }));
    cs.forEach(c => docs.push({ k: "pg", t: c.nome, s: "Personaggio · " + (c.via || ""), x: [c.origine, c.via, c.anno, c.suite, c.storia, c.pensiero, c.voce, c.player].join(" "), h: c.t ? "/?t=" + c.t : "/?pag=cast", img: imgOf(c, 160, 200) }));
    return docs;
  });
  return SRC_IDX;
}
function snippet(x, q) { const f = fold(x), i = f.indexOf(q); if (i < 0) return esc(x.slice(0, 150)) + (x.length > 150 ? "…" : ""); const a = Math.max(0, i - 60); return (a ? "…" : "") + esc(x.slice(a, i)) + "<mark>" + esc(x.slice(i, i + q.length)) + "</mark>" + esc(x.slice(i + q.length, i + q.length + 110)) + "…"; }
function searchPage() {
  if (!$(".search form") || $(".forum ol.big_list")) return false;
  const QS = new URLSearchParams(location.search), q0 = QS.get("alfq") || QS.get("q") || "";
  const KINDS = [["", "Tutto"], ["ep", "Episodi"], ["pg", "Personaggi"], ["luogo", "Luoghi"], ["lib", "Biblioteca e regole"], ["post", "Nei messaggi"]];
  const head = mountHead(`<section class="srch">
    <div class="srch-bg"><img src="${U(SIMG.biblioteca, 2000)}" alt=""></div><div class="shade"></div>
    <div class="wrap"><div class="crumb">${crumbs([["Cerca"]])}</div><h1>Cerca ad <em>Alfea</em></h1>
      <label class="srch-q">${ico("search", 24)}<input id="sq" type="search" value="${esc(q0)}" placeholder="Un nome, un luogo, una parola detta al lago…" autocomplete="off"></label>
      <div class="seg" id="sk">${KINDS.map(([k, n], i) => `<button data-k="${k}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
      <p class="small muted" id="sn" style="margin:14px 0 0">Episodi, schede, luoghi, la Biblioteca e il Grimorio. Con «Nei messaggi» leggo anche il testo delle giocate.</p>
    </div></section><div class="wrap"><div id="sr" class="sr"></div></div>`, "alf-srch");
  $(".search").classList.add("alf-orig");
  const inp = $("#sq", head); let kind = "", POSTS = null, tmr = 0;
  const loadPosts = () => POSTS || (POSTS = episodes().catch(() => []).then(eps => pool(eps, 4, e => msgs(e.t).then(ms => ms.map(m => ({ k: "post", t: e.title, s: (m.name || "") + " · " + epCode(e.n), x: unHtml(m.content || "").replace(PGALL, " "), h: "/?t=" + e.t + "#entry" + m.id }))).catch(() => [])).then(r => [].concat(...r))));
  const run = () => {
    const raw = inp.value.trim(), q = fold(raw), out = $("#sr", head);
    history.replaceState(null, "", "/?act=Search&alfq=" + encodeURIComponent(raw));
    if (q.length < 2) { out.innerHTML = `<div class="sr-hint">${["Il Lago", "Rhea", "Barriera", "Orologio", "Bruciati", "Fonte Rossa"].map(x => `<button data-try="${x}">${x}</button>`).join("")}</div>`; return; }
    out.innerHTML = '<div class="dr-empty">Cerco…</div>';
    const want = kind === "post" ? loadPosts() : searchIndex();
    want.then(docs => {
      if (inp.value.trim() !== raw) return;
      const hits = docs.filter(x => (!kind || x.k === kind) && fold(x.t + " " + x.x).indexOf(q) > -1).sort((a, b) => (fold(b.t).indexOf(q) > -1) - (fold(a.t).indexOf(q) > -1));
      const groups = {}; hits.forEach(h => (groups[h.k] = groups[h.k] || []).push(h));
      const name = { ep: "Episodi", pg: "Personaggi", luogo: "Luoghi", lib: "Biblioteca e regole", post: "Nei messaggi" };
      out.innerHTML = hits.length ? Object.keys(groups).map(k => `<section class="sr-g"><h3>${name[k]} <small>${groups[k].length}</small></h3>${groups[k].slice(0, 24).map(h => `<a class="sr-i" href="${esc(h.h)}">${h.img ? `<span class="sr-im"><img loading="lazy" src="${esc(h.img)}" alt="" referrerpolicy="no-referrer"></span>` : `<span class="sr-im ic">${ico(k === "lib" ? "book" : "chat", 20)}</span>`}<span><b>${esc(h.t)}</b><em>${esc(h.s)}</em><span class="sr-x">${snippet(h.x || "", q)}</span></span></a>`).join("")}</section>`).join("")
        : `<div class="dr-empty">Nessun risultato per «${esc(raw)}».${kind !== "post" ? ' <button class="linkb" data-k2="post">Cerca anche nei messaggi</button>' : ""}</div>`;
    });
  };
  inp.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(run, 180); });
  head.addEventListener("click", e => {
    const b = e.target.closest("#sk button"), t = e.target.closest("[data-try]"), k2 = e.target.closest("[data-k2]");
    if (b) { kind = b.dataset.k; $$("#sk button").forEach(x => x.setAttribute("aria-pressed", x === b)); run(); }
    if (t) { inp.value = t.dataset.try; run(); }
    if (k2) { kind = "post"; $$("#sk button").forEach(x => x.setAttribute("aria-pressed", x.dataset.k === "post")); run(); }
  });
  run(); setTimeout(() => inp.focus({ preventScroll: true }), 60);
  return true;
}

/* ---------- la pagina di errore (quando la skin c'è) ---------- */
function errorPage() {
  if (!d.body.classList.contains("error") && !$(".msg .alert, .container > .msg")) return false;
  const msgBox = $(".container .msg") || $(".container .skin_tbl"); if (!msgBox) return false;
  const t = txt($(".alert", msgBox) || $(".list .Item", msgBox) || msgBox).slice(0, 400);
  mountHead(`<section class="err"><div class="err-bg"><img src="${U(SIMG.barriera, 2000)}" alt=""></div><div class="shade"></div><div class="wrap"><span class="zt">La Barriera dice di no</span><h1>Qui non si passa</h1><p class="lede">${esc(t || "Questa pagina non esiste, o non è per te.")}</p><div class="bact"><a class="pbtn play" href="/">${PLAYI}Torna ad Alfea</a><a class="pbtn inf" href="javascript:history.back()">Indietro</a></div></div></section>`, "alf-err");
  msgBox.classList.add("alf-orig"); H.classList.add("alf-is-err");
  return true;
}

/* ---------- la pagina per scrivere ---------- */
function postHead() {
  if (ACT() !== "post" || !$("textarea[name=Post]")) return false;
  const f = fid() || (($("input[name=f]") || {}).value || ""), p = placeOf(f), code = String(param("CODE") || ""), reply = code === "02" || code === "03", edit = code === "08" || code === "09";
  const tt = txt($(".container h2, .container .mback h1, .container .sunbar h2")).replace(/^.*?:\s*/, "");
  const off = OFF[OFFK[f]];
  const img = p ? U(SIMG[p.id], 2000) : off ? U(off[1], 2000) : U(SIMG.castello, 2000);
  const what = edit ? "Modifica" : reply ? "Rispondi" : p ? "Nuovo episodio" : f === SEC.revisione || f === SEC.schede ? "Nuova scheda" : "Nuova discussione";
  mountHead(miniHead(img, crumbs([[p ? p.n : SECNAME(f), "/?f=" + f]].concat(reply && param("t") ? [["Episodio", "/?t=" + param("t")]] : [])), `${what}${p ? ` <em>${esc(p.n)}</em>` : ""}`, reply && tt ? esc(tt) : p ? esc(p.s) : ""), "alf-ph alf-postx");
  return true;
}

/* ---------- la prima pagina: statistiche e chi c'è ---------- */
function homeStats() {
  const st = $("ul.stats"); if (!st || $("#alf-night")) return;
  const users = $$("ol.users li a", st).map(a => [txt(a), a.getAttribute("href")]);
  const s = txt($$("li", st).pop() || st), num = re => ((s.match(re) || [])[1] || "0").replace(/\./g, "");
  const rec = s.match(/massimo[^\d]*(\d+)[^\d]+il\s*([\d/]+)/i), last = (s.match(/registrato:\s*([^\s.]+(?:\s[^\s.]+)?)/i) || [])[1] || "";
  const w = el("section", "alf alf-night"); w.id = "alf-night";
  w.innerHTML = `<div class="wrap"><div class="kick">Stanotte ad Alfea</div><h2 class="h2">Chi è <em>sveglio</em></h2>
   <div class="nt-g"><div class="nt-on"><div class="nt-av">${users.length ? users.map(([n, h]) => `<a href="${esc(h)}" title="${esc(n)}"><span>${esc(n.replace(/\s*\*$/, "").slice(0, 2))}</span><b>${esc(n.replace(/\s*\*$/, ""))}</b></a>`).join("") : '<span class="muted">Nessuno, per ora. Il castello dorme.</span>'}</div><a class="more" href="/?act=Online">Chi c'è e dove ${ico("arrow", 14)}</a></div>
   <div class="nt-n"><div><b data-cnt="${num(/([\d.]+)\s*messaggi/i)}">0</b><span>Messaggi</span></div><div><b data-cnt="${num(/([\d.]+)\s*discussioni/i)}">0</b><span>Discussioni</span></div><div><b data-cnt="${num(/([\d.]+)\s*utenti/i)}">0</b><span>Iscritti</span></div><div><b data-cnt="${rec ? rec[1] : 0}">0</b><span>Record${rec ? " · " + esc(rec[2]) : ""}</span></div></div></div>
   ${last ? `<p class="nt-last">Ultimo arrivo: <a href="/?act=Members">${esc(last)}</a>. Benvenuto oltre la Barriera.</p>` : ""}</div>`;
  const home = $("#alf-home"); (home || $(".container")).appendChild(w); st.classList.add("alf-orig");
  const io = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; io.disconnect(); $$("[data-cnt]", w).forEach(b => { const n = +b.dataset.cnt, t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString("it-IT"); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }));
  io.observe(w);
}

/* ---------- il piede del sito ---------- */
function footer() {
  if ($("#alf-foot") || isGuest()) return;
  const cols = [["Il gioco", [["Episodi", "/?pag=episodi"], ["Il cast", "/?pag=cast"], ["La mappa", "/?pag=mappa"], ["Legami", "/?pag=legami"], ["Cronologia", "/?pag=cronologia"]]],
    ["Per giocare", [["Primi passi", "/?pag=guida"], ["Crea il personaggio", "/?pag=crea"], ["Biblioteca", "/?pag=biblioteca"], ["Grimorio", "/?pag=grimorio"], ["Regolamento", "/?f=" + SEC.regolamento]]],
    ["La scuola", [["Il Sussurro", "/?pag=sussurri"], ["La Presidenza", "/?pag=staff"], ["Il registro", "/?act=Members"], ["Al castello adesso", "/?act=Online"], ["Cerca", "/?act=Search"]]]];
  const f = el("footer", "alf alf-foot"); f.id = "alf-foot";
  f.innerHTML = `<div class="wrap"><div class="ft-top"><div class="ft-brand"><a class="ft-logo" href="/">ALFEA</a><p>Un gioco di ruolo su Fate: The Winx Saga. Stagione III · La Notte più Lunga.</p><div class="ft-els">${["fuoco", "acqua", "terra", "aria", "mente", "luce"].map(k => `<button data-setel="${k}" title="${EL[k].n}" style="--c:${EL[k].c}">${sig(k)}</button>`).join("")}</div></div>${cols.map(([h, ls]) => `<div class="ft-col"><h4>${h}</h4>${ls.map(([n, u]) => `<a href="${u}">${n}</a>`).join("")}</div>`).join("")}</div>
   <div class="ft-bot"><span>Fate: The Winx Saga appartiene a Netflix e Rainbow. Questo è un gioco amatoriale, senza scopo di lucro: personaggi e trama sono originali.</span><button class="ft-up" data-top>${ico("arrow", 16)}Torna su</button></div></div>`;
  const cont = $(".container"); cont.parentNode.insertBefore(f, cont.nextSibling);
}

/* ---------- entrare e iscriversi ---------- */
function authPage() {
  const a = ACT(); if (!/^(login|reg|lostpass)/.test(a)) return false;
  const reg = /^reg/.test(a);
  mountHead(miniHead(U(SIMG.barriera, 2000), crumbs([[reg ? "Iscriviti" : "Entra"]]), reg ? "Varca la <em>Barriera</em>" : "Bentornata ad <em>Alfea</em>", reg ? "Un account, poi una scheda: il primo passo per entrare al castello." : "Il castello ti aspetta. Le suite, il lago, la Notte più Lunga."), "alf-auth");
  return true;
}
