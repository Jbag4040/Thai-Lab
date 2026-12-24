/* Nong Chang, the little elephant who guides the learner. Drawn here, animated with CSS. */
(function (g) {
  "use strict";
  const SAY = {
    th: { name: "Nong Chang", welcome: "Sawatdee! I'm Nong Chang, your guide. Which language shall we learn?", start: "Ready? Tap Continue, or any circle you have reached.", tap: ["Little and often beats cramming.", "Say it out loud. Ears learn too!", "Stuck? The Practise tab brings old words back.", "Thai people love it when you try. Keep going!", "Every tone you hear is a win."], intro: (l, c) => (c ? `This is ${c.replace(/^(A|The) /, (m) => m.toLowerCase())}. Today: ${l}` : `Let's go! Today: ${l}`), good: ["Yes!", "Lovely!", "You've got it!", "Geng mak! (very good)"], bad: ["Nearly! We'll see it again.", "That one is tricky.", "No worries, mai pen rai."], done: "I'm so proud of you!", practise: "Let's polish what you know.", ai: "Chat with me. Mistakes are welcome here.", letters: "Letters live here. One small step at a time!", me: "Sign in and your progress follows you." },
    en: { name: "น้องช้าง", welcome: "สวัสดี! ฉันชื่อน้องช้าง จะพาคุณเรียนเอง", start: "พร้อมไหม? แตะเรียนต่อ หรือวงกลมที่เปิดแล้ว", tap: ["เรียนทีละนิดแต่บ่อย ๆ ได้ผลดีกว่า", "ลองพูดออกเสียงดัง ๆ นะ", "อยากทบทวน ไปที่แท็บฝึกฝน", "ผิดได้ ไม่เป็นไร สู้ ๆ"], intro: (l, c) => (c ? `ที่นี่คือ${c} วันนี้เรียน: ${l}` : `ไปกันเลย! วันนี้เรียน: ${l}`), good: ["ถูกต้อง!", "เก่งมาก!", "ยอดเยี่ยม!"], bad: ["เกือบแล้ว เดี๋ยวเจออีกครั้ง", "ข้อนี้ยากหน่อยนะ", "ไม่เป็นไร ลองใหม่"], done: "ภูมิใจในตัวคุณมาก!", practise: "มาทบทวนกันเถอะ", ai: "คุยกับฉันได้ ผิดได้ไม่ต้องอาย", letters: "มาเรียนตัวอักษรกันทีละขั้น", me: "เข้าสู่ระบบเพื่อเก็บความก้าวหน้า" },
  };
  function draw(mood) {
    const box = document.createElement("div");
    box.className = "chang " + (mood || "idle");
    box.setAttribute("aria-hidden", "true");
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
  g.Guide = { draw, says, hop, one, SAY };
})(window);
