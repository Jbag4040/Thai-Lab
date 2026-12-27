/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the printed practice sheets hold (js/sheets.js), for each language.
 * sets: id | title | what to write, separated by spaces | kind ("letter", "vowel", "mark", "number")
 * alike: letters that are easily confused | what tells them apart. words, lines: text | meaning | picture */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
  const sets = (t) => rows(t).map(([id, title, items, kind]) => ({ id, title, items: items.split(" "), kind: kind || "letter" }));
  const alike = (t) => rows(t).map(([l, tip]) => ({ items: l.split(" "), tip }));
  const lines = (t) => rows(t).map(([text, mean, pic]) => ({ text, mean, pic: pic || "" }));
  const PIC = {
    th: "ก🐔 ข🥚 ฃ🍾 ค🐃 ฅ🧑 ฆ🔔 ง🐍 จ🍽️ ช🐘 ซ⛓️ ฌ🌳 ญ👩 ฎ👑 ฑ👸 ฒ👴 ด👦 ต🐢 ถ🛍️ ท💂 ธ🚩 น🐁 บ🍃 ป🐟 ผ🐝 ฟ🦷 ภ⛵ ม🐴 ย👹 ร🚣 ล🐒 ว💍 ศ🛖 ษ🧙 ส🐯 ห🧰 ฬ🪁 อ🛁 ฮ🦉",
    en: "A🐜 B🐦 C🐱 D🐶 E🥚 F🐟 G🐐 H👒 I🐛 J🫙 K🪁 L🦁 M🐒 N👃 O🍊 P🐷 Q👸 R🐰 S☀️ T🐯 U☂️ V🚐 W💧 X📦 Y🟡 Z🦓",
  };
  const pics = Object.fromEntries(Object.entries(PIC).map(([k, t]) => [k, Object.fromEntries(t.split(" ").map((x) => [x[0], x.slice(1)]))]));

  /* ── Thai, for people who read English ── */
  const C = new Map(g.Thai.CONSONANTS.map((c) => [c.ch, c])), V = new Map(g.Thai.VOWELS.map((v) => [v.form, v]));
  const CLASS = { mid: "middle class", high: "high class", low: "low class" };
  const MARKS = { "ก่": ["mai ek", "gàa"], "ก้": ["mai tho", "gâa"], "ก๊": ["mai tri", "gáa"], "ก๋": ["mai chattawa", "gǎa"] };
  const NUM = "๐ ๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙".split(" "), NUMW = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
  const thInfo = (ch) => {
    const c = C.get(ch);
    if (c) return { ch, forms: [ch], name: c.rom, sound: c.init, word: c.word, mean: c.meaning.replace(/ \(obsolete letter\)/, ""), pic: pics.th[ch] || "", say: c.say, cls: c.cls, fact: `${CLASS[c.cls]}, ${c.init === "(silent)" ? "a silent holder for vowels" : `sounds like ${c.init}`}`, old: /obsolete/.test(c.meaning) };
    const v = V.get(ch);
    if (v) return { ch, forms: [ch], name: v.rom, sound: v.rom, word: "", mean: v.hint, pic: "", say: ch, cls: "", fact: `${v.length === "special" ? "special vowel" : v.length + " vowel"}, ${v.hint}` };
    if (MARKS[ch]) return { ch, forms: [ch], name: MARKS[ch][0], sound: MARKS[ch][1], word: "", mean: "", pic: "", say: ch.replace(/^ก/, "ก") + "า", cls: "", fact: `tone mark ${MARKS[ch][0]}, as in ${MARKS[ch][1]}` };
    const n = NUM.indexOf(ch), w = g.DICT.WORDS.get(NUMW[n]);
    return { ch, forms: [ch], name: String(n), sound: String(n), word: NUMW[n], mean: String(n), pic: "", say: NUMW[n], cls: "", fact: `${n}, ${w ? w.rom : "sǔun"}` };
  };
  const TH = {
    info: thInfo, all: g.Thai.CONSONANTS.map((c) => c.ch), chartGroups: ["mid", "high", "low"].map((k) => ({ title: CLASS[k][0].toUpperCase() + CLASS[k].slice(1), cls: k, items: g.Thai.CONSONANTS.filter((c) => c.cls === k).map((c) => c.ch) })),
    vowels: g.Thai.VOWELS.map((v) => v.form), holder: "อ", open: "า", common: "ก ข ค ง จ ช ด ต ท น บ ป พ ม ย ร ล ว ส ห".split(" "), digits: NUM, digitWords: NUMW,
    sets: sets(`
s1|1. Your first letters|ก ต ป บ ด จ อ
s2|2. Humming letters|ม น ง ย ว ร ล
s3|3. High-class letters|ข ส ห ผ ฝ ถ ฉ
s4|4. Their low-class partners|ค ช ท พ ซ ฟ ฮ
s5|5. Letters in longer words|ธ ภ ณ ญ ศ ษ ฐ ฆ
s6|6. Rare letters|ฎ ฏ ฑ ฒ ฌ ฬ ฃ ฅ
v1|Long vowels|อา อี อือ อู เอ แอ โอ ออ เออ|vowel
v2|Short vowels|อะ อิ อึ อุ เอะ แอะ โอะ เอาะ เออะ|vowel
v3|Gliding and special vowels|เอีย เอือ อัว อำ ไอ ใอ เอา|vowel
m1|Tone marks|ก่ ก้ ก๊ ก๋|mark
n1|Thai numerals|๐ ๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙|number`),
    alike: alike(`
ก ถ ภ|ก has no loop. ถ has a loop inside its foot, ภ has one outside.
ด ต ค|ด goes from its loop down to the line, then up. ต does the same but has a notch on top. The loop of ค hangs on its left side.
บ ป|The same letter, but the right side of ป goes up above the line.
ผ ฝ|ฝ has a tall right side. The loop of both points into the letter.
พ ฟ|ฟ has a tall right side. The loop of both points out of the letter.
ผ พ|Look at the first loop: into the letter is ผ, out of the letter is พ.
ข ช|ช is ข with a little tail on the right.
ช ซ|The head of ซ has a notch in it.
ม น|The loop at the bottom: on the left is ม, on the right is น.
ท ห|ท ends in a plain curve. ห has a second loop at the top right.
ล ส|ส is ล with a tail on the top right.
อ ฮ|ฮ is อ with a tail on the top right.
ค ศ|ศ is ค with a tail on the top right.
ฎ ฏ|The foot of ฏ has one more bump than the foot of ฎ.
ร ธ|ร starts with a loop. ธ has no loop and closes at the bottom.
ณ ญ|The last part of ณ has a loop on the line. ญ has a separate piece under the line.
ฆ ม|ฆ has a notch in its head.
ใ ไ|ใ curls forward at the top. ไ bends back on itself.`),
    tricks: [["mid", "ก"], ["high", "ข"], ["low", "ค"]],
    get words() { return g.READ_TH.map((u, i) => ({ title: `${i + 1}. ${u.title}`, words: u.words.map((w) => ({ text: w.th, mean: w.en, reading: w.rom, pic: (g.PICS || {})[w.en] || "" })) })).filter((u) => u.words.length); },
    lines: lines(`
ผมชอบแมว|I like cats (a man speaking)|🐈
แม่ดื่มกาแฟ|My mom is drinking coffee|☕
วันนี้ร้อนมาก|It's really hot today|☀️
บ้านใหญ่มาก|The house is really big|🏠
เรากำลังกินข้าว|We're eating|🍚
ปลาอยู่ในน้ำ|The fish is in the water|🐟
ขอบคุณมากครับ|Thank you very much (a man speaking)|🙏
พรุ่งนี้ฝนจะตก|It's going to rain tomorrow|🌧️
เขามีลูกสามคน|He has three children|👨‍👧‍👦
ภาษาไทยสนุก|Thai is fun|😊
น้องชอบดูนก|My little sister likes watching birds|🐦
ครูใจดีมาก|The teacher is very kind|🍎`),
    sample: "ชื่อของฉัน",
  };

  /* ── English, for people who read Thai ── */
  const E = new Map(g.ALPHABET_EN.map((a) => [a.ch, a])), DIGIT = "zero one two three four five six seven eight nine".split(" "), DIGITTH = ["ศูนย์", ...NUMW.slice(1)];
  const enInfo = (ch) => {
    if (/^\d$/.test(ch)) return { ch, forms: [ch], name: DIGIT[ch], sound: ch, word: DIGIT[ch], mean: DIGITTH[ch], pic: "", say: DIGIT[ch], cls: "", fact: `${DIGIT[ch]} = ${DIGITTH[ch]}` };
    const a = E.get(ch[0].toUpperCase());
    return { ch, forms: ch.length > 1 ? [ch[0], ch[1]] : [ch], name: a.name, sound: a.sound, word: a.word, mean: a.mean, pic: pics.en[a.ch], say: a.ch, cls: "", fact: `ชื่อ ${a.name}, เสียง ${a.sound}` };
  };
  const both = (s) => s.split("").map((c) => c + c.toLowerCase()).join(" ");
  const EN = {
    info: enInfo, all: g.ALPHABET_EN.map((a) => a.ch + a.ch.toLowerCase()), chartGroups: [{ title: "", cls: "", items: g.ALPHABET_EN.map((a) => a.ch + a.ch.toLowerCase()) }],
    digits: "0123456789".split(""), digitWords: DIGIT,
    sets: sets(`
s1|1. A ถึง I|${both("ABCDEFGHI")}
s2|2. J ถึง R|${both("JKLMNOPQR")}
s3|3. S ถึง Z|${both("STUVWXYZ")}
w1|ตัวเล็กที่เป็นเส้นตรง|l i t j k
w2|ตัวเล็กที่เริ่มเหมือน c|c o a d g q e
w3|ตัวเล็กที่มีหลังโค้ง|n m h r b p u
w4|ตัวเล็กที่เป็นเส้นเฉียงและโค้งไปมา|v w x y z s f
w5|ตัวใหญ่ที่เป็นเส้นตรง|L T I H E F
w6|ตัวใหญ่ที่เป็นเส้นโค้ง|C O G Q S U J
w7|ตัวใหญ่ที่มีเส้นตรงกับเส้นโค้ง|D P B R
w8|ตัวใหญ่ที่เป็นเส้นเฉียง|V W X Y Z K A M N
n1|ตัวเลข|0 1 2 3 4 5 6 7 8 9|number`),
    alike: alike(`
b d|b เส้นตั้งอยู่ซ้าย d เส้นตั้งอยู่ขวา เขียน d เริ่มเหมือน c
p q|p หางอยู่ซ้าย q หางอยู่ขวาและมีตะขอ
b p|เส้นของ b สูงขึ้นไป เส้นของ p ลงใต้บรรทัด
n h|h มีเส้นสูง n ไม่มี
n m|m มีสองโค้ง n มีโค้งเดียว
n u|n โค้งอยู่บน u โค้งอยู่ล่าง
n r|r โค้งไม่ลงมาถึงบรรทัด
u v|u ก้นกลม v ก้นแหลม
v w|w คือ v สองตัวติดกัน
v y|y มีหางลงใต้บรรทัด
i l|i สั้นและมีจุด l สูงถึงเส้นบน
i j|j มีหางตะขอใต้บรรทัด
c e|e มีเส้นขวางตรงกลาง
a o|a มีเส้นตั้งทางขวา
g q|หางของ g งอไปทางซ้าย หางของ q งอไปทางขวา
f t|f งอที่ข้างบน t ตรงและเตี้ยกว่า
M W|M ขาตั้งตรง W เส้นเฉียงและเปิดข้างบน
E F|F ไม่มีเส้นล่าง
O Q|Q มีหางเล็ก ๆ
C G|G มีเส้นขวางเข้าไปข้างใน
P R|R มีขาเฉียง
S Z|S โค้ง Z เป็นเส้นตรงทั้งหมด`),
    get words() { return g.READ_EN.map((u, i) => ({ title: `${i + 1}. ${u.adds ? u.adds.split("").join(" ") : u.words.map((w) => w.en).slice(0, 3).join(" ")}`, words: u.words.map((w) => ({ text: w.en, mean: w.th, reading: w.say, pic: (g.PICS || {})[w.en] || "" })) })); },
    families: rows(`
at|cat แมว 🐈|hat หมวก 👒|bat ค้างคาว 🦇|rat หนู 🐀|mat เสื่อ
an|man ผู้ชาย 👨|fan พัดลม|pan กระทะ 🍳|can กระป๋อง 🥫|van รถตู้ 🚐
en|pen ปากกา 🖊️|ten สิบ 🔟|men ผู้ชายหลายคน 👬|hen แม่ไก่ 🐔|den ถ้ำสัตว์
ig|pig หมู 🐖|big ใหญ่|dig ขุด ⛏️|wig วิกผม|fig มะเดื่อ
op|top ข้างบน 🔝|hop กระโดด 🐇|mop ไม้ถูพื้น|pop เสียงดังป๊อป 🍿|cop ตำรวจ 👮
ug|mug แก้วมัค|bug แมลง 🐛|rug พรม|hug กอด 🤗|jug เหยือก 🏺`).map(([end, ...w]) => ({ end, words: w.map((x) => { const [text, mean, pic] = x.split(" "); return { text, mean, pic: pic || "" }; }) })),
    lines: lines(`
The cat is big.|แมวตัวใหญ่|🐈
I like red apples.|ฉันชอบแอปเปิลแดง|🍎
My name is Fon.|ฉันชื่อฝน|🙋
She has a new bag.|เธอมีกระเป๋าใบใหม่|👜
We go to school.|พวกเราไปโรงเรียน|🏫
It was hot today.|วันนี้ร้อน|☀️
Where is the dog?|หมาอยู่ที่ไหน|🐕
Thank you very much.|ขอบคุณมาก|🙏
He can swim well.|เขาว่ายน้ำเก่ง|🏊
Quick, jump over the box!|เร็ว กระโดดข้ามกล่องเลย|📦`),
    sample: "My name",
  };
  g.SHEETS = { th: TH, en: EN };
})(typeof window !== "undefined" ? window : globalThis);
