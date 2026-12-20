/* ================= NUCLEO ================= */
const d = document, H = d.documentElement;
const VERSION = (window.ALF && window.ALF.v) || "dev";
const CFGW = window.ALF || {};
const $ = (s, r) => (r || d).querySelector(s), $$ = (s, r) => Array.from((r || d).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const txt = e => e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "";
const MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
const fold = s => String(s || "").toLowerCase().normalize("NFD").replace(MARKS, "").trim();
const el = (tag, cls, html) => { const e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem("alf:" + k) || "null"); if (v === null) localStorage.removeItem("alf:" + k); else localStorage.setItem("alf:" + k, JSON.stringify(v)); } catch (e) { return null; } };
const ss = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem("alf:" + k) || "null"); if (v === null) sessionStorage.removeItem("alf:" + k); else sessionStorage.setItem("alf:" + k, JSON.stringify(v)); } catch (e) { return null; } };
const sget = k => { const v = ls(k); return v == null ? null : String(v); };
const sset = (k, v) => ls(k, v);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const safe = (fn, name) => { try { return fn(); } catch (e) { if (window.console) console.warn("[Alfea] " + (name || ""), e); } };
const param = (k, url) => { const m = String(url || location.search).match(new RegExp("[?&]" + k + "=([^&#]*)", "i")); return m ? m[1] : ""; };
const nInt = s => parseInt(String(s || "0").replace(/\D/g, ""), 10) || 0;
const pad = n => String(n).padStart(2, "0");

/* le sezioni del forum */
const SEC = { regolamento: "65124130", schede: "65124131", approvate: "65124132", revisione: "65124133", richieste: "65124134", prestavolti: "65124135", legami: "65124136", sala: "65124137", archivio: "65124138",
  castello: "65124139", dormitori: "65124140", biblioteca: "65124141", serre: "65124142", lago: "65124143", barriera: "65124144", bosco: "65124145", aster: "65124146",
  magix: "65124147", fonterossa: "65124148", torrenuvola: "65124149", solaria: "65124150", domino: "65124151", linphea: "65124152", eraklyon: "65124153", portale: "65124154" };
const KEY_BY_F = {}; Object.keys(SEC).forEach(k => KEY_BY_F[SEC[k]] = k);
const GAME = SEZ.map(s => s.id).filter(k => SEC[k]);
const isGame = f => GAME.indexOf(KEY_BY_F[f]) > -1;
const placeOf = f => SEZ.find(s => s.id === KEY_BY_F[f]) || null;
const SHEETS = [SEC.approvate, SEC.revisione];

/* fotografie: Unsplash (id) oppure indirizzi completi (prestavolti) */
const U = (id, w = 1200, h = 0) => /^https?:/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}&crop=faces` : ""}&q=70`;
Object.assign(PIMG, {
  rhea: "https://64.media.tumblr.com/4d76e9a55ed4b415d1fcc5f1d35423b1/fab6a9241d69927b-16/s500x750/b5a8c6894c5ddc69bc82bf6e52f976496be9b085.pnj",
  noor: "https://64.media.tumblr.com/a2c04964e154a15e61dbf411655a7c1c/116b51c797958fec-89/s500x750/ca1611d3adef2ee4314b1977f8843f3a6a764fa8.pnj",
  seren: "https://64.media.tumblr.com/bc298b14aa3469e31a57e13f06fdf596/ef134f0fe983607b-47/s1280x1920/0ccc70160cf6df19cda41d8cab98f4e340b3bec6.png",
  ilya: "https://64.media.tumblr.com/9b2a20a39f4c26b0c20c909a945c5ced/06cd985e75ac5adc-e4/s1280x1920/1bdbdaefc0e1f89417cd99476facf9e244a0624d.gif",
  caspian: "https://64.media.tumblr.com/711d7b8e0fe782ba48e74b0387e4d02b/e52a42579a0e7a42-9d/s1280x1920/06676516be9943bd8290cb308fedfc2228b7d489.png"
});
const IMGP = (src, w, h) => /^https?:/.test(src || "") ? src : U(src, w, h);

