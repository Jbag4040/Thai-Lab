/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Learn-to-read lessons. Each adds a few letters and then reads words made only of
 * letters met so far (tests/pathtest.js enforces that).
 * th: new characters | words as syllables;romanization;meaning, separated by commas. Progress is kept under the word
 * and its meaning: when a meaning is reworded, the first one stays behind it, as in "dad;father". */
(function (g) {
  "use strict";
  const P = (title, adds, tip, words) => ({ title, adds, tip, words: words.split(",").map((w) => { const [syl, rom, en, was] = w.trim().split(";"); return { th: syl.replace(/[|^]/g, ""), syl, rom, en, enth: "", was }; }) });

  g.READ_TH = [
    P("Your first letters", "กตอา", "ก is a hard g. ต is a t with no puff of air. า is a long \"aa\" written after the letter.", "กา;gaa;crow, ตา;dtaa;eye, อา;aa;uncle or aunt"),
    P("Two lip sounds", "ปบ", "ป is a p with no puff of air; บ is b. Their tails look alike: ป has a long one.", "ปา;bpaa;throw, ตา;dtaa;grandfather, กา;gaa;kettle"),
    P("Long ee", "ดี", "The vowel ี sits on top of the consonant and is said after it.", "ดี;dii;good, ตี;dtii;hit, ปี;bpii;year, อี|กา;ii-gaa;crow"),
    P("Long oo", "จู", "The vowel ู sits under the consonant.", "ดู;duu;look, ปู;bpuu;crab"),
    P("Hum and nose", "มน", "ม and น are low-class sonorants. Look for the loop: inside for ม, at the bottom for น.", "มา;maa;come, นา;naa;rice field, มี;mii;have, ปู|นา;bpuu-naa;field crab"),
    P("Snake, medicine, sesame", "งยว", "ง is the ng of \"sing\", and in Thai it can start a word.", "งู;nguu;snake, ยา;yaa;medicine, งา;ngaa;sesame, วา;waa;a Thai fathom"),
    P("Boat and monkey", "รล", "ร is a tapped r; ล is l.", "ลา;laa;donkey, รา;raa;mold, รู;ruu;hole"),
    P("Closing with a hum", "", "Put น ม ง ย ว at the end of a syllable and the sound keeps ringing.", "จาน;jaan;plate, ยาย;yaai;grandmother, ดาว;daao;star, งาน;ngaan;work, ตาม;dtaam;follow, ยาง;yaang;rubber, ยาว;yaao;long"),
    P("Short i and short a", "ิัะ", "ิ is a short i. Short a is ั before a final consonant and ะ at the end.", "กิน;gin;eat, บิน;bin;fly, ดิน;din;soil, วัน;wan;day, มัน;man;it, ยัง;yang;still, จะ;jà;will"),
    P("Stopping sounds", "", "A final ก ด บ is not released: close your mouth and stop. With no vowel written, say a short o.", "ปาก;bpàak;mouth, มาก;mâak;very, อาบ;àap;bathe, กบ;gòp;frog, นก;nók;bird, มด;mót;ant, รัก;rák;love"),
    P("Vowels that come first", "เแโ", "เ แ โ are written before the consonant but said after it.", "เรา;rao;we, เอา;ao;take, แกง;gaaeng;curry, แดง;daaeng;red, โต;dtoo;big, โลก;lôok;world, เกม;geem;game"),
    P("Three quick vowels", "ไใำ", "ไ and ใ both say \"ai\". ำ says \"am\".", "ไป;bpai;go, ใจ;jai;heart, ใบ;bai;leaf, ดำ;dam;black, กำ;gam;fist, ยำ;yam;Thai salad"),
    P("The vowel อ", "ื", "อ can also be a vowel, the \"aw\" in law. ือ is a long \"uu\" with spread lips.", "รอ;raaw;wait, นอน;naawn;sleep, มอง;maawng;look at, บอก;bàawk;tell, กอด;gàawt;hug, มือ;muue;hand"),
    P("High class: leg, tiger, chest", "ขสห", "High-class letters with a long vowel rise in pitch.", "ขา;khǎa;leg, สี;sǐi;color, หู;hǔu;ear, ขาย;khǎai;sell, ขาว;khǎao;white, สาม;sǎam;three, หิน;hǐn;stone"),
    P("More high class", "ผฝถฉ", "ผ and ฝ rise like ข. ฉ begins ฉัน, a woman's word for I.", "ผม;phǒm;I (male), ฉัน;chǎn;I (female), ฝา;fǎa;lid, ถาม;thǎam;ask, ฝน;fǒn;rain, ผัก;phàk;vegetables, ถูก;thùuk;cheap"),
    P("Low class partners", "คชทพ", "ค ช ท พ sound like letters you know, but sit in the low class, so the tone stays flat.", "คน;khon;person, คอ;khaaw;neck, ชา;chaa;tea, ชาม;chaam;bowl, ทอง;thaawng;gold, ทาง;thaang;way, พอ;phaaw;enough"),
    P("Three more", "ซฟฮ", "ซ is s, ฟ is f, ฮ is h.", "ซอย;saawy;lane, ฟัน;fan;tooth, ไฟ;fai;fire, ฮา;haa;funny"),
    P("First tone mark", "่", "่ (mai ek) sits above the letter and lowers or drops the pitch, depending on class.", "ไก่;gài;chicken, ไข่;khài;egg, พ่อ;phâaw;dad;father, แม่;mâae;mom;mother, พี่;phîi;older brother or sister;older sibling, ปู่;bpùu;grandpa;grandfather, ย่า;yâa;grandma;grandmother"),
    P("Second tone mark", "้", "้ (mai tho) falls on middle and high letters and goes high on low letters.", "บ้าน;bâan;house, ข้าว;khâao;rice, ม้า;máa;horse, น้ำ;náam;water, น้อง;náawng;younger brother or sister;younger sibling, ได้;dâai;can, ห้า;hâa;five"),
    P("Silent ห", "", "A silent ห in front of a sonorant lets it take high-class tones.", "หมา;mǎa;dog, หมู;mǔu;pig, หนู;nǔu;mouse, ใหม่;mài;new, หมอ;mǎaw;doctor, หนาว;nǎao;cold, หวาน;wǎan;sweet"),
    P("Gliding vowels", "ี", "ัว is \"ua\", เ◌ีย is \"ia\", เ◌ือ is \"uea\". The pieces wrap around the consonant.", "หัว;hǔua;head, วัว;wuua;cow, เรียน;riian;study, เสีย;sǐia;broken, เรือ;ruuea;boat, เสือ;sǔuea;tiger, เมือง;muueang;city"),
    P("Two letters together", "", "Some pairs blend: ปล กล คร กว. The first letter sets the class.", "ปลา;bplaa;fish, กลาง;glaang;middle, ครู;khruu;teacher, กว่า;gwàa;more than, กลัว;gluua;afraid, ตรง;dtrong;straight, ความ;khwaam;sense"),
    P("Last two tone marks", "๊๋", "๊ is a high tone, ๋ a rising one. Both are used mostly on middle-class letters.", "โต๊ะ;dtó;table, ตั๋ว;dtǔua;ticket, โจ๊ก;jóok;rice porridge, ก๋วย|เตี๋ยว;gǔuai-dtǐiao;noodle soup, เก๋;gěe;stylish"),
  ];

  /* For Thai speakers: letters, then words built only from letters met so far.
   * words: english;Thai sound;meaning */
  const E = (adds, tip, words) => ({ adds, tip, words: words.split(",").map((w) => { const [en, say, th] = w.trim().split(";"); return { en, say, th }; }) });
  g.READ_EN = [
    E("sat", "s = ส, a = แอะ, t = ท อ่านต่อกัน: s-a-t", "sat;แซท;นั่ง (อดีต), at;แอท;ที่, as;แอส;ตามที่"),
    E("pin", "p = พ, i = อิ, n = น", "pin;พิน;เข็มหมุด, pan;แพน;กระทะ, nap;แนพ;งีบ, tip;ทิพ;ปลาย, sit;ซิท;นั่ง"),
    E("mde", "m = ม, d = ด, e = เอะ", "mad;แมด;โกรธ, men;เมน;ผู้ชายหลายคน, ten;เทน;สิบ, pet;เพ็ท;สัตว์เลี้ยง, dad;แดด;พ่อ"),
    E("cok", "c และ k = ค, o = เอาะ (แบบอเมริกันอ้าปากกว้าง ใกล้เสียง อา)", "cat;แคท;แมว, cap;แคพ;หมวกแก๊ป, kid;คิด;เด็ก, dot;ด็อท;จุด, top;ท็อพ;ยอด"),
    E("gur", "g = ก, u = อะ, r = ร ม้วนลิ้น (แบบอเมริกันออกเสียง r ท้ายคำด้วย)", "dog;ด็อก;หมา, run;รัน;วิ่ง, sun;ซัน;พระอาทิตย์, cup;คัพ;ถ้วย, red;เรด;สีแดง"),
    E("hbf", "h = ฮ, b = บ, f = ฟ", "hat;แฮท;หมวก, bed;เบด;เตียง, fan;แฟน;พัดลม, bus;บัส;รถเมล์, big;บิก;ใหญ่"),
    E("ljv", "l = ล, j = จ เสียงก้อง, v = ฟ เสียงก้อง", "leg;เลก;ขา, jam;แจม;แยม, van;แฟน;รถตู้, lip;ลิพ;ริมฝีปาก, jet;เจ็ท;เครื่องบินไอพ่น"),
    E("wyz", "w = ว, y = ย, z = ซ เสียงก้อง", "wet;เว็ท;เปียก, yes;เยส;ใช่, zip;ซิพ;ซิป, win;วิน;ชนะ, six;ซิกซ์;หก"),
    E("", "sh = ช (ลมยาว), ch = ช (ลมสั้น)", "ship;ชิพ;เรือ, shop;ช็อพ;ร้าน, fish;ฟิช;ปลา, chin;ชิน;คาง, rich;ริช;รวย"),
    E("", "th แลบปลายลิ้นแตะฟันบน", "thin;ธิน;ผอม, bath;แบธ;อาบน้ำ, this;ดิส;นี่, that;แดท;นั่น, with;วิธ;กับ"),
    E("", "ee และ oo เป็นเสียงยาว", "see;ซี;เห็น, feet;ฟีท;เท้า, tree;ทรี;ต้นไม้, moon;มูน;ดวงจันทร์, food;ฟูด;อาหาร"),
    E("", "e ท้ายคำไม่ออกเสียง แต่ทำให้สระหน้าอ่านตามชื่อตัวอักษร", "name;เนม;ชื่อ, like;ไลค์;ชอบ, home;โฮม;บ้าน, five;ไฟว์;ห้า, cake;เคค;เค้ก"),
    E("", "ai / ay = เอ, oa = โอ", "rain;เรน;ฝน, day;เดย์;วัน, boat;โบท;เรือ, road;โรด;ถนน, play;เพลย์;เล่น"),
    E("", "คำควบกล้ำ อย่าเติมสระอะตรงกลาง", "stop;สต็อพ;หยุด, blue;บลู;สีน้ำเงิน, green;กรีน;สีเขียว, milk;มิลค์;นม, desk;เดสก์;โต๊ะ"),
  ];
})(typeof window !== "undefined" ? window : globalThis);
