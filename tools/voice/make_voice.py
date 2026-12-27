# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes the Thai voice clips in audio/th/ from the texts listed by list.js.

    pip install pythaitts onnxruntime pyworld scipy numpy     (and ffmpeg)
    python tools/voice/make_voice.py            # only clips that are missing
    python tools/voice/make_voice.py --all      # everything again
    python tools/voice/make_voice.py --all --only f,f2

The voice is MakHamTTS "Paradee" from PyThaiNLP (Apache-2.0), run on this computer. Each word is spoken from
its sounds and tone, not guessed from a whole sentence, and every tone is compared with the romanization in
the course before a clip is written: the run stops if they disagree. The other voices are the same speaker
with a lower or higher pitch and a different vocal-tract length, so learners do not tune in to one voice only.

A recording by a person replaces a clip: see import_recordings.py. Files listed in human.txt are never overwritten.
"""
import csv, json, os, re, subprocess, sys, unicodedata, warnings
from concurrent.futures import ThreadPoolExecutor
warnings.filterwarnings("ignore")
import numpy as np, pyworld
import index_js
from clear import clear
from pythainlp.corpus import thai_words
from pythainlp.tokenize import word_tokenize
from pythainlp.util import Trie
from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(ROOT, "audio", "th")
RATE = 24000
# The model's own voice speaks around 280 Hz, as high as a child, so no clip uses it as it is: "f" is brought down to
# about 215 Hz, an adult woman, and "f2" to about 185, an older one. Going lower costs clearness.
# [vocal tract length, pitch]: both as a share of the original speaker's. The pitch moves by a fixed ratio, so a low
# tone stays low and a high tone high in every voice.
VOICES = {"f": (0.96, 0.77), "m": (0.85, 0.47), "f2": (0.91, 0.66), "m2": (0.80, 0.40)}
MARK = {"mid": "→", "low": "↓", "falling": "↘", "high": "↑", "rising": "↗"}
NAME = {v: k for k, v in MARK.items()}

# Words the pronunciation dictionary gets wrong or splits badly: spoken from the course's romanization instead.
FROM_ROM = set("เกอ เดอ เตอ เขอ เฉอ เถอ เผอ เสอ เหอ เคอ ชอ เซอ เทอ เพอ เมอ แฮ กาก มาง มาม มาว กุง คอง เพง ตง ฆอ ฏอ ฒอ ณอ คลาส บางอย่าง โปรดทราบ คอร์ส เมฆมาก ประสบความสำเร็จ เงียบสนิท นม ไทย กบ แคร์รอต สุก วันพฤหัส ออสเตรเลีย ผิว สมัครงาน จบ อพาร์ตเมนต์ ฟิตเนส บาสเกตบอล อย่างไรก็ตาม ปกติ ภรรยา ชวน".split())
# People and birds in the practice exams.
NAMES = {"ลิน", "นีน่า", "นิดา", "ตะวัน", "นกแต้วแล้ว", "ลุงสิงห์"}
INIT = [("kh", "kʰ"), ("th", "tʰ"), ("ph", "pʰ"), ("ch", "ʨʰ"), ("dt", "t"), ("bp", "p"), ("ng", "ŋ"), ("j", "ʨ"), ("g", "k"), ("y", "j")]
VOWEL = [("uuea", "ɯa"), ("iia", "ia"), ("uua", "ua"), ("uue", "ɯː"), ("aae", "ɛː"), ("aaw", "ɔː"), ("ooe", "ɤː"), ("aa", "aː"), ("ii", "iː"), ("uu", "uː"), ("ee", "eː"), ("oo", "oː"),
         ("ue", "ɯ"), ("ae", "ɛ"), ("aw", "ɔ"), ("oe", "ɤ"), ("a", "a"), ("i", "i"), ("u", "u"), ("e", "e"), ("o", "o")]
FINAL = {"ng": "ŋ", "i": "j", "o": "w", "y": "j", "u": "w"}


def rom_tone(r):
    d = unicodedata.normalize("NFD", r)
    return next((n for c, n in (("\u0300", "low"), ("\u0302", "falling"), ("\u0301", "high"), ("\u030c", "rising")) if c in d), "mid")


def from_rom(rom):
    out = []
    for s in rom.split("-"):
        b = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
        m = re.match(r"(kh|th|ph|ch|dt|bp|ng|[bdfghjklmnprsty])?([lrw])?(.*)", b)
        a = dict(INIT).get(m[1], m[1]) or "ʔ"
        v, rest = next((ipa, m[3][len(r):]) for r, ipa in VOWEL if m[3].startswith(r))
        out.append(a + (m[2] or "") + v + FINAL.get(rest, rest) + MARK[rom_tone(s)])
    return ".".join(out)


# How long the breath of a first sound may be before the voice starts, in seconds; any other sound: 0.05.
ONSET = {"f": .17, "s": .19, "h": .12, "kʰ": .14, "tʰ": .13, "pʰ": .13, "ʨʰ": .17}


class Speech:
    """A clip taken apart once into pitch, colour and breath (WORLD), changed, and put together again once per voice.
    Doing it in one go keeps far more of the consonants than changing the finished sound several times over."""
    def __init__(self, x):
        self.x = x.astype(np.float64)
        self.f0, self.t = pyworld.harvest(self.x, RATE, f0_floor=110, f0_ceil=520, frame_period=5)
        self.sp = pyworld.cheaptrick(self.x, self.f0, self.t, RATE)
        self.ap = pyworld.d4c(self.x, self.f0, self.t, RATE)
        n = int(RATE * .005)
        e = np.array([np.sqrt(np.mean(self.x[max(0, i * n - n):i * n + n] ** 2) + 1e-12) for i in range(len(self.f0))])
        on = (self.f0 > 0) & (e > e.max() * 10 ** (-20 / 20))
        runs = [r for r in np.split(np.where(on)[0], np.where(np.diff(np.where(on)[0]) > 4)[0] + 1) if len(r) > 7]
        self.voiced = runs or [np.arange(len(self.f0))]
        self.e = e

    def cut(self, first):
        """From just before the first sound to just after the last: the model breathes in before it speaks."""
        a, b = self.voiced[0][0] * .005 - ONSET.get(first, .05), self.voiced[-1][-1] * .005 + .16
        late = np.where(self.e > self.e.max() * .05)[0]
        return max(0, a), min(len(self.x) / RATE, max(b, min(late[-1] * .005 + .03, b + .1)) if len(late) else b)

    def spoken(self, voice):
        tract, ratio = VOICES[voice]
        n = self.sp.shape[1]
        at = np.clip(np.arange(n) / tract, 0, n - 1)
        warp = lambda A: np.array([np.interp(at, np.arange(n), row) for row in A])
        return pyworld.synthesize(self.f0 * ratio, np.exp(warp(np.log(self.sp))), np.clip(warp(self.ap), 0, 1), RATE, 5)


# Citation shapes of the five tones, in semitones around the speaker's middle pitch. The model lets a mid tone
# droop at the end of a word, where it can pass for a falling tone, so one-syllable words are set to these.
# js/tones.js draws the same shapes.
SHAPE = {"mid": [0, 0, -.1, -.3, -.6, -.9, -1.3], "low": [-.8, -1.9, -2.8, -3.5, -4, -4.4, -4.8], "falling": [2, 3.2, 3.6, 2.8, .5, -2.2, -4.5],
         "high": [-.5, -.7, -.5, .3, 1.5, 2.8, 3.6], "rising": [-2.5, -3.6, -4.2, -3.8, -2, .8, 3]}


def set_tone(s, tone, middle=285):
    run = max(s.voiced, key=len)
    idx = np.arange(run[0], run[-1] + 1)
    s.f0[idx] = middle * 2 ** (np.interp(np.linspace(0, 1, len(idx)), np.linspace(0, 1, 7), SHAPE[tone]) / 12)


def hold_end(s, share, drop=1.4):
    """The last syllable is a mid tone: let it sink by `drop` semitones at most. `share` is its part of the word."""
    idx = np.where(s.f0 > 0)[0]
    if len(idx) < 12:
        return
    last = idx[idx >= idx[-1] - (idx[-1] - idx[0]) * share]
    if len(last) < 8:
        return
    base = float(np.median(s.f0[last[:max(4, len(last) // 3)]]))
    floor = base * 2 ** (-drop * np.linspace(0, 1, len(last)) / 12)
    s.f0[last] = np.clip(s.f0[last], floor, base * 2 ** (1.5 / 12))


def finish(x, a, b):
    x = clear(x, "th")
    x = x[int(a * RATE):int(b * RATE)].copy()
    n = int(.012 * RATE)
    if len(x) > 6 * n:
        x[:n] *= np.linspace(0, 1, n); x[-4 * n:] *= np.linspace(1, 0, 4 * n) ** 1.5
    return level(x)


def level(x):
    loud = np.abs(x)[np.abs(x) > 0.02]
    r = np.sqrt(np.mean(loud ** 2)) if len(loud) else 1
    x = x * min(0.19 / max(r, 1e-6), 0.95 / max(np.abs(x).max(), 1e-6))
    return np.concatenate([np.zeros(int(.04 * RATE), np.float32), x, np.zeros(int(.05 * RATE), np.float32)])


def main():
    items = [json.loads(l) for l in subprocess.run(["node", os.path.join(HERE, "list.js")], capture_output=True, check=True).stdout.decode("utf8").splitlines()]
    keys = json.loads(subprocess.run(["node", "-e", "require(process.argv[1]);const L=require(process.argv[2]);console.log(JSON.stringify(L.map(x=>VoiceKey.key(x.t))))", os.path.abspath(os.path.join(ROOT, "js/voicekey.js")), os.path.join(HERE, "list.js")], capture_output=True, check=True).stdout)
    assert len(set(keys)) == len(keys), "two texts share a file name"
    roms = {x["t"]: x["rom"] for x in items if x["rom"] and x["kind"] != "sent"}
    tts = MakHamTTSParadee()
    human = index_js.human()

    def sounds(w):
        if w in FROM_ROM and w in roms:
            return from_rom(roms[w])
        return tts._text_to_phonemes(w).strip()

    # Phrases of the practice exams with a word in them that the course does not know. "บอกว่า" would become "บอ กว่า".
    trie = Trie(set(thai_words()) | set(roms) | NAMES | {"บอกว่า"})
    def divide(t):
        out = [w for p in word_tokenize(t, engine="newmm", custom_dict=trie) for w in (["บอก", "ว่า"] if p == "บอกว่า" else [p]) if w.strip()]
        return [out[i - 1] if w == "ๆ" else w for i, w in enumerate(out)]  # "ๆ" says the word before it again

    wrong, jobs = [], []
    for x, k in zip(items, keys):
        ph = " ".join(w if w == "," else sounds(w) if w in roms or x["kind"] != "exam" else " ".join(sounds(p) for p in divide(w)) for w in x["words"])
        if x["rom"]:
            got = [NAME[c] for c in ph if c in NAME]
            want = [rom_tone(r) for r in re.split(r"[-\s]+", x["rom"]) if r]
            if got != want:
                wrong.append((x["t"], x["rom"], ph))
        jobs.append((x, k, ph))
    if wrong:
        for w in wrong: print("TONE", *w, sep=" | ")
        sys.exit(f"{len(wrong)} tones do not match the course")

    pool, made = ThreadPoolExecutor(4), 0
    for v in VOICES: os.makedirs(os.path.join(OUT, v), exist_ok=True)

    def write(x, path):
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", path], input=x.astype("<f4").tobytes(), check=True)

    todo = []
    only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else list(VOICES)
    part, parts = (int(n) for n in sys.argv[sys.argv.index("--shard") + 1].split("/")) if "--shard" in sys.argv else (0, 1)  # for running several at once
    for x, k, ph in jobs[part::parts]:
        need = [v for v in x["v"] if v in only and f"{v}/{k}" not in human and ("--all" in sys.argv or not os.path.exists(os.path.join(OUT, v, k + ".mp3")))]
        if not need: continue
        ids = [0] + [tts._vocab[c] for c in ph if c in tts._vocab] + [0]
        speed = 0.92 if x["kind"] in ("word", "letter", "number") else 0.9
        raw = Speech(tts._session.run(None, {"input_ids": np.array([ids], dtype=np.int64), "speed": np.array([speed], dtype=np.float32)})[0][0])
        tone = [NAME[c] for c in ph if c in NAME]
        if x["kind"] == "word" and len(tone) == 1:
            set_tone(raw, tone[0])
        elif x["kind"] in ("word", "number") and tone and tone[-1] == "mid":
            hold_end(raw, 1.15 / (len(tone) + .15))
        a, b = raw.cut(next((c for c in sorted(ONSET, key=len, reverse=True) if ph.startswith(c)), ""))
        for v in need:
            todo.append(pool.submit(write, finish(raw.spoken(v), a, b), os.path.join(OUT, v, k + ".mp3"))); made += 1
    for t in todo: t.result()

    if parts > 1:
        return print(made, "clips made; run once more without --shard for the index")
    with open(os.path.join(HERE, "script.csv"), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f); w.writerow(["file", "thai", "romanization", "kind"])
        for x, k, _ in jobs:
            for v in x["v"]: w.writerow([f"audio/th/{v}/{k}.mp3", x["t"], x["rom"] or "", x["kind"]])
    print(made, "clips made;", index_js.write())


if __name__ == "__main__":
    main()
