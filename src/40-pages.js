/* ================= LE PAGINE DEL FORUM ================= */
const OFFK = { [SEC.regolamento]: 0, [SEC.schede]: 1, [SEC.approvate]: 1, [SEC.revisione]: 1, [SEC.richieste]: 4, [SEC.prestavolti]: 4, [SEC.legami]: 4, [SEC.sala]: 5, [SEC.archivio]: 6 };
const PARENT = { [SEC.approvate]: SEC.schede, [SEC.revisione]: SEC.schede, [SEC.prestavolti]: SEC.richieste, [SEC.legami]: SEC.richieste };
const SECNAME = f => { const p = placeOf(f); if (p) return p.n; const li = $("li#f" + f); if (li) return txt($("h3 a", li)); return { [SEC.regolamento]: "Regolamento e annunci", [SEC.schede]: "Le schede", [SEC.approvate]: "Schede approvate", [SEC.revisione]: "Schede in revisione", [SEC.richieste]: "Richieste", [SEC.prestavolti]: "Prestavolti", [SEC.legami]: "Legami e suite", [SEC.sala]: "Sala comune", [SEC.archivio]: "Archivio" }[f] || "Sezione"; };
const phead = (img, crumb, title, lede, ep, extra) => `<div class="phead"><div class="ph"><img src="${esc(img)}" alt="" referrerpolicy="no-referrer"></div><div class="shade"></div><div class="wrap"><div class="crumb">${crumb}</div>${ep ? `<div class="ep" style="margin-bottom:14px">${ep}</div>` : ""}<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}${extra || ""}</div></div>`;
function newTopicHref() { const a = $(".navsub .buttons a[href*='CODE=00']") || $(".navsub .buttons a"); return a ? a.getAttribute("href") : ""; }
function crumbFor(f) { const p = placeOf(f), par = PARENT[f]; return `<a href="/">Home</a><span>/</span>${p ? `<a href="/#luoghi">${esc(p.g)}</a><span>/</span>` : par ? `<a href="/?f=${par}">${esc(SECNAME(par))}</a><span>/</span>` : `<a href="/#fuori">Dietro le quinte</a><span>/</span>`}<a href="/?f=${f}">${esc(SECNAME(f))}</a>`; }

