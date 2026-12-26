/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The Thai writing system: letters, vowels, and the rules that turn a written syllable
 * into a tone. The tone engine is used twice: by the syllable analyzer in the app, and by
 * tests/tonetest.js, which checks every hand-written romanization against it. */
(function (g) {
  "use strict";

  /* letter | class | initial | final | name word | romanized word | meaning | Thai-lab group */
  const C = `ก|mid|g|k|ไก่|gài|chicken
ข|high|kh|k|ไข่|khài|egg
ฃ|high|kh|k|ขวด|khùuat|bottle (obsolete letter)
ค|low|kh|k|ควาย|khwaai|buffalo
ฅ|low|kh|k|คน|khon|person (obsolete letter)
ฆ|low|kh|k|ระฆัง|rá-khang|bell
ง|low|ng|ng|งู|nguu|snake
จ|mid|j|t|จาน|jaan|plate
ฉ|high|ch|-|ฉิ่ง|chìng|small cymbals
ช|low|ch|t|ช้าง|cháang|elephant
ซ|low|s|t|โซ่|sôo|chain
ฌ|low|ch|t|เฌอ|chooe|tree
ญ|low|y|n|หญิง|yǐng|woman
ฎ|mid|d|t|ชฎา|chá-daa|headdress
ฏ|mid|dt|t|ปฏัก|bpà-dtàk|goad
ฐ|high|th|t|ฐาน|thǎan|pedestal
ฑ|low|th|t|มณโฑ|mon-thoo|Queen Montho
ฒ|low|th|t|ผู้เฒ่า|phûu-thâo|old person
ณ|low|n|n|เณร|neen|novice monk
ด|mid|d|t|เด็ก|dèk|child
ต|mid|dt|t|เต่า|dtào|turtle
ถ|high|th|t|ถุง|thǔng|bag
ท|low|th|t|ทหาร|thá-hǎan|soldier
ธ|low|th|t|ธง|thong|flag
น|low|n|n|หนู|nǔu|mouse
บ|mid|b|p|ใบไม้|bai-máai|leaf
ป|mid|bp|p|ปลา|bplaa|fish
ผ|high|ph|-|ผึ้ง|phûeng|bee
ฝ|high|f|-|ฝา|fǎa|lid
พ|low|ph|p|พาน|phaan|offering tray
ฟ|low|f|p|ฟัน|fan|teeth
ภ|low|ph|p|สำเภา|sǎm-phao|junk (ship)
ม|low|m|m|ม้า|máa|horse
ย|low|y|i|ยักษ์|yák|giant
ร|low|r|n|เรือ|ruuea|boat
ล|low|l|n|ลิง|ling|monkey
ว|low|w|o|แหวน|wǎaen|ring
ศ|high|s|t|ศาลา|sǎa-laa|pavilion
ษ|high|s|t|ฤๅษี|ruue-sǐi|hermit
ส|high|s|t|เสือ|sǔuea|tiger
ห|high|h|-|หีบ|hìip|chest (box)
ฬ|low|l|n|จุฬา|jù-laa|star kite
อ|mid|(silent)|-|อ่าง|àang|basin
ฮ|low|h|-|นกฮูก|nók-hûuk|owl`;

  const CONSONANTS = C.split("\n").map((l) => {
    const [ch, cls, init, fin, word, wrom, meaning] = l.split("|");
    /* A letter's name is its sound plus the long vowel "aw". High-class letters say it
       with a rising tone, the others with a mid tone. */
    const stem = init === "(silent)" ? "" : init;
    const aw = cls === "high" ? "ǎaw" : "aaw";
    return { ch, cls, init, fin, word, wrom, meaning, say: ch + "อ " + word, rom: (stem + aw) + " " + wrom };
  });
  const BY = new Map(CONSONANTS.map((c) => [c.ch, c]));

  /* written around อ | romanized | length | English-speaker hint */
  const VOWELS = `อะ|a|short|u in "cut"
อา|aa|long|a in "father"
อิ|i|short|i in "sit"
อี|ii|long|ee in "see"
อึ|ue|short|like "oo" with spread lips
อือ|uue|long|the same, held
อุ|u|short|oo in "book"
อู|uu|long|oo in "food"
เอะ|e|short|e in "pet"
เอ|ee|long|ay in "day", without the glide
แอะ|ae|short|a in "cat", clipped
แอ|aae|long|a in "cat", held
โอะ|o|short|o in "note", clipped
โอ|oo|long|o in "go", without the glide
เอาะ|aw|short|aw in "law", clipped
ออ|aaw|long|aw in "law"
เออะ|oe|short|u in "burn" without the r, clipped
เออ|ooe|long|the same, held
เอียะ|ia|short|"ee-a", clipped
เอีย|iia|long|ea in "ear"
เอือะ|uea|short|"ue-a", clipped
เอือ|uuea|long|"ue" sliding into "a"
อัวะ|ua|short|"oo-a", clipped
อัว|uua|long|"oo-a" as in "tour"
อำ|am|special|um in "sum"
ไอ|ai|special|"eye"
ใอ|ai|special|"eye" (only in 20 words)
เอา|ao|special|ow in "cow"`.split("\n").map((l) => { const [form, rom, length, hint] = l.split("|"); return { form, rom, length, hint }; });

  const MARKS = { "\u0E48": "mai ek", "\u0E49": "mai tho", "\u0E4A": "mai tri", "\u0E4B": "mai chattawa" };
  const TONES = ["mid", "low", "falling", "high", "rising"];
  const SONORANT = "งญณนมยรลวฬ";
  const isCons = (ch) => BY.has(ch);

  /**
   * Analyze one written syllable. A trailing "^" means the syllable borrows its class
   * from the leading consonant before it (อักษรนำ, as in ตลาด); pass that class in `lead`.
   * Returns { cls, length, ending: "open"|"sonorant"|"stop", live, mark, tone }.
   * It covers regular spellings; words like ก็ are deliberately not handled.
   */
  function analyze(written, lead) {
    let s = written.replace(/\^$/, "");
    const borrowed = written !== s;
    s = s.replace(/[ก-ฮ][\u0E34\u0E38]?\u0E4C/g, "");      // silenced letters
    const markCh = (s.match(/[\u0E48-\u0E4B]/) || [""])[0];
    s = s.replace(/[\u0E48-\u0E4B]/g, "");
    const pre = "เแโใไ".includes(s[0]) ? s[0] : "";
    if (pre) s = s.slice(1);
    const first = BY.get(s[0]);
    if (!first) return null;
    let cls = first.cls;
    if (borrowed && lead && SONORANT.includes(s[0])) cls = lead;

    const last = s[s.length - 1];
    let length, ending;
    const open = (len) => { length = len; ending = "open"; };
    const closed = (len, ch) => { length = len; ending = SONORANT.includes(ch) ? "sonorant" : "stop"; };

    if (last === "ะ") open("short");
    else if (s.includes("ำ")) { length = "short"; ending = "sonorant"; }
    else if (pre === "ไ" || pre === "ใ") { length = "short"; ending = "sonorant"; }
    else if (pre === "เ" && last === "า") { length = "short"; ending = "sonorant"; }
    else if (last === "า") open("long");
    else if ("ีืู".includes(last)) open("long");
    else if ("ิึุ".includes(last)) open("short");
    else if (pre === "เ" && s.endsWith("ีย")) open("long");
    else if (s.endsWith("ือ") || s.endsWith("ัว")) open("long");
    else if (s.length > 1 && last === "อ") open("long");
    else if (s.length === 1) open(pre ? "long" : "short");
    else if (pre && s.length === 2 && "กขคตปพผบ".includes(s[0]) && "รลว".includes(last)) open("long");
    else if (!isCons(last)) return null;
    else {
      const body = s.slice(0, -1);
      const shortSign = /[\u0E31\u0E34\u0E36\u0E38\u0E47ฤ]/.test(body) && !(pre === "เ" && body.includes("\u0E34"));
      const longSign = /[า\u0E35\u0E37\u0E39]/.test(body);
      const vowelLetter = body.length > 1 && (body.endsWith("อ") || body.endsWith("ว"));
      const len = shortSign ? "short" : (longSign || pre || vowelLetter) ? "long" : "short";
      closed(len, last);
    }

    const live = ending === "sonorant" || (ending === "open" && length === "long");
    return { cls, length, ending, live, mark: markCh ? MARKS[markCh] : "", tone: toneFor(cls, markCh, live, length) };
  }

  function toneFor(cls, markCh, live, length) {
    const m = { "\u0E48": 1, "\u0E49": 2, "\u0E4A": 3, "\u0E4B": 4 }[markCh] || 0;
    if (cls === "mid") return m ? ["", "low", "falling", "high", "rising"][m] : live ? "mid" : "low";
    if (cls === "high") return m === 1 ? "low" : m === 2 ? "falling" : live ? "rising" : "low";
    if (m === 1) return "falling";
    if (m === 2) return "high";
    return live ? "mid" : length === "short" ? "high" : "falling";
  }

  /** Tones for a word written as syllables joined by "|". */
  function analyzeWord(parts) {
    let lead = null;
    return parts.split("|").map((p) => {
      const a = analyze(p, lead);
      lead = a ? a.cls : null;
      return a;
    });
  }

  /** The tone a romanized syllable is marked with. */
  function romTone(syl) {
    const d = syl.normalize("NFD");
    if (d.includes("\u0300")) return "low";
    if (d.includes("\u0302")) return "falling";
    if (d.includes("\u0301")) return "high";
    if (d.includes("\u030C")) return "rising";
    return "mid";
  }

  /** Words as a written line: Thai leaves no space between words, but one after the polite word that ends a sentence. */
  const write = (words) => words.map((w, i) => (i < words.length - 1 && /^(ครับ|ค่ะ|คะ)$/.test(w) ? w + " " : w)).join("");

  g.Thai = { write, CONSONANTS, VOWELS, TONES, BY, analyze, analyzeWord, toneFor, romTone };
})(typeof window !== "undefined" ? window : globalThis);
