"""Scopes the prototype CSS for the forum.

Every rule of the prototype is moved under the `.alf` wrapper, so the
prototype markup works inside ForumFree without touching its own classes.
- :root stays global
- html ... -> html.alf-skin ...
- body[data-el=x] ... -> html[data-el=x] .alf ...   (the element lives on <html>)
- body.x ... -> html.alf-skin body.x .alf ...
- body / html alone keep their own scope
- everything else -> .alf <selector>
@keyframes are left alone, @media blocks are scoped recursively.
"""
import re, sys


def strip_comments(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def blocks(css):
    """Yields (prelude, body) for top-level blocks."""
    i, n = 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        pre = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == "{":
                depth += 1
            elif css[k] == "}":
                depth -= 1
            k += 1
        yield pre, css[j + 1:k - 1]
        i = k


def scope_sel(s):
    s = s.strip()
    if not s:
        return s
    if s.startswith(":root"):
        return s
    m = re.match(r"^body(\[data-el=[^\]]+\])(.*)$", s)
    if m:
        rest = m.group(2).strip()
        return "html" + m.group(1) + (" .alf " + rest if rest else "")
    m = re.match(r"^body((?:[.#:][\w-]+(?:\([^)]*\))?)*)(.*)$", s)
    if m and (s == "body" or s.startswith("body.") or s.startswith("body:") or s.startswith("body ") or s.startswith("body#")):
        q, rest = m.group(1), m.group(2).strip()
        if not rest or rest.startswith(":"):
            return "html.alf-skin body" + q + rest
        if rest.startswith(">"):
            return "html.alf-skin body" + q + " " + rest
        return "html.alf-skin body" + q + " .alf " + rest
    if s == "html" or s.startswith("html ") or s.startswith("html:") or s.startswith("html."):
        return "html.alf-skin" + s[4:]
    if s.startswith("*") or s.startswith("::"):
        return ".alf " + s + ", .alf" + (s[1:] if s.startswith("*") else s)
    return ".alf " + s


def scope(css):
    out = []
    for pre, body in blocks(css):
        if pre.startswith("@keyframes") or pre.startswith("@font-face"):
            out.append(pre + "{" + body + "}")
        elif pre.startswith("@media") or pre.startswith("@supports"):
            out.append(pre + "{" + scope(body) + "}")
        elif pre.startswith("@"):
            out.append(pre + "{" + body + "}")
        else:
            sels = [scope_sel(x) for x in split_sel(pre)]
            out.append(",".join(sels) + "{" + body.strip() + "}")
    return "\n".join(out)


def split_sel(pre):
    parts, depth, cur = [], 0, ""
    for ch in pre:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if ch == "," and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += ch
    parts.append(cur)
    return parts


if __name__ == "__main__":
    src = open(sys.argv[1], encoding="utf-8").read()
    print(scope(strip_comments(src)))