/* ---------- ForumFree ---------- */
const api = u => fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(r => { if (!r.ok) throw new Error("api " + r.status); return r.json(); });
const getDoc = u => fetch(u, { credentials: "same-origin" }).then(r => r.arrayBuffer()).then(b => new DOMParser().parseFromString(new TextDecoder("windows-1252").decode(b), "text/html"));
function unHtml(h) {
  const s = String(h || "").replace(/<br\s*\/?>/gi, "\n").replace(/<img [^>]*src="([^"]+)"[^>]*>/gi, " $1 ").replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (m, u, t) => /^https?:/.test(t.trim()) ? u.replace(/&amp;/g, "&") : t).replace(/<\/(p|div|li)>/gi, "\n").replace(/<[^>]+>/g, "");
  const t = d.createElement("textarea"); t.innerHTML = s; return t.value;
}
function ago(ms) {
  const s = Math.max(0, (Date.now() - ms) / 1000);
  if (!ms) return "";
  if (s < 60) return "adesso"; if (s < 3600) return Math.floor(s / 60) + " min fa"; if (s < 86400) return Math.floor(s / 3600) + " ore fa";
  const g = Math.floor(s / 86400); return g === 1 ? "ieri" : g + " giorni fa";
}
function parseWhen(str) {
  const low = String(str || "").toLowerCase(), now = new Date(); let day = null;
  const tm = low.match(/(\d{1,2}):(\d{2})/), dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
  if (!day) return 0; if (tm) day.setHours(+tm[1], +tm[2]); return day.getTime();
}
const apiDate = s => { const t = Date.parse(String(s || "").replace(" ", "T")); return isNaN(t) ? parseWhen(s) : t; };
const bodyId = () => d.body.id || "";
const fid = () => { const m = d.body.className.match(/(?:^|\s)f(\d{6,})/); return m ? m[1] : param("f"); };
const tid = () => { const m = d.body.className.match(/(?:^|\s)t(\d{6,})/); return m ? m[1] : param("t"); };
const isGuest = () => /(^|\s)guest(\s|$)/.test(d.body.className);
const isStaff = () => /(^|\s)(admin|mod|g1)(\s|$)/.test(d.body.className);
function myId() { const a = $(".menuwrap a[class^=user]") || $(".menuwrap a[class*=' user']"); const m = a ? a.className.match(/user(\d+)/) : null; return m ? m[1] : ""; }
function myNick() { return txt($(".menuwrap a[class^=user] .nick")); }
function pool(list, n, fn) {
  let i = 0; const out = new Array(list.length);
  const next = () => { if (i >= list.length) return Promise.resolve(); const k = i++; return Promise.resolve().then(() => fn(list[k], k)).then(r => { out[k] = r; }, () => {}).then(next); };
  const ps = []; for (let j = 0; j < Math.min(n, list.length); j++) ps.push(next());
  return Promise.all(ps).then(() => out);
}

