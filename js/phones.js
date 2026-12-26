/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Listening to single sounds. Four things a microphone can measure about how a letter was said, for the sound drills
 * (js/drills.js): the puff of air before the voice starts, how long the voice lasts, whether there is voice at all, and
 * whether a word ends in a hiss. They are estimates; tests/phonetest.js runs them over the course's own clips. */
(function (g) {
  "use strict";
  const STEP = 0.0025; /* seconds between looks */
  /** Sound in steps of 2.5 ms: loudness in dB, share of high frequencies, and whether the voice is on. */
  function look(x, rate) {
    const hop = Math.round(rate * STEP), n = Math.floor(x.length / hop), db = new Float32Array(n), high = new Float32Array(n), low = new Float32Array(n), air = new Float32Array(n), voice = new Uint8Array(n);
    /* Low band (under about 1 kHz) carries the voice; what is left after taking differences carries hiss. */
    const a = Math.exp(-2 * Math.PI * 900 / rate);
    let y = 0, y2 = 0, last = 0;
    const lp = new Float32Array(x.length);
    for (let i = 0; i < x.length; i++) { y = (1 - a) * x[i] + a * y; y2 = (1 - a) * y + a * y2; lp[i] = y2; }
    for (let k = 0; k < n; k++) { let e = 0, d = 0, l = 0; for (let i = k * hop; i < (k + 1) * hop; i++) { e += x[i] * x[i]; const v = x[i] - last; last = x[i]; d += v * v; l += lp[i] * lp[i]; } db[k] = 10 * Math.log10(e / hop + 1e-10); low[k] = 10 * Math.log10(l / hop + 1e-10); high[k] = d / (e + 1e-9); air[k] = 10 * Math.log10(d / hop * (rate / 24000) * (rate / 24000) + 1e-10); }
    /* Voice: the low band repeats itself at the rate of a human voice. */
    const k2 = Math.max(1, Math.round(rate / 8000)), r = rate / k2, z = new Float32Array(Math.floor(lp.length / k2));
    for (let i = 0; i < z.length; i++) z[i] = lp[i * k2];
    const w = Math.round(r * 0.024), lo = Math.floor(r / 420), hi = Math.ceil(r / 75), top = Math.max(...low);
    for (let k = 0; k < n; k++) {
      if (low[k] < top - 17) continue;
      const c = Math.round(k * STEP * r), s = Math.max(0, c - (w >> 1));
      if (s + w + hi >= z.length) { voice[k] = k ? voice[k - 1] : 0; continue; }
      let best = 0;
      for (let lag = lo; lag <= hi; lag++) { let xy = 0, xx = 0, yy = 0; for (let i = s; i < s + w; i += 1) { const p = z[i], q = z[i + lag]; xy += p * q; xx += p * p; yy += q * q; } const v = xy / Math.sqrt(xx * yy + 1e-12); if (v > best) best = v; }
      voice[k] = best > 0.72 ? 1 : 0;
    }
    return { db, high, low, air, voice, n };
  }
  /** The first long stretch of voice, as [from, to] in steps, over gaps of up to 40 ms. */
  function stretch(L, least = 0.05) {
    const gap = Math.round(0.04 / STEP), min = Math.round(least / STEP);
    let from = -1, last = -1, best = null;
    for (let k = 0; k <= L.n; k++) {
      if (k < L.n && L.voice[k]) { if (from < 0) from = k; last = k; continue; }
      if (from >= 0 && (k === L.n || k - last > gap)) { if (last - from >= min && (!best || last - from > (best[1] - best[0]) * 1.5)) best = [from, last]; from = -1; }
    }
    return best;
  }
  const floor = (L) => { const s = Array.from(L.db).sort((a, b) => a - b); return s[Math.floor(s.length * 0.1)]; };
  const top = (L) => { const s = Array.from(L.db).sort((a, b) => a - b); return s[Math.floor(s.length * 0.97)]; };
  /** Milliseconds of air between the opening of the mouth and the voice, or null if there was no clear word.
   * `lead`: the word starts with a hiss that is not part of it, as "spin" does. */
  function air(x, rate, lead) {
    const L = look(x, rate), v = stretch(L);
    if (!v) return null;
    /* The puff is hiss, not voice: look back from the start of the voice for as long as the high frequencies stand out. */
    let on = v[0];
    const sure = (k) => { let m = 0; for (let i = k; i < k + 16; i++) m += L.voice[i] || 0; return m >= 15; };
    for (let k = v[0]; k < v[1] - 16; k++) if (sure(k)) { on = k; break; }
    const back = Math.round(0.2 / STEP), before = Array.from(L.air.slice(Math.max(0, on - back * 2), on)).sort((a, b) => a - b), still = before.length ? before[Math.floor(before.length * 0.2)] : -90, peak = Math.max(...L.air.slice(on, Math.min(L.n, on + 80)));
    /* The hiss in front of a closed mouth is no part of the puff: a dip and a rise ends it. */
    const loud = Math.max(still + 9, peak - 34), soft = (k) => { let v = 0, m = 0; for (let i = Math.max(0, k - 1); i <= Math.min(L.n - 1, k + 1); i++) { v += L.air[i]; m++; } return v / m; };
    let start = on, quiet = 0, most = -99, dip = 0, before_ = on;
    for (let k = on - 1; k >= 0 && on - k < back && quiet < 7; k--) {
      const v = soft(k);
      if (v > most) most = v;
      if (v > most - 7) { if (lead && dip < most - 8 && dip < v - 6) { start = before_; break; } before_ = k; } else dip = Math.min(dip, v);
      if (L.air[k] > loud) { start = k; quiet = 0; } else quiet++;
    }
    return Math.round((on - start) * STEP * 1000);
  }
  /** How long the voice lasted, in milliseconds. */
  function held(x, rate) { const L = look(x, rate), v = stretch(L); return v ? Math.round((v[1] - v[0]) * STEP * 1000) : null; }
  /** The part of what was said in which the throat was buzzing, 0 to 1. */
  function buzz(x, rate) { const L = look(x, rate), loud = Math.max(floor(L) + 8, top(L) - 25); let on = 0, all = 0; for (let k = 0; k < L.n; k++) if (L.db[k] > loud) { all++; if (L.voice[k]) on++; } return all * STEP < 0.15 ? null : on / all; }
  /** Milliseconds of hiss after the voice has stopped: the s in "rice", the f in "leaf". */
  function hiss(x, rate) {
    const L = look(x, rate), v = stretch(L);
    if (!v) return null;
    const loud = Math.max(floor(L) + 8, top(L) - 42), share = rate / 24000;
    let ms = 0, gap = 0;
    for (let k = v[1] - 8; k < L.n && gap < 40; k++) { if (L.db[k] > loud && L.high[k] * share * share > 0.35 && !L.voice[k]) { ms++; gap = 0; } else gap++; }
    return Math.round(ms * STEP * 1000);
  }
  g.Phones = { look, stretch, air, held, buzz, hiss };
})(typeof window !== "undefined" ? window : globalThis);
