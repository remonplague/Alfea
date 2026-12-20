/* ================= AVVIO ================= */
function delegate() {
  d.addEventListener("click", e => {
    const r = e.target.closest("[data-rail]");
    if (r) { const rail = d.getElementById(r.dataset.rail); if (rail) rail.scrollBy({ left: +r.dataset.d * Math.max(260, rail.clientWidth * .8), behavior: reduce ? "auto" : "smooth" }); return; }
    const dt = e.target.closest("[data-det]");
    if (dt && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); openDet(dt.dataset.det); }
  });
  addEventListener("keydown", e => {
    if (e.key === "Escape") { if ($("#sigla") && !$("#sigla").hidden) sigClose(); else if ($("#alf-pop") && !$("#alf-pop").hidden) closePop(); else if ($("#alf-det") && !$("#alf-det").hidden) closeDet(); else if ($("#soglia") && !$("#soglia").hidden) closeSoglia(); return; }
    if (e.target.matches("input,textarea,select") || e.key.length !== 1) return;
    KB = (KB + e.key.toLowerCase()).slice(-6);
    if (KB === "sangue" && sget("vespro") !== "1") { sset("vespro", "1"); setEl("sangue"); if ($("#factions")) renderFactions(homeCfg()); toast("Hai pronunciato la parola proibita", "La Congrega del Vespro ti ha notato.", null, "sangue"); }
  });
}
let KB = "";
function start() {
  if (H.classList.contains("alf-started")) return; H.classList.add("alf-started");
  if (H.classList.contains("alf-locked")) return;
  defs();
  const saved = sget("el"); setEl(saved && EL[saved] && (saved !== "sangue" || sget("vespro") === "1") ? saved : "");
  safe(topbar, "topbar"); safe(statusPill, "status"); delegate();
  const id = bodyId(), isErr = d.body.classList.contains("error");
  if (isErr) safe(errorPage, "error");
  else if (pages && safe(pages, "pages")) {}
  else if (id === "board") { safe(home, "home"); safe(homeStats, "stats"); }
  else if (id === "forum") safe(section, "section");
  else if (id === "topic") { safe(topic, "topic"); safe(topicPlus, "topic+"); }
  else if (id === "profile") safe(profilePage, "profile");
  else if (id === "members") safe(membersPage, "members");
  else if (id === "online") safe(onlinePage, "online");
  else if (id === "search") { if (!safe(searchPage, "search")) safe(topicListPage, "list"); }
  else if (id === "msg" || id === "user") safe(cpPage, "cp");
  else safe(authPage, "auth");
  if (!isErr && !H.classList.contains("alf-has-head") && id !== "board" && id !== "forum" && id !== "topic") safe(errorPage, "error2");
  safe(postHead, "posthead");
  safe(composer, "composer"); safe(composerPlus, "composer+");
  safe(renderMine, "mine"); safe(navMore, "more"); safe(footer, "foot"); safe(extraDelegate, "clicks");
  H.classList.add("alf-ready");
  if (!sget("seen") && !isGuest() && id === "board" && !isErr) setTimeout(openSoglia, 300);
}
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();
