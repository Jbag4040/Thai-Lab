# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes the Thai voice clips in audio/th/ from the texts listed by list.js.

    pip install pythaitts onnxruntime praat-parselmouth numpy     (and ffmpeg)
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
import numpy as np, parselmouth
from parselmouth.praat import call
import index_js
from pythainlp.corpus import thai_words
from pythainlp.tokenize import word_tokenize
from pythainlp.util import Trie
from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(ROOT, "audio", "th")
RATE = 24000
# The model's own voice speaks around 280 Hz, as high as a child, so no clip uses it as it is: "f" is brought down to
# about 205 Hz, an adult woman, and "f2" to about 175, an older one.
# [vocal tract length, pitch]: both as a share of the original speaker's. The pitch moves by a fixed ratio, so a low
# tone stays low and a high tone high in every voice.
VOICES = {"f": (0.93, 0.72), "m": (0.84, 0.45), "f2": (0.88, 0.62), "m2": (0.79, 0.38)}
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


def silence_cut(x):
    env = np.convolve(np.abs(x), np.ones(240) / 240, "same")
    on = np.where(env > max(0.006, env.max() * 0.035))[0]
    if not len(on):
        return x
    a, b = max(0, on[0] - int(.03 * RATE)), min(len(x), on[-1] + int(.07 * RATE))
    x = x[a:b].copy()
    n = int(.012 * RATE)
    x[:n] *= np.linspace(0, 1, n); x[-3 * n:] *= np.linspace(1, 0, 3 * n)
    return x


def as_voice(x, v):
    if not VOICES[v]:
        return x
    tract, ratio = VOICES[v]
    s = parselmouth.Sound(x.astype(np.float64), RATE)
    own = call(s.to_pitch_ac(pitch_floor=120, pitch_ceiling=500), "Get quantile", 0, 0, 0.5, "Hertz")
    if not own > 0: own = 285
    return call(s, "Change gender", 120, 500, tract, own * ratio, 1.0, 1.0).values[0].astype(np.float32)


# Citation shapes of the five tones, in semitones around the speaker's middle pitch. The model lets a mid tone
# droop at the end of a word, where it can pass for a falling tone, so one-syllable words are set to these.
# js/tones.js draws the same shapes.
SHAPE = {"mid": [0, 0, -.1, -.3, -.6, -.9, -1.3], "low": [-.8, -1.9, -2.8, -3.5, -4, -4.4, -4.8], "falling": [2, 3.2, 3.6, 2.8, .5, -2.2, -4.5],
         "high": [-.5, -.7, -.5, .3, 1.5, 2.8, 3.6], "rising": [-2.5, -3.6, -4.2, -3.8, -2, .8, 3]}


def set_tone(x, tone, middle=285):
    snd = parselmouth.Sound(x.astype(np.float64), RATE)
    f = snd.to_pitch_ac(time_step=.005, pitch_floor=110, pitch_ceiling=600).selected_array["frequency"]
    idx = np.where(f > 0)[0]
    if len(idx) < 8:
        return x
    run = max(np.split(idx, np.where(np.diff(idx) > 4)[0] + 1), key=len)
    dt = snd.get_total_duration() / max(1, len(f))
    a, b = run[0] * dt, (run[-1] + 1) * dt
    man = call(snd, "To Manipulation", .005, 110, 600)
    tier = call(man, "Extract pitch tier")
    call(tier, "Remove points between", 0, snd.get_total_duration())
    for t in np.linspace(0, 1, 25):
        call(tier, "Add point", a + (b - a) * t, middle * 2 ** (np.interp(t, np.linspace(0, 1, 7), SHAPE[tone]) / 12))
    call([man, tier], "Replace pitch tier")
    return call(man, "Get resynthesis (overlap-add)").values[0].astype(np.float32)


def hold_end(x, share, drop=1.4):
    """The last syllable is a mid tone: let it sink by `drop` semitones at most. `share` is its part of the word."""
    snd = parselmouth.Sound(x.astype(np.float64), RATE)
    pitch = snd.to_pitch_ac(time_step=.005, pitch_floor=110, pitch_ceiling=600)
    f, t = pitch.selected_array["frequency"], pitch.xs()
    idx = np.where(f > 0)[0]
    if len(idx) < 12:
        return x
    start = t[idx[-1]] - (t[idx[-1]] - t[idx[0]]) * share
    last = [i for i in idx if t[i] >= start]
    if len(last) < 8:
        return x
    base = float(np.median(f[last[:max(4, len(last) // 3)]]))
    man = call(snd, "To Manipulation", .005, 110, 600)
    tier = call(man, "Extract pitch tier")
    call(tier, "Remove points between", t[last[0]], snd.get_total_duration())
    for k, i in enumerate(last[::2]):
        floor = base * 2 ** (-drop * (2 * k / len(last)) / 12)
        call(tier, "Add point", t[i], float(np.clip(f[i], floor, base * 2 ** (1.5 / 12))))
    call([man, tier], "Replace pitch tier")
    return call(man, "Get resynthesis (overlap-add)").values[0].astype(np.float32)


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
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "40k", "-map_metadata", "-1", path], input=x.astype("<f4").tobytes(), check=True)

    todo = []
    only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else list(VOICES)
    for x, k, ph in jobs:
        need = [v for v in x["v"] if v in only and f"{v}/{k}" not in human and ("--all" in sys.argv or not os.path.exists(os.path.join(OUT, v, k + ".mp3")))]
        if not need: continue
        ids = [0] + [tts._vocab[c] for c in ph if c in tts._vocab] + [0]
        speed = 0.92 if x["kind"] in ("word", "letter", "number") else 0.9
        raw = silence_cut(tts._session.run(None, {"input_ids": np.array([ids], dtype=np.int64), "speed": np.array([speed], dtype=np.float32)})[0][0])
        tone = [NAME[c] for c in ph if c in NAME]
        if x["kind"] == "word" and len(tone) == 1:
            raw = set_tone(raw, tone[0])
        elif x["kind"] in ("word", "number") and tone and tone[-1] == "mid":
            raw = hold_end(raw, 1.15 / (len(tone) + .15))
        for v in need:
            todo.append(pool.submit(write, level(as_voice(raw, v)), os.path.join(OUT, v, k + ".mp3"))); made += 1
    for t in todo: t.result()

    with open(os.path.join(HERE, "script.csv"), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f); w.writerow(["file", "thai", "romanization", "kind"])
        for x, k, _ in jobs:
            for v in x["v"]: w.writerow([f"audio/th/{v}/{k}.mp3", x["t"], x["rom"] or "", x["kind"]])
    print(made, "clips made;", index_js.write())


if __name__ == "__main__":
    main()
