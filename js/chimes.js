/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The short sounds for right and wrong answers and for finishing a lesson, made in the browser (no files).
 * They are struck-bar sounds, like the Thai xylophone (ranat). Right goes up and rings; wrong steps down and
 * is short and soft, so the two are easy to tell apart without the wrong one feeling like a telling-off.
 * Every note has energy above 500 Hz, because phone and laptop speakers hardly play anything lower. */
(function (g) {
  "use strict";
  /* [start in seconds, pitch in Hz, length, loudness] */
  const TUNES = {
    right: [[0, 783.99, 0.35, 0.8], [0.11, 1174.66, 0.7, 1]],
    wrong: [[0, 392, 0.26, 1], [0.17, 311.13, 0.42, 1]],
    done: [[0, 523.25, 0.4, 0.8], [0.12, 659.25, 0.4, 0.8], [0.24, 783.99, 0.4, 0.9], [0.36, 1046.5, 1.1, 1]],
  };
  /* Overtones of a struck bar: [times the pitch, loudness, how much sooner it dies away]. */
  const BRIGHT = [[1, 1, 1], [2, 0.22, 0.6], [3.93, 0.16, 0.3]];
  const WOODEN = [[1, 1, 1], [2, 0.75, 0.8], [3, 0.4, 0.5]];
  const LEVEL = 0.4;

  /* Put a tune on any audio context, starting at `when`. */
  function schedule(ctx, name, when, volume = 100) {
    const out = ctx.createGain(), safe = ctx.createDynamicsCompressor(); /* keeps the loudest setting from crackling */
    out.gain.value = LEVEL * Math.pow(volume / 100, 1.5);
    safe.threshold.value = -6; safe.ratio.value = 12; safe.attack.value = 0.002;
    out.connect(safe); safe.connect(ctx.destination);
    for (const [at, hz, length, loud] of TUNES[name]) for (const [times, amount, life] of name === "wrong" ? WOODEN : BRIGHT) {
      const osc = ctx.createOscillator(), env = ctx.createGain(), t = when + at, end = t + length * life;
      osc.frequency.value = hz * times;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(loud * amount, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(env); env.connect(out);
      osc.start(t); osc.stop(end + 0.02);
    }
  }

  let ctx = null;
  function play(name) {
    const volume = g.Sound ? g.Sound.get().chime : 100;
    if (!volume) return;
    try {
      ctx = ctx || new (g.AudioContext || g.webkitAudioContext)();
      /* The short delay keeps the first note from being cut off while the speaker wakes up. */
      const go = () => schedule(ctx, name, ctx.currentTime + 0.03, volume);
      /* Browsers pause audio when a tab has been in the background or a call came in. */
      if (ctx.state === "running") go(); else ctx.resume().then(go, () => {});
    } catch (e) { /* no audio on this device */ }
  }
  /* After a call or a long sleep an iPhone may never wake the old player: start with a new one. */
  if (g.Device) g.Device.onReturn(() => { if (ctx && ctx.state !== "running") { ctx.close().catch(() => {}); ctx = null; } });
  g.Chimes = { play, schedule, TUNES };
})(typeof window !== "undefined" ? window : globalThis);
