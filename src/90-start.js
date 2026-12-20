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
  const id = bodyId();
  if (pages && safe(pages, "pages")) {}
  else if (id === "board") safe(home, "home");
  else if (id === "forum") safe(section, "section");
  else if (id === "topic") safe(topic, "topic");
  safe(composer, "composer");
  safe(renderMine, "mine");
  H.classList.add("alf-ready");
  if (!sget("seen") && !isGuest() && id === "board") setTimeout(openSoglia, 300);
}
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();
