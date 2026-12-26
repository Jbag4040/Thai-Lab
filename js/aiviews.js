/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The AI screens. app.js passes in the few helpers they need. */
(function (g) {
  "use strict";
  const TEXT = {
    th: { ai: "AI", pitch: "Chat, get your writing corrected, ask why", title: "AI tutor", warn: "AI answers can be wrong, especially tones and romanization.", signin: "Chat with your guide, get your mistakes explained and make fresh drills. You need a free account first.", signinBtn: "Sign in to use the AI tutor", talk: "Conversation practice", write: "Writing check", drill: "Fresh drills", drillHint: "New questions built from words you have met and missed.", make: "Make my drill", type: "Type in Thai or English…", send: "Send", writeHint: "Write a sentence in Thai and get it corrected.", check: "Check my writing", good: "Looks good!", meaning: "Meaning", why: "✨ Why?", more: "Ask a follow-up…", wait: "Thinking…", level: "Level", levels: ["beginner", "intermediate", "advanced"],
      scenes: { meet: "👋 Meet someone", food: "🍜 Order food", market: "🥭 At the market", directions: "🗺️ Ask for directions", doctor: "🩺 See a doctor", hotel: "🏨 Check in", friend: "💬 Free chat" },
      errors: { session: "Please sign in again (Me tab).", limit: "You have reached today's AI limit. It resets at midnight UTC.", offline: "Cannot reach the AI helper. Check your connection, or it may not be set up yet.", ai: "The AI gave an unusable answer. Try again.", other: "Something went wrong. Try again." } },
    en: { ai: "AI", pitch: "คุย ตรวจการเขียน และถามว่าทำไม", title: "ครู AI", warn: "คำตอบของ AI อาจผิดได้", signin: "คุยกับครู AI ให้ช่วยอธิบายข้อผิด และสร้างแบบฝึกหัดใหม่ ต้องมีบัญชีฟรีก่อน", signinBtn: "เข้าสู่ระบบเพื่อใช้ครู AI", talk: "ฝึกสนทนา", write: "ตรวจการเขียน", drill: "แบบฝึกหัดใหม่", drillHint: "สร้างข้อใหม่จากคำที่คุณเรียนและเคยตอบผิด", make: "สร้างแบบฝึกหัด", type: "พิมพ์ภาษาอังกฤษหรือไทย…", send: "ส่ง", writeHint: "เขียนประโยคภาษาอังกฤษแล้วให้ช่วยแก้", check: "ตรวจ", good: "ถูกต้องแล้ว!", meaning: "คำแปล", why: "✨ ทำไม", more: "ถามต่อ…", wait: "กำลังคิด…", level: "ระดับ", levels: ["เริ่มต้น", "กลาง", "สูง"],
      scenes: { meet: "👋 ทำความรู้จัก", food: "🍜 สั่งอาหาร", market: "🥭 ที่ตลาด", directions: "🗺️ ถามทาง", doctor: "🩺 หาหมอ", hotel: "🏨 เช็กอิน", friend: "💬 คุยทั่วไป" },
      errors: { session: "กรุณาเข้าสู่ระบบอีกครั้ง", limit: "วันนี้ใช้ AI ครบโควตาแล้ว", offline: "ติดต่อ AI ไม่ได้", ai: "AI ตอบผิดรูปแบบ ลองอีกครั้ง", other: "เกิดข้อผิดพลาด ลองอีกครั้ง" } },
  };
  const LEVELS = ["beginner", "intermediate", "advanced"];

  g.aiViews = function ({ h, btn, course, plain, sound, drillItems, runDrill, LabAI }) {
    const x = () => TEXT[course()];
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

    function menu() {
      if (!LabAI.ready()) return page(h("h1", {}, "✨ " + x().title), h("p", {}, x().signin), h("p", {}, h("a", { class: "btn main", href: "#/me" }, x().signinBtn)));
      const status = h("p", { role: "status" });
      const make = btn(x().make, () => busy(make, status, async () => {
        const { questions } = await LabAI.ask({ mode: "drill", course: course(), level: level(), items: drillItems() });
        if (location.hash === "#/ai") runDrill(questions);
      }), "btn main");
      return page(h("h1", {}, "✨ " + x().title),
        h("p", {}, x().level + ": ", LEVELS.map((l, i) => btn(x().levels[i], (e) => { try { localStorage.setItem("thailab.ailevel", l); } catch (err) { /* ignore */ } for (const b of e.currentTarget.parentNode.querySelectorAll("button")) b.classList.remove("sel"); e.currentTarget.classList.add("sel"); }, "btn" + (level() === l ? " sel" : "")))),
        h("h2", {}, x().talk), h("div", { class: "options" }, Object.entries(x().scenes).map(([id, label]) => h("a", { class: "opt link", href: "#/ai/talk-" + id }, label))),
        h("h2", {}, x().write), h("a", { class: "opt link", href: "#/ai/write" }, "✍️ " + x().write),
        h("h2", {}, x().drill), h("p", { class: "muted" }, x().drillHint), make, status);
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

    return { label: () => x().ai, pitch: () => x().pitch, menu, talk, write, why, scenes: Object.keys(TEXT.th.scenes) };
  };
})(window);
