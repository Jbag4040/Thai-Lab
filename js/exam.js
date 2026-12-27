/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exams as the learner sees them: papers against the clock, recordings that play twice, nothing marked
 * until the paper is handed in. The texts and the marking are in js/exams.js; app.js passes in what is shared.
 *
 * A paper being taken lives in this browser only (x.store): { seed, left, ans, heard, task, over, marks, at }.
 * ans: { "part.question": option, letter or text }; heard: { part: recordings played }; left: seconds on the clock.
 * The result is part of the progress: state.exams["<course>.A2"] = { l: [points, when], … }, the best of each. */
(function (g) {
  "use strict";
  g.examViews = function (x) {
    const { h, btn, main, t, L, course, state, save, chime } = x, E = g.Exams;
    const put = (el, ...kids) => el.replaceChildren(...kids.flat(4).filter((k) => k != null && k !== false && k !== ""));
    const T = () => t().ex, clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    const back = (to, label) => h("p", { class: "back noprint" }, h("a", { href: to }, "‹ " + label));
    const exam = (level) => E.get(course(), level), levels = () => E.levels(course());
    const marksOf = (level) => (state().exams || {})[course() + "." + level] || {};
    const paperName = (p) => { const s = E.skillsOf(p).map((k) => T().skill[k]); return s[0] + s.slice(1).map((k) => T().and + k.toLowerCase()).join(""); };
    const all = (p) => { const out = []; E.each(p, (q, id, part) => out.push({ q, id, part })); return out; };
    const sizeOf = (p) => { const qs = all(p), w = qs.filter((k) => k.part.type === "write").length, n = qs.length - w; return [n && !p.parts.every((k) => k.type === "say") ? T().count(n) : null, w ? T().tasks(w) : null, p.parts.some((k) => k.type === "say") ? T().parts(p.parts.length) : null].filter(Boolean).join(", "); };
    /* Who has the exam open, so that something started on one page never goes on into the next. */
    let turn = 0, gone = [];
    const leave = () => { turn++; const f = gone; gone = []; f.forEach((k) => k()); };

    /* ── a paper in this browser ── */
    const load = (level, id) => x.store.read(level + "." + id), keep = (level, id, a) => x.store.write(level + "." + id, a);
    const begun = (a) => a && !a.over && (Object.keys(a.ans || {}).length > 0 || Object.keys(a.heard || {}).length > 0);
    const waiting = (p, a) => a && a.over && p.parts.some((k) => k.type === "write" || k.type === "say") && !a.marks;
    const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
    function got(level, skill, share) {
      const k = course() + "." + level, pts = E.points(level, skill, share), old = marksOf(level)[skill];
      if (!old || pts > old[0]) state().exams = Object.assign({}, state().exams, { [k]: Object.assign({}, marksOf(level), { [skill]: [pts, Date.now()] }) });
      save();
      return pts;
    }

    /* ── the list, one exam, and the way in from the course ── */
    const badge = (level) => { const r = E.result(level, marksOf(level)); return r.all ? h("span", { class: "exbadge " + (r.total >= 60 ? "ok" : "") }, `${r.total}`) : r.have.length ? h("span", { class: "exbadge" }, `${r.have.length} / ${r.skills.length}`) : null; };
    /** On the path, after the section that ends a level. */
    const card = (level) => (exam(level) ? h("a", { class: "excard", href: "#/exam/" + level }, h("b", { class: "exlevel", "aria-hidden": "true" }, level), h("span", {}, h("b", {}, T().exam(level)), h("small", {}, T().card)), badge(level)) : null);
    /** On the first page: the level is finished and its exam not taken yet. */
    function line(done) {
      const level = levels().filter(done).pop();
      return level && !Object.keys(marksOf(level)).length ? h("a", { class: "resume", href: "#/exam/" + level }, h("b", {}, T().ready(level))) : null;
    }
    const smallprint = (level) => h("p", { class: "muted small" }, [level ? T().like[level] : null, T().own, T().not].filter(Boolean).join(" "));
    function list() {
      return h("div", { class: "col pad wide" }, back("#/practice", t().practice), h("h1", {}, T().name), h("p", { class: "lead" }, T().intro),
        h("div", { class: "exlist" }, levels().map((l) => h("a", { class: "excard", href: "#/exam/" + l }, h("b", { class: "exlevel", "aria-hidden": "true" }, l), h("span", {}, h("b", {}, T().exam(l)), h("small", {}, T().aim[l])), badge(l)))), smallprint());
    }
    function overview(level) {
      const e = exam(level), r = E.result(level, marksOf(level)), top = level === E.LEVELS[E.LEVELS.length - 1];
      const rows = e.papers.map((p) => {
        const a = load(level, p.id), best = E.skillsOf(p).filter((k) => marksOf(level)[k]), go = (label, cls) => h("a", { class: cls || "btn", href: `#/exam/${level}/${p.id}` }, label);
        return h("li", { class: "expaper" }, h("div", {}, h("h3", {}, paperName(p)), h("p", { class: "muted small" }, `${T().mins(p.min)}. ${sizeOf(p)}`),
          h("p", { class: "small" }, begun(a) ? T().left(clock(a.left)) : waiting(p, a) ? T().toMark : best.length ? best.map((k) => (E.skillsOf(p).length > 1 ? T().skill[k] + " " : "") + T().points100(marksOf(level)[k][0])).join(", ") : T().notYet)),
          h("div", { class: "row" }, begun(a) ? go(T().resume, "btn-main") : waiting(p, a) ? go(T().mark, "btn-main") : a && a.over ? [go(T().review), btn(T().again, () => { if (confirm(T().againSure)) { keep(level, p.id, null); location.hash = `#/exam/${level}/${p.id}`; } }, "btn")] : go(T().start, "btn-main")));
      });
      return h("div", { class: "col pad wide exam" }, back("#/exam", T().name), h("h1", {}, T().exam(level)), h("p", { class: "lead" }, T().aim[level]), top ? h("p", { class: "want" }, T().above) : null,
        h("ul", { class: "expapers" }, rows), statement(level, r), getReady(level),
        h("section", { class: "noprint" }, h("h2", {}, T().how), h("ul", { class: "exrules" }, T().rules.map((k) => h("li", {}, k)), x.plain() && T().script ? h("li", {}, T().script) : null)), smallprint(level));
    }
    function statement(level, r) {
      if (!r.have.length) return null;
      const m = marksOf(level), name = h("input", { class: "certname", value: x.name(), placeholder: t().yourName, "aria-label": t().yourName, onchange: (ev) => x.name(ev.target.value.trim()) });
      const low = r.have.slice().sort((a, b) => m[a][0] - m[b][0])[0];
      return h("section", { class: "exresult" }, h("h2", {}, T().statement), r.all ? h("div", { class: "exwho" }, name, h("p", {}, T().took(level))) : null,
        h("table", {}, h("tbody", {}, r.skills.map((k) => h("tr", {}, h("th", { scope: "row" }, T().skill[k]), h("td", {}, m[k] ? h("span", { class: "exbar" + (m[k][0] >= 60 ? " ok" : ""), "aria-hidden": "true" }, h("i", { style: `width:${m[k][0]}%` })) : null), h("td", { class: "num" }, m[k] ? String(m[k][0]) : "–"))),
          r.all ? h("tr", { class: "sum" }, h("th", { scope: "row" }, T().total), h("td", {}, h("b", {}, T().grade[r.grade])), h("td", { class: "num" }, String(r.total))) : null)),
        h("p", { class: "muted small" }, [r.all ? T().even : T().needAll(r.skills.length - r.have.length), T().pass + "."].join(" ")), r.all && r.total < 75 ? h("p", { class: "noprint" }, T().weak(T().skill[low]), " ", h("a", { href: `#/lesson/train-${level}-${low}` }, T().trainFor(T().skill[low]))) : null,
        r.all ? [h("p", { class: "muted small" }, new Date(r.at).toLocaleDateString()), h("p", { class: "muted small onlyprint" }, T().not), h("p", { class: "noprint" }, btn("🖨️ " + t().print, () => g.print(), "btn"))] : null);
    }

    /* ── texts ── */
    const EMOJI = /^[\p{Extended_Pictographic}\p{Emoji_Component}\s]+$/u;
    const face = (text, cls) => h("span", { class: `${cls || ""} ${EMOJI.test(text) && !/^[\d\s]+$/.test(text) ? "emo" : L().type}`.trim(), lang: L().id }, text);
    /* Listening and speaking for a beginner who does not read the script yet: how it sounds, under the words. */
    const aided = (level, part) => x.plain() && ["A1", "A2"].includes(level) && ["l", "s"].includes(part.skill);
    const aid = (level, part, text) => { const r = aided(level, part) && L().script.test(text) && E.reading(text, L()); return r ? h("small", { class: "aid" }, x.rom(r)) : null; };
    const mean = (y) => (y && y.m ? h("p", { class: "mean " + L().meanType, lang: L().meanLang }, y.m) : null);
    const GAP = /\((\d+)(?: ([^)]+))?\)/;
    /** A paragraph with something put in place of every "(3)". */
    function gapped(text, fill) {
      const out = []; let rest = text, m;
      while ((m = rest.match(GAP))) { out.push(rest.slice(0, m.index), fill(+m[1], m[2])); rest = rest.slice(m.index + m[0].length); }
      return h("p", { class: L().type, lang: L().id }, out, rest);
    }
    const picture = (name) => { const p = g.Scenes.named(name, course()); return p ? h("img", { src: p.url, alt: p.caption }) : null; };

    /* ── one paper ── */
    function paper(level, id) {
      const e = exam(level), p = e && E.paperOf(e, id);
      if (!p) return e ? overview(level) : list();
      const root = h("div", { class: "col pad wide exam exampaper" }), qs = all(p), mine = turn;
      const live = () => mine === turn && (root.isConnected || !root.dataset.shown);
      setTimeout(() => { root.dataset.shown = "1"; }, 0);
      let a = load(level, id);
      if (!a) a = { seed: String(Date.now() % 1e6), left: p.min * 60, ans: {}, heard: {} };
      const store = () => keep(level, id, a);
      const top = (...more) => [back("#/exam/" + level, T().exam(level)), h("div", { class: "exhead" }, h("h1", {}, paperName(p)), more)];
      if (p.parts[0].type === "say") { speaking(); return root; }
      if (a.over) { after(); return root; }

      /* Taking it. */
      const timer = h("span", { class: "exclock", role: "timer", "aria-label": T().clock }, clock(a.left)), stage = h("div", { class: "expart" }), sheet = h("div", { class: "exsheet", role: "group", "aria-label": T().sheet });
      let at = Math.min(p.parts.length - 1, a.at || 0), playing = false;
      const answered = (k) => has(a.ans[k.id]);
      const watch = []; /* what shows an answer in a second place: a gap in the text, a circle on the answer sheet */
      const changed = (qid) => { store(); watch.forEach((f) => f(qid)); };
      const nav = () => root.querySelectorAll("[data-nav]").forEach((b) => { b.disabled = playing; });
      const go = (n, qid) => { if (playing) return; at = n; a.at = n; store(); draw(); const el = qid && stage.querySelector(`[data-q="${qid}"]`); if (el) el.scrollIntoView({ block: "center" }); else scrollTo(0, 0); };
      function circles() {
        put(sheet, p.parts.map((part, i) => h("span", { class: "exset" + (i === at ? " now" : "") }, part.qs.map((q, j) => {
          const qid = `${i}.${j}`, b = btn(String(q.n), () => go(i, qid), "bubble1", { "data-nav": "1" });
          const paint = () => { const on = has(a.ans[qid]); b.classList.toggle("on", on); b.setAttribute("aria-label", `${T().question(q.n)}: ${on ? T().isDone : T().open}`); };
          paint(); watch.push((k) => { if (k === qid) paint(); });
          return b;
        }))));
      }
      function draw() {
        watch.length = 0;
        put(stage, partView(level, p.parts[at], at, a, { changed, watch, of: p.parts.length }));
        if (p.parts[at].skill === "l") stage.querySelector(".exhow").after(tape(at));
        circles();
        put(foot, at ? btn("‹ " + T().prev, () => go(at - 1), "btn", { "data-nav": "1" }) : null, at < p.parts.length - 1 ? main(T().next, () => go(at + 1)) : main(T().handIn, () => handIn(false)));
        foot.querySelector(".main").dataset.nav = "1"; nav();
        const here = sheet.querySelector(".now"); if (here) sheet.scrollLeft = here.offsetLeft - sheet.offsetLeft - 20;
      }
      const foot = h("div", { class: "row2" });
      function handIn(late) {
        if (playing && !late) return;
        const open = qs.filter((k) => !answered(k)).length;
        if (!late && !confirm(T().sure(open))) return;
        g.Voice.stop(); turn++; stopClock();
        a.over = Date.now(); a.at = 0; store();
        const s = E.score(p, a.ans, L());
        for (const [k, v] of Object.entries(s)) got(level, k, v.got / v.of);
        if (qs.length - open >= qs.length / 2) x.reward(20); else save();
        chime("done");
        x.redraw();
        if (late) x.tell(T().timeUp);
      }
      /* The clock runs while the paper is on the screen; a phone that slept in between does not use up the time. */
      let last = Date.now(), ticks = 0;
      const beat = setInterval(() => {
        const now = Date.now(); a.left = Math.max(0, a.left - Math.min(3, (now - last) / 1000)); last = now;
        timer.textContent = clock(a.left); timer.classList.toggle("low", a.left < 300);
        if (++ticks % 5 === 0) store();
        if (a.left <= 0) handIn(true);
      }, 1000);
      const stopClock = () => clearInterval(beat);
      gone.push(() => { stopClock(); g.Voice.stop(); if (!a.over && (begun(a) || a.at)) store(); else if (!a.over) keep(level, id, null); });

      /* The recording of a part. Units: the whole part at once, or question by question. */
      function tape(i) {
        const part = p.parts[i], whole = part.rec.length > 0, units = whole ? [part.rec] : part.qs.map((q) => q.rec), box = h("div", { class: "extape", role: "status" });
        const played = () => a.heard[i] || 0, mark = (n) => { stage.querySelectorAll(".exq").forEach((el, k) => el.classList.toggle("now", n === k)); const el = stage.querySelector(".exq.now"); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" }); };
        const show = (text, sub, extra) => put(box, h("div", {}, h("b", {}, text), sub ? h("small", {}, sub) : null), extra);
        const idle = (note) => (played() >= units.length ? show(T().heard) : show(note || T().lookFirst, null, btn("▶ " + T().play, run, "btn-main")));
        g.Voice.ready(units.slice(played(), played() + 3).flat().flatMap((r) => r.say.map((s) => [s, r.who])));
        const pause = async (s) => { const till = Date.now() + s * 1000; while (live() && Date.now() < till) await g.Voice.wait(100); return live(); };
        async function once(unit) {
          for (const r of unit) {
            for (const s of r.say) { const ok = await x.speak(s, { who: r.who, quiet: true }); if (!live()) return false; if (ok !== true) return null; if (r.say.length > 1) await g.Voice.wait(110); }
            if (!(await pause(0.45))) return false;
          }
          return true;
        }
        async function run() {
          playing = true; nav();
          for (let n = played(); n < units.length; n++) {
            const name = whole ? T().part(i + 1, p.parts.length) : T().question(part.qs[n].n);
            if (!whole) mark(n);
            g.Voice.ready((units[n + 1] || []).flatMap((r) => r.say.map((s) => [s, r.who])));
            for (const [k, label] of [T().first, T().second].entries()) {
              show(name, label, h("span", { class: "eq", "aria-hidden": "true" }, h("i", {}), h("i", {}), h("i", {})));
              const ok = await once(units[n]);
              if (ok === false) return;
              if (ok === null) { playing = false; nav(); mark(-1); return idle(T().noPlay); }
              if (!k) { show(name, T().soon); if (!(await pause(whole ? 4 : 2))) return; }
            }
            a.heard[i] = n + 1; store();
            show(name, T().checkTime);
            if (!(await pause(whole ? 3 : 5))) return;
          }
          playing = false; nav(); mark(-1); idle();
        }
        idle();
        return box;
      }

      put(root, top(timer), stage, h("div", { class: "exfoot" }, sheet, foot));
      draw();
      return root;

      /* Handed in: the marks, what was right, and marking what only a person can judge. */
      function after() {
        const s = E.score(p, a.ans, L()), writes = qs.filter((k) => k.part.type === "write");
        const lines = Object.entries(s).map(([k, v]) => { const pts = E.points(level, k, v.got / v.of); return h("div", { class: "exscore" + (pts >= 60 ? " ok" : "") }, h("small", {}, T().skill[k]), h("b", {}, String(pts)), h("span", {}, pts >= 60 ? T().passed : T().failed), h("small", {}, T().marks(v.got, v.of))); });
        const box = h("div", { class: "exwrites" }), scores = h("div", { class: "exscores" }, lines);
        const written = () => { if (!a.marks) return; const pts = E.points(level, "w", a.marks.reduce((b, m) => b + E.judged("w", m), 0) / a.marks.length); scores.append(h("div", { class: "exscore" + (pts >= 60 ? " ok" : "") }, h("small", {}, T().skill.w), h("b", {}, String(pts)), h("span", {}, pts >= 60 ? T().passed : T().failed))); };
        written();
        if (writes.length) put(box, h("h2", {}, a.marks ? T().skill.w : T().judge), a.marks ? null : h("p", { class: "muted" }, T().judgeSub), judgeWriting(writes));
        put(root, top(), h("h2", {}, T().done), scores, h("p", { class: "muted small" }, T().pass + "."), box,
          p.parts.map((part, i) => (part.type === "write" ? null : h("details", { class: "expartrev", open: i === 0 && !writes.length }, h("summary", {}, `${T().part(i + 1, p.parts.length)}: ${T().skill[part.skill]}`, h("small", {}, T().marks(part.qs.reduce((n, q, j) => n + E.mark(q, part, a.ans[`${i}.${j}`], L()).got, 0), part.qs.length * part.marks))), partView(level, part, i, a, { over: true, of: p.parts.length })))),
          h("p", {}, h("a", { class: "btn-main", href: "#/exam/" + level }, t().cont)));
      }
      function judgeWriting(writes) {
        const marks = writes.map((k, i) => (a.marks ? a.marks[i] : has(a.ans[k.id]) ? [] : E.CRITERIA.w[level].map(() => 0)));
        const each = writes.map((k, i) => {
          const text = a.ans[k.id] || "", n = countWords(text), task = k.q.tasks.length ? k.q.tasks[(a.task || {})[k.id] || 0] : k.q.q, note = h("p", { class: "muted small", role: "status" }), out = h("div", {});
          const grid = criteria("w", level, marks[i], !!a.marks);
          const ask = g.LabAI.ready() && has(text) && !a.marks ? btn("✨ " + T().ai, async () => {
            ask.disabled = true; note.textContent = T().aiWait;
            try {
              const r = await g.LabAI.ask({ mode: "mark", course: course(), exam: level, task: [k.q.q.t, ...k.q.text.map((y) => y.t), k.q.tasks.length ? task.t : "", ...k.q.points.map((y) => "- " + y.t), k.q.pics.length ? "Pictures: " + k.q.pics.join("; ") : ""].filter(Boolean).join("\n").slice(0, 1400), text: text.slice(0, 3000) });
              if (!live()) return;
              if (r.marks.length !== E.CRITERIA.w[level].length) throw new Error("marks");
              grid.set(r.marks); note.textContent = T().aiNote;
              put(out, h("p", { class: L().meanType }, r.feedback), r.corrected ? h("details", {}, h("summary", {}, T().better), h("p", { class: "exown " + L().type, lang: L().id }, r.corrected)) : null);
            } catch (err) { note.textContent = T().aiFail; ask.disabled = false; }
          }, "btn") : null;
          return h("section", { class: "exwrite" }, h("h3", {}, face(task.t)), mean(task), text ? h("p", { class: "exown " + L().type, lang: L().id }, text) : h("p", { class: "want" }, T().empty), text && n < k.part.words * 0.8 ? h("p", { class: "want" }, T().short(n, k.part.words)) : null,
            h("details", {}, h("summary", {}, T().model), h("p", { class: "exown " + L().type, lang: L().id }, k.q.model.t), mean(k.q.model)), ask, a.marks || g.LabAI.ready() || !text ? null : h("p", { class: "muted small" }, T().aiSign), note, out, grid);
        });
        return [each, a.marks ? null : main(T().saveMarks, () => {
          if (marks.some((m) => m.filter((v) => v != null).length < E.CRITERIA.w[level].length)) return x.tell(T().allMarks);
          a.marks = marks; store(); got(level, "w", marks.reduce((b, m) => b + E.judged("w", m), 0) / marks.length); chime("done"); x.redraw();
        })];
      }

      /* ── speaking ── */
      function speaking() {
        const steps = qs.map((k) => Object.assign({ part: k.part }, k.q)), tapes = [];
        let i = 0, mic = true, now = null;
        gone.push(() => { g.Voice.stop(); if (now) now.stop(); tapes.forEach((u) => u && URL.revokeObjectURL(u)); g.Sound.close(); });
        const pics = (q) => (q.pics.length ? h("div", { class: "expics n" + q.pics.length }, q.pics.map(picture)) : null);
        const said = (q) => h("details", { class: "exsaid" }, h("summary", {}, T().showQ), q.rec.map((r) => h("p", {}, face(r.t), aid(level, q.part, r.t))));
        const ask = async (q) => { for (const r of q.rec) for (const s of r.say) { await x.speak(s, { who: r.who }); if (!live()) return false; } return true; };
        async function step() {
          const q = steps[i];
          if (!q) { if (mic) g.Sound.close(); a = { seed: "s", ans: {}, heard: {}, over: Date.now() }; store(); return judge(); }
          const [prep, talk] = q.time || [0, 20], partNo = p.parts.indexOf(q.part), dial = h("div", { class: "clock", role: "timer" }, " "), vu = h("div", { class: "vu", "aria-hidden": "true" }, h("i", {})), what = h("p", { class: "want", role: "status" }, " "), foot = h("div", { class: "row center" });
          put(root, top(h("span", { class: "exclock" }, `${i + 1} / ${steps.length}`)), h("div", { class: "expart exspeak" }, h("p", { class: "exno" }, T().part(partNo + 1, p.parts.length)), h("p", {}, q.part.how.m), pics(q), what, dial, vu, foot, said(q)));
          scrollTo(0, 0);
          g.Voice.ready(((steps[i + 1] || {}).rec || []).flatMap((r) => r.say.map((s) => [s, r.who])));
          const here = i, on = () => live() && here === i;
          if (!(await ask(q)) || !on()) return;
          const count = async (secs, stop) => { const till = Date.now() + secs * 1000; while (on() && !stop.v && Date.now() < till) { dial.textContent = String(Math.ceil((till - Date.now()) / 1000)); await g.Voice.wait(100); } return on(); };
          if (prep) { const skip = { v: false }; what.textContent = T().speakPrep(prep); put(foot, btn(T().now, () => { skip.v = true; }, "btn")); if (!(await count(prep, skip))) return; }
          const stop = { v: false };
          try { if (mic) now = await g.Sound.telling(talk + 5, (v) => { vu.firstChild.style.width = v + "%"; }); } catch (err) { mic = false; now = null; x.tell(T().speakNoMic); }
          if (!on()) { if (now) now.stop(); return; }
          what.textContent = T().speakNow;
          put(foot, btn(T().speakDone, () => { stop.v = true; }, "btn-main"), btn(T().speakAgain, () => { stop.v = true; stop.again = true; }, "btn"));
          const alive = await count(talk, stop), rec = now; now = null;
          if (rec) { rec.stop(); const r = await rec.done.catch(() => null); if (!stop.again) tapes[i] = r && r.url; }
          if (!alive) return;
          if (!stop.again) i++;
          step();
        }
        function judge() {
          const saved = a.marks, marks = saved || [], grid = criteria("s", level, marks, !!saved), pts = saved && E.points(level, "s", E.judged("s", saved));
          put(root, top(), saved ? h("div", { class: "exscores" }, h("div", { class: "exscore" + (pts >= 60 ? " ok" : "") }, h("small", {}, T().skill.s), h("b", {}, String(pts)), h("span", {}, pts >= 60 ? T().passed : T().failed))) : h("p", { class: "want" }, T().speakEnd),
            h("ol", { class: "exturns" }, steps.map((q, k) => h("li", {}, q.rec.map((r) => h("p", {}, btn("🔊", () => says([r]), "btn round", { "aria-label": t().listen }), " ", face(r.t), aid(level, q.part, r.t), mean(r))), pics(q),
              saved ? null : tapes[k] ? h("p", {}, h("small", {}, T().speakMine), h("audio", { controls: true, src: tapes[k] })) : h("p", { class: "muted small" }, T().speakLost),
              h("details", {}, h("summary", {}, T().model), h("p", { class: "exown " + L().type, lang: L().id }, q.model.t), aid(level, q.part, q.model.t), mean(q.model))))),
            h("h2", {}, T().judge), saved ? null : h("p", { class: "muted" }, T().judgeSub + " " + T().soundNote), grid,
            saved ? h("p", {}, h("a", { class: "btn-main", href: "#/exam/" + level }, t().cont)) : main(T().saveMarks, () => {
              if (marks.filter((v) => v != null).length < E.CRITERIA.s[level].length) return x.tell(T().allMarks);
              a.marks = marks; store(); got(level, "s", E.judged("s", marks)); x.reward(20); chime("done"); x.redraw();
            }));
          scrollTo(0, 0);
        }
        if (a.over) return judge();
        put(root, top(), h("p", { class: "lead" }, T().speakIntro), h("p", { class: "muted" }, `${T().mins(p.min)}. ${T().parts(p.parts.length)}.`), main("🎙️ " + T().speakGo, () => { put(root, top()); step(); }));
      }
    }
    async function says(lines) { const mine = turn; for (const r of lines) for (const s of r.say) { await x.speak(s, { who: r.who }); if (mine !== turn) return; } }
    const countWords = (text) => L().split(text).filter((k) => !k.sep).length;

    /** Marks from 0 to 5 on each criterion, with what 1, 3 and 5 mean. `marks` is filled in place. */
    function criteria(skill, level, marks, fixed) {
      const rows = E.CRITERIA[skill][level].map((c, i) => {
        const [name, ...what] = T().crit[c], note = h("small", { class: "muted" }), buttons = [0, 1, 2, 3, 4, 5].map((n) => btn(String(n), () => set(n), "", { disabled: fixed }));
        const set = (n) => { marks[i] = n; paint(); }, paint = () => { buttons.forEach((b, n) => b.setAttribute("aria-pressed", String(marks[i] === n))); note.textContent = marks[i] == null ? `1: ${what[0]}. 3: ${what[1]}. 5: ${what[2]}.` : marks[i] < 2 ? what[0] : marks[i] < 4 ? what[1] : what[2]; };
        paint();
        return { el: h("div", { class: "excrit" }, h("div", { class: "seg", role: "group", "aria-label": name }, h("span", {}, name), buttons), note), set };
      });
      const box = h("div", { class: "excrits" }, rows.map((r) => r.el));
      box.set = (list) => rows.forEach((r, i) => { if (list[i] >= 0 && list[i] <= 5) r.set(Math.round(list[i])); });
      return box;
    }

    /** A part of a paper: its texts and its questions. o.over: handed in, so it shows what was right. */
    function partView(level, part, i, a, o) {
      const over = !!o.over, watch = o.watch || [], id = (j) => `${i}.${j}`, inText = part.text.some((y) => GAP.test(y.t)), typed = part.type === "gap";
      const set = (j, v) => { a.ans[id(j)] = v; o.changed(id(j)); };
      const verdict = (q, j) => { const m = E.mark(q, part, a.ans[id(j)], L()); return m.got === m.of ? "ok" : m.got ? "half" : "no"; };
      const rightText = (q) => (part.type === "mc" ? q.opts[0].t : part.type === "match" ? String.fromCharCode(65 + q.answer) : part.type === "trans" ? q.accept[0].join(" ") : q.accept[0]);
      const field = (q, j, small) => {
        const el = h("input", { class: "exgap" + (over ? " " + verdict(q, j) : ""), lang: L().id, value: a.ans[id(j)] || "", readonly: over, autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", size: part.type === "trans" ? 26 : 12, placeholder: `(${q.n})`, "aria-label": small ? `${T().gap(q.n)}, ${T().use}: ${small}` : T().gap(q.n), "data-q": id(j), oninput: () => set(j, el.value) });
        return [el, small ? h("b", { class: "exkey", lang: L().id }, small) : null, over && verdict(q, j) !== "ok" ? h("span", { class: "exfix" }, face(rightText(q))) : null];
      };
      /* In a text with choices below it, the gap shows what has been chosen. */
      const chosen = (n) => {
        const j = part.qs.findIndex((q) => q.n === n || q.q.t === `(${n})`), q = part.qs[j], el = h("span", { class: "exhole" });
        const paint = () => { const v = a.ans[id(j)]; el.textContent = has(v) ? (part.type === "mc" ? q.opts[v].t : String.fromCharCode(65 + v)) : String(q.n); el.classList.toggle("on", has(v)); };
        if (!q) return `(${n})`;
        paint(); watch.push((k) => { if (k === id(j)) paint(); });
        if (over) el.classList.add(verdict(q, j));
        return el;
      };
      const holeAt = (n) => part.qs.findIndex((q) => q.q.t === `(${n})`);
      const para = (y) => [gapped(y.t, (n, key) => { const j = holeAt(n); return j < 0 ? `(${n})` : typed ? field(part.qs[j], j, key) : chosen(n); }), over ? mean(y) : null];
      const letters = (q, j) => h("div", { class: "exletters", role: "group", "aria-label": T().question(q.n) }, part.bank.map((_, k) => {
        const b = btn(String.fromCharCode(65 + k), () => { set(j, a.ans[id(j)] === k ? undefined : k); paint(); }, "", { disabled: over }), paint = () => b.parentNode.querySelectorAll("button").forEach((c, n) => c.setAttribute("aria-pressed", String(a.ans[id(j)] === n)));
        b.setAttribute("aria-pressed", String(a.ans[id(j)] === k));
        if (over) b.className = k === q.answer ? "right" : a.ans[id(j)] === k ? "wrong" : "";
        return b;
      }));
      const choices = (q, j) => {
        const short = q.opts.every((y) => y.t.length < 12), box = h("div", { class: "exopts" + (short ? " short" : "") + (q.opts.every((y) => EMOJI.test(y.t) && !/^[\d\s]+$/.test(y.t)) ? " drawn" : ""), role: "group", "aria-label": T().question(q.n) });
        const buttons = E.order(q.opts.length, a.seed + level + id(j)).map((k) => { const y = q.opts[k], b = btn([face(y.t), aid(level, part, y.t), over && y.m && y.m !== y.t ? h("small", { class: L().meanType }, y.m) : null], () => { set(j, k); paint(); }, "", { disabled: over }); return [k, b]; });
        const paint = () => buttons.forEach(([k, b]) => b.setAttribute("aria-pressed", String(a.ans[id(j)] === k)));
        paint();
        if (over) for (const [k, b] of buttons) b.className = k === 0 ? "right" : a.ans[id(j)] === k ? "wrong" : "";
        box.append(...buttons.map((k) => k[1]));
        return box;
      };
      const script = (rec) => (over && rec.length ? h("details", { class: "exscript" }, h("summary", {}, T().transcript), btn("🔊 " + t().listen, () => says(rec), "btn"), rec.map((r) => h("p", {}, face(r.t), aid(level, part, r.t), mean(r)))) : null);
      const player = (rec) => (o.hear && !over && rec.length ? h("p", {}, btn("▶ " + t().play, () => says(rec), "btn")) : null);
      const question = (q, j) => {
        if (part.type === "write") return writing(q, j);
        const hole = /^\(\d+\)$/.test(q.q.t);
        if (typed && hole) return null; /* written, and put right, inside the text */
        const text = !hole && /___/.test(q.q.t) ? h("p", { class: "exask " + L().type, lang: L().id }, q.q.t.split("___")[0], field(q, j), q.q.t.split("___")[1]) : hole ? null : h("p", { class: "exask" }, face(q.q.t), aid(level, part, q.q.t));
        const keyword = q.key ? h("p", { class: "small" }, T().use + ": ", h("b", { class: "exkey", lang: L().id }, q.key)) : null;
        return h("div", { class: "exq" + (over ? " " + verdict(q, j) : ""), "data-q": id(j) }, h("b", { class: "exnum" }, String(q.n)), h("div", {}, player(q.rec), q.text.map((y) => h("div", { class: "exnote" }, h("p", { class: L().type, lang: L().id }, y.t), over ? mean(y) : null)), keyword, text, over && text ? mean({ m: q.q.m.replace("___", "…") }) : null,
          part.type === "mc" ? choices(q, j) : part.type === "match" ? letters(q, j) : null, over && !has(a.ans[id(j)]) ? h("p", { class: "muted small" }, T().none) : null, script(q.rec)));
      };
      function writing(q, j) {
        a.task = a.task || {};
        const text = h("textarea", { class: "exwriting " + L().type, lang: L().id, rows: Math.max(6, Math.round(part.words / 9)), "aria-label": T().write, placeholder: T().write, spellcheck: "false", autocomplete: "off", autocorrect: "off", oninput: () => { set(j, text.value); clearTimeout(wait); wait = setTimeout(count, 250); } }), n = h("span", { role: "status" });
        let wait = 0;
        text.value = a.ans[id(j)] || "";
        const count = () => { n.textContent = T().words(countWords(text.value)); };
        count();
        const tasks = q.tasks.map((y, k) => btn(face(y.t), () => { a.task[id(j)] = k; o.changed(id(j)); tasks.forEach((b, m) => b.setAttribute("aria-pressed", String(m === k))); }, "", { "aria-pressed": String((a.task[id(j)] || 0) === k) }));
        return h("div", { class: "exq", "data-q": id(j) }, h("b", { class: "exnum" }, String(q.n)), h("div", {}, h("p", { class: "exask" }, face(q.q.t)), q.text.map((y) => h("div", { class: "exnote" }, h("p", { class: L().type, lang: L().id }, y.t))), tasks.length ? [h("p", { class: "muted small" }, T().choose), h("div", { class: "exopts", role: "group", "aria-label": T().choose }, tasks)] : null,
          q.pics && q.pics.length ? h("div", { class: "expics n" + q.pics.length }, q.pics.map(picture)) : null, q.points.length ? [h("p", { class: "muted small" }, T().points), h("ul", { class: "expoints" }, q.points.map((y) => h("li", {}, face(y.t))))] : null, text, h("p", { class: "muted small row spread" }, n, h("span", {}, T().about(part.words)))));
      }
      const texts = part.title || part.text.length || part.bank.length ? h("div", { class: "extext", tabindex: !over && ["r", "u"].includes(part.skill) ? "0" : null }, part.title ? h("h3", {}, face(part.title.t)) : null, over && part.title ? mean(part.title) : null, part.text.map(para),
        part.bank.length ? h("ol", { class: "exbank", "aria-label": T().list }, part.bank.map((y) => h("li", {}, face(y.t), aid(level, part, y.t), over ? mean(y) : null))) : null) : null;
      const rows = part.qs.map(question).filter(Boolean);
      return [h("div", { class: "exhow" }, h("h2", { class: "exno" }, T().part(i + 1, o.of)), h("p", {}, part.how.m), part.marks > 1 ? h("p", { class: "muted small" }, T().two) : null, player(part.rec)),
        h("div", { class: "exbody" + (texts && rows.length && (part.skill === "r" || part.skill === "u") ? " two" : "") }, texts, rows.length ? h("div", { class: "exqs" }, rows) : null), over ? script(part.rec) : null];
    }

    /* ── training: a lesson with the same kinds of task, advice, and the answers after every part ── */
    /** l: the lesson { id, level, paper }. x.pass(l, pct) keeps the result, x.onward(l) gives the buttons that follow. */
    function train(l) {
      const e = E.training(course(), l.level), p = e && E.paperOf(e, l.paper), root = h("div", { class: "col pad wide exam exampaper" }), mine = turn;
      if (!p) return list();
      const a = { seed: "t" + Date.now() % 1e6, ans: {}, heard: {} }, sum = { got: 0, of: 0 }, live = () => mine === turn;
      const advice = (part) => (part.tips.length ? h("div", { class: "extips" }, part.tips.map((y) => h("p", {}, y.m))) : null);
      const head = (i) => [h("p", { class: "back" }, h("a", { href: "#/" }, "‹ " + t().learn)), h("div", { class: "exhead" }, h("h1", {}, l.title), h("span", { class: "exclock" }, `${Math.min(i + 1, p.parts.length)} / ${p.parts.length}`))];
      let tape = null, urls = [];
      gone.push(() => { g.Voice.stop(); if (tape) tape.stop(); urls.forEach((u) => URL.revokeObjectURL(u)); g.Sound.close(); });
      const model = (q) => [h("p", { class: "exown " + L().type, lang: L().id }, q.model.t), aid(l.level, { skill: "s" }, q.model.t), mean(q.model)];
      function part(i) {
        const k = p.parts[i], next = () => part(i + 1);
        g.Voice.stop();
        if (!k) return end();
        if (k.type === "say") return say(i, 0);
        const view = (over) => partView(l.level, k, i, a, { over, hear: true, changed: () => {}, of: p.parts.length });
        const foot = h("div", {});
        if (k.type === "write") put(foot, main(T().compare, () => {
          const q = k.qs[0], text = a.ans[`${i}.0`] || "", n = countWords(text);
          put(root, head(i), text ? h("p", { class: "exown " + L().type, lang: L().id }, text) : null, text && n < k.words * 0.8 ? h("p", { class: "want" }, T().short(n, k.words)) : null, h("h2", {}, T().model), model(q), q.points.length ? [h("h2", {}, T().didYou), h("ul", { class: "exrules" }, q.points.map((y) => h("li", {}, y.m || y.t)))] : null, advice(k), h("div", { class: "row2" }, btn(T().writeMore, () => part(i), "btn"), main(t().cont, next)));
          scrollTo(0, 0);
        }));
        else put(foot, main(t().check, () => {
          const m = k.qs.reduce((s, q, j) => { const v = E.mark(q, k, a.ans[`${i}.${j}`], L()); return { got: s.got + v.got, of: s.of + v.of }; }, { got: 0, of: 0 }), ok = m.got / m.of >= 0.6;
          g.Voice.stop(); chime(ok ? "right" : "wrong");
          put(root, head(i), h("p", { class: "want", role: "status" }, T().marks(m.got, m.of)), view(true), h("div", { class: "row2" }, btn(t().again, () => { k.qs.forEach((_, j) => delete a.ans[`${i}.${j}`]); a.seed += "x"; part(i); }, "btn"), main(t().cont, () => { sum.got += m.got; sum.of += m.of; next(); })));
          scrollTo(0, 0);
        }));
        put(root, head(i), advice(k), view(false), foot);
        g.Voice.ready([...k.rec, ...k.qs.flatMap((q) => q.rec)].flatMap((r) => r.say.map((s) => [s, r.who])));
        scrollTo(0, 0);
      }
      function say(i, j) {
        const k = p.parts[i], q = k.qs[j];
        g.Voice.stop();
        if (!q) return part(i + 1);
        const out = h("div", { class: "exwrites" }), vu = h("div", { class: "vu", "aria-hidden": "true" }, h("i", {})), secs = (q.time || [0, 20])[1];
        const after = (url) => { if (url) urls.push(url); put(out, url ? h("p", {}, h("small", {}, T().speakMine), h("audio", { controls: true, src: url })) : null, h("h2", {}, T().model), model(q), h("div", { class: "row2" }, btn(t().again, () => say(i, j), "btn"), main(t().cont, () => say(i, j + 1)))); };
        const rec = btn("🎙️ " + T().speakNow, async () => {
          if (tape) return tape.stop();
          g.Voice.stop();
          try { tape = await g.Sound.telling(secs + 5, (v) => { vu.firstChild.style.width = v + "%"; }); } catch (err) { x.tell(T().speakNoMic); return after(null); }
          if (!live()) { tape.stop(); return; }
          rec.textContent = "■ " + T().speakDone;
          const r = await tape.done.catch(() => null);
          tape = null; rec.textContent = "🎙️ " + T().speakNow;
          if (live()) after(r && r.url);
        }, "btn-main");
        put(root, head(i), j ? null : advice(k), h("div", { class: "expart exspeak" }, h("p", {}, k.how.m), q.pics.length ? h("div", { class: "expics n" + q.pics.length }, q.pics.map(picture)) : null,
          q.rec.map((r) => h("div", {}, h("p", { class: "exask" }, btn("🔊", () => says([r]), "btn round", { "aria-label": t().listen }), " ", face(r.t)), aid(l.level, k, r.t), mean(r))), h("p", { class: "muted" }, T().seconds(secs)), rec, vu, btn(T().showModel, () => after(null), "btn link")), out);
        scrollTo(0, 0);
        says(q.rec);
      }
      function end() {
        const pct = sum.of ? Math.round(100 * sum.got / sum.of) : 100;
        x.pass(l, pct); chime("done");
        put(root, head(p.parts.length - 1), h("div", { class: "checkup" }, h("h2", {}, t().done), sum.of ? h("p", { class: "want" }, T().marks(sum.got, sum.of)) : null, h("p", { class: "muted" }, sum.of && pct < 60 ? T().trainLow : T().trainGood), x.onward(l), h("p", {}, h("a", { href: "#/exam/" + l.level }, T().exam(l.level)))));
        scrollTo(0, 0);
      }
      part(0);
      return root;
    }
    const lessonsFor = (level) => g.PATH[course()].flatMap((s) => s.lessons).filter((l) => l.kind === "train" && l.level === level);
    const passed = (l) => { const b = (x.state().best || {})[course() + "." + l.id]; return !!b && b.pct >= 60; };
    /** What to do before the exam: its training lessons, with a tick for the ones done well. */
    const getReady = (level) => { const all = lessonsFor(level), left = x.toLearn(level); return all.length ? h("section", { class: "noprint" }, h("h2", {}, T().ready2), h("p", { class: "muted" }, left.length ? T().lessonsLeft(left.length) : T().lessonsDone, left.length ? [" ", h("a", { href: "#/lesson/" + left[0].id }, `${t().nextLesson}: ${left[0].title}`)] : null), h("div", { class: "row quick" }, all.map((l) => h("a", { class: "btn", href: "#/lesson/" + l.id }, `${passed(l) ? "✓" : l.icon} ${T().skill[l.paper]}`)))) : null; };

    const page = (arg, id) => (!exam(arg) ? list() : id ? paper(arg, id) : overview(arg));
    return { train, page, card, line, leave, levels };
  };
})(typeof window !== "undefined" ? window : globalThis);
