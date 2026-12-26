/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The guide who goes through the site with the learner. Five to choose from, all drawn here and
 * animated with CSS: Nong Chang the elephant, Nong Maew the Siamese cat, Nong Ling the monkey,
 * Nong Nok the hornbill and Nong Tao the turtle. The choice is kept in this browser. */
(function (g) {
  "use strict";
  const WHO = [
    { id: "chang", name: { en: "Nong Chang", th: "น้องช้าง" }, what: { en: "elephant", th: "ช้าง" } },
    { id: "maew", name: { en: "Nong Maew", th: "น้องแมว" }, what: { en: "Siamese cat", th: "แมวไทย" } },
    { id: "ling", name: { en: "Nong Ling", th: "น้องลิง" }, what: { en: "monkey", th: "ลิง" } },
    { id: "nok", name: { en: "Nong Nok", th: "น้องนก" }, what: { en: "hornbill", th: "นกเงือก" } },
    { id: "tao", name: { en: "Nong Tao", th: "น้องเต่า" }, what: { en: "turtle", th: "เต่า" } },
  ];
  const current = () => { let id = null; try { id = localStorage.getItem("thailab.guide"); } catch (e) { /* private mode */ } return WHO.find((w) => w.id === id) || WHO[0]; };
  const set = (id) => { try { localStorage.setItem("thailab.guide", id); } catch (e) { /* private mode */ } };
  /* Keyed by the language of the interface. */
  const SAY = {
    en: { choose: "Choose your guide", yours: "Your guide", get name() { return current().name.en; }, get welcome() { return `Sawatdee! I'm ${current().name.en}, your guide. Which language would you like to learn?`; }, start: "Ready? Tap Continue, or any circle you have reached.", tap: ["A little every day beats cramming.", "Say it out loud. Ears learn too!", "Stuck? The Practice tab brings old words back.", "Thai people love it when you try. Keep going!", "Every tone you hear is a win."], intro: (l, c) => (c ? `This is ${c.replace(/^(A|The) /, (m) => m.toLowerCase())}. Today: ${l}` : `Let's go! Today: ${l}`), good: ["Yes!", "Nice work!", "You've got it!", "Geng mak! (very good)"], bad: ["Almost! We'll see it again.", "That one is tricky.", "No worries, mai pen rai."], done: "I'm so proud of you!", practice: "Let's polish what you know.", ai: "Chat with me. Mistakes are welcome here.", letters: "Letters live here. One small step at a time!", me: "Sign in and your progress follows you." },
    th: { choose: "เลือกผู้ช่วย", yours: "ผู้ช่วยของคุณ", get name() { return current().name.th; }, get welcome() { return `สวัสดี! ฉันชื่อ${current().name.th} จะพาคุณเรียนเอง`; }, start: "พร้อมไหม? แตะเรียนต่อ หรือวงกลมที่เปิดแล้ว", tap: ["เรียนทีละนิดแต่บ่อย ๆ ได้ผลดีกว่า", "ลองพูดออกเสียงดัง ๆ นะ", "อยากทบทวน ไปที่แท็บฝึกฝน", "ผิดได้ ไม่เป็นไร สู้ ๆ"], intro: (l, c) => (c ? `ที่นี่คือ${c} วันนี้เรียน: ${l}` : `ไปกันเลย! วันนี้เรียน: ${l}`), good: ["ถูกต้อง!", "เก่งมาก!", "ยอดเยี่ยม!"], bad: ["เกือบแล้ว เดี๋ยวเจออีกครั้ง", "ข้อนี้ยากหน่อยนะ", "ไม่เป็นไร ลองใหม่"], done: "ภูมิใจในตัวคุณมาก!", practice: "มาทบทวนกันเถอะ", ai: "คุยกับฉันได้ ผิดได้ไม่ต้องอาย", letters: "มาเรียนตัวอักษรกันทีละขั้น", me: "เข้าสู่ระบบเพื่อเก็บความก้าวหน้า" },
  };
  /* Drawn from the side in natural proportions, like the animals in the scenes, with a touch of Thai
   * gold and silk. The moving parts keep the class names (body, ear, eyes, trunk) that the CSS animates. */
  const p = (d, f, a = "") => `<path d="${d}" fill="${f}" ${a}/>`;
  const l = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const part = (cls, x, y, body) => `<g class="${cls}" style="transform-origin:${x}px ${y}px">${body}</g>`;
  const GOLD = "#dba93f", DARK = "#1c1716";
  /* One eye: open, softly closed when pleased, lowered when an answer was wrong. */
  const eye = (x, y, r, mood, lid, iris) => part("eyes", x, y, mood === "happy" ? l(`M${x - r * 1.2} ${y + 0.6}q${r * 1.2} ${-r * 1.3} ${r * 2.4} 0`, DARK, 1.8)
    : (iris ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${iris}"/>` : "") + `<circle cx="${x}" cy="${y}" r="${iris ? r * 0.55 : r}" fill="${DARK}"/><circle cx="${x + r * 0.32}" cy="${y - r * 0.34}" r="${r * 0.28}" fill="#fff"/>` + l(mood === "sad" ? `M${x - r * 1.5} ${y - r * 0.7}q${r * 1.2} ${-r * 0.5} ${r * 3} ${-r * 1.1}` : `M${x - r * 1.4} ${y - r * 0.7}q${r * 1.4} ${-r} ${r * 2.8} 0`, lid, 1.8));
  const ART = {
    chang: (m) => l("M17 78Q8 90 12 104", "#656a74", 3) + p("M36 96l2 28h13l3-28zM52 96l4 28h12l2-28z", "#5c616b") + p("M15 84Q13 57 40 53L76 52Q90 66 85 96Q60 106 30 104Q16 100 15 84z", "#828791") + p("M16 82L19 124H37L41 94zM62 90L65 124H83L87 80z", "#777c86") + p("M16 84Q30 100 60 100L85 96Q60 107 30 104Q16 100 16 84z", "#6b707a") + l("M22 122.5h12M68 122.5h12", "#d9d5cb", 2.4)
      + p("M32 54L61 52Q66 68 64 84Q48 90 33 83Q30 68 32 54z", "#a3343a") + l("M33 80Q48 87 63 81", GOLD, 3) + l("M34 58L61 56M41 70l6-6l6 6l-6 6z", GOLD, 1.8)
      + p("M66 42Q70 22 88 22Q106 26 106 48Q104 66 86 70Q68 66 66 42z", "#8d929c") + part("trunk", 98, 52, p("M88 48Q92 82 106 86Q120 86 118 66Q118 56 113 50L107 54Q111 62 109 70Q105 76 103 66Q102 54 106 44z", "#868b95") + l("M94 68l9-4M99 77l7-6M110 78l-1-6M112 68l6-1M111 60l5-2", "#6b707a", 1.4)) + p("M88 60Q97 70 107 62Q101 76 86 68z", "#f3ead2")
      + part("ear left", 74, 34, p("M76 30Q50 18 45 46Q46 72 60 78Q74 74 78 54z", "#747983") + p("M70 38Q55 32 52 50Q53 64 60 70Q69 66 72 52z", "#a98f8c", 'opacity=".6"')) + eye(93, 42, 2.9, m, "#5c616b")
      + p("M72 29Q86 12 103 28L100 35Q86 22 74 36z", GOLD) + p("M84 20L88 6L93 20Q88 23 84 20z", GOLD) + `<circle cx="88.5" cy="24" r="2.6" fill="#a3343a"/>`,
    maew: (m) => part("trunk", 30, 120, l("M32 120Q6 126 10 100Q12 90 20 92", "#4a352c", 9)) + p("M26 124Q16 84 42 56L74 56Q90 92 86 124z", "#dccab0") + p("M60 124Q54 88 62 66L78 66Q90 92 86 124z", "#ebdcc6") + l("M58 122h10M76 122h10", "#4a352c", 8) + l("M69 116Q67 100 69 90", "#c4b096", 1.6)
      + part("ear left", 42, 34, p("M34 42L31 6L54 26z", "#4a352c") + p("M37 34L36 16L48 27z", "#8a665a")) + part("ear right", 78, 34, p("M88 42L91 6L68 26z", "#4a352c") + p("M85 34L86 16L74 27z", "#8a665a"))
      + p("M33 41Q36 25 50 21Q61 18 72 21Q86 25 89 41Q88 60 72 66Q61 69 50 66Q34 60 33 41z", "#e2d1b8") + p("M50 44Q61 30 72 44L70 60Q61 66 52 60z", "#5e4538")
      + (m === "happy" ? l("M40 44q6-5 12 1M82 44q-6-5-12 1", DARK, 2) : part("eyes", 61, 43, [[46.5, 14], [75.5, -14]].map(([x, t]) => `<g transform="rotate(${t} ${x} 43)"><ellipse cx="${x}" cy="43" rx="6.4" ry="4.6" fill="#5fb4d6"/><ellipse cx="${x}" cy="43" rx="1.8" ry="3.9" fill="${DARK}"/><circle cx="${x + 1.4}" cy="41.4" r="1.1" fill="#fff"/></g>`).join("")) + l(m === "sad" ? "M39 41q6-5 14-5M83 41q-6-5-14-5" : "M39 40q7-5 14 2M83 40q-7-5-14 2", "#5e4538", 2))
      + p("M57 53h8l-4 4z", "#2a1f1c") + l(m === "sad" ? "M56 62q5-3 10 0" : "M55 60q6 4 6-2q0 6 6 2", "#2a1f1c", 1.6) + l("M46 56L28 53M46 59L30 62M76 56L94 53M76 59L92 62", "#f3ead9", 1) + p("M38 65Q61 80 84 65L83 72Q61 86 39 72z", "#a3343a") + l("M39 72Q61 86 83 72", GOLD, 2) + `<circle cx="61" cy="82" r="4.6" fill="${GOLD}"/>`,
    ling: (m) => part("trunk", 28, 116, l("M30 116Q2 114 8 78Q10 70 16 74", "#7d5f42", 7)) + p("M22 122Q12 76 42 52L70 54Q88 84 78 124z", "#8f6f4d") + p("M52 124Q40 88 64 86Q88 88 88 124z", "#a07f58") + p("M36 124Q34 98 54 90L84 94Q92 106 88 124Q60 130 36 124z", "#a3343a") + l("M38 114Q62 120 89 113", GOLD, 3) + l("M46 102l6 5l6-5l6 5l6-5l6 5", GOLD, 1.6) + l("M70 62Q92 78 90 100", "#83643f", 11) + l("M86 88l10-3", GOLD, 3.6) + l("M90 103l4 4", "#5e4433", 7)
      + p("M34 58Q58 74 78 58L74 70Q56 80 38 70z", GOLD) + `<circle cx="60" cy="72" r="3.4" fill="#a3343a"/>` + p("M30 38Q30 10 58 9Q84 10 84 34Q82 60 58 62Q32 60 30 38z", "#8f6f4d") + part("ear left", 40, 40, `<ellipse cx="39" cy="40" rx="7" ry="9" fill="#c09078"/><ellipse cx="39" cy="40" rx="3.6" ry="5.4" fill="#9a6b58"/>`)
      + p("M56 24Q78 16 86 30Q94 42 90 52Q82 62 66 58Q52 46 56 24z", "#d0a488") + p("M46 18Q58 2 80 18Q66 16 56 26z", "#6b4f35") + eye(72, 33, 2.8, m, "#7d5744") + eye(85, 34, 2.2, m, "#7d5744") + l("M81 42l3 1", "#7d5040", 1.8) + l(m === "sad" ? "M75 52q6-3 11-1" : "M74 49q7 5 13 1", "#6b3f34", 1.9),
    nok: (m) => p("M8 116Q60 108 112 114V121Q60 118 8 124z", "#6b4f38") + l("M58 108v9M68 108v9M54 118h8M64 118h8", "#4a4038", 4) + part("trunk", 52, 92, p("M44 88L30 130H46L62 98z", "#ece5d6") + p("M36 112h16l-3 9H33z", "#26262b")) + p("M40 58Q58 42 76 62Q88 90 72 110Q50 114 40 92Q34 74 40 58z", "#2c2c33") + p("M74 72Q84 92 72 110Q62 112 56 108Q72 96 74 72z", "#ece5d6")
      + part("ear left", 46, 62, p("M40 60Q28 84 38 106Q56 100 58 76Q54 60 40 60z", "#1f1f25") + l("M37 98Q48 94 55 84", "#ece5d6", 3.4) + l("M40 74Q48 74 54 70M38 84Q48 82 56 77", "#3d3d47", 1.6)) + p("M42 62Q36 34 54 26Q76 24 76 44Q76 62 62 70Q48 72 42 62z", "#e6d3a0") + p("M40 46Q36 22 58 21Q72 22 75 34Q64 30 56 36Q46 44 46 60Q41 56 40 46z", "#26262b")
      + /* one long bill, with the hornbill's low crest lying flat along the top of it */ p("M70 35Q102 30 116 64Q117 73 111 71Q99 57 74 58z", "#dba436") + p("M73 47Q99 49 113 70L111 71Q98 60 74 58z", m === "sad" ? "#b9782f" : "#c98a35") + p("M60 27Q74 19 90 27Q99 32 102 42Q88 33 69 37z", "#c4762c") + eye(64, 43, 3.2, m, "#8a6a3c", "#a3343a") + p("M44 64Q56 74 70 66L69 73Q56 81 45 72z", "#a3343a") + l("M45 72Q56 81 69 73", GOLD, 2),
    tao: (m) => p("M10 104Q2 110 4 116L22 110z", "#6a7a4c") + p("M22 100L16 124H34L42 106zM74 104L78 124H96L92 100z", "#738354") + p("M42 106l-2 18h12l4-18z", "#5e6d43") + part("trunk", 92, 98, p("M80 100Q92 84 90 62Q90 40 106 40Q119 43 118 55Q114 63 106 64Q108 88 96 106z", "#82925f") + l("M94 74l11 1M94 83l10 2M91 92l9 3", "#66754a", 1.6) + eye(107, 49, 2.8, m, "#5e6d43") + l(m === "sad" ? "M108 59q4-3 9-2" : "M107 57q5 3 10-1", "#4d5a36", 1.8) + p("M89 66Q98 72 107 66L107 72Q98 79 89 72z", "#a3343a") + l("M89 72Q98 79 107 72", GOLD, 1.8))
      + p("M10 104Q12 54 52 50Q92 54 96 104Q52 118 10 104z", "#5d5636") + p("M38 60L52 54L66 60L70 78L52 88L34 78zM16 92L22 72L34 66L31 81L46 92L40 104zM88 92L82 72L70 66L73 81L58 92L64 104z", "#8a7a48") + l("M44 66l8-5l8 5l2 9l-10 6l-10-6zM52 66v9M24 90l4-8M80 90l-4-8", GOLD, 1.8) + p("M8 102Q52 120 98 102L97 109Q52 125 9 109z", "#a59a68") + l("M14 108Q52 119 92 108", "#7d7348", 1.4),
  };
  function draw(mood, who) {
    const id = who || current().id;
    const box = document.createElement("div");
    box.className = "chang " + id + " " + (mood || "idle");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<svg viewBox="0 0 120 132"><ellipse class="shadow" cx="58" cy="126" rx="44" ry="4"/><g class="body">${ART[id](mood)}</g></svg>`;
    return box;
  }
  /* The guide with a speech bubble. */
  function says(text, mood, cls) {
    const el = document.createElement("div");
    el.className = "guide " + (cls || "");
    const b = document.createElement("div");
    b.className = "speech"; b.setAttribute("role", "status"); b.textContent = text;
    el.append(draw(mood), b);
    return el;
  }
  /* Leap from one spot to another in a smooth arc (offsets are relative to where it now sits). */
  function hop(el, dx, dy) {
    if (!el.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate([
      { transform: `translate(${dx}px, ${dy}px)`, easing: "cubic-bezier(.4,0,.7,1)" },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 46}px) rotate(${dx > 0 ? -5 : 5}deg)`, offset: 0.5, easing: "cubic-bezier(.3,0,.3,1)" },
      { transform: "translate(0, 0)" },
    ], { duration: 1000 });
  }
  const one = (list) => list[Math.floor(Math.random() * list.length)];
  g.Guide = { draw, says, hop, one, SAY, WHO, current, set };
})(window);
