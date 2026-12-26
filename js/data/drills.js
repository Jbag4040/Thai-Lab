/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the sound drills say (js/drills.js), for each language. Every text here has a voice clip; tools/voice/list.js and
 * list-en.js take them from `spoken`. mouth: how a sound is made, drawn by js/mouth.js. */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
  const flat = (a) => a.flat(9);

  /* ═════ Thai, for people who read English ═════ */
  const { Thai } = g, C = Thai.BY, V = new Map(Thai.VOWELS.map((v) => [v.form, v]));
  const HAT = { mid: "", low: "\u0300", falling: "\u0302", high: "\u0301", rising: "\u030C" };
  const tuned = (rom, tone) => rom.replace(/[aeiou]/, (c) => c + HAT[tone]).normalize("NFC");
  /** A syllable from a letter, a vowel written around อ, and a tone mark: { say, rom }. */
  function syl(ch, form, mark = "") {
    const at = form.indexOf("อ"), before = form.slice(0, at), after = form.slice(at + 1);
    /* The mark stands on the letter, or on the vowel above it. */
    const up = /^[ิีึื]/.test(after) ? 1 : 0, say = before + ch + after.slice(0, up) + mark + after.slice(up), a = Thai.analyze(say), init = C.get(ch).init;
    return { say, rom: tuned((init === "(silent)" ? "" : init) + V.get(form).rom, a ? a.tone : "mid"), tone: a ? a.tone : "mid" };
  }
  const word = (say, rom, mean) => ({ say, rom, mean: mean || "" }), w3 = (t) => rows(t).map(([a, b, c]) => word(a, b, c));
  const LONG = ["อา", "อี", "อือ", "อู", "เอ", "แอ", "โอ", "ออ", "เออ"], SHORT = ["อะ", "อิ", "อึ", "อุ", "เอะ", "แอะ", "โอะ", "เอาะ"];
  const CLASS = { mid: "กจดตบปอ".split(""), high: "ขฉถผฝสห".split(""), low: "คงชซทนพฟมยรลวฮ".split("") };
  const S = (id, letters, name, how, tip, mouth, demo) => ({ id, letters: letters.split(" "), name, how: how.split(" / "), tip, mouth, demo: demo.split(" ").map((x) => syl(x[0], "อ" + x.slice(1).replace("อ", "") === "อ" ? "ออ" : x.slice(1))) });
  const thSounds = [
    S("g", "ก", "g", "Press the back of your tongue against the soft part of the roof of your mouth. / Let go with no puff of air.", "It is the k in \"sky\", not the k in \"key\". Romanized as g.", { tongue: "soft", lips: "open", air: "hold" }, "กอา กอี กอู"),
    S("kh", "ข ค ฆ", "kh", "The same place as ก. / This time let a strong puff of air out.", "It is the k in \"key\".", { tongue: "soft", lips: "open", air: "puff" }, "คอา คอี คอู"),
    S("ng", "ง", "ng", "Say \"sing\" and hold the end. That is the sound. / Now start a word with it: ng, ng, ngaa.", "English never starts a word with it. If you say n, the word changes.", { tongue: "soft", lips: "open", nose: true, air: "nose", voice: true }, "งอา งอี งอู"),
    S("j", "จ", "j", "Put the flat of your tongue behind your top gums, as for \"ch\". / Let go gently: no puff and no buzz.", "It lies between \"j\" and \"ch\".", { tongue: "palate", lips: "small", air: "hold" }, "จอา จอี จอู"),
    S("ch", "ฉ ช ฌ", "ch", "The same place as จ. / Let the air burst out.", "It is close to the ch in \"cheese\".", { tongue: "palate", lips: "small", air: "puff" }, "ชอา ชอี ชอู"),
    S("s", "ซ ศ ษ ส", "s", "Bring the tip of your tongue close to your top gums. / Let the air hiss through.", "It is the s in \"see\". At the end of a word it turns into t.", { tongue: "near", lips: "small", air: "stream" }, "ซอา ซอี ซอู"),
    S("d", "ด ฎ", "d", "Tongue tip behind the top teeth. / Turn your voice on before you let go.", "It is the d in \"do\". At the end of a word it is a t that never opens.", { tongue: "ridge", lips: "small", air: "hold", voice: true }, "ดอา ดอี ดอู"),
    S("dt", "ต ฏ", "dt", "The same place as ด, with the voice off. / Let go with no puff of air.", "It is the t in \"stop\", not the t in \"top\".", { tongue: "ridge", lips: "small", air: "hold" }, "ตอา ตอี ตอู"),
    S("th", "ถ ท ธ ฐ ฑ ฒ", "th", "The same place as ต. / Let a puff of air out.", "It is the t in \"top\", and never the th in \"think\".", { tongue: "ridge", lips: "small", air: "puff" }, "ทอา ทอี ทอู"),
    S("n", "น ณ", "n", "Tongue tip behind the top teeth. / Let the sound hum through your nose.", "It is the n in \"no\".", { tongue: "ridge", lips: "small", nose: true, air: "nose", voice: true }, "นอา นอี นอู"),
    S("b", "บ", "b", "Close your lips and turn your voice on. / Open them.", "It is the b in \"boy\". At the end of a word it is a p that never opens.", { tongue: "rest", lips: "closed", air: "hold", voice: true }, "บอา บอี บอู"),
    S("bp", "ป", "bp", "Close your lips, voice off. / Open them with no puff of air.", "It is the p in \"spin\", not the p in \"pin\".", { tongue: "rest", lips: "closed", air: "hold" }, "ปอา ปอี ปอู"),
    S("ph", "ผ พ ภ", "ph", "Close your lips. / Open them with a puff of air that would move a candle flame.", "It is the p in \"pin\", and never an f.", { tongue: "rest", lips: "open", air: "puff" }, "พอา พอี พอู"),
    S("f", "ฝ ฟ", "f", "Rest your top teeth on your bottom lip. / Blow.", "It is the f in \"fan\".", { tongue: "rest", lips: "bite", air: "stream" }, "ฟอา ฟอี ฟอู"),
    S("m", "ม", "m", "Close your lips. / Hum through your nose, then open.", "It is the m in \"me\".", { tongue: "rest", lips: "closed", nose: true, air: "nose", voice: true }, "มอา มอี มอู"),
    S("y", "ย ญ", "y", "Lift the middle of your tongue high. / Slide into the vowel.", "It is the y in \"yes\".", { tongue: "front", lips: "small", voice: true }, "ยอา ยอี ยอู"),
    S("r", "ร", "r", "Tap the tip of your tongue once behind your top gums, as in the quick American \"butter\". / Careful speakers roll it.", "Do not curl your tongue back as for an English r. In fast speech many Thais say l instead.", { tongue: "ridge", lips: "open", voice: true }, "รอา รอี รอู"),
    S("l", "ล ฬ", "l", "Tongue tip behind your top teeth. / Let the sound flow past both sides.", "It is the l in \"let\". At the end of a word it is said n.", { tongue: "side", lips: "open", air: "stream", voice: true }, "ลอา ลอี ลอู"),
    S("w", "ว", "w", "Make your lips round and small. / Open into the vowel.", "It is the w in \"we\".", { tongue: "backup", lips: "round", voice: true }, "วอา วอี วแอ"),
    S("h", "ห ฮ", "h", "Leave your mouth open for the vowel. / Breathe out before the voice starts.", "It is the h in \"hat\".", { tongue: "rest", lips: "open", air: "stream" }, "ฮอา ฮอี ฮอู"),
    S("aw", "อ", "silent", "Close your throat for a moment, as in the middle of \"uh-oh\". / Open straight into the vowel.", "อ has no sound of its own: it lets a word begin with a vowel.", { tongue: "rest", lips: "open", air: "hold" }, "ออา ออี ออู"),
  ];
  /* The nine places of a vowel: tongue in front, middle or back, and mouth nearly closed, half open, open. */
  const thVowels = [["อี", "อิ", "Smile. Tongue high and in front."], ["อือ", "อึ", "Say \"oo\", then spread your lips into a smile without moving your tongue."], ["อู", "อุ", "Small round lips. Tongue high at the back."], ["เอ", "เอะ", "Half open, lips spread. Do not slide into \"ee\" as in \"day\"."], ["เออ", "เออะ", "Half open, lips relaxed: \"her\" with no r."], ["โอ", "โอะ", "Half open, round lips. Do not slide into \"oo\" as in \"go\"."], ["แอ", "แอะ", "Open wide and spread, as in \"cat\"."], ["อา", "อะ", "Open wide, as at the doctor's."], ["ออ", "เอาะ", "Open and round, as in \"law\"."]].map(([a, b, tip]) => ({ long: { say: a, rom: V.get(a).rom }, short: { say: b, rom: V.get(b).rom }, tip }));
  const pair = (a, b, forms) => forms.split(" ").map((f) => [syl(a, f), syl(b, f)]), vpair = (chs, a, b) => chs.split("").map((c) => [syl(c, a), syl(c, b)]);
  const thTwins = [
    ["ป บ", "bp and b: is the voice on?", pair("ป", "บ", "อา อี อู")], ["ป พ", "bp and ph: is there a puff?", pair("ป", "พ", "อา อี อู")], ["ต ด", "dt and d: is the voice on?", pair("ต", "ด", "อา อี อู")], ["ต ท", "dt and th: is there a puff?", pair("ต", "ท", "อา อี อู")],
    ["ก ค", "g and kh: is there a puff?", pair("ก", "ค", "อา อี อู")], ["จ ช", "j and ch: is there a puff?", pair("จ", "ช", "อา อี อู")], ["ง น", "ng and n at the start of a word", pair("ง", "น", "อา อี อู")], ["ร ล", "r and l", pair("ร", "ล", "อา อี อู")],
    ["อือ อู", "uue and uu: spread lips or round lips", vpair("มตค", "อือ", "อู")], ["เออ ออ", "ooe and aaw", vpair("จกด", "เออ", "ออ")], ["แอ เอ", "aae and ee", vpair("กมล", "แอ", "เอ")], ["โอ ออ", "oo and aaw", vpair("กตม", "โอ", "ออ")],
  ].map(([name, tip, pairs]) => ({ name, tip, pairs }));
  const five = (ch) => ["", "่", "้", "๊", "๋"].slice(0, C.get(ch).cls === "mid" ? 5 : 3).map((m) => syl(ch, "อา", m));
  const finals = (t) => rows(t).map(([title, tip, ...w]) => ({ title, tip, items: w.map((x) => { const [say, rom] = x.split(" "); return word(say, rom); }) }));
  const TH = {
    chant: { names: Thai.CONSONANTS.map((c) => ({ show: c.ch, say: c.say, rom: c.rom, mean: c.meaning, cls: c.cls })), groups: [["all", "All 44 letters"], ["mid", "Middle class"], ["high", "High class"], ["low", "Low class"]] },
    sounds: thSounds, vowels: thVowels,
    ladder: { cols: LONG.map((f) => V.get(f).rom), rows: ["mid", "high", "low"].map((k) => ({ id: k, title: { mid: "Middle-class letters: flat tone", high: "High-class letters: rising tone", low: "Low-class letters: flat tone" }[k], rows: CLASS[k].map((ch) => ({ head: ch, cells: LONG.map((f) => syl(ch, f)) })) })) },
    /* Spelling aloud the way Thai children learn it: กอ, อา, กา. */
    spell: { rounds: flat(["กตดบปจ", "มนงยรลว", "ขสหถผฝ", "คชทพซฟ"].map((s, i) => s.split("").map((ch, k) => { const f = LONG[(k * 2 + i) % LONG.length], x = syl(ch, f); return { parts: [{ say: ch + "อ", show: ch }, { say: f, show: f.replace("อ", "◌") }], whole: x }; }))),
      more: [["กา", "งอ", "กาง", "gaang"], ["มา", "กอ", "มาก", "mâak"], ["ตา", "มอ", "ตาม", "dtaam"], ["บา", "ทอ", "บาท", "bàat"], ["จา", "นอ", "จาน", "jaan"], ["ยา", "ยอ", "ยาย", "yaai"], ["นา", "นอ", "นาน", "naan"], ["ปา", "กอ", "ปาก", "bpàak"], ["ดา", "วอ", "ดาว", "daao"], ["ลา", "กอ", "ลาก", "lâak"], ["ขา", "ยอ", "ขาย", "khǎai"], ["สา", "มอ", "สาม", "sǎam"]].map(([a, b, say, rom]) => ({ parts: [{ say: a, show: a }, { say: b, show: b[0] }], whole: word(say, rom) })) },
    tones: { rows: ["mid", "high", "low"].map((k) => ({ id: k, title: { mid: "Middle class: all five tones", high: "High class: three tones", low: "Low class: three tones" }[k], rows: CLASS[k].map((ch) => ({ head: ch, cells: five(ch) })) })) },
    ends: finals(`
Endings that ring: ng, n, m|Hold them. กาง ends in ng, กาน in n, กาม in m.|กาง gaang|กาน gaan|กาม gaam
Endings that glide: i, o|The mouth moves to a small smile, or to round lips.|กาย gaai|กาว gaao
Endings that stop: k, t, p|Close and stay closed. No air comes out: the word just ends.|กาก gàak|กาด gàat|กาบ gàap
The same with m|One start, eight ends.|มาง maang|มาน maan|มาม maam|มาย maai|มาว maao|มาก mâak|มาด mâat|มาบ mâap
Short ones|Quick, and the stop is at once.|กัง gang|กัน gan|กัก gàk|กัด gàt|กับ gàp`),
    cluster: [["กลาง", "glaang", "กาง", "gaang"], ["กว่า", "gwàa", "ก่า", "gàa"], ["กรุง", "grung", "กุง", "gung"], ["ครู", "khruu", "คู", "khuu"], ["คลอง", "khlaawng", "คอง", "khaawng"], ["ควาย", "khwaai", "คาย", "khaai"], ["ขวา", "khwǎa", "ขา", "khǎa"], ["ปลา", "bplaa", "ปา", "bpaa"], ["ประ", "bprà", "ปะ", "bpà"], ["พระ", "phrá", "พะ", "phá"], ["เพลง", "phleeng", "เพง", "pheeng"], ["ตรง", "dtrong", "ตง", "dtong"]].map(([a, b, c, d]) => [word(a, b), word(c, d)]),
    twins: thTwins,
    puff: 60, /* thousandths of a second of air that count as a puff */
    air: [["ปา", "พา"], ["ตา", "ทา"], ["กา", "คา"], ["ปี", "พี"], ["ตี", "ที"], ["กี", "คี"], ["ปู", "พู"], ["ตู", "ทู"], ["แก", "แค"]].map(([a, b]) => [a, b].map((s) => (s.length === 2 && "แเโ".includes(s[0]) ? syl(s[1], s[0] + "อ") : syl(s[0], "อ" + s.slice(1))))).map(([no, yes]) => ({ no, yes })),
    long: ["อะ อา กตส", "อิ อี กตมส", "อึ อือ กตส", "อุ อู กตส", "เอะ เอ กต", "แอะ แอ กส", "โอะ โอ ก"].flatMap((r) => { const [a, b, l] = r.split(" "); return l.split("").map((ch) => ({ short: syl(ch, a), long: syl(ch, b) })); }), ratio: 1.2,
    twist: [
      ["ใคร ขาย ไข่ ไก่", "khrai khǎai khài gài", "Who sells chicken eggs?", "kh and g, and four tones"],
      ["ระนอง ระยอง ยะลา", "rá-naawng rá-yaawng yá-laa", "Ranong, Rayong, Yala (three provinces)", "r, y and l"],
      ["ยาย กิน ลำไย น้ำลาย ยาย ไหล ย้อย", "yaai gin lam-yai nám-laai yaai lǎi yáawy", "Grandma eats longans, and Grandma's mouth waters", "y and l"],
      ["งู ใหญ่ ไล่ งู เล็ก งู เล็ก ไล่ งู ใหญ่", "nguu yài lâi nguu lék nguu lék lâi nguu yài", "The big snake chases the small one, the small one chases the big one", "ng at the start of a word"],
      ["กิน มัน ติด เหงือก กิน เผือก ติด ฟัน", "gin man dtìt ngùuek gin phùuek dtìt fan", "Potato sticks to your gums, taro sticks to your teeth", "ng, ph and f, and the vowel uuea"],
      ["เช้า ฟาด ผัด ฟัก เย็น ฟาด ฟัก ผัด", "cháao fâat phàt fák yen fâat fák phàt", "Fried gourd in the morning, gourd fried in the evening", "f and ph"],
      ["ทหาร ถือ ปืน แบก ปูน ไป โบก ตึก", "thá-hǎan thǔue bpuuen bàaek bpuun bpai bòok dtùek", "A soldier with a gun carries cement to plaster a building", "bp and b, uue and uu"],
      ["หมู หมึก กุ้ง", "mǔu mùek gûng", "Pork, squid, shrimp", "ue and u"],
    ].map(([t, rom, mean, tip]) => ({ say: t.replace(/ /g, ""), words: t.split(" "), rom, mean, tip })),
    rush: [["Same sound, other class", "Listen for the word after the sound: it names the letter.", "ข ค ฆ"], ["s", "Four ways to write one sound.", "ซ ศ ษ ส"], ["th", "Six ways to write one sound.", "ถ ท ธ ฐ ฑ ฒ"], ["Lips", "", "บ ป ผ พ ฟ ม"], ["Tongue tip", "", "ด ต ท น ร ล"], ["Back of the mouth", "", "ก ข ค ง ห อ"], ["Look alike", "", "ค ด ต ศ ก ถ ภ"]].map(([title, tip, l]) => ({ title, tip, items: l.split(" ").map((ch) => ({ show: ch, say: C.get(ch).say, rom: C.get(ch).rom })) })),
  };
  TH.spoken = () => [
    ...flat(TH.ladder.rows.map((r) => r.rows.map((x) => x.cells))), ...flat(TH.tones.rows.map((r) => r.rows.map((x) => x.cells))), ...flat(TH.sounds.map((s) => s.demo)), ...TH.long.flatMap((p) => [p.short, p.long]), ...TH.spell.more.map((r) => r.whole),
  ].map((x) => ({ ...x, v: ["f"] })).concat([...flat(TH.ends.map((e) => e.items)), ...flat(TH.cluster)].map((x) => ({ ...x, v: ["f", "m"] })), [...flat(TH.twins.map((t) => t.pairs)), ...TH.air.flatMap((p) => [p.no, p.yes])].map((x) => ({ ...x, v: ["f", "m", "f2", "m2"] })), TH.twist.map((x) => ({ ...x, v: ["f", "m"] })), Thai.CONSONANTS.map((c) => ({ say: c.ch + "อ", rom: tuned((c.init === "(silent)" ? "" : c.init) + "aaw", c.cls === "high" ? "rising" : "mid"), v: ["f"] })));

  /* ═════ English, for people who read Thai ═════ */
  const en = (say, mean) => ({ say, rom: "", mean: mean || "" }), ew = (s) => s.split(" ").map((x) => en(x));
  const Z = (id, letters, name, how, tip, mouth, demo) => ({ id, letters: letters.split(" "), name, how: how.split(" / "), tip, mouth, demo: ew(demo) });
  const enSounds = [
    Z("p", "p", "พ มีลม", "ปิดริมฝีปาก / เปิดแล้วปล่อยลมออกมาแรง ๆ", "ถ้ามี s นำหน้า เช่น spin จะไม่มีลม ฟังเหมือน ป", { tongue: "rest", lips: "open", air: "puff" }, "pen pig cup"),
    Z("b", "b", "บ", "ปิดริมฝีปากและเริ่มใช้เสียง / เปิดริมฝีปาก", "ท้ายคำต้องได้ยินเสียงก้อง: cab ไม่ใช่ cap", { tongue: "rest", lips: "closed", air: "hold", voice: true }, "big bed cab"),
    Z("t", "t", "ท มีลม", "ปลายลิ้นแตะเหงือกบน / ปล่อยพร้อมลมแรง ๆ", "กลางคำแบบอเมริกัน เช่น water ลิ้นแตะเร็ว ๆ ฟังคล้าย ด", { tongue: "ridge", lips: "small", air: "puff" }, "ten top cat"),
    Z("d", "d", "ด", "ปลายลิ้นแตะเหงือกบนและใช้เสียง / ปล่อย", "ท้ายคำต้องก้อง และสระข้างหน้ายาวขึ้น: seed ไม่ใช่ seat", { tongue: "ridge", lips: "small", air: "hold", voice: true }, "dog red seed"),
    Z("k", "k c q", "ค มีลม", "โคนลิ้นแตะเพดานอ่อน / ปล่อยพร้อมลม", "c หน้า a o u ก็อ่านเสียงนี้ เช่น cat, cup", { tongue: "soft", lips: "open", air: "puff" }, "kid cat back"),
    Z("g", "g", "ก ก้อง", "โคนลิ้นแตะเพดานอ่อน / ใช้เสียงตั้งแต่ก่อนปล่อย", "ก้องกว่า ก ในภาษาไทย วางมือที่คอแล้วต้องรู้สึกสั่น", { tongue: "soft", lips: "open", air: "hold", voice: true }, "go big bag"),
    Z("f", "f ph", "ฟ", "ฟันบนแตะริมฝีปากล่าง / เป่าลม", "ท้ายคำต้องได้ยินลม: leaf อย่าหยุดเป็น p", { tongue: "rest", lips: "bite", air: "stream" }, "fan fish leaf"),
    Z("v", "v", "ฟ ก้อง", "ทำปากเหมือน f / แล้วเปิดเสียงให้ริมฝีปากสั่น", "ภาษาไทยไม่มีเสียงนี้ อย่าทำปากกลมเหมือน w", { tongue: "rest", lips: "bite", air: "stream", voice: true }, "van very leave"),
    Z("thin", "th", "th เบา", "แลบปลายลิ้นออกมาแตะใต้ฟันบน / เป่าลมผ่าน ไม่ใช้เสียง", "ไม่ใช่ ท ไม่ใช่ ซ ไม่ใช่ ฟ ดูกระจกแล้วต้องเห็นลิ้น", { tongue: "teeth", lips: "small", air: "stream" }, "thin think bath"),
    Z("this", "th", "th ก้อง", "ลิ้นที่เดียวกับ thin / แต่ใช้เสียงให้ลิ้นสั่น", "ไม่ใช่ ด: they กับ day เป็นคนละคำ", { tongue: "teeth", lips: "small", air: "stream", voice: true }, "this they mother"),
    Z("s", "s c", "ซ", "ปลายลิ้นใกล้เหงือกบน ไม่แตะ / ปล่อยลมเสียงซ่า", "ท้ายคำต้องได้ยินเสียงซ่า: rice, bus, books", { tongue: "near", lips: "small", air: "stream" }, "sun six rice"),
    Z("z", "z s", "ซ ก้อง", "ทำปากเหมือน s / แล้วเปิดเสียงเหมือนผึ้งบิน", "s ท้ายหลายคำอ่านเสียงนี้ เช่น eyes, dogs", { tongue: "near", lips: "small", air: "stream", voice: true }, "zoo zip eyes"),
    Z("sh", "sh", "ชู่ว์", "ลิ้นถอยหลังจากตำแหน่ง s เล็กน้อย ปากจู๋ / ปล่อยลมยาว ๆ เหมือนบอกให้เงียบ", "ลากเสียงได้ยาว ส่วน ch ลากไม่ได้", { tongue: "palate", lips: "round", air: "stream" }, "she shop fish"),
    Z("ch", "ch tch", "ช สั้น", "เริ่มเหมือน t / แล้วระเบิดออกเป็น sh ทันที", "watch กับ wash ต่างกันที่เสียงหยุดก่อนปล่อย", { tongue: "palate", lips: "round", air: "puff" }, "chin chair watch"),
    Z("j", "j g dge", "จ ก้อง", "ทำเหมือน ch / แต่ใช้เสียงด้วย", "ก้องกว่า จ ในภาษาไทย: jeep ไม่ใช่ cheap", { tongue: "palate", lips: "round", air: "hold", voice: true }, "jam job orange"),
    Z("m", "m", "ม", "ปิดริมฝีปาก / ให้เสียงออกทางจมูก", "ท้ายคำปิดปากให้สนิท", { tongue: "rest", lips: "closed", nose: true, air: "nose", voice: true }, "man milk time"),
    Z("n", "n", "น", "ปลายลิ้นแตะเหงือกบน / เสียงออกทางจมูก", "nine กับ nile ต่างกันที่เสียงท้าย", { tongue: "ridge", lips: "small", nose: true, air: "nose", voice: true }, "no nine rain"),
    Z("ng", "ng", "ง", "โคนลิ้นแตะเพดานอ่อน / เสียงออกทางจมูก", "ในภาษาอังกฤษอยู่ท้ายพยางค์เท่านั้น", { tongue: "soft", lips: "open", nose: true, air: "nose", voice: true }, "sing long king"),
    Z("l", "l", "ล", "ปลายลิ้นแตะเหงือกบนค้างไว้ / ให้เสียงออกข้างลิ้น", "ท้ายคำก็ต้องยกลิ้นแตะ: ball ไม่ใช่ บอน", { tongue: "side", lips: "open", air: "stream", voice: true }, "leg light ball"),
    Z("r", "r", "ร แบบอเมริกัน", "ม้วนลิ้นขึ้นไปข้างหลัง อย่าให้แตะอะไรเลย / ปากจู๋นิด ๆ", "ไม่รัวลิ้น ถ้าลิ้นแตะ จะกลายเป็น l", { tongue: "curl", lips: "round", voice: true }, "red run car"),
    Z("w", "w wh", "ว", "ทำปากกลมเล็ก / แล้วเปิดออก", "ฟันไม่แตะริมฝีปาก ถ้าแตะจะกลายเป็น v", { tongue: "backup", lips: "round", voice: true }, "we wet water"),
    Z("y", "y", "ย", "ยกกลางลิ้นขึ้นสูง / แล้วไหลเข้าสระ", "year กับ ear เป็นคนละคำ", { tongue: "front", lips: "small", voice: true }, "yes you yellow"),
    Z("h", "h", "ฮ", "อ้าปากเตรียมเสียงสระ / หายใจออกก่อนเริ่มเสียง", "บางคำไม่ออกเสียง h เช่น hour", { tongue: "rest", lips: "open", air: "stream" }, "hat hot house"),
  ];
  const enVowels = rows(`
see|sit|ยิ้มกว้าง ลิ้นสูงข้างหน้า|ปากผ่อนลง สั้นและอยู่ระหว่าง อิ กับ เอะ
food|good|ปากจู๋กลม ลากยาว|ปากผ่อน สั้น อยู่ระหว่าง อุ กับ เออะ
say|bed|เริ่มที่ เอ แล้วไหลไป อิ|เอะ อ้าปากครึ่งเดียว
go|law|เริ่มที่ โอ แล้วไหลไป อุ|ออ อ้ากว้างและยาว
hot|cat|อ้ากว้างที่สุด ใกล้เสียง อา|แอะ อ้ากว้างและยิ้ม
bird|cup|เออ พร้อมม้วนลิ้นเป็น r|อะ สั้น ปากผ่อน
my|now|อา ไหลไป อิ|อา ไหลไป อุ
boy|year|ออ ไหลไป อิ|อี ไหลไป r`).map(([a, b, tipA, tipB]) => ({ long: en(a), short: en(b), tip: tipA, tip2: tipB }));
  const enTwins = rows(`
R / L|r ลิ้นไม่แตะอะไร l ปลายลิ้นแตะเหงือกบน|rice lice|right light|read lead|rock lock|grass glass
V / W|v ฟันแตะริมฝีปาก w ปากกลม|vet wet|vest west|vine wine
TH / S|th แลบลิ้น s ลิ้นอยู่ข้างใน|think sink|thick sick|mouth mouse
TH / T|th มีลมยาว t ระเบิดครั้งเดียว|three tree|thin tin|bath bat
TH / D|th ก้องและแลบลิ้น d ลิ้นแตะเหงือก|they day|then den
Z / S|z คอสั่น s คอไม่สั่น|zip sip|zoo sue|eyes ice|buzz bus
SH / CH|sh ลากยาวได้ ch ระเบิดออก|ship chip|shop chop|wash watch|cash catch
J / CH|j คอสั่น ch มีแต่ลม|jeep cheap|joke choke
B / P|b คอสั่น p มีลม|big pig|bear pear
D / T|d คอสั่น t มีลม|dime time|seed seat
G / K|g คอสั่น k มีลม|goat coat|bag back
ee / i|ee ยิ้มและยาว i ปากผ่อนและสั้น|sheep ship|leave live|seat sit
oo / u|oo ปากจู๋และยาว u ปากผ่อนและสั้น|pool pull|fool full
a / e|a อ้ากว้างกว่า e|bad bed|man men|pan pen
u / o|u สั้นปากผ่อน o อ้ากว้าง|cup cop|hut hot|nut not`).map(([name, tip, ...p]) => ({ name, tip, pairs: p.map((x) => ew(x)) }));
  const LADDER = `B bee bay by bow boo|P pea pay pie poe pooh|T tea tay tie toe two|D dee day die doe do|K key kay kie ko coo|F fee fay fie foe foo|V vee vay vie voe voo|TH thee they thy though thoo|S see say sigh so sue|Z zee zay zye zoe zoo|SH she shay shy show shoe|CH chee chay chai cho chew|J gee jay jye joe joo|M me may my mow moo|N knee nay nigh no new|L lee lay lie low loo|R ree ray rye roe roo|W we way why woe woo|Y ye yay yie yo you|H he hay hi hoe who`.split("|").map((r) => { const [head, ...c] = r.split(" "); return { head, cells: ew(c.join(" ")) }; });
  const fam = g.SHEETS.en.families;
  const EN = {
    chant: { names: g.ALPHABET_EN.map((a) => ({ show: a.ch + a.ch.toLowerCase(), say: `${a.ch}. ${a.word}`, rom: a.name, mean: `${a.word} = ${a.mean}`, cls: "BCDEGPTVZ".includes(a.ch) ? "ee" : "FLMNSX".includes(a.ch) ? "e" : "AHJK".includes(a.ch) ? "ay" : "rest" })), groups: [["all", "ทั้ง 26 ตัว"], ["ee", "ลงท้ายเสียง อี: B C D E G P T V Z"], ["e", "ขึ้นต้นเสียง เอะ: F L M N S X"], ["ay", "มีเสียง เอ: A H J K"], ["rest", "ตัวที่เหลือ: I O Q R U W Y"]] },
    sounds: enSounds, vowels: enVowels,
    ladder: { cols: ["ee", "ay", "igh", "oh", "oo"], rows: [{ id: "a", title: "เสียงสระยาว 5 เสียง", rows: LADDER.slice(0, 10) }, { id: "b", title: "เสียงสระยาว 5 เสียง (ต่อ)", rows: LADDER.slice(10) }], families: fam.map((f) => ({ head: "-" + f.end, cells: f.words.map((w) => en(w.text, w.mean)) })), famTitle: "สระสั้น: เปลี่ยนแค่เสียงแรก" },
    spell: { byName: true, words: ["cat", "dog", "bed", "pig", "sun", "red", "ten", "bus", "hat", "leg", "van", "jet", "zip", "box", "yes", "fish", "shop", "milk", "tree", "blue", "cake", "road", "five", "desk"].map((s) => en(s)) },
    ends: rows(`
เสียงซ่าท้ายคำ: s|ต้องได้ยินลมหลังสระ ภาษาไทยไม่มีเสียงนี้ท้ายคำ|rice bus face house six
มี -s กับไม่มี -s|หนึ่งเล่มหรือหลายเล่ม ต่างกันที่เสียงท้าย|book books cup cups cat cats
f, sh, ch, th ท้ายคำ|ปล่อยลมให้หมด อย่าปิดเสียง|leaf wash watch bath
เสียงท้ายที่ก้อง: b, d, g, v, z|ลากสระให้ยาวขึ้น แล้วจบด้วยเสียงก้อง|cab seed bag leave eyes
l ท้ายคำ|ยกปลายลิ้นแตะเหงือก อย่าออกเสียงเป็น น|ball call full pool
-ed ท้ายคำ|walked จบด้วย t, called จบด้วย d, wanted เพิ่มอีกหนึ่งพยางค์|walked worked called wanted`).map(([title, tip, w]) => ({ title, tip, items: ew(w) })),
    hiss: [["rice", "rye"], ["price", "pry"], ["books", "book"], ["cups", "cup"], ["house", "how"], ["face", "fay"]].map(([yes, no]) => ({ yes: en(yes), no: en(no) })),
    cluster: [["stop", "top"], ["spot", "pot"], ["skin", "kin"], ["star", "tar"], ["play", "pay"], ["black", "back"], ["train", "rain"], ["sport", "support"], ["blow", "below"], ["string", "ring"], ["spring", "ring"], ["street", "treat"], ["glass", "gas"], ["friend", "fend"]].map((p) => p.map((s) => en(s))),
    twins: enTwins,
    puff: 45,
    air: [["spin", "pin"], ["stop", "top"], ["skin", "kin"], ["spy", "pie"], ["spot", "pot"], ["star", "tar"]].map(([a, b]) => ({ no: { ...en(a), lead: true }, yes: en(b) })),
    buzz: [["S กับ Z", "sue", "zoo", "สสสส", "ซซซซ แบบผึ้งบิน"], ["F กับ V", "fan", "van", "ฟฟฟฟ", "ฟฟฟฟ แบบสั่นริมฝีปาก"], ["TH เบา กับ TH ก้อง", "thin", "this", "thhh เป่าลม", "thhh ลิ้นสั่น"]].map(([name, off, on, offHow, onHow]) => ({ name, off: en(off), on: en(on), offHow, onHow })),
    long: [["cap", "cab"], ["back", "bag"], ["leaf", "leave"], ["rope", "robe"], ["hat", "had"], ["safe", "save"], ["ice", "eyes"], ["seat", "seed"], ["bus", "buzz"]].map(([a, b]) => ({ short: en(a), long: en(b) })), ratio: 1.12,
    twist: [
      ["Red leather, yellow leather.", "หนังสีแดง หนังสีเหลือง", "r, l และ th ก้อง"], ["She sells seashells by the seashore.", "เธอขายเปลือกหอยที่ชายทะเล", "sh กับ s"], ["Three free throws.", "ลูกโทษสามลูก", "th กับ f"], ["Very well, very wet, very white.", "ดีมาก เปียกมาก ขาวมาก", "v กับ w"], ["Six slippery snails slid slowly.", "หอยทากลื่น ๆ หกตัวไถลไปช้า ๆ", "ควบ sl และ s ท้ายคำ"],
      ["Fresh fried fish.", "ปลาทอดสด ๆ", "fr กับ fl และ sh ท้ายคำ"], ["This is the third Thursday.", "นี่คือวันพฤหัสที่สาม", "th เบากับ th ก้อง"], ["Which watch did Rich wash?", "ริชล้างนาฬิกาเรือนไหน", "ch กับ sh"],
    ].map(([say, mean, tip]) => ({ say, words: say.split(" "), rom: "", mean, tip })),
    rush: [["ลงท้ายเสียง อี", "ฟังเสียงแรกให้ดี", "B D E G P T V Z"], ["A, E กับ I", "ชื่อสามตัวนี้คนไทยมักสลับกัน", "A E I Y"], ["G กับ J, K กับ Q", "", "G J K Q H"], ["M กับ N, F กับ S", "ดูริมฝีปาก: M ปิด N เปิด F ฟันแตะ S ลิ้น", "M N F S X L"], ["ทุกตัว", "", "A B C D F G H I J K L M N P R S T U V W X Y Z"]].map(([title, tip, l]) => ({ title, tip, items: l.split(" ").map((ch) => ({ show: ch, say: ch, rom: "" })) })),
  };
  EN.spoken = () => [
    ...flat(EN.sounds.map((s) => s.demo)), ...EN.vowels.flatMap((v) => [v.long, v.short]), ...flat(EN.ladder.rows.map((r) => r.rows.map((x) => x.cells))), ...flat(EN.ladder.families.map((f) => f.cells)), ...EN.spell.words, ...flat(EN.ends.map((e) => e.items)), ...EN.hiss.flatMap((p) => [p.yes, p.no]), ...EN.buzz.flatMap((p) => [p.off, p.on]), ...EN.air.flatMap((p) => [p.no, p.yes]),
  ].map((x) => ({ ...x, v: ["f"] })).concat([...flat(EN.cluster), ...EN.long.flatMap((p) => [p.short, p.long])].map((x) => ({ ...x, v: ["f", "m"] })), flat(EN.twins.map((t) => t.pairs)).map((x) => ({ ...x, v: ["f", "m", "f2", "m2"] })), EN.twist.map((x) => ({ ...x, v: ["f", "m"] })));
  g.DRILLS = { th: TH, en: EN };
})(typeof window !== "undefined" ? window : globalThis);
