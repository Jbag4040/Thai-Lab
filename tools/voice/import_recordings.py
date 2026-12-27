# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Puts recordings made on the site's "Record your voice" page into the course, in place of the computer's clips.

    python tools/voice/import_recordings.py thai-lab-recordings.zip      (needs numpy and ffmpeg)

Each recording is trimmed to the word, brought to the same loudness as the other clips and saved as
audio/th/<f or m>/<key>.mp3. Its name goes into human.txt, so make_voice.py never overwrites it. The number in
sw.js goes up, so that learners who have the old clips on their device get the new ones.
Listen to a few before publishing: the script cannot tell whether the right word was said.
"""
import io, os, re, subprocess, sys, wave, zipfile
import numpy as np
import index_js

RATE = 24000


def tidy(x):
    """Cut the quiet before and after the voice, set the loudness, fade the edges."""
    x = x - x.mean()
    env = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, "same"))
    floor = np.percentile(env, 10)
    on = np.where(env > max(floor * 3, env.max() * 0.06))[0]
    if len(on) < RATE // 12: return None
    x = x[max(0, on[0] - int(.05 * RATE)):min(len(x), on[-1] + int(.12 * RATE))]
    loud = x[np.abs(x) > np.abs(x).max() * 0.05]
    if not len(loud): return None
    x = x * min(0.16 / np.sqrt(np.mean(loud ** 2)), 0.95 / np.abs(x).max())
    n = int(.012 * RATE); x[:n] *= np.linspace(0, 1, n); x[-3 * n:] *= np.linspace(1, 0, 3 * n)
    return np.concatenate([np.zeros(int(.03 * RATE)), x, np.zeros(int(.05 * RATE))]).astype("<f4")


def main():
    if len(sys.argv) != 2: sys.exit(__doc__)
    done, skipped = [], []
    with zipfile.ZipFile(sys.argv[1]) as z:
        for info in z.infolist():
            m = re.fullmatch(r"([fm])/([0-9a-z]{10})\.wav", info.filename)
            if not m or info.file_size > 2_000_000: continue
            with wave.open(io.BytesIO(z.read(info))) as w:
                if (w.getnchannels(), w.getsampwidth(), w.getframerate()) != (1, 2, RATE): skipped.append(info.filename); continue
                x = tidy(np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768)
            if x is None or len(x) > 5 * RATE: skipped.append(info.filename); continue
            path = os.path.join(index_js.OUT, m[1], m[2] + ".mp3")
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", path], input=x.tobytes(), check=True)
            done.append(f"{m[1]}/{m[2]}")
    if not done: sys.exit("No usable recordings in that file.")
    names = sorted(index_js.human() | set(done))
    with open(index_js.HUMAN, "w", encoding="utf8", newline="\n") as f: f.write("\n".join(names) + "\n")
    print(index_js.write())
    for name in ("sw.js", "js/app.js"):  # both must say the same
        file = os.path.join(index_js.ROOT, name); s = open(file, encoding="utf8").read()
        s = re.sub(r'thailab-audio-(\d+)', lambda m: f"thailab-audio-{int(m[1]) + 1}", s)
        with open(file, "w", encoding="utf8", newline="\n") as f: f.write(s)
    print(len(done), "recordings in place.", f"Left out, too quiet or too long: {', '.join(skipped)}" if skipped else "")


if __name__ == "__main__":
    main()
