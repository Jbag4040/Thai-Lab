# Thai Lab (c) 2026 Jonathan Philip Mayo. All rights reserved.
"""Puts the writing sheets together as whole workbooks: workbooks/<course>-<paper>.pdf, for people who would rather
download one file than print sheet by sheet. Run it again after changing js/sheets.js, js/data/sheets.js or the strokes:

    python3 tools/letters/make_workbooks.py        (needs: pip install playwright pypdf; playwright install chromium)

Also writes js/data/workbooks.js, which tells the app the file names and how many pages there are."""
import json, os, re, subprocess, tempfile
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MAKE = r"""
require(process.argv[1] + "/tests/load.js");
const [,, lang, paper] = process.argv, t = I18N[lang].sh, L = Langs.get(lang), D = SHEETS[lang], out = [];
const add = (kind, o = {}) => out.push(...Sheets.make({ lang, page: L.page, t, paper, size: "medium", seed: 7, kind, ...o }));
add("chart"); add("log");
const letters = D.sets.filter((s) => /^s/.test(s.id)), others = D.sets.filter((s) => !/^s/.test(s.id) && s.kind !== "number");
letters.forEach((s, i) => { add("trace", { set: s.id }); add("cover", { set: s.id }); add("recall", { set: s.id, seed: i + 2 }); if (i % 2) add("hunt", { set: s.id, seed: i + 3 }); else add("match", { set: s.id, seed: i + 3 }); });
others.forEach((s) => add("trace", { set: s.id }));
add("alike"); add("marks"); add("order"); add("numbers");
D.words.forEach((_, i) => add("words", { word: i }));
if (D.families) add("families");
add("lines"); add("cards", { set: "all" }); add("dictation", { set: "all", seed: 7 }); add("paper");
let page = 0;
console.log(JSON.stringify(out.map((s) => s.replace(/(class="p soft" *>|>)([^<]*?)\d+ \/ \d+(<\/text>)(?=<\/svg>)/, (m, a, b, c) => { page++; return a + b + page + c; }))));
"""


def main():
    css = open(os.path.join(ROOT, "css/styles.css"), encoding="utf8").read()
    fonts = "".join(re.findall(r"@font-face\{[^}]*\}", css)).replace("../fonts/", "file://" + ROOT + "/fonts/")
    paper_css = "\n".join(l for l in css.splitlines() if l.startswith(".paper"))
    books = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for lang, name in (("th", "thai-letters"), ("en", "english-letters")):
            books[lang] = {}
            for paper in ("letter", "a4"):
                pages = json.loads(subprocess.run(["node", "-e", MAKE, ROOT, lang, paper], capture_output=True, check=True).stdout)
                html = f'<!doctype html><meta charset="utf8"><title>Thai Lab</title><style>{fonts}{paper_css} @page{{size:{"A4" if paper == "a4" else "letter"};margin:0}} body{{margin:0}} .paper{{height:99.8vh;break-after:page}}.paper:last-child{{break-after:auto}}</style>{"".join(pages)}'
                with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf8") as f:
                    f.write(html)
                pg = browser.new_page(); pg.goto("file://" + f.name); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(800)
                out = f"workbooks/{name}-{paper}.pdf"
                pg.pdf(path=os.path.join(ROOT, out), prefer_css_page_size=True, print_background=True); pg.close(); os.unlink(f.name)
                books[lang][paper] = out; books[lang]["pages"] = max(books[lang].get("pages", 0), len(pages))
                print(out, len(pages), "pages", os.path.getsize(os.path.join(ROOT, out)) // 1024, "KB")
        browser.close()
    with open(os.path.join(ROOT, "js/data/workbooks.js"), "w", encoding="utf8") as f:
        f.write("/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n/* The ready-made workbooks. Written by tools/letters/make_workbooks.py. */\n(typeof window !== \"undefined\" ? window : globalThis).WORKBOOKS = " + json.dumps(books) + ";\n")


main()
