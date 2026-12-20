"""Builds alf.js, alf.css, alf-boot.js and the ForumFree boxes.

python3 tools/build.py [commit]
"""
import json, os, sys, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from scope import scope, strip_comments

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda *p: os.path.join(ROOT, *p)
R = lambda *p: open(J(*p), encoding="utf-8").read()

def main():
    commit = sys.argv[1] if len(sys.argv) > 1 else "VERSIONE"
    consts = "".join("const %s = %s;\n" % (k, json.dumps(R("src", f), ensure_ascii=False)) for k, f in
                     [("SYMBOLS_HTML", "symbols.html"), ("WINGS_HTML", "wings.html"), ("BIB_HTML", "bib.html"), ("GRIM_HTML", "grim.html")])
    parts = ["01-data.js", "02-icons.js", "03-extra.js"]
    code = "\n".join(R("src", p) for p in parts) + "\n" + consts + "\n".join(R("src", p) for p in ["10-core.js", "20-chrome.js", "30-home.js", "40-pages.js", "50-acts.js", "60-custom.js", "70-post.js", "90-start.js"])
    js = "/* Alfea - Fate GDR (alfeaprovegdr.forumfree.it). Skin e motore, codice di Skylark. Storia, personaggi e sistema originali.\n   Fate: The Winx Saga appartiene ai rispettivi proprietari. Foto: Unsplash e prestavolti dei giocatori. */\n(function () {\n\"use strict\";\nif (window.__ALFEA__) return; window.__ALFEA__ = 1;\n" + code + "\n})();\n"
    for bad in ("prototype", "decodeURIComponent"):
        if bad in js:
            print("attenzione: la parola", bad, "compare nel codice")
    open(J("alf.js"), "w", encoding="utf-8").write(js)
    css = "/* Alfea - grafica. Codice di Skylark. */\n" + scope(strip_comments(R("src", "proto.css"))) + "\n" + strip_comments(R("src", "base.css")) + "\n" + strip_comments(R("src", "forum.css")) + "\n" + strip_comments(R("src", "more.css"))
    open(J("alf.css"), "w", encoding="utf-8").write(css)
    open(J("alf-boot.js"), "w", encoding="utf-8").write(R("src", "alf-boot.js"))
    for f in os.listdir(J("forumfree")):
        if f.endswith(".tpl.html"):
            t = R("forumfree", f).replace("VERSIONE", commit)
            open(J("forumfree", f.replace(".tpl", "")), "w", encoding="utf-8").write(t)
    print("alf.js %d  alf.css %d  commit %s" % (len(js), len(css), commit))

if __name__ == "__main__":
    main()
