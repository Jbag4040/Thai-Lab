/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* How loud things are, and how well the microphone hears.
 *
 * Playing: a voice clip sits about 18 dB under full scale, which is quiet on a phone or laptop. Before a clip is
 * played it is raised to one even level, with a limiter so that it never distorts. That works on iPhones too, where a
 * page cannot change the volume of a player. The learner's choice moves that level up or down.
 *
 * Listening: what counts as a voice is judged against the room, not against a fixed loudness, so somebody speaking
 * normally at arm's length is heard. These choices belong to the device, not to the learner, and are not synced. */
(function (g) {
  "use strict";
  const KEY = "thailab.sound", DEFAULT = { voice: 100, chime: 100, mic: "normal" };
  let now = null;
  function get() {
    if (!now) { let old = null; try { old = JSON.parse(g.localStorage.getItem(KEY)); } catch (e) { /* none, or not allowed */ } now = Object.assign({}, DEFAULT, old); }
    return now;
  }
  function set(k, v) { get()[k] = v; try { g.localStorage.setItem(KEY, JSON.stringify(now)); } catch (e) { /* private mode */ } }

  /* ── playing ── */
  /** The level speech is brought to, in dB under full scale: 100 is -11, 150 is -6, 50 is about -18. */
  const target = (volume) => (volume > 100 ? -11 + (volume - 100) / 10 : -11 + 25 * Math.log10(Math.max(1, volume) / 100));
  /* How loud the voice is, without the pauses. */
  function speechLevel(x, rate) {
    const n = Math.round(rate * 0.02), e = [];
    for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let j = i; j < i + n; j++) s += x[j] * x[j]; e.push(s / n); }
    const top = e.reduce((a, b) => Math.max(a, b), 0), on = e.filter((v) => v > top * 0.01);
    return on.length ? Math.sqrt(on.reduce((a, b) => a + b, 0) / on.length) : 0;
  }
  /** The same sound at the level for `volume` (0 to 150). Peaks are eased down, never cut off. */
  function level(x, rate, volume = 100) {
    const out = new Float32Array(x.length), from = speechLevel(x, rate);
    if (!volume || from < 1e-5) return out;
    const gain = Math.min(220, Math.pow(10, target(volume) / 20) / from), TOP = 0.94, ahead = Math.round(rate * 0.004), back = Math.exp(-1 / (rate * 0.06));
    /* The limiter looks 4 ms ahead, so it is already down when the peak comes, and lets go slowly. */
    const need = new Float32Array(x.length + ahead).fill(1);
    for (let i = 0; i < x.length; i++) { const p = Math.abs(x[i]) * gain; if (p > TOP) need[i] = TOP / p; }
    let low = 1, hold = 1;
    const queue = []; /* places of the lowest values within the look-ahead */
    for (let j = 0; j < ahead; j++) { while (queue.length && need[queue[queue.length - 1]] >= need[j]) queue.pop(); queue.push(j); }
    for (let i = 0; i < x.length; i++) {
      const j = i + ahead;
      while (queue.length && need[queue[queue.length - 1]] >= need[j]) queue.pop();
      queue.push(j);
      while (queue[0] < i) queue.shift();
      low = need[queue[0]];
      hold = low < hold ? hold + (low - hold) * 0.06 : 1 - (1 - hold) * back;
      const y = x[i] * gain * Math.min(hold, need[i]);
      out[i] = y;
    }
    return out;
  }
  function wav(samples, rate) {
    const b = new DataView(new ArrayBuffer(44 + samples.length * 2)), put = (at, s) => [...s].forEach((c, i) => b.setUint8(at + i, c.charCodeAt(0)));
    put(0, "RIFF"); b.setUint32(4, 36 + samples.length * 2, true); put(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); put(36, "data"); b.setUint32(40, samples.length * 2, true);
    for (let i = 0; i < samples.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, samples[i])) * 32767, true);
    return new Uint8Array(b.buffer);
  }
  /** A clip as fetched, to a clip at the chosen level. If this browser cannot take it apart, it is played as it is. */
  async function louder(blob, volume = get().voice) {
    try {
      const O = g.OfflineAudioContext || g.webkitOfflineAudioContext, a = await new O(1, 1, 24000).decodeAudioData(await blob.arrayBuffer());
      return new Blob([wav(level(a.getChannelData(0), a.sampleRate, volume), a.sampleRate)], { type: "audio/wav" });
    } catch (e) { return blob; }
  }

  /* ── the microphone ── */
  const SENSE = { low: 0.5, normal: 1, high: 2.5 };
  const sense = () => SENSE[get().mic] || 1;
  let ctx = null, stream = null, plain = false;
  const phone = () => g.matchMedia && g.matchMedia("(pointer: coarse)").matches;
  /* Safari hands over a far quieter signal when its own voice processing is off. */
  const safari = () => /^((?!chrome|chromium|android|crios|edg).)*safari/i.test(navigator.userAgent);
  /** `even`: false for a recording that will be measured. The browser's own volume control turns a breath before a word up
   * until it is as loud as the word. */
  async function open(even = true) {
    if (stream && plain === even) close();
    plain = !even;
    if (!navigator.mediaDevices || !g.MediaRecorder) throw new Error("none");
    ctx = ctx || new (g.AudioContext || g.webkitAudioContext)();
    if (ctx.state !== "running") await ctx.resume();
    if (!stream || !stream.active) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: safari(), noiseSuppression: false, autoGainControl: even } });
    return stream;
  }
  if (g.Device) g.Device.onReturn(() => { if (ctx && !stream && ctx.state !== "running") { ctx.close().catch(() => {}); ctx = null; } });
  const close = () => { if (stream) { stream.getTracks().forEach((k) => k.stop()); stream = null; } };
  const loudness = (buf) => { let e = 0; for (let i = 0; i < buf.length; i++) e += buf[i] * buf[i]; return Math.sqrt(e / buf.length); };
  /** 0 to 100 for a level meter: 100 is a strong voice, 0 a silent room. */
  const meter = (rms) => Math.round(Math.max(0, Math.min(100, (20 * Math.log10(rms + 1e-6) + 62) * 2.2)));
  /** Record one thing said. Waits up to `patience` seconds for the voice to begin, then goes on until it has stopped,
   * or for `max` seconds. live(pitches so far, level 0 to 100). ready() is called when it is really listening. */
  async function record(max, { live, ready, patience = 5, even = true } = {}) {
    const s = await open(even), node = ctx.createMediaStreamSource(s), an = ctx.createAnalyser();
    an.fftSize = 2048; node.connect(an);
    const rec = new MediaRecorder(s), bits = [], buf = new Float32Array(2048), seen = [], rooms = [];
    rec.ondataavailable = (e) => bits.push(e.data);
    const over = new Promise((r) => { rec.onstop = r; });
    rec.start();
    if (ready) ready();
    const from = performance.now();
    let first = 0, last = 0, count = 0, top = 0;
    await new Promise((done) => {
      const tick = setInterval(() => {
        const t = (performance.now() - from) / 1000;
        an.getFloatTimeDomainData(buf);
        const rms = loudness(buf);
        if (rms > 0) rooms.push(rms);
        top = Math.max(top, rms);
        /* Every third sample is enough to draw with, and much less work. */
        const f = g.Tones.pitch(buf.filter((_, i) => i % 3 === 0), ctx.sampleRate / 3, 70, 520, g.Tones.gate(rooms, sense()));
        seen.push([t, f]);
        if (f) { first = first || t; last = t; count++; }
        if (live) live(seen, meter(rms));
        if (count > 6 ? t - last > 0.65 || t - first > max : t > Math.max(max, patience)) { clearInterval(tick); done(); }
      }, 25);
    });
    rec.stop(); await over; node.disconnect();
    if (phone()) close(); /* with the microphone open, phones play everything through the quiet earpiece */
    const a = await ctx.decodeAudioData(await new Blob(bits, { type: rec.mimeType || "audio/webm" }).arrayBuffer()), x = a.getChannelData(0);
    return { url: URL.createObjectURL(new Blob([wav(level(x, a.sampleRate, Math.max(100, get().voice)), a.sampleRate)], { type: "audio/wav" })), list: g.Tones.track(x, a.sampleRate, sense()), level: meter(top), samples: x, rate: a.sampleRate };
  }
  /** From "voice or not" at even steps: how long was spoken, and the longest pause between two stretches of speech.
   * Gaps under a third of a second are part of speaking. */
  function flow(voice, step) {
    const first = voice.indexOf(true), last = voice.lastIndexOf(true), short = Math.round(0.35 / step);
    if (first < 0) return { spoke: 0, pause: 0, pauses: 0 };
    let spoke = 0, pause = 0, pauses = 0, gap = 0;
    for (let i = first; i <= last; i++) {
      if (!voice[i]) { gap++; continue; }
      if (gap > short) { pause = Math.max(pause, gap * step); if (gap * step >= 1) pauses++; } else spoke += gap * step;
      gap = 0; spoke += step;
    }
    return { spoke: Math.round(spoke), pause: Math.round(pause * 10) / 10, pauses };
  }
  /** Record someone telling a story: goes on through pauses until stop() or `max` seconds.
   * Gives { stop, done }, done resolving to { url, spoke, pause, pauses }. live(level) moves the meter. */
  async function telling(max, live) {
    const s = await open(), node = ctx.createMediaStreamSource(s), an = ctx.createAnalyser(), rec = new MediaRecorder(s), bits = [], buf = new Float32Array(2048), levels = [], STEP = 0.05;
    an.fftSize = 2048; node.connect(an);
    rec.ondataavailable = (e) => bits.push(e.data);
    const over = new Promise((r) => { rec.onstop = r; });
    rec.start();
    const stop = () => { if (rec.state === "recording") rec.stop(); };
    const tick = setInterval(() => { an.getFloatTimeDomainData(buf); const l = loudness(buf); levels.push(l); if (live) live(meter(l)); }, STEP * 1000), limit = setTimeout(stop, max * 1000);
    return { stop, done: over.then(() => {
      clearInterval(tick); clearTimeout(limit); node.disconnect(); if (phone()) close();
      const gate = Math.max(g.Tones.gate(levels.filter((x) => x > 0), sense()) * 1.6, 0.0015);
      return Object.assign({ url: URL.createObjectURL(new Blob(bits, { type: rec.mimeType || "audio/webm" })) }, flow(levels.map((l) => l > gate), STEP));
    }) };
  }
  /** For the browser's speech service: the microphone made louder, where the browser lets a page do that (Chrome and
   * Edge on a computer, from version 135). Otherwise null, and the service opens the microphone itself. */
  async function boosted() {
    const ua = navigator.userAgentData, v = ua && !ua.mobile && Number((ua.brands.find((b) => /Chromium/.test(b.brand)) || {}).version);
    if (!(v >= 135)) return null;
    try {
      const s = await open(), node = ctx.createMediaStreamSource(s), gain = ctx.createGain(), even = ctx.createDynamicsCompressor(), out = ctx.createMediaStreamDestination();
      gain.gain.value = 3 * sense(); even.threshold.value = -20; even.ratio.value = 12; even.attack.value = 0.003; even.release.value = 0.2;
      node.connect(gain); gain.connect(even); even.connect(out);
      return { track: out.stream.getAudioTracks()[0], end: () => { node.disconnect(); close(); } };
    } catch (e) { return null; }
  }
  g.Sound = { get, set, level, speechLevel, target, wav, louder, open, close, record, telling, flow, boosted, meter };
})(typeof window !== "undefined" ? window : globalThis);
