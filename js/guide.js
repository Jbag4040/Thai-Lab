/* The guide who goes through the site with the learner. Five to choose from, all drawn here and
 * animated with CSS: Nong Chang the elephant, Nong Maew the Siamese cat, Nong Ling the monkey,
 * Nong Nok the hornbill and Nong Tao the turtle. The choice is kept in this browser. */
(function (g) {
  "use strict";
  const WHO = [
    { id: "chang", th: "Nong Chang", en: "น้องช้าง", what: { th: "elephant", en: "ช้าง" } },
    { id: "maew", th: "Nong Maew", en: "น้องแมว", what: { th: "Siamese cat", en: "แมวไทย" } },
    { id: "ling", th: "Nong Ling", en: "น้องลิง", what: { th: "monkey", en: "ลิง" } },
    { id: "nok", th: "Nong Nok", en: "น้องนก", what: { th: "hornbill", en: "นกเงือก" } },
    { id: "tao", th: "Nong Tao", en: "น้องเต่า", what: { th: "turtle", en: "เต่า" } },
  ];
  const current = () => { let id = null; try { id = localStorage.getItem("thailab.guide"); } catch (e) { /* private mode */ } return WHO.find((w) => w.id === id) || WHO[0]; };
  const set = (id) => { try { localStorage.setItem("thailab.guide", id); } catch (e) { /* private mode */ } };
  const SAY = {
    th: { get name() { return current().th; }, get welcome() { return `Sawatdee! I'm ${current().th}, your guide. Which language shall we learn?`; }, start: "Ready? Tap Continue, or any circle you have reached.", tap: ["Little and often beats cramming.", "Say it out loud. Ears learn too!", "Stuck? The Practise tab brings old words back.", "Thai people love it when you try. Keep going!", "Every tone you hear is a win."], intro: (l, c) => (c ? `This is ${c.replace(/^(A|The) /, (m) => m.toLowerCase())}. Today: ${l}` : `Let's go! Today: ${l}`), good: ["Yes!", "Lovely!", "You've got it!", "Geng mak! (very good)"], bad: ["Nearly! We'll see it again.", "That one is tricky.", "No worries, mai pen rai."], done: "I'm so proud of you!", practise: "Let's polish what you know.", ai: "Chat with me. Mistakes are welcome here.", letters: "Letters live here. One small step at a time!", me: "Sign in and your progress follows you." },
    en: { get name() { return current().en; }, get welcome() { return `สวัสดี! ฉันชื่อ${current().en} จะพาคุณเรียนเอง`; }, start: "พร้อมไหม? แตะเรียนต่อ หรือวงกลมที่เปิดแล้ว", tap: ["เรียนทีละนิดแต่บ่อย ๆ ได้ผลดีกว่า", "ลองพูดออกเสียงดัง ๆ นะ", "อยากทบทวน ไปที่แท็บฝึกฝน", "ผิดได้ ไม่เป็นไร สู้ ๆ"], intro: (l, c) => (c ? `ที่นี่คือ${c} วันนี้เรียน: ${l}` : `ไปกันเลย! วันนี้เรียน: ${l}`), good: ["ถูกต้อง!", "เก่งมาก!", "ยอดเยี่ยม!"], bad: ["เกือบแล้ว เดี๋ยวเจออีกครั้ง", "ข้อนี้ยากหน่อยนะ", "ไม่เป็นไร ลองใหม่"], done: "ภูมิใจในตัวคุณมาก!", practise: "มาทบทวนกันเถอะ", ai: "คุยกับฉันได้ ผิดได้ไม่ต้องอาย", letters: "มาเรียนตัวอักษรกันทีละขั้น", me: "เข้าสู่ระบบเพื่อเก็บความก้าวหน้า" },
  };
  /* Each drawing uses the same parts (body, ears, eyes, trunk or tail) so the same CSS moves them all. */
  const smile = (sad) => `<path d="${sad ? "M52 80 q8 -6 16 0" : "M52 75 q8 8 16 0"}" stroke="#25304d" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const eyes = (y, c) => `<g class="eyes" style="transform-origin:60px ${y}px"><circle cx="47" cy="${y}" r="6" fill="${c || "#25304d"}"/><circle cx="73" cy="${y}" r="6" fill="${c || "#25304d"}"/>${c ? `<circle cx="47" cy="${y}" r="3" fill="#25304d"/><circle cx="73" cy="${y}" r="3" fill="#25304d"/>` : ""}<circle cx="49" cy="${y - 2}" r="2" fill="#fff"/><circle cx="75" cy="${y - 2}" r="2" fill="#fff"/></g>`;
  const blush = (y) => `<circle cx="38" cy="${y}" r="5" fill="#f3a0b8" opacity=".7"/><circle cx="82" cy="${y}" r="5" fill="#f3a0b8" opacity=".7"/>`;
  const shirt = (c) => `<path d="M38 88 q22 -12 44 0 l-4 26 q-18 8 -36 0z" fill="${c}"/><path d="M41 96 q19 8 38 0" stroke="#f5b700" stroke-width="3" fill="none"/>`;
  const OTHERS = {
    maew: (sad) => `<path class="trunk" style="transform-origin:80px 108px" d="M80 108 q32 -2 26 -34" stroke="#5b4033" stroke-width="9" fill="none" stroke-linecap="round"/>
        <ellipse cx="46" cy="116" rx="12" ry="9" fill="#5b4033"/><ellipse cx="76" cy="116" rx="12" ry="9" fill="#5b4033"/>${shirt("#2f80ed")}
        <g class="ear left" style="transform-origin:40px 36px"><path d="M27 46 L30 8 L54 30z" fill="#5b4033"/><path d="M32 38 L33 18 L46 30z" fill="#f3b6c8"/></g>
        <g class="ear right" style="transform-origin:80px 36px"><path d="M93 46 L90 8 L66 30z" fill="#5b4033"/><path d="M88 38 L87 18 L74 30z" fill="#f3b6c8"/></g>
        <circle cx="60" cy="56" r="34" fill="#f6ead8"/><ellipse cx="60" cy="66" rx="17" ry="14" fill="#8a6a55" opacity=".5"/>
        ${eyes(50, "#4cc9f0")}${blush(64)}<path d="M56 62 h8 l-4 5z" fill="#f08aa6"/>${smile(sad)}
        <path d="M30 64 h-14 M30 70 l-13 4 M90 64 h14 M90 70 l13 4" stroke="#8a6a55" stroke-width="2" stroke-linecap="round"/>`,
    ling: (sad) => `<path class="trunk" style="transform-origin:80px 110px" d="M80 110 q34 0 28 -28 q-4 -12 -12 -4" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="46" cy="116" rx="12" ry="9" fill="#8a5a2b"/><ellipse cx="76" cy="116" rx="12" ry="9" fill="#8a5a2b"/>${shirt("#46a758")}
        <g class="ear left" style="transform-origin:34px 56px"><circle cx="24" cy="56" r="14" fill="#8a5a2b"/><circle cx="24" cy="56" r="8" fill="#f0c9a0"/></g>
        <g class="ear right" style="transform-origin:86px 56px"><circle cx="96" cy="56" r="14" fill="#8a5a2b"/><circle cx="96" cy="56" r="8" fill="#f0c9a0"/></g>
        <circle cx="60" cy="56" r="34" fill="#9a6a3f"/><path d="M52 23 q8 -12 10 0 q6 -10 8 2" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="48" cy="52" r="13" fill="#f0c9a0"/><circle cx="72" cy="52" r="13" fill="#f0c9a0"/><ellipse cx="60" cy="70" rx="20" ry="15" fill="#f0c9a0"/>
        ${eyes(51)}${blush(68)}<circle cx="57" cy="64" r="1.8" fill="#7a4a22"/><circle cx="63" cy="64" r="1.8" fill="#7a4a22"/>${smile(sad)}`,
    nok: (sad) => `<path d="M52 116 l-6 8 M52 116 l0 9 M52 116 l6 8 M68 116 l-6 8 M68 116 l0 9 M68 116 l6 8" stroke="#ff9f1c" stroke-width="4" stroke-linecap="round"/>
        <g class="ear left" style="transform-origin:36px 74px"><ellipse cx="28" cy="88" rx="12" ry="24" fill="#262a4a" transform="rotate(18 28 88)"/></g>
        <g class="ear right" style="transform-origin:84px 74px"><ellipse cx="92" cy="88" rx="12" ry="24" fill="#262a4a" transform="rotate(-18 92 88)"/></g>
        <ellipse cx="60" cy="88" rx="30" ry="30" fill="#3b4270"/><ellipse cx="60" cy="96" rx="18" ry="20" fill="#fff"/>
        <path class="trunk" style="transform-origin:60px 112px" d="M50 116 l10 10 l10 -10z" fill="#262a4a"/>
        <circle cx="60" cy="50" r="30" fill="#3b4270"/><circle cx="47" cy="48" r="10" fill="#fff"/><circle cx="73" cy="48" r="10" fill="#fff"/>
        ${eyes(48)}${blush(62)}
        <path d="M50 30 q20 -24 52 -8 q-4 10 -18 10 q-18 -2 -34 -2z" fill="#ff9f1c"/><path d="M54 32 q22 -12 44 -6" stroke="#e8590c" stroke-width="2" fill="none"/>
        <path d="M54 58 q30 -12 52 ${sad ? 14 : 4} q-14 ${sad ? 14 : 10} -30 ${sad ? 12 : 8} q-16 -2 -22 -12z" fill="#ffc531"/><path d="M56 62 q24 0 46 ${sad ? 10 : 2}" stroke="#e89b12" stroke-width="2" fill="none"/>
        ${sad ? `<path d="M40 36 l12 4 M80 36 l-12 4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : ""}`,
    tao: (sad) => `<path class="trunk" style="transform-origin:96px 104px" d="M96 104 q12 2 12 -8" stroke="#7cc243" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="34" cy="116" rx="12" ry="8" fill="#7cc243"/><ellipse cx="86" cy="116" rx="12" ry="8" fill="#7cc243"/>
        <ellipse cx="60" cy="100" rx="42" ry="24" fill="#2f9e5b"/><ellipse cx="60" cy="98" rx="34" ry="18" fill="#46b56b"/>
        <path d="M60 82 v32 M36 92 l14 6 M84 92 l-14 6 M40 108 l14 -6 M80 108 l-14 -6" stroke="#2f8a4a" stroke-width="3" stroke-linecap="round"/>
        <g class="ear left" style="transform-origin:30px 40px"><circle cx="34" cy="36" r="7" fill="#ff8fb8"/></g>
        <circle cx="60" cy="54" r="30" fill="#8fd16a"/><g class="ear right" style="transform-origin:86px 30px"><path d="M78 30 q8 -12 16 -4 q-8 2 -16 4z" fill="#46a758"/></g>
        ${eyes(50)}${blush(62)}${smile(sad)}`,
  };
  function draw(mood, who) {
    const id = who || current().id;
    const box = document.createElement("div");
    box.className = "chang " + id + " " + (mood || "idle");
    box.setAttribute("aria-hidden", "true");
    if (OTHERS[id]) { box.innerHTML = `<svg viewBox="0 0 120 132"><ellipse class="shadow" cx="60" cy="127" rx="30" ry="4"/><g class="body">${OTHERS[id](mood === "sad")}</g></svg>`; return box; }
    const mouth = mood === "sad" ? "M52 82 q8 -6 16 0" : "M52 78 q8 8 16 0";
    box.innerHTML = `<svg viewBox="0 0 120 132">
      <ellipse class="shadow" cx="60" cy="127" rx="30" ry="4"/>
      <g class="body">
        <ellipse cx="46" cy="116" rx="12" ry="9" fill="#8fa8d8"/><ellipse cx="76" cy="116" rx="12" ry="9" fill="#8fa8d8"/>
        <path d="M38 88 q22 -12 44 0 l-4 26 q-18 8 -36 0z" fill="#e5484d"/><path d="M41 96 q19 8 38 0" stroke="#f5b700" stroke-width="3" fill="none"/>
        <g class="ear left"><ellipse cx="24" cy="54" rx="22" ry="27" fill="#8fa8d8"/><ellipse cx="24" cy="54" rx="12" ry="16" fill="#f3b6c8"/></g>
        <g class="ear right"><ellipse cx="96" cy="54" rx="22" ry="27" fill="#8fa8d8"/><ellipse cx="96" cy="54" rx="12" ry="16" fill="#f3b6c8"/></g>
        <circle cx="60" cy="56" r="35" fill="#a9c0ea"/>
        <path class="trunk" d="M60 62 q2 26 -8 36 q-6 8 4 10" stroke="#a9c0ea" stroke-width="15" fill="none" stroke-linecap="round"/>
        <g class="eyes"><circle cx="46" cy="50" r="6" fill="#25304d"/><circle cx="74" cy="50" r="6" fill="#25304d"/><circle cx="48" cy="48" r="2.2" fill="#fff"/><circle cx="76" cy="48" r="2.2" fill="#fff"/></g>
        <circle cx="37" cy="63" r="5" fill="#f3a0b8" opacity=".7"/><circle cx="83" cy="63" r="5" fill="#f3a0b8" opacity=".7"/>
        <path d="${mouth}" stroke="#25304d" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(13 -6)"/>
        <path d="M44 24 q4 -6 10 -8 l6 -14 l6 14 q6 2 10 8 q-16 -6 -32 0z" fill="#f5b700"/>
      </g></svg>`;
    return box;
  }
  /* The elephant with a speech bubble. */
  function says(text, mood, cls) {
    const el = document.createElement("div");
    el.className = "guide " + (cls || "");
    const b = document.createElement("div");
    b.className = "speech"; b.setAttribute("role", "status"); b.textContent = text;
    el.append(draw(mood), b);
    return el;
  }
  /* Jump from one spot to another in an arc (offsets are relative to where it now sits). */
  function hop(el, dx, dy) {
    if (!el.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(1, 1)` },
      { transform: `translate(${dx}px, ${dy}px) scale(1.15, .8)`, offset: 0.12 },
      { transform: `translate(${dx / 2}px, ${dy / 2 - 90}px) scale(.92, 1.12)`, offset: 0.55 },
      { transform: "translate(0, 0) scale(1.18, .8)", offset: 0.88 },
      { transform: "translate(0, 0) scale(1, 1)" },
    ], { duration: 1100, easing: "ease-in-out" });
  }
  const one = (list) => list[Math.floor(Math.random() * list.length)];
  g.Guide = { draw, says, hop, one, SAY, WHO, current, set };
})(window);
