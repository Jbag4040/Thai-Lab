/* Thai Lab interface: a lesson path, short lessons, and rewards. No framework, no build step. */
(function () {
  "use strict";
  const { Thai, DICT, ALPHABET_EN, I18N, PATH, Quiz, LR, TSync, LabAccount, Reader, Resume } = window;
  const app = document.getElementById("app"), top_ = document.getElementById("top"), tabs = document.getElementById("tabs");
  /* Daily goal in XP: about 5, 10 or 20 minutes. */
  const GOALS_XP = [20, 40, 80];
  const LabAI = window.LabAI;

  /* ── storage and account ── */
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { if (ADMIN) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const key = () => "thailab.p." + (owner ? "acct:" + owner : "guest");
  const blank = () => ({ xp: 0, streak: 0, lastDay: null, daily: {}, best: {}, weak: {}, settings: { rom: true, fx: true } });
  /* Admin mode is switched on at the labs hub and shared through sessionStorage. Every lesson opens and
   * nothing is saved or synced, so a real profile is never touched. It ends with the tab. */
  const ADMIN = (() => { try { return sessionStorage.getItem("labs-admin") === "admin"; } catch (e) { return false; } })();
  const LABS_HOME = "../"; /* the chooser at jmayo-dev.com, one level above this lab */
  let owner; /* whose progress is loaded */
  const load = () => { owner = LabAccount.user(); return Object.assign(blank(), ADMIN ? { settings: { rom: true, fx: true, goal: 40 } } : read(key())); };
  let course = read("thailab.course"), state = load(), run = null;
  const save = () => { if (ADMIN) return; state.savedAt = Date.now(); write(key(), state); LabAccount.push(state); };
  const t = () => I18N[course || "th"];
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
  document.addEventListener("visibilitychange", () => { if (document.hidden && run && run.lessonId) save(); });

  function pull() {
    const who = LabAccount.user();
    if (!who || ADMIN) return Promise.resolve();
    return LabAccount.pull().then((r) => {
      if (LabAccount.user() !== owner) return accountChanged(); /* the sign-in ran out, or changed elsewhere */
      if (!r || owner !== who) return;
      if (r.data) state = TSync.mergeState(state, r.data, r.updated > (state.savedAt || 0));
      save(); if (!run) route();
    });
  }
  /* Offer to keep what was learned before signing in. Asked once per account. */
  function adoptGuest() {
    const guest = read("thailab.p.guest");
    if (ADMIN || !owner || !guest || (!guest.xp && !Object.values(guest.part || {}).some(Resume.live)) || read("thailab.guestkept") === owner) return;
    if (confirm(t().mergeGuest)) {
      state = TSync.mergeState(state, guest, false);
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

  /* ── sound ── */
  const synth = window.speechSynthesis;
  /* The voices for this course. English is taught as American English, so other accents are used only if
   * the device has no American voice. */
  function voices() {
    const all = synth ? synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(course === "en" ? "en" : "th")) : [];
    const us = all.filter((v) => /^en[-_]us/i.test(v.lang));
    return course === "en" && us.length ? us : all;
  }
  const voice = () => voices()[0] || null;
  const noVoice = () => (course === "en" ? "อุปกรณ์นี้ไม่มีเสียงภาษาอังกฤษ ลองเปิดด้วย Microsoft Edge" : "No Thai voice on this device. Open Thai Lab in Microsoft Edge, or on Windows go to Settings → Time & language → Speech → Add voices → Thai, then restart the browser.");
  function tell(text) {
    document.querySelector(".toast")?.remove();
    const box = h("div", { class: "toast", role: "alert" }, text);
    document.body.append(box); setTimeout(() => box.remove(), 7000);
  }
  /* auto: played without a tap, so stay silent about a missing voice. */
  function speak(text, slow, auto, which) {
    const all = which != null ? voices() : [];
    const v = all.length ? all[which % all.length] : voice();
    if (!v && !auto) tell(noVoice());
    /* Some phones list no voices yet still speak when given only the language. */
    if (!synth || (!v && synth.getVoices().length)) return;
    const u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v;
    u.lang = v ? v.lang : course === "en" ? "en-US" : "th-TH"; u.rate = slow ? 0.55 : 0.85;
    synth.cancel(); synth.speak(u);
  }
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  Quiz.setMic(!!Rec && window.isSecureContext !== false);
  if (synth && synth.addEventListener) synth.addEventListener("voiceschanged", () => { if (!run) route(); });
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
  /* Outside the alphabet area, Thai words are written in English letters unless the learner asks for Thai. */
  /* "learn": a word appears in Thai once every letter in it has been taught in the Alphabet area. */
  const mode = () => state.settings.letters || (state.settings.script ? "on" : "learn");
  const plain = () => course === "th" && mode() !== "on";
  let knownKey = "", knownSet = new Set();
  function known() {
    const k = course + Object.keys(state.best).length;
    if (k === knownKey) return knownSet;
    knownKey = k; knownSet = new Set();
    for (const l of lessonsIn(true)) if (done(l.id)) for (const it of l.items) {
      const s = it.kind === "cons" ? it.c.ch : it.kind === "mark" ? it.ch : it.kind === "vowel" ? it.v.form.replace(/อ/g, "") : it.kind === "read" ? it.w.th : "";
      for (const ch of s) knownSet.add(ch);
    }
    return knownSet;
  }
  const canRead = (th) => course === "th" && mode() === "learn" && typeof th === "string" && /[\u0E00-\u0E7F]/.test(th) && [...th].every((ch) => known().has(ch));
  const scripted = (id) => { const it = Quiz.items.get(id); return !!it && (["cons", "vowel", "mark", "read"].includes(it.kind) || !!it.rules); };
  const latin = (w) => (DICT.WORDS.has(w) ? DICT.WORDS.get(w).rom : w);
  const romLine = (words) => words.map(latin).join(" ");
  const thaiLine = (words) => !plain() || words.every(canRead);

  /* ── memory hooks for new words: a picture, the tones drawn as lines, an example sentence ── */
  const pic = (en) => (window.PICS && window.PICS[en] ? h("div", { class: "pic", "aria-hidden": "true" }, window.PICS[en]) : null);
  const CURVE = { mid: "M4 13H40", low: "M4 19H40", falling: "M4 10Q18 1 40 21", high: "M4 13Q26 13 40 3", rising: "M4 15Q16 24 40 4" };
  function toneLine(rom) {
    const parts = rom.split(/[-\s]+/).filter(Boolean);
    return h("div", { class: "tones", "aria-label": parts.map((p) => `${p}: ${t().tones[Thai.romTone(p)]} tone`).join(", ") }, parts.map((p) => {
      const tone = Thai.romTone(p), box = h("span", { class: "tn t-" + tone });
      box.innerHTML = `<svg viewBox="0 0 44 24" aria-hidden="true"><path d="${CURVE[tone]}"/></svg>`;
      box.append(h("b", {}, p), h("small", {}, t().tones[tone]));
      return box;
    }));
  }
  let exTh = null;
  function example(w) {
    if (course === "th") {
      if (!exTh) { exTh = new Map(); for (const it of Quiz.items.values()) if (it.kind === "sent" && it.s.th.length > 1 && it.s.th.length < 7) for (const x of it.s.th) if (!exTh.has(x)) exTh.set(x, it.s); }
      const s = exTh.get(w.th);
      if (!s || s.th.length < 2) return null;
      return h("div", { class: "example" }, h("small", {}, t().example), thaiLine(s.th) ? h("div", { class: "th" }, s.th.join("")) : null, h("div", { class: "rom" }, romLine(s.th)), h("div", { class: "muted" }, s.en), sound(s.th.join("")));
    }
    const word = Quiz.speakable(w.en).toLowerCase(), re = new RegExp(`(^|[^a-z])${word.replace(/[^a-z ]/g, "")}([^a-z]|$)`);
    const it = word.length > 1 && [...Quiz.items.values()].find((x) => x.kind === "ensent" && x.s.en.split(" ").length > 1 && re.test(x.s.en.toLowerCase()));
    return it ? h("div", { class: "example" }, h("small", {}, t().example), h("div", {}, it.s.en), h("div", { class: "muted th" }, it.s.th), sound(it.s.en)) : null;
  }
  /* In the English course, Thai speakers also see how an English word sounds, in Thai letters. */
  let sounds;
  const enSound = (w) => { sounds = sounds || new Map([...DICT.WORDS.values()].filter((x) => x.enth).map((x) => [x.en, x.enth])); return sounds.get(w); };
  const { Guide, Scenes } = window;
  const lines = () => Guide.SAY[course || "th"];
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
    state.xp += xp;
    save();
  }
  function record(id, ok) {
    const k = id + ":0", rec = state.weak[k];
    if (!ok) state.weak[k] = LR.onMiss(rec || LR.blank(id, 0), Date.now());
    else if (rec) LR.onPass(rec, Date.now());
  }
  const dueRecs = () => Object.values(state.weak).filter((r) => LR.valid(r) && r.sid.startsWith(course + ".") && Quiz.items.has(r.sid) && LR.isDue(r, Date.now()));

  /* ── chrome ── */
  const labsLink = (cls) => h("a", { class: cls, href: LABS_HOME, title: t().labsTitle }, h("b", { "aria-hidden": "true" }, "‹"), " " + t().labs);
  const adminChip = () => (ADMIN ? btn([h("b", {}, "🔓"), h("small", {}, t().adminOn)], () => { try { sessionStorage.removeItem("labs-admin"); } catch (e) { /* ignore */ } location.reload(); }, "chip warn", { title: t().adminLeave, "aria-label": t().adminLeave }) : null);
  function chrome(tab) {
    /* The tabs stay on screen inside a lesson, so every part of the program is one tap away. */
    top_.hidden = !course || !!run; tabs.hidden = !course;
    if (!course) return;
    /* Each badge says what it counts. */
    const face = (top, label) => [h("b", {}, top), h("small", {}, label)];
    top_.replaceChildren(h("div", { class: "col bar-row" },
      labsLink("chip labs"), adminChip(),
      btn(face((course === "th" ? "🇹🇭" : "🇺🇸") + " ⇄", t().chipCourse), () => { course = course === "th" ? "en" : "th"; write("thailab.course", course); location.hash = "#/"; route(); }, "chip", { title: t().switchTo, "aria-label": t().switchTo }),
      h("span", { class: "chip", title: `${t().streak} · ${t().freezes(state.freezes || 0)}` }, face("🔥 " + streakNow(), t().chipStreak + (state.freezes ? " ❄️" + state.freezes : ""))),
      h("span", { class: "chip", title: "XP" }, face("⭐ " + state.xp, t().chipXp)),
      h("span", { class: "chip goal", title: t().goal, style: `--p:${Math.min(100, Math.round(100 * todayXp() / goal()))}%` }, face(`🎯 ${Math.min(todayXp(), goal())}/${goal()}`, t().chipGoal)),
      voice() ? null : btn(face("🔇", t().chipSound), () => tell(noVoice()), "chip warn", { "aria-label": noVoice() })));
    const due = dueRecs().length;
    tabs.replaceChildren(...[["", "🏠", t().learn], ["practice", "🔁", t().practice], ["ai", "✨", "AI"], ["letters", "🔤", t().letters], ["me", "🐘", t().me]].map(([k, icon, label]) =>
      h("a", { href: "#/" + k, onclick: (e) => { if (run) { e.preventDefault(); goTo("#/" + k); } }, "aria-current": k === tab ? "page" : null }, h("span", { class: "ti" }, icon), label, k === "practice" && due ? h("b", { class: "badge" }, String(due)) : null)));
  }

  /* ── views ── */
  const ai = window.aiViews({ h, btn, course: () => course, sound, plain: () => plain(), drillItems, runDrill, LabAI });
  /* Five guides to choose from; the choice shows straight away. */
  function guidePicker(lang, onPick) {
    const now = Guide.current().id;
    return h("div", { class: "picker", role: "radiogroup", "aria-label": lang === "en" ? "เลือกผู้ช่วย" : "Choose your guide" }, Guide.WHO.map((w) =>
      btn([Guide.draw(w.id === now ? "wave" : "idle", w.id), h("b", {}, w[lang].replace(/^Nong |^น้อง/, "")), h("small", {}, w.what[lang])], () => { Guide.set(w.id); onPick(); }, "pick" + (w.id === now ? " sel" : ""), { role: "radio", "aria-checked": String(w.id === now), "aria-label": `${w[lang]} (${w.what[lang]})` })));
  }
  function chooser() {
    const pick = (c) => () => { course = c; write("thailab.course", c); location.hash = state.settings.goal ? "#/" : "#/goal"; route(); };
    return h("div", { class: "col center pad" }, h("div", { class: "tolabs" }, labsLink("btn labslink"), adminChip()), Guide.says(Guide.SAY.th.welcome, "wave", "stack"),
      h("h3", {}, "Choose your guide · เลือกผู้ช่วย"), guidePicker("th", route),
      h("h1", {}, "What would you like to learn?"), h("h2", {}, "คุณอยากเรียนอะไร"),
      btn([h("strong", {}, "🇹🇭 Learn Thai"), h("small", {}, "From zero, in English")], pick("th"), "big-choice"),
      btn([h("strong", {}, "🇺🇸 เรียนภาษาอังกฤษ"), h("small", {}, "แบบอเมริกัน เริ่มจากศูนย์ สำหรับคนไทย")], pick("en"), "big-choice"));
  }

  function home(abc = false) {
    const all = lessonsIn(abc);
    const current = nextUp(abc);
    const root = h("div", { class: "col path" });
    const nodes = new Map();
    const order = lessons().map((l) => l.id); /* a lesson's picture slot is the same on the path and inside it */
    /* Today: the next lesson and any reviews, at the top so nothing needs scrolling. */
    const due = abc ? [] : dueRecs();
    if (current) root.append(h("div", { class: "today" }, Guide.says(lines().start, "idle", "mini"),
      h("a", { class: "btn main", href: "#/lesson/" + current.id }, `${t().resume}: ${current.title}${partOf(current.id) ? ` · ${partPct(current)}%` : ""}`),
      /* A lesson left unfinished somewhere else on the path. */
      all.filter((l) => l !== current && partOf(l.id)).sort((a, b) => partOf(b.id).at - partOf(a.id).at).slice(0, 1).map((l) => h("div", { class: "due" }, h("span", {}, `⏸️ ${t().unfinished}: ${l.title} · ${partPct(l)}%`), h("a", { class: "btn", href: "#/lesson/" + l.id }, t().cont))),
      due.length ? h("div", { class: "due" }, h("span", {}, t().reviewDue(due.length)), btn(t().reviewNow, () => startRun(reviewSteps(due)), "btn")) : null,
      abc ? null : h("div", { class: "due" }, h("span", {}, (gymDone() ? "✅ " : "") + t().gymLine), btn(t().gymGo, startGym, "btn")),
      abc ? null : storyOfDay()));
    /* Only the section being worked on is open; the rest fold to one bar each. */
    const secs = PATH[course].filter((s) => s.abc === abc);
    const openSec = current ? secs.find((s) => s.lessons.includes(current)) : secs[secs.length - 1];
    const past = secs.indexOf(openSec);
    let lastLevel = null;
    secs.forEach((s, si) => {
      /* A heading where each level starts, with its progress and certificate. */
      if (s.level && s.level !== lastLevel) { lastLevel = s.level; root.append(levelHead(s.level)); }
      const n = s.lessons.filter((l) => done(l.id)).length;
      const pic = Scenes.get(order.indexOf(s.lessons[0].id), course, true); /* still: moving pictures in every banner would be slow */
      const sec = h("section", { class: "sec" + (s === openSec ? " open" : "") });
      const state_ = n === s.lessons.length ? " · " + t().sectionDone : si > past ? " · " + t().sectionLocked : "";
      const toggle = () => { draw(); sec.classList.toggle("open"); banner.setAttribute("aria-expanded", sec.classList.contains("open")); };
      const banner = h("div", { class: "banner photo", style: `--c:${s.color}`, role: "button", tabindex: "0", "aria-expanded": String(s === openSec), onclick: toggle, onkeydown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } } },
        h("small", {}, `${t().section} ${si + 1} · ${n}/${s.lessons.length}${state_}`), h("h2", {}, s.title), s.can ? h("p", { class: "can" }, "🎯 " + s.can) : pic.caption ? h("em", {}, pic.caption) : null, h("span", { class: "chev", "aria-hidden": "true" }, "⌄"));
      banner.style.backgroundImage = `linear-gradient(90deg, ${s.color}ee, ${s.color}66), url("${pic.url}")`;
      sec.append(banner);
      root.append(sec);
      /* A section's lessons are drawn when it is first opened: the path has hundreds. */
      const draw = () => { if (!sec.querySelector(".stop")) s.lessons.forEach((l, i) => {
        const d = done(l.id), here = l === current, part = partPct(l), locked = isLocked(l);
        const stars = d ? (d.pct >= 90 ? 3 : d.pct >= 70 ? 2 : 1) : 0;
        const stop = h("div", { class: "stop", style: `--x:${Math.round(Math.sin(i * 0.9) * 90)}px;--c:${s.color}` },
          here ? h("span", { class: "flag" }, part ? t().cont : t().start) : null,
          btn(l.icon, () => openLesson(l), "node" + (l.kind === "checkpoint" ? " cup" : "") + (locked ? " locked" : d ? " done" : " here"), { "aria-label": l.title }),
          d ? h("span", { class: "stars" }, "★".repeat(stars) + "☆".repeat(3 - stars)) : null,
          part ? h("span", { class: "partbar", role: "img", "aria-label": part + "%" }, h("i", { style: `width:${part}%` })) : null,
          h("span", { class: "label" }, l.title));
        nodes.set(l.id, stop);
        sec.append(stop);
      }); };
      if (s === openSec) draw();
    });
    const at = current || all[all.length - 1];
    const stop = nodes.get(at.id);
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
      if (all.indexOf(at) > 2) window.scrollTo(0, stop.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2);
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
    return root;
  }

  /* ── levels and certificates ── */
  const levelInfo = (id) => PATH.levels[course].levels.find((x) => x.id === id);
  const levelSecs = (id) => PATH[course].filter((s) => s.level === id);
  const cert = (id) => (state.certs || {})[course + "." + id];
  function levelHead(id) {
    const L = levelInfo(id), secs = levelSecs(id), n = secs.filter((s) => s.lessons.every((l) => done(l.id))).length;
    return h("div", { class: "levelhead" }, h("b", {}, `${id} · ${L.name}`), h("span", {}, t().levelProgress(n, secs.length)),
      cert(id) ? h("a", { class: "btn", href: "#/cert/" + id }, "🏅 " + t().certificate) : null);
  }
  function certView(id) {
    const L = levelInfo(id), c = cert(id);
    if (!L || !c) return h("div", { class: "col pad" }, h("p", {}, t().noCert), h("a", { href: "#/" }, "← " + t().learn));
    const name = h("input", { class: "certname", value: state.settings.name || LabAccount.user() || "", placeholder: t().yourName, "aria-label": t().yourName, onchange: (e) => { state.settings.name = e.target.value.trim(); save(); } });
    return h("div", { class: "col pad certpage" }, h("p", { class: "noprint" }, h("a", { href: "#/" }, "← " + t().learn)),
      h("div", { class: "cert" }, Guide.draw("happy"), h("small", {}, "Thai Lab"), h("h1", {}, t().certTitle), h("p", {}, t().certThat), name,
        h("p", {}, t().certDid(`${id} · ${L.name}`)), h("ul", {}, levelSecs(id).filter((s) => s.can).map((s) => h("li", {}, s.can))),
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
    const a = h("a", { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: "thai-lab-reminder.ics" });
    document.body.append(a); a.click(); a.remove();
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
    const rom = (r) => h("div", { class: "rom" }, r);
    if (it.kind === "cons") { const c = it.c; return [h("div", { class: "glyph cls-" + c.cls }, c.ch), h("div", { class: "th" }, c.say), rom(c.rom), h("p", {}, `Sounds like "${c.init}" · ${c.meaning}`), h("span", { class: "tag cls-" + c.cls }, t().classes[c.cls] + " class"), h("div", {}, sound(c.say))]; }
    if (it.kind === "vowel") return [h("div", { class: "glyph" }, it.v.form), h("p", {}, `${it.v.rom} · ${it.v.length}`), h("p", { class: "muted" }, it.v.hint), sound(it.v.form)];
    if (it.kind === "mark") return [h("div", { class: "glyph" }, "อ" + it.ch), h("p", {}, it.name)];
    if (it.kind === "word" && plain() && !canRead(it.w.th)) return [pic(it.w.en), h("div", { class: "glyph word" }, it.w.rom), h("p", { class: "mean" }, it.w.en), toneLine(it.w.rom), sound(it.w.th), example(it.w)];
    if (it.kind === "word") return [pic(it.w.en), plain() ? h("span", { class: "tag can" }, t().canRead) : null, h("div", { class: "glyph word" }, it.w.th), rom(it.w.rom), h("p", { class: "mean" }, it.w.en), toneLine(it.w.rom), sound(it.w.th), example(it.w)];
    if (it.kind === "read") return [h("div", { class: "glyph word" }, it.w.th), rom(it.w.rom), h("p", { class: "mean" }, it.w.en), toneLine(it.w.rom), sound(it.w.th)];
    if (it.kind === "enword") { const en = DICT.WORDS.get(it.w.th); return [pic(en && en.en), h("div", { class: "glyph word" }, it.w.en), h("p", {}, "อ่านว่า " + it.w.enth), h("p", { class: "mean" }, it.w.th), sound(Quiz.speakable(it.w.en)), example(it.w)]; }
    if (it.kind === "enread") return [h("div", { class: "glyph word" }, it.w.en), h("p", {}, "อ่านว่า " + it.w.say), h("p", { class: "mean" }, it.w.th), sound(it.w.en)];
    if (it.kind === "alpha") return [h("div", { class: "glyph" }, it.a.ch + it.a.ch.toLowerCase()), h("p", {}, `ชื่อ ${it.a.name} · เสียง ${it.a.sound}`), h("p", { class: "muted" }, `${it.a.word} = ${it.a.mean}`), sound(`${it.a.ch}. ${it.a.word}`)];
    if (it.kind === "pair") return [h("div", { class: "glyph word" }, it.a), sound(it.a), h("div", { class: "glyph word" }, it.b), sound(it.b), h("p", { class: "muted" }, it.why)];
    if (it.kind === "sent") return [thaiLine(it.s.th) ? h("div", { class: "phrase th" }, it.s.th.join(" ")) : null, h("div", { class: plain() ? "phrase" : "rom" }, romLine(it.s.th)), h("p", { class: "mean" }, it.s.en), sound(it.s.th.join(""))];
    if (it.kind === "ensent") return [h("div", { class: "phrase" }, it.s.en), h("p", { class: "mean th" }, Array.isArray(it.s.th) ? it.s.th.join("") : it.s.th), sound(it.s.en)];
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
      if (!run.lessonId) { if (!confirm(t().quit)) return; } else { kept = !!partOf(run.lessonId); save(); }
    }
    run = null;
    if (location.hash === to) { window.scrollTo(0, 0); route(); } else location.hash = to;
    if (kept) tell(t().kept);
  }
  const leave = () => goTo(run ? run.back : "#/");
  /* The lessons before and after one, on the same path. */
  const beside = (id, by) => { const all = lessonsIn(trackOf(id)); return all[all.findIndex((l) => l.id === id) + by]; };
  /* The lesson to do next. Practice in a section the learner has already moved past is optional: it never pulls them back. */
  function nextUp(abc) {
    const secs = PATH[course].filter((s) => s.abc === abc);
    let last = -1;
    secs.forEach((s, i) => { if (s.lessons.some((l) => done(l.id))) last = i; });
    for (const [i, s] of secs.entries()) for (const l of s.lessons) if (!done(l.id) && !(l.kind === "practice" && i < last)) return l;
    return lessonsIn(abc).find((l) => !done(l.id));
  }
  /* Open: finished, begun, next in line, or earlier than something already finished. */
  const isLocked = (l) => {
    if (ADMIN || done(l.id) || partOf(l.id)) return false;
    const all = lessonsIn(trackOf(l.id));
    return l !== nextUp(trackOf(l.id)) && !all.slice(all.indexOf(l)).some((x) => done(x.id));
  };
  const openLesson = (l) => { if (!isLocked(l) || confirm(t().jump)) goTo("#/lesson/" + l.id); };
  const tabNow = () => (run.back === "#/letters" ? "letters" : run.back.startsWith("#/practice") ? "practice" : run.back.startsWith("#/ai") ? "ai" : "");
  function startRun(steps, lessonId, tip, back) {
    if (!lessonId) setBg(Math.floor(Math.random() * 221));
    run = { steps, i: 0, lessonId, back: back || home_(lessonId), first: 0, asked: 0, retried: new Set(), far: 0, given: {} };
    if (tip) run.steps = steps[0] && steps[0].type === "hello" ? [steps[0], { type: "tip", tip }, ...steps.slice(1)] : [{ type: "tip", tip }, ...steps];
    chrome(tabNow()); step();
  }
  function startLesson(l) {
    const all = lessonsIn(trackOf(l.id)), older = [...new Set(all.slice(0, all.findIndex((x) => x.id === l.id)).flatMap((x) => x.items))].filter((it) => it.kind !== "sent" && it.kind !== "ensent" && !l.items.includes(it));
    const pic = setBg(lessons().indexOf(l));
    if (l.kind === "story") return story(l, pic);
    /* Unfinished: carry on from the same step, or start over. */
    const old = partOf(l.id), back = old && Resume.unpack(old, l, pic, Quiz, !!voice());
    if (back) {
      run = Object.assign(back, { lessonId: l.id, back: home_(l.id), items: l.kind === "checkpoint" ? [] : l.items, check: l.kind === "checkpoint" ? l.level : null, far: back.i, given: {}, waiting: true });
      chrome(tabNow());
      return screen([Guide.says(t().backAgain(partPct(l)), "wave", "stack"), h("h1", {}, l.title)],
        h("div", { class: "row2" }, btn(t().startOver, () => startOver(l), "btn"), mainBtn(t().resume, () => { run.waiting = false; step(); })));
    }
    /* Warm-up: words due for review first, otherwise older words from this track. */
    const track = new Set(all.flatMap((x) => x.items));
    const due = dueRecs().map((r) => Quiz.items.get(r.sid)).filter((it) => it && track.has(it) && !l.items.includes(it) && it.kind !== "tone");
    const warm = [...Quiz.shuffle(due), ...Quiz.shuffle(older)];
    startRun([{ type: "hello", title: l.title, pic }, ...Quiz.lesson(l, !!voice(), older, warm)], l.id, l.tip);
    run.items = l.kind === "checkpoint" ? [] : l.items;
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
  document.addEventListener("pointerdown", (e) => { const m = document.querySelector(".lmenu:not([hidden])"); if (m && !m.parentNode.contains(e.target)) { m.hidden = true; m.previousSibling.setAttribute("aria-expanded", "false"); } });
  function screen(body, footer) {
    const pct = Math.round(100 * Math.max(run.i, run.far || 0) / run.steps.length);
    const canBack = run.i > 0 && !run.over && !run.waiting;
    app.replaceChildren(h("div", { class: "lesson col" },
      h("div", { class: "lbar" }, btn("✕", leave, "lbtn", { "aria-label": t().close, title: t().close }),
        run.story || run.over || run.waiting ? null : btn("‹ " + t().stepBack, goBack, "lbtn", { disabled: !canBack }),
        h("div", { class: "prog" }, h("i", { style: `width:${pct}%` })), lessonMenu()),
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
    if (s.type === "tip") return screen([mascot(), h("div", { class: "bubble" }, s.tip.split("\n").map((p) => h("p", {}, p)))], mainBtn(t().gotIt, next));
    if (s.type === "teach") {
      const it = s.item;
      screen([h("span", { class: "new" }, t().newItem), h("div", { class: "card teach" }, itemFace(it))], mainBtn(t().gotIt, next));
      const say = it.kind === "cons" ? it.c.say : it.kind === "word" || it.kind === "read" ? it.w.th : it.kind === "enword" || it.kind === "enread" ? Quiz.speakable(it.w.en) : null;
      if (say) speak(say, false, true);
      return;
    }
    if (s.type === "talk") return screen([h("p", {}, t().talkIntro), h("div", { class: "talk" }, s.talk.map((l) => h("div", { class: "line " + l.who },
      h("span", { class: "face" }, l.who === "m" ? "👨" : "👩"), h("div", { class: "said" }, course === "th" && !thaiLine(l.th) ? null : h("div", { class: "th" }, l.th.join(course === "th" ? " " : "")), course === "th" ? h("div", { class: "rom" }, romLine(l.th)) : null, h("div", {}, l.en), sound(course === "th" ? l.th.join("") : l.en)))))], mainBtn(t().cont, next));
    if (s.type === "match") return matching(s);
    return ask(s);
  }

  function ask(q) {
    let answered = false;
    const past = run.i < run.far; /* being looked back at */
    const foot = h("div", {});
    const hide = plain() && !scripted(q.id);
    const show = (x) => (hide && !canRead(x) ? latin(x) : x);
    const note = q.note && hide ? q.note.replace(/[\u0E00-\u0E7F]+\s*/g, "") : q.note;
    const under = (x) => (course === "en" && enSound(x) ? h("small", { class: "say" }, enSound(x)) : hide && canRead(x) && DICT.WORDS.has(x) ? h("small", { class: "say" }, latin(x)) : null);
    const judge = (given, el) => {
      if (answered) return;
      answered = true;
      const g = Quiz.grade(q, given), ok = g.ok, again = run.retried.has(q.id);
      if (!again) { run.asked++; if (ok) run.first++; }
      if (!q.ai) record(q.id, ok);
      if (!ok && !again) { run.retried.add(q.id); run.steps.push(q); }
      chime(ok ? "right" : "wrong");
      run.given[run.i] = given;
      reach(run.i + 1); /* answered, so a later visit goes on from the next one */
      reveal(g, given, el);
    };
    /* Show how it went. g is null for an answer from an earlier visit, which is not remembered. */
    const reveal = (g, given, el) => {
      const ok = !!g && g.ok;
      if (el) el.classList.add(ok ? "right" : "wrong");
      foot.replaceChildren(past ? "" : Guide.says(Guide.one(ok ? lines().good : lines().bad), ok ? "happy" : "sad", "react"), h("div", { class: "sheet " + (g ? (ok ? "right" : "wrong") : "past"), role: "status" },
        h("strong", {}, !g ? t().answeredBefore : ok ? t().great : t().oops), ok ? null : h("div", {}, `${t().answerIs} ${q.type === "build" && hide ? romLine(q.words) : show(q.answer)}`),
        /* Typed answers: point out a slip, and show the tones that were not typed. */
        ok && g.near ? h("div", {}, `${t().spelling} ${q.type === "build" && hide ? romLine(q.words) : q.answer}`) : ok && q.type === "type" && course === "th" ? h("div", {}, `${t().withTones} ${q.answer}`) : null, note ? h("div", { class: "note" }, note) : null, q.say ? sound(q.say) : null, past ? null : ai.why(q, given), mainBtn(t().cont, next)));
      foot.querySelector(".main").focus();
    };
    const head = [h("h2", {}, q.ask), q.big ? h("div", { class: "glyph" + (show(q.big).length > 3 ? " word" : "") }, show(q.big), under(q.big)) : null, q.big && q.say && q.type === "choice" ? h("div", { class: "hear" }, sound(q.say)) : null, q.show ? h("div", { class: "bubble" + (q.showIn === "en" ? "" : " th") }, q.gap ? q.show : show(q.show)) : null,
      q.gap ? h("div", { class: "bubble gap" }, q.gap.map((w, i) => [i ? " " : "", w === null ? h("span", { class: "blank", "aria-label": "…" }) : show(w)])) : null,
      q.hear ? h("div", { class: "hear" }, btn("🔊", () => speak(q.hear, false, false, q.voice), "btn ear", { "aria-label": t().listen }), btn("🐢", () => speak(q.hear, true, false, q.voice), "btn round", { "aria-label": t().slow })) : null];
    if (q.type === "choice") {
      screen([...head, h("div", { class: "options" }, q.options.filter((o) => o === q.answer || show(o) !== show(q.answer)).map((o) => btn([show(o), under(o)], (e) => judge(o, e.currentTarget), "opt" + (past && o === q.answer ? " right" : ""), { "data-o": o })))], foot);
    } else if (q.type === "type") {
      const go = () => { if (box.value.trim()) judge(box.value); };
      const box = h("input", { class: "typein", placeholder: t().typeHere, "aria-label": q.ask, autocomplete: "off", autocapitalize: "off", spellcheck: "false", onkeydown: (e) => { if (e.key === "Enter") go(); } });
      foot.append(mainBtn(t().check, go));
      screen([...head, box, t().noMarks ? h("p", { class: "muted small" }, t().noMarks) : null], foot);
      box.focus();
    } else if (q.type === "speak") {
      const status = h("p", { class: "muted", role: "status" });
      const hint = h("p", { class: "rom", hidden: true }, q.hint);
      const mic = btn(t().micTap, () => {
        const r = new Rec();
        r.lang = q.lang; r.maxAlternatives = 5; r.interimResults = false;
        let heard = false;
        r.onresult = (e) => { heard = true; const alts = [...e.results[0]].map((a) => a.transcript); status.textContent = `${t().micHeard} ${alts[0]}`; judge(alts.join("\n")); };
        r.onend = () => { mic.disabled = false; if (!heard && !answered) status.textContent = t().micFail; };
        mic.disabled = true; status.textContent = t().micNow;
        try { r.start(); } catch (e) { mic.disabled = false; status.textContent = t().micFail; }
      }, "btn mic");
      foot.append(btn(t().micSkip, () => { answered = true; next(); }, "btn link"));
      screen([...head, h("div", { class: "hear" }, mic, btn("💡", () => { hint.hidden = false; }, "btn round", { "aria-label": "Hint" })), hint, status], foot);
    } else {
      const picked = [];
      const tray = h("div", { class: "tray" }), bank = h("div", { class: "bank" });
      /* From memory: type it; the tiles are only a fallback. */
      if (q.recall) { tray.hidden = bank.hidden = true; }
      const reveal = q.recall ? btn(t().showTiles, (e) => { tray.hidden = bank.hidden = false; e.currentTarget.remove(); }, "btn link") : null;
      const typed = h("input", { class: q.recall ? "typein" : null, placeholder: q.recall ? t().typeHere : t().typeInstead, "aria-label": t().typeInstead, autocomplete: "off", autocapitalize: "off", onkeydown: (e) => { if (e.key === "Enter") check(); } });
      const draw = () => {
        tray.replaceChildren(...picked.map((i, at) => btn(show(q.tiles[i]), () => { if (!answered) { picked.splice(at, 1); draw(); } }, "tile")));
        bank.replaceChildren(...q.tiles.map((w, i) => btn(show(w), () => { if (!answered && !picked.includes(i)) { picked.push(i); draw(); } }, "tile" + (picked.includes(i) ? " used" : ""))));
      };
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
    if (q.hear) speak(q.hear, false, true, q.voice);
  }

  function matching(s) {
    let first = null, left = s.pairs.length;
    const foot = h("div", {});
    const tile = (text, id, side) => btn(text, (e) => {
      const el = e.currentTarget;
      if (side === "left") { const it = Quiz.items.get(id), w = it && it.w; if (w) speak(it.kind === "enword" || it.kind === "enread" ? Quiz.speakable(w.en) : w.th, false, true); }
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
    if (run.gym) state.gym = { day: today(), course };
    run.over = true;
    if (run.lessonId) keepPart(run.lessonId, { at: Date.now() });
    reward(xp);
    run.i = run.steps.length;
    const items = (run.items || []).filter((it) => recapFace(it));
    const missed = run.retried || new Set(), back = run.back;
    const recap = items.length ? h("div", { class: "recap" }, h("h3", {}, t().recap), items.slice(0, 15).map((it) => {
      const f = recapFace(it), miss = missed.has(it.id);
      return h("div", { class: "rrow" + (miss ? " miss" : "") }, h("div", {}, h("b", {}, f.a), h("small", {}, f.b + (miss ? " · ✗ " + t().missed : ""))), f.say ? btn("🔊", () => speak(f.say), "btn round", { "aria-label": t().listen }) : null);
    })) : null;
    const again = items.length ? btn(t().again, () => startRun(Quiz.shuffle(items).slice(0, 10).map((it, i) => Quiz.question(it, !!voice(), [0, 3, 1][i % 3])), null, null, back), "btn") : null;
    const after = run.lessonId && passed && beside(run.lessonId, 1);
    const checkNote = run.check ? (passed ? h("div", { class: "passed" }, h("h2", {}, "🏅 " + t().levelPassed(run.check)), h("a", { class: "btn", href: "#/cert/" + run.check }, t().seeCert)) : h("p", { class: "bubble" }, t().notYet)) : null;
    screen([Guide.says(passed ? lines().done : Guide.one(lines().bad), passed ? "happy" : "sad", "stack"), h("h1", {}, t().done), checkNote, froze ? h("p", { class: "bubble" }, t().frozeUsed(froze)) : null, h("div", { class: "scores" }, h("div", { class: "score" }, h("b", {}, "+" + xp), "XP"), h("div", { class: "score" }, h("b", {}, pct + "%"), t().accuracy), h("div", { class: "score" }, h("b", {}, "🔥 " + streakNow()), t().streak)), recap, again],
      after ? h("div", { class: "row2" }, btn(t().toPath, leave, "btn"), mainBtn(t().nextLesson + " ▶", () => openLesson(after))) : mainBtn(t().cont, leave));
    confetti(); chime("done");
  }

  /* One line per item for the end-of-lesson recap. */
  function recapFace(it) {
    const w = it.w;
    if (it.kind === "word") return { a: plain() && !canRead(w.th) ? w.rom : `${w.th}  ${w.rom}`, b: w.en, say: w.th };
    if (it.kind === "read") return { a: `${w.th}  ${w.rom}`, b: w.en, say: w.th };
    if (it.kind === "enword") return { a: w.en, b: w.th, say: Quiz.speakable(w.en) };
    if (it.kind === "enread") return { a: w.en, b: w.th, say: w.en };
    if (it.kind === "sent") return { a: thaiLine(it.s.th) ? it.s.th.join("") : romLine(it.s.th), b: it.s.en, say: it.s.th.join("") };
    if (it.kind === "ensent") return { a: it.s.en, b: it.s.th, say: it.s.en };
    if (it.kind === "cons") return { a: `${it.c.ch}  ${it.c.rom}`, b: it.c.meaning, say: it.c.say };
    if (it.kind === "vowel") return { a: it.v.form, b: it.v.rom, say: it.v.form };
    if (it.kind === "alpha") return { a: it.a.ch + it.a.ch.toLowerCase(), b: it.a.name, say: it.a.ch };
    return null;
  }

  function story(l, pic) {
    const r = l.read, text = course === "en" ? r.en : r.th, other = course === "en" ? r.th : r.en;
    run = { steps: [1], i: 0, lessonId: l.id, back: home_(l.id), first: 0, asked: r.q.length, story: true, given: {} };
    const ans = Object.assign({}, (partOf(l.id) || {}).ans); /* questions answered on an earlier visit */
    chrome(tabNow());
    const tr = h("p", { hidden: true }, other), foot = h("div", {});
    let answered = 0;
    /* Every word can be tapped for its meaning; words not met yet are underlined. */
    const known = knownWords(), tokens = course === "en" ? Reader.english(text) : Reader.thai(text);
    const gloss = h("div", { class: "gloss", role: "status" });
    const lookup = (x) => (course === "en" ? enLookup(x.k) : x.w);
    let roman = course === "th" && plain() && !tokens.every((x) => x.sep || canRead(x.t));
    const body = h("p", { class: course === "th" ? "story th" : "story" });
    const draw = () => body.replaceChildren(...tokens.flatMap((x) => {
      if (x.sep) return roman ? x.t.replace(/\s+/g, " ") : x.t;
      const w = lookup(x), isNew = !known.has(x.w ? x.w.th : x.k || x.t);
      const label = roman && x.w ? x.w.rom : x.t;
      const b = h("button", { type: "button", class: "wd" + (isNew && w ? " unk" : ""), onclick: () => {
        gloss.replaceChildren(w ? h("div", {}, h("b", {}, course === "en" ? x.t : `${x.t}  ${w.rom}`), " = ", course === "en" ? w.th : w.en, w.gloss ? h("small", { class: "muted" }, " · " + t().notTaught) : null, sound(course === "en" ? x.t : x.t)) : h("div", {}, x.t));
      } }, label);
      return roman ? [b, " "] : b;
    }));
    draw();
    const romBtn = course === "th" ? btn(t().romToggle, () => { roman = !roman; draw(); }, "btn") : null;
    screen([Guide.says(lines().intro(l.title, pic && pic.caption), "wave", "react"), h("h2", {}, t().read), h("div", { class: "card" }, body, gloss, h("p", { class: "muted small" }, t().tapWords), sound(text), romBtn, btn(t().showTr, () => { tr.hidden = !tr.hidden; }), tr),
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
      if (it.kind === "word" || it.kind === "read") k.add(it.w.th);
      else if (it.kind === "sent") it.s.th.forEach((w) => k.add(w));
      else if (it.kind === "enword") Quiz.speakable(it.w.en).toLowerCase().split(/[^a-z']+/).forEach((w) => w && k.add(w));
      else if (it.kind === "enread") k.add(it.w.en.toLowerCase());
      else if (it.kind === "ensent") Reader.english(it.s.en).forEach((x) => x.k && k.add(x.k));
    }
    return k;
  }
  /* English course: which English words the course teaches at all, and a Thai meaning for each. */
  let enVocab = null;
  function enLookup(k) {
    if (!enVocab) {
      enVocab = new Map();
      for (const w of DICT.WORDS.values()) { const e = Quiz.speakable(w.en).toLowerCase(); if (/^[a-z']+$/.test(e) && !enVocab.has(e)) enVocab.set(e, { th: w.th, rom: w.enth || "", en: e }); }
      for (const it of Quiz.items.values()) if (it.kind === "ensent") for (const x of Reader.english(it.s.en)) if (x.k && !enVocab.has(x.k)) enVocab.set(x.k, null);
    }
    return enVocab.get(k) || null;
  }
  const stories = () => lessons().filter((l) => l.kind === "story");
  function fit(l, known) {
    const r = l.read;
    if (course === "en") return Reader.coverage(Reader.english(r.en), known, (x) => enVocab.has(x.k));
    return Reader.coverage(Reader.thai(r.th), known);
  }
  const fitLabel = (p) => (p >= 0.95 ? ["good", t().fitGood] : p >= 0.85 ? ["stretch", t().fitStretch] : ["hard", t().fitHard]);
  function ranked() {
    const known = knownWords();
    enLookup("");
    return stories().map((l) => ({ l, p: fit(l, known), read: !!done(l.id) })).sort((a, b) => (a.read - b.read) || (b.p - a.p));
  }
  /* The best-fitting unread story; the same one all day. */
  function storyOfDay() {
    const pick = ranked().filter((x) => !x.read && x.p >= 0.85);
    if (!pick.length) return null;
    const best = pick.filter((x) => x.p >= pick[0].p - 0.03), x = best[Date.parse(today()) / 864e5 % best.length | 0];
    return h("div", { class: "due" }, h("span", {}, `📖 ${t().storyToday}: ${x.l.title.replace(/^(Story|Reading): /, "")}`), h("a", { class: "btn", href: "#/lesson/" + x.l.id }, t().readNow));
  }
  function readingRoom() {
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/practice" }, "← " + t().practice)), h("h1", {}, "📖 " + t().room), h("p", {}, t().roomIntro),
      h("div", { class: "rooms" }, ranked().map(({ l, p, read }) => {
        const [cls, label] = fitLabel(p);
        return h("a", { class: "room " + cls, href: "#/lesson/" + l.id }, h("b", {}, (read ? "✅ " : "") + l.title.replace(/^(Story|Reading): /, "")),
          h("span", { class: "bar" }, h("i", { style: `width:${Math.round(p * 100)}%` })), h("small", {}, `${Math.round(p * 100)}% ${t().wordsKnown} · ${label}`));
      })));
  }

  /* ── tone gym (sound gym in the English course) ── */
  const gymDone = () => state.gym && state.gym.day === today() && state.gym.course === course;
  function startGym() {
    const audio = !!voice(), steps = [];
    if (course === "en") {
      steps.push(...Quiz.shuffle([...Quiz.items.values()].filter((it) => it.kind === "pair")).slice(0, 10).map((it) => Quiz.question(it, audio)));
    } else {
      const sets = Quiz.shuffle(window.TONE_SETS), TN = t().tones;
      const show = (x) => `${x[1]} (${x[2]})`;
      sets.slice(0, 8).forEach((set, i) => {
        const x = set[Math.floor(Math.random() * set.length)];
        const note = set.map((y) => `${y[0]} ${y[1]} = ${y[2]} (${TN[Thai.romTone(y[1])]})`).join(" · ");
        steps.push(audio
          ? { id: "gym:p" + i, ai: true, type: "choice", ask: t().gymHear, hear: x[0], voice: i, answer: show(x), options: Quiz.shuffle(set.map(show)), say: x[0], note }
          : { id: "gym:p" + i, ai: true, type: "choice", ask: t().gymWhich(x[2]), big: x[2], answer: x[1], options: Quiz.shuffle(set.map((y) => y[1])), say: x[0], note });
      });
      sets.slice(8, 12).forEach((set, i) => {
        const x = set[0], tone = TN[Thai.romTone(x[1])];
        steps.push(audio
          ? { id: "gym:t" + i, ai: true, type: "choice", ask: t().gymTone, hear: x[0], voice: i + 1, answer: tone, options: Object.values(TN), say: x[0], note: `${x[0]} ${x[1]} = ${x[2]}` }
          : { id: "gym:t" + i, ai: true, type: "choice", ask: t().gymToneRead, big: x[1], answer: tone, options: Object.values(TN), say: x[0], note: `${x[0]} = ${x[2]}` });
      });
    }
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
    const face = (it) => (it.w ? `${it.w.th} = ${it.w.en}` : it.s ? `${Array.isArray(it.s.th) ? it.s.th.join("") : it.s.th} = ${it.s.en}` : it.c ? it.c.ch : null);
    const weak = dueRecs().map((r) => Quiz.items.get(r.sid));
    return [...Quiz.shuffle(weak).slice(0, 6), ...Quiz.shuffle(learned()).slice(0, 12)].map(face).filter(Boolean).slice(0, 12);
  }
  function runDrill(questions) {
    startRun(questions.map((q, i) => ({ id: "ai:" + i, ai: true, type: "choice", ask: q.ask || t().whatMeans, show: q.prompt, answer: q.answer, options: Quiz.shuffle(q.options), note: q.note })));
  }
  /* Reviews mix recognizing and recalling, so words are pulled from memory, not just recognized. */
  const reviewSteps = (due) => Quiz.shuffle(due).slice(0, 15).map((r, i) => Quiz.question(Quiz.items.get(r.sid), !!voice(), i % 3 === 2 ? 3 : undefined));
  /* A session on one section of the path, reached or not. */
  function topicSteps(s) {
    const items = [...new Set(s.lessons.flatMap((l) => l.items))].filter((it) => ["word", "enword", "sent", "ensent"].includes(it.kind));
    const m = Quiz.match(items), kinds = [0, 5, 1, 3, 2];
    return [...(m ? [m] : []), ...Quiz.shuffle(items).slice(0, 12).map((it, i) => Quiz.question(it, !!voice(), kinds[i % 5]))];
  }
  const longMix = () => Quiz.shuffle(learned().filter((it) => ["word", "enword", "sent", "ensent"].includes(it.kind))).slice(0, 30).map((it, i) => Quiz.question(it, !!voice(), [0, 5, 1, 3, 2][i % 5]));
  function practiceView() {
    const due = dueRecs(), th = course === "th";
    const modes = [
      ["📚", th ? "Words" : "คำศัพท์", () => session(["word", "enword"])],
      ["💬", th ? "Sentence building" : "แต่งประโยค", () => session(["sent", "ensent"], 0, 8)],
      th ? ["🎵", "Tones", () => { const all = [...Quiz.items.values()].filter((it) => it.kind === "tone"); return Quiz.shuffle(all).slice(0, 12).map((it) => Quiz.question(it, !!voice())); }] : ["👂", "คู่เสียง", () => Quiz.shuffle([...Quiz.items.values()].filter((it) => it.kind === "pair")).slice(0, 12).map((it) => Quiz.question(it, !!voice()))],
      voice() ? ["🎧", th ? "Listening" : "การฟัง", () => session(th ? ["word"] : ["enword"], 2)] : null,
      ["✍️", th ? "Type from memory" : "พิมพ์จากความจำ", () => session(th ? ["word"] : ["enword"], 3)],
      Rec ? ["🎙️", th ? "Speaking" : "ฝึกพูด", () => session(th ? ["word"] : ["enword"], 4)] : null,
    ].filter(Boolean);
    modes.push(["✏️", th ? "Fill in the blank" : "เติมคำที่หายไป", () => session(["sent", "ensent"], 5, 10)], ["🔢", th ? "Numbers" : "ตัวเลข", () => Quiz.numbers(course, !!voice())], ["🏃", th ? "Long mix (30)" : "ฝึกรวม 30 ข้อ", longMix]);
    const matchRound = () => { const steps = []; for (let i = 0; i < 4; i++) { const m = Quiz.match(Quiz.shuffle(learned()).slice(0, 12)); if (m) steps.push(m); } return steps; };
    modes.push(["🧩", th ? "Matching pairs" : "จับคู่", matchRound]);
    const go = (make) => () => { const steps = make(); if (steps.length) startRun(steps); else alert(t().nothing); };
    return h("div", { class: "col pad" }, h("h1", {}, t().practice),
      h("div", { class: "options" }, btn((gymDone() ? "✅ " : "🎵 ") + t().gymName, startGym, "opt"), h("a", { class: "opt link", href: "#/read" }, "📖 " + t().room)),
      h("h2", {}, t().review),
      due.length ? [h("p", {}, `${due.length} ${t().due}`), mainBtn(t().review, go(() => reviewSteps(due)))] : h("p", { class: "muted" }, t().nothing),
      h("h2", {}, th ? "Practice sessions" : "ฝึกตามหัวข้อ"), h("div", { class: "options" }, modes.map(([icon, label, make]) => btn(icon + " " + label, go(make), "opt"))),
      h("details", { class: "topics" }, h("summary", {}, `🗂️ ${t().byTopic}`), h("p", { class: "muted small" }, t().allTopics),
        h("div", { class: "options" }, PATH[course].filter((s) => !s.abc && !s.review).map((s) => btn(`${s.lessons[0].icon} ${s.title}`, go(() => topicSteps(s)), "opt")))));
  }

  function alphabetArea() {
    const th = course === "th";
    const go = (kinds) => () => startRun(session(kinds, undefined, 12, true));
    return h("div", { class: "area" }, h("div", { class: "col pad" }, h("h1", {}, t().letters),
      h("p", {}, th ? "Learn to read and write Thai here, at your own pace. Your word lessons use English letters, so you can do both side by side." : "เรียนอ่านและเขียนตัวอักษรภาษาอังกฤษที่นี่"),
      h("div", { class: "options" }, h("a", { class: "opt link", href: "#/chart" }, th ? "🔡 All the letters" : "🔡 ตัวอักษรทั้งหมด"), th ? h("a", { class: "opt link", href: "#/tones" }, "🎵 " + t().checker) : null,
        btn(th ? "🔤 Practice letters" : "🔤 ฝึกตัวอักษร", go(th ? ["cons", "vowel", "mark"] : ["alpha"]), "opt"), btn(th ? "📖 Practice reading" : "📖 ฝึกอ่าน", go(th ? ["read"] : ["enread"]), "opt"))), home(true));
  }

  function lettersView() {
    const tile = (label, sub, say, cls, ch) => h("div", { class: "ltile" }, btn([h("span", { class: "g " + (cls || "") }, label), h("small", {}, sub)], () => speak(say), "plain"), ch ? h("a", { href: "#/write/" + encodeURIComponent(ch), title: t().trace, "aria-label": t().trace }, "✏️") : null);
    if (course === "en") return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)), h("div", { class: "lgrid" }, ALPHABET_EN.map((a) => tile(a.ch + a.ch.toLowerCase(), a.name, a.ch, "", a.ch))));
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)),
      ["mid", "high", "low"].map((c) => [h("h2", { class: "cls-" + c }, t().classes[c] + " class"), h("div", { class: "lgrid" }, Thai.CONSONANTS.filter((x) => x.cls === c).map((x) => tile(x.ch, x.rom, x.say, "cls-" + c, x.ch)))]),
      h("h2", {}, "Vowels"), h("div", { class: "lgrid" }, Thai.VOWELS.map((v) => tile(v.form, `${v.rom} · ${v.length}`, v.form))));
  }
  function analyzerView() {
    const out = h("div", {});
    const input = h("input", { class: "th", placeholder: "e.g. บ้าน", "aria-label": "Thai syllable" });
    const show = () => {
      const a = input.value.trim() && Thai.analyze(input.value.trim());
      out.replaceChildren(a ? h("div", {}, h("table", {}, [["Consonant class", t().classes[a.cls]], ["Vowel", a.length], ["Ending", a.ending], ["Syllable", a.live ? "live" : "dead"], ["Tone mark", a.mark || "none"], ["Tone", a.tone]].map(([k, v]) => h("tr", {}, h("th", {}, k), h("td", {}, v)))), sound(input.value.trim()))
        : h("p", { class: "muted" }, input.value ? "That is not a single regular syllable." : ""));
    };
    input.addEventListener("input", show);
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)), h("h1", {}, t().checker), h("p", {}, "Type one Thai syllable to see how its tone is worked out. Irregular spellings are not covered."), input, out);
  }
  function writeView(ch) {
    const size = 320;
    const cv = h("canvas", { width: size, height: size, "aria-label": "Writing practice for " + ch });
    const ctx = cv.getContext("2d");
    const guide = () => { ctx.clearRect(0, 0, size, size); ctx.fillStyle = "rgba(130,130,150,.3)"; ctx.font = '220px "Sarabun","Noto Sans Thai","Leelawadee UI",sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ch, size / 2, size / 2); };
    let drawing = false;
    const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * size / r.width, (e.clientY - r.top) * size / r.height]; };
    cv.addEventListener("pointerdown", (e) => { drawing = true; cv.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(...at(e)); });
    cv.addEventListener("pointermove", (e) => { if (!drawing) return; ctx.lineTo(...at(e)); ctx.strokeStyle = "#a07c20"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); });
    for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => { drawing = false; });
    guide();
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/chart" }, "← " + t().letters)), h("h1", {}, t().trace + ": " + ch),
      course === "th" ? h("p", {}, "Trace over the gray letter. Thai letters are usually drawn in one stroke, starting at the small loop when there is one.") : h("p", {}, "ลากเส้นตามตัวอักษรสีเทา"),
      cv, h("div", { class: "row" }, btn(t().clear, guide)));
  }

  function accountView() {
    const msg = h("p", { role: "alert" });
    const root = h("div", { class: "col pad" }, h("div", { class: "tolabs" }, labsLink("btn labslink")), mascot(), h("h1", {}, t().me),
      h("h2", {}, course === "en" ? "ผู้ช่วยของคุณ" : "Your guide"), guidePicker(course === "en" ? "en" : "th", route),
      h("h2", {}, t().goalTitle), goalPicker(route), h("p", { class: "muted small" }, t().freezes(state.freezes || 0)), h("h2", {}, t().remindTitle2), reminderBox(),
      h("h2", {}, t().levels), h("div", {}, PATH.levels[course].levels.map((L) => levelHead(L.id))), toggle("sounds", "fx"), course === "th" ? h("p", {}, btn(`${t().scriptMode}: ${t().scriptModes[mode()]}`, () => { const all = ["learn", "on", "off"]; state.settings.letters = all[(all.indexOf(mode()) + 1) % 3]; save(); route(); })) : null, h("p", {}, btn(t().switchTo, () => { course = course === "th" ? "en" : "th"; write("thailab.course", course); location.hash = "#/"; })), h("h2", {}, t().signIn), h("p", { class: "muted" }, t().sharedNote));
    const who = LabAccount.user();
    const fail = (e) => { msg.textContent = t().errors[e && e.code] || t().errors.other; };
    if (who) root.append(h("p", {}, h("strong", {}, who)), btn(t().signOut, () => LabAccount.signOut().then(() => { state = load(); route(); })));
    else {
      const name = h("input", { placeholder: t().username, "aria-label": t().username, autocomplete: "username", autocapitalize: "off" });
      const pass = h("input", { type: "password", placeholder: t().password, "aria-label": t().password, autocomplete: "current-password" });
      const phrase = h("input", { class: "wide", placeholder: t().phrase, "aria-label": t().phrase });
      root.append(h("div", { class: "row" }, name, pass), h("div", { class: "row" },
        btn(t().signIn, () => LabAccount.signIn(name.value, pass.value).then(afterSignIn).then(route, fail), "btn-main"),
        btn(t().register, () => LabAccount.register(name.value, pass.value).then((out) => {
          app.replaceChildren(h("div", { class: "q" }, h("p", {}, t().savePhrase), h("p", { class: "big" }, out.phrase), btn(t().saved, () => afterSignIn().then(route), "btn-main")));
        }, fail))),
        h("details", {}, h("summary", {}, t().recover), phrase, btn(t().recover, () => LabAccount.recover(name.value, phrase.value, pass.value).then(afterSignIn).then(route, fail))), msg);
    }
    const file = h("input", { type: "file", accept: "application/json", "aria-label": t().import });
    file.addEventListener("change", () => file.files[0] && file.files[0].text().then((x) => {
      const d = JSON.parse(x);
      if (!d || typeof d.best !== "object") return;
      state = TSync.mergeState(state, d, false); save(); route();
    }).catch(fail));
    root.append(h("h2", {}, t().export), btn(t().export, () => {
      const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" })), download: "thai-lab-progress.json" });
      a.click(); URL.revokeObjectURL(a.href);
    }), h("h2", {}, t().import), file, h("div", { class: "row" }, btn(t().reset, () => { if (confirm(t().confirmReset)) { state = blank(); write(key(), state); route(); } })));
    return root;
  }

  function toggle(label, k) {
    return h("p", {}, btn(`${t()[label]}: ${state.settings[k] !== false ? t().on : t().off}`, () => { state.settings[k] = state.settings[k] === false; if (k === "fx") chime("right"); save(); route(); }));
  }

  /* ── routing ── */
  function route() {
    if (run && run.lessonId && !run.over) save(); /* left with the browser's Back button */
    run = null;
    const [, name = "", arg] = location.hash.split("/");
    if (course) weeklyFreeze();
    document.documentElement.lang = course === "en" ? "th" : "en";
    if (!course) { chrome(); setBg(pageSlot("chooser")); app.replaceChildren(chooser()); return; }
    if (name === "lesson") {
      const l = lessons().find((x) => x.id === arg);
      if (l) return startLesson(l);
    }
    const view = name === "goal" ? goalView() : name === "cert" ? certView(arg) : name === "read" ? readingRoom() : name === "practice" || name === "practise" || name === "review" ? practiceView() : name === "ai" ? (arg === "write" && LabAI.ready() ? ai.write() : arg && arg.startsWith("talk-") && ai.scenes.includes(arg.slice(5)) && LabAI.ready() ? ai.talk(arg.slice(5)) : ai.menu()) : name === "letters" ? alphabetArea() : name === "chart" ? lettersView() : name === "tones" && course === "th" ? analyzerView()
      : name === "write" && arg ? writeView(decodeURIComponent(arg).slice(0, 1)) : name === "me" ? accountView() : home();
    const tab = name === "review" || name === "practise" || name === "read" ? "practice" : ["practice", "ai", "letters", "me"].includes(name) ? name : name === "write" || name === "tones" || name === "chart" ? "letters" : "";
    setBg(pageSlot(tab));
    const hint = tab && !name.startsWith("write") && name !== "chart" && !arg ? Guide.says(lines()[tab], "idle", "col pagehint") : null;
    app.replaceChildren(...[hint, view].filter(Boolean));
    chrome(tab);
  }
  window.addEventListener("hashchange", () => { window.scrollTo(0, 0); route(); });
  adoptGuest();
  route();
  pull();
})();
