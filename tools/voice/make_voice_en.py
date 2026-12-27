# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes the American English clips in audio/en/ from the texts listed by list-en.js.

    pip install sherpa-onnx numpy scipy cmudict      (and ffmpeg)
    python tools/voice/make_voice_en.py MODEL_DIR [WHISPER_DIR] [--shard 0/2] [--all]
    python tools/voice/make_voice_en.py MODEL_DIR WHISPER_DIR --check      # listen to every clip again, remake the wrong ones
    python tools/voice/make_voice_en.py --index      # only rewrite js/data/voices-en.js

MODEL_DIR is kokoro-multi-lang-v1_0 (Kokoro-82M, Apache-2.0), from the tts-models release of k2-fsa/sherpa-onnx.
WHISPER_DIR is sherpa-onnx-whisper-base.en from its asr-models release. With it, every clip is listened to, and one
that is not heard as its text is made again in other ways; what is still doubtful is listed in doubtful-en.txt.
The voice skips words it has no pronunciation for, without a word of warning except in its log. The run stops when
it meets one: add it to lexicon-extra.txt in the same sound alphabet as the model's own lexicon.
"""
import json, os, re, subprocess, sys
import numpy as np
from clear import clear

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(ROOT, "audio", "en")
RATE = 24000
YEAR, TENS, ONES = {"19": "nineteen", "20": "twenty"}, "  twenty thirty forty fifty sixty seventy eighty ninety".split(" "), " one two three four five six seven eight nine".split(" ")
TEENS = "ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
VOICES = {"f": 3, "m": 16, "f2": 2, "m2": 18}  # af_heart, am_michael, af_bella, am_puck


def items():
    out = subprocess.run(["node", os.path.join(HERE, "list-en.js")], capture_output=True, check=True).stdout.decode("utf8")
    return [json.loads(l) for l in out.splitlines()]


def index(L):
    have = {v: sorted(x["k"] for x in L if v in x["v"] and os.path.exists(os.path.join(OUT, v, x["k"] + ".mp3"))) for v in VOICES}
    with open(os.path.join(ROOT, "js", "data", "voices-en.js"), "w", encoding="utf8", newline="\n") as f:
        f.write("/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n/* Which English clips exist in audio/en/ (written by tools/voice/make_voice_en.py). Ten characters a clip. */\n(function (g) {\n  \"use strict\";\n  g.VOICES_EN = {\n")
        for v in VOICES: f.write(f'    {v}: "{"".join(have[v])}",\n')
        f.write('  };\n})(typeof window !== "undefined" ? window : globalThis);\n')
    print({v: len(k) for v, k in have.items()})


def main():
    L = items()
    if "--index" in sys.argv: return index(L)
    import sherpa_onnx, cmudict
    pron = cmudict.dict()
    args = [a for a in sys.argv[1:] if not a.startswith("--") and "/" in a and os.path.isdir(a)]
    shard = (0, 1)
    if "--shard" in sys.argv: shard = tuple(int(x) for x in sys.argv[sys.argv.index("--shard") + 1].split("/"))
    d = args[0]
    tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(num_threads=1, kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=f"{d}/model.onnx", voices=f"{d}/voices.bin", tokens=f"{d}/tokens.txt", data_dir=f"{d}/espeak-ng-data", lexicon=f"{d}/lexicon-us-en.txt,{HERE}/lexicon-extra.txt", lang="en-us"))))
    known = {l.split(" ", 1)[0] for f in (f"{d}/lexicon-us-en.txt", f"{HERE}/lexicon-extra.txt") for l in open(f, encoding="utf8")}
    def spoken(t): return re.sub(r"\b(19|20)(\d\d)\b", lambda m: f"{YEAR[m[1]]} {TEENS[int(m[2]) - 10] if m[2][0] == '1' else (TENS[int(m[2][0])] + ' ' + ONES[int(m[2][1])]).strip()}", re.sub("[\"\u201c\u201d]", "", t)).strip()
    lost = sorted({x["t"] for x in L if re.search(r"[^A-Za-z.,?!:;' \u2019-]", spoken(x["t"]))})
    if lost: sys.exit("Characters the voice would skip: " + " | ".join(lost))
    lost = sorted({w for x in L for w in re.findall(r"[A-Za-z']+", x["t"].replace("\u2019", "'")) if w not in known and w.lower() not in known})
    if lost: sys.exit("No pronunciation for: " + ", ".join(lost))
    first = {}
    for f in (f"{d}/lexicon-us-en.txt", f"{HERE}/lexicon-extra.txt"):
        for l in open(f, encoding="utf8"):
            w = l.split(); first.setdefault(w[0], next((x for x in w[1:] if x not in "ˈˌ"), ""))

    def in_context(t):
        """The model's word list has one sound for each word: "a" as in ABC, "the" as thee, "live" as in live music.
        Swap in the everyday ones, under made-up names that begin with q (lexicon-extra.txt)."""
        if re.fullmatch(r"[A-Z](\. .*)?", t): return t  # the alphabet
        t = re.sub(r"\bused to\b", "qused to", re.sub(r"\buse to\b", "quse to", t))
        t = re.sub(r"\bclose\b(?! to| friend)", "qclose", re.sub(r"\blive\b", "qlive", re.sub(r"(?<!our )(?<!their )\blives\b", "qlives", t)))
        t = re.sub(r"\b([Hh]ave you|has|have|had|already|she|he) read\b", r"\1 qread", t)
        out = t.split(" ")
        for i, w in enumerate(out[:-1]):
            after = re.sub(r"[^a-z']", "", out[i + 1].lower()); vowel = first.get(after, after[:1]) in "AIOWYæɑɔəɛɜɪʊʌiuᵊɐ"
            w2 = w.lower()
            if w2 in ("a", "an"): out[i] = "q" + w2
            elif w2 == "the" and not vowel: out[i] = "qthe"
            elif w2 == "to": out[i] = "qtoo" if vowel else "qto"
        return " ".join(out)
    if "--context" in sys.argv:  # show how the texts are changed
        for x in L:
            if in_context(spoken(x["t"])) != spoken(x["t"]): print(x["t"], "->", in_context(spoken(x["t"])))
        return
    ear = None
    if len(args) > 1:
        w = args[1] + "/base.en-"
        ear = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx", decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt", num_threads=1)

    def heard(x):
        s = ear.create_stream(); s.accept_waveform(RATE, np.concatenate([np.zeros(RATE // 3, np.float32), x, np.zeros(RATE // 2, np.float32)]))
        ear.decode_stream(s); return s.result.text

    digits = "zero one two three four five six seven eight nine ten".split()
    def sounds(t):
        t = re.sub(r"\d+", lambda m: digits[int(m[0])] if int(m[0]) < 11 else m[0], t.lower())
        ws = re.findall(r"[a-z']+|\d+", t)
        return " ".join(re.sub(r"\d", "", " ".join(pron[w][0])) if w in pron else w for w in ws)

    def cut(x):
        env = np.convolve(np.abs(x), np.ones(240) / 240, "same"); on = np.where(env > max(0.004, env.max() * 0.02))[0]
        if not len(on): return x
        x = x[max(0, on[0] - int(.03 * RATE)):min(len(x), on[-1] + int(.09 * RATE))].copy()
        n = int(.01 * RATE); x[:n] *= np.linspace(0, 1, n); x[-3 * n:] *= np.linspace(1, 0, 3 * n)
        loud = np.abs(x)[np.abs(x) > 0.02]; r = np.sqrt(np.mean(loud ** 2)) if len(loud) else 1
        x = x * min(0.16 / max(r, 1e-6), 0.95 / max(np.abs(x).max(), 1e-6))
        return np.concatenate([np.zeros(int(.03 * RATE), np.float32), x, np.zeros(int(.05 * RATE), np.float32)]).astype(np.float32)

    for v in VOICES: os.makedirs(os.path.join(OUT, v), exist_ok=True)
    jobs = [(x, v) for x in L for v in x["v"]][shard[0]::shard[1]]
    doubt, n, seen = [], 0, 0
    for x, v in jobs:
        path = os.path.join(OUT, v, x["k"] + ".mp3")
        t, long, say = spoken(x["t"]), len(x["t"].split()) > 2, in_context(spoken(x["t"]))
        if os.path.exists(path) and "--all" not in sys.argv:
            if "--check" not in sys.argv: continue
            old = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-"], capture_output=True, check=True).stdout, "<f4")
            seen += 1
            if seen % 200 == 0: print(seen, "listened to,", n, "made again,", len(doubt), "doubtful", flush=True)
            if sounds(heard(old)) == sounds(t): continue
        end = "" if t[-1] in ".?!" else "."
        best, got = None, []
        # Always at normal speed: slower than that, this voice starts single words with an "uh". Sentences are slowed after.
        for text, speed in ([(say + end, 1)] if long else [(say + end, 1), (say, 1), (say + "!", 1), (say + end, 1.1)]):
            y = cut(np.array(tts.generate(text, sid=VOICES[v], speed=speed).samples, np.float32))
            if best is None: best = y
            if ear is None: break
            h = heard(y); got.append(h.strip())
            if sounds(h) == sounds(t): best = y; got = None; break
        if got: doubt.append(f"{v}/{x['k']}\t{t}\t{' | '.join(got)}")
        man = v[0] == "m"
        best = clear(best, "en-" + v, .2 if man else .1, 5 if man else 3)
        best = best * min(1, 0.95 / max(np.abs(best).max(), 1e-6))
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", *(["-af", "atempo=0.93"] if long else []), "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", path], input=best.astype("<f4").tobytes(), check=True)
        n += 1
        if n % 50 == 0: print(n, "of", len(jobs), len(doubt), "doubtful", flush=True)
    with open(os.path.join(HERE, f"doubtful-en-{shard[0]}.txt"), "w", encoding="utf8") as f: f.write("\n".join(doubt))
    print("done", n, "doubtful", len(doubt), flush=True)


if __name__ == "__main__":
    main()
