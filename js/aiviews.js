/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The AI screens. app.js passes in the few helpers they need. */
(function (g) {
  "use strict";
  const TEXT = {
    th: { missions: "Missions", missionSub: "Talk your way through a situation. Each has three things to get done, and you do them out loud.", goals: "What to get done", lines: "Lines you could use", prepare: "Practice the lines first", needs: "Missions, chat and corrections use AI, which needs a free account. The practice lines work without one.", example: "What it's like", talkNow: "Tap and talk", orType: "or type", heard: "I heard", mdone: "Mission complete", mpart: (n) => `${n} of 3 done so far`, fixes: "Worth remembering", noFixes: "No corrections worth mentioning. Well said.", tryNext: "Another mission", tick: "Tap a goal when you have done it.", start: "Start the mission", free: "Free chat",
      pitch: "Spoken missions, chat, and help with your writing", ai: "AI", title: "AI tutor", warn: "AI answers can be wrong, especially tones and romanization.", signin: "Chat with your guide, get your mistakes explained and make fresh drills. You need a free account first.", signinBtn: "Sign in to use the AI tutor", talk: "Conversation practice", write: "Writing check", drill: "Fresh drills", drillHint: "New questions built from words you have met and missed.", make: "Make my drill", type: "Type in Thai or English…", send: "Send", writeHint: "Write a sentence in Thai and get it corrected.", check: "Check my writing", good: "Looks good!", meaning: "Meaning", why: "✨ Why?", more: "Ask a follow-up…", wait: "Thinking…", level: "Level", levels: ["beginner", "intermediate", "advanced"],
      scenes: { meet: "👋 Meet someone", food: "🍜 Order food", market: "🥭 At the market", directions: "🗺️ Ask for directions", doctor: "🩺 See a doctor", hotel: "🏨 Check in", friend: "💬 Free chat" },
      errors: { session: "Please sign in again (Me tab).", limit: "You have reached today's AI limit. It resets at midnight UTC.", offline: "Cannot reach the AI helper. Check your connection, or it may not be set up yet.", ai: "The AI gave an unusable answer. Try again.", other: "Something went wrong. Try again." } },
    en: { missions: "ภารกิจ", missionSub: "พูดคุยในสถานการณ์จริง แต่ละภารกิจมีสามอย่างที่ต้องทำให้สำเร็จด้วยการพูด", goals: "สิ่งที่ต้องทำ", lines: "ประโยคที่ใช้ได้", prepare: "ฝึกประโยคก่อน", needs: "ภารกิจ การคุย และการตรวจแก้ใช้ AI จึงต้องมีบัญชีฟรี ส่วนการฝึกประโยคไม่ต้องใช้บัญชี", example: "ตัวอย่าง", talkNow: "แตะแล้วพูด", orType: "หรือพิมพ์", heard: "ได้ยินว่า", mdone: "ภารกิจสำเร็จ", mpart: (n) => `ทำแล้ว ${n} จาก 3 อย่าง`, fixes: "สิ่งที่ควรจำ", noFixes: "ไม่มีอะไรต้องแก้ พูดได้ดีมาก", tryNext: "ภารกิจอื่น", tick: "แตะที่ข้อเมื่อทำแล้ว", start: "เริ่มภารกิจ", free: "คุยทั่วไป",
      pitch: "ภารกิจฝึกพูด คุย และช่วยตรวจการเขียน", ai: "AI", title: "ครู AI", warn: "คำตอบของ AI อาจผิดได้", signin: "คุยกับครู AI ให้ช่วยอธิบายข้อผิด และสร้างแบบฝึกหัดใหม่ ต้องมีบัญชีฟรีก่อน", signinBtn: "เข้าสู่ระบบเพื่อใช้ครู AI", talk: "ฝึกสนทนา", write: "ตรวจการเขียน", drill: "แบบฝึกหัดใหม่", drillHint: "สร้างข้อใหม่จากคำที่คุณเรียนและเคยตอบผิด", make: "สร้างแบบฝึกหัด", type: "พิมพ์ภาษาอังกฤษหรือไทย…", send: "ส่ง", writeHint: "เขียนประโยคภาษาอังกฤษแล้วให้ช่วยแก้", check: "ตรวจ", good: "ถูกต้องแล้ว!", meaning: "คำแปล", why: "✨ ทำไม", more: "ถามต่อ…", wait: "กำลังคิด…", level: "ระดับ", levels: ["เริ่มต้น", "กลาง", "สูง"],
      scenes: { meet: "👋 ทำความรู้จัก", food: "🍜 สั่งอาหาร", market: "🥭 ที่ตลาด", directions: "🗺️ ถามทาง", doctor: "🩺 หาหมอ", hotel: "🏨 เช็กอิน", friend: "💬 คุยทั่วไป" },
      errors: { session: "กรุณาเข้าสู่ระบบอีกครั้ง", limit: "วันนี้ใช้ AI ครบโควตาแล้ว", offline: "ติดต่อ AI ไม่ได้", ai: "AI ตอบผิดรูปแบบ ลองอีกครั้ง", other: "เกิดข้อผิดพลาด ลองอีกครั้ง" } },
  };
  const LEVELS = ["beginner", "intermediate", "advanced"];

  g.aiViews = function ({ h, btn, course, plain, sound, drillItems, runDrill, LabAI, L, t, hearMe, speak, reward, did, chime }) {
    const x = () => TEXT[L().aiText || L().id];
    const level = () => { try { return localStorage.getItem("thailab.ailevel") || "beginner"; } catch (e) { return "beginner"; } };
    const problem = (e) => x().errors[e.message] || x().errors.other;
    const page = (...kids) => h("div", { class: "col pad" }, ...kids, h("p", { class: "muted small" }, x().warn));
    const back = () => h("p", {}, h("a", { href: "#/ai" }, "← " + x().title));
    /* Run a request with a busy button and a place for the error. */
    const busy = async (button, status, fn) => {
      button.disabled = true; status.textContent = x().wait;
      try { await fn(); status.textContent = ""; } catch (e) { status.textContent = problem(e); }
      button.disabled = false;
    };

    const text_ = (m) => { const k = m[L().page === "th" ? "en" : "th"]; return { title: k[0], where: k[1], goals: k.slice(2) }; };
    const missionList = () => g.MISSIONS.filter((m) => L().themes.some((k) => k.id === m.theme));
    const goalList = (goals, done, pick) => h("ul", { class: "goals" }, goals.map((k, i) => h("li", { class: done.has(i + 1) ? "done" : null }, h("span", { class: "tick", "aria-hidden": "true" }, done.has(i + 1) ? "✓" : ""), pick ? btn(k, () => pick(i + 1), "plain") : h("span", {}, k))));
    /* Without an account the page still shows what is here, and leads to the conversations that prepare for it. */
    function menu() {
      const on = LabAI.ready(), status = h("p", { role: "status" });
      const cards = h("div", { class: "tiles" }, missionList().map((m) => { const k = text_(m); return h("a", { class: "tile2", href: on ? "#/ai/mission-" + m.id : "#/talks/" + m.theme + ".0" }, h("span", { class: "ic", "aria-hidden": "true" }, m.icon), h("span", {}, h("b", {}, k.title), h("small", {}, on ? k.where : x().prepare))); }));
      const head = [h("h1", {}, x().title), h("h2", {}, x().missions), h("p", { class: "lead" }, x().missionSub)];
      if (!on) {
        const m = missionList()[1] || missionList()[0], k = text_(m), theme = L().themes.find((y) => y.id === m.theme), two = theme.talk.slice(0, 2).map((l) => [l.who, L().line(l)]);
        return page(head, h("div", { class: "card demo" }, h("small", { class: "muted" }, x().example), h("h3", {}, `${m.icon} ${k.title}`), h("p", {}, k.where), goalList(k.goals, new Set([1])),
          h("div", { class: "talk" }, two.map(([w, l]) => h("div", { class: "line " + w }, h("span", { class: "face", "aria-hidden": "true" }, w === "f" ? "👩" : "👨"), h("div", { class: "said" }, h("div", { class: plain() ? "" : L().type }, plain() ? l.reading : l.text), h("div", { class: "mean" }, l.mean)))))),
          h("p", {}, x().needs), h("a", { class: "btn main", href: "#/me" }, x().signinBtn), h("h2", {}, x().prepare), cards);
      }
      const make = btn(x().make, () => busy(make, status, async () => {
        const { questions } = await LabAI.ask({ mode: "drill", course: course(), level: level(), items: drillItems() });
        if (location.hash === "#/ai") runDrill(questions);
      }), "btn main");
      return page(head, h("p", {}, x().level + ": ", LEVELS.map((l, i) => btn(x().levels[i], (e) => { try { localStorage.setItem("thailab.ailevel", l); } catch (err) { /* ignore */ } for (const b of e.currentTarget.parentNode.querySelectorAll("button")) b.classList.remove("sel"); e.currentTarget.classList.add("sel"); }, "btn" + (level() === l ? " sel" : "")))), cards,
        h("h2", {}, x().talk), h("div", { class: "options" }, Object.entries(x().scenes).map(([id, label]) => h("a", { class: "opt link", href: "#/ai/talk-" + id }, label))),
        h("h2", {}, x().write), h("a", { class: "opt link", href: "#/ai/write" }, "✍️ " + x().write),
        h("h2", {}, x().drill), h("p", { class: "muted" }, x().drillHint), make, status);
    }

    /* ── a mission: said out loud, answered out loud, over when the three things are done ── */
    function mission(id) {
      const m = missionList().find((k) => k.id === id);
      if (!m) return menu();
      const k = text_(m), done = new Set(), fixes = [], messages = [], theme = L().themes.find((y) => y.id === m.theme);
      const log = h("div", { class: "talk" }), status = h("p", { class: "verdict", role: "status" }, " "), root = h("div", {}), goals = h("div", {});
      let own = false, over = false; /* own: the worker does not know missions yet, so the learner ticks the goals */
      const show = () => goals.replaceChildren(goalList(k.goals, done, own ? (n) => { done.has(n) ? done.delete(n) : done.add(n); show(); finish(); } : null), own ? h("p", { class: "muted small" }, x().tick) : "");
      const line = (who, ...kids) => { const el = h("div", { class: "line " + who }, h("span", { class: "face", "aria-hidden": "true" }, who === "f" ? "🙂" : m.icon), h("div", { class: "said" }, kids)); log.append(el); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); return el; };
      const field = h("input", { placeholder: x().type, "aria-label": x().type, maxlength: "300", autocomplete: "off", autocapitalize: "off", onkeydown: (e) => { if (e.key === "Enter" && !send.disabled) turn(field.value.trim()); } });
      const send = btn(x().send, () => turn(field.value.trim()), "btn");
      const mic = hearMe && btn("🎙️ " + x().talkNow, () => hearMe({
        start: () => { mic.disabled = true; status.textContent = t().micNow; },
        got: (list) => { status.textContent = `${x().heard}: ${list[0]}`; turn(list[0]); },
        end: (heard, why) => { mic.disabled = false; if (!heard) status.textContent = why; },
      }), "btn main mic");
      const request = async () => {
        if (!own) try { return await LabAI.ask({ mode: "mission", course: course(), level: level(), mission: m.id, messages }); } catch (e) { if (e.message !== "bad") throw e; own = true; show(); }
        return LabAI.ask({ mode: "chat", course: course(), level: level(), scene: m.scene, messages });
      };
      async function turn(said) {
        if (over || (!said && messages.length)) return;
        let mine = null;
        if (said) { messages.push({ role: "user", content: said }); mine = line("f", said); field.value = ""; }
        await busy(send, status, async () => {
          let d;
          try { d = await request(); } catch (e) { if (mine) { messages.pop(); mine.remove(); field.value = said; } throw e; }
          if (d.correction && mine) { mine.querySelector(".said").append(h("div", { class: "fix" }, "✏️ " + d.correction)); fixes.push(d.correction); }
          messages.push({ role: "assistant", content: d.reply });
          const meaning = h("div", { class: "mean", hidden: true }, d.meaning);
          line("m", plain() && d.rom ? null : h("div", { class: L().type }, d.reply), d.rom ? h("div", { class: "rom" }, d.rom) : null, d.meaning ? btn(x().meaning, () => { meaning.hidden = !meaning.hidden; }, "btn link") : null, meaning, sound(d.reply));
          const had = done.size; for (const n of d.done || []) done.add(n);
          if (done.size > had) chime("right");
          show();
          if (location.hash === "#/ai/mission-" + id) await speak(d.reply, { quiet: true });
          finish();
        });
      }
      function finish() {
        if (over || done.size < 3) return;
        over = true; did("talk"); reward(20); chime("done");
        foot.replaceChildren(h("div", { class: "card" }, h("h2", {}, "🏅 " + x().mdone), fixes.length ? [h("b", {}, x().fixes), h("ul", {}, fixes.slice(-5).map((f) => h("li", {}, f)))] : h("p", {}, x().noFixes), h("a", { class: "btn main", href: "#/ai" }, x().tryNext)));
      }
      const lines = theme.talk.concat(theme.sentences).filter((l) => L().line(l).tiles.length > 2).slice(0, 7);
      const foot = h("div", { class: "after" }, mic, h("div", { class: "row" }, field, send), h("details", {}, h("summary", {}, "💡 " + x().lines), h("div", { class: "exs" }, lines.map((l) => { const y = L().line(l); return h("div", { class: "exrow" }, btn("🔊", () => speak(y.say, { who: l.who }), "btn round", { "aria-label": t().listen }), h("div", {}, h("b", {}, plain() ? y.reading : y.text), h("div", { class: "muted" }, y.mean))); }))));
      const begin = btn(x().start, () => { root.replaceChildren(log, status, foot); turn(""); }, "btn main");
      show();
      root.append(begin, h("p", {}, h("a", { href: "#/talks/" + m.theme + ".0" }, x().prepare)));
      return page(back(), h("h1", {}, `${m.icon} ${k.title}`), h("p", { class: "lead" }, k.where), h("h2", {}, x().goals), goals, root, hearMe ? h("p", { class: "muted small" }, t().micSends) : null);
    }

    function talk(scene) {
      const messages = [], log = h("div", { class: "talk" }), status = h("p", { role: "status" });
      const input = h("input", { placeholder: x().type, "aria-label": x().type, maxlength: "300", autocomplete: "off" });
      const send = btn(x().send, () => turn(input.value.trim()), "btn main");
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !send.disabled) turn(input.value.trim()); });
      const bubble = (who, ...kids) => { const el = h("div", { class: "line " + who }, h("span", { class: "face" }, who === "f" ? "🙂" : "🐘"), h("div", { class: "said" }, kids)); log.append(el); el.scrollIntoView({ block: "nearest" }); return el; };
      async function turn(said) {
        if (!said && messages.length) return;
        let mine = null;
        if (said) { messages.push({ role: "user", content: said }); mine = bubble("f", said); input.value = ""; }
        await busy(send, status, async () => {
          let d;
          try { d = await LabAI.ask({ mode: "chat", course: course(), level: level(), scene, messages }); }
          catch (e) { if (mine) { messages.pop(); mine.remove(); input.value = said; } throw e; }
          if (d.correction && mine) mine.querySelector(".said").append(h("div", { class: "fix" }, "✏️ " + d.correction));
          messages.push({ role: "assistant", content: d.reply });
          const meaning = h("div", { hidden: true }, d.meaning);
          bubble("m", plain() && d.rom ? null : h("div", { class: "th" }, d.reply), d.rom ? h("div", { class: "rom" }, d.rom) : null, d.meaning ? btn(x().meaning, () => { meaning.hidden = !meaning.hidden; }, "btn") : null, meaning, sound(d.reply));
        });
      }
      turn("");
      return page(back(), h("h1", {}, x().scenes[scene]), log, status, input, send);
    }

    function write() {
      const area = h("textarea", { rows: "4", maxlength: "500", "aria-label": x().writeHint });
      const out = h("div", {}), status = h("p", { role: "status" });
      const go = btn(x().check, () => { if (!area.value.trim()) return; out.replaceChildren(); busy(go, status, async () => {
        const d = await LabAI.ask({ mode: "correct", course: course(), level: level(), text: area.value });
        out.replaceChildren(h("div", { class: "card" }, d.ok ? h("strong", {}, "✅ " + x().good) : null, h("div", { class: "th" }, d.corrected), d.rom ? h("div", { class: "rom" }, d.rom) : null, sound(d.corrected), h("p", {}, d.explanation)));
      }); }, "btn main");
      return page(back(), h("h1", {}, x().write), h("p", {}, x().writeHint), area, go, status, out);
    }

    /* The "Why?" button under a marked answer. */
    function why(q, given) {
      if (!LabAI.ready()) return null;
      const box = h("div", {}), status = h("div", { role: "status" }), messages = [];
      const base = { mode: "explain", course: course(), question: [q.ask, q.big, q.show].filter(Boolean).join(" "), given, answer: q.answer, note: q.note || "" };
      let button;
      const go = (follow) => busy(button, status, async () => {
        if (follow) messages.push({ role: "user", content: follow });
        const d = await LabAI.ask({ ...base, messages });
        messages.push({ role: "assistant", content: d.text });
        const more = h("input", { placeholder: x().more, "aria-label": x().more, maxlength: "300", onkeydown: (e) => { if (e.key === "Enter" && more.value.trim()) { const v = more.value.trim(); more.remove(); go(v); } } });
        box.append(follow ? h("p", {}, h("strong", {}, follow)) : "", h("p", {}, d.text), messages.length < 6 ? more : "");
        button.hidden = true;
      });
      button = btn(x().why, () => go(""), "btn");
      return h("div", { class: "why" }, button, box, status);
    }

    return { label: () => x().ai, pitch: () => x().pitch, menu, talk, write, why, mission, scenes: Object.keys(TEXT.th.scenes) };
  };
})(window);
