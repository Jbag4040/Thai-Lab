# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes speech clearer: used by make_voice.py and make_voice_en.py on every clip.

Computer voices are weak between about 2 and 8 kHz, where s, t, k, f, ch and the ends of words are told apart. That is
what sounds muffled, above all on a phone's speaker. eq() brings that range up to where it is in clear speech, lift()
raises the soft consonants toward the vowels, and hush() lowers the hiss between words.
"""
import numpy as np, scipy.signal as sg

RATE = 24000
# (Hz, dB). Each voice lacks something else; found by comparing spectra and by what a speech recognizer understood in noise.
CURVE = {"th": [(120, -5), (300, -4), (700, -.5), (1600, 3), (3000, 7.5), (5000, 9.5), (7000, 9), (9000, 5), (11000, 0)],
         "en-f": [(120, -5), (300, -3), (800, 1), (1800, 4), (3200, 6), (6000, 5), (9000, 2), (11000, 0)],
         "en-m": [(120, -5), (300, -3), (800, 1.5), (1800, 5), (3200, 6), (6000, 5), (9000, 4), (11000, 1)],
         "en-f2": [(120, -6), (300, -4), (700, 1), (1200, 6), (2200, 11), (3500, 8), (6000, 4), (9000, 1), (11000, 0)],
         "en-m2": [(120, -5), (300, -4), (700, 0), (1200, 4), (2200, 9), (4000, 9), (6000, 5), (9000, 3), (11000, 0)]}


def eq(x, points):
    f, d = zip(*points)
    h = sg.firwin2(513, np.r_[0, np.array(f) / (RATE / 2), 1], np.r_[10 ** (d[0] / 20), 10 ** (np.array(d) / 20), 10 ** (d[-1] / 20)])
    return sg.fftconvolve(x, h, "same")


def _smooth(x, ms):
    n = int(RATE * ms / 1000) | 1
    w = np.hanning(n + 2)[1:-1]
    return sg.fftconvolve(np.pad(x, n, mode="edge"), w / w.sum(), "same")[n:-n]


def _db(x, ms):
    return 10 * np.log10(np.maximum(_smooth(x * x, ms), 1e-12))


def lift(x, amount=.2, most=5, above=1800):
    high = sg.sosfiltfilt(sg.butter(2, above, "high", fs=RATE, output="sos"), x)
    e = _db(high, 12); top = np.percentile(e, 97)
    g = np.minimum(np.clip(top - e, 0, None) * amount, most) / (1 + np.exp(-(e - (top - 42)) / 3))  # real silence stays silent
    return x - high + high * 10 ** (_smooth(g, 10) / 20)


def hush(x, down=10):
    e = _db(x, 25); top = np.percentile(e, 95)
    return x * 10 ** (-down * (1 - np.clip(_smooth(np.clip((e - (top - 34)) / 8, 0, 1), 20), 0, 1)) / 20)


def clear(x, voice, amount=.2, most=5):
    x = np.asarray(x, np.float64)
    if len(x) < RATE // 20:
        return x.astype(np.float32)
    return hush(lift(eq(x, CURVE[voice]), amount, most)).astype(np.float32)
