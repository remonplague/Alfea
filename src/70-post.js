/* ================= SCRIVERE E LEGGERE: TAG, TURNI, BOZZE ================= */
Object.assign(ICO, {
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M11 18h2"/>', feather: '<path d="M20 4c-8 0-13 5-14 14l-2 2M6 18c4 0 8-2 10-6M9 14h5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>', note: '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/>',
  mem: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5M4 4v4.5h4.5"/><path d="M12 8v4l3 2"/>', npc: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 6h5M16 10h5M17 14h4"/>'
});

/* ---------- i tag narrativi nei post ---------- */
const trimBr = s => String(s).replace(/^(\s|&nbsp;|<br\s*\/?>)+|(\s|&nbsp;|<br\s*\/?>)+$/gi, "");
const TAGS = [
  [/\[sms(?:[:=]([^\]<]{1,40}))?\]([\s\S]*?)\[\/sms\]/gi, (m, who, b) => `<div class="tg-sms${who ? "" : " me"}">${who ? `<b>${who}</b>` : ""}<p>${trimBr(b)}</p></div>`],
  [/\[lettera(?:[:=]([^\]<]{1,60}))?\]([\s\S]*?)\[\/lettera\]/gi, (m, a, b) => `<div class="tg-let">${a ? `<span class="tg-let-a">${a}</span>` : ""}<div>${trimBr(b)}</div></div>`],
  [/\[pensiero\]([\s\S]*?)\[\/pensiero\]/gi, (m, b) => `<span class="tg-th">${trimBr(b)}</span>`],
  [/\[ricordo(?:[:=]([^\]<]{1,60}))?\]([\s\S]*?)\[\/ricordo\]/gi, (m, a, b) => `<div class="tg-mem"><span>${a || "Ricordo"}</span><div>${trimBr(b)}</div></div>`],
  [/\[nota\]([\s\S]*?)\[\/nota\]/gi, (m, b) => `<div class="tg-ooc"><span>Fuori gioco</span><div>${trimBr(b)}</div></div>`],
  [/\[png[:=]([^\]<]{1,40})\]([\s\S]*?)\[\/png\]/gi, (m, a, b) => `<div class="tg-npc"><b>${a}</b><p>${trimBr(b)}</p></div>`],
  [/\[incanto(?:[:=]([^\]<]{1,40}))?\]([\s\S]*?)\[\/incanto\]/gi, (m, a, b) => `<div class="tg-spell"><span>${a || "Incanto"}</span><p>${trimBr(b)}</p></div>`],
  [/\[musica[:=]([^\]<]{1,90})\]/gi, (m, a) => `<span class="tg-mus"><i></i><i></i><i></i>${a}</span>`]
];
function richTags(root) {
  const cells = root && root.matches && root.matches(".tg-demo") ? [root] : $$(".tg-demo, .alf-prose", root || d).concat(bodyId() === "topic" ? $$(".topic li.post").map(bodyCell).filter(Boolean) : []);
  cells.forEach(p => { if (!p || p.dataset.tg) return; let h = p.innerHTML; const o = h; if (h.indexOf("[") < 0) return; TAGS.forEach(([re, fn]) => { h = h.replace(re, (...a) => fn(...a) + "<!--tg-->"); }); if (h !== o) { h = h.replace(/(<br\s*\/?>\s*){1,2}(<div class="tg-)/gi, "$2").replace(/<\/div><!--tg-->(\s|&nbsp;|<br\s*\/?>){0,4}/gi, "</div>").replace(/<!--tg-->/g, ""); p.innerHTML = h; } p.dataset.tg = "1"; });
}

/* ---------- la discussione: avanzamento, turno, link ai post ---------- */
function topicPlus() {
  if (bodyId() !== "topic") return;
  richTags();
  const bar = el("div", "alf-read"); bar.innerHTML = "<i></i>"; d.body.appendChild(bar);
  const upd = () => { const h = d.documentElement.scrollHeight - innerHeight; bar.firstChild.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + "%"; };
  addEventListener("scroll", upd, { passive: true }); upd();
  /* il link a un post: clic sulla data */
  $$(".topic li.post").forEach(p => { const id = nInt(p.id), when = $(".title2.top .lt", p) || $(".title2.top td.right", p); if (!id || !when || $(".alf-perma", p)) return;
    const b = el("button", "alf-perma", ico("link", 14)); b.title = "Copia il link a questo post"; b.onclick = e => { e.preventDefault(); const u = location.origin + "/?t=" + tid() + "#entry" + id; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast("Link copiato", "Incollalo dove vuoi: porta dritto a questo post.")).catch(() => prompt("Copia il link", u)); }; when.appendChild(b); });
  /* di chi è il turno */
  const desc = txt($("#alf-th .lede")), parts = desc.indexOf("·") > -1 ? desc.split("·").pop().split(/,| e /).map(s => s.trim()).filter(s => s && s.length < 30) : [];
  const names = $$(".alf-pc .pc-n").map(a => txt(a));
  if (parts.length > 1 && $("html.alf-is-game")) {
    const last = names.length ? firstName(names[names.length - 1]) : "", i = parts.findIndex(p => fold(firstName(p)) === fold(last)), next = parts[(i + 1) % parts.length];
    castList().then(cs => { const c = cs.find(x => fold(firstName(x.nome)) === fold(firstName(next))), e = elOfC(c);
      const t = el("div", "alf-turn"); t.style.setProperty("--c", e.c);
      t.innerHTML = `${c ? `<img src="${esc(imgOf(c, 90, 90))}" alt="" referrerpolicy="no-referrer">` : `<span class="tdot"></span>`}<span>Tocca a <b>${esc(next)}</b></span><small>${parts.map(p => `<i class="${fold(firstName(p)) === fold(firstName(next)) ? "on" : ""}">${esc(firstName(p))}</i>`).join("")}</small>`;
      const w = $("#alf-th .wrap"); if (w) w.appendChild(t); });
  }
  /* j/k per saltare tra i post */
  addEventListener("keydown", e => {
    if (e.target.matches("input,textarea,select,[contenteditable]") || e.metaKey || e.ctrlKey || e.altKey || !/^[jk]$/.test(e.key)) return;
    const ps = $$(".topic li.post"), y = scrollY + 90, i = ps.findIndex(p => p.getBoundingClientRect().top + scrollY > y + 4);
    const tgt = e.key === "j" ? ps[i < 0 ? ps.length - 1 : i] : ps[Math.max(0, (i < 0 ? ps.length : i) - 2)];
    if (tgt) scrollTo({ top: tgt.getBoundingClientRect().top + scrollY - 80, behavior: reduce ? "auto" : "smooth" });
  });
}

/* ---------- scrivere: tag, bozze, conteggio ---------- */
function composerPlus() {
  const ta = $("textarea[name=Post]"); if (!ta || $("#alf-comp2")) return;
  const code = String(param("CODE") || ""), key = "draft:" + [fid() || (($("input[name=f]") || {}).value || ""), param("t") || "", code === "08" ? "e" + (param("p") || "") : "n"].join(":");
  const box = el("div", "alf alf-comp2"); box.id = "alf-comp2";
  const T = [["sms", "Telefono", "[sms:Nome]", "[/sms]", "phone"], ["lettera", "Lettera", "[lettera:Mittente]", "[/lettera]", "feather"], ["pensiero", "Pensiero", "[pensiero]", "[/pensiero]", "eye"], ["ricordo", "Ricordo", "[ricordo:Quando]", "[/ricordo]", "mem"], ["png", "PNG", "[png:Nome]", "[/png]", "npc"], ["incanto", "Incanto", "[incanto:Nome]", "[/incanto]", "spark"], ["nota", "Fuori gioco", "[nota]", "[/nota]", "chat"], ["musica", "Musica", "[musica:Titolo - Artista]", "", "note"]];
  box.innerHTML = `<div class="c2-tags"><span class="c2-k">Racconta con</span>${T.map(([k, n, , , ic]) => `<button type="button" data-tag="${k}" title="${n}">${ico(ic, 16)}<span>${n}</span></button>`).join("")}<a class="c2-help" href="/?pag=guida" target="_blank" rel="noopener">Come si usano?</a></div>
    <div class="c2-bar"><span id="c2-cnt">0 parole</span><span id="c2-save" class="muted"></span><span class="c2-spacer"></span><span class="muted small">Ctrl+Invio per inviare</span></div>`;
  const comp = $("#alf-comp"); (comp || ta).parentNode.insertBefore(box, comp ? comp.nextSibling : ta);
  const cnt = $("#c2-cnt", box), sv = $("#c2-save", box);
  const count = () => { const w = (ta.value.replace(/\[[^\]]*\]/g, " ").match(/\S+/g) || []).length; cnt.textContent = `${w} ${w === 1 ? "parola" : "parole"} · ${ta.value.length} caratteri`; };
  let tmr = 0; const save = () => { clearTimeout(tmr); tmr = setTimeout(() => { if (ta.value.trim().length > 20) { ls(key, { v: ta.value, at: Date.now(), title: ($("input[name=TopicTitle]") || {}).value || "" }); sv.textContent = "Bozza salvata"; } }, 700); };
  ta.addEventListener("input", () => { count(); save(); }); count();
  box.addEventListener("click", e => { const b = e.target.closest("[data-tag]"); if (!b) return; const t = T.find(x => x[0] === b.dataset.tag), s = ta.selectionStart, en = ta.selectionEnd, sel = ta.value.slice(s, en) || (t[3] ? "testo" : "");
    ta.value = ta.value.slice(0, s) + t[2] + sel + t[3] + ta.value.slice(en); ta.focus(); const a = s + t[2].length; ta.setSelectionRange(a, a + sel.length); count(); save(); });
  ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { const f = ta.form, b = f && (f.querySelector("input[name=submit_post], input[type=submit][name=submit], input[type=submit]")); if (b) { e.preventDefault(); b.click(); } } });
  if (ta.form) ta.form.addEventListener("submit", () => ls(key, null));
  /* la scheda dal creatore */
  const sd = ls("sheet-draft");
  if (sd && code === "00" && (fid() === SEC.revisione || (($("input[name=f]") || {}).value) === SEC.revisione) && !ta.value.trim() && Date.now() - sd.at < 864e5) {
    ta.value = sd.body; const ti = $("input[name=TopicTitle]"), de = $("input[name=TopicDesc]"); if (ti && !ti.value) ti.value = sd.title; if (de && !de.value) de.value = sd.desc; ls("sheet-draft", null); count();
    toast("La scheda è pronta", "L'ho compilata dal creatore: controlla e pubblica.");
  } else {
    const dr = ls(key);
    if (dr && dr.v && !ta.value.trim() && Date.now() - dr.at < 14 * 864e5) {
      const n = el("div", "alf alf-draft"); n.innerHTML = `<span>${ico("pen", 16)}Hai una bozza di ${esc(ago(dr.at) || "poco fa")} (${(dr.v.match(/\S+/g) || []).length} parole).</span><button type="button" data-d="1">Riprendila</button><button type="button" data-d="0">Scartala</button>`;
      box.parentNode.insertBefore(n, box);
      n.addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return; if (b.dataset.d === "1") { ta.value = dr.v; const ti = $("input[name=TopicTitle]"); if (ti && !ti.value && dr.title) ti.value = dr.title; count(); } else ls(key, null); n.remove(); });
    }
  }
}