/* ---------- la sezione: come la scheda di una serie ---------- */
function section() {
  const f = fid(); if (!f) return;
  const main = $(".forum") || $(".container .skin_tbl");
  const p = placeOf(f), off = OFF[OFFK[f]];
  const rows = $$(".forum ol.big_list > li").filter(li => $("h3 a", li));
  const nt = newTopicHref();
  const top = el("div", "alf alf-sec"); top.id = "alf-sec";
  if (p) {
    const rgb = prgb(p.id);
    top.innerHTML = `<div class="sov" style="--rgb:${rgb}"><div class="sov-ph"><img src="${U(SIMG[p.id], 2000)}" alt=""></div><div class="sov-in"><div class="crumb">${crumbFor(f)}</div><span class="zt">${esc(p.g)}</span><h1>${esc(p.n)}</h1>
      <div class="meta2"><span class="hot">${rows.length === 1 ? "1 episodio" : rows.length + " episodi"}</span><span>${esc(p.s)}</span><span class="box">${p.sub.length} sottosezioni</span></div>
      <div class="bact">${rows[0] ? `<a class="pbtn play" href="${esc($("h3 a", rows[0]).getAttribute("href"))}">${PLAYI}Ultimo episodio</a>` : ""}${nt ? `<a class="pbtn inf" href="${esc(nt)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Apri una giocata</a>` : ""}</div>
      <p class="sov-d">${esc(p.d)}</p><div class="sov-g"><div>${seenHTML(p.id)}</div><aside><div><b>Dove:</b> ${p.sub.map(esc).join(", ")}</div><div class="mbv" style="display:flex;gap:6px">${PICON[p.id].map(x => `<span class="mb1"><img src="${T(x)}" alt=""></span>`).join("")}</div></aside></div></div></div>
      <div class="dl" style="--rgb:${rgb}"><h3>Episodi <small>girati a ${esc(p.n)}</small></h3><div id="alf-rows"></div></div>`;
  } else {
    const img = off ? U(off[1], 2000) : U("1476362555312-ab9e108a0b7e", 2000), desc = txt($(".forum .mback .mdesc")) || (off ? off[4] : "");
    top.innerHTML = phead(img, crumbFor(f), esc(SECNAME(f)), esc(desc), "Dietro le quinte", nt ? `<div class="bact" style="margin-top:22px"><a class="pbtn inf" href="${esc(nt)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>${f === SEC.revisione || f === SEC.schede ? "Nuova scheda" : "Nuova discussione"}</a></div>` : "")
      + `<div class="wrap alf-offlist"><div id="alf-rows"></div></div>`;
  }
  const cont = $(".container"); cont.parentNode.insertBefore(top, cont);
  H.classList.add("alf-is-sec");
  const box = $("#alf-rows");
  const subs = $$(".container > ul.board li[id^='f']").filter(li => $("h3 a", li));
  if (subs.length) {
    const sb = el("div", "alf-subs");
    sb.innerHTML = subs.map(li => { const a = $("h3 a", li), id = li.id.slice(1), o = OFF[OFFK[id]], n = nInt(txt($(".topics em", li))), ds = txt($(".desc", li));
      return `<a class="asub" href="${esc(a.getAttribute("href"))}"><span class="asub-ph"><img loading="lazy" src="${U(o ? o[1] : "1476362555312-ab9e108a0b7e", 600)}" alt=""></span><span class="asub-in"><b>${esc(txt(a))}</b>${ds ? `<span>${esc(ds)}</span>` : ""}<i>${n === 1 ? "1 discussione" : n + " discussioni"}</i></span></a>`; }).join("");
    box.before(sb);
  }
  if (f === SEC.approvate || f === SEC.revisione) { sheetGrid(rows, box); return; }
  if (!rows.length) { box.innerHTML = `<div class="dr-empty">${p ? "Nessun episodio, per ora. Il primo lo apri tu." : "Qui non ha ancora scritto nessuno."}</div>`; main && main.classList.add("alf-folded"); return; }
  const mk = (li, i, n) => {
    const a = $("h3 a", li), ds = $(".desc", li), au = $(".xx a", li), w = $(".zz .when", li), rp = nInt(txt($(".yy .replies em", li)) || txt($(".yy em", li)));
    const t = (li.className.match(/(?:^|\s)t(\d+)/) || [])[1] || "", pin = /importante|pinned/.test(li.className), isNew = /(^|\s)on(\s|$)/.test(li.className);
    return `<a class="dr${isNew ? " is-new" : ""}" href="${esc(a.getAttribute("href"))}" data-t="${t}"><span class="k">${pin ? ico("star", 16) : i + 1}</span>${p ? `<span class="tn"><img loading="lazy" src="${U(SIMG[p.id], 320)}" alt=""><span class="pr"><i style="width:${Math.min(100, 8 + rp * 6)}%"></i></span></span>` : ""}<span><b>${n ? `<em class="epn">${epCode(n)}</em> ` : ""}${esc(txt(a))}</b><span>${ds && txt(ds) ? esc(txt(ds)) + " · " : ""}${rp === 1 ? "1 risposta" : rp + " risposte"}${au ? " · aperta da " + esc(txt(au)) : ""}${isNew ? " · <i>nuovi messaggi</i>" : ""}</span></span><span class="w">${esc(ago(parseWhen(txt(w))) || txt(w))}</span></a>`;
  };
  box.innerHTML = rows.map((li, i) => mk(li, i, 0)).join("");
  main && main.classList.add("alf-folded");
  if (p) episodes().then(eps => { const by = {}; eps.forEach(e => by[e.t] = e.n); box.innerHTML = rows.map((li, i) => mk(li, i, by[(li.className.match(/(?:^|\s)t(\d+)/) || [])[1]])).join(""); });
  if (isStaff()) { const b = el("button", "alf-classic", "Elenco classico (moderazione)"); b.onclick = () => { main.classList.toggle("alf-folded"); H.classList.toggle("alf-classic-on"); }; box.after(b); }
}
function sheetGrid(rows, box) {
  const main = $(".forum");
  if (!rows.length) { box.innerHTML = `<div class="dr-empty">Ancora nessuna scheda qui.</div>`; main && main.classList.add("alf-folded"); return; }
  box.innerHTML = '<div class="cgrid"></div>'; main && main.classList.add("alf-folded");
  chars().then(list => {
    $(".cgrid", box).innerHTML = rows.map(li => { const a = $("h3 a", li), t = (li.className.match(/(?:^|\s)t(\d+)/) || [])[1] || ""; const c = list.find(x => x.t === t) || { nome: txt(a), el: "", tr: 0 };
      const e = elOfC(c); const lost = /scompars/i.test(c.npc || ""); return `<a class="cc${c.tr >= 1 && !lost ? " hw" : ""}${lost ? " lostc" : ""}" href="${esc(a.getAttribute("href"))}" style="--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"})"><span class="wt">${c.tr >= 1 ? wing(c.tr >= 2 ? "incanto" : "ali") : ""}</span><span class="ph">${imgOf(c, 460, 660) ? `<img loading="lazy" src="${esc(imgOf(c, 460, 660))}" alt="" referrerpolicy="no-referrer">` : ""}</span><span class="el">${sig(c.el || "barriera")}${esc(e.n || "Scheda")}</span>${c.npc ? `<span class="lv npc">${esc(c.npc)}</span>` : c.tr >= 0 && c.el ? `<span class="lv s${c.tr}">${TRN[c.tr]}</span>` : ""}<span class="cap"><h3>${esc(c.nome)}</h3><span class="or">${esc(c.via || "")}${c.anno ? " · " + esc(c.anno) : ""}${c.player ? " · di " + esc(c.player) : ""}</span></span></a>`; }).join("");
  });
}

