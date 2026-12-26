/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A fourth round: nine more beginner (A1) themes. bank5.js holds A2 and bank6.js B1.
 * Words: Thai syllables split with "|" ; romanization ; English ; English sound in Thai letters ; picture ; respelling
 * The respelling is given only where the spelling does not show the sound (วันพฤหัส); the tone test uses it.
 * Sentences and conversations are as in bank.js. `can` is the section's goal, for each kind of learner. */
(function (g) {
  "use strict";
  const D = g.DICT;
  g.PICS = g.PICS || {};
  g.CANS = g.CANS || { th: {}, en: {} };
  g.addWords = (topic, text) => {
    D.TOPICS[topic] = text.trim().split("\n").map((line) => {
      const [syl, rom, en, enth, pic, say] = line.split(";");
      const th = syl.replace(/[|^]/g, "");
      if (D.WORDS.has(th)) throw new Error("already in the dictionary: " + th);
      const w = { th, syl: say || syl, rom, en, enth };
      D.WORDS.set(th, w);
      if (pic && !g.PICS[en]) g.PICS[en] = pic;
      return w;
    });
  };
  const T = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  const C = (t) => t.trim().split("\n").map((l) => { const [who, th, en] = l.split(";"); return { who, th: th.split(" "), en }; });
  g.addTheme = (id, title, icon, can, words, sentences, talk, talk2) => {
    g.addWords(id, words);
    g.CANS.th[title[0]] = can[0]; g.CANS.en[title[1]] = can[1];
    g.THEMES.push({ id, title: { th: title[0], en: title[1] }, icon, topics: [id], sentences: T(sentences), talk: C(talk), more: [C(talk2)] });
  };
  const theme = g.addTheme;

  theme("small", ["Little words for talking", "คำสั้น ๆ ที่ใช้คุยกัน"], "🗨️", ["I can ask how, say when, and keep a short conversation going.", "ฉันถามว่าอย่างไร เมื่อไหร่ และคุยต่อสั้น ๆ ได้"], `
อย่าง|ไร;yàang-rai;how;ฮาว;❔
จริง;jing;true / really;ทรู;✔️
แค่;khâae;only / just;โอน-ลี;🤏
ล่ะ;lâ;and what about...? (particle);
เก่ง;gèng;good at / skilled;กู้ด แอท;🌟
เชิญ;chooen;please go ahead / invite;พลีส โก อะ-เฮด;🫴
คุย;khui;chat / talk;แชท;💬
เมื่อ;mûuea;when (at the time that);เว็น;⏰
หมด;mòt;run out / all gone;รัน เอาท์;🫙
ตรง;dtrong;straight / exactly;สเทรท;📏
เดียว;diiao;only one / single;โอน-ลี วัน;1️⃣
ยก;yók;lift;ลิฟท์;🏋️
เม็ด;mét;classifier: pills, seeds, chilies;
ช่าง;châang;repairman / technician;รี-แพร์-แมน;🔧
ของ|เล่น;khǎawng-lên;toy;ทอย;🧸`, `
คุณ ไป ทำงาน อย่างไร;How do you go to work?
จริง หรือ;Really?
ผม พูด ได้ แค่ นิดหน่อย;I can only speak a little
เชิญ นั่ง ครับ;Please have a seat
คุณ พูด ไทย เก่ง มาก;You speak Thai very well
นม หมด แล้ว;The milk is all gone
เขา ชอบ คุย กับ เพื่อน;He likes to chat with friends
เมื่อ เช้า ฝน ตก;It rained this morning
ช่วย ยก โต๊ะ หน่อย;Please help lift the table`, `
f;คุณ พูด ไทย เก่ง มาก ค่ะ;You speak Thai very well
m;ขอบคุณ ครับ พูด ได้ แค่ นิดหน่อย;Thank you. I can only speak a little
f;เรียน อย่างไร คะ;How do you study?
m;ผม คุย กับ เพื่อน ทุก วัน ครับ;I talk with friends every day
f;ดี มาก ค่ะ;Very good
m;แล้ว คุณ ล่ะ ครับ เรียน ภาษา อะไร;And you? What language are you studying?`, `
m;เชิญ นั่ง ครับ ดื่ม กาแฟ ไหม;Please sit down. Would you like some coffee?
f;ดื่ม ค่ะ ใส่ นม ด้วย;Yes, please, with milk
m;ขอโทษ ครับ นม หมด แล้ว;Sorry, the milk is all gone
f;ไม่เป็นไร ค่ะ;Never mind
m;ชา ล่ะ ครับ;How about tea?
f;ได้ ค่ะ ขอบคุณ;That is fine, thank you`);

  theme("relatives", ["Relatives", "ญาติพี่น้อง"], "👵", ["I can talk about my husband or wife, brothers, sisters, grandparents, uncles and aunts.", "ฉันพูดถึงญาติพี่น้องของฉันเป็นภาษาอังกฤษได้"], `
พี่|ชาย;phîi-chaai;older brother;โอล-เดอร์ บรา-เธอร์;👦
พี่|สาว;phîi-sǎao;older sister;โอล-เดอร์ ซิส-เทอร์;👧
น้อง|ชาย;náawng-chaai;younger brother;ยัง-เกอร์ บรา-เธอร์;👦
น้อง|สาว;náawng-sǎao;younger sister;ยัง-เกอร์ ซิส-เทอร์;👧
สา|มี;sǎa-mii;husband;ฮัส-เบินด์;🤵
ภรร|ยา;phan-rá-yaa;wife;ไวฟ์;👰;พัน|ระ|ยา
ลูก|ชาย;lûuk-chaai;son;ซัน;👦
ลูก|สาว;lûuk-sǎao;daughter;ดอ-เทอร์;👧
ปู่;bpùu;grandfather (father's father);แกรนด์-ฟา-เธอร์;👴
ย่า;yâa;grandmother (father's mother);แกรนด์-มา-เธอร์;👵
ยาย;yaai;grandmother (mother's mother);แกรนด์-มา-เธอร์;👵
ลุง;lung;uncle (parent's older brother);อัง-เคิล;👨‍🦳
ป้า;bpâa;aunt (parent's older sister);แอนท์;👩‍🦳
น้า;náa;aunt or uncle (mother's younger sibling);แอนท์ ออร์ อัง-เคิล;🧑
อา;aa;aunt or uncle (father's younger sibling);แอนท์ ออร์ อัง-เคิล;🧑
หลาน;lǎan;grandchild / niece / nephew;แกรนด์-ไชลด์;🧒
ผู้|ชาย;phûu-chaai;man;แมน;👨
ผู้|หญิง;phûu-yǐng;woman;วู-เมิน;👩`, `
นี่ สามี ของ ฉัน;This is my husband
ภรรยา ของ ผม เป็น ครู;My wife is a teacher
พี่สาว ของ เขา สวย มาก;His older sister is very beautiful
ยาย ทำ ขนม อร่อย;Grandma makes delicious snacks
ลุง มี ลูก สอง คน;My uncle has two children
น้องชาย ชอบ เล่น ฟุตบอล;My younger brother likes playing soccer
ปู่ กับ ย่า อยู่ ที่ เชียงใหม่;Grandpa and Grandma live in Chiang Mai
ลูกสาว ของ คุณ ชื่อ อะไร;What is your daughter's name?
ผู้หญิง คน นี้ เป็น ใคร;Who is this woman?`, `
f;ผู้ชาย คน นี้ เป็น ใคร คะ;Who is this man?
m;ลุง ของ ผม ครับ;He is my uncle
f;ลุง ทำงาน อะไร คะ;What does your uncle do?
m;เป็น หมอ ครับ;He is a doctor
f;ลุง มี ลูก ไหม คะ;Does he have any children?
m;มี ลูกชาย หนึ่ง คน ครับ;He has one son`, `
m;วันนี้ คุณ จะ ไป ไหน ครับ;Where are you going today?
f;ไป บ้าน ยาย ค่ะ;To my grandma's house
m;ไป กับ ใคร ครับ;Who are you going with?
f;ไป กับ น้องสาว ค่ะ;With my younger sister
m;ยาย สบายดี ไหม ครับ;Is your grandma well?
f;สบายดี ค่ะ ขอบคุณ;She is fine, thank you`);

  theme("numbers2", ["Bigger numbers", "ตัวเลขที่มากขึ้น"], "💯", ["I can count past ten, say prices in the thousands, and say first, second and last.", "ฉันนับเลขมากกว่าสิบ บอกราคาหลักพัน และบอกลำดับได้"], `
ศูนย์;sǔun;zero;ซี-โร;0️⃣
สิบ|เอ็ด;sìp-èt;eleven;อี-เลฟ-เวิน
สิบ|สอง;sìp-sǎawng;twelve;ทเวลฟ์
ยี่|สิบ;yîi-sìp;twenty;ทเวน-ที
ยี่|สิบ|เอ็ด;yîi-sìp-èt;twenty-one;ทเวน-ที วัน
สาม|สิบ;sǎam-sìp;thirty;เธอร์-ที
ห้า|สิบ;hâa-sìp;fifty;ฟิฟ-ที
หมื่น;mùuen;ten thousand;เท็น เธา-ซันด์
แสน;sǎaen;hundred thousand;ฮัน-เดรด เธา-ซันด์
ล้าน;láan;million;มิล-เลียน
แรก;râaek;first;เฟิร์สท์;🥇
ที่|สอง;thîi-sǎawng;second (in order);เซค-เคินด์;🥈
สุด|ท้าย;sùt-tháai;last;แลสท์;🏁
ทั้ง|หมด;tháng-mòt;all / in total;ออล;🧮
ครั้ง;khráng;time (occasion);ไทม์
บวก;bùuak;plus;พลัส;➕
ลบ;lóp;minus / delete;ไม-นัส;➖
เท่า|กับ;thâo-gàp;equals;อี-เควิลส์;🟰
คู่;khûu;pair;แพร์;👯
โหล;lǒo;dozen;ดัซ-เซิน;🥚`, `
อัน นี้ ยี่สิบ บาท;This one is twenty baht
รองเท้า คู่ นี้ ห้าสิบ บาท;This pair of shoes is fifty baht
ผม เคย มา สอง ครั้ง;I have come here twice
ทั้งหมด เท่าไหร่ คะ;How much is it in total?
เจ็ด บวก สี่ เท่ากับ สิบเอ็ด;Seven plus four equals eleven
สิบสอง ลบ สอง เท่ากับ สิบ;Twelve minus two equals ten
รถ คัน นี้ ราคา สาม แสน บาท;This car costs three hundred thousand baht
ขอ ไข่ หนึ่ง โหล;A dozen eggs, please
วันนี้ เป็น วัน สุดท้าย;Today is the last day`, `
f;มะม่วง ทั้งหมด เท่าไหร่ คะ;How much are all the mangoes?
m;สาม ร้อย ห้าสิบ บาท ครับ;Three hundred fifty baht
f;ลด หน่อย ได้ ไหม คะ;Can you lower the price a little?
m;สาม ร้อย ครับ;Three hundred
f;ได้ ค่ะ เอา ทั้งหมด;Okay. I will take them all
m;ขอบคุณ ครับ;Thank you`, `
m;คุณ มา เมือง ไทย กี่ ครั้ง แล้ว ครับ;How many times have you been to Thailand?
f;ครั้ง นี้ เป็น ครั้ง ที่สอง ค่ะ;This is the second time
m;ครั้ง แรก มา เมื่อไหร่ ครับ;When was the first time?
f;สอง ปี ก่อน ค่ะ;Two years ago
m;ชอบ ไหม ครับ;Do you like it?
f;ชอบ มาก ค่ะ;I like it very much`);

  theme("fruitveg", ["Fruit and vegetables", "ผักและผลไม้"], "🍉", ["I can name fruit and vegetables and buy them at a market.", "ฉันบอกชื่อผักและผลไม้และซื้อที่ตลาดได้"], `
แตง|โม;dtaaeng-moo;watermelon;วอ-เดอร์-เมล-เลิน;🍉
สับ|ปะ|รด;sàp-bpà-rót;pineapple;ไพน์-แอพ-เพิล;🍍
มะ|ละ|กอ;má-lá-gaaw;papaya;พะ-ไพ-ยา;🧡
มะ|พร้าว;má-phráao;coconut;โค-โค-นัท;🥥
ทุ|เรียน;thú-riian;durian;ดู-เรียน;🌵
มัง|คุด;mang-khút;mangosteen;แมง-โก-สทีน;🟣
อ|งุ่น^;à-ngùn;grape;เกรพ;🍇
ฝ|รั่ง^;fà-ràng;guava;กวา-วา;🍈
มะ|นาว;má-naao;lime;ไลม์;🍋
ลิ้น|จี่;lín-jìi;lychee;ลี-ชี;🔴
มะ|เขือ|เทศ;má-khǔuea-thêet;tomato;ทะ-เม-โท;🍅
แตง|กวา;dtaaeng-gwaa;cucumber;คิว-คัม-เบอร์;🥒
ข้าว|โพด;khâao-phôot;corn;คอร์น;🌽
หัว|หอม;hǔua-hǎawm;onion;อัน-เยิน;🧅
แคร์|รอต;khaae-ràawt;carrot;แค-เริท;🥕;แค|หรอด
มัน|ฝรั่ง;man-fà-ràng;potato;โพ-เท-โท;🥔;มัน|ฝะ|หรั่ง
เห็ด;hèt;mushroom;มัช-รูม;🍄
ถั่ว;thùua;bean / nut;บีน;🥜
ผัก|บุ้ง;phàk-bûng;morning glory (a vegetable);มอร์-นิง กลอ-รี;🥬
สุก;sùk;ripe / cooked;ไรพ์;🍌`, `
แตงโม นี้ หวาน มาก;This watermelon is very sweet
มะพร้าว ราคา เท่าไหร่;How much is the coconut?
ฉัน ชอบ สับปะรด;I like pineapple
มะม่วง ยัง ไม่ สุก;The mango is not ripe yet
แม่ ซื้อ มะเขือเทศ ที่ ตลาด;Mother buys tomatoes at the market
ผม ไม่ กิน เห็ด;I do not eat mushrooms
ทุเรียน แพง แต่ อร่อย;Durian is expensive but delicious
ใส่ มะนาว ด้วย;Put in some lime too
ผัก ที่ ร้าน นี้ สด มาก;The vegetables at this store are very fresh`, `
f;วันนี้ มี อะไร สด คะ;What is fresh today?
m;มี แตงโม กับ องุ่น ครับ;There are watermelons and grapes
f;แตงโม หวาน ไหม คะ;Is the watermelon sweet?
m;หวาน มาก ครับ;Very sweet
f;ขอ หนึ่ง ลูก ค่ะ;One, please
m;ห้าสิบ บาท ครับ;Fifty baht`, `
m;คุณ เคย กิน ทุเรียน ไหม ครับ;Have you ever eaten durian?
f;ยัง ไม่ เคย ค่ะ อร่อย ไหม คะ;Not yet. Is it good?
m;ผม ชอบ มาก ครับ;I like it a lot
f;แต่ ราคา แพง นะ คะ;But it is expensive
m;วันนี้ ลด ราคา ครับ;The price is lower today
f;เรา ไป ซื้อ กัน ค่ะ;Let's go buy some`);

  theme("kitchen", ["In the kitchen", "ในครัว"], "🍳", ["I can name what is in a kitchen and say how food is cooked.", "ฉันบอกชื่อของในครัวและวิธีทำอาหารได้"], `
ครัว;khruua;kitchen;คิท-เชิน;🍳
มีด;mîit;knife;ไนฟ์;🔪
ส้อม;sâwm;fork;ฟอร์ค;🍴
ตะ|เกียบ;dtà-gìiap;chopsticks;ชอพ-สติคส์;🥢
หม้อ;mâaw;pot;พอท;🍲
กระ|ทะ;grà-thá;pan / wok;แพน;🥘
ตู้|เย็น;dtûu-yen;refrigerator;รี-ฟริ-เจอ-เร-เทอร์;🧊
เตา;dtao;stove;สโทฟ;🔥
ขวด;khùuat;bottle;บอท-เทิล;🍾
น้ำ|ตาล;nám-dtaan;sugar;ชู-เกอร์;🍬
เกลือ;gluuea;salt;ซอลท์;🧂
พริก;phrík;chili pepper;ชิล-ลี เพพ-เพอร์;🌶️
กระ|เทียม;grà-thiiam;garlic;กา-ลิค;🧄
น้ำ|ปลา;nám-bplaa;fish sauce;ฟิช ซอส;🐟
ทำ|อา|หาร;tham-aa-hǎan;cook;คุก;🧑‍🍳
ต้ม;dtôm;boil;บอยล์;♨️
ทอด;thâawt;deep-fry;ดีพ ฟราย;🍤
ผัด;phàt;stir-fry;สเตอร์ ฟราย;🥘
หั่น;hàn;slice;สไลซ์;🔪
ชิม;chim;taste (try food);เทสท์;👅`, `
แม่ ทำอาหาร ใน ครัว;Mother is cooking in the kitchen
น้ำ อยู่ ใน ตู้เย็น;The water is in the refrigerator
ใส่ เกลือ นิดหน่อย;Put in a little salt
ขอ ส้อม กับ ช้อน หน่อย;A fork and a spoon, please
หั่น กระเทียม ก่อน;Slice the garlic first
ต้ม ไข่ ห้า ใบ;Boil five eggs
มีด อยู่ บน โต๊ะ;The knife is on the table
ฉัน ชอบ ปลา ทอด;I like fried fish
ไม่ ใส่ น้ำตาล นะ;No sugar, please`, `
f;ทำ อะไร อยู่ คะ;What are you making?
m;ผัด ผัก ครับ;I am stir-frying vegetables
f;ใส่ พริก ไหม คะ;Are you putting in chili?
m;ใส่ นิดหน่อย ครับ;Just a little
f;ชิม ได้ ไหม คะ;Can I taste it?
m;ได้ ครับ อร่อย ไหม;Sure. Is it good?`, `
m;กระทะ อยู่ ที่ไหน ครับ;Where is the pan?
f;อยู่ บน เตา ค่ะ;It is on the stove
m;มี น้ำปลา ไหม ครับ;Do we have fish sauce?
f;ไม่ มี แล้ว ค่ะ;There is none left
m;ผม ไป ซื้อ ที่ ร้าน ครับ;I will go buy some at the store
f;ซื้อ น้ำตาล ด้วย นะ คะ;Buy some sugar too`);

  theme("town", ["Places in town", "สถานที่ในเมือง"], "🏙️", ["I can ask where the bank, the station or the library is.", "ฉันถามทางไปธนาคาร สถานี หรือห้องสมุดได้"], `
ธ|นา|คาร;thá-naa-khaan;bank;แบงค์;🏦
ไปรษณีย์;bprai-sà-nii;post office;โพสท์ ออฟ-ฟิศ;🏤;ไปร|สะ|นี
ส|ถา|นี;sà-thǎa-nii;station;สเต-ชัน;🚉
สถานีตำรวจ;sà-thǎa-nii-dtam-rùuat;police station;โพ-ลีซ สเต-ชัน;🚓;สะ|ถา|นี|ตำ|หรวด
สวนสาธารณะ;sǔuan-sǎa-thaa-rá-ná;park (public garden);พาร์ค;🏞️;สวน|สา|ทา|ระ|นะ
ห้อง|ส|มุด^;hâwng-sà-mùt;library;ไล-แบร-รี;📚
ร้าน|กา|แฟ;ráan-gaa-faae;coffee shop;คอฟ-ฟี่ ช็อป;☕
ร้าน|อา|หาร;ráan-aa-hǎan;restaurant;เรส-เทอ-รอนท์;🍽️
ห้าง;hâang;shopping mall;ช็อป-ปิง มอลล์;🏬
ป้าย|รถ|เมล์;bpâai-rót-mee;bus stop;บัส สต็อป;🚏
สะ|พาน;sà-phaan;bridge;บริดจ์;🌉
ตึก;dtùek;building;บิล-ดิง;🏢
พิพิธภัณฑ์;phí-phít-thá-phan;museum;มิว-ซี-เอิม;🏛️;พิ|พิด|ทะ|พัน
มหาวิทยาลัย;má-hǎa-wít-thá-yaa-lai;university;ยู-นิ-เวอร์-ซิ-ที;🎓;มะ|หา|วิด|ทะ|ยา|ลัย
ปั๊ม|น้ำ|มัน;bpám-nám-man;gas station;แก๊ส สเต-ชัน;⛽
แผน|ที่;phǎaen-thîi;map;แมพ;🗺️
ตรง|ข้าม;dtrong-khâam;across from;อะ-ครอส ฟรอม;↔️
ข้าง;khâang;beside;บี-ไซด์;👉
มุม;mum;corner;คอร์-เนอร์;📐
หมู่|บ้าน;mùu-bâan;village;วิล-เลจ;🏘️`, `
ธนาคาร อยู่ ข้าง ไปรษณีย์;The bank is beside the post office
สถานี อยู่ ไกล ไหม;Is the station far?
ห้องสมุด ปิด ห้า โมง เย็น;The library closes at five in the evening
ร้านกาแฟ อยู่ ตรงข้าม โรงเรียน;The coffee shop is across from the school
ผม เดิน ใน สวนสาธารณะ ทุก เช้า;I walk in the park every morning
พิพิธภัณฑ์ เปิด กี่ โมง;What time does the museum open?
เรา อยู่ ใน หมู่บ้าน เล็ก;We live in a small village
ตึก นี้ มี สิบสอง ชั้น;This building has twelve floors
พี่ เรียน ที่ มหาวิทยาลัย;My older sibling studies at a university`, `
f;ขอโทษ ค่ะ ธนาคาร อยู่ ที่ไหน คะ;Excuse me, where is the bank?
m;อยู่ ข้าง ห้าง ครับ;It is beside the mall
f;เดิน ไป ได้ ไหม คะ;Can I walk there?
m;ได้ ครับ ไม่ ไกล;Yes, it is not far
f;เลี้ยว ซ้าย ที่ มุม นี้ ไหม คะ;Do I turn left at this corner?
m;ใช่ ครับ;Yes`, `
m;พรุ่งนี้ ไป ไหน ดี ครับ;Where should we go tomorrow?
f;ไป พิพิธภัณฑ์ ไหม คะ;How about the museum?
m;ดี ครับ อยู่ ใกล้ สถานี ไหม;Good. Is it near the station?
f;ใกล้ ค่ะ ฉัน มี แผนที่;Yes, it is. I have a map
m;แล้ว ไป ร้านกาแฟ กัน นะ ครับ;Then let's go to a coffee shop
f;ได้ ค่ะ;Okay`);

  theme("routine", ["My day", "กิจวัตรประจำวัน"], "🪥", ["I can describe my day from waking up to going to bed.", "ฉันเล่ากิจวัตรตั้งแต่ตื่นนอนจนเข้านอนได้"], `
แปรง|ฟัน;bpraaeng-fan;brush your teeth;บรัช ยัวร์ ทีธ;🪥
ล้าง|หน้า;láang-nâa;wash your face;วอช ยัวร์ เฟซ;🧼
แต่ง|ตัว;dtàeng-dtuua;get dressed;เก็ท เดรสท์;👔
หวี|ผม;wǐi-phǒm;comb your hair;โคม ยัวร์ แฮร์;💇
อา|หาร|เช้า;aa-hǎan-cháao;breakfast;เบรค-เฟิสท์;🍳
อาหารกลางวัน;aa-hǎan-glaang-wan;lunch;ลันช์;🍱;อา|หาร|กลาง|วัน
อาหารเย็น;aa-hǎan-yen;dinner;ดิน-เนอร์;🍲;อา|หาร|เย็น
ออก;àawk;go out / leave;โก เอาท์;🚪
เข้า;khâo;go in / enter;โก อิน;🚪
ทุก|วัน;thúk-wan;every day;เอฟ-รี เดย์;📆
สาย;sǎai;late;เลท;⏰
ตรงเวลา;dtrong-wee-laa;on time;ออน ไทม์;✅;ตรง|เว|ลา
นา|ที;naa-thii;minute;มิ-นิท;⏱️
นาฬิกา;naa-lí-gaa;clock / watch;คล็อก;⌚;นา|ลิ|กา
บ่าย;bàai;afternoon;แอฟ-เทอร์-นูน;🌤️
ทุ่ม;thûm;o'clock in the evening (counted from 7 p.m.);พี-เอ็ม;🌙
กลาง|คืน;glaang-khuuen;nighttime;ไนท์-ไทม์;🌃
เที่ยง|คืน;thîiang-khuuen;midnight;มิด-ไนท์;🕛
ส|บู่;sà-bùu;soap;โซพ;🧼
ผ้า|เช็ด|ตัว;phâa-chét-dtuua;towel;ทาว-เวิล;🧖
ยา|สี|ฟัน;yaa-sǐi-fan;toothpaste;ทูธ-เพสท์;🪥`, `
ผม ตื่น หก โมง เช้า;I wake up at six in the morning
ฉัน แปรงฟัน แล้ว ล้างหน้า;I brush my teeth and then wash my face
เรา กิน อาหารเช้า ด้วย กัน;We eat breakfast together
เขา ออก จาก บ้าน เจ็ด โมง;He leaves home at seven
วันนี้ ฉัน มา สาย;I came late today
รถไฟ มา ตรงเวลา;The train came on time
พ่อ กลับ บ้าน สอง ทุ่ม;Father gets home at eight in the evening
ฉัน นอน ตอน เที่ยงคืน;I go to sleep at midnight
รอ สิบ นาที ได้ ไหม;Can you wait ten minutes?`, `
f;คุณ ตื่น กี่ โมง คะ;What time do you wake up?
m;หก โมง เช้า ครับ;At six in the morning
f;ตื่น แล้ว ทำ อะไร คะ;What do you do after you wake up?
m;อาบน้ำ แล้ว แต่งตัว ครับ;I take a shower and get dressed
f;กิน อาหารเช้า ไหม คะ;Do you eat breakfast?
m;กิน ทุกวัน ครับ;Yes, every day`, `
m;ขอโทษ ครับ ผม มา สาย;Sorry I am late
f;ไม่เป็นไร ค่ะ;Never mind
m;รอ นาน ไหม ครับ;Did you wait long?
f;แค่ ห้า นาที ค่ะ;Only five minutes
m;ไป กิน อาหารกลางวัน กัน ครับ;Let's go have lunch
f;ไป ค่ะ หิว แล้ว;Let's go. I am hungry`);

  theme("dates", ["Days and months", "วันและเดือน"], "📅", ["I can say the days, the months, and when my birthday is.", "ฉันบอกวัน เดือน และวันเกิดของฉันได้"], `
วัน|จันทร์;wan-jan;Monday;มัน-เดย์;;วัน|จัน
วัน|อัง|คาร;wan-ang-khaan;Tuesday;ทูซ-เดย์
วัน|พุธ;wan-phút;Wednesday;เวนซ์-เดย์
วันพฤหัส;wan-phá-rúe-hàt;Thursday;เธิร์ซ-เดย์;;วัน|พะ|รึ|หัด
วันศุกร์;wan-sùk;Friday;ฟราย-เดย์;;วัน|สุก
วัน|เสาร์;wan-sǎo;Saturday;แซท-เทอร์-เดย์
วัน|อา|ทิตย์;wan-aa-thít;Sunday;ซัน-เดย์
สัป|ดาห์;sàp-daa;week;วีค;🗓️
เกิด;gòoet;be born;บี บอร์น;👶
วัน|เกิด;wan-gòoet;birthday;เบิร์ธ-เดย์;🎂
วัน|หยุด;wan-yùt;day off / holiday;เดย์ ออฟ;🏖️
มกราคม;má-gà-raa-khom;January;แจน-ยู-แอ-รี;;มะ|กะ|รา|คม
กุม|ภา|พันธ์;gum-phaa-phan;February;เฟบ-ยู-แอ-รี
มี|นา|คม;mii-naa-khom;March;มาร์ช
เม|ษา|ยน;mee-sǎa-yon;April;เอ-พริล
พฤษภาคม;phrúet-sà-phaa-khom;May;เมย์;;พรึด|สะ|พา|คม
มิ|ถุ|นา|ยน;mí-thù-naa-yon;June;จูน
กรกฎาคม;gà-rá-gà-daa-khom;July;จู-ลาย;;กะ|ระ|กะ|ดา|คม
สิง|หา|คม;sǐng-hǎa-khom;August;ออ-เกิสท์
กัน|ยา|ยน;gan-yaa-yon;September;เซพ-เทม-เบอร์
ตุ|ลา|คม;dtù-laa-khom;October;ออค-โท-เบอร์
พฤศจิกายน;phrúet-sà-jì-gaa-yon;November;โน-เวม-เบอร์;;พรึด|สะ|จิ|กา|ยน
ธัน|วา|คม;than-waa-khom;December;ดี-เซม-เบอร์`, `
วันนี้ วัน อะไร;What day is it today?
วันนี้ วันจันทร์;Today is Monday
พรุ่งนี้ เป็น วันหยุด;Tomorrow is a day off
วันเกิด ของ คุณ เดือน อะไร;What month is your birthday?
ผม เกิด เดือน เมษายน;I was born in April
ฉัน เรียน ภาษา ไทย ทุก วันพุธ;I study Thai every Wednesday
เรา จะ ไป ทะเล วันเสาร์;We will go to the beach on Saturday
เดือน ธันวาคม อากาศ เย็น;In December the weather is cool
หนึ่ง สัปดาห์ มี เจ็ด วัน;There are seven days in a week`, `
f;วันเกิด ของ คุณ เมื่อไหร่ คะ;When is your birthday?
m;วัน ที่ สิบ เดือน มีนาคม ครับ;March tenth
f;วันอาทิตย์ นี้ ใช่ ไหม คะ;It is this Sunday, right?
m;ใช่ ครับ มา กิน ข้าว กัน นะ;Yes. Come eat with us
f;ไป ค่ะ กี่ โมง คะ;I will. What time?
m;หก โมง เย็น ครับ;Six in the evening`, `
m;วันศุกร์ คุณ ว่าง ไหม ครับ;Are you free on Friday?
f;ไม่ ว่าง ค่ะ ต้อง ทำงาน;No, I have to work
m;วันเสาร์ ล่ะ ครับ;How about Saturday?
f;วันเสาร์ ว่าง ค่ะ;Saturday I am free
m;ไป ดู หนัง กัน ไหม ครับ;Do you want to go see a movie?
f;ไป ค่ะ อยาก ดู มาก;Yes, I would love to`);

  theme("countries", ["Countries and people", "ประเทศและผู้คน"], "🌏", ["I can say where I come from and which languages I speak.", "ฉันบอกได้ว่ามาจากประเทศไหนและพูดภาษาอะไร"], `
อ|เม|ริ|กา;à-mee-rí-gaa;America;อะ-เม-ริ-กา;🇺🇸
ญี่|ปุ่น;yîi-bpùn;Japan;เจอ-แพน;🇯🇵
จีน;jiin;China;ไช-นา;🇨🇳
เกา|หลี;gao-lǐi;Korea;เคอ-รี-อา;🇰🇷
อิน|เดีย;in-diia;India;อิน-ดี-อา;🇮🇳
ลาว;laao;Laos;ลาวส์;🇱🇦
เวียด|นาม;wîiat-naam;Vietnam;เวียท-นาม;🇻🇳
ออสเตรเลีย;àawt-sà-dtree-liia;Australia;ออส-เทร-เลีย;🇦🇺;ออด|สะ|เตร|เลีย
ฝรั่งเศส;fà-ràng-sèet;France;แฟรนซ์;🇫🇷;ฝะ|หรั่ง|เสด
เยอรมัน;yooe-rá-man;German;เจอร์-แมน;🇩🇪;เยอ|ระ|มัน
กรุง|เทพ;grung-thêep;Bangkok;แบง-ค็อก;🌆
คน|ไทย;khon-thai;Thai person;ไทย เพอร์-ซัน;🧑
ชาวต่างชาติ;chaao-dtàang-châat;foreigner;ฟอ-เรน-เนอร์;🧳;ชาว|ต่าง|ชาด
โลก;lôok;world;เวิร์ลด์;🌍
ธง;thong;flag;แฟลก;🚩`, `
ผม มา จาก อเมริกา;I come from America
คุณ มา จาก ประเทศ อะไร;What country are you from?
เขา เป็น คนไทย;He is Thai
ฉัน พูด ภาษา ญี่ปุ่น ได้;I can speak Japanese
เรา อยู่ ที่ กรุงเทพ;We live in Bangkok
อาหาร จีน อร่อย;Chinese food is delicious
ลาว อยู่ ใกล้ ไทย;Laos is near Thailand
ฉัน อยาก ไป เที่ยว เวียดนาม;I want to travel to Vietnam
ธง ไทย มี สาม สี;The Thai flag has three colors`, `
f;คุณ มา จาก ไหน คะ;Where are you from?
m;มา จาก อเมริกา ครับ แล้ว คุณ ล่ะ;From America. And you?
f;ฉัน เป็น คนไทย ค่ะ;I am Thai
m;อยู่ กรุงเทพ ไหม ครับ;Do you live in Bangkok?
f;ใช่ ค่ะ คุณ พูด ไทย เก่ง มาก;Yes. You speak Thai very well
m;ขอบคุณ ครับ พูด ได้ นิดหน่อย;Thank you. I only speak a little`, `
m;คุณ เคย ไป เที่ยว ประเทศ อื่น ไหม ครับ;Have you ever traveled to another country?
f;เคย ไป ญี่ปุ่น ค่ะ;I have been to Japan
m;ชอบ ไหม ครับ;Did you like it?
f;ชอบ มาก ค่ะ อาหาร อร่อย;I liked it a lot. The food was delicious
m;ผม อยาก ไป เกาหลี ครับ;I want to go to Korea
f;ไป ด้วย กัน นะ คะ;Let's go together`);
})(typeof window !== "undefined" ? window : globalThis);