/* ---------- il menu Altro ---------- */
const MORE = [["Il gioco", [["Episodi", "/?pag=episodi", "play"], ["La mappa", "/?pag=mappa", "pin"], ["Legami", "/?pag=legami", "link"], ["Cronologia", "/?pag=cronologia", "clock"], ["Il Sussurro", "/?pag=sussurri", "eye"]]],
  ["Per giocare", [["Primi passi", "/?pag=guida", "book"], ["Crea il personaggio", "/?pag=crea", "pen"], ["Il cast", "/?pag=cast", "user"], ["Discussioni attive", "/?act=Search&CODE=getactive", "chat"]]],
  ["La scuola", [["La Presidenza", "/?pag=staff", "shield"], ["Il registro", "/?act=Members", "list"], ["Al castello adesso", "/?act=Online", "spark"], ["Cerca", "/?act=Search", "search"]]]];
function navMore() {
  const nav = $("#alf-top .nav"); if (!nav || $("#nav-more")) return;
  const m = el("div", "nav-more"); m.id = "nav-more";
  m.innerHTML = `<button type="button" aria-expanded="false" aria-haspopup="true">Altro<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button><div class="nm-pop" role="menu">${MORE.map(([h, ls2]) => `<div><h4>${h}</h4>${ls2.map(([n, u, ic]) => `<a href="${u}" role="menuitem">${ico(ic, 16)}${n}</a>`).join("")}</div>`).join("")}</div>`;
  nav.appendChild(m);
  const tools = $("#alf-top .tools");
  if (tools && !$("#m-menu")) { const b = el("button", "tb m-menu", ico("list", 20)); b.id = "m-menu"; b.setAttribute("aria-label", "Menu"); tools.insertBefore(b, tools.firstChild);
    b.onclick = () => openPopRaw("Alfea", `<div class="mm">${[["Principale", NAV.map(([k, n, h]) => [n, h, "grid"])]].concat(MORE).map(([h, l]) => `<div><h4>${h}</h4>${l.map(([n, u, ic]) => `<a href="${u}">${ico(ic, 16)}${n}</a>`).join("")}</div>`).join("")}</div>`, b); }
  const btn = $("button", m), setO = o => { m.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); };
  btn.onclick = e => { e.stopPropagation(); setO(!m.classList.contains("open")); };
  d.addEventListener("click", e => { if (!e.target.closest("#nav-more")) setO(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setO(false); });
  const pg = param("pag"), a = ACT();
  if (MORE.some(([, l]) => l.some(([, u]) => (pg && u === "/?pag=" + pg) || (a && u.toLowerCase().indexOf("act=" + a) > -1 && !pg)))) btn.classList.add("on");
}

/* ---------- clic sparsi: colore dal piede, torna su, link fuori dal dominio ---------- */
function extraDelegate() {
  d.addEventListener("click", e => {
    const s = e.target.closest("[data-setel]"); if (s) { setEl(s.dataset.setel); sset("el", s.dataset.setel); renderMine(); toast("Colore cambiato", "Ora Alfea ha il colore di " + EL[s.dataset.setel].n + ".", null, s.dataset.setel); return; }
    if (e.target.closest("[data-top]")) { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
    const sp = e.target.closest(".spoiler"); if (sp && !e.target.closest("a")) sp.classList.toggle("open");
    if (OFFSITE) { const a = e.target.closest("a[href^='/']"); if (a && a.closest(".alf")) { e.preventDefault(); location.href = HOMEURL + a.getAttribute("href"); } }
  }, true);
  if (OFFSITE) { const fix = () => $$(".alf a[href^='/']").forEach(a => a.setAttribute("href", HOMEURL + a.getAttribute("href"))); fix(); setTimeout(fix, 1500); }
}