/* ---------- le discussioni di una sezione: API di ForumFree, oppure la pagina stessa ---------- */
let noApi = ss("noapi") === 1;
function apiTry(u) { if (noApi) return Promise.reject(new Error("noapi")); return api(u).catch(e => { noApi = true; ss("noapi", 1); throw e; }); }
function threadsApi(f) {
  return apiTry("/api.php?f=" + f).then(j => {
    let list = (j.threads || []).slice(); const pages = (j.info && j.info.pages) || 1, more = [];
    for (let p = 2; p <= Math.min(pages, 6); p++) more.push(api("/api.php?f=" + f + "&st=" + (p - 1) * 30).then(k => k.threads || []).catch(() => []));
    return Promise.all(more).then(r => { r.forEach(x => list = list.concat(x)); return list.map(t => { const i = t.info || {}; return {
      t: String(t.id), title: unHtml(t.title || ""), desc: unHtml(t.desc || ""), f: String(f),
      replies: nInt(i.stats && i.stats.replies != null ? i.stats.replies : i.replies), views: nInt(i.stats && i.stats.views != null ? i.stats.views : i.views),
      start: apiDate(i.start && i.start.date), startBy: (i.start && i.start.name) || "", mid: String((i.start && i.start.id) || ""),
      last: apiDate(i.last && i.last.date), lastBy: (i.last && i.last.name) || "", status: String(i.status || ""), pinned: +i.pinned || 0 }; }); });
  });
}
function rowInfo(li, f) {
  const a = $("h3 a", li) || $(".bb a", li), w = $(".zz .when", li);
  return { t: (li.className.match(/(?:^|\s)t(\d+)/) || [])[1] || ((a && a.getAttribute("href") || "").match(/[?&]t=(\d+)/) || [])[1] || "",
    title: txt(a), desc: txt($(".desc", li)), f: String(f), replies: nInt(txt($(".yy .replies em", li))), views: nInt(txt($(".yy .views em", li))),
    start: 0, startBy: txt($(".xx a", li)), mid: (li.className.match(/(?:^|\s)m(\d+)/) || [])[1] || "",
    last: parseWhen(txt(w)), lastBy: txt($(".zz .who a", li)), status: /closed|chius/i.test(li.className) ? "closed" : "", pinned: /importante|pinned|announce/i.test(li.className) ? 1 : 0 };
}
function threadsHTML(f) { return getDoc("/?f=" + f).then(doc => $$("ol.big_list > li", doc).filter(li => $("h3 a", li)).map(li => rowInfo(li, f)).filter(x => x.t)); }
function threads(f) { return threadsApi(f).catch(() => threadsHTML(f)).catch(() => []); }
function msgsHTML(t) { return getDoc("/?t=" + t).then(doc => $$(".topic li.post, li.post", doc).map(p => { const c = bodyCell(p); return { id: nInt(p.id), content: c ? c.innerHTML : "", name: txt($(".nick a", p)) }; })); }
function msgs(t) { return apiTry("/api.php?t=" + t).then(j => j.messages || []).catch(() => msgsHTML(t)).catch(() => []); }
const MEMO = {};
function cached(key, ttl, make) {
  const hit = ls(key);
  if (hit && hit.v === VERSION && Date.now() - hit.at < ttl && hit.data) return Promise.resolve(hit.data);
  if (MEMO[key]) return MEMO[key];
  MEMO[key] = make().then(data => { ls(key, { v: VERSION, at: Date.now(), data }); MEMO[key] = null; return data; }, e => { MEMO[key] = null; return hit ? hit.data : Promise.reject(e); });
  return MEMO[key];
}
/* tutte le giocate: numerate in ordine di apertura, come episodi della Stagione III */
function episodes(force) {
  if (force) ls("eps", null);
  const known = $("ul.board") ? GAME.filter(k => { const li = $("li#f" + SEC[k]); return !li || nInt(txt($(".topics em", li))) > 0; }) : GAME;
  return cached("eps", 6 * 60e3, () => pool(known.map(k => SEC[k]), 6, threads).then(r => {
    let all = []; r.forEach(x => { if (x) all = all.concat(x); });
    all = all.filter(t => t.t);
    all.sort((a, b) => +a.t - +b.t);
    all.forEach((t, i) => { t.n = i + 1; t.place = KEY_BY_F[t.f]; });
    return all;
  }));
}
const epCode = n => "3×" + pad(n || 0);

/* ---------- i personaggi: le schede approvate ---------- */
const PGRE = /\[pg[:=](\d{5,12})\]/i, PGALL = /\s*\[pg[:=]\d{5,12}\]\s*/gi;
const FIELDS = { nome: /^nome$/, el: /^(elemento|magia)$/, via: /^via$/, anno: /^anno$/, origine: /^(origine|provenienza)$/, emozione: /^(emozione|emozione[- ]ancora)$/, suite: /^suite$/,
  tr: /^(trasformazione|stadio)$/, img: /^(prestavolto|ritratto|immagine|avatar)$/, pv: /^(prestavolto nome|volto)$/, pensiero: /^(pensiero|pensa)$/, voce: /^(voce|voci|voce di corridoio)$/,
  intuito: /^intuito$/, prodezza: /^prodezza$/, animo: /^animo$/, stress: /^stress$/, fiamma: /^fiamma$/, abilita: /^(abilita|abilita della via)$/, legami: /^legami$/, rifugio: /^rifugio$/,
  storia: /^(storia|biografia)$/, stato: /^(stato|png)$/, carattere: /^(carattere|personalita)$/, aspetto: /^aspetto$/, eta: /^eta$/, poster: /^poster$/ };
