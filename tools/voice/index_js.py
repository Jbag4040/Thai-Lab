# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Writes js/data/voices.js: which Thai clips exist, and which of them are recordings of a person."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(ROOT, "audio", "th")
HUMAN = os.path.join(HERE, "human.txt")
VOICES = ["f", "m", "f2", "m2"]


def human():
    """The recorded clips, as "voice/key" lines in human.txt. They are never made again by the computer."""
    return set(open(HUMAN, encoding="utf8").read().split()) if os.path.exists(HUMAN) else set()


def write():
    have = {v: sorted(f[:-4] for f in os.listdir(os.path.join(OUT, v)) if f.endswith(".mp3")) for v in VOICES if os.path.isdir(os.path.join(OUT, v))}
    people = {v: sorted(k.split("/")[1] for k in human() if k.startswith(v + "/") and k.split("/")[1] in have[v]) for v in have}
    rows = lambda d: "".join(f'    {v}: "{"".join(keys)}",\n' for v, keys in d.items() if keys)
    with open(os.path.join(ROOT, "js", "data", "voices.js"), "w", encoding="utf8", newline="\n") as f:
        f.write("/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n/* Which voice clips exist in audio/th/ (written by tools/voice/index_js.py). Ten characters a clip.\n * HUMAN: the ones recorded by a person, which are used first. */\n(function (g) {\n  \"use strict\";\n  g.VOICES = {\n"
                + rows(have) + "  };\n  g.HUMAN = {\n" + rows(people) + "  };\n})(typeof window !== \"undefined\" ? window : globalThis);\n")
    return {v: len(k) for v, k in have.items()}


if __name__ == "__main__":
    print(write())