/* ---------- la discussione ---------- */
function bodyCell(post) {
  const tds = $$("table.color td", post); if (!tds.length) return $(".color", post);
  let best = tds[0]; tds.forEach(t => { if ((t.textContent || "").length > (best.textContent || "").length) best = t; }); return best;
}
function authorCell(post) { return $("tr.center td.left", post) || $("td.left .details", post) || $("td.left", post); }
function topicTitle() { const i = d.title.lastIndexOf(" - "); if (i > 0) return d.title.slice(0, i); const t = $(".topic .mback h1") || $(".topic .mback_center h1"); return t ? txt(t) : d.title; }
function topic() {
  const f = fid(), t = tid(), p = placeOf(f), off = OFF[OFFK[f]];
  const desc = txt($(".topic .mback .mdesc") || $(".topic .mback_center .desc"));
  const img = p ? U(SIMG[p.id], 2000) : off ? U(off[1], 2000) : U("1476362555312-ab9e108a0b7e", 2000);
  const top = el("div", "alf alf-top-t"); top.id = "alf-th";
  top.innerHTML = phead(img, crumbFor(f), esc(topicTitle()), esc(desc), p ? `<span id="alf-epcode">Episodio</span> · ${esc(p.n)}` : SHEETS.indexOf(f) > -1 ? "Scheda personaggio" : "Dietro le quinte");
  const cont = $(".container"); cont.parentNode.insertBefore(top, cont);
  H.classList.add("alf-is-topic"); if (p) H.classList.add("alf-is-game");
  if (p) episodes().then(eps => { const e = eps.find(x => x.t === t); const c = $("#alf-epcode"); if (c) c.textContent = e ? "Episodio " + epCode(e.n) : "Episodio"; });
  posts(f);
}
function posts(f) {
  const game = isGame(f), sheetSec = SHEETS.indexOf(f) > -1, first = /(^|\s)first(\s|$)/.test(d.body.className) || !param("st");
  $$(".topic li.post").forEach((post, i) => {
    if (post.dataset.alf) return; post.dataset.alf = "1";
    const cell = bodyCell(post); if (!cell) return;
    const raw = cell.textContent || "", m = raw.match(PGRE);
    if (m) {
      const w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (PGRE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(PGALL, " ");
      post.classList.add("alf-pg");
      charByT(m[1]).then(c => { const side = authorCell(post); if (!side || !c) return; side.insertAdjacentHTML("afterbegin", pgSide(c, post)); post.classList.add("alf-has-pc"); post.style.setProperty("--c", elOfC(c).c); post.style.setProperty("--crgb", elOfC(c).rgb); });
    }
    dice(cell, post);
    if (game) { cell.classList.add("alf-prose"); if (i === 0 && first) { post.classList.add("alf-first"); sceneBar(cell); } }
    if (sheetSec && i === 0 && first) sheet(post, cell);
  });
}
/* Momento e Orologio del primo post diventano la barra della scena */
function sceneBar(cell) {
  let mom = "", clk = null;
  const w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), kill = []; let n;
  while ((n = w.nextNode())) { const v = n.nodeValue.trim(); let m;
    if ((m = v.match(/^momento:\s*(.+)$/i))) { mom = m[1]; kill.push(n); }
    else if ((m = v.match(/^orologio:\s*(\d+)\s*\/\s*(\d+)\s*(.*)$/i))) { clk = [+m[1], +m[2], m[3]]; kill.push(n); } }
  if (!mom && !clk) return;
  kill.forEach(k => { let s = k.nextSibling; while (s && s.nodeType === 1 && s.tagName === "BR") { const nx = s.nextSibling; s.remove(); s = nx; if (s && s.nodeType === 1 && s.tagName === "BR") continue; break; } k.remove(); });
  const bar = el("div", "alf alf-scene", (mom ? `<span class="chip ${/coprif|notte/i.test(mom) ? "night" : "day"}">${esc(mom)}</span>` : "") + (clk ? `<span class="sc-clk">${clock(clk[1], clk[0], 34)}<span><small>Orologio della giocata</small><b>${esc(clk[2] || "")}</b> · ${clk[0]} su ${clk[1]}</span></span>` : ""));
  cell.insertBefore(bar, cell.firstChild);
}
function pgSide(c, post) {
  const e = elOfC(c), nick = txt($(".nick a", post) || $(".nick", post));
  return `<div class="alf alf-pc" style="--c:${e.c};--rgb:${e.rgb}"><a class="pc-ph" href="/?t=${c.t}"><img src="${esc(imgOf(c, 500, 640))}" alt="" referrerpolicy="no-referrer"><span class="pc-el">${sig(c.el || "barriera")}${esc(e.n)}</span></a><a class="pc-n" href="/?t=${c.t}">${esc(c.nome)}</a><small class="pc-d">${esc(c.via || "")}${c.anno ? " · " + esc(c.anno) : ""}</small><div class="pc-st"><div><b>${c.stress}</b><small>Stress</small>${track(c.stress, 9)}</div>${c.el !== "spec" ? `<div><b>${c.fiamma}</b><small>Fiamma</small>${track(c.fiamma, 4, "fi")}</div>` : ""}</div><span class="pc-tr">${c.tr < 0 ? "Fonte Rossa" : TRN[c.tr]}</span>${nick ? `<span class="pc-pl">Interpretata da <b>${esc(nick)}</b></span>` : ""}</div>`;
}
/* i tiri: [tira 3d Evocare rischiosa standard] - il risultato dipende dal messaggio, uguale per tutti */
function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function outcome(dd, zero) { const v = zero ? Math.min(...dd) : Math.max(...dd), crit = !zero && dd.filter(x => x === 6).length > 1; return { v, crit, k: crit ? "crit" : v === 6 ? "succ" : v >= 4 ? "part" : "fail", t: crit ? "Critico" : v === 6 ? "Successo" : v >= 4 ? "Successo parziale" : "Fallimento" }; }
function diceHTML(dd, zero) { const o = outcome(dd, zero); let mk = false; return dd.map(x => { const top = x === o.v && (o.crit || !mk); if (top) mk = true; return `<span class="die${top ? " top" : ""}">${x}</span>`; }).join(""); }
function dice(cell, post) {
  if (!/\[tira\s/i.test(cell.innerHTML)) return;
  const pid = nInt((post.id || "").replace(/\D/g, "")) || nInt(txt($(".mini_buttons a, .post_date", post))) || 7;
  let k = 0;
  cell.innerHTML = cell.innerHTML.replace(/\[tira\s+(\d)\s*d\s+([A-Za-zÀ-ÿ]+)?\s*(controllata|rischiosa|disperata)?\s*(limitato|standard|normale|grande)?\s*\]/gi, (m, n, az, pos, eff) => {
    const r = rng(pid * 31 + (++k) * 7919), zero = +n === 0, cnt = zero ? 2 : +n, dd = Array.from({ length: cnt }, () => 1 + Math.floor(r() * 6)), o = outcome(dd, zero);
    return `<span class="alf alf-roll"><span class="roll ${o.k}"><span><b>${esc(az || "Tiro")}</b> · ${n}d${zero ? " (il più basso)" : ""}</span><span class="dice">${diceHTML(dd, zero)}</span><span><b>${o.t}</b>${pos ? " · posizione " + esc(pos.toLowerCase()) : ""}${eff ? " · effetto " + esc(eff.toLowerCase()) : ""}</span></span></span>`;
  });
}
/* la scheda del personaggio */
const GROUPS = [["Intuito", ["Studiare", "Scrutare", "Rintracciare", "Distillare"]], ["Prodezza", ["Combattere", "Sgattaiolare", "Manovrare", "Spezzare"]], ["Animo", ["Evocare", "Persuadere", "Comandare", "Sintonizzare"]]];
function sheet(post, cell) {
  const raw = cell.innerHTML.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div)>/gi, "\n");
  const c = parseSheet(unHtml(raw)); if (!c.el && !c.img) return;
  c.nome = c.nome || topicTitle(); const e = elOfC(c), v = VIA(c.el);
  const hold = el("div", "alf-sheet-src"); while (cell.firstChild) hold.appendChild(cell.firstChild); hold.hidden = true;
  const abil = (v.a || []).map(([t, dsc]) => { const own = c.abilita.some(a => fold(t).indexOf(fold(a)) === 0 || fold(a).indexOf(fold(t)) === 0); return `<div class="${own ? "own" : ""}"><b>${esc(t)}${own ? "" : ' <span class="small muted" style="font-family:var(--sans)">da sbloccare</span>'}</b>${esc(dsc)}</div>`; }).join("");
  const box = el("div", "alf alf-sheet");
  box.innerHTML = `<div class="sheet" style="--c:${e.c}"><div class="left"><div class="pt">${c.img ? `<img src="${esc(c.img)}" alt="Prestavolto di ${esc(c.nome)}" referrerpolicy="no-referrer">` : ""}</div><div class="kv"><div><span>Via</span><b style="color:${e.c}">${esc(c.via || v.n)}</b></div><div><span>Anno</span><b>${esc(c.anno || "")}</b></div><div><span>Origine</span><b>${esc(c.origine || "")}</b></div><div><span>Emozione-àncora</span><b>${esc(c.emozione || "")}</b></div><div><span>Suite</span><b>${esc(c.suite || "")}</b></div>${c.pv ? `<div><span>Prestavolto</span><b>${esc(c.pv)}</b></div>` : ""}</div></div><div>
   <div class="sgrid">${GROUPS.map(([g, as]) => `<div><h3>${g}</h3>${as.map(a => `<div class="arow"><span>${a}</span>${dots(c.az[a] || 0)}</div>`).join("")}</div>`).join("")}</div>
   <div class="sgrid" style="margin-top:14px"><div><h3>Stress</h3>${track(c.stress, 9)}<p class="small muted" style="margin:10px 0 0">${c.stress} su 9</p></div><div><h3>Fiamma</h3>${c.el === "spec" ? '<p class="small muted" style="margin:0">Gli Specialisti non hanno Fiamma.</p>' : track(c.fiamma, 4, "fi") + `<p class="small muted" style="margin:10px 0 0">${c.fiamma} su 4 · ${esc(c.emozione || "")}</p>`}</div><div><h3>Traumi</h3><p class="small muted" style="margin:0">${esc(c.traumi || "Nessuno, per ora.")}</p></div></div>
   ${c.tr < 0 ? `<div class="blk"><h3>Trasformazione</h3><p class="small muted" style="margin:0">Gli Specialisti non si trasformano: al posto delle Ali hanno l'equipaggiamento di Fonte Rossa.</p></div>` : `<div class="blk"><h3>Trasformazione</h3><div class="trk" style="--c:${e.c};--c-rgb:${e.rgb}">${TRN.map((n, i) => `<div class="${i <= c.tr ? "done" : ""}${i === c.tr ? " cur" : ""}"><b>${n}</b>${TRD[i]}</div>`).join("")}</div></div>`}
   ${c.pensiero ? `<div class="blk"><h3>Cosa pensa</h3><p class="bio th-s">${esc(c.pensiero)}</p></div>` : ""}
   ${c.storia ? `<div class="blk"><h3>Storia</h3>${c.storia.split(/\n+/).map(x => `<p class="bio">${esc(x)}</p>`).join("")}</div>` : ""}
   ${c.carattere ? `<div class="blk"><h3>Carattere</h3>${c.carattere.split(/\n+/).map(x => `<p class="bio" style="font-size:19px">${esc(x)}</p>`).join("")}</div>` : ""}
   ${abil ? `<div class="blk"><h3>Abilità della Via</h3><div class="abil">${abil}</div></div>` : ""}
   ${c.legami.length ? `<div class="blk"><h3>Legami</h3><div class="legami">${c.legami.map(([n, s, dsc]) => `<div><i class="${s === "+" ? "p" : "m"}">${s === "+" ? "+" : "−"}</i><div><b>${esc(n)}</b>${esc(dsc)}</div></div>`).join("")}</div></div>` : ""}
   ${c.rifugio ? `<div class="blk"><h3>Rifugio</h3><p class="bio" style="font-size:19px">${esc(c.rifugio)}</p></div>` : ""}
  </div></div>`;
  cell.appendChild(box); cell.appendChild(hold); post.classList.add("alf-sheet-post");
}

/* ---------- scrivere: con quale personaggio, e i dadi ---------- */
function composer() {
  const ta = $("textarea[name=Post]"); if (!ta || $("#alf-comp")) return;
  const f = fid() || (($("input[name=f]") || {}).value || "");
  const box = el("div", "alf alf-comp"); box.id = "alf-comp";
  box.innerHTML = `<div class="comp"><div class="comp-who"><span>Scrivi come</span><div class="seg" id="alf-who"><button aria-pressed="true" data-t="">Account</button></div></div><div class="comp-roll"><span>Tira</span><select id="alf-az" aria-label="Azione">${GROUPS.map(([g, as]) => `<optgroup label="${g}">${as.map(a => `<option>${a}</option>`).join("")}</optgroup>`).join("")}</select><select id="alf-n" aria-label="Dadi">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}"${n === 2 ? " selected" : ""}>${n}d</option>`).join("")}</select><select id="alf-pos" aria-label="Posizione"><option>controllata</option><option selected>rischiosa</option><option>disperata</option></select><select id="alf-eff" aria-label="Effetto"><option>limitato</option><option selected>standard</option><option>grande</option></select><button type="button" class="btn ghost" id="alf-ins">Inserisci il tiro</button></div><p class="small muted" style="margin:0">Il tiro si vede nel post, uguale per tutti: dipende dal messaggio e non cambia se lo modifichi.</p></div>`;
  ta.parentNode.insertBefore(box, ta);
  const me = myId(); let pick = null;
  chars().then(l => { const mine = l.filter(c => c.mid === me && c.st === "ok"); if (!mine.length) return;
    const seg = $("#alf-who"); seg.innerHTML += mine.map(c => `<button aria-pressed="false" data-t="${c.t}">${esc(firstName(c.nome))}</button>`).join("");
    const cur = (ta.value.match(PGRE) || [])[1] || ls("pg-" + f) || (isGame(f) && mine.length === 1 ? mine[0].t : "");
    const set = t => { $$("button", seg).forEach(b => b.setAttribute("aria-pressed", b.dataset.t === String(t || ""))); pick = mine.find(c => c.t === t) || null; ta.value = ta.value.replace(PGALL, "\n").replace(/^\n+/, ""); if (t) ta.value = `[pg:${t}]\n` + ta.value; ls("pg-" + f, t || null); };
    if (cur && mine.find(c => c.t === String(cur))) set(String(cur));
    seg.onclick = e => { const b = e.target.closest("button"); if (b) set(b.dataset.t); };
    $("#alf-az").onchange = () => { if (pick) $("#alf-n").value = String(pick.az[$("#alf-az").value] || 0); };
  });
  $("#alf-ins").onclick = () => { const s = `[tira ${$("#alf-n").value}d ${$("#alf-az").value} ${$("#alf-pos").value} ${$("#alf-eff").value}]`; const a = ta.selectionStart || ta.value.length; ta.value = ta.value.slice(0, a) + "\n" + s + "\n" + ta.value.slice(a); ta.focus(); };
}