function parseSheet(raw) {
  const c = {}; let cur = null;
  String(raw || "").replace(PGALL, " ").split(/\n/).forEach(line => {
    const l = line.replace(/\u00a0/g, " ").trim();
    const m = l.match(/^([A-Za-zÀ-ÿ' \-]{2,32}):\s*(.*)$/);
    if (m) { const k = fold(m[1]).replace(/[^a-z ]/g, "").trim(); const key = Object.keys(FIELDS).find(x => FIELDS[x].test(k)); if (key) { cur = key; c[key] = m[2].trim(); return; } }
    if (cur && /^(storia|carattere|aspetto|rifugio|legami|abilita)$/.test(cur) && l) c[cur] += (c[cur] ? "\n" : "") + l;
    else if (!l) { if (cur && c[cur] && /^(storia|carattere|aspetto)$/.test(cur)) c[cur] += "\n"; }
  });
  const az = {};
  ["intuito", "prodezza", "animo"].forEach(g => String(c[g] || "").split(/[,;]/).forEach(p => { const m = p.match(/([A-Za-zÀ-ÿ]+)\s*(\d)/); if (m) az[m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase()] = +m[2]; }));
  c.az = az;
  const e = fold(c.el || ""); c.el = Object.keys(EL).find(k => e.indexOf(fold(EL[k].n)) > -1 || e.indexOf(k) > -1) || (/special/.test(e) ? "spec" : "");
  const t = fold(c.tr || ""); c.tr = c.el === "spec" ? -1 : /incanto/.test(t) ? 2 : /ali/.test(t) ? 1 : 0;
  if (c.stato) c.npc = c.stato;
  c.stress = nInt(c.stress); c.fiamma = nInt(c.fiamma);
  c.abilita = String(c.abilita || "").split(/[,;\n]/).map(s => s.trim()).filter(Boolean);
  c.legami = String(c.legami || "").split(/\n|\|/).map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^([+\-−])\s*([^:]+):\s*(.*)$/); return m ? [m[2].trim(), m[1] === "+" ? "+" : "-", m[3]] : [s, "+", ""]; });
  const im = String(c.img || "").match(/https?:\/\/\S+/); c.img = im ? im[0].replace(/["'<>].*$/, "") : "";
  return c;
}
function firstPost(t) { return msgs(t).then(m => m[0] || null); }
function chars(force) {
  if (force) ls("chars", null);
  return cached("chars", 15 * 60e3, () => Promise.all(SHEETS.map(threads)).then(lists => {
    const all = [].concat(lists[0].map(x => Object.assign(x, { st: "ok" })), (lists[1] || []).map(x => Object.assign(x, { st: "rev" })));
    return pool(all, 5, x => firstPost(x.t).then(m => {
      if (!m) return null;
      const c = parseSheet(unHtml(m.content || ""));
      c.nome = c.nome || x.title; c.t = x.t; c.mid = x.mid; c.player = x.startBy; c.st = x.st;
      c.k = fold(c.nome).split(" ")[0];
      return c.el || c.img ? c : null;
    })).then(r => r.filter(Boolean).sort((a, b) => +a.t - +b.t));
  }));
}
/* i personaggi del prototipo, se il forum non ne ha ancora */
function protoChars() {
  return Object.keys(PG).map(k => { const p = PG[k]; return { k, nome: p.n, el: p.el, via: VIA(p.el).n, anno: p.a, origine: p.o, emozione: p.e, suite: (SUITES.find(s => s.id === p.suite) || {}).n || "", tr: p.tr, img: PIMG[k], pensiero: p.th, voce: RUM[k] || "", az: p.az, stress: p.st, fiamma: p.fi, legami: p.lg, rifugio: p.rif, storia: p.bio, npc: p.npc, proto: 1 }; });
}
function castList() { return chars().then(l => l.filter(c => c.st === "ok")).catch(() => []).then(l => l.length ? l : protoChars()); }
const byTMemo = {};
function charByT(t) { return chars().then(l => l.find(c => c.t === String(t)) || null).catch(() => null); }
const elOfC = c => EL[c && c.el] || { n: "", c: "#c8d2ff", rgb: "200,210,255" };
const imgOf = (c, w, h) => c && c.img ? IMGP(c.img, w, h) : (c && PIMG[c.k] ? IMGP(PIMG[c.k], w, h) : "");
const firstName = n => String(n || "").split(" ")[0];

/* ---------- configurazione della prima pagina (riquadro "homepage") ---------- */
function homeCfg() {
  const box = $("#alf-cfg");
  const C = { poster: [], prev: [], soon: null, clocks: [], eps: {} };
  if (!box) return C;
  const p = $("[data-poster]", box); if (p) C.poster = p.getAttribute("data-poster").split(",").map(s => s.trim()).filter(Boolean);
  $$("[data-prev]", box).forEach(x => C.prev.push({ id: x.getAttribute("data-place") || "", img: x.getAttribute("data-img") || "", when: x.getAttribute("data-prev"), t: x.getAttribute("data-title") || "", p: txt(x) }));
  const s = $("[data-soon]", box); if (s) C.soon = { date: s.getAttribute("data-soon"), t: s.getAttribute("data-title") || "", img: s.getAttribute("data-img") || "", p: txt(s), href: s.getAttribute("data-href") || "" };
  $$("[data-clock]", box).forEach((x, i) => C.clocks.push({ i, f: nInt(x.getAttribute("data-clock").split("/")[0]), seg: nInt(x.getAttribute("data-clock").split("/")[1]) || 8, n: x.getAttribute("data-title") || "", l: x.getAttribute("data-who") || "", c: txt(x), h: x.hasAttribute("data-hidden") }));
  return C;
}
