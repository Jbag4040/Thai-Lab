/* Thai Lab interface. No framework and no build step, like Latin Lab. */
(function () {
  "use strict";
  const { Thai, DICT, COURSE_TH, COURSE_EN, ALPHABET_EN, I18N, Quiz, LR, TSync, LabAccount } = window;
  const app = document.getElementById("app"), nav = document.getElementById("nav"), stats = document.getElementById("stats");

  /* ── storage and account ── */
  const PREF = "thailab.course";
  const key = () => "thailab.p." + (LabAccount.user() ? "acct:" + LabAccount.user() : "guest");
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const blank = () => ({ xp: 0, streak: 0, lastDay: null, best: {}, weak: {}, settings: { rom: true } });
  let course = read(PREF), state = Object.assign(blank(), read(key()));
  const save = () => { state.savedAt = Date.now(); write(key(), state); LabAccount.push(state); };
  const t = () => I18N[course || "th"];
  const COURSE = () => (course === "en" ? COURSE_EN : COURSE_TH);

  function pull() {
    const who = LabAccount.user();
    if (!who) return Promise.resolve();
    return LabAccount.pull().then((r) => {
      if (!r || LabAccount.user() !== who) return;
      if (r.data) state = TSync.mergeState(state, r.data, r.updated > (state.savedAt || 0));
      save(); if (!session) route();
    });
  }
  function afterSignIn() {
    const guest = read("thailab.p.guest");
    state = Object.assign(blank(), read(key()));
    if (guest && guest.xp && confirm(t().mergeGuest)) {
      state = TSync.mergeState(state, guest, false);
      try { localStorage.removeItem("thailab.p.guest"); } catch (e) { /* ignore */ }
    }
    write(key(), state);
    return pull();
  }

  /* ── speech ── */
  const synth = window.speechSynthesis;
  const langOf = () => (course === "en" ? "en" : "th");
  const voice = () => (synth ? synth.getVoices().find((v) => v.lang.toLowerCase().replace("_", "-").startsWith(langOf())) : null);
  function speak(text, slow) {
    const v = voice();
    if (!v) return;
    const u = new SpeechSynthesisUtterance(text);
    u.voice = v; u.lang = v.lang; u.rate = slow ? 0.55 : 0.85;
    synth.cancel(); synth.speak(u);
  }
  if (synth && synth.addEventListener) synth.addEventListener("voiceschanged", () => { if (!session) route(); });

  /* ── DOM ── */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "class") el.className = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
    return el;
  }
  const btn = (label, onclick, cls) => h("button", { type: "button", class: cls, onclick }, label);
  const sound = (text) => (voice() ? h("span", {}, btn("🔊", () => speak(text), "icon"), " ", btn(t().slow, () => speak(text, true), "icon")) : null);

  /* ── views ── */
  function chooser() {
    const pick = (c) => () => { course = c; write(PREF, c); location.hash = "#/"; route(); };
    return h("div", {}, h("h1", {}, "What would you like to learn? / คุณอยากเรียนอะไร"),
      h("div", { class: "grid" },
        h("button", { type: "button", class: "card", onclick: pick("th") }, h("div", { class: "big" }, "ก ข ค"), h("strong", {}, "Learn Thai"), h("p", { class: "muted" }, "For English speakers, starting from zero")),
        h("button", { type: "button", class: "card", onclick: pick("en") }, h("div", { class: "big" }, "A B C"), h("strong", {}, "เรียนภาษาอังกฤษ"), h("p", { class: "muted" }, "สำหรับคนไทย เริ่มจากศูนย์"))));
  }

  const bestOf = (id) => (state.best[course + "." + id] || {}).pct || 0;

  function home() {
    const all = COURSE();
    const next = state.xp ? all.find((u) => bestOf(u.id) < 80) : all[0];
    const root = h("div", {});
    if (next) root.append(h("p", {}, h("a", { class: "btn btn-main", href: "#/unit/" + next.id }, (state.xp ? t().cont + ": " : "") + next.title)));
    t().levels.forEach((name, level) => {
      root.append(h("h2", {}, name), h("div", { class: "grid" }, COURSE().filter((u) => u.level === level).map((u) =>
        h("a", { class: "card", href: "#/unit/" + u.id }, u.title, h("div", { class: "bar" }, h("i", { style: `width:${bestOf(u.id)}%` }))))));
    });
    return root;
  }

  function itemCard(it) {
    if (it.kind === "cons") {
      const c = it.c;
      return h("div", { class: "item" }, h("div", { class: "huge cls-" + c.cls }, c.ch), h("div", { class: "th" }, c.say), h("div", { class: "rom" }, c.rom),
        h("div", { class: "muted" }, `${c.meaning} · starts: ${c.init} · ends: ${c.fin}`), h("span", { class: "badge cls-" + c.cls }, t().classes[c.cls]), h("div", {}, sound(c.say)), h("a", { href: "#/write/" + c.ch }, t().trace));
    }
    if (it.kind === "vowel") return h("div", { class: "item" }, h("div", { class: "big" }, it.v.form), h("div", {}, `${it.v.rom} · ${it.v.length}`), h("div", { class: "muted" }, it.v.hint), sound(it.v.form));
    if (it.kind === "word") return h("div", { class: "item" }, h("div", { class: "big" }, it.w.th), h("div", { class: "rom" }, it.w.rom), h("div", {}, it.w.en), sound(it.w.th));
    if (it.kind === "enword") return h("div", { class: "item" }, h("div", { class: "big" }, it.w.en), h("div", { class: "muted" }, "อ่านว่า " + it.w.enth), h("div", { class: "th" }, it.w.th), sound(it.w.en));
    if (it.kind === "alpha") return h("div", { class: "item" }, h("div", { class: "huge" }, it.a.ch + it.a.ch.toLowerCase()), h("div", {}, `ชื่อ: ${it.a.name} · เสียง: ${it.a.sound}`), h("div", { class: "muted" }, `${it.a.word} = ${it.a.mean}`), sound(`${it.a.ch}. ${it.a.word}`), h("div", {}, h("a", { href: "#/write/" + it.a.ch }, t().trace)));
    if (it.kind === "pair") return h("div", { class: "item" }, h("div", { class: "big" }, it.a), sound(it.a), h("div", { class: "big" }, it.b), sound(it.b), h("div", { class: "muted" }, it.why));
    if (it.kind === "sent") return h("div", { class: "item" }, h("div", { class: "th" }, it.s.th.join(" ")), h("div", { class: "rom" }, it.s.th.map((w) => DICT.WORDS.get(w).rom).join(" ")), h("div", {}, it.s.en), sound(it.s.th.join("")));
    if (it.kind === "ensent") return h("div", { class: "item" }, h("div", {}, h("strong", {}, it.s.en)), h("div", { class: "th" }, it.s.th), sound(it.s.en));
    return null;
  }

  function reading(u) {
    const r = u.read, text = course === "en" ? r.en : r.th, other = course === "en" ? r.th : r.en;
    const tr = h("p", { hidden: true }, other);
    let right = 0, done = 0;
    return h("div", {}, h("div", { class: "card" }, h("p", { class: "th" }, text), sound(text), " ", btn(t().showTr, () => { tr.hidden = !tr.hidden; }), tr),
      h("h2", {}, t().questions), r.q.map(([ask, opts]) => {
        const box = h("div", { class: "options" }, Quiz.shuffle(opts).map((o) => h("button", { type: "button", onclick: (e) => {
          if (box.dataset.done) return;
          box.dataset.done = "1"; done++;
          const ok = o === opts[0];
          e.target.classList.add(ok ? "right" : "wrong");
          if (ok) right++; else [...box.children].find((b) => b.textContent === opts[0]).classList.add("right");
          if (done === r.q.length) finishUnit(u.id, Math.round(100 * right / done), right);
        } }, o)));
        return h("div", {}, h("p", {}, ask), box);
      }));
  }

  function unitView(u) {
    const list = Quiz.units[course].get(u.id);
    const cards = list.filter((it) => it.kind !== "tone");
    return h("div", {}, h("p", {}, h("a", { href: "#/" }, "← " + t().back)), h("h1", {}, u.title),
      (u.notes || []).map((n) => h("p", {}, n)),
      u.tones && !u.rules ? h("div", { class: "items" }, ["มา", "ม้า", "หมา"].map((w) => itemCard({ kind: "word", w: DICT.WORDS.get(w) }))) : null,
      cards.length ? h("div", { class: "items" }, cards.map(itemCard)) : null,
      list.length && (voice() || !(u.tones && !u.rules)) ? h("div", { class: "row" }, btn(t().practise, () => start(u.id, Quiz.session(course, u.id, !!voice())), "btn-main")) : null,
      u.read ? reading(u) : null,
      (!list.length || (u.tones && !u.rules && !voice())) && !u.read ? h("div", { class: "row" }, btn(t().next, () => { finishUnit(u.id, 100, 1); const all = COURSE(), n = all[all.indexOf(u) + 1]; location.hash = n ? "#/unit/" + n.id : "#/"; }, "btn-main")) : null);
  }

  /* ── practice ── */
  let session = null;
  function touch() {
    const day = (d) => d.toLocaleDateString("en-CA");
    const now = new Date(), y = new Date(now); y.setDate(y.getDate() - 1);
    if (state.lastDay === day(now)) return;
    state.streak = state.lastDay === day(y) ? state.streak + 1 : 1;
    state.lastDay = day(now);
  }
  function finishUnit(id, pct, right) {
    touch();
    const k = course + "." + id;
    if (!state.best[k] || pct > state.best[k].pct) state.best[k] = { pct, at: Date.now() };
    state.xp += right * 5;
    save(); header();
  }
  function record(id, ok) {
    const k = id + ":0";
    let rec = state.weak[k];
    if (!ok) state.weak[k] = LR.onMiss(rec || LR.blank(id, 0), Date.now());
    else if (rec) LR.onPass(rec, Date.now());
  }
  function start(unitId, qs) { session = { unitId, qs, i: 0, right: 0 }; renderQuestion(); }

  function renderQuestion() {
    const s = session;
    if (s.i >= s.qs.length) {
      const pct = Math.round(100 * s.right / s.qs.length);
      if (s.unitId) finishUnit(s.unitId, pct, s.right); else { touch(); state.xp += s.right * 5; save(); header(); }
      session = null;
      app.replaceChildren(h("div", { class: "q" }, h("h1", {}, `${t().score}: ${pct}%`), h("p", {}, `${s.right} / ${s.qs.length}`),
        h("div", { class: "row", style: "justify-content:center" }, s.unitId ? btn(t().again, () => start(s.unitId, Quiz.session(course, s.unitId, !!voice())), "btn-main") : null, btn(t().finish, () => { if (location.hash === "#/") route(); else location.hash = "#/"; }))));
      return;
    }
    const q = s.qs[s.i];
    const fb = h("div", { "aria-live": "polite" });
    let answered = false;
    const answer = (given) => {
      if (answered) return false;
      answered = true;
      const ok = Quiz.correct(q, given);
      if (ok) s.right++;
      record(q.id, ok); save(); header();
      fb.replaceChildren(h("div", { class: "feedback " + (ok ? "right" : "wrong") }, h("strong", {}, ok ? t().correct : t().incorrect), " ", ok ? "" : `${t().answerIs} ${q.answer}`, q.note ? h("div", {}, q.note) : null, q.say ? sound(q.say) : null),
        h("div", { class: "row", style: "justify-content:center" }, btn(t().next, () => { s.i++; renderQuestion(); }, "btn-main")));
      fb.querySelector(".btn-main").focus();
      return ok;
    };
    const box = h("div", { class: "q" }, h("div", { class: "muted" }, `${s.i + 1} / ${s.qs.length}`), h("p", {}, q.ask),
      q.big ? h("div", { class: "huge" }, q.big) : null, q.show ? h("p", { class: "th" }, q.show) : null,
      q.hear ? h("div", {}, btn("🔊 " + t().listenBtn, () => speak(q.hear)), " ", btn(t().slow, () => speak(q.hear, true))) : null);
    if (q.type === "choice") {
      box.append(h("div", { class: "options" }, q.options.map((o) => h("button", { type: "button", class: "th", onclick: (e) => {
        if (answered) return;
        const ok = answer(o);
        e.currentTarget.classList.add(ok ? "right" : "wrong");
      } }, o))));
    } else {
      const picked = [];
      const tray = h("div", { class: "tray" }), bank = h("div", { class: "row", style: "justify-content:center" });
      const typed = h("input", { class: "wide", placeholder: t().typeInstead, "aria-label": t().typeInstead, autocomplete: "off", autocapitalize: "off" });
      const draw = () => {
        tray.replaceChildren(...picked.map((i, at) => btn(q.tiles[i], () => { if (!answered) { picked.splice(at, 1); draw(); } }, "tile")));
        bank.replaceChildren(...q.tiles.map((w, i) => (picked.includes(i) ? null : btn(w, () => { if (!answered) { picked.push(i); draw(); } }, "tile"))).filter(Boolean));
      };
      const check = () => answer(typed.value.trim() || picked.map((i) => q.tiles[i]).join(q.joiner));
      typed.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      draw();
      box.append(tray, bank, typed, h("div", { class: "row", style: "justify-content:center" }, btn(t().check, check, "btn-main"), btn(t().clear, () => { if (!answered) { picked.length = 0; typed.value = ""; draw(); } })));
    }
    box.append(fb);
    app.replaceChildren(box);
    if (q.hear) speak(q.hear);
  }

  function reviewItems() {
    return Object.values(state.weak).filter((r) => LR.valid(r) && r.sid.startsWith(course + ".") && Quiz.items.has(r.sid) && LR.isDue(r, Date.now()));
  }
  function reviewView() {
    const due = reviewItems();
    return h("div", {}, h("h1", {}, t().review), due.length
      ? h("div", {}, h("p", {}, `${due.length} ${t().due}`), btn(t().practise, () => start(null, Quiz.shuffle(due).slice(0, 20).map((r) => Quiz.question(Quiz.items.get(r.sid), !!voice()))), "btn-main"))
      : h("p", {}, t().nothingDue));
  }

  function lettersView() {
    if (course === "en") return h("div", {}, h("h1", {}, t().letters), h("div", { class: "items" }, ALPHABET_EN.map((a) => itemCard({ kind: "alpha", a }))));
    return h("div", {}, h("h1", {}, t().letters), ["mid", "high", "low"].map((c) => h("div", {}, h("h2", {}, t().classes[c] + " class"),
      h("div", { class: "items" }, Thai.CONSONANTS.filter((x) => x.cls === c).map((x) => itemCard({ kind: "cons", c: x }))))),
      h("h2", {}, "Vowels"), h("div", { class: "items" }, Thai.VOWELS.map((v) => itemCard({ kind: "vowel", v }))));
  }

  function analyserView() {
    const out = h("div", {});
    const input = h("input", { class: "th", placeholder: "e.g. บ้าน", "aria-label": "Thai syllable" });
    const run = () => {
      const a = input.value.trim() && Thai.analyse(input.value.trim());
      out.replaceChildren(a ? h("table", {}, [["Consonant class", t().classes[a.cls]], ["Vowel", a.length], ["Ending", a.ending], ["Syllable", a.live ? "live" : "dead"], ["Tone mark", a.mark || "none"], ["Tone", a.tone]].map(([k, v]) => h("tr", {}, h("th", {}, k), h("td", {}, v))))
        : h("p", { class: "muted" }, input.value ? "That is not a single regular syllable." : ""), (a && sound(input.value)) || "");
    };
    input.addEventListener("input", run);
    return h("div", {}, h("h1", {}, t().analyser), h("p", {}, "Type one Thai syllable to see how its tone is worked out. Irregular spellings are not covered."), input, out);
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
    return h("div", {}, h("p", {}, btn("←", () => history.back())), h("h1", {}, t().trace + ": " + ch),
      course === "th" ? h("p", {}, "Trace over the grey letter. Thai letters are usually drawn in one stroke, starting at the small loop when there is one.") : h("p", {}, "ลากเส้นตามตัวอักษรสีเทา"),
      cv, h("div", { class: "row" }, btn(t().clear, guide)));
  }

  function accountView() {
    const msg = h("p", { role: "alert" });
    const root = h("div", {}, h("h1", {}, t().account), h("p", { class: "muted" }, t().sharedNote));
    const who = LabAccount.user();
    const fail = (e) => { msg.textContent = t().errors[e && e.code] || t().errors.other; };
    if (who) root.append(h("p", {}, h("strong", {}, who)), btn(t().signOut, () => LabAccount.signOut().then(() => { state = Object.assign(blank(), read(key())); route(); })));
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

  /* ── header and routing ── */
  function header() {
    if (!course) { nav.replaceChildren(); stats.replaceChildren(); return; }
    const here = location.hash.split("/")[1] || "";
    const links = [["", t().lessons], ["review", t().review + (reviewItems().length ? ` (${reviewItems().length})` : "")], ["letters", t().letters]];
    if (course === "th") links.push(["tones", t().analyser]);
    links.push(["account", t().account]);
    nav.replaceChildren(...links.map(([k, label]) => h("a", { href: "#/" + k, "aria-current": k === here ? "page" : null }, label)));
    stats.replaceChildren(...[
      h("span", { class: "pill" }, `${state.xp} XP · ${t().streak} ${state.streak}`),
      course === "th" ? btn(`${t().rom}: ${state.settings.rom ? t().on : t().off}`, () => { state.settings.rom = !state.settings.rom; save(); document.body.classList.toggle("norom", !state.settings.rom); header(); }, "pill") : null,
      btn(t().switchTo, () => { course = course === "th" ? "en" : "th"; write(PREF, course); session = null; if (location.hash === "#/") route(); else location.hash = "#/"; }, "pill"),
      h("a", { class: "pill", href: "../" }, "Labs"),
    ].filter(Boolean));
  }
  function route() {
    session = null;
    const [, name = "", arg] = location.hash.split("/");
    const unit = name === "unit" && course ? COURSE().find((u) => u.id === arg) : null;
    const view = !course ? chooser() : unit ? unitView(unit) : name === "review" ? reviewView() : name === "letters" ? lettersView()
      : name === "tones" && course === "th" ? analyserView() : name === "write" && arg ? writeView(decodeURIComponent(arg).slice(0, 1)) : name === "account" ? accountView() : home();
    document.documentElement.lang = course === "en" ? "th" : "en";
    document.body.classList.toggle("norom", !state.settings.rom);
    const needsVoice = course && !voice() && (unit || name === "letters");
    app.replaceChildren(...[needsVoice ? h("div", { class: "notice" }, t().noVoice) : null, view].filter(Boolean));
    header();
  }
  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
  route();
  pull();
})();
