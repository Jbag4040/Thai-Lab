/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The melody line: every Thai word drawn as the tune it is said to. One shape and one color for each tone, used
 * everywhere in the site. Also the listening half of the voice studio: finding the pitch of a voice and telling
 * which tone it was closest to. Drawing returns SVG text; the rest is arithmetic. tests/tonestest.js runs it. */
(function (g) {
  "use strict";
  const { Thai } = g;
  const ORDER = ["mid", "low", "falling", "high", "rising"];
  /* Semitones around the speaker's middle pitch. tools/voice/make_voice.py gives one-syllable words these shapes. */
  const SHAPE = { mid: [0, 0, -0.1, -0.3, -0.6, -0.9, -1.3], low: [-0.8, -1.9, -2.8, -3.5, -4, -4.4, -4.8], falling: [2, 3.2, 3.6, 2.8, 0.5, -2.2, -4.5], high: [-0.5, -0.7, -0.5, 0.3, 1.5, 2.8, 3.6], rising: [-2.5, -3.6, -4.2, -3.8, -2, 0.8, 3] };
  const syllables = (rom) => String(rom).split(/[-\s]+/).filter(Boolean).map((s) => ({ s, tone: Thai.romTone(s), long: /aa|ii|uu|ee|oo|uea|iia|aaw|ooe/.test(s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")) }));
  const pattern = (rom) => syllables(rom).map((x) => x.tone).join(" ");
  const TOP = 5, BOTTOM = -6;
  const smooth = (pts) => {
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b, c, e] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]];
      d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
    }
    return d;
  };
  /** The melody of a romanized word as SVG. `tones` can be given instead, as "low mid". */
  function draw(rom, { height = 56, unit = 30, labels = false, tones = null, small = false } = {}) {
    const syl = tones ? tones.split(" ").map((tone) => ({ s: "", tone, long: true })) : syllables(rom);
    const gap = 8, widths = syl.map((x) => Math.max(labels ? x.s.length * 9.5 : 0, unit * (x.long ? 1.5 : 1))), pad = 6;
    const width = widths.reduce((a, b) => a + b, 0) + gap * (syl.length - 1) + pad * 2;
    const y = (st) => pad + (TOP - st) / (TOP - BOTTOM) * (height - pad * 2);
    let x = pad, out = "", text = "";
    syl.forEach((sy, i) => {
      const w = widths[i], pts = SHAPE[sy.tone].map((st, k, all) => [x + w * k / (all.length - 1), y(st)]);
      out += `<path class="ml t-${sy.tone}" pathLength="1" d="${smooth(pts)}"/>`;
      if (labels) text += `<text class="t-${sy.tone}" x="${(x + w / 2).toFixed(1)}" y="${height + 17}" text-anchor="middle">${sy.s}</text>`;
      x += w + gap;
    });
    const h = height + (labels ? 24 : 0), staff = small ? "" : [3.5, 0, -3.5].map((st) => `<line class="staff" x1="0" x2="${width.toFixed(1)}" y1="${y(st).toFixed(1)}" y2="${y(st).toFixed(1)}"/>`).join("");
    return `<svg class="melody" viewBox="0 0 ${width.toFixed(1)} ${h}" width="${width.toFixed(0)}" height="${h}" aria-hidden="true">${staff}${out}${text}<line class="head" x1="0" x2="0" y1="2" y2="${height - 2}"/></svg>`;
  }

  /* ── hearing a voice ── */
  /** The loudness below which nothing is taken for a voice, from the loudness of each moment so far: a little above the
   * room's own noise. Never more than 0.008, a voice close to the microphone; a normal one across a desk is a tenth of
   * that. `sense` above 1 listens more keenly. */
  function gate(levels, sense = 1) {
    if (levels.length < 6) return 0.008 / Math.max(1, sense);
    const s = levels.slice().sort((a, b) => a - b), room = s[Math.floor(s.length * 0.15)], top = s[Math.floor(s.length * 0.97)];
    return Math.min(0.008, Math.max(0.0006, room * 2, top * 0.04)) / sense;
  }
  /** Pitch of one short stretch of sound in Hz, or 0 for silence and noise (McLeod's method). */
  function pitch(buf, rate, lo = 70, hi = 520, quiet = 0.008) {
    const n = buf.length, half = n >> 1, from = Math.max(2, Math.floor(rate / hi)), to = Math.min(half, Math.ceil(rate / lo));
    let e = 0;
    for (let i = 0; i < n; i++) e += buf[i] * buf[i];
    if (Math.sqrt(e / n) < quiet) return 0;
    const nsdf = new Float32Array(to + 2);
    for (let lag = from - 1; lag <= to; lag++) {
      let ac = 0, m = 0;
      for (let i = 0; i < half; i++) { const a = buf[i], b = buf[i + lag]; ac += a * b; m += a * a + b * b; }
      nsdf[lag] = m ? 2 * ac / m : 0;
    }
    let best = 0;
    const peaks = [];
    for (let lag = from; lag < to; lag++) if (nsdf[lag] > 0.3 && nsdf[lag] >= nsdf[lag - 1] && nsdf[lag] > nsdf[lag + 1]) { peaks.push(lag); best = Math.max(best, nsdf[lag]); }
    if (best < 0.72) return 0;
    const lag = peaks.find((p) => nsdf[p] >= best * 0.88);
    const [a, b, c] = [nsdf[lag - 1], nsdf[lag], nsdf[lag + 1]], shift = (a - c) / (2 * (a - 2 * b + c) || 1);
    return rate / (lag + (Math.abs(shift) < 1 ? shift : 0));
  }
  /** A whole recording to a list of [seconds, Hz], without the odd jumps of an octave. */
  function track(samples, rate, sense = 1, step = 0.01) {
    /* 11 kHz is plenty for a voice's pitch and much faster to search. */
    const k = Math.max(1, Math.round(rate / 11025)), x = new Float32Array(Math.floor(samples.length / k));
    for (let i = 0; i < x.length; i++) { let s = 0; for (let j = 0; j < k; j++) s += samples[i * k + j]; x[i] = s / k; }
    const r = rate / k, size = Math.round(r * 0.046), out = [], levels = [];
    for (let i = 0; i + size < x.length; i += size) { let e = 0; for (let j = i; j < i + size; j++) e += x[j] * x[j]; levels.push(Math.sqrt(e / size)); }
    const quiet = gate(levels.filter((v) => v > 0), sense);
    for (let i = 0; i + size < x.length; i += Math.round(r * step)) out.push([(i + size / 2) / r, pitch(x.subarray(i, i + size), r, 70, 520, quiet)]);
    return tidy(out);
  }
  function tidy(list) {
    const on = list.filter((p) => p[1] > 0).map((p) => p[1]).sort((a, b) => a - b);
    if (!on.length) return list;
    const mid = on[on.length >> 1];
    const fixed = list.map(([t, f]) => { if (!f) return [t, 0]; while (f > mid * 1.75) f /= 2; while (f < mid / 1.9) f *= 2; return [t, f]; });
    return fixed.map(([t, f], i) => { if (!f) return [t, 0]; const near = fixed.slice(Math.max(0, i - 4), i + 5).filter((p) => p[1]).map((p) => p[1]).sort((a, b) => a - b); return [t, near[near.length >> 1]]; });
  }
  /** The longest voiced stretch, bridging gaps of up to `bridge` seconds, as semitones above `ref` Hz. */
  function voiced(list, bridge = 0.06) {
    let best = [], run = [];
    for (const p of list) {
      if (!p[1]) continue;
      if (run.length && p[0] - run[run.length - 1][0] > bridge) { if (run.length > best.length) best = run; run = []; }
      run.push(p);
    }
    return run.length > best.length ? run : best;
  }
  /* A voice starting or stopping gives a few false readings; drop them from both ends, up to a quarter of the run. */
  function ends(run) {
    let a = 0, b = run.length;
    const most = Math.floor(run.length / 4), mid = (list) => median(list.map((p) => p[1]));
    while (a < most && Math.abs(semis(run[a][1], mid(run.slice(a + 1, a + 6)))) > 1.3) a++;
    while (run.length - b < most && Math.abs(semis(run[b - 1][1], mid(run.slice(b - 6, b - 1)))) > 1.3) b--;
    return run.slice(a, b);
  }
  const semis = (hz, ref) => 12 * Math.log2(hz / ref);
  const median = (a) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
  /* `n` evenly spaced values from a contour. */
  const sample = (ys, n) => Array.from({ length: n }, (_, i) => { const at = i * (ys.length - 1) / (n - 1), k = Math.floor(at), f = at - k; return ys[k] + (k + 1 < ys.length ? (ys[k + 1] - ys[k]) * f : 0); });
  const N = 13, LIKE = Object.fromEntries(ORDER.map((k) => [k, sample(SHAPE[k], N)]));
  /** Which tone one spoken syllable was closest to.
   * `ref` is the speaker's middle pitch in Hz, if known: it is what separates a low tone from a mid one.
   * Returns { tone, fit: { mid: 0..1, … }, line: the contour in semitones } or null if there was no clear voice. */
  function classify(list, ref) {
    let run = voiced(list);
    if (run.length < 9) return null;
    run = ends(run);
    const cut = run.slice(Math.floor(run.length * 0.06), Math.ceil(run.length * 0.94)).map((p) => p[1]);
    const own = median(cut), line = sample(cut.map((f) => semis(f, ref || own)), N);
    const fit = {};
    let tone = null, low = Infinity;
    for (const k of ORDER) {
      /* The best match over small moves up or down and narrower or wider voices; each costs a little. */
      let err = Infinity;
      for (const wide of [0.6, 0.8, 1, 1.25, 1.5]) for (let off = -5; off <= 5; off += 0.5) {
        const free = ref ? 1.2 : 3, cost = Math.max(0, Math.abs(off) - free) * 0.7 + Math.abs(off) * (ref ? 0.12 : 0.03) + Math.abs(Math.log2(wide)) * 0.5;
        let e = 0;
        for (let i = 0; i < N; i++) { const d = line[i] - (LIKE[k][i] * wide + off); e += d * d; }
        err = Math.min(err, Math.sqrt(e / N) + cost);
      }
      fit[k] = Math.exp(-err / 1.6);
      if (err < low) { low = err; tone = k; }
    }
    return { tone, fit, line, middle: own };
  }
  /** How alike two contours are, 0 to 1, whatever the speakers' pitch: for words and sentences. */
  function alike(a, b, n = 40) {
    const get = (l) => { let on = l.filter((p) => p[1]); if (on.length > 12) on = ends(on); if (on.length < 8) return null; const m = median(on.map((p) => p[1])); return sample(on.map((p) => semis(p[1], m)), n); };
    const x = get(a), y = get(b);
    if (!x || !y) return null;
    const mean = (v) => v.reduce((s, q) => s + q, 0) / v.length, mx = mean(x), my = mean(y);
    /* Allow the timing to be a little early or late. */
    let best = -1;
    for (let lag = -4; lag <= 4; lag++) {
      let xy = 0, xx = 0, yy = 0;
      for (let i = 0; i < n; i++) { const j = i + lag; if (j < 0 || j >= n) continue; const p = x[i] - mx, q = y[j] - my; xy += p * q; xx += p * p; yy += q * q; }
      best = Math.max(best, xy / (Math.sqrt(xx * yy) || 1) - Math.abs(lag) * 0.015);
    }
    return Math.max(0, Math.min(1, best));
  }
  g.Tones = { ORDER, SHAPE, syllables, pattern, draw, gate, pitch, track, voiced, ends, classify, alike, semis, median, sample };
})(typeof window !== "undefined" ? window : globalThis);
