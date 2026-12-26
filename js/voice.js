/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Everything that is spoken. Both languages come from clips (audio/th/ and audio/en/, listed in js/data/voices.js and
 * voices-en.js), so they sound the same on every device. A text with no clip of its own, such as a number or an AI
 * answer, is put together from clips where that sounds right, and only then left to the device's own voice. */
(function (g) {
  "use strict";
  const { VoiceKey, Langs } = g;
  const HERE = (document.currentScript && document.currentScript.src) || location.href, BASE = new URL("../audio/", HERE).href;
  const read = (list) => Object.fromEntries(Object.entries(list || {}).map(([v, all]) => { const s = new Set(); for (let i = 0; i < all.length; i += 10) s.add(all.slice(i, i + 10)); return [v, s]; }));
  const clips = Object.fromEntries(Langs.all().map((p) => [p.id, read(p.clips)]));
  const people = read(g.HUMAN); /* Thai clips recorded by a person: used before the computer's (tools/voice/import_recordings.py) */
    const synth = g.speechSynthesis;
  /* One player for everything: phones allow sound only from a player the learner's own tap has started. */
  const player = new Audio();
  player.preload = "auto";
  if ("preservesPitch" in player) player.preservesPitch = true; /* slower, never lower: pitch is meaning in Thai */
  const blobs = new Map(), listeners = new Set();
  let job = 0;

  const langOf = (text) => (asked || Langs.of(text).id);
  let asked = null; /* the language of what is being said, when the caller knows it */
  /** The clip for a text: [voice, key, language], the voice asked for if it exists. */
  function clip(text, who) {
    const k = VoiceKey.key(text), lang = langOf(text), have = clips[lang] || {};
    const person = lang === "th" ? Object.keys(people).find((v) => people[v].has(k)) : null;
    for (const v of [who, person, VoiceKey.voiceOf(text), "f", "m"]) if (v && have[v] && have[v].has(k)) return [v, k, lang];
    return null;
  }
  const voicesOf = (text) => { const k = VoiceKey.key(text), have = clips[langOf(text)] || {}; return Object.keys(have).filter((v) => have[v].has(k)); };
  /* English numbers are said in the pieces a person would pause at: "forty-two thousand", "three hundred", "ten". */
  const NUMBER = /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)$/;
  function piecesEn(text, who) {
    const parts = VoiceKey.parts(text);
    if (parts.length > 1) { const all = parts.map((p) => clip(p, who)); return all.every(Boolean) ? all : null; }
    const w = VoiceKey.clean(text).split(" ");
    if (!w.every((x) => NUMBER.test(x))) return null;
    const out = [];
    for (let i = 0; i < w.length;) { let j = Math.min(w.length, i + 3), c = null; while (j > i && !(c = clip(w.slice(i, j).join(" "), who))) j--; if (!c) return null; out.push(c); i = j; }
    return out;
  }
  /** Clips that together say the text, fewest pieces first; null if part of it has none. */
  function pieces(text, who) {
    const whole = clip(text, who);
    if (whole) return [whole];
    if (langOf(text) === "en") return piecesEn(text, who);
    if (Langs.of(text).joiner) { const all = VoiceKey.parts(text).map((p) => clip(p, who)); return all.length > 1 && all.every(Boolean) ? all : null; }
    const out = [];
    for (const run of VoiceKey.clean(text).split(" ").filter(Boolean)) {
      const n = run.length, cost = new Array(n + 1).fill(Infinity), back = new Array(n + 1);
      cost[0] = 0;
      for (let i = 0; i < n; i++) if (cost[i] < Infinity) for (let j = i + 1; j <= Math.min(n, i + 40); j++) if (cost[i] + 1 < cost[j]) { const c = clip(run.slice(i, j), who); if (c) { cost[j] = cost[i] + 1; back[j] = [i, c]; } }
      if (cost[n] === Infinity) return null;
      const part = [];
      for (let j = n; j > 0; j = back[j][0]) part.unshift(back[j][1]);
      out.push(...part);
    }
    return out.length ? out : null;
  }
  const url = ([v, k, lang]) => `${BASE}${lang}/${v}/${k}.mp3`;
  async function source(c) {
    const at = url(c), u = at + "@" + g.Sound.get().voice;
    if (blobs.has(u)) return blobs.get(u);
    const r = await fetch(at);
    if (!r.ok) throw new Error("clip " + r.status);
    const b = URL.createObjectURL(await g.Sound.louder(await r.blob()));
    blobs.set(u, b);
    if (blobs.size > 300) { const [first, old] = blobs.entries().next().value; URL.revokeObjectURL(old); blobs.delete(first); }
    return b;
  }
  const say = (type, text) => { for (const f of listeners) f(type, text, player); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* The device's voices for a language, American English first. */
  function device(lang) {
    const all = synth ? synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang)) : [], us = all.filter((v) => /^en[-_]us/i.test(v.lang));
    return lang === "en" && us.length ? us : all;
  }
  function deviceSay(text, lang, slow, which) {
    return new Promise((done) => {
      const all = device(lang), v = all.length ? all[(which || 0) % all.length] : null;
      /* Some phones list no voices yet still speak when given only the language. */
      if (!synth || (!v && synth.getVoices().length)) return done(false);
      const u = new SpeechSynthesisUtterance(text);
      if (v) u.voice = v;
      u.lang = v ? v.lang : (Langs.get(lang) || { speech: lang }).speech; u.rate = slow ? 0.55 : 0.88; u.volume = Math.min(1, g.Sound.get().voice / 100);
      u.onend = () => done(true); u.onerror = () => done(false);
      synth.cancel(); synth.speak(u);
      setTimeout(() => done(true), 1500 + text.length * (slow ? 260 : 160)); /* some browsers never report the end */
    });
  }
  function playOne(src, slow, mine, patience = 1800) {
    return new Promise((done, fail) => {
      if (mine !== job) return done(false);
      player.src = src; player.playbackRate = slow ? 0.62 : 1;
      if ("preservesPitch" in player) player.preservesPitch = true;
      const end = (ok) => () => { player.onended = player.onerror = null; clearInterval(watch); done(ok); };
      let from = Date.now(), at = -1;
      const watch = setInterval(() => {
        if (mine !== job) return end(false)();
        /* It stands still: a call came in, or an iPhone has gone silent. Never leave a lesson waiting for the end. */
        if (player.currentTime !== at || document.hidden) { at = player.currentTime; from = Date.now(); }
        else if (Date.now() - from > patience) { player.onended = player.onerror = null; clearInterval(watch); player.pause(); fail(new Error("stuck")); }
      }, 80);
      player.onended = end(true); player.onerror = end(false);
      player.play().catch((e) => { clearInterval(watch); fail(e); });
    });
  }
  /* Reopened from the Home Screen, an iPhone sometimes plays nothing until the app is closed for good (WebKit bugs 291892
   * and 295518). Then: the same clip once more, afresh, and after that by the other way a browser can make sound. */
  let silent = false, spare = null;
  async function playSpare(src, slow, mine) {
    if (!spare || spare.state === "closed") spare = new (g.AudioContext || g.webkitAudioContext)();
    if (spare.state !== "running") await Promise.race([spare.resume(), wait(800)]);
    if (spare.state !== "running") { spare.close(); spare = null; throw new Error("silent"); }
    const node = spare.createBufferSource();
    node.buffer = await spare.decodeAudioData(await (await fetch(src)).arrayBuffer());
    node.playbackRate.value = slow ? 0.75 : 1; node.connect(spare.destination);
    return new Promise((done) => {
      const watch = setInterval(() => { if (mine !== job) { try { node.stop(); } catch (e) { /* over already */ } } }, 80);
      node.onended = () => { clearInterval(watch); done(mine === job); };
      node.start();
    });
  }
  async function playSure(src, slow, mine) {
    if (!silent) for (let i = 0; i < 2; i++) try { return await playOne(src, slow, mine, i ? 900 : 1800); } catch (e) { if (e.message !== "stuck") throw e; if (mine !== job) return false; }
    silent = true;
    return playSpare(src, slow, mine);
  }
  g.Device.onReturn(() => { silent = false; if (spare) { spare.close(); spare = null; } });
  /** Say something. Options: slow, who ("f", "m", "f2", "m2"), which (a number: picks one of the voices).
   * Resolves to true when it has been said, false if it could not be, null if something newer took its place. */
  async function speak(text, { slow, who, which, lang: want } = {}) {
    asked = want || null;
    const mine = ++job, lang = langOf(text);
    player.pause(); if (synth) synth.cancel();
    const own = which != null ? voicesOf(text) : [];
    const list = pieces(text, own.length ? own[which % own.length] : who);
    asked = null;
    if (!list) return deviceSay(text, lang, slow, which).then((ok) => (mine === job ? ok : null));
    try {
      const src = await Promise.all(list.map(source));
      if (mine !== job) return null;
      say("start", text);
      let ok = true;
      for (const s of src) ok = (await playSure(s, slow, mine)) && ok;
      if (mine !== job) return null;
      say("end", text);
      return ok;
    } catch (e) {
      if (mine !== job) return null;
      say("end", text);
      if (e && e.name === "NotAllowedError") return null; /* the page has not been tapped yet */
      return deviceSay(text, lang, slow, which);
    }
  }
  function stop() { job++; player.pause(); if (synth) synth.cancel(); say("end", ""); }
  /** Fetch clips ahead of time, quietly: texts, or [text, who]. */
  const ready = (texts) => { for (const t of texts) { const p = Array.isArray(t) ? pieces(t[0], t[1]) : pieces(t); if (p) p.forEach((c) => source(c).catch(() => {})); } };
  /** The sound itself, for comparing with the learner's voice: { samples, rate }. */
  async function samples(text, who) {
    const c = clip(text, who);
    if (!c) return null;
    const buf = await (await fetch(await source(c))).arrayBuffer(), ctx = new (g.OfflineAudioContext || g.webkitOfflineAudioContext)(1, 1, 24000);
    const a = await ctx.decodeAudioData(buf);
    return { samples: a.getChannelData(0), rate: a.sampleRate };
  }
  const canSay = (lang) => !!(clips[lang].f && clips[lang].f.size) || device(lang).length > 0;
  /** Every clip of a language, for keeping them offline. */
  const allClips = (lang) => Object.entries(clips[lang]).flatMap(([v, keys]) => [...keys].map((k) => url([v, k, lang])));
  /* The first tap anywhere unlocks sound on phones. */
  const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  addEventListener("pointerdown", () => { if (!player.src) { player.src = SILENCE; player.play().catch(() => {}); } }, { once: true, capture: true });
  g.Voice = { speak, stop, ready, samples, canSay, voicesOf, allClips, wait, on: (f) => { listeners.add(f); return () => listeners.delete(f); } };
})(window);
