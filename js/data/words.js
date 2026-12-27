/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The shared dictionary. Both courses draw on it.
 * Each line: Thai split into syllables with "|" ; romanization ; English ; English sound written in Thai
 * "^" after a syllable = it takes its tone class from the consonant before it (อักษรนำ). */
(function (g) {
  "use strict";
  const TOPICS = {};
  const WORDS = new Map();
  function add(topic, text) {
    TOPICS[topic] = text.trim().split("\n").map((line) => {
      const [syl, rom, en, enth] = line.split(";");
      const th = syl.replace(/[|^]/g, "");
      const w = { th, syl, rom, en, enth };
      if (!WORDS.has(th)) WORDS.set(th, w);
      return w;
    });
  }

  add("greetings", `
ส|วัส^|ดี;sà-wàt-dii;hello;เฮล-โล
ขอบ|คุณ;khàawp-khun;thank you;แธงค์-คิว
ขอ|โทษ;khǎaw-thôot;sorry;ซอ-รี่
ไม่|เป็น|ไร;mâi-bpen-rai;it's okay / you're welcome;อิทส์ โอ-เค
ใช่;châi;yes;เยส
ไม่;mâi;not / no;น็อท
ครับ;khráp;polite word (male speaker);โพ-ไลท์ เวิร์ด
ค่ะ;khâ;polite word (female speaker);โพ-ไลท์ เวิร์ด
คะ;khá;polite word in a question (female);โพ-ไลท์ เวิร์ด
ชื่อ;chûue;name;เนม
สบาย;sà-baai;well / comfortable;เวล
ลา|ก่อน;laa-gàawn;goodbye;กู้ด-บาย`);
  TOPICS.greetings[10].syl = "ส|บาย";

  add("people", `
ผม;phǒm;I (male);ไอ
ฉัน;chǎn;I (female or informal);ไอ
คุณ;khun;you;ยู
เขา;khǎo;he / she;ฮี / ชี
เรา;rao;we;วี
พ่อ;phâaw;dad / father;แดด
แม่;mâae;mom / mother;มาม
พี่;phîi;older brother or sister;โอล-เดอร์ บรา-เธอร์ ออร์ ซิส-เทอร์
น้อง;náawng;younger brother or sister;ยัง-เกอร์ บรา-เธอร์ ออร์ ซิส-เทอร์
ลูก;lûuk;child (son or daughter);ไชลด์
เพื่อน;phûuean;friend;เฟรนด์
ครู;khruu;teacher;ที-เชอร์
หมอ;mǎaw;doctor;ด็อก-เทอร์
คน;khon;person;เพอร์-ซัน
เด็ก;dèk;kid;คิด`);

  add("numbers", `
หนึ่ง;nùeng;one;วัน
สอง;sǎawng;two;ทู
สาม;sǎam;three;ธรี
สี่;sìi;four;ฟอร์
ห้า;hâa;five;ไฟว์
หก;hòk;six;ซิกซ์
เจ็ด;jèt;seven;เซเว่น
แปด;bpàaet;eight;เอท
เก้า;gâao;nine;ไนน์
สิบ;sìp;ten;เท็น
ร้อย;ráawy;hundred;ฮัน-เดรด
พัน;phan;thousand;เธา-ซันด์`);

  add("food", `
ข้าว;khâao;rice;ไรซ์
น้ำ;náam;water;วอ-เดอร์
ปลา;bplaa;fish;ฟิช
ไก่;gài;chicken;ชิค-เคิน
หมู;mǔu;pork;พอร์ค
ผัก;phàk;vegetables;เวจ-ทะ-เบิลส์
ไข่;khài;egg;เอ้ก
กา|แฟ;gaa-faae;coffee;คอฟ-ฟี่
ชา;chaa;tea;ที
นม;nom;milk;มิลค์
ข|นม^;khà-nǒm;snack / sweet;สแน็ค
อ|ร่อย^;à-ràwy;delicious;ดิ-ลิช-เชิส
เผ็ด;phèt;spicy;สไป-ซี่
หวาน;wǎan;sweet;สวีท
หิว;hǐu;hungry;ฮัง-กรี้`);

  add("places", `
บ้าน;bâan;house / home;เฮาส์
ร้าน;ráan;store;สโตร์
ต|ลาด^;dtà-làat;market;มาร์-เก็ต
โรง|เรียน;roong-riian;school;สคูล
โรง|แรม;roong-raaem;hotel;โฮ-เทล
โรง|พ|ยา|บาล;roong-phá-yaa-baan;hospital;ฮอส-พิ-เดิล
วัด;wát;temple;เทม-เพิล
ห้อง|น้ำ;hâwng-náam;bathroom;แบธ-รูม
รถ;rót;car;คาร์
รถ|ไฟ;rót-fai;train;เทรน
เรือ;ruuea;boat;โบท
ส|นาม^|บิน;sà-nǎam-bin;airport;แอร์-พอร์ต
ถ|นน^;thà-nǒn;road;โรด
เมือง;muueang;city / town;ซิ-ดี้`);

  add("time", `
วัน;wan;day;เดย์
นี้;níi;this;ดิส
วัน|นี้;wan-níi;today;ทู-เดย์
พรุ่ง|นี้;phrûng-níi;tomorrow;ทู-มอ-โรว์
เมื่อ|วาน;mûuea-waan;yesterday;เยส-เทอร์-เดย์
เช้า;cháao;morning;มอร์-นิง
เย็น;yen;evening / cool;อีฟ-นิง
คืน;khuuen;night;ไนท์
เดือน;duuean;month;มันธ์
ปี;bpii;year;เยียร์
ตอน;dtaawn;period of time;ไทม์`);

  add("verbs", `
กิน;gin;eat;อีท
ดื่ม;dùuem;drink;ดริงค์
ไป;bpai;go;โก
มา;maa;come;คัม
นอน;naawn;sleep;สลีป
อ่าน;àan;read;รีด
เขียน;khǐian;write;ไรท์
พูด;phûut;speak;สปีค
ฟัง;fang;listen;ลิส-เซิน
ดู;duu;watch / look;วอช
ซื้อ;súue;buy;บาย
ขาย;khǎai;sell;เซลล์
ชอบ;châawp;like;ไลค์
รัก;rák;love;เลิฟ
ทำ|งาน;tham-ngaan;work;เวิร์ค
เรียน;riian;study;สตั๊ด-ดี้
รู้;rúu;know;โนว์
เข้า|ใจ;khâo-jai;understand;อัน-เดอร์-สแตนด์
ทำ;tham;do / make;ดู
เล่น;lên;play;เพลย์`);

  add("describing", `
ดี;dii;good;กู้ด
ใหญ่;yài;big;บิ๊ก
เล็ก;lék;small;สมอลล์
ร้อน;ráawn;hot;ฮอท
หนาว;nǎao;cold (weather);โคลด์
แพง;phaaeng;expensive;เอ็กซ์-เพน-ซีฟ
ถูก;thùuk;cheap / correct;ชีพ
สวย;sǔuai;beautiful;บิว-ดิ-ฟูล
เหนื่อย;nùueai;tired;ไท-เอิร์ด
เร็ว;reo;fast;แฟสต์
ช้า;cháa;slow;สโลว์
มาก;mâak;very / much;เว-รี่
น้อย;náawy;little / few;ลิ-เดิล
ใหม่;mài;new;นู
เก่า;gào;old (thing);โอลด์
ส|นุก^;sà-nùk;fun;ฟัน`);

  add("colors", `
สี;sǐi;color;คัล-เลอร์
แดง;daaeng;red;เรด
เขียว;khǐiao;green;กรีน
ขาว;khǎao;white;ไวท์
ดำ;dam;black;แบล็ค
เหลือง;lǔueang;yellow;เยล-โล
ฟ้า;fáa;sky blue / sky;บลู`);

  add("body", `
หัว;hǔua;head;เฮด
ตา;dtaa;eye;อาย
หู;hǔu;ear;เอียร์
ปาก;bpàak;mouth;เมาธ์
จ|มูก^;jà-mùuk;nose;โนส
มือ;muue;hand;แฮนด์
เท้า;tháao;foot;ฟุต
ฟัน;fan;tooth;ทูธ`);

  add("grammar", `
จะ;jà;will;วิล
แล้ว;láaeo;already;ออล-เร-ดี้
กำ|ลัง;gam-lang;in the middle of (-ing);ไอ-เอ็น-จี
เคย;khooei;have ever;เอฟ-เวอร์
ได้;dâai;can / got to;แคน
ต้อง;dtâwng;must;มัสต์
อยาก;yàak;want to;วอนท์
มี;mii;have / there is;แฮฟ
เป็น;bpen;be (+ noun);บี
อยู่;yùu;be at / stay;บี
คือ;khuue;is (that is);อิส
ไหม;mǎi;yes/no question word;เควส-ชัน
อะ|ไร;à-rai;what;ว็อท
ใคร;khrai;who;ฮู
ที่|ไหน;thîi-nǎi;where;แวร์
เมื่อ|ไหร่;mûuea-rài;when;เวน
ทำ|ไม;tham-mai;why;ไว
เท่า|ไหร่;thâo-rài;how much;ฮาว มัช
ที่;thîi;at / that / which;แอท
ของ;khǎawng;of / belonging to;ออฟ
กับ;gàp;with;วิธ
และ;láe;and;แอนด์
แต่;dtàae;but;บัท
หรือ;rǔue;or;ออร์
เพราะ;phráw;because;บิ-คอส
ถ้า;thâa;if;อิฟ
ว่า;wâa;say that;แดท
ให้;hâi;give / let;กิฟ
กว่า;gwàa;more than;แดน
ที่|สุด;thîi-sùt;the most;โมสท์
ก่อน;gàawn;before;บิ-ฟอร์
หลัง;lǎng;after / back;แอฟ-เทอร์
แม้|ว่า;máae-wâa;although;ออล-โธ
ซึ่ง;sûeng;which (formal);วิช
โดย;dooi;by;บาย
ตัว;dtuua;classifier: animals, shirts;แคลส-ซิ-ไฟ-เออร์
อัน;an;classifier: small things;แคลส-ซิ-ไฟ-เออร์
ใบ;bai;classifier: cups, bags, tickets;แคลส-ซิ-ไฟ-เออร์
คัน;khan;classifier: vehicles;แคลส-ซิ-ไฟ-เออร์
เล่ม;lêm;classifier: books;แคลส-ซิ-ไฟ-เออร์
แก้ว;gâaeo;glass (of);แกลส
จาน;jaan;plate (of);เพลท
หนัง|สือ;nǎng-sǔue;book;บุ๊ค
หมา;mǎa;dog;ด็อก
ม้า;máa;horse;ฮอร์ส
แมว;maaeo;cat;แคท
ฝน;fǒn;rain;เรน
ตก;dtòk;fall;ฟอล
ภา|ษา;phaa-sǎa;language;แลง-เกวจ
ขอ;khǎaw;ask for;พลีส
ไทย;thai;Thai;ไท
อัง|กฤษ;ang-grìt;English;อิง-ลิช
เงิน;ngoen;money;มัน-นี่
งาน;ngaan;work / job;จ็อบ
ยัง;yang;still / yet;สติล
เลย;looei;at all / so;แอท ออล
หน่อย;nàwy;a little (softener);พลีส
ด้วย;dûuai;too / also;ทู
กัน;gan;together;ทู-เก-เธอร์
ช่วย;chûuai;help;เฮลพ์
คิด;khít;think;ธิงค์
เวลา;wee-laa;time;ไทม์
สำ|คัญ;sǎm-khan;important;อิม-พอร์-ทันท์
ประ|เทศ;bprà-thêet;country;คัน-ทรี่
ยาก;yâak;difficult;ดิฟ-ฟิ-คัลท์
ง่าย;ngâai;easy;อี-ซี่`);
  WORDS.get("เวลา").syl = "เว|ลา";

  g.DICT = { TOPICS, WORDS, add };
})(typeof window !== "undefined" ? window : globalThis);
