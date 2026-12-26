# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Writes js/data/stress.js: which syllable of each English word is stressed, from the CMU Pronouncing Dictionary.
    pip install cmudict ; python tools/voice/make_stress.py
Patterns read left to right: 1 strong, 0 weak. "10" is WA-ter, "01" is ho-TEL. Phrases are left out."""
import cmudict, json, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); D = cmudict.dict(); out = {}
for l in subprocess.run(["node", os.path.join(HERE, "list-en.js")], capture_output=True, check=True).stdout.decode("utf8").splitlines():
    x = json.loads(l)
    w = x["t"].lower().strip(".")
    if x["kind"] not in ("word", "number") or not re.fullmatch(r"[a-z]+", w) or w not in D: continue
    pat = "".join(p[-1] for p in D[w][0] if p[-1].isdigit()).replace("2", "0")
    if len(pat) > 1 and pat.count("1") == 1: out[w] = pat
with open(os.path.join(HERE, "../../js/data/stress.js"), "w", encoding="utf8", newline="\n") as f:
    f.write("/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n/* Where the stress falls in English words of two syllables or more: 1 strong, 0 weak (written by\n * tools/voice/make_stress.py from the CMU Pronouncing Dictionary, BSD license). */\n(function (g) {\n  \"use strict\";\n  g.STRESS = " + json.dumps(out, separators=(",", ":"), sort_keys=True) + ";\n})(typeof window !== \"undefined\" ? window : globalThis);\n")
print(len(out), "words")
