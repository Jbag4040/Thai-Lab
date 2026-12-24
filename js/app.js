/* Thai Lab interface: a lesson path, short lessons, and rewards. No framework, no build step. */
(function () {
  "use strict";
  const { Thai, DICT, ALPHABET_EN, I18N, PATH, Quiz, LR, TSync, LabAccount } = window;
  const app = document.getElementById("app"), top_ = document.getElementById("top"), tabs = document.getElementById("tabs");
  const GOAL = 40;
  const LabAI = window.LabAI;

  /* ── storage and account ── */
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const key = () => "thailab.p." + (LabAccount.user() ? "acct:" + LabAccount.user() : "guest");
  const blank = () => ({ xp: 0, streak: 0, lastDay: null, daily: {}, best: {}, weak: {}, settings: { rom: true, fx: true } });
  const load = () => Object.assign(blank(), read(key()));
  let course = read("thailab.course"), state = load(), run = null;
  const save = () => { state.savedAt = Date.now(); write(key(), state); LabAccount.push(state); };
  const t = () => I18N[course || "th"];
  const lessons = () => PATH[course].flatMap((s) => s.lessons);
  const lessonsIn = (abc) => PATH[course].filter((s) => s.abc === abc).flatMap((s) => s.lessons);
  const done = (id) => state.best[course + "." + id];

  function pull() {
    const who = LabAccount.user();
    if (!who) return Promise.resolve();
    return LabAccount.pull().then((r) => {
      if (!r || LabAccount.user() !== who) return;
      if (r.data) state = TSync.mergeState(state, r.data, r.updated > (state.savedAt || 0));
      save(); if (!run) route();
    });
  }
  function afterSignIn() {
    const guest = read("thailab.p.guest");
    state = load();
    if (guest && guest.xp && confirm(t().mergeGuest)) {
      state = TSync.mergeState(state, guest, false);
      try { localStorage.removeItem("thailab.p.guest"); } catch (e) { /* ignore */ }
    }
    write(key(), state);
    return pull();
  }

  /* ── sound ── */
  const synth = window.speechSynthesis;
  const voice = () => (synth ? synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(course === "en" ? "en" : "th")) : null);
  const noVoice = () => (course === "en" ? "อุปกรณ์นี้ไม่มีเสียงภาษาอังกฤษ ลองเปิดด้วย Microsoft Edge" : "No Thai voice on this device. Open Thai Lab in Microsoft Edge, or on Windows go to Settings → Time & language → Speech → Add voices → Thai, then restart the browser.");
  function tell(text) {
    document.querySelector(".toast")?.remove();
    const box = h("div", { class: "toast", role: "alert" }, text);
    document.body.append(box); setTimeout(() => box.remove(), 7000);
  }
  /* auto: played without a tap, so stay silent about a missing voice. */
  function speak(text, slow, auto) {
    const v = voice();
    if (!v && !auto) tell(noVoice());
    /* Some phones list no voices yet still speak when given only the language. */
    if (!synth || (!v && synth.getVoices().length)) return;
    const u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v;
    u.lang = v ? v.lang : course === "en" ? "en-US" : "th-TH"; u.rate = slow ? 0.55 : 0.85;
    synth.cancel(); synth.speak(u);
  }
  if (synth && synth.addEventListener) synth.addEventListener("voiceschanged", () => { if (!run) route(); });
  let actx = null;
  function chime(notes) {
    if (!state.settings.fx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), a = actx.createGain(), at = actx.currentTime + i * 0.09;
        o.type = "triangle"; o.frequency.value = f; a.gain.setValueAtTime(0.12, at); a.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
        o.connect(a); a.connect(actx.destination); o.start(at); o.stop(at + 0.23);
      });
    } catch (e) { /* no audio */ }
  }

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
  const plain = () => course === "th" && !state.settings.script;
  const scripted = (id) => { const it = Quiz.items.get(id); return !!it && (["cons", "vowel", "mark", "read"].includes(it.kind) || !!it.rules); };
  const latin = (w) => (DICT.WORDS.has(w) ? DICT.WORDS.get(w).rom : w);
  const romLine = (words) => words.map(latin).join(" ");
  /* In the English course, Thai speakers also see how an English word sounds, in Thai letters. */
  let sounds;
  const enSound = (w) => { sounds = sounds || new Map([...DICT.WORDS.values()].filter((x) => x.enth).map((x) => [x.en, x.enth])); return sounds.get(w); };
  const { Guide, Scenes } = window;
  const lines = () => Guide.SAY[course || "th"];
  const mascot = (mood) => Guide.draw(mood === "sad" ? "sad" : "idle");

  /* ── backgrounds: one per lesson, one per page ── */
  const bg = document.getElementById("bg");
  let shown = "";
  function setBg(n) {
    const p = Scenes.get(n, course);
    if (p.url !== shown) {
      shown = p.url;
      const layer = h("div", { class: "layer" });
      layer.style.backgroundImage = `url("${p.url}")`;
      bg.append(layer);
      while (bg.children.length > 2) bg.firstChild.remove();
    }
    return p;
  }
  const credit = (p) => (p.page ? h("a", { class: "credit", href: p.page, target: "_blank", rel: "noopener" }, `📷 ${p.caption} · ${p.credit}`) : null);
  /* Pages other than lessons take slots after the last lesson. */
  const PAGE = { "": 0, practise: 1, ai: 2, letters: 3, me: 4, chooser: 5 };
  const pageSlot = (name) => 221 + (PAGE[name] ?? 0);

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = h("div", { class: "confetti", "aria-hidden": "true" }, Array.from({ length: 60 }, (_, i) => h("i", { style: `left:${Math.random() * 100}%;background:hsl(${i * 47 % 360} 85% 58%);animation-delay:${Math.random() * 0.6}s` })));
    document.body.append(box); setTimeout(() => box.remove(), 3200);
  }

  /* ── rewards ── */
  const today = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString("en-CA"); };
  const todayXp = () => (state.daily.day === today() ? state.daily.xp : 0);
  const streakNow = () => (state.lastDay === today() || state.lastDay === today(1) ? state.streak : 0);
  function reward(xp) {
    if (state.lastDay !== today()) { state.streak = state.lastDay === today(1) ? state.streak + 1 : 1; state.lastDay = today(); }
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
  function chrome(tab) {
    const show = !!course && !run;
    top_.hidden = tabs.hidden = !show;
    if (!show) return;
    top_.replaceChildren(h("div", { class: "col bar-row" },
      btn(course === "th" ? "🇹🇭" : "🇬🇧", () => { course = course === "th" ? "en" : "th"; write("thailab.course", course); location.hash = "#/"; route(); }, "chip", { title: t().switchTo, "aria-label": t().switchTo }),
      h("span", { class: "chip", title: t().streak }, "🔥 " + streakNow()),
      h("span", { class: "chip", title: "XP" }, "⭐ " + state.xp),
      h("span", { class: "chip goal", title: t().goal, style: `--p:${Math.min(100, Math.round(100 * todayXp() / GOAL))}%` }, `🎯 ${Math.min(todayXp(), GOAL)}/${GOAL}`)));
    const due = dueRecs().length;
    tabs.replaceChildren(...[["", "🏠", t().learn], ["practise", "🔁", t().practise], ["ai", "✨", "AI"], ["letters", "🔤", t().letters], ["me", "🐘", t().me]].map(([k, icon, label]) =>
      h("a", { href: "#/" + k, "aria-current": k === tab ? "page" : null }, h("span", { class: "ti" }, icon), label, k === "practise" && due ? h("b", { class: "badge" }, String(due)) : null)));
  }

  /* ── views ── */
  const ai = window.aiViews({ h, btn, course: () => course, sound, plain: () => plain(), drillItems, runDrill, LabAI });
  function chooser() {
    const pick = (c) => () => { course = c; write("thailab.course", c); location.hash = "#/"; route(); };
    return h("div", { class: "col center pad" }, Guide.says(Guide.SAY.th.welcome, "wave", "stack"), h("h1", {}, "What would you like to learn?"), h("h2", {}, "คุณอยากเรียนอะไร"),
      btn([h("strong", {}, "🇹🇭 Learn Thai"), h("small", {}, "From zero, in English")], pick("th"), "big-choice"),
      btn([h("strong", {}, "🇬🇧 เรียนภาษาอังกฤษ"), h("small", {}, "เริ่มจากศูนย์ สำหรับคนไทย")], pick("en"), "big-choice"));
  }

  function home(abc = false) {
    const all = lessonsIn(abc);
    const current = all.find((l) => !done(l.id));
    const root = h("div", { class: "col path" });
    const nodes = new Map();
    const order = lessons().map((l) => l.id); /* a lesson's picture slot is the same on the path and inside it */
    PATH[course].filter((s) => s.abc === abc).forEach((s, si) => {
      const n = s.lessons.filter((l) => done(l.id)).length;
      const pic = Scenes.get(order.indexOf(s.lessons[0].id), course);
      const banner = h("div", { class: "banner photo", style: `--c:${s.color}` }, h("small", {}, `${t().section} ${si + 1} · ${n}/${s.lessons.length}`), h("h2", {}, s.title), pic.caption ? h("em", {}, pic.caption) : null);
      banner.style.backgroundImage = `linear-gradient(90deg, ${s.color}ee, ${s.color}66), url("${pic.url}")`;
      root.append(banner);
      s.lessons.forEach((l, i) => {
        const d = done(l.id), here = l === current, locked = !d && !here;
        const stars = d ? (d.pct >= 90 ? 3 : d.pct >= 70 ? 2 : 1) : 0;
        const stop = h("div", { class: "stop", style: `--x:${Math.round(Math.sin(i * 0.9) * 90)}px;--c:${s.color}` },
          here ? h("span", { class: "flag" }, t().start) : null,
          btn(l.icon, () => { if (!locked || confirm(t().jump)) location.hash = "#/lesson/" + l.id; }, "node" + (locked ? " locked" : d ? " done" : " here"), { "aria-label": l.title }),
          d ? h("span", { class: "stars" }, "★".repeat(stars) + "☆".repeat(3 - stars)) : null,
          h("span", { class: "label" }, l.title));
        nodes.set(l.id, stop);
        root.append(stop);
      });
    });
    const at = current || all[all.length - 1];
    const stop = nodes.get(at.id);
    const buddy = btn("", () => { say(Guide.one(lines().tap)); Guide.hop(buddy, 0, 0); }, "buddy", { "aria-label": lines().name });
    buddy.append(Guide.draw("idle"));
    const bubble = h("div", { class: "speech", role: "status" });
    let hush;
    /* The bubble goes away by itself so it does not cover the path. */
    const say = (text) => { bubble.textContent = text; bubble.hidden = false; clearTimeout(hush); hush = setTimeout(() => { bubble.hidden = true; }, 4500); };
    say(lines().start);
    const left = parseInt(stop.style.getPropertyValue("--x"), 10) > 0;
    stop.append(h("div", { class: "perch" + (left ? " left" : "") }, buddy, bubble));
    setTimeout(() => {
      if (!buddy.isConnected) return; /* the page was redrawn; the newer one does the hop */
      if (all.indexOf(at) > 2) stop.scrollIntoView({ block: "center" });
      const spot = "thailab.at." + course + (abc ? ".abc" : "");
      const from = nodes.get(read(spot));
      if (from && from !== stop) {
        const a = from.querySelector(".node").getBoundingClientRect(), b = stop.querySelector(".node").getBoundingClientRect();
        const far = Math.max(-400, Math.min(400, a.top - b.top));
        bubble.hidden = true;
        Guide.hop(buddy, a.left - b.left, far);
        setTimeout(() => { bubble.hidden = false; }, 1100);
      }
      /* Remember the spot only once the guide has landed, so a redraw mid-air replays the jump. */
      setTimeout(() => { if (buddy.isConnected) write(spot, at.id); }, 1200);
    }, 30);
    return root;
  }

  function itemFace(it) {
    const rom = (r) => h("div", { class: "rom" }, r);
    if (it.kind === "cons") { const c = it.c; return [h("div", { class: "glyph cls-" + c.cls }, c.ch), h("div", { class: "th" }, c.say), rom(c.rom), h("p", {}, `Sounds like "${c.init}" · ${c.meaning}`), h("span", { class: "tag cls-" + c.cls }, t().classes[c.cls] + " class"), h("div", {}, sound(c.say))]; }
    if (it.kind === "vowel") return [h("div", { class: "glyph" }, it.v.form), h("p", {}, `${it.v.rom} · ${it.v.length}`), h("p", { class: "muted" }, it.v.hint), sound(it.v.form)];
    if (it.kind === "mark") return [h("div", { class: "glyph" }, "อ" + it.ch), h("p", {}, it.name)];
    if (it.kind === "word" && plain()) return [h("div", { class: "glyph word" }, it.w.rom), h("p", { class: "mean" }, it.w.en), sound(it.w.th)];
    if (it.kind === "read" || it.kind === "word") return [h("div", { class: "glyph word" }, it.w.th), rom(it.w.rom), h("p", { class: "mean" }, it.w.en), sound(it.w.th)];
    if (it.kind === "enword") return [h("div", { class: "glyph word" }, it.w.en), h("p", {}, "อ่านว่า " + it.w.enth), h("p", { class: "mean" }, it.w.th), sound(Quiz.speakable(it.w.en))];
    if (it.kind === "enread") return [h("div", { class: "glyph word" }, it.w.en), h("p", {}, "อ่านว่า " + it.w.say), h("p", { class: "mean" }, it.w.th), sound(it.w.en)];
    if (it.kind === "alpha") return [h("div", { class: "glyph" }, it.a.ch + it.a.ch.toLowerCase()), h("p", {}, `ชื่อ ${it.a.name} · เสียง ${it.a.sound}`), h("p", { class: "muted" }, `${it.a.word} = ${it.a.mean}`), sound(`${it.a.ch}. ${it.a.word}`)];
    if (it.kind === "pair") return [h("div", { class: "glyph word" }, it.a), sound(it.a), h("div", { class: "glyph word" }, it.b), sound(it.b), h("p", { class: "muted" }, it.why)];
    if (it.kind === "sent") return [plain() ? null : h("div", { class: "phrase th" }, it.s.th.join(" ")), h("div", { class: plain() ? "phrase" : "rom" }, romLine(it.s.th)), h("p", { class: "mean" }, it.s.en), sound(it.s.th.join(""))];
    if (it.kind === "ensent") return [h("div", { class: "phrase" }, it.s.en), h("p", { class: "mean th" }, Array.isArray(it.s.th) ? it.s.th.join("") : it.s.th), sound(it.s.en)];
    return [];
  }

  /* ── the lesson player ── */
  const trackOf = (id) => PATH[course].some((s) => s.abc && s.lessons.some((l) => l.id === id));
  const home_ = (id) => (id && trackOf(id) ? "#/letters" : !id && location.hash.startsWith("#/letters") ? "#/letters" : "#/");
  const leave = () => { const to = run ? run.back : "#/"; run = null; location.hash === to ? route() : (location.hash = to); };
  function startRun(steps, lessonId, tip) {
    if (!lessonId) setBg(Math.floor(Math.random() * 221));
    run = { steps, i: 0, lessonId, back: home_(lessonId), first: 0, asked: 0, retried: new Set() };
    if (tip) run.steps = steps[0] && steps[0].type === "hello" ? [steps[0], { type: "tip", tip }, ...steps.slice(1)] : [{ type: "tip", tip }, ...steps];
    chrome(); step();
  }
  function startLesson(l) {
    const all = lessonsIn(trackOf(l.id)), older = [...new Set(all.slice(0, all.findIndex((x) => x.id === l.id)).flatMap((x) => x.items))].filter((it) => it.kind !== "sent" && it.kind !== "ensent" && !l.items.includes(it));
    const pic = setBg(lessons().indexOf(l));
    if (l.kind === "story") return story(l, pic);
    startRun([{ type: "hello", title: l.title, pic }, ...Quiz.lesson(l, !!voice(), older)], l.id, l.tip);
  }
  const quit = () => { if (!run || confirm(t().quit)) leave(); };
  function screen(body, footer) {
    const pct = Math.round(100 * run.i / run.steps.length);
    app.replaceChildren(h("div", { class: "lesson col" },
      h("div", { class: "lbar" }, btn("✕", quit, "x", { "aria-label": "Close" }), h("div", { class: "prog" }, h("i", { style: `width:${pct}%` }))),
      h("div", { class: "stage" }, body), h("div", { class: "foot" }, footer)));
    window.scrollTo(0, 0);
  }
  const next = () => { run.i++; step(); };
  const mainBtn = (label, fn) => btn(label, fn, "btn main");

  function step() {
    const s = run.steps[run.i];
    if (!s) return finish();
    if (s.type === "hello") return screen([Guide.says(lines().intro(s.title, s.pic.caption), "wave", "stack"), h("div", { class: "peek" }), credit(s.pic)], mainBtn(t().cont, next));
    if (s.type === "tip") return screen([mascot(), h("div", { class: "bubble" }, s.tip.split("\n").map((p) => h("p", {}, p)))], mainBtn(t().gotIt, next));
    if (s.type === "teach") {
      const it = s.item;
      screen([h("span", { class: "new" }, t().newItem), h("div", { class: "card teach" }, itemFace(it))], mainBtn(t().gotIt, next));
      const say = it.kind === "cons" ? it.c.say : it.kind === "word" || it.kind === "read" ? it.w.th : it.kind === "enword" || it.kind === "enread" ? Quiz.speakable(it.w.en) : null;
      if (say) speak(say, false, true);
      return;
    }
    if (s.type === "talk") return screen([h("p", {}, t().talkIntro), h("div", { class: "talk" }, s.talk.map((l) => h("div", { class: "line " + l.who },
      h("span", { class: "face" }, l.who === "m" ? "👨" : "👩"), h("div", { class: "said" }, plain() ? null : h("div", { class: "th" }, l.th.join(course === "th" ? " " : "")), course === "th" ? h("div", { class: "rom" }, romLine(l.th)) : null, h("div", {}, l.en), sound(course === "th" ? l.th.join("") : l.en)))))], mainBtn(t().cont, next));
    if (s.type === "match") return matching(s);
    return ask(s);
  }

  function ask(q) {
    let answered = false;
    const foot = h("div", {});
    const hide = plain() && !scripted(q.id);
    const show = (x) => (hide ? latin(x) : x);
    const note = q.note && hide ? q.note.replace(/[\u0E00-\u0E7F]+\s*/g, "") : q.note;
    const under = (x) => (course === "en" && enSound(x) ? h("small", { class: "say" }, enSound(x)) : null);
    const judge = (given, el) => {
      if (answered) return;
      answered = true;
      const ok = Quiz.correct(q, given), again = run.retried.has(q.id);
      if (!again) { run.asked++; if (ok) run.first++; }
      if (el) el.classList.add(ok ? "right" : "wrong");
      if (!q.ai) record(q.id, ok);
      if (!ok && !again) { run.retried.add(q.id); run.steps.push(q); }
      chime(ok ? [660, 880] : [220, 180]);
      foot.replaceChildren(Guide.says(Guide.one(ok ? lines().good : lines().bad), ok ? "happy" : "sad", "react"), h("div", { class: "sheet " + (ok ? "right" : "wrong"), role: "status" },
        h("strong", {}, ok ? t().great : t().oops), ok ? null : h("div", {}, `${t().answerIs} ${q.type === "build" && hide ? romLine(q.words) : show(q.answer)}`), note ? h("div", { class: "note" }, note) : null, q.say ? sound(q.say) : null, ai.why(q, given), mainBtn(t().cont, next)));
      foot.querySelector(".main").focus();
    };
    const head = [h("h2", {}, q.ask), q.big ? h("div", { class: "glyph" + (show(q.big).length > 3 ? " word" : "") }, show(q.big), under(q.big)) : null, q.big && q.say ? h("div", { class: "hear" }, sound(q.say)) : null, q.show ? h("div", { class: "bubble th" }, show(q.show)) : null,
      q.hear ? h("div", { class: "hear" }, btn("🔊", () => speak(q.hear), "btn ear", { "aria-label": t().listen }), btn("🐢", () => speak(q.hear, true), "btn round", { "aria-label": t().slow })) : null];
    if (q.type === "choice") {
      screen([...head, h("div", { class: "options" }, q.options.filter((o) => o === q.answer || show(o) !== show(q.answer)).map((o) => btn([show(o), under(o)], (e) => judge(o, e.currentTarget), "opt")))], foot);
    } else {
      const picked = [];
      const tray = h("div", { class: "tray" }), bank = h("div", { class: "bank" });
      const typed = h("input", { placeholder: t().typeInstead, "aria-label": t().typeInstead, autocomplete: "off", autocapitalize: "off", onkeydown: (e) => { if (e.key === "Enter") check(); } });
      const draw = () => {
        tray.replaceChildren(...picked.map((i, at) => btn(show(q.tiles[i]), () => { if (!answered) { picked.splice(at, 1); draw(); } }, "tile")));
        bank.replaceChildren(...q.tiles.map((w, i) => btn(show(w), () => { if (!answered && !picked.includes(i)) { picked.push(i); draw(); } }, "tile" + (picked.includes(i) ? " used" : ""))));
      };
      const check = () => { const given = typed.value.trim() || picked.map((i) => q.tiles[i]).join(q.joiner); if (given) judge(given); };
      draw();
      foot.append(mainBtn(t().check, check));
      screen([...head, tray, bank, hide ? null : typed], foot);
    }
    if (q.hear) speak(q.hear, false, true);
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
        a.el.classList.add("right"); el.classList.add("right"); chime([660, 880]);
        if (!--left) { foot.replaceChildren(mainBtn(t().cont, next)); }
      } else { for (const x of [a.el, el]) { x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 500); } chime([200]); }
    }, "opt");
    const label = (p, side) => (side === "left" && plain() && !scripted(p.id) ? latin(p[side]) : p[side]);
    const col = (side) => h("div", {}, Quiz.shuffle(s.pairs).map((p) => tile(label(p, side), p.id, side)));
    screen([h("h2", {}, s.ask), h("div", { class: "match" }, col("left"), col("right"))], foot);
  }

  function finish() {
    const pct = run.asked ? Math.round(100 * run.first / run.asked) : 100;
    const xp = 10 + Math.round(pct / 10) + (run.lessonId ? 0 : 0);
    if (run.lessonId) { const k = course + "." + run.lessonId; if (!state.best[k] || pct > state.best[k].pct) state.best[k] = { pct, at: Date.now() }; }
    reward(xp);
    run.i = run.steps.length;
    screen([Guide.says(lines().done, "happy", "stack"), h("h1", {}, t().done), h("div", { class: "scores" }, h("div", { class: "score" }, h("b", {}, "+" + xp), "XP"), h("div", { class: "score" }, h("b", {}, pct + "%"), t().accuracy), h("div", { class: "score" }, h("b", {}, "🔥 " + streakNow()), t().streak))],
      mainBtn(t().cont, leave));
    confetti(); chime([523, 659, 784, 1046]);
  }

  function story(l, pic) {
    const r = l.read, text = course === "en" ? r.en : r.th, other = course === "en" ? r.th : r.en;
    run = { steps: [1], i: 0, lessonId: l.id, back: home_(l.id), first: 0, asked: r.q.length };
    chrome();
    const tr = h("p", { hidden: true }, other), foot = h("div", {});
    let answered = 0;
    screen([Guide.says(lines().intro(l.title, pic && pic.caption), "wave", "react"), credit(pic || {}), h("h2", {}, t().read), h("div", { class: "card" }, h("p", { class: "th" }, text), sound(text), btn(t().showTr, () => { tr.hidden = !tr.hidden; }), tr),
      r.q.map(([q, opts]) => {
        const box = h("div", { class: "options" }, Quiz.shuffle(opts).map((o) => btn(o, (e) => {
          if (box.dataset.done) return;
          box.dataset.done = "1";
          const ok = o === opts[0];
          e.currentTarget.classList.add(ok ? "right" : "wrong");
          if (ok) run.first++; else [...box.children].find((b) => b.textContent === opts[0]).classList.add("right");
          chime(ok ? [660, 880] : [200]);
          if (++answered === r.q.length) foot.replaceChildren(mainBtn(t().cont, finish));
        }, "opt")));
        return h("div", {}, h("h3", {}, q), box);
      })], foot);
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
  function practiseView() {
    const due = dueRecs(), th = course === "th";
    const modes = [
      ["📚", th ? "Words" : "คำศัพท์", () => session(["word", "enword"])],
      ["💬", th ? "Sentence building" : "แต่งประโยค", () => session(["sent", "ensent"], 0, 8)],
      th ? ["🎵", "Tones", () => { const all = [...Quiz.items.values()].filter((it) => it.kind === "tone"); return Quiz.shuffle(all).slice(0, 12).map((it) => Quiz.question(it, !!voice())); }] : ["👂", "คู่เสียง", () => Quiz.shuffle([...Quiz.items.values()].filter((it) => it.kind === "pair")).slice(0, 12).map((it) => Quiz.question(it, !!voice()))],
      voice() ? ["🎧", th ? "Listening" : "การฟัง", () => session(th ? ["word"] : ["enword"], 2)] : null,
    ].filter(Boolean);
    const matchRound = () => { const steps = []; for (let i = 0; i < 4; i++) { const m = Quiz.match(Quiz.shuffle(learned()).slice(0, 12)); if (m) steps.push(m); } return steps; };
    modes.push(["🧩", th ? "Matching pairs" : "จับคู่", matchRound]);
    const go = (make) => () => { const steps = make(); if (steps.length) startRun(steps); else alert(t().nothing); };
    return h("div", { class: "col pad" }, h("h1", {}, t().practise), h("h2", {}, t().review),
      due.length ? [h("p", {}, `${due.length} ${t().due}`), mainBtn(t().review, go(() => Quiz.shuffle(due).slice(0, 15).map((r) => Quiz.question(Quiz.items.get(r.sid), !!voice()))))] : h("p", { class: "muted" }, t().nothing),
      h("h2", {}, th ? "Practice sessions" : "ฝึกตามหัวข้อ"), h("div", { class: "options" }, modes.map(([icon, label, make]) => btn(icon + " " + label, go(make), "opt"))));
  }

  function alphabetArea() {
    const th = course === "th";
    const go = (kinds) => () => startRun(session(kinds, undefined, 12, true));
    return h("div", { class: "area" }, h("div", { class: "col pad" }, h("h1", {}, t().letters),
      h("p", {}, th ? "Learn to read and write Thai here, at your own pace. Your word lessons use English letters, so you can do both side by side." : "เรียนอ่านและเขียนตัวอักษรภาษาอังกฤษที่นี่"),
      h("div", { class: "options" }, h("a", { class: "opt link", href: "#/chart" }, th ? "🔡 All the letters" : "🔡 ตัวอักษรทั้งหมด"), th ? h("a", { class: "opt link", href: "#/tones" }, "🎵 " + t().checker) : null,
        btn(th ? "🔤 Practise letters" : "🔤 ฝึกตัวอักษร", go(th ? ["cons", "vowel", "mark"] : ["alpha"]), "opt"), btn(th ? "📖 Practise reading" : "📖 ฝึกอ่าน", go(th ? ["read"] : ["enread"]), "opt"))), home(true));
  }

  function lettersView() {
    const tile = (label, sub, say, cls, ch) => h("div", { class: "ltile" }, btn([h("span", { class: "g " + (cls || "") }, label), h("small", {}, sub)], () => speak(say), "plain"), ch ? h("a", { href: "#/write/" + encodeURIComponent(ch), title: t().trace, "aria-label": t().trace }, "✏️") : null);
    if (course === "en") return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)), h("div", { class: "lgrid" }, ALPHABET_EN.map((a) => tile(a.ch + a.ch.toLowerCase(), a.name, a.ch, "", a.ch))));
    return h("div", { class: "col pad" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)),
      ["mid", "high", "low"].map((c) => [h("h2", { class: "cls-" + c }, t().classes[c] + " class"), h("div", { class: "lgrid" }, Thai.CONSONANTS.filter((x) => x.cls === c).map((x) => tile(x.ch, x.rom, x.say, "cls-" + c, x.ch)))]),
      h("h2", {}, "Vowels"), h("div", { class: "lgrid" }, Thai.VOWELS.map((v) => tile(v.form, `${v.rom} · ${v.length}`, v.form))));
  }
  function analyserView() {
    const out = h("div", {});
    const input = h("input", { class: "th", placeholder: "e.g. บ้าน", "aria-label": "Thai syllable" });
    const show = () => {
      const a = input.value.trim() && Thai.analyse(input.value.trim());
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
      course === "th" ? h("p", {}, "Trace over the grey letter. Thai letters are usually drawn in one stroke, starting at the small loop when there is one.") : h("p", {}, "ลากเส้นตามตัวอักษรสีเทา"),
      cv, h("div", { class: "row" }, btn(t().clear, guide)));
  }

  function accountView() {
    const msg = h("p", { role: "alert" });
    const root = h("div", { class: "col pad" }, mascot(), h("h1", {}, t().me), toggle("sounds", "fx"), course === "th" ? h("p", {}, btn("Thai letters in word lessons: " + (state.settings.script ? t().on : t().off), () => { state.settings.script = !state.settings.script; save(); route(); })) : null, h("p", {}, btn(t().switchTo, () => { course = course === "th" ? "en" : "th"; write("thailab.course", course); location.hash = "#/"; })), h("p", {}, h("a", { href: "../" }, "Labs")), h("h2", {}, t().signIn), h("p", { class: "muted" }, t().sharedNote));
    const pics = window.PHOTOS || [];
    if (pics.length) root.append(h("details", { class: "credits" }, h("summary", {}, (course === "en" ? "เครดิตรูปภาพ" : "Photo credits") + ` (${pics.length})`), h("ol", {}, pics.map((p) => h("li", {}, h("a", { href: p.page, target: "_blank", rel: "noopener" }, `${p.en} · ${p.artist} · ${p.license}`))))));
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
    return h("p", {}, btn(`${t()[label]}: ${state.settings[k] !== false ? t().on : t().off}`, () => { state.settings[k] = state.settings[k] === false; save(); route(); }));
  }

  /* ── routing ── */
  function route() {
    run = null;
    const [, name = "", arg] = location.hash.split("/");
    document.documentElement.lang = course === "en" ? "th" : "en";
    if (!course) { chrome(); setBg(pageSlot("chooser")); app.replaceChildren(chooser()); return; }
    if (name === "lesson") {
      const l = lessons().find((x) => x.id === arg);
      if (l) return startLesson(l);
    }
    const view = name === "practise" || name === "review" ? practiseView() : name === "ai" ? (arg === "write" && LabAI.ready() ? ai.write() : arg && arg.startsWith("talk-") && ai.scenes.includes(arg.slice(5)) && LabAI.ready() ? ai.talk(arg.slice(5)) : ai.menu()) : name === "letters" ? alphabetArea() : name === "chart" ? lettersView() : name === "tones" && course === "th" ? analyserView()
      : name === "write" && arg ? writeView(decodeURIComponent(arg).slice(0, 1)) : name === "me" ? accountView() : home();
    const tab = name === "review" ? "practise" : ["practise", "ai", "letters", "me"].includes(name) ? name : name === "write" || name === "tones" || name === "chart" ? "letters" : "";
    const pic = setBg(pageSlot(tab));
    const hint = tab && !name.startsWith("write") && name !== "chart" && !arg ? Guide.says(lines()[tab], "idle", "col pagehint") : null;
    app.replaceChildren(...[hint, credit(pic), !voice() && (name === "" || name === "letters") ? h("p", { class: "col notice" }, t().noVoice) : null, view].filter(Boolean));
    chrome(name === "review" ? "practise" : ["practise", "ai", "letters", "me"].includes(name) ? name : name === "write" || name === "tones" || name === "chart" ? "letters" : "");
  }
  window.addEventListener("hashchange", () => { window.scrollTo(0, 0); route(); });
  route();
  pull();
})();