/* ---------- le pagine: Biblioteca e Grimorio ---------- */
function pages() {
  const box = $("#alf-page"); if (!box) return false;
  const k = box.getAttribute("data-page") || param("pag");
  if (CUSTOM[k]) return customPage();
  const w = el("div", "alf alf-pagex"); w.innerHTML = (k === "grimorio" ? GRIM_HTML : BIB_HTML).replace(/href="#home"/g, 'href="/"').replace(/href="#cronaca"/g, 'href="/#cronaca"');
  const cont = $(".container"); cont.parentNode.insertBefore(w, cont); H.classList.add("alf-is-page");
  $$(".view", w).forEach(v => v.classList.add("on"));
  if (k === "grimorio") { renderGrim(); initRoller(); renderTr(); } else renderBook();
  $$("[data-icons]", w).forEach(x => x.innerHTML = x.dataset.icons.split(",").map(i => `<span>${icon(i)}</span>`).join(""));
  return true;
}
function renderBook() {
  $("#elgrid").innerHTML = ["fuoco", "acqua", "terra", "aria", "mente", "luce"].map(k => `<div class="elc" style="--c:${EL[k].c}"><b>${sig(k)}${esc(EL[k].n)}</b><span>${esc(EL[k].d)}</span></div>`).join("");
  $("#tl").innerHTML = TL.map(([a, b, n]) => `<div${n ? ' class="now"' : ""}><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("");
  const ch = $$(".chap"); $("#toc").innerHTML = ch.map(c => `<button data-ch="${c.id}">${esc($("h2", c).textContent)}</button>`).join("");
  $("#toc").addEventListener("click", e => { const b = e.target.closest("button"); if (b) d.getElementById(b.dataset.ch).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });
  const o = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) $$("#toc button").forEach(b => b.classList.toggle("on", b.dataset.ch === x.target.id)); }), { rootMargin: "-30% 0px -60% 0px" }); ch.forEach(c => o.observe(c));
}
function renderGrim() {
  $("#vie").innerHTML = VIE.map(v => `<div class="via" style="--c:${EL[v.id].c}"><div class="mbv">${pack(v.id).slice(0, 3).map(x => `<span>${icon(x)}</span>`).join("")}</div><h3>${sig(v.id)}${esc(v.n)}</h3><p class="p">${esc(v.p)}</p><ul>${v.a.map(([t, dsc]) => `<li><b>${esc(t)}</b>${esc(dsc)}</li>`).join("")}</ul>${v.x ? `<p class="x">${esc(v.x)}</p>` : ""}</div>`).join("");
  $("#suitetypes").innerHTML = STYPES.map(([n, dsc]) => `<div><h3>${esc(n)}</h3><p>${esc(dsc)}</p></div>`).join("");
  $("#r-dots").innerHTML = [0, 1, 2, 3, 4].map(n => `<button data-n="${n}" aria-pressed="${n === 2}">${n}</button>`).join("");
}
let rDots = 2, rPos = 1, rEff = 1, rLine = ""; const rBon = new Set();
function initRoller() {
  const segPick = (id, cb) => $(id).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", $(id)).forEach(x => x.setAttribute("aria-pressed", x === b)); cb(b, [...$(id).children].indexOf(b)); });
  segPick("#r-dots", b => rDots = +b.dataset.n); segPick("#r-pos", (b, i) => rPos = i); segPick("#r-eff", (b, i) => rEff = i);
  $("#r-bon").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); on ? rBon.add(b.dataset.b) : rBon.delete(b.dataset.b); });
  $("#r-go").onclick = () => { let n = rDots + rBon.size; const zero = n === 0; if (zero) n = 2; const dd = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6)), o = outcome(dd, zero);
    $("#r-dice").innerHTML = diceHTML(dd, zero).replace(/class="die/g, 'class="die spin');
    const dsc = o.k === "crit" ? DESC.crit : o.k === "succ" ? DESC.succ : DESC[o.k][rPos] + " Chi risponde dopo di te sceglie la conseguenza.";
    $("#r-res").innerHTML = `<b>${o.t}</b><p>${dsc}</p>`;
    rLine = `[tira ${rDots + rBon.size}d Azione ${POSN[rPos]} ${["limitato", "standard", "grande"][rEff]}]`; $("#r-line").textContent = "Nel post scrivi: " + rLine + " · il forum tira per te, uguale per tutti."; };
  $("#r-copy").onclick = () => { if (!rLine) { toast("Prima tira i dadi"); return; } try { navigator.clipboard.writeText(rLine).then(() => toast("Codice copiato", "Incollalo nel tuo post")); } catch (e) { toast("Copia non riuscita", "Seleziona il testo a mano"); } };
}
function renderTr() {
  $("#trlv").innerHTML = [
    ["Stadio I", "Scintilla", '<span class="spark"></span>', "Tutte le fate partono da qui. La magia esce dalle mani e risponde all'emozione-àncora: più la senti, più brucia.", ["<b>Niente volo.</b> Si combatte a terra, come chiunque.", "<b>Sovraccarico</b> quando la Fiamma è piena: la magia esplode, e non sempre dove vuoi.", "Si passa alle Ali con il <b>Rito delle Ali</b>."], "Il rischio: è lo stadio in cui la magia ti scappa di mano."],
    ["Stadio II", "Ali", wing("ali"), "Il Rito delle Ali: una fata può chiederlo quando, nella stessa giocata, sopravvive a un Sovraccarico e mette alla prova un Legame fino in fondo.", ["Il Rito è una giocata con lo staff: la fata affronta la sua emozione-àncora davanti al Coro, o a quel che ne resta.", "<b>Volo breve</b> e +1 effetto quando Evochi con l'emozione accesa.", "<b>Una nuova abilità</b> della tua Via."], "Il prezzo: la Fiamma perde una casella. Più potere, meno controllo."],
    ["Stadio III", "Incanto", wing("incanto"), "Nessuna fata di Alfea lo ha raggiunto dai tempi del Coro. Arriva quando una fata con le Ali mette la propria magia al servizio di qualcuno che non può salvarsi da solo, e accetta un Trauma per farlo.", ["<b>Volo libero</b>, e la magia raggiunge chi è lontano.", "Una volta per giocata trasformi un <b>Successo parziale</b> in Successo pieno.", "Nella Stagione III è un <b>obiettivo di trama</b>: il primo Incanto cambia la storia."], "Il prezzo: un Trauma permanente, scelto con lo staff."]
  ].map(([st, n, art, p, l, pr]) => `<div class="tl3"><div class="art">${art}</div><span class="st">${st}</span><h3>${n}</h3><p>${p}</p><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul><div class="price">${pr}</div></div>`).join("");
}
