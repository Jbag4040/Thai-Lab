/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Thai Lab interface: a lesson path, short lessons, and rewards. No framework, no build step. */
(function () {
  "use strict";
  const { Langs, PATH, Quiz, TSync, LabAccount, Reader, Resume, Memory, Tones, Voice, Count } = window;
  const app = document.getElementById("app"), top_ = document.getElementById("top"), tabs = document.getElementById("tabs");
  /* Daily goal in XP: about 5, 10 or 20 minutes. */
  const GOALS_XP = [20, 40, 80];
  const LabAI = window.LabAI;

  /* ── storage and account ── */
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { if (ADMIN) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const key = () => "thailab.p." + (owner ? "acct:" + owner : "guest");
  const blank = () => ({ xp: 0, streak: 0, lastDay: null, daily: {}, best: {}, weak: {}, mem: {}, log: {}, settings: { rom: true, fx: true } });
  /* Admin mode is switched on at the labs hub and shared through sessionStorage. Every lesson opens and
   * nothing is saved or synced, so a real profile is never touched. It ends with the tab. */
  const ADMIN = (() => { try { return sessionStorage.getItem("labs-admin") === "admin"; } catch (e) { return false; } })();
  const LABS_HOME = "../#language-labs"; /* the Language Labs section of jmayo-dev.com, one level above this lab */
  /* What goes on the review schedule when it is taught: words, letters, and the sentences js/path.js marks for review.
   * Tones, sound pairs and lines of conversations join only after a miss. */
  const KEEP = { has: (it) => ["word", "cons", "vowel", "mark", "read", "alpha"].includes(it.kind) || !!it.review };
  let owner; /* whose progress is loaded */
  const load = () => { owner = LabAccount.user(); const old = read(key()); if (old && old.voiceHz && !read("thailab.pitch")) write("thailab.pitch", old.voiceHz); return remember(Object.assign(blank(), ADMIN ? { settings: { rom: true, fx: true, goal: 40 } } : old)); };
  /* Whatever the progress came from (this browser, an older version, another device, a file): take over the old list
   * of misses, and see that every word of a finished lesson is on the review schedule. Words that are missing from it
   * are spread over two weeks, sentences over two months. Run on every load and merge, so progress that arrives later is never left out. */
  function remember(st) {
    TSync.points(st);
    st.mem = Memory.adopt(st.mem || {}, st.weak); st.weak = {}; st.log = st.log || {};
    delete st.voiceHz; /* the learner's pitch stays in this browser (see pitch) and is no part of the progress */
    /* Words can move to an earlier section, and a lesson that loses all of its words goes away. If it was done, the
     * lesson its last words joined is done too. */
    const there = new Set(Langs.ids().flatMap((c) => PATH[c].flatMap((s) => s.lessons.map((l) => c + "." + l.id)))), left = new Map();
    for (const k of Object.keys(st.best)) { const m = /^(.+-w)\d+$/.exec(k); if (m && !there.has(k)) left.set(m[1], st.best[k]); }
    for (const c of Langs.ids()) for (const s of PATH[c]) for (const l of s.lessons) {
      const m = left.size && !l.fresh && /^(.+-w)\d+$/.exec(c + "." + l.id), was = m && left.get(m[1]);
      if (was && !st.best[c + "." + l.id] && l.items.every((it) => it.kind === "word")) st.best[c + "." + l.id] = { pct: was.pct, at: was.at };
      /* Lessons on little words and on words again are newer than the rest: for a section finished without them, what
       * they hold goes straight on the schedule instead of calling the learner back. */
      const late = l.useful || l.added;
      if (late && !st.best[c + "." + l.id]) { const rest = s.lessons.filter((x) => PATH.core(x) && !x.useful && !x.added && x.kind !== "checkpoint"); if (rest.every((x) => st.best[c + "." + x.id])) st.best[c + "." + l.id] = { pct: 70, at: Date.now(), skip: 1 }; }
      const b = st.best[c + "." + l.id];
      if (b) for (const it of l.items) if (KEEP.has(it) && !st.mem[it.id]) st.mem[it.id] = Memory.seed(it.id, b.skip ? 6 : 4, undefined, Memory.day(b.at || 0), it.kind === "sent" ? 60 : 14);
    }
    st.seeded = 1; /* read by versions before this one */
    return st;
  }
  /* A name for this browser, made up here and with nothing in it: points are counted for each one apart, so that
   * what was earned on two of them without a connection adds up (js/sync.js). */
  let deviceName = null;
  const device = () => { if (!deviceName) { deviceName = read("thailab.device") || Math.random().toString(36).slice(2, 8); write("thailab.device", deviceName); } return deviceName; };
  const pitch = { get: () => { const n = read("thailab.pitch"); return n > 60 && n < 500 ? n : 0; }, set: (n) => write("thailab.pitch", n) };
  let course = Langs.get(read("thailab.course")) ? read("thailab.course") : null, state = load(), run = null;
  /* Written to this browser only: after every answer, so that closing the app loses nothing. */
  const keep = () => { state.savedAt = Date.now(); write(key(), state); };
  const save = () => { if (ADMIN) return; state.savedAt = Date.now(); write(key(), state); LabAccount.push(state); };
  /* The language being learned: everything the program knows about it is in its pack (js/lang/). */
  const L = () => Langs.get(course) || Langs.all()[0];
  const t = () => L().ui;
  const lessons = () => PATH[course].flatMap((s) => s.lessons);
  const lessonsIn = (abc) => PATH[course].filter((s) => s.abc === abc).flatMap((s) => s.lessons);
  const done = (id) => state.best[course + "." + id];

  /* ── unfinished lessons (js/resume.js) ── */
  const partKey = (id) => course + "." + id;
  const partOf = (id) => { const p = (state.part || {})[partKey(id)]; return Resume.live(p) ? p : null; };
  const partPct = (l) => Resume.pct(partOf(l.id), l.read && l.read.q.length);
  /* Written to this browser at every step; sent to the account when the learner leaves (see route). */
  function keepPart(id, p) {
    state.part = Resume.prune(Object.assign({}, state.part, { [partKey(id)]: p }), Date.now());
    state.savedAt = Date.now();
    write(key(), state);
  }
  function keepRun(i) {
    const p = run && run.lessonId && !run.story && !run.over && Resume.pack(run, i, Date.now());
    if (p) keepPart(run.lessonId, p);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden && run && !run.over) save(); });
  window.addEventListener("pagehide", () => { if (run && !run.over) save(); });
  /* Anonymous counts of where lessons are left (js/count.js). */
  const tally = (what) => { if (run && run.lessonId && !ADMIN) Count.send(what, course, run.lessonId, run.story ? 0 : Math.min(run.far, run.steps.length - 1), state.settings.counts !== false); };

  function pull(quiet) {
    const who = LabAccount.user();
    if (!who || ADMIN) return Promise.resolve();
    return LabAccount.pull().then((r) => {
      if (LabAccount.user() !== owner) return accountChanged(); /* the sign-in ran out, or changed elsewhere */
      if (!r || owner !== who) return;
      if (r.data) state = remember(TSync.mergeState(state, r.data, r.updated > (state.savedAt || 0)));
      save(); if (!run && !quiet) route();
    });
  }
  /* Offer to keep what was learned before signing in. Asked once per account. */
  function adoptGuest() {
    const guest = read("thailab.p.guest");
    if (ADMIN || !owner || !guest || (!guest.xp && !Object.values(guest.part || {}).some(Resume.live)) || read("thailab.guestkept") === owner) return;
    if (confirm(t().mergeGuest)) {
      state = remember(TSync.mergeState(state, TSync.guest(guest, state), false));
      try { localStorage.removeItem("thailab.p.guest"); } catch (e) { /* ignore */ }
      write(key(), state);
    } else write("thailab.guestkept", owner);
  }
  function afterSignIn() {
    state = load();
    adoptGuest();
    write(key(), state);
    return pull();
  }
  /* The account is shared with the hub and the other labs, so it can change in another tab. */
  function accountChanged() {
    if (ADMIN || LabAccount.user() === owner) return;
    LabAccount.forget();
    state = load();
    adoptGuest();
    if (!run) route();
    pull();
  }
  window.addEventListener("storage", (e) => { if (!e.key || e.key === "linuxlab-session") accountChanged(); });
  window.addEventListener("pageshow", (e) => { if (e.persisted) accountChanged(); });

  /* ── sound (js/voice.js) ── */
  const voice = () => Voice.canSay(course);
  const noVoice = () => t().noVoice;
  function tell(text) {
    document.querySelector(".toast")?.remove();
    const box = h("div", { class: "toast", role: "alert" }, text);
    document.body.append(box); setTimeout(() => box.remove(), 7000);
  }
  /* auto: played without a tap, so stay silent if it does not work. Resolves when it has been said. */
  function speak(text, slow, auto, which, who, lang) {
    return Voice.speak(text, { slow, which, who, lang }).then((ok) => { if (ok === false && !auto) tell(noVoice()); return ok; });
  }
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  Quiz.setMic(!!Rec && window.isSecureContext !== false);
  /* Hear the learner and give back what the browser understood: got([texts]). The browser does the listening. */
  let boostFails = false; /* this browser does not take a boosted microphone after all */
  let hush = () => {}; /* stops listening: called when the question or the page it belongs to is left */
  async function hearMe({ start, got, end }) {
    hush();
    const r = new Rec();
    r.lang = L().speech; r.maxAlternatives = 5;
    /* A soft voice is often half understood and then dropped: keep the guesses, and use them if nothing better comes. */
    r.interimResults = true;
    let heard = false, guess = [], why = "", over = false, limit = 0, mic = null;
    hush = () => { if (over) return; over = heard = true; clearTimeout(limit); try { r.abort(); } catch (e) { /* never began */ } if (mic) mic.end(); };
    Voice.stop();
    mic = boostFails ? null : await window.Sound.boosted();
    if (over) { if (mic) mic.end(); return; } /* left while the microphone was being opened */
    const done = (list) => { if (!heard && list.length) { heard = true; got(list); } };
    /* iPhones sometimes open the microphone and then report nothing at all, not even the end (WebKit bug 321436).
     * After 14 seconds without a sign of life the question goes on without it. */
    const alive = () => { clearTimeout(limit); limit = setTimeout(() => { why = "deaf"; try { r.abort(); } catch (e) { /* never began */ } finish(); }, 14000); };
    const finish = () => {
      if (over) return;
      over = true; clearTimeout(limit);
      if (mic) mic.end();
      if (mic && !heard && !guess.length && !["no-speech", "aborted", "not-allowed", "network", "deaf"].includes(why)) { boostFails = true; return hearMe({ start, got, end }); }
      done(guess);
      const blocked = why === "not-allowed" || why === "service-not-allowed";
      end(heard, blocked ? (window.Device.ios ? t().micPhone : t().micBlocked) : why === "network" ? t().micNet : why === "deaf" && window.Device.ios ? t().micDeaf : t().micFail);
    };
    r.onresult = (e) => { if (over) return; alive(); const x = e.results[e.results.length - 1], list = [...x].map((a) => a.transcript).filter((s) => s.trim()); if (x.isFinal) done(list); else guess = [...new Set([...list, ...guess])].slice(0, 8); };
    r.onerror = (e) => { why = e.error; };
    r.onspeechstart = alive;
    r.onend = finish;
    start();
    try { if (mic) r.start(mic.track); else r.start(); alive(); } catch (e) { if (mic) { mic.end(); boostFails = true; return hearMe({ start, got, end }); } end(false, t().micFail); }
  }
  /* Chimes for right, wrong and finished (js/chimes.js); switched off on the Me tab. */
  const chime = (name) => { if (state.settings.fx !== false) window.Chimes.play(name); };

  /* ── DOM ── */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "class") el.className = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false && kid !== "") el.append(kid);
    return el;
  }
  const btn = (label, onclick, cls, extra) => h("button", { type: "button", class: cls || "btn", onclick, ...extra }, label);
  const sound = (text) => h("span", { class: "snd" }, btn("🔊 " + t().listen, () => speak(text), "btn round"), btn("🐢 " + t().slow, () => speak(text, true), "btn round"));

  /* ── English letters for new words ── */
  /* For a language with its own script, words outside the alphabet area are written in the learner's letters unless they
   * ask for the script. "learn": a word appears in it once every letter has been taught in the alphabet area. */
  const mode = () => state.settings.letters || (state.settings.script ? "on" : "learn");
  const plain = () => L().ownScript && mode() !== "on";
  let knownKey = "", knownSet = new Set();
  function known() {
    const k = course + Object.keys(state.best).length;
    if (k === knownKey) return knownSet;
    knownKey = k; knownSet = new Set();
    for (const l of lessonsIn(true)) if (done(l.id)) for (const it of l.items) for (const ch of it.letters || "") knownSet.add(ch);
    return knownSet;
  }
  const canRead = (x) => L().ownScript && mode() === "learn" && typeof x === "string" && L().script.test(x) && [...x].every((ch) => known().has(ch));
  const scripted = (id) => { const it = Quiz.items.get(id); return !!it && it.kind !== "word" && it.kind !== "sent" && (it.kind !== "tone" || !!it.rules); };
  const isWord = (x) => L().dict.WORDS.has(x);
  const latin = (w) => (L().reading ? L().reading(w) : w);
  const inScript = (words) => !plain() || words.every(canRead);

  /* ── memory hooks for new words: a picture, the tones drawn as lines, an example sentence ── */
  const pic = (en) => (window.PICS && window.PICS[en] ? h("div", { class: "pic", "aria-hidden": "true" }, window.PICS[en]) : null);
  /* A reading in the learner's letters; in a tone language each syllable has the color of its tone. */
  const rom = (text) => h("span", { class: "rom" }, !L().tune ? String(text) : String(text).split(/([-\s]+)/).filter(Boolean).map((p) => (/^[-\s]+$/.test(p) ? p : h("span", { class: "t-" + L().toneOf(p) }, p))));
  /* The melody line (js/tones.js). Given the Thai text, a marker runs along it while the word is played. */
  const heard = new Set();
  function melody(text, opts, say) {
    const box = h("div", { class: "melodybox", role: "img", "aria-label": Tones.syllables(text).map((x) => `${x.s}: ${t().tones[x.tone]} tone`).join(", ") });
    box.innerHTML = Tones.draw(text, opts);
    if (say) { box.dataset.say = window.VoiceKey.clean(say); heard.add(box); }
    return box;
  }
  Voice.on((type, text, player) => {
    for (const box of heard) {
      if (!box.isConnected) { if (box.dataset.shown) heard.delete(box); continue; }
      box.dataset.shown = "1";
      const head = box.querySelector(".head");
      box.classList.toggle("playing", type === "start" && box.dataset.say === window.VoiceKey.clean(text));
      if (type !== "start" || !head || !box.classList.contains("playing")) continue;
      const W = box.querySelector("svg").viewBox.baseVal.width;
      const move = () => { if (!box.classList.contains("playing")) return; const d = player.duration || 1, u = Math.min(1, Math.max(0, (player.currentTime - 0.05) / Math.max(0.2, d - 0.16))); head.setAttribute("transform", `translate(${(6 + u * (W - 12)).toFixed(1)} 0)`); requestAnimationFrame(move); };
      move();
    }
  });
  /* English: a circle for each syllable, a big one where the stress falls. "010" is ba-NA-na. */
  const beat = (s, label) => h("span", { class: "beat", role: "img", "aria-label": label || t().beatOf(s.indexOf("1") + 1, s.length) }, [...s].map((x) => h("i", { class: x === "1" ? "on" : null })));
  const beatOf = (w) => { const s = L().beats && L().beats(w); return s ? beat(s) : null; };
  const tuneOf = (reading, say, opts = { height: 58, unit: 46, labels: true }) => (L().tune && reading ? melody(reading, opts, say) : null);
  const usageNote = (it) => (L().usage[it.key] ? h("p", { class: "wnote" }, L().usage[it.key]) : null);
  /* A sentence as the learner reads it: in the script, in their own letters, or both. */
  const lineFace = (it, big) => (!it.reading ? h("div", { class: big ? "phrase" : "" }, it.text) : [inScript(it.words) ? h("div", { class: (big ? "phrase " : "") + L().type }, big ? it.words.join(" ") : it.text) : null, h("div", { class: big && plain() ? "phrase" : "" }, rom(it.reading))]);
  /* The first short sentence of the course that uses the word. */
  function example(it) {
    const uses = L().uses(it.w), ex = [...Quiz.items.values()].find((x) => x.kind === "sent" && Langs.ofItem(x.id) === L() && x.tiles.length > 1 && x.tiles.length < 9 && uses(x));
    return ex ? h("div", { class: "example" }, h("small", {}, t().example), lineFace(ex), h("div", { class: "muted " + L().meanType }, ex.mean), sound(ex.say)) : null;
  }
  /* How a word on a button sounds, for learners who read it in their own letters only as a help. */
  const readings = new Map();
  function soundOf(x) {
    if (L().ownScript) return null;
    if (!readings.has(course)) readings.set(course, new Map(Quiz.cards(L()).filter((w) => w.reading).map((w) => [w.front, w.reading])));
    return readings.get(course).get(x) || null;
  }
  const { Guide, Scenes } = window;
  const lines = () => Guide.SAY[L().page];
  const mascot = (mood) => Guide.draw(mood === "sad" ? "sad" : "idle");

  /* ── backgrounds: one per lesson, one per page ── */
  const bg = document.getElementById("bg");
  let shown = "", still = false;
  /* On a slow device the moving picture holds everything up, so time it once and switch to stills if it drags. */
  function timeBg() {
    if (still || timeBg.done || document.hidden) return;
    timeBg.done = true;
    let n = 0, from;
    const tick = (now) => {
      if (n === 0) from = now;
      if (n++ < 40) return requestAnimationFrame(tick);
      if ((now - from) / 40 > 30 && !document.hidden) { still = true; setBg(bgSlot); } /* under about 33 frames a second */
    };
    setTimeout(() => requestAnimationFrame(tick), 1500);
  }
  let bgSlot = 0;
  function setBg(n) {
    bgSlot = n;
    const p = Scenes.get(n, course, still);
    timeBg();
    if (p.url !== shown) {
      shown = p.url;
      const layer = h("div", { class: "layer" });
      layer.style.backgroundImage = `url("${p.url}")`;
      bg.append(layer);
      while (bg.children.length > 2) bg.firstChild.remove();
    }
    return p;
  }
  /* Pages other than lessons take slots after the last lesson. */
  const PAGE = { "": 0, practice: 1, ai: 2, letters: 3, me: 4, chooser: 5 };
  const pageSlot = (name) => 221 + (PAGE[name] ?? 0); /* 221 = lessons in the longer course */

  /* Falling marigold and jasmine petals. */
  const sweep = () => document.querySelectorAll(".confetti").forEach((x) => x.remove());
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = h("div", { class: "confetti", "aria-hidden": "true" }, Array.from({ length: 60 }, (_, i) => h("i", { style: `left:${Math.random() * 100}%;background:${["#e0a03c", "#d97a35", "#f4ead4", "#c4708a"][i % 4]};animation-delay:${(Math.random() * 1.2).toFixed(2)}s` })));
    document.body.append(box); setTimeout(() => box.remove(), 5000);
  }

  /* ── rewards ── */
  const today = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString("en-CA"); };
  const todayXp = () => (state.daily.day === today() ? state.daily.xp : 0);
  const goal = () => state.settings.goal || 40;
  const gapDays = (from) => (from ? Math.round((Date.parse(today()) - Date.parse(from)) / 864e5) : Infinity);
  /* A streak survives missed days while there are streak freezes to cover them. */
  const streakNow = () => (gapDays(state.lastDay) - 1 <= (state.freezes || 0) ? state.streak : 0);
  /* One free streak freeze each week (Monday to Sunday), holding at most two. */
  function weeklyFreeze() {
    const d = new Date(), week = today((d.getDay() + 6) % 7);
    if (state.freezeWeek === week) return;
    state.freezes = Math.min(2, (state.freezes || 0) + 1); state.freezeWeek = week; save();
  }
  let froze = 0; /* freezes used by the latest reward, shown on the end screen */
  function reward(xp) {
    froze = 0;
    if (state.lastDay !== today()) {
      const missed = gapDays(state.lastDay) - 1;
      if (missed <= 0) state.streak += 1;
      else if (missed <= (state.freezes || 0) && state.streak) { state.freezes -= missed; froze = missed; state.streak += 1; }
      else state.streak = 1;
      state.lastDay = today();
    }
    state.daily = { day: today(), xp: todayXp() + xp };
    logDay(xp, 0, 0);
    TSync.earn(state, device(), xp);
    save();
  }
  /* What was done each day: { day: [XP, answers, right] }, the last 400 days. */
  function logDay(xp, n, right) {
    const v = state.log[today()] || [0, 0, 0];
    state.log[today()] = [v[0] + xp, v[1] + n, v[2] + right];
    const old = Object.keys(state.log); if (old.length > 400) for (const k of old.sort().slice(0, old.length - 400)) delete state.log[k];
  }
  /* An answer, for the review schedule. Typed or spoken from memory is worth more than picked from four. */
  function record(q, ok, near, helped) {
    const id = q.id, it = Quiz.items.get(id), old = state.mem[id];
    logDay(0, 1, ok ? 1 : 0);
    if (!it || (!KEEP.has(it) && !old && ok)) return;
    const recalled = q.type === "type" || q.type === "speak" || (q.type === "build" && q.recall);
    const grade = !ok ? Memory.AGAIN : near || helped ? Memory.HARD : recalled && old && old[4] > 1 ? Memory.EASY : Memory.GOOD;
    if (!old && KEEP.has(it)) run.fresh = (run.fresh || 0) + 1;
    state.mem[id] = Memory.answer(id, old, grade);
  }
  const dueIds = () => Memory.due(state.mem, course, (id) => Quiz.items.has(id));
  const dueNow = () => dueIds().map((id) => Quiz.items.get(id));

  /* ── today's session: refresh, learn, then listening, speaking and reading by turns ── */
  const plan = () => (state.plan && state.plan.day === today() ? state.plan : (state.plan = { day: today() }));
  /* How long a review is, and whether new words wait today (Memory.pace). Decided once a day, so that finishing the
   * first round does not change the plan. */
  function pace() {
    const p = plan(), k = course + ".hold", now = Memory.pace(dueIds().length, goal());
    if (p[k] === undefined) p[k] = now.hold ? 1 : 0;
    return { size: now.size, hold: !!p[k] };
  }
  const did = (step) => { plan()[course + "." + step] = 1; save(); };
  function planSteps() {
    const p = plan(), due = dueIds().length, next = nextUp(false), fresh = !Object.keys(state.mem).some((k) => k.startsWith(course + ".")), { size, hold } = pace();
    const steps = [], is = (id) => !!p[course + "." + id], mins = (n) => Math.max(1, Math.round(Math.min(n, size) / 5));
    if (!fresh) steps.push({ id: "refresh", min: mins(due), done: is("refresh") || !due, sub: t().stepSub.refresh(due), go: startReview });
    if (hold) steps.push({ id: "more", min: mins(is("refresh") ? due : due - size), done: is("more") || !due, sub: t().stepSub.more(due), go: startReview });
    else if (next) steps.push({ id: "learn", min: 5, done: is("learn"), sub: next.title.includes(": ") ? next.title : `${(PATH[course].find((x) => x.lessons.includes(next)) || {}).title}: ${next.title.toLowerCase()}`, go: () => openLesson(next) });
    /* The rest take turns, two a day at the middle goal, so that all of them come round. */
    const day = Memory.day(), read = nextUp(true), turns = L().ownScript ? ["ear", "read", "tale", "speak", "talk"] : ["ear", "tale", "talk", "read", "speak"], n = { 20: 1, 40: 2 }[goal()] || 4;
    /* The first days: words and sounds. A conversation or a story before the first few lessons only discourages. */
    const started = lessonsIn(false).filter((l) => done(l.id) && PATH.core(l)).length;
    const hear = day % 8 >= 4 ? studio.hearNext() : null; /* half the time the ear step is a whole conversation */
    const make = {
      ear: () => ({ min: hear ? 3 : 2, sub: hear ? t().stepSub.hear : t().stepSub.ear, go: hear ? () => goTo("#/hear/" + hear) : startGym }),
      read: () => read && { min: 4, sub: read.title, go: () => openLesson(read) },
      speak: () => ({ min: 3, sub: t().stepSub.speak, go: () => goTo("#/speak") }),
      tale: () => { const e = tales.next(); return e && { min: 4, sub: e.name, go: () => goTo("#/tale/" + e.id) }; },
      talk: () => ({ min: 3, sub: t().stepSub.talk, go: () => goTo("#/talks/" + talkOfDay()) }),
    };
    const open = started < 3 ? ["ear"] : started < 8 ? ["ear", "read", "speak"] : turns;
    /* A turn with nothing to offer today passes to the next one. */
    for (let i = 0, had = 0; i < open.length && had < Math.min(n, open.length); i++) { const id = open[(day * n + i) % open.length], x = make[id](); if (x) { steps.push(Object.assign({ id, done: is(id) }, x)); had++; } }
    return steps;
  }
  /* A conversation from the section being worked on, or the one before it if this one has none yet. */
  function talkOfDay() {
    const next = nextUp(false), id = next && next.id.split("-")[0], T = L().themes;
    return ((T.find((k) => k.id === id) || T[0]).id) + ".0";
  }
  /* After a step: what comes next today, or that it is done. */
  function after(step) {
    const next = planSteps().find((x) => !x.done && x.id !== step);
    return next ? mainBtn(t().nextUp(t().steps[next.id]), next.go) : h("div", {}, h("p", { class: "want" }, t().planDone), h("p", { class: "muted" }, t().planDoneSub), mainBtn(t().cont, () => goTo("#/")));
  }
  function startReview() {
    const due = dueNow();
    if (!due.length) return goTo("#/practice");
    const { size } = pace();
    startRun(reviewSteps(due, size)); run.review = true;
  }

  /* ── chrome ── */
  /* With two languages, straight to the other one; with more, back to the choice of all. */
  function switchCourse() {
    const ids = Langs.ids();
    course = ids.length === 2 ? ids.find((x) => x !== course) : null;
    if (course) write("thailab.course", course); else { try { localStorage.removeItem("thailab.course"); } catch (e) { /* private mode */ } }
    if (location.hash === "#/") route(); else location.hash = "#/";
  }
  /* Not in the app on the Home Screen: the other labs would open outside it. */
  const labsLink = (cls) => window.Device.installed ? null : h("a", { class: cls, href: LABS_HOME, title: t().labsTitle }, h("b", { "aria-hidden": "true" }, "‹"), " " + t().labs);
  const adminChip = () => (ADMIN ? btn([h("b", {}, "🔓"), h("small", {}, t().adminOn)], () => { try { sessionStorage.removeItem("labs-admin"); } catch (e) { /* ignore */ } location.reload(); }, "chip warn", { title: t().adminLeave, "aria-label": `🔓 ${t().adminOn}. ${t().adminLeave}` }) : null);
  /* Drawn icons for the main sections: one line weight, no emoji. */
  const ICON = {
    "": '<path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>', practice: '<path d="M5 8.5A8 8 0 0 1 19.5 10M19 15.5A8 8 0 0 1 4.5 14M19.8 5.5V10h-4.5M4.2 18.5V14h4.5"/>',
    words: '<path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12.5H7A2 2 0 0 1 5 17.500zM5 17.500A2 2 0 0 1 7 15.500h12M9 8.500h6"/>', letters: '<path d="M8 19V9.500C8 6.500 10 5 12.300 5 15 5 17 6.700 17 9.800V19M8 12.200a1.900 1.900 0 1 0-1.700-2.700"/>',
    ai: '<path d="M4 5.500h16v10.500h-8.500L7 19.500V16H4zM8.500 9.500h7M8.500 12.500h4.500"/>', me: '<circle cx="12" cy="8.500" r="3.700"/><path d="M5 20c.6-4 3.300-6 7-6s6.400 2 7 6"/>', progress: '<path d="M5 19.500V13M10 19.500V8M15 19.500v-8M20 19.500V5"/>',
  };
  const icon = (k) => { const i = h("span", { class: "ti" }); i.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`; return i; };
  function chrome(tab) {
    /* The tabs stay on screen inside a lesson, so every part of the program is one tap away. */
    top_.hidden = !course || !!run; tabs.hidden = !course;
    document.body.classList.toggle("inlesson", !!run); document.body.classList.toggle("start", !course);
    if (!course) return;
    /* Each badge says what it counts. */
    const face = (top, label) => [h("b", {}, top), h("small", {}, label)];
    top_.replaceChildren(h("div", { class: "bar-row" },
      labsLink("chip labs"), adminChip(),
      btn(face(L().flag + " ⇄", t().chipCourse), switchCourse, "chip", { title: t().switchTo, "aria-label": `${L().flag} ⇄ ${t().chipCourse}: ${t().switchTo}` }),
      h("span", { class: "chip" + (state.lastDay === today() ? " lit" : ""), title: `${t().streak}. ${t().freezes(state.freezes || 0)}` }, face("🔥 " + streakNow(), t().chipStreak + (state.freezes ? " ❄️" + state.freezes : ""))),
      h("a", { class: "chip", href: "#/progress", title: t().seeProgress }, face("⭐ " + state.xp, t().chipXp)),
      h("span", { class: "chip goal", title: t().goal, style: `--p:${Math.min(100, Math.round(100 * todayXp() / goal()))}%` }, face(`${Math.min(todayXp(), goal())}/${goal()}`, t().chipGoal)),
      voice() ? h("a", { class: "chip", href: "#/sound", title: t().soundTitle }, face("🔊", t().chipSound)) : btn(face("🔇", t().chipSound), () => tell(noVoice()), "chip warn", { "aria-label": `🔇 ${t().chipSound}: ${noVoice()}` })));
    const due = dueIds().length;
    tabs.replaceChildren(h("a", { class: "brand", href: "#/", "aria-label": "Thai Lab", onclick: (e) => { if (run) { e.preventDefault(); goTo("#/"); } } }, h("span", { class: "mark", "aria-hidden": "true" }), h("b", {}, "Thai Lab")), ...[["", t().learn], ["practice", t().practice], ["words", t().words], ["letters", t().letters], ["ai", t().aiTab], ["progress", t().progress], ["me", t().me]].map(([k, label]) =>
      h("a", { href: "#/" + k, class: k === "ai" || k === "progress" ? "railonly" : null, onclick: (e) => { if (run) { e.preventDefault(); goTo("#/" + k); } }, "aria-current": k === tab ? "page" : null }, icon(k), h("span", {}, label), k === "practice" && due ? h("b", { class: "badge", "aria-label": t().reviewDueShort(due) }, due > 99 ? "99+" : String(due)) : null)));
    tabs.querySelector(".mark").innerHTML = Tones.draw("", { tones: "rising mid falling", height: 30, unit: 9, small: true });
  }

  /* ── views ── */
  const ai = window.aiViews({ h, btn, course: () => course, L: () => L(), t, hearMe: Rec && window.isSecureContext !== false ? hearMe : null, speak: (text, o = {}) => speak(text, o.slow, o.quiet, o.which, o.who), reward: (n) => reward(n), did: (k) => did(k), chime: (k) => chime(k), sound, plain: () => plain(), drillItems, runDrill, LabAI });
  const studio = window.studioViews({
    h, btn, rom, melody, sound, pic, latin: (w) => latin(w), canRead: (w) => canRead(w), course: () => course, t, state: () => state, save, plain: () => plain(), done, chime,
    main: (label, fn) => mainBtn(label, fn), speak: (text, o = {}) => speak(text, o.slow, o.quiet, o.which, o.who, o.lang), did, after, reward, allTalks: () => L().themes.map((k) => k.talk), L: () => L(), tuneOf, lineFace,
    hearMe: Rec && window.isSecureContext !== false ? hearMe : null, beatOf, pitch, seg, wasIn: (id) => lessons().some((l) => l.id.split("-")[0] === id && done(l.id)),
    speakItems, listenItems, practiceWords: (items) => startRun(Quiz.shuffle(items).map((it, i) => Quiz.question(it, voice(), [0, 3, 2, 1, 6][i % 5]))), skipTo,
  });
  const shared = { h, btn, main: (label, fn) => mainBtn(label, fn), t, L: () => L(), course: () => course, state: () => state, save, rom, lineFace, canRead: (w) => canRead(w), plain: () => plain(), chime, did, after, reward, seg, studio,
    speak: (text, o = {}) => speak(text, o.slow, o.quiet, o.which, o.who), knows: () => knownWords(), learned: () => learned(), done, count: (...a) => { if (!ADMIN) Count.send(...a, state.settings.counts !== false); }, voice: () => !!voice() };
  /* A practice exam being taken stays in this browser, under the name of whoever is signed in. */
  const paperKey = (k) => `thailab.exam.${owner || "guest"}.${k}`;
  function dropPapers() { try { for (const k of Object.keys(localStorage)) if (k.startsWith(paperKey(""))) localStorage.removeItem(k); } catch (e) { /* private mode */ } }
  const exams = window.examViews(Object.assign({}, shared, { store: { read: (k) => read(paperKey(course + "." + k)), write: (k, v) => write(paperKey(course + "." + k), v) }, redraw: () => route(), tell: (s) => tell(s),
    name: (v) => { if (v !== undefined) { state.settings.name = v; save(); } return state.settings.name || LabAccount.user() || ""; }, 
    /* Training for an exam is a lesson like any other: it is kept, counts for the day and leads on to the next. */
    pass: (l, pct) => { const k = course + "." + l.id; if (!state.best[k] || pct > state.best[k].pct) state.best[k] = { pct, at: Date.now() }; did("learn"); reward(10 + Math.round(pct / 10)); },
    onward: (l) => { const n = beside(l.id, 1); return n ? mainBtn(t().nextLesson, () => openLesson(n)) : mainBtn(t().toPath, () => goTo("#/")); },
    toLearn: (level) => PATH[course].filter((s) => s.level === level).flatMap((s) => s.lessons).filter((l) => PATH.core(l) && l.kind !== "checkpoint" && !done(l.id)) }));
  /* The letters met in the alphabet area, and whether each is still missed. */
  const lettersMet = () => { const out = new Map(); for (const l of lessonsIn(true)) for (const it of l.items) { const c = it.c || it.a, m = state.mem[it.id]; if (c && m && L().alphabet.letterKinds.includes(it.kind)) out.set(c.ch, { ch: c.ch, shaky: m[5] > 0 && Memory.strength(m) < 3 }); } return [...out.values()]; };
  const sheets = window.sheetViews(Object.assign({}, shared, { letters: lettersMet })), drills = window.drillViews(Object.assign({}, shared, { pitch })), writing = window.writeViews(Object.assign({}, shared, { letters: lettersMet }));
  const tales = window.taleViews(shared), checkup = window.checkupViews(shared);
  const workshop = window.workshopViews({ h, btn, main: (label, fn) => mainBtn(label, fn), t, course: () => course, rom, L: () => L() });
  /* A row of choices, one of them on. */
  function seg(name, list, now, pick) {
    return h("div", { class: "seg", role: "group", "aria-label": name }, h("span", {}, name), list.map(([v, text]) => btn(text, (e) => { for (const b of e.currentTarget.parentNode.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === e.currentTarget)); pick(v); }, "", { "aria-pressed": String(now === v) })));
  }
  /* Words to say aloud: ones just learned or due, short ones first. */
  function speakItems(n) {
    const mine = learned().filter((it) => it.kind === "word"), due = new Set(dueIds());
    const syl = (it) => (L().tune ? it.reading.split("-").length : 1);
    return Quiz.shuffle(mine).sort((a, b) => due.has(b.id) - due.has(a.id)).slice(0, n * 3).sort((a, b) => syl(a) - syl(b)).slice(0, n);
  }
  function listenItems(n) {
    const kinds = ["word", "sent"], due = dueNow().filter((it) => kinds.includes(it.kind)), mine = learned().filter((it) => kinds.includes(it.kind));
    return [...new Set([...due.slice(0, n / 2), ...Quiz.shuffle(mine)])].slice(0, n);
  }
  /* The placement check: open everything before a section and put its words on the schedule. */
  function skipTo(target) {
    for (const s of PATH[course]) {
      if (s === target) break;
      if (s.abc) continue;
      for (const l of s.lessons) {
        const k = course + "." + l.id;
        if (l.kind === "checkpoint" || !PATH.core(l) || state.best[k]) continue;
        state.best[k] = { pct: 70, at: Date.now(), skip: 1 };
        for (const it of l.items) if (KEEP.has(it) && !state.mem[it.id]) state.mem[it.id] = Memory.seed(it.id, 6, undefined, undefined, it.kind === "sent" ? 60 : 14);
      }
    }
    save();
  }
  /* Five guides to choose from; the choice shows straight away. */
  function guidePicker(lang, onPick) {
    const now = Guide.current().id, name = (w) => w.name[lang].replace(/^Nong |^น้อง/, "");
    return h("div", { class: "picker", role: "radiogroup", "aria-label": Guide.SAY[lang].choose }, Guide.WHO.map((w) =>
      btn([Guide.draw(w.id === now ? "wave" : "idle", w.id), h("b", {}, name(w)), h("small", {}, w.what[lang])], () => { Guide.set(w.id); onPick(); }, "pick" + (w.id === now ? " sel" : ""), { role: "radio", "aria-checked": String(w.id === now), "aria-label": `${name(w)} ${w.what[lang]}` })));
  }
  function chooser() {
    const pick = (c) => () => { course = c; write("thailab.course", c); location.hash = state.settings.goal ? "#/" : "#/goal"; route(); };
    return h("div", { class: "col center pad" }, h("div", { class: "tolabs" }, labsLink("btn labslink"), adminChip()), Guide.says(Guide.SAY.en.welcome, "wave", "stack"),
      h("h3", {}, [...new Set(Langs.all().map((p) => Guide.SAY[p.page].choose))].join(" · ")), guidePicker("en", route),
      h("h1", {}, "What would you like to learn?"), h("h2", {}, "คุณอยากเรียนอะไร"),
      Langs.all().map((p) => btn([h("strong", {}, `${p.flag} ${p.pick[0]}`), h("small", {}, p.pick[1])], pick(p.id), "big-choice")),
      /* A phone app starts empty, whatever was done in the browser: progress comes with the account. */
      LabAccount.user() ? null : h("p", {}, h("a", { href: "#/me" }, "Started already? Sign in"), h("br"), h("a", { href: "#/me" }, "เคยเรียนแล้ว? เข้าสู่ระบบ")));
  }

  /* The top of the first page: a picture of Thailand, today's session, and one button. */
  function todayCard(slot) {
    const steps = planSteps(), next = steps.find((x) => !x.done), some = steps.some((x) => x.done && plan()[course + "." + x.id]);
    const p = Scenes.get(slot, course, true), open = all_().filter((l) => partOf(l.id) && l !== nextUp(false)).sort((a, b) => partOf(b.id).at - partOf(a.id).at)[0];
    const hero = h("div", { class: "hero" }, h("div", { class: "herotext" }, Guide.draw(next ? "wave" : "happy"), h("div", {}, h("h1", {}, t().hi(new Date().getHours())), h("p", {}, p.caption || ""))));
    hero.style.backgroundImage = `url("${p.url}")`;
    return h("section", { class: "todaybox" }, hero, h("div", { class: "session" },
      h("div", { class: "row spread" }, h("h2", {}, next ? t().todayPlan : t().planDone), next ? h("span", { class: "muted" }, t().planMin(steps.filter((x) => !x.done).reduce((a, x) => a + x.min, 0))) : null),
      next ? null : h("p", { class: "muted" }, t().planDoneSub),
      h("ol", { class: "plan" }, steps.map((x) => h("li", { class: (x.done ? "done" : "") + (x === next ? " next" : "") }, btn([h("span", { class: "dot", "aria-hidden": "true" }, x.done ? "✓" : ""), h("span", {}, h("b", {}, t().steps[x.id]), h("small", {}, x.sub))], x.go, "planstep")))),
      next ? mainBtn(some ? t().planGo : t().planStart, next.go) : null,
      pace().hold && nextUp(false) ? h("a", { class: "resume", href: "#/lesson/" + nextUp(false).id }, t().learnAnyway) : null,
      open ? h("a", { class: "resume", href: "#/lesson/" + open.id }, `${t().unfinished}: ${open.title}, ${partPct(open)}%`) : null, storyOfDay(),
      exams.line((l) => !!done("check-" + l)), checkup.link(), window.Device.installed && !read(offlineKey()) ? offlineBox() : null, !Object.keys(state.best).length ? h("a", { class: "resume", href: "#/place" }, h("b", {}, t().place), " ", t().placeSub) : null));
  }
  const all_ = () => lessonsIn(false);
  /* The side column on a computer: the week, the memory, a word. */
  function sidePanel() {
    const d0 = new Date(), monday = (d0.getDay() + 6) % 7;
    const week = h("div", { class: "weekrow" }, t().days.map((name, i) => { const xp = (state.log[today(monday - i)] || [0])[0]; return h("div", { class: (i === monday ? "now" : "") + (xp ? " did" : "") + (i > monday ? " later" : "") }, h("i", {}, xp ? "✓" : ""), h("small", {}, name)); }));
    /* From the section being worked on, so it is a word the learner can use this week. */
    const up = nextUp(false), here = PATH[course].find((s) => s.lessons.includes(up)) || PATH[course][0];
    /* A section on grammar has no words of its own: then from the nearest one before it that has. */
    const wordsIn = (s) => [...new Set(s.lessons.flatMap((l) => l.items))].filter((it) => it.kind === "word" && !L().little(it.w)), before = PATH[course].slice(0, PATH[course].indexOf(here) + 1).reverse();
    const words = before.map(wordsIn).find((a) => a.length) || PATH[course].map(wordsIn).find((a) => a.length) || [], w = words[(Memory.day() * 7) % words.length];
    return h("aside", { class: "side" }, h("section", {}, h("h3", {}, t().week), week),
      h("section", {}, h("h3", {}, t().memory), studio.memoryBar(), Object.keys(state.mem).some((k) => k.startsWith(course + ".")) ? [h("h4", {}, t().coming), studio.comingBack()] : null, h("a", { href: "#/progress" }, t().seeProgress)),
      w && h("section", { class: "wod" }, h("h3", {}, t().wordDay), h("a", { href: "#/word/" + encodeURIComponent(w.key) }, wordFace(w)), tuneOf(w.reading, w.say, { height: 46, unit: 34 }), sound(w.say)));
  }
  /* A word on one line: the reading, the word, the meaning. */
  const wordFace = (it) => (L().ownScript ? [h("b", {}, rom(it.reading)), h("span", { class: "thai" }, it.front), h("span", {}, it.back)] : [h("b", {}, it.front), h("span", { class: L().meanType ? "thai" : "" }, it.back)]);
  /* What a lesson holds, in a few words: the first things it teaches. */
  const inside = (l) => (l.kind ? "" : l.items.filter((it) => it.kind === "word" && !L().little(it.w)).slice(0, 3).map((it) => Quiz.oneOf(L().ownScript ? it.back : it.front)).filter(Boolean).join(", "));
  const short = (title) => title.replace(/^.*?: /, "").replace(/^./, (c) => c.toUpperCase());

  function home(abc = false) {
    const all = lessonsIn(abc);
    const current = nextUp(abc);
    const root = h("div", { class: "col path" });
    const nodes = new Map();
    const order = lessons().map((l) => l.id); /* a lesson's picture slot is the same on the path and inside it */
    if (abc && current) root.append(h("div", { class: "today" }, mainBtn(`${t().cont}: ${current.title}`, () => openLesson(current))));
    /* Only the section being worked on is open; the rest fold to one bar each. */
    const secs = PATH[course].filter((s) => s.abc === abc);
    const openSec = current ? secs.find((s) => s.lessons.includes(current)) : secs[secs.length - 1];
    const past = secs.indexOf(openSec);
    let lastLevel = null, into = root;
    let count = 0;
    secs.forEach((s, si) => {
      const core = s.lessons.filter(PATH.core), more = s.lessons.filter((l) => !PATH.core(l));
      /* A heading where each level starts, with its progress and certificate. */
      if (s.level && s.level !== lastLevel) { lastLevel = s.level; into = h("details", { class: "level", open: openSec.level === s.level }, levelHead(s.level), certLink(s.level)); root.append(into); }
      if (!core.length) { into.append(extras(more, s.title, s)); return; } /* a review of the sections before it */
      count++;
      const n = core.filter((l) => done(l.id)).length;
      const pic = Scenes.get(order.indexOf(s.lessons[0].id), course, true); /* still: moving pictures in every banner would be slow */
      const sec = h("section", { class: "sec" + (s === openSec ? " open" : "") });
      const state_ = n === core.length ? " " + t().sectionDone : si > past ? " " + t().sectionLocked : "";
      const toggle = () => { draw(); sec.classList.toggle("open"); banner.setAttribute("aria-expanded", sec.classList.contains("open")); };
      const banner = h("div", { class: "banner photo", style: `--c:${s.color}`, role: "button", tabindex: "0", "aria-expanded": String(s === openSec), onclick: toggle, onkeydown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } } },
        h("span", { class: "thumb", "aria-hidden": "true" }), h("span", { class: "btext" }, h("small", {}, `${t().section} ${count}${state_}`), h("h2", {}, s.title), s.can ? h("p", { class: "can" }, s.can) : null,
        h("span", { class: "pbar", role: "img", "aria-label": `${n} / ${core.length}` }, h("i", { style: `width:${Math.round(100 * n / core.length)}%` }))), h("span", { class: "chev", "aria-hidden": "true" }, "⌄"));
      banner.querySelector(".thumb").style.backgroundImage = `url("${pic.url}")`;
      sec.append(banner);
      into.append(sec);
      /* A section's lessons are drawn when it is first opened: the path has hundreds. */
      const draw = () => { if (sec.querySelector(".stop")) return; core.forEach((l, i) => {
        const d = done(l.id), here = l === current, part = partPct(l), locked = isLocked(l);
        const stars = d ? (d.pct >= 90 ? 3 : d.pct >= 70 ? 2 : 1) : 0;
        const stop = h("div", { class: "stop", style: `--x:${Math.round(Math.sin(i * 0.9) * 90)}px;--c:${s.color}` },
          here ? h("span", { class: "flag" }, part ? t().cont : t().start) : null,
          btn(l.icon, () => openLesson(l), "node" + (l.kind === "checkpoint" ? " cup" : "") + (locked ? " locked" : d ? " done" : " here"), { "aria-label": `${l.icon} ${l.title}` }),
          d ? h("span", { class: "stars" }, "★".repeat(stars) + "☆".repeat(3 - stars)) : null,
          part ? h("span", { class: "partbar", role: "img", "aria-label": part + "%" }, h("i", { style: `width:${part}%` })) : null,
          h("span", { class: "label" }, h("b", {}, short(l.title)), inside(l) ? h("small", {}, inside(l)) : null));
        nodes.set(l.id, stop);
        sec.append(stop);
      }); if (more.length) sec.append(extras(more, t().extraPractice(more.length), s)); };
      if (s === openSec) draw();
      /* The practice exam of a level follows the section that ends it. */
      const ends = !abc && PATH.levels[course].levels.find((l) => l.last === s.title);
      if (ends && exams.card(ends.id)) into.append(exams.card(ends.id));
    });
    /* And exams for levels above what the course teaches come last. */
    const above = abc ? [] : exams.levels().filter((l) => !levelInfo(l));
    if (above.length) root.append(h("div", { class: "beyond" }, h("h2", {}, t().ex.aboveTitle), h("p", { class: "muted" }, t().ex.above), above.map(exams.card)));
    const at = current && nodes.has(current.id) ? current : all.filter((l) => nodes.has(l.id)).pop();
    const stop = nodes.get(at.id);
    const whole = abc ? root : h("div", { class: "home" }, h("div", { class: "maincol" }, todayCard(at ? order.indexOf(at.id) : 0), h("h2", { class: "pathhead" }, t().sections), root), sidePanel());
    const buddy = btn("", () => { say(Guide.one(lines().tap)); Guide.hop(buddy, 0, 0); }, "buddy", { "aria-label": lines().name });
    buddy.append(Guide.draw("idle"));
    const bubble = h("div", { class: "speech", role: "status", hidden: true });
    let hush;
    /* The bubble goes away by itself so it does not cover the path. */
    const say = (text) => { bubble.textContent = text; bubble.hidden = false; clearTimeout(hush); hush = setTimeout(() => { bubble.hidden = true; }, 4500); };
    const left = parseInt(stop.style.getPropertyValue("--x"), 10) > 0;
    stop.append(h("div", { class: "perch" + (left ? " left" : "") }, buddy, bubble));
    setTimeout(() => {
      if (!buddy.isConnected) return; /* the page was redrawn; the newer one does the hop */
      /* Scroll down to the current lesson only: scrollIntoView would also shift the page sideways. */
      const spot = "thailab.at." + course + (abc ? ".abc" : "");
      const from = nodes.get(read(spot));
      if (from && from !== stop && from.offsetParent) {
        const a = from.querySelector(".node").getBoundingClientRect(), b = stop.querySelector(".node").getBoundingClientRect();
        const far = Math.max(-400, Math.min(400, a.top - b.top));
        Guide.hop(buddy, a.left - b.left, far);
      }
      /* Remember the spot only once the guide has landed, so a redraw mid-air replays the jump. */
      setTimeout(() => { if (buddy.isConnected) write(spot, at.id); }, 1200);
    }, 30);
    return whole;
  }

  /* Practice that belongs to a section but is not asked for: one folded line. */
  function extras(list, title, s) {
    const n = list.filter((l) => done(l.id)).length;
    return h("details", { class: "extras", style: `--c:${s.color}` }, h("summary", {}, title, n ? h("small", {}, `${n} / ${list.length}`) : null), h("p", { class: "muted small" }, t().extraSub),
      h("div", { class: "row quick" }, list.map((l) => btn(`${done(l.id) ? "✓" : l.icon} ${short(l.title)}`, () => openLesson(l), "btn"))));
  }

  /* ── levels and certificates ── */
  const levelInfo = (id) => PATH.levels[course].levels.find((x) => x.id === id);
  const levelSecs = (id) => PATH[course].filter((s) => s.level === id && !s.review);
  const cert = (id) => (state.certs || {})[course + "." + id];
  function levelHead(id) {
    const L = levelInfo(id), secs = levelSecs(id), n = secs.filter((s) => s.lessons.every((l) => done(l.id) || !PATH.core(l))).length;
    return h("summary", { class: "levelhead" }, h("b", {}, L.name), h("span", {}, `${t().levelAim(id)}. ${t().levelProgress(n, secs.length)}`),
      cert(id) ? h("span", { class: "gotcert" }, "🏅") : null);
  }
  const certLink = (id) => (cert(id) ? h("p", {}, h("a", { class: "btn", href: "#/cert/" + id }, "🏅 " + t().certificate)) : null);
  function certView(id) {
    const L = levelInfo(id), c = cert(id);
    if (!L || !c) return h("div", { class: "col pad" }, h("h1", {}, t().certificate), h("p", {}, t().noCert), h("a", { href: "#/" }, "← " + t().learn));
    const name = h("input", { class: "certname", value: state.settings.name || LabAccount.user() || "", placeholder: t().yourName, "aria-label": t().yourName, onchange: (e) => { state.settings.name = e.target.value.trim(); save(); } });
    return h("div", { class: "col pad certpage" }, h("p", { class: "noprint" }, h("a", { href: "#/" }, "← " + t().learn)),
      h("div", { class: "cert" }, Guide.draw("happy"), h("small", {}, "Thai Lab"), h("h1", {}, t().certTitle), h("p", {}, t().certThat), name,
        h("p", {}, t().certDid(L.name)), h("ul", {}, levelSecs(id).filter((s) => s.can).map((s) => h("li", {}, s.can))),
        h("p", { class: "muted" }, `${new Date(c.at).toLocaleDateString()} · ${t().score} ${c.pct}%`), h("p", { class: "muted small" }, t().certNote(id))),
      h("p", { class: "noprint" }, btn("🖨️ " + t().print, () => window.print(), "btn main")));
  }

  /* ── daily goal and reminder ── */
  function goalPicker(after) {
    const labels = t().goalNames;
    return h("div", { class: "options goals" }, GOALS_XP.map((xp, i) => btn([h("strong", {}, labels[i][0]), h("small", {}, labels[i][1])], () => { state.settings.goal = xp; save(); after(); }, "opt" + (goal() === xp && state.settings.goal ? " sel" : ""))));
  }
  /* A repeating calendar event works on every phone and computer, with no server to send reminders. */
  function reminderFile(time) {
    const [hh, mm] = (time || "19:00").split(":"), d = today().replace(/-/g, "");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const url = location.href.split("#")[0];
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Thai Lab//Reminder//EN", "BEGIN:VEVENT", `UID:thailab-${Date.now()}@thailab`, `DTSTAMP:${stamp}`,
      `DTSTART:${d}T${hh}${mm}00`, "DURATION:PT10M", "RRULE:FREQ=DAILY", `SUMMARY:${t().remindTitle}`, `DESCRIPTION:${url}`, `URL:${url}`,
      "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", `DESCRIPTION:${t().remindTitle}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    window.Device.save("thai-lab-reminder.ics", new Blob([ics], { type: "text/calendar" }));
  }
  function reminderBox() {
    const time = h("input", { type: "time", value: state.settings.remindAt || "19:00", "aria-label": t().remindAt });
    return h("div", { class: "remind" }, h("label", {}, t().remindAt + " ", time), btn("📅 " + t().remindAdd, () => { state.settings.remindAt = time.value; save(); reminderFile(time.value); }, "btn"), h("p", { class: "muted small" }, t().remindHow));
  }
  function goalView() {
    return h("div", { class: "col pad" }, Guide.says(t().goalAsk, "wave", "stack"), h("h1", {}, t().goalTitle), goalPicker(() => { location.hash = "#/"; }),
      h("h2", {}, t().remindTitle2), reminderBox(), h("p", {}, h("a", { href: "#/" }, t().skipForNow)));
  }

  function itemFace(it) {
    const own = (L().faces || {})[it.kind], mean = (x) => h("p", { class: "mean " + L().meanType }, x);
    if (own) return own(it, { h, rom, sound });
    if (it.kind === "word" || it.kind === "read") {
      const letters = it.kind === "read", hide = !letters && plain() && !canRead(it.key);
      return [letters ? null : pic(it.w.en), !letters && plain() && !hide ? h("span", { class: "tag can" }, t().canRead) : null,
        h("div", { class: "glyph word" + (hide ? "" : " " + L().type) }, hide ? rom(it.reading) : it.front), letters ? null : beatOf(it.w),
        hide || !it.reading ? null : L().readingLabel ? h("p", {}, L().readingLabel + it.reading) : h("div", {}, rom(it.reading)), mean(it.back), tuneOf(it.reading, it.say), sound(it.say), letters ? null : [usageNote(it), example(it)]];
    }
    if (it.kind === "sent") return [lineFace(it, true), mean(it.mean), sound(it.say)];
    return [];
  }

  /* ── the lesson player ── */
  const trackOf = (id) => PATH[course].some((s) => s.abc && s.lessons.some((l) => l.id === id));
  /* Where closing goes: a lesson to its path, a practice session to the page it was started from. */
  const home_ = (id) => (id ? (trackOf(id) ? "#/letters" : "#/") : /^#\/(letters|practice|ai)$/.test(location.hash) ? location.hash : "#/");
  /* Leave for another page. Lessons are kept, so they need no warning; practice sessions are not. */
  function goTo(to) {
    let kept = false;
    if (run && !run.over) {
      if (!run.lessonId) { if (!confirm(t().quit)) return; save(); } else { kept = !!partOf(run.lessonId); save(); if (kept) tally("left"); }
    }
    run = null;
    if (location.hash === to) { window.scrollTo(0, 0); route(); } else location.hash = to;
    if (kept) tell(t().kept);
  }
  const leave = () => goTo(run ? run.back : "#/");
  /* The lessons before and after one, on the same path. */
  function beside(id, by) {
    const all = lessonsIn(trackOf(id)), at = all.findIndex((l) => l.id === id);
    for (let i = at + by; i >= 0 && i < all.length; i += by) if (PATH.core(all[i])) return all[i];
  }
  /* The lesson to do next: extra practice is never the next lesson. Someone who was past a place when lessons were
   * added there (`fresh`) goes on from where they were, and meets the new ones at the end or from the exam's page. */
  const nextUp = (abc) => {
    const all = lessonsIn(abc).filter(PATH.core), far = all.reduce((n, l, i) => (!l.fresh && done(l.id) ? i : n), -1);
    return all.find((l, i) => !done(l.id) && !(l.fresh && i < far)) || all.find((l) => !done(l.id));
  };
  /* Open: finished, begun, next in line, or earlier than something already finished. Extra practice opens with the
   * first finished lesson of its section. */
  const isLocked = (l) => {
    if (ADMIN || done(l.id) || partOf(l.id)) return false;
    const all = lessonsIn(trackOf(l.id)), next = nextUp(trackOf(l.id)), rest = all.slice(all.indexOf(l));
    if (!PATH.core(l)) return !rest.some((x) => done(x.id)) && !PATH[course].find((s) => s.lessons.includes(l)).lessons.some((x) => done(x.id)) && !(next && all.indexOf(next) > all.indexOf(l));
    return l !== next && !rest.some((x) => done(x.id));
  };
  const openLesson = (l) => { if (!isLocked(l) || confirm(t().jump)) goTo("#/lesson/" + l.id); };
  const tabNow = () => (run.back === "#/letters" ? "letters" : run.back.startsWith("#/practice") ? "practice" : run.back.startsWith("#/ai") ? "ai" : "");
  function startRun(steps, lessonId, tip, back) {
    if (!lessonId) setBg(Math.floor(Math.random() * 221));
    run = { steps, i: 0, lessonId, back: back || home_(lessonId), first: 0, asked: 0, retried: new Set(), far: 0, given: {} };
    Voice.ready(steps.slice(0, 12).flatMap((q) => [q.say, q.hear, q.item && q.item.say].filter(Boolean)));
    if (tip) run.steps = steps[0] && steps[0].type === "hello" ? [steps[0], { type: "tip", tip }, ...steps.slice(1)] : [{ type: "tip", tip }, ...steps];
    chrome(tabNow()); step();
  }
  function startLesson(l) {
    const all = lessonsIn(trackOf(l.id)), older = [...new Set(all.slice(0, all.findIndex((x) => x.id === l.id)).flatMap((x) => x.items))].filter((it) => it.kind !== "sent" && !l.items.includes(it));
    const pic = setBg(lessons().indexOf(l));
    if (l.kind === "story") return story(l, pic);
    if (l.kind === "train") { app.replaceChildren(exams.train(l)); return chrome(""); }
    /* Unfinished: carry on from the same step, or start over. */
    const old = partOf(l.id), back = old && Resume.unpack(old, l, pic, Quiz, !!voice());
    if (back) {
      run = Object.assign(back, { lessonId: l.id, back: home_(l.id), items: l.kind === "checkpoint" ? [] : l.items, check: l.kind === "checkpoint" ? l.level : null, far: back.i, given: {}, waiting: true, culture: !!l.culture });
      chrome(tabNow());
      return screen([Guide.says(t().backAgain(partPct(l)), "wave", "stack"), h("h1", {}, l.title)],
        h("div", { class: "row2" }, btn(t().startOver, () => startOver(l), "btn"), mainBtn(t().resume, () => { run.waiting = false; step(); })));
    }
    /* Warm-up: words due for review first, otherwise older words from this track. */
    const track = new Set(all.flatMap((x) => x.items));
    const due = dueNow().filter((it) => track.has(it) && !l.items.includes(it) && it.kind !== "tone");
    const warm = [...Quiz.shuffle(due), ...Quiz.shuffle(older)];
    startRun([{ type: "hello", title: l.title, pic }, ...Quiz.lesson(l, !!voice(), older, warm)], l.id, l.tip);
    tally("start");
    run.items = l.kind === "checkpoint" ? [] : l.items;
    run.culture = !!l.culture;
    run.check = l.kind === "checkpoint" ? l.level : null;
  }
  const startOver = (l) => { keepPart(l.id, { at: Date.now() }); startLesson(l); };
  /* Look back at an earlier step. Answers already given stay as they were and are not scored again. */
  const goBack = () => { if (run.i > 0) { run.i--; step(); } };
  /* The lesson menu: the lessons on either side, and starting again. */
  function lessonMenu() {
    const l = run.lessonId && lessons().find((x) => x.id === run.lessonId);
    if (!l) return null;
    const row = (icon, label, fn, sub) => btn([h("span", { "aria-hidden": "true" }, icon), h("span", {}, label, sub ? h("small", {}, sub) : null)], fn, "mrow");
    const prev = beside(l.id, -1), after = beside(l.id, 1);
    const list = h("div", { class: "lmenu", hidden: true }, h("strong", {}, l.title),
      after ? row("⏭", t().nextLesson, () => openLesson(after), (isLocked(after) ? "🔒 " : "") + after.title) : null,
      prev ? row("⏮", t().prevLesson, () => openLesson(prev), prev.title) : null,
      row("↺", t().startOver, () => { if (!run.far || run.over || confirm(t().overSure)) startOver(l); }));
    const open = (on) => { list.hidden = !on; b.setAttribute("aria-expanded", String(on)); };
    const b = btn("☰", () => open(list.hidden), "lbtn", { "aria-label": t().lessonMenu, title: t().lessonMenu, "aria-expanded": "false" });
    const box = h("div", { class: "lmenubox" }, b, list);
    box.addEventListener("keydown", (e) => { if (e.key === "Escape") { open(false); b.focus(); } });
    box.addEventListener("focusout", (e) => { if (e.relatedTarget && !box.contains(e.relatedTarget)) open(false); });
    return box;
  }
  /* The volume, one tap away in every lesson. */
  function volumeMenu() {
    const list = h("div", { class: "lmenu vols", hidden: true }, h("strong", {}, t().volume), studio.volumes());
    const open = (on) => { list.hidden = !on; b.setAttribute("aria-expanded", String(on)); };
    const b = btn("🔊", () => open(list.hidden), "lbtn", { "aria-label": "🔊 " + t().volume, title: t().volume, "aria-expanded": "false" });
    const box = h("div", { class: "lmenubox" }, b, list);
    box.addEventListener("keydown", (e) => { if (e.key === "Escape") { open(false); b.focus(); } });
    return box;
  }
  /* On a phone the tabs make room while something is typed, and come back when the field loses the focus. A tap on a
   * button takes the focus first, so the page would move under the finger and the tap would miss: keep it in the field. */
  app.addEventListener("mousedown", (e) => { if (document.activeElement && document.activeElement.matches(".lesson input") && e.target.closest(".lesson button")) e.preventDefault(); });
  document.addEventListener("pointerdown", (e) => { const m = document.querySelector(".lmenu:not([hidden])"); if (m && !m.parentNode.contains(e.target)) { m.hidden = true; m.previousSibling.setAttribute("aria-expanded", "false"); } });
  function screen(body, footer) {
    Voice.stop(); hush(); sweep();
    const pct = Math.round(100 * Math.max(run.i, run.far || 0) / run.steps.length);
    const canBack = run.i > 0 && !run.over && !run.waiting;
    const now = run.lessonId && lessons().find((x) => x.id === run.lessonId);
    app.replaceChildren(h("div", { class: "lesson col" }, now ? h("h1", { class: "unseen" }, now.title) : null,
      h("div", { class: "lbar" }, btn("✕", leave, "lbtn", { "aria-label": t().close, title: t().close }),
        run.story || run.over || run.waiting ? null : btn("‹ " + t().stepBack, goBack, "lbtn", { disabled: !canBack }),
        h("div", { class: "prog" }, h("i", { style: `width:${pct}%` })), volumeMenu(), lessonMenu()),
      h("div", { class: "stage" }, body), h("div", { class: "foot" }, footer)));
    window.scrollTo(0, 0);
  }
  /* run.far is the furthest step reached; run.i is the one on screen. */
  const reach = (i) => { if (i > run.far) { run.far = i; keepRun(i); } };
  const next = () => { run.i++; reach(run.i); step(); };
  const mainBtn = (label, fn) => btn(label, fn, "btn main");

  function step() {
    const s = run.steps[run.i];
    if (!s) return finish();
    if (s.type === "hello") return screen([Guide.says(lines().intro(s.title, s.pic.caption), "wave", "stack"), h("div", { class: "peek" })], mainBtn(t().cont, next));
    if (s.type === "tip" && run.culture) return screen([Guide.draw("idle"), studio.noteCard(s.tip)], mainBtn(t().gotIt, next));
    if (s.type === "tip") return screen([mascot(), h("div", { class: "bubble" }, s.tip.split("\n").map((p) => h("p", {}, p)))], mainBtn(t().gotIt, next));
    if (s.type === "teach") {
      const it = s.item;
      screen([h("span", { class: "new" }, t().newItem), h("div", { class: "card teach" }, itemFace(it))], mainBtn(t().gotIt, next));
      const own = (L().says || {})[it.kind], say = own ? own(it) : it.say;
      if (say) speak(say, false, true);
      return;
    }
    if (s.type === "talk") return screen([h("h2", {}, t().talks), studio.talkPlayer(s.talk, next)], h("div", {}));
    if (s.type === "match") return matching(s);
    return ask(s);
  }

  const byText = new Map();
  function wordBy(text) {
    if (!byText.has(course)) { const m = new Map(); for (const w of Quiz.cards(L())) for (const k of [w.front, w.back]) if (!m.has(k)) m.set(k, w); byText.set(course, m); }
    return byText.get(course).get(text) || null;
  }
  /* Choices drawn as melodies: "low mid" is two syllables, a low tone and a mid one. */
  const beatFace = (s) => { const b = beat(s); b.setAttribute("aria-hidden", "true"); return b; };
  const tuneFace = (tones) => { const box = h("span", { class: "tune" }); box.innerHTML = Tones.draw("", { tones, height: 46, unit: 22, small: true }); return tones.includes(" ") ? box : [box, h("small", { class: "say" }, t().tones[tones])]; };
  function ask(q) {
    let answered = false, helped = false, tried = false;
    /* A first wrong answer gets a hint and a second try: putting it right yourself teaches more than being shown.
     * Not in a checkpoint, not in the gym (there the ear learns from hearing both at once), not with two choices. */
    const second = !run.check && !run.gym && !run.retried.has(q.id) && !(q.type === "choice" && q.options.length < 3);
    const past = run.i < run.far; /* being looked back at */
    const foot = h("div", {});
    const hide = plain() && !scripted(q.id);
    const show = (x) => (hide && !canRead(x) ? latin(x) : x);
    const note = q.note && hide ? q.note.replace(new RegExp(L().script.source + "+\\s*", "g"), "") : q.note;
    const under = (x) => (q.pair ? null : soundOf(x) ? h("small", { class: "say" }, soundOf(x)) : hide && canRead(x) && isWord(x) ? h("small", { class: "say" }, latin(x)) : null);
    const judge = (given, el) => {
      if (answered) return;
      const g = Quiz.grade(q, given), ok = g.ok, again = run.retried.has(q.id);
      if (!tried) {
        if (!again) { run.asked++; if (ok) run.first++; }
        if (!q.ai) record(q, ok, g.near, helped);
        else logDay(0, 1, ok ? 1 : 0);
        keep();
        if (!ok && !again) { run.retried.add(q.id); run.steps.push(q); }
        if (!ok && second) { tried = true; chime("wrong"); return retry(given, el); }
      }
      answered = true;
      chime(ok ? "right" : "wrong");
      run.given[run.i] = given;
      reach(run.i + 1); /* answered, so a later visit goes on from the next one */
      reveal(g, given, el);
    };
    /* A hint in place of the answer. The question stays open. */
    const retry = (given, el) => {
      const x = Quiz.hint(q, given), heard = q.type === "speak";
      if (el) { el.classList.add("wrong"); el.disabled = true; }
      const text = heard ? t().heardYou(given.split("\n")[0]) : x.start !== undefined ? t().startRight(x.start, q.words.length) : x.letters ? [x.close ? t().almost + " " : null, t().startsWith(x.letters)] : t().notYet2;
      const own = !heard && x.pick && q.type === "choice" ? h("div", { class: "cmp picked" }, btn("🔊", () => speak(x.pick.say), "btn round", { "aria-label": t().listen }), h("div", {}, h("small", {}, t().youPicked), h("div", {}, h("b", {}, L().ownScript ? rom(x.pick.reading) : x.pick.front), " ", x.pick.back))) : null;
      const old = foot.querySelector(".hintbox"); if (old) old.remove();
      foot.prepend(h("div", { class: "hintbox", role: "status" }, h("strong", {}, t().tryOnce), h("p", {}, text), own, btn(t().showMe, () => { answered = true; run.given[run.i] = given; reach(run.i + 1); reveal({ ok: false }, given, null); }, "btn link")));
      if (keepStart) keepStart(x.start || 0);
      if (heard && hintLine) hintLine();
      const box = app.querySelector(".stage input:not([hidden])");
      if (box && !box.hidden && q.type !== "choice" && matchMedia("(hover: hover)").matches) { box.focus({ preventScroll: true }); box.select(); }
      if (q.hear) speak(q.hear, true, true, q.voice, q.who);
    };
    let keepStart = null, hintLine = null; /* set below by the kinds of question that need them */
    /* Show how it went. g is null for an answer from an earlier visit, which is not remembered. */
    const reveal = (g, given, el) => {
      const ok = !!g && g.ok, it = Quiz.items.get(q.id);
      if (el) el.classList.add(ok ? "right" : "wrong");
      /* After a wrong pick, show which one is right among the choices too. */
      if (!ok) for (const b of app.querySelectorAll(".stage .opt")) if (b.dataset.o === q.answer) b.classList.add("right");
      const line = (label, w, cls) => h("div", { class: "cmp " + (cls || "") }, btn("🔊", () => speak(w.say), "btn round", { "aria-label": t().listen }), tuneOf(w.reading, w.say, { height: 34, unit: 24, small: true }), h("div", {}, label ? h("small", {}, label) : null, h("div", {}, h("b", {}, L().ownScript ? rom(w.reading) : w.front), " ", w.back)));
      let body;
      if (q.compare) body = q.compare.map((x) => line(null, x, x.say === q.hear || x.say === q.say ? "target" : ""));
      else if (it && it.kind === "word") {
        /* A wrong choice is a word too: say what it was, so the two are told apart next time. */
        const other = !ok && q.type === "choice" && !q.melody && typeof given === "string" ? wordBy(given) : null;
        body = [other && other.key !== it.key ? line(t().pickedIs, other, "picked") : null, line(other ? t().correctIs : null, it, "target"), q.beat ? h("div", { class: "note" }, beat(q.answer), " ", t().beatTip) : null, ok && g.near ? h("div", {}, `${t().spelling} ${q.answer}`) : null];
      } else if (it && it.kind === "sent") {
        body = h("div", { class: "cmp target" }, btn("🔊", () => speak(it.say, false, false, null, it.s.who), "btn round", { "aria-label": t().listen }), h("div", {}, it.reading ? [h("div", {}, rom(it.reading)), inScript(it.words) ? h("div", { class: "thai" }, it.text) : null] : h("div", {}, h("b", {}, it.text)), h("div", {}, it.mean), ok && g.near ? h("small", {}, t().spelling) : null));
      } else if (it && it.kind === "pair") {
        body = [[it.a, it.b].map((x) => h("div", { class: "cmp " + (x === q.answer ? "target" : "") }, btn("🔊", () => speak(x, false, false, q.voice), "btn round", { "aria-label": `${t().listen}: ${x}` }), h("div", {}, h("b", {}, x)))), h("div", { class: "note" }, it.why)];
      } else body = [ok ? null : h("div", {}, `${t().answerIs} ${q.type === "build" && hide ? q.words.map(latin).join(" ") : show(q.answer)}`), ok && g.near ? h("div", {}, `${t().spelling} ${q.type === "build" && hide ? q.words.map(latin).join(" ") : q.answer}`) : null, note ? h("div", { class: "note" }, note) : null, q.say ? sound(q.say) : null];
      const m = run.review && it && state.mem[q.id];
      foot.replaceChildren(h("div", { class: "sheet " + (g ? (ok ? "right" : "wrong") : "past"), role: "status" },
        h("div", { class: "verdictrow" }, past ? null : Guide.draw(ok ? "happy" : "sad"), h("strong", {}, !g ? t().answeredBefore : ok && tried ? t().fixedIt : Guide.one(ok ? lines().good : lines().bad)), m ? h("small", {}, t().ownWord(m[3] - Memory.day())) : null),
        body, past ? null : ai.why(q, given), mainBtn(t().cont, next)));
      foot.querySelector(".main").focus({ preventScroll: true });
    };
    const head = [h("h2", {}, q.ask), q.big ? h("div", { class: "glyph" + (show(q.big).length > 3 ? " word" : "") }, hide && !canRead(q.big) && isWord(q.big) ? rom(show(q.big)) : show(q.big), under(q.big)) : null, q.big && q.say && !q.hear && q.type === "choice" ? h("div", { class: "hear" }, sound(q.say)) : null, q.show ? h("div", { class: "bubble " + (q.ai ? L().type : L().meanType) }, q.gap ? q.show : show(q.show)) : null,
      q.gap ? h("div", { class: "bubble gap" }, q.gap.map((w, i) => [i ? " " : "", w === null ? h("span", { class: "blank", "aria-label": "…" }) : show(w)])) : null,
      q.hear ? h("div", { class: "hear" }, btn("🔊", () => speak(q.hear, false, false, q.voice, q.who), "btn ear", { "aria-label": t().listen }), btn("🐢", () => speak(q.hear, true, false, q.voice, q.who), "btn round", { "aria-label": t().slow })) : null];
    if (q.type === "choice") {
      screen([...head, h("div", { class: "options" + (q.options.some((o) => show(o).length > 26) ? " one" : "") }, q.options.filter((o, i, all) => o === q.answer || (show(o) !== show(q.answer) && all.findIndex((x) => show(x) === show(o)) === i)).map((o, i) => btn(q.melody ? tuneFace(o) : q.beat ? beatFace(o) : [show(o), under(o)], (e) => judge(o, e.currentTarget), "opt" + (past && o === q.answer ? " right" : ""), { "data-o": o, "data-n": String(i + 1), "aria-label": q.melody ? o.split(" ").map((x) => t().tones[x]).join(", ") : q.beat ? t().beatOf(o.indexOf("1") + 1, o.length) : null })))], foot);
    } else if (q.type === "type") {
      const go = () => { if (box.value.trim()) judge(box.value); };
      const box = h("input", { class: "typein", placeholder: t().typeHere, "aria-label": q.ask, autocomplete: "off", autocapitalize: "off", spellcheck: "false", onkeydown: (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } } }); /* or the same key press would also press Continue, and skip the feedback */
      foot.append(mainBtn(t().check, go));
      screen([...head, box, t().noMarks ? h("p", { class: "muted small" }, t().noMarks) : null], foot);
      box.focus();
    } else if (q.type === "speak") {
      const status = h("p", { class: "muted", role: "status" });
      const hint = h("p", { class: "rom", hidden: true }, q.hint);
      const mic = btn(t().micTap, () => hearMe({
        start: () => { mic.disabled = true; status.textContent = t().micNow; },
        got: (alts) => { status.textContent = `${t().micHeard} ${alts[0]}`; judge(alts.join("\n")); },
        end: (heard, why) => { mic.disabled = false; if (!heard && !answered) status.replaceChildren(why + " ", h("a", { href: "#/sound", onclick: (e) => { e.preventDefault(); goTo("#/sound"); } }, t().micTest)); },
      }), "btn mic");
      hintLine = () => { helped = true; hint.hidden = false; };
      foot.append(btn(t().micSkip, () => { answered = true; next(); }, "btn link"));
      screen([...head, h("div", { class: "hear" }, mic, btn("💡", () => { helped = true; hint.hidden = false; }, "btn round", { "aria-label": "Hint" })), hint, status, h("p", { class: "muted small" }, t().micSends)], foot);
    } else {
      const picked = [];
      const tray = h("div", { class: "tray" }), bank = h("div", { class: "bank" });
      /* From memory: type it; the tiles are only a fallback. */
      if (q.recall) { tray.hidden = bank.hidden = true; }
      const reveal = q.recall ? btn(t().showTiles, (e) => { helped = true; tray.hidden = bank.hidden = false; e.currentTarget.remove(); }, "btn link") : null;
      const typed = h("input", { class: q.recall ? "typein" : null, placeholder: q.recall ? t().typeHere : t().typeInstead, "aria-label": t().typeInstead, autocomplete: "off", autocapitalize: "off", onkeydown: (e) => { if (e.key === "Enter") { e.preventDefault(); check(); } } });
      const draw = () => {
        tray.replaceChildren(...picked.map((i, at) => btn(show(q.tiles[i]), () => { if (!answered) { picked.splice(at, 1); draw(); } }, "tile")));
        bank.replaceChildren(...q.tiles.map((w, i) => btn(show(w), () => { if (!answered && !picked.includes(i)) { typed.value = ""; picked.push(i); draw(); } }, "tile" + (picked.includes(i) ? " used" : ""))));
      };
      /* After a wrong try the tiles that are right stay where they are. */
      keepStart = (n) => { if (picked.length) { picked.length = n; draw(); } };
      const check = () => { const given = typed.value.trim() || picked.map((i) => q.tiles[i]).join(q.joiner); if (given) judge(given); };
      draw();
      foot.append(mainBtn(t().check, check));
      screen([...head, q.recall ? typed : null, reveal, tray, bank, q.recall ? null : typed], foot);
      if (q.recall) typed.focus();
    }
    if (past) {
      answered = true;
      const given = run.given[run.i];
      for (const x of app.querySelectorAll(".stage input, .stage .mic")) { x.disabled = true; if (x.matches("input") && typeof given === "string") x.value = given; }
      return reveal(typeof given === "string" ? Quiz.grade(q, given) : null, given, [...app.querySelectorAll(".opt")].find((b) => b.dataset.o === given));
    }
    if (q.hear) speak(q.hear, false, true, q.voice, q.who);
  }

  function matching(s) {
    let first = null, left = s.pairs.length;
    const foot = h("div", {});
    const tile = (text, id, side) => btn(text, (e) => {
      const el = e.currentTarget;
      if (side === "left") { const it = Quiz.items.get(id); if (it && it.say) speak(it.say, false, true); }
      if (el.classList.contains("right")) return;
      if (!first || first.side === side) { if (first) first.el.classList.remove("sel"); first = { el, id, side }; el.classList.add("sel"); return; }
      const a = first; first = null; a.el.classList.remove("sel");
      if (a.id === id) {
        a.el.classList.add("right"); el.classList.add("right"); chime("right");
        if (!--left) { reach(run.i + 1); foot.replaceChildren(mainBtn(t().cont, next)); }
      } else { for (const x of [a.el, el]) { x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 500); } chime("wrong"); }
    }, "opt");
    const label = (p, side) => (side === "left" && plain() && !scripted(p.id) && !canRead(p.left) ? latin(p[side]) : p[side]);
    const col = (side) => h("div", {}, Quiz.shuffle(s.pairs).map((p) => tile(label(p, side), p.id, side)));
    screen([h("h2", {}, s.ask), h("div", { class: "match" }, col("left"), col("right"))], foot);
    if (run.i < run.far) { for (const x of app.querySelectorAll(".match .opt")) x.classList.add("right"); foot.replaceChildren(mainBtn(t().cont, next)); }
  }

  function finish() {
    const pct = run.asked ? Math.round(100 * run.first / run.asked) : 100;
    const xp = 10 + Math.round(pct / 10) + (run.check ? 20 : 0);
    /* A checkpoint counts as done, and earns the certificate, only at 80% or more. */
    const passed = !run.check || pct >= 80;
    if (run.lessonId && passed) { const k = course + "." + run.lessonId; if (!state.best[k] || pct > state.best[k].pct) state.best[k] = { pct, at: Date.now() }; }
    if (run.check && passed) { state.certs = state.certs || {}; const k = course + "." + run.check; if (!state.certs[k] || pct > state.certs[k].pct) state.certs[k] = { pct, at: Date.now() }; }
    if (run.gym) { state.gym = { day: today(), course }; did("ear"); }
    const step = run.gym ? "ear" : run.review ? "refresh" : run.lessonId ? (trackOf(run.lessonId) ? "read" : PATH.core(lessons().find((l) => l.id === run.lessonId)) ? "learn" : null) : null;
    if (step) did(step === "refresh" && plan()[course + ".refresh"] ? "more" : step);
    if (run.lessonId && trackOf(run.lessonId)) did("read");
    tally("done");
    const kept = run.review ? t().finishReview(new Set(run.steps.map((q) => q.id)).size) : run.fresh ? t().finishNew(run.fresh) : null;
    run.over = true;
    if (run.lessonId) keepPart(run.lessonId, { at: Date.now() });
    reward(xp);
    run.i = run.steps.length;
    const items = (run.items || []).filter((it) => recapFace(it));
    const missed = run.retried || new Set(), back = run.back;
    const recap = items.length ? h("div", { class: "recap" }, h("h3", {}, t().recap), items.slice(0, 15).map((it) => {
      const f = recapFace(it), miss = missed.has(it.id);
      return h("div", { class: "rrow" + (miss ? " miss" : "") }, h("div", {}, h("b", {}, f.rom ? rom(f.a) : f.a), h("small", {}, f.b + (miss ? " · ✗ " + t().missed : ""))), f.say ? btn("🔊", () => speak(f.say), "btn round", { "aria-label": t().listen }) : null);
    })) : null;
    const again = items.length ? btn(t().again, () => startRun(Quiz.shuffle(items).slice(0, 10).map((it, i) => Quiz.question(it, !!voice(), [0, 3, 1][i % 3])), null, null, back), "btn") : null;
    const nextLes = run.lessonId && passed && beside(run.lessonId, 1);
    const checkNote = run.check ? (passed ? h("div", { class: "passed" }, h("h2", {}, "🏅 " + t().levelPassed(levelInfo(run.check).name)), h("a", { class: "btn", href: "#/cert/" + run.check }, t().seeCert), exams.levels().includes(run.check) ? h("a", { class: "btn", href: "#/exam/" + run.check }, t().ex.after(run.check)) : null) : h("p", { class: "bubble" }, t().notYet)) : null;
    screen([Guide.says(passed ? lines().done : Guide.one(lines().bad), passed ? "happy" : "sad", "stack"), h("h1", {}, t().done), checkNote, kept ? h("p", { class: "kept" }, kept) : null, froze ? h("p", { class: "bubble" }, t().frozeUsed(froze)) : null, h("div", { class: "scores" }, h("div", { class: "score" }, h("b", {}, "+" + xp), "XP"), h("div", { class: "score" }, h("b", {}, pct + "%"), t().accuracy), h("div", { class: "score" }, h("b", {}, "🔥 " + streakNow()), t().streak)), recap, again, onPaper(run)],
      step && passed ? h("div", { class: "finishnav" }, after(step), nextLes ? btn(t().nextLesson, () => openLesson(nextLes), "btn link") : null) : nextLes ? h("div", { class: "row2" }, btn(t().toPath, leave, "btn"), mainBtn(t().nextLesson, () => openLesson(nextLes))) : mainBtn(t().cont, leave));
    if (pct >= 60) confetti();
    chime("done");
  }

  /* After a lesson with new letters: the same ones on paper, and out loud. */
  function onPaper(r) {
    const mine = [...new Set((r.items || []).filter((it) => L().alphabet.letterKinds.includes(it.kind) && (it.c || it.a)).map((it) => (it.c || it.a).ch))], all = (window.SHEETS[course] || { all: [] }).all;
    const list = mine.map((ch) => all.find((x) => x[0] === ch)).filter(Boolean);
    return r.lessonId && trackOf(r.lessonId) && list.length ? h("div", { class: "row center" }, h("a", { class: "btn-main", href: "#/write/from/" + encodeURIComponent(list.join(".")) }, "✏️ " + t().wr.lessonLink), h("a", { class: "btn", href: "#/sheets/trace/" + encodeURIComponent(list.join(".")) }, "🖨️ " + t().sh.lessonLink), h("a", { class: "btn", href: "#/drills/mouth/" + encodeURIComponent(L().ownScript ? mine[0] : mine[0].toLowerCase()) }, "🗣️ " + t().dr.lessonLink)) : null;
  }

  /* One line per item for the end-of-lesson recap. */
  function recapFace(it) {
    const own = (L().recaps || {})[it.kind];
    if (own) return own(it);
    if (it.kind === "word" && plain() && !canRead(it.key)) return { a: it.reading, rom: true, b: it.back, say: it.say };
    if (it.kind === "word" || it.kind === "read") return { a: L().ownScript ? `${it.front}  ${it.reading}` : it.front, b: it.back, say: it.say };
    if (it.kind === "sent") return { a: it.reading && !inScript(it.words) ? it.reading : it.text, b: it.mean, say: it.say };
    return null;
  }

  function story(l, pic) {
    const r = l.read, text = r.text, other = r.mean;
    run = { steps: [1], i: 0, lessonId: l.id, back: home_(l.id), first: 0, asked: r.q.length, story: true, given: {} };
    if (!partOf(l.id)) tally("start");
    const ans = Object.assign({}, (partOf(l.id) || {}).ans); /* questions answered on an earlier visit */
    chrome(tabNow());
    const tr = h("p", { hidden: true }, other), foot = h("div", {});
    let answered = 0;
    /* Every word can be tapped for its meaning; words not met yet are underlined. */
    const known = knownWords(), tokens = L().split(text);
    const gloss = h("div", { class: "gloss", role: "status" });
    const lookup = (x) => L().find(x.k);
    let roman = plain() && !tokens.every((x) => x.sep || canRead(x.t));
    const body = h("p", { class: "story " + L().type });
    /* Read-along: the text is spoken a phrase at a time, and the phrase being said is lit. */
    const parts = window.VoiceKey.parts(text), who = L().ownScript ? window.VoiceKey.voiceOf(text) : "f";
    let reading = 0;
    const solid = (x) => x.replace(/\s/g, "").length, ends = parts.reduce((a, p) => [...a, (a[a.length - 1] || 0) + solid(p)], []);
    const light = (n) => { for (const b of body.querySelectorAll(".phr")) b.classList.toggle("now", b.dataset.p === String(n)); };
    const readBtn = btn("▶ " + t().play, async () => {
      if (reading) { reading = 0; Voice.stop(); light(-1); readBtn.textContent = "▶ " + t().play; return; }
      const mine = reading = Date.now(); readBtn.textContent = "■ " + t().stop;
      for (let n = 0; n < parts.length && reading === mine && body.isConnected; n++) { light(n); await speak(parts[n], false, true, null, who); await Voice.wait(260); }
      if (reading === mine) { reading = 0; light(-1); readBtn.textContent = "▶ " + t().play; }
    }, "btn");
    let count = 0;
    const draw = () => { count = 0; body.replaceChildren(...tokens.flatMap((x) => { const n = ends.findIndex((e) => count < e); count += solid(x.t); return [face(x)].flat().map((k) => (k.nodeType ? (k.classList.add("phr"), k.dataset.p = n, k) : k)); })); };
    const face = (x) => {
      if (x.sep) return roman ? x.t.replace(/\s+/g, " ") : x.t;
      const w = lookup(x), isNew = !known.has(x.k);
      const label = roman && w ? rom(w.reading) : x.t;
      const b = h("button", { type: "button", class: "wd" + (isNew && w ? " unk" : ""), onclick: () => {
        gloss.replaceChildren(w ? h("div", {}, h("b", {}, L().ownScript ? `${x.t}  ${w.reading}` : x.t), " = ", w.back, w.untaught ? h("small", { class: "muted" }, " · " + t().notTaught) : null, sound(x.t)) : h("div", {}, x.t));
      } }, label);
      return roman ? [b, " "] : b;
    };
    draw();
    const romBtn = L().ownScript ? btn(t().romToggle, () => { roman = !roman; draw(); }, "btn") : null;
    screen([Guide.says(lines().intro(l.title, pic && pic.caption), "wave", "react"), h("h2", {}, t().read), h("div", { class: "card" }, body, gloss, h("p", { class: "muted small" }, t().tapWords), h("div", { class: "row center" }, readBtn, romBtn, btn(t().showTr, () => { tr.hidden = !tr.hidden; })), tr),
      r.q.map(([q, opts], n) => {
        const face = (o) => [...box.children].find((b) => b.textContent === o);
        const pick = (o) => {
          box.dataset.done = "1";
          const ok = o === opts[0];
          face(o).classList.add(ok ? "right" : "wrong");
          if (ok) run.first++; else face(opts[0]).classList.add("right");
          if (++answered === r.q.length) foot.replaceChildren(mainBtn(t().cont, finish));
          return ok;
        };
        const box = h("div", { class: "options" }, Quiz.shuffle(opts).map((o) => btn(o, () => {
          if (box.dataset.done) return;
          chime(pick(o) ? "right" : "wrong");
          ans[n] = opts.indexOf(o);
          keepPart(l.id, { at: Date.now(), ans: { ...ans } });
        }, "opt")));
        if (opts[ans[n]] !== undefined) pick(opts[ans[n]]);
        return h("div", {}, h("h3", {}, q), box);
      })], foot);
  }

  /* ── reading room ── */
  /* Words the learner has met in lessons they finished. */
  function knownWords() {
    const k = new Set();
    for (const l of lessons()) if (done(l.id)) for (const it of l.items) {
      if (it.key) k.add(it.key);
      if (L().joiner) { if (it.front || it.text) for (const x of L().split((it.front || it.text).toLowerCase())) if (!x.sep) k.add(x.k); } else if (it.kind === "read") k.add(it.front); else if (it.kind === "sent") it.words.forEach((w) => k.add(w));
    }
    return k;
  }
  const stories = () => lessons().filter((l) => l.kind === "story");
  const fit = (l, known) => Reader.coverage(L().split(l.read.text), known, L().counts);
  const fitLabel = (p) => (p >= 0.95 ? ["good", t().fitGood] : p >= 0.85 ? ["stretch", t().fitStretch] : ["hard", t().fitHard]);
  function ranked() {
    const known = knownWords();
    return stories().map((l) => ({ l, p: fit(l, known), read: !!done(l.id) })).sort((a, b) => (a.read - b.read) || (b.p - a.p));
  }
  /* The best-fitting unread story; the same one all day. */
  function storyOfDay() {
    const pick = ranked().filter((x) => !x.read && x.p >= 0.85);
    if (!pick.length) return null;
    const best = pick.filter((x) => x.p >= pick[0].p - 0.03), x = best[Date.parse(today()) / 864e5 % best.length | 0];
    return h("a", { class: "resume", href: "#/lesson/" + x.l.id }, `${t().storyToday}: ${x.l.title.replace(/^(Story|Reading): /, "")}`);
  }
  function readingRoom() {
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/practice" }, "← " + t().practice)), h("h1", {}, "📖 " + t().room), h("p", {}, t().roomIntro),
      h("div", { class: "rooms" }, ranked().map(({ l, p, read }) => {
        const [cls, label] = fitLabel(p);
        return h("a", { class: "room " + cls, href: "#/lesson/" + l.id }, h("b", {}, (read ? "✅ " : "") + l.title.replace(/^(Story|Reading): /, "")),
          h("span", { class: "bar" }, h("i", { style: `width:${Math.round(p * 100)}%` })), h("small", {}, `${Math.round(p * 100)}% ${t().wordsKnown} · ${label}`));
      })));
  }

  /* ── the gym: a few minutes on the sounds that are hardest to tell apart ── */
  const gymDone = () => state.gym && state.gym.day === today() && state.gym.course === course;
  function startGym() {
    const audio = !!voice(), steps = L().gym ? L().gym(audio, { Tones, Quiz, learned: learned() }) : session(["word"], 2);
    startRun(steps, null, audio ? null : t().gymNoVoice);
    run.gym = true;
  }

  /* Items from lessons already finished; before that, from the first few lessons. */
  function learned(abc = false) {
    const all = lessonsIn(abc), mine = all.filter((l) => done(l.id));
    return [...new Set((mine.length >= 3 ? mine : all.slice(0, 6)).flatMap((l) => l.items))];
  }
  function session(kinds, variant, size = 12, abc = false) {
    let have = learned(abc).filter((it) => kinds.includes(it.kind));
    /* Nothing of this kind reached yet: use the first ones in the course. */
    if (!have.length) have = lessonsIn(abc).flatMap((l) => l.items).filter((it) => kinds.includes(it.kind)).slice(0, 24);
    const pool = Quiz.shuffle(have).slice(0, size);
    return pool.map((it) => Quiz.question(it, !!voice(), variant === undefined ? Math.floor(Math.random() * 3) : variant));
  }
  function drillItems() {
    const face = (it) => (it.kind === "word" || it.kind === "read" ? `${it.front} = ${it.back}` : it.kind === "sent" ? `${it.text} = ${it.mean}` : it.letters || null);
    const weak = dueNow();
    return [...Quiz.shuffle(weak).slice(0, 6), ...Quiz.shuffle(learned()).slice(0, 12)].map(face).filter(Boolean).slice(0, 12);
  }
  function runDrill(questions) {
    startRun(questions.map((q, i) => ({ id: "ai:" + i, ai: true, type: "choice", ask: q.ask || t().whatMeans, show: q.prompt, answer: q.answer, options: Quiz.shuffle(q.options), note: q.note })));
  }
  /* Reviews mix recognizing and recalling, so words are pulled from memory, not just recognized. */
  const reviewSteps = (due, size) => due.slice(0, size).map((it, i) => {
    /* The better a word is known, the more is asked: from picking it out, to hearing it, to producing it. */
    const s = Memory.strength(state.mem[it.id]), kinds = it.kind === "word" ? { 1: [0, 2, 1], 2: [3, 2, 1, 6], 3: [3, 2] } : it.kind === "sent" ? { 1: [0, 2], 2: [2, 5, 3], 3: [3, 4, 2] } : null;
    const list = kinds && kinds[Math.max(1, Math.min(3, s))];
    return Quiz.question(it, !!voice(), list ? list[i % list.length] : undefined);
  });
  /* A session on one section of the path, reached or not. */
  function topicSteps(s) {
    const items = [...new Set(s.lessons.flatMap((l) => l.items))].filter((it) => ["word", "sent"].includes(it.kind));
    const m = Quiz.match(items), kinds = [0, 5, 1, 3, 2];
    return [...(m ? [m] : []), ...Quiz.shuffle(items).slice(0, 12).map((it, i) => Quiz.question(it, !!voice(), kinds[i % 5]))];
  }
  const longMix = () => Quiz.shuffle(learned().filter((it) => ["word", "sent"].includes(it.kind))).slice(0, 30).map((it, i) => Quiz.question(it, !!voice(), [0, 5, 1, 3, 2][i % 5]));
  function practiceView() {
    const due = dueIds().length, q = t().quick;
    const go = (make) => () => { const steps = make(); if (steps.length) startRun(steps); else tell(t().nothing); };
    const matchRound = () => { const steps = []; for (let i = 0; i < 4; i++) { const m = Quiz.match(Quiz.shuffle(learned()).slice(0, 12)); if (m) steps.push(m); } return steps; };
    const card = (icon, title, sub, to) => (typeof to === "string" ? h("a", { class: "tile2", href: to }, h("span", { class: "ic", "aria-hidden": "true" }, icon), h("span", {}, h("b", {}, title), h("small", {}, sub))) : btn([h("span", { class: "ic", "aria-hidden": "true" }, icon), h("span", {}, h("b", {}, title), h("small", {}, sub))], to, "tile2"));
    const quick = (icon, label, make) => btn(`${icon} ${label}`, go(make), "btn");
    const words = ["word"], sents = ["sent"], has = (kind) => [...Quiz.items.values()].some((it) => it.kind === kind && Langs.ofItem(it.id) === L());
    return h("div", { class: "col pad wide" }, h("h1", {}, t().practice),
      h("section", { class: "duebox" + (due ? "" : " none") }, h("div", {}, h("h2", {}, due ? t().stepSub.refresh(due) : t().reviewNone), h("p", {}, due > pace().size ? t().capNote(pace().size) : due ? "" : t().nothing)), due ? mainBtn(t().review, startReview) : null),
      h("h2", {}, t().pr.ears), h("div", { class: "tiles" }, card("🎵", t().gymName, (gymDone() ? "✓ " : "") + t().stepSub.ear, startGym), card("👂", t().hear, t().hearSub, "#/hear"), card("📻", t().tale, t().taleSub, "#/tale"), card("🎧", t().listenMode, t().listenSub, "#/listen")),
      h("h2", {}, t().pr.voice), h("div", { class: "tiles" }, card("🎙️", t().studio, t().studioSub, "#/speak"), card("💬", t().talks, t().talksSub, "#/talks"), card("⏱️", t().speed, t().speedSub, "#/speed"), card("✨", t().aiTab, ai.pitch(), "#/ai")),
      h("h2", {}, t().pr.eyes), h("div", { class: "tiles" }, window.SHEETS[course] ? card("✏️", t().wr.card, t().wr.sub, "#/write") : null, card("📖", t().room, t().tapWords, "#/read"), card("🗒️", t().phrases, t().phrasesSub, "#/phrases"), card("📊", t().test, t().testSub, "#/test"), exams.levels().length ? card("📝", t().ex.name, t().ex.sub, "#/exam") : null),
      h("h2", {}, t().pr.quick), h("div", { class: "row quick" }, [
        quick("📚", q.words, () => session(words)), quick("✍️", q.type, () => session(words, 3)), voice() ? quick("👂", q.hear, () => session(words, 2)) : null,
        L().tune ? quick("〰️", q.melody, () => session(words, 6)) : null, L().beats && voice() ? quick("🥁", q.beat, () => Quiz.shuffle(learned().concat(all_().slice(0, 40).flatMap((l) => l.items)).filter((it, i, a) => it.kind === "word" && L().beats(it.w) && a.indexOf(it) === i)).slice(0, 12).map((it) => Quiz.question(it, true, 6))) : null, Rec ? quick("🗣️", q.speech, () => session(words, 4)) : null,
        quick("🧱", q.build, () => session(sents, 0, 8)), quick("✏️", q.fill, () => session(sents, 5, 10)), L().number ? quick("🔢", q.numbers, () => Quiz.numbers(course, voice())) : null,
        quick("🔗", q.match, matchRound), has("tone") ? quick("📐", q.spelling, () => Quiz.shuffle([...Quiz.items.values()].filter((it) => it.kind === "tone" && Langs.ofItem(it.id) === L())).slice(0, 12).map((it) => Quiz.question(it, voice()))) : null, quick("🏃", q.long, longMix)]),
      h("details", { class: "topics" }, h("summary", {}, t().byTopic), h("p", { class: "muted small" }, t().allTopics),
        h("div", { class: "row quick" }, PATH[course].filter((s) => !s.abc && !s.review).map((s) => quick(s.lessons[0].icon, s.title, () => topicSteps(s))))));
  }

  function alphabetArea() {
    const A = L().alphabet, go = (kinds) => () => startRun(session(kinds, undefined, 12, true));
    return h("div", { class: "area" }, h("div", { class: "col pad" }, h("h1", {}, t().letters), h("p", {}, A.intro),
      window.SHEETS[course] ? writing.card() : null, h("div", { class: "bigcards" }, window.SHEETS[course] ? sheets.card() : null, window.DRILLS[course] ? drills.card() : null),
      h("div", { class: "options" }, h("a", { class: "opt link", href: "#/chart" }, A.all), A.checker ? h("a", { class: "opt link", href: "#/tones" }, "🎵 " + t().checker) : null,
        btn(A.letters, go(A.letterKinds), "opt"), btn(A.reading, go(["read"]), "opt"))), home(true));
  }

  function lettersView() {
    const tile = (label, sub, say, cls, ch) => h("div", { class: "ltile" }, btn([h("span", { class: "g " + (cls || "") }, label), h("small", {}, sub)], () => speak(say), "plain"), ch ? h("a", { href: "#/write/" + encodeURIComponent(ch), title: t().trace, "aria-label": t().trace }, "✏️") : null);
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)), h("h1", {}, L().alphabet.all), L().alphabet.chart(tile, h));
  }
  function analyzerView() {
    const out = h("div", {});
    const input = h("input", { class: "th", placeholder: "e.g. บ้าน", "aria-label": "Thai syllable" });
    const show = () => {
      const a = input.value.trim() && window.Thai.analyze(input.value.trim());
      out.replaceChildren(a ? h("div", {}, h("table", {}, [["Consonant class", t().classes[a.cls]], ["Vowel", a.length], ["Ending", a.ending], ["Syllable", a.live ? "live" : "dead"], ["Tone mark", a.mark || "none"], ["Tone", a.tone]].map(([k, v]) => h("tr", {}, h("th", {}, k), h("td", {}, v)))), sound(input.value.trim()))
        : h("p", { class: "muted" }, input.value ? "That is not a single regular syllable." : ""));
    };
    input.addEventListener("input", show);
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)), h("h1", {}, t().checker), h("p", {}, "Type one Thai syllable to see how its tone is worked out. Irregular spellings are not covered."), input, out);
  }
  /* Sign in, register, or recover an account; or who is signed in. */
  function signInBox() {
    const box = h("div", { class: "col signin" }), msg = h("p", { role: "alert" });
    const who = LabAccount.user();
    const fail = (e) => { msg.textContent = t().errors[e && e.code] || t().errors.other; };
    if (who) box.append(h("p", {}, h("strong", {}, who)), btn(t().signOut, () => LabAccount.signOut().then(() => { state = load(); route(); })));
    else {
      const name = h("input", { placeholder: t().username, "aria-label": t().username, autocomplete: "username", autocapitalize: "off" });
      const pass = h("input", { type: "password", placeholder: t().password, "aria-label": t().password, autocomplete: "current-password" });
      const phrase = h("input", { class: "wide", placeholder: t().phrase, "aria-label": t().phrase });
      box.append(h("div", { class: "row" }, name, pass), h("div", { class: "row" },
        btn(t().signIn, () => LabAccount.signIn(name.value, pass.value).then(afterSignIn).then(() => { if (!course) location.hash = "#/"; route(); }, fail), "btn-main"),
        btn(t().register, () => LabAccount.register(name.value, pass.value).then((out) => {
          app.replaceChildren(h("div", { class: "q" }, h("p", {}, t().savePhrase), h("p", { class: "big" }, out.phrase), btn(t().saved, () => afterSignIn().then(route), "btn-main")));
        }, fail))),
        h("details", {}, h("summary", {}, t().recover), phrase, btn(t().recover, () => LabAccount.recover(name.value, phrase.value, pass.value).then(afterSignIn).then(route, fail))), msg);
    }
    return box;
  }
  /* The same before a language is chosen, for someone who has learned here before. */
  const signInFirst = () => h("div", { class: "col pad" }, h("p", { class: "back" }, h("a", { href: "#/" }, "‹ " + t().stepBack)), h("h1", {}, "Sign in"), h("h2", {}, "เข้าสู่ระบบ"), h("p", { class: "muted" }, t().sharedNote), signInBox());

  function accountView() {
    const root = h("div", { class: "col pad" }, h("div", { class: "tolabs" }, labsLink("btn labslink")), mascot(), h("h1", {}, t().me),
      h("a", { class: "tile2", href: "#/progress" }, h("span", { class: "ic" }, "📈"), h("span", {}, h("b", {}, t().progress), h("small", {}, t().stat.words + ", " + t().activity.toLowerCase()))),
      h("h2", {}, lines().yours), guidePicker(L().page, route),
      h("h2", {}, t().goalTitle), goalPicker(route), h("p", { class: "muted small" }, t().freezes(state.freezes || 0)), h("h2", {}, t().remindTitle2), reminderBox(),
      h("h2", {}, t().levels), h("div", {}, PATH.levels[course].levels.map((L) => h("details", { open: !!cert(L.id) }, levelHead(L.id), certLink(L.id)))), h("h2", {}, t().settings), h("p", {}, h("a", { class: "btn", href: "#/sound" }, "🔊 " + t().soundTitle)), toggle("sounds", "fx"), offlineBox(), window.Device.installed ? h("p", {}, btn("↻ " + t().renew, () => window.Device.renew())) : null, toggle("counts", "counts"), h("p", { class: "muted small" }, t().countsNote), h("p", {}, h("a", { class: "btn", href: "#/place" }, t().place)), h("p", { class: "muted small" }, t().voiceNote + " ", t().keys), L().ownScript ? h("p", {}, btn(`${t().scriptMode}: ${t().scriptModes[mode()]}`, () => { const all = ["learn", "on", "off"]; state.settings.letters = all[(all.indexOf(mode()) + 1) % 3]; save(); route(); })) : null, h("p", {}, btn(t().switchTo, switchCourse)), h("div", { class: "tiles" }, h("a", { class: "tile2", href: "#/check" }, h("span", { class: "ic", "aria-hidden": "true" }, "🔎"), h("span", {}, h("b", {}, t().checkVoices), h("small", {}, t().checkSub))), h("a", { class: "tile2", href: "#/record" }, h("span", { class: "ic", "aria-hidden": "true" }, "🎤"), h("span", {}, h("b", {}, t().recordVoices), h("small", {}, t().recordSub)))),
      h("h2", {}, t().signIn), h("p", { class: "muted" }, t().sharedNote));
    root.append(signInBox());
    const fail = () => tell(t().errors.other);
    const file = h("input", { type: "file", accept: "application/json", "aria-label": t().import });
    file.addEventListener("change", () => file.files[0] && file.files[0].text().then((x) => {
      const d = JSON.parse(x);
      if (!d || typeof d.best !== "object") return;
      state = remember(TSync.mergeState(state, Object.assign(d, { erased: state.erased }), false)); save(); route();
    }).catch(fail));
    root.append(h("h2", {}, t().export), btn(t().export, () => {
      window.Device.save("thai-lab-progress.json", new Blob([JSON.stringify(state)], { type: "application/json" }));
    }), h("h2", {}, t().import), file, eraseBox());
    return root;
  }

  /* Starting again. Signed in, there are two different things to want, and they are kept well apart: clearing this
   * device, with the account left as it is, or giving up the progress itself, everywhere. */
  function eraseBox() {
    const note = h("p", { role: "alert" }), who = LabAccount.user();
    if (!who || ADMIN) return h("div", { class: "row" }, btn(t().reset, () => { if (confirm(t().confirmReset)) { state = blank(); dropPapers(); write(key(), state); route(); } }));
    const here = btn(t().eraseHere, async () => {
      if (!confirm(t().eraseHereSure)) return;
      here.disabled = true; note.textContent = t().eraseWait;
      /* Only once the account has everything that is here, along with what other devices added. */
      await pull(true);
      if (!(await LabAccount.settle(state).catch(() => false)) || LabAccount.user() !== who) { here.disabled = false; note.textContent = t().eraseOffline; return; }
      dropPapers();
      await LabAccount.signOut();
      try { localStorage.removeItem("thailab.p.acct:" + who); localStorage.removeItem("thailab.p.guest"); } catch (e) { /* private mode */ }
      state = load(); route(); tell(t().erasedHere);
    });
    const name = h("input", { "aria-label": t().eraseType(who), placeholder: who, autocomplete: "off", autocapitalize: "off", spellcheck: "false", oninput: () => { all.disabled = name.value.trim().toLowerCase() !== who; } });
    const all = btn(t().eraseAll, async () => {
      all.disabled = true; note.textContent = t().eraseWait;
      const old = state;
      state = Object.assign(blank(), { erased: Date.now(), settings: old.settings });
      if (!(await LabAccount.settle(state).catch(() => false))) { if (LabAccount.user() === who) LabAccount.push(old); state = old; note.textContent = t().eraseOffline; all.disabled = false; return; }
      dropPapers(); save(); route(); tell(t().erasedAll);
    }, "btn danger", { disabled: true });
    return h("div", { class: "erase" }, h("h2", {}, t().eraseTitle), h("p", { class: "muted small" }, t().eraseHereSub), h("p", {}, here),
      h("details", {}, h("summary", {}, t().eraseAll), h("p", {}, t().eraseAllSub), h("p", {}, t().eraseType(who)), h("div", { class: "row" }, name, all)), note);
  }

  /* Save the program and every clip in this browser (sw.js keeps them). */
  const SOUNDS = "thailab-audio-4"; /* the same as in sw.js: what was saved before the clips were remade no longer counts */
  const offlineKey = () => `thailab.offline.${course}.${SOUNDS.slice(14)}`;
  function offlineBox() {
    if (!("serviceWorker" in navigator) || !window.caches) return null;
    const note = h("p", { class: "muted small", role: "status" }, t().offlineSub);
    const b = btn(t().offline, async () => {
      b.disabled = true;
      try {
        const all = Voice.allClips(course), box = await caches.open(SOUNDS);
        let n = 0;
        const have = new Set((await box.keys()).map((r) => r.url)), left = all.filter((u) => !have.has(u));
        for (let i = 0; i < left.length; i += 12) { await Promise.all(left.slice(i, i + 12).map(async (u) => { const r = await fetch(u, { cache: "no-cache" }); if (!r.ok) throw new Error(u); await box.put(u, r); })); n = Math.min(left.length, i + 12); note.textContent = t().offlineNow(Math.round(100 * n / left.length)); }
        note.textContent = t().offlineDone; write(offlineKey(), all.length);
      } catch (e) { note.textContent = t().offlineFail; b.disabled = false; }
    }, "btn");
    return h("div", { class: "offline" }, b, note);
  }
  function toggle(label, k) {
    return h("p", {}, btn(`${t()[label]}: ${state.settings[k] !== false ? t().on : t().off}`, () => { state.settings[k] = state.settings[k] === false; if (k === "fx") chime("right"); save(); route(); }));
  }

  /* ── routing ── */
  /* What an address names: "%" alone or a broken code is no reason for an empty page. */
  const decode = (s) => { try { return decodeURIComponent(s || ""); } catch (e) { return ""; } };
  function route() {
    if (run && !run.over) { save(); if (run.lessonId) tally("left"); } /* left with the browser's Back button */
    hush();
    studio.leaveScreen(); workshop.leave(); tales.leave(); checkup.leave(); exams.leave(); sheets.leave(); drills.leave(); writing.leave(); sweep();
    run = null;
    const [, name = "", raw, more] = location.hash.split("/"), arg = decode(raw);
    if (course) weeklyFreeze();
    Langs.use(course);
    document.documentElement.lang = L().page;
    if (!course && name === "me" && !LabAccount.user()) { chrome(); setBg(pageSlot("chooser")); app.replaceChildren(signInFirst()); return; }
    if (!course) { chrome(); setBg(pageSlot("chooser")); app.replaceChildren(chooser()); return; }
    if (name === "lesson") {
      const l = lessons().find((x) => x.id === arg);
      if (l) return startLesson(l);
    }
    const pages = { words: () => studio.words(), word: () => studio.word(arg), speak: () => studio.studio(arg), talks: () => studio.talks(arg), hear: () => studio.hear(arg), sound: () => studio.soundPage(), check: () => workshop.check(), record: () => workshop.record(), listen: () => studio.listen(), phrases: () => studio.phrases(), tale: () => tales.tale(arg), speed: () => tales.speed(), test: () => checkup.test(), exam: () => exams.page(arg, decode(more)), progress: () => { const v = studio.progress(), past = checkup.table(); if (past) v.append(h("h2", {}, t().testPast), past); return v; }, place: () => studio.place() };
    const view = Object.hasOwn(pages, name) ? pages[name]() : name === "goal" ? goalView() : name === "cert" ? certView(arg) : name === "read" ? readingRoom() : name === "practice" || name === "practise" || name === "review" ? practiceView() : name === "ai" ? (arg && arg.startsWith("mission-") && LabAI.ready() ? ai.mission(arg.slice(8)) : arg === "write" && LabAI.ready() ? ai.write() : arg && arg.startsWith("talk-") && ai.scenes.includes(arg.slice(5)) && LabAI.ready() ? ai.talk(arg.slice(5)) : ai.menu()) : name === "letters" ? alphabetArea() : name === "chart" ? lettersView() : name === "tones" && L().alphabet.checker ? analyzerView()
      : name === "write" && window.SHEETS[course] ? writing.view(arg, decode(more)) : name === "sheets" && window.SHEETS[course] ? (arg ? sheets.sheet(arg, decode(more)) : sheets.shelf()) : name === "drills" && window.DRILLS[course] ? (arg ? drills.view(arg, decode(more)) : drills.menu()) : name === "me" ? accountView() : home();
    const tab = ["review", "practise", "read", "speak", "talks", "hear", "listen", "phrases", "tale", "speed", "test", "exam"].includes(name) ? "practice" : name === "word" || name === "words" ? "words" : name === "progress" ? name : ["practice", "ai", "letters", "me"].includes(name) ? name : name === "check" || name === "record" || name === "sound" ? "me" : ["write", "tones", "chart", "sheets", "drills"].includes(name) ? "letters" : "";
    setBg(pageSlot(tab));
    app.replaceChildren(view);
    chrome(tab);
  }
  /* Keys: 1 to 4 answer, Space plays the word again. Enter goes on, because the Continue button has the focus. */
  document.addEventListener("keydown", (e) => {
    if (!run || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (/^[1-5]$/.test(e.key)) { const b = app.querySelector(`.stage .opt[data-n="${e.key}"]:not(:disabled)`); if (b) { e.preventDefault(); b.click(); } }
    if (e.key === " " && !e.target.closest("button")) { const b = app.querySelector(".ear, .snd .btn"); if (b) { e.preventDefault(); b.click(); } }
  });
  /* Back after a while: fetch what was learned on another device, and after some hours start afresh, so that a phone app
   * nobody ever closes still gets new versions. Only on the first page:
   * a lesson, an episode or a check-up in progress is left alone. */
  window.Device.onReturn((away) => {
    if (away < 60) return;
    if (run || !["", "#/"].includes(location.hash)) return pull(true); /* merged, but nothing on the screen moves */
    if (window.Device.installed && away > 4 * 3600) location.reload(); else pull();
  });
  if ("serviceWorker" in navigator && window.isSecureContext && !ADMIN) navigator.serviceWorker.register("sw.js").catch(() => {});
  window.addEventListener("hashchange", () => { window.scrollTo(0, 0); route(); });
  adoptGuest();
  route();
  pull();
})();
