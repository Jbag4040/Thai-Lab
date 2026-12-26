/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A sixth round, again chosen by frequency: words from the two thousand most common in Thai (Thai National Corpus and
 * Thai Textbook Corpus, by way of PyThaiNLP) that no lesson taught yet. Three themes for A2, five for B1. The sentences
 * reuse on purpose the words that the rest of the course hardly repeats.
 * Formats are described in bank4.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  const theme = g.addTheme;

  /* ── A2 ── */
  theme("speak3", ["How people really talk", "ภาษาพูดในชีวิตจริง"], "💬", ["I can follow the small words that make casual Thai sound natural.", "ฉันบอกความถี่ ปริมาณ และพูดถึงคนอื่นแบบเป็นกันเองได้"], `
ยัง|ไง;yang-ngai;how (casual);ฮาว ... แดน;🤷
เหรอ;rǒoe;oh, really? (casual particle);
เปล่า;bplàao;no, that's not it (particle);
หรอก;ràawk;not really (softening particle);
เถอะ;thòe;let's / go ahead (particle);
งั้น;ngán;in that case;อิน แดท เคส;👉
สัก;sàk;about, before a number (particle);
ไม่|ค่อย;mâi-khâwy;not very;น็อท เวรี;🤏
ค่อน|ข้าง;khâwn-khâang;quite / rather;ไควท์
ปกติ;bpà-gà-dtì;normally;นอร์-มัล-ลี;🔁;ปะ|กะ|ติ
ทราบ;sâap;know (polite);บี อะ-แวร์;;ซาบ
ดิ|ฉัน;dì-chǎn;I (formal, a woman speaking, particle);
แถว;thǎaeo;row / area nearby;โรว์
กลับ|บ้าน;glàp-bâan;go home;โก โฮม;🏠
ทั่ว|ไป;thûua-bpai;general;เจ-เนอ-รัล
เล็ก|น้อย;lék-náawy;slightly;สไลท์-ลี
พวก|เรา;phûuak-rao;us all;อัส ออล;👨‍👩‍👧
พวก|เขา;phûuak-khǎo;they;เดย์;👥`, `
ปกติ คุณ ตื่น กี่ โมง;What time do you normally wake up?
อาหาร ค่อนข้าง เผ็ด;The food is quite spicy
วันนี้ ผม ไม่ค่อย สบาย;I am not feeling very well today
งั้น พวกเรา กลับบ้าน เถอะ;In that case, let's all go home
แถว นี้ มี ร้านยา ไหม;Is there a pharmacy around here?
พวกเขา เป็น ญาติ ของ ป้า;They are my aunt's relatives
รอ สัก ห้า นาที นะ;Wait about five minutes, okay?
ทำ ยังไง ดี;What should I do?
น้า ไม่ โกรธ หรอก;My aunt is not really angry
ปวด คอ เล็กน้อย;My neck hurts slightly`, `
f;เป็น ยังไง บ้าง;How is it going?
m;ไม่ค่อย ดี ปวด ไหล่;Not very well. My shoulder hurts
f;เหรอ ไป หา หมอ หรือ ยัง;Oh really? Have you seen a doctor yet?
m;ยัง ไม่ เป็น อะไร มาก หรอก;Not yet. It is not that serious
f;งั้น กลับบ้าน พัก เถอะ;In that case, go home and rest
m;ได้ ขอ นั่ง สัก สิบ นาที ก่อน;Okay. Let me sit for about ten minutes first`, `
m;ขอโทษ ครับ ทราบ ไหม ว่า สถานีตำรวจ อยู่ ที่ไหน;Excuse me, do you know where the police station is?
f;อยู่ แถว สะพาน ค่ะ;It is near the bridge
m;ไกล ไหม ครับ;Is it far?
f;ค่อนข้าง ไกล ค่ะ ปกติ ดิฉัน ไป รถเมล์;Quite far. I normally go by bus
m;ป้ายรถเมล์ อยู่ ที่ไหน ครับ;Where is the bus stop?
f;อยู่ ตรงข้าม ปั๊มน้ำมัน ค่ะ;It is across from the gas station`);

  theme("move3", ["Everyday actions", "การกระทำในชีวิตประจำวัน"], "🚶", ["I can say where people take things and what they do with them.", "ฉันบอกได้ว่าคนอื่นทำอะไรกับสิ่งของต่าง ๆ"], `
พา;phaa;take (a person) along;เทค อะ-ลอง;🧑‍🤝‍🧑
ถือ;thǔue;carry in the hand;แค-รี;🛍️
ติด;dtìt;be stuck;บี สตัค;🧲
ผ่าน;phàan;pass / go past;แพส;🛤️
แยก;yâaek;separate;เซ-พา-เรท;🔀
เหลือ;lǔuea;be left over;บี เลฟท์;🍰
ขาด;khàat;be missing / lack;แลค;🧩
เลิก;lôoek;quit / stop doing;ควิท;🛑
ตั้ง;dtâng;set up;เซ็ท อัพ;🏕️
คอย;khaawy;wait for;เวท ฟอร์;⌛
นับ;náp;count;เคานท์;🔢
หัน;hǎn;turn to face;เทิร์น เฟส;↩️
ชี้;chíi;point at;พอยท์ แอท;👉
ไหล;lǎi;flow;โฟลว์;💧
บิน;bin;fly;ฟลาย;🕊️
ปลูก;bplùuk;plant (a tree);แพลนท์;🌱
สวม;sǔuam;put on (formal);พุท ออน;🧤
แอบ;àaep;do in secret;ดู อิน ซี-เคร็ท;🤫
หาย|ใจ;hǎai-jai;breathe;บรีธ;🌬️`, `
พ่อ พา หลาน ไป ดู ม้า;Dad takes his grandchild to see the horses
นก บิน ผ่าน หน้าต่าง;A bird flies past the window
ใน หม้อ เหลือ แกง นิดหน่อย;There is a little curry left in the pot
แม่ ปลูก ข้าวโพด กับ ถั่ว;Mom grows corn and beans
เขา เลิก ดื่ม กาแฟ แล้ว;He has quit drinking coffee
แม่น้ำ ไหล ผ่าน เมือง;The river flows through the city
หายใจ ช้าช้า;Breathe slowly
แยก ขวด ออก จาก ขยะ;Separate the bottles from the trash
เด็ก แอบ กิน ขนม ใน ครัว;The child secretly eats snacks in the kitchen
รถ ติด อยู่ บน สะพาน;The car is stuck on the bridge`, `
f;ถือ อะไร มา คะ;What are you carrying?
m;มันฝรั่ง กับ หัวหอม ครับ;Potatoes and onions
f;ขาด อะไร อีก ไหม;Is anything else missing?
m;ขาด แคร์รอต กับ เห็ด ครับ;We are missing carrots and mushrooms
f;ใน ตู้เย็น ยัง เหลือ อยู่ ค่ะ;There are still some left in the fridge
m;ดี ครับ งั้น เริ่ม ทำอาหาร เถอะ;Good. Then let's start cooking`, `
m;เห็น นก ไหม อยู่ บน กำแพง;Do you see the bird? It is on the wall
f;ไม่ เห็น ชี้ ให้ ดู หน่อย;No. Point it out to me
m;หัน ไป ทาง ขวา;Turn to the right
f;เห็น แล้ว มัน บิน ไป แล้ว;I see it. Oh, it has flown away
m;คอย สักครู่ มัน จะ กลับ มา;Wait a moment. It will come back
f;ได้ ฉัน จะ นับ นก ใน สวน;Okay. I will count the birds in the garden`);

  theme("thing3", ["Sounds, light and small things", "เสียง แสง และสิ่งของ"], "🎶", ["I can describe what I see, hear and smell, and talk about materials.", "ฉันบอกได้ว่าเห็น ได้ยิน และได้กลิ่นอะไร"], `
เสียง;sǐiang;sound;เซานด์;🔊
แสง;sǎaeng;light (that you see);ไลท์;💡
กลิ่น;glìn;smell;สเมลล์;👃
ภาพ;phâap;picture / image;พิค-เจอร์;🖼️
กระ|ดาษ;grà-dàat;paper;เพ-เพอร์;📄
ไม้;máai;wood / stick;วูด;🪵
เส้น;sên;line / strand;ไลน์;〰️
แผ่น;phàaen;sheet (of something flat);ชีท;📃
ชิ้น;chín;piece;พีซ;🧩
ดอก;dàawk;classifier: flowers, keys;
เสื้อ|ผ้า;sûuea-phâa;clothes;โคลซ;👚
เครื่อง;khrûueang;machine;มะ-ชีน;⚙️
ดน|ตรี;don-dtrii;music;มิว-สิค;🎵
ละ|คร;lá-khaawn;TV drama / play;ดรา-มา;🎭;ละ|คอน
นิ|ทาน;ní-thaan;folk tale;โฟล์ค เทล;📚
ร่าง|กาย;râang-gaai;body;บอ-ดี;🧍
ส|มอง;sà-mǎawng;brain;เบรน;🧠;สะ|หมอง
จุด;jùt;dot / point;ดอท;⚫
ทอง;thaawng;gold;โกลด์;🥇
ผี;phǐi;ghost;โกสท์;👻
กล่อง;glàawng;box;บ็อกซ์;📦`, `
ได้ยิน เสียง ฟ้าร้อง ไหม;Do you hear the sound of thunder?
แสง จาก ดาว สวย มาก;The light from the stars is very beautiful
ดอกไม้ นี้ ไม่ มี กลิ่น;This flower has no smell
ขอ กระดาษ สอง แผ่น;Two sheets of paper, please
โต๊ะ กลม ตัว นี้ ทำ จาก ไม้;This round table is made of wood
กิน เค้ก อีก ชิ้น ไหม;Would you like another piece of cake?
ยาย เล่า นิทาน เรื่อง ผี;Grandma tells a ghost story
แหวน ทอง กับ สร้อยคอ;A gold ring and a necklace
เสื้อผ้า ใน ตู้เสื้อผ้า เก่า มาก;The clothes in the closet are very old
ดนตรี ดี สำหรับ สมอง;Music is good for the brain`, `
f;ได้ยิน เสียง อะไร ไหม;Do you hear something?
m;เสียง ลม เท่านั้น ไม่ มี อะไร หรอก;Only the wind. It is nothing
f;ฉัน เห็น แสง ใน สวน ด้วย;I also see a light in the garden
m;ผี หรือ เปล่า;Is it a ghost?
f;อย่า พูด เล่น ฉัน กลัว;Do not joke. I am scared
m;แมว กับ พระจันทร์ เท่านั้น;It is only the cat and the moon`, `
m;คุณ ชอบ ดู ละคร ไหม ครับ;Do you like watching TV dramas?
f;ชอบ ค่ะ นักแสดง คน นี้ หล่อ มาก;Yes. This actor is very handsome
m;เรื่อง นี้ เกี่ยวกับ อะไร ครับ;What is this one about?
f;เรื่อง ทหาร กับ แม่ค้า ค่ะ;A soldier and a market seller
m;ดนตรี ใน เรื่อง ก็ ดี นะ;The music in it is good too
f;ใช่ ค่ะ ภาพ ก็ สวย;Yes, and the pictures are beautiful`);

  /* ── B1 ── */
  theme("people3", ["People and groups", "ผู้คนและกลุ่มคน"], "👥", ["I can talk about groups, leaders and what people are good at.", "ฉันพูดถึงกลุ่มคน ผู้นำ และความสามารถของคนได้"], `
สาว;sǎao;young woman;ยัง วู-เมิน;👩
ชาย;chaai;male;เมล;♂️
หญิง;yǐng;female;ฟี-เมล;♀️
ม|นุษย์;má-nút;human being;ฮิว-เมิน บี-อิง;🧑;มะ|นุด
ตัว|เอง;dtuua-eeng;oneself;วัน-เซลฟ์;🪞
กลุ่ม;glùm;group;กรุ๊ป;👨‍👩‍👧‍👦
ส|มา|ชิก;sà-maa-chík;member;เมม-เบอร์;🎫;สะ|มา|ชิก
ผู้|นำ;phûu-nam;leader;ลี-เดอร์;🧭
เจ้า|หน้า|ที่;jâo-nâa-thîi;official / officer;ออฟ-ฟิเซอร์;👮
ประ|ธาน;bprà-thaan;chairperson;แชร์-เพอร์-เซิน;🪑
วัย;wai;age group / stage of life;เอจ กรุ๊ป;🎂
ชาติ;châat;nation;เน-เชิน;🏳️;ชาด
ผู้|คน;phûu-khon;crowds of people;คราวดส์;🚶‍♀️
พี่|น้อง;phîi-náawng;siblings;ซิบ-ลิงส์;👫
เรื่อง|ราว;rûueang-raao;story / matter;สตอ-รี;📖
ความ|สา|มารถ;khwaam-sǎa-mâat;ability;อะ-บิล-ลิ-ที;💪;ความ|สา|มาด
นิ|ยม;ní-yom;popular;พอพ-พิว-ลาร์;🔥
ส|นิท;sà-nìt;close (friends);โคลส;🤞;ส|นิท^
เคา|รพ;khao-róp;respect;รี-สเปคท์;🙇;เคา|รบ
ฝี|มือ;fǐi-muue;skill / craftsmanship;สกิล;🧵`, `
สมาชิก ใน กลุ่ม มี สิบสอง คน;There are twelve members in the group
พวกเขา เป็น เพื่อน สนิท;They are close friends
ผู้นำ ที่ ดี ฟัง ผู้คน;A good leader listens to people
เด็ก ไทย เคารพ ปู่ ย่า;Thai children respect their grandparents
กีฬา นี้ เป็น ที่ นิยม ใน เยอรมัน;This sport is popular in Germany
ผม มี พี่น้อง สี่ คน;I have four siblings
เชื่อ ใน ตัวเอง;Believe in yourself
คน วัย หนุ่ม มัก มั่นใจ;Young people are often confident
เจ้าหน้าที่ ช่วย ชาวต่างชาติ;The officer helps the foreigner
อา ทำ โซฟา ตัว นี้ ฝีมือ ดี มาก;My uncle made this sofa. He is very skilled`, `
f;คุณ เป็น สมาชิก กลุ่ม อะไร คะ;What group are you a member of?
m;กลุ่ม เต้น ของ ชุมชน ครับ;The community dance group
f;มี สมาชิก กี่ คน คะ;How many members are there?
m;สิบเอ็ด คน ครับ เรา สนิท กัน มาก;Eleven. We are very close
f;ใคร เป็น ผู้นำ คะ;Who is the leader?
m;ป้า ของ ผม ครับ อายุ ห้าสิบ แต่ เต้น เก่ง;My aunt. She is fifty but dances well`, `
m;ภาพ นี้ ฝีมือ ใคร ครับ;Who made this picture?
f;น้องสาว ของ ดิฉัน ค่ะ;My younger sister
m;เธอ มี ความสามารถ มาก ครับ;She has a lot of ability
f;ขอบคุณ ค่ะ เธอ เรียน เอง ทั้งหมด;Thank you. She learned it all by herself
m;เธอ ควร แสดง ที่ พิพิธภัณฑ์;She should show it at the museum
f;ดิฉัน จะ บอก เธอ ค่ะ;I will tell her`);

  theme("think3", ["Thinking it through", "คิดให้รอบคอบ"], "🧠", ["I can compare, check, suggest and sum things up.", "ฉันเปรียบเทียบ ตรวจสอบ เสนอ และสรุปได้"], `
เรียน|รู้;riian-rúu;learn;เลิร์น;🌱
ศึก|ษา;sùek-sǎa;study in depth;สตัด-ดี อิน เดพธ์;🔬;สึก|สา
สัง|เกต;sǎng-gèet;notice;โน-ทิส;👁️;สัง|เกด
นึก;núek;think of / recall;ธิงค์ ออฟ;💭
เส|นอ;sà-nǒoe;propose;พรอ-โพส;🙋;สะ|เหนอ
ยอม|รับ;yaawm-ráp;accept / admit;แอค-เซ็พท์;🤝
แก้|ไข;gâae-khǎi;correct (a mistake);คอร์-เร็คท์;✏️
ตรวจ|สอบ;dtrùuat-sàawp;check / inspect;อิน-สเปคท์;🔎
เปรียบ|เทียบ;bprìiap-thîiap;compare;คอม-แพร์;⚖️
ประ|โยชน์;bprà-yòot;benefit;เบ-เน-ฟิท;🎁;ประ|โหยด
ตำ|แหน่ง;dtam-nàaeng;position;โพ-ซิ-เชิน;📍;ตำ|แหน่ง
ถูก|ต้อง;thùuk-dtâawng;accurate;แอค-คิว-เรท;✅
ชัด|เจน;chát-jeen;easy to understand;อี-ซี ทู อัน-เดอร์-สแตนด์;🔆
เหมาะ|สม;màw-sǒm;appropriate;อะ-โพร-พรี-เอท;👌
เปลี่ยน|แปลง;bplìian-bplaaeng;change (over time);เชนจ์;🔄
สรุป;sà-rùp;sum up;ซัม อัพ;📝;สะ|หรุบ
ความ|สำ|คัญ;khwaam-sǎm-khan;importance;อิม-พอร์-เทินส์;❗
ราย|ละ|เอียด;raai-lá-ìiat;detail;ดี-เทล;🔍`, `
เรา เรียนรู้ จาก ประสบการณ์;We learn from experience
ตรวจสอบ ข้อมูล ก่อน ส่ง รายงาน;Check the information before sending the report
หัวหน้า ยอมรับ แผน ใหม่;The boss accepted the new plan
เปรียบเทียบ ราคา กับ คุณภาพ;Compare the price with the quality
ผม นึก ชื่อ นักแสดง ไม่ ออก;I cannot recall the actor's name
ช่วย แก้ไข ประโยค นี้ หน่อย;Please correct this sentence
คำตอบ ของ นักศึกษา ถูกต้อง;The student's answer is accurate
สรุป ว่า โครงการ สำเร็จ;In sum, the project succeeded
ขอ รายละเอียด อีก ได้ ไหม;Could I have more detail?
โลก เปลี่ยนแปลง ตลอด เวลา;The world changes all the time`, `
f;คุณ คิด อย่างไร กับ โครงการ นี้ คะ;What do you think about this project?
m;มี ประโยชน์ มาก ครับ แต่ รายละเอียด ยัง ไม่ ชัดเจน;Very useful, but the details are not clear yet
f;ดิฉัน จะ แก้ไข วันนี้ ค่ะ;I will correct that today
m;ลอง เปรียบเทียบ กับ แผน เก่า ด้วย ครับ;Try comparing it with the old plan too
f;ได้ ค่ะ แล้ว จะ สรุป ให้;Okay. Then I will sum it up for you
m;ดี ครับ ส่ง ที่ สำนักงาน พรุ่งนี้;Good. Send it to the office tomorrow`, `
m;ผม อยาก เสนอ วิธี ใหม่ ครับ;I would like to propose a new way
f;เชิญ ค่ะ;Please go ahead
m;เรา ควร เรียนรู้ จาก ลูกค้า ก่อน;We should learn from the customers first
f;เหมาะสม ค่ะ ต้อง ใช้ เวลา นาน ไหม;That is appropriate. Will it take long?
m;ประมาณ สอง สัปดาห์ ครับ;About two weeks
f;ตกลง ค่ะ ความสำคัญ อยู่ ที่ ข้อมูล;Agreed. The importance lies in the information`);

  theme("place3", ["Places and surroundings", "สถานที่และสิ่งรอบตัว"], "🗺️", ["I can describe a place, what surrounds it and what happens there.", "ฉันบรรยายสถานที่ บริเวณ และกิจกรรมได้"], `
ส|ถาน|ที่;sà-thǎan-thîi;place;เพลส;📍
ที่|อยู่;thîi-yùu;address;แอด-เดรส;🏷️
บริ|เวณ;baaw-rí-ween;surrounding area;เซอ-ราวน์-ดิง แอ-เรีย;🔲;บอ|ริ|เวน
อา|คาร;aa-khaan;building (formal);บิล-ดิง;🏢;อา|คาน
ริม;rim;edge / side;เอจ;🏞️
นอก;nâawk;outside of;เอาท์-ไซด์ ออฟ;🚪
ภาย|ใน;phaai-nai;within;วิธ-อิน;📦
เดิน|ทาง;dooen-thaang;travel;แทร-เวล;🧳
ข|ยาย;khà-yǎai;expand;เอ็กซ์-แพนด์;↔️;ข|ยาย^
ห่าง;hàang;distant / apart;ดิส-แทนท์;📐
ท้อง|ถิ่น;tháawng-thìn;local;โล-เคิล;🏘️
แหล่ง;làaeng;source / spot;ซอร์ส;⛲
ระ|บบ;rá-bòp;system;ซิส-เทม;🖧
ส|ภาพ;sà-phâap;condition;คอน-ดิ-เชิน;🩹;สะ|พาบ
ประ|เภท;bprà-phêet;type / category;ไทพ์;🗂️;ประ|เพด
ชนิด;chá-nít;kind / sort;ไคนด์;🔠;ชะ|นิด
กิจ|กรรม;gìt-jà-gam;activity;แอค-ทิ-วิ-ที;🎨;กิด|จะ|กำ
สื่อ;sùue;media;มี-เดีย;📺
การ|เมือง;gaan-muueang;politics;พอ-ลิ-ทิคส์;🏛️`, `
สถานที่ นี้ เหมาะ สำหรับ ครอบครัว;This place is right for families
ขอ ที่อยู่ ของ สำนักงาน;May I have the address of the office?
ห้าม จอด รถ บริเวณ นี้;No parking in this area
ร้าน อยู่ ริม ทะเลสาบ;The shop is on the edge of the lake
เรา เดินทาง โดย เครื่องบิน;We travel by plane
หมู่บ้าน อยู่ ห่าง จาก เมือง มาก;The village is far from the city
สภาพ ถนน ไม่ ดี หลังจาก พายุ;The road's condition is bad after the storm
อาหาร ท้องถิ่น มี หลาย ชนิด;There are many kinds of local food
ใบไม้ กับ หญ้า อยู่ นอก บ้าน;There are leaves and grass outside the house
โรงเรียน มี กิจกรรม ทุก วันพุธ;The school has an activity every Wednesday`, `
f;ขอ ที่อยู่ โรงแรม หน่อย ค่ะ;May I have the hotel's address?
m;โรงแรม อยู่ ริม แม่น้ำ ครับ;The hotel is by the river
f;ห่าง จาก สถานี เท่าไหร่ คะ;How far is it from the station?
m;เดินทาง ประมาณ ครึ่ง ชั่วโมง ครับ;About half an hour's travel
f;บริเวณ นั้น มี อะไร น่าสนใจ บ้าง คะ;What is interesting in that area?
m;มี ตลาด ท้องถิ่น กับ วัด เก่า ครับ;There is a local market and an old temple`, `
m;วันหยุด นี้ มี กิจกรรม อะไร บ้าง ครับ;What activities are there this holiday?
f;พายเรือ กับ ตกปลา ใน ทะเลสาบ ค่ะ;Rowing and fishing on the lake
m;น้ำ ลึก ไหม ครับ;Is the water deep?
f;ค่อนข้าง ตื้น ค่ะ ปลอดภัย;It is quite shallow. It is safe
m;มี กิจกรรม ภายใน อาคาร ไหม ครับ;Are there activities inside the building?
f;มี วาด ภาพ กับ โยคะ ค่ะ;There is painting and yoga`);

  theme("life3", ["Ups and downs", "สุขและทุกข์"], "🌗", ["I can talk about good times, hard times and helping each other.", "ฉันพูดถึงเรื่องสุข เรื่องทุกข์ และการช่วยเหลือกันได้"], `
สุข;sùk;joy;จอย;😊
ทุกข์;thúk;suffering;ซัฟ-เฟอ-ริง;😔;ทุก
จิต|ใจ;jìt-jai;mind / spirit;ไมนด์;🕊️;จิด|ใจ
ส|งบ;sà-ngòp;peaceful;พีซ-ฟูล;🧘;ส|งบ^
ต่อ|สู้;dtàaw-sûu;fight / struggle;ไฟท์;🥊
พลัง;phá-lang;power;เพา-เวอร์;⚡;พะ|ลัง
อ่อน;àawn;soft / mild;ซอฟท์;🪶
โต;dtoo;grown up;โกรน อัพ;📈
เจริญ;jà-rooen;prosper;พรอส-เพอร์;🌆;จะ|เริน
ทำ|ลาย;tham-laai;destroy;ดิส-ทรอย;💥
ช่วย|เหลือ;chûuai-lǔuea;assist;แอส-ซิสท์;🤲
ส|นับ|ส|นุน;sà-nàp-sà-nǔn;support;ซัพ-พอร์ท;🫶;สะ|หนับ|สะ|หนุน
โทษ;thôot;blame / penalty;เบลม;⚖️;โทด
นิ่ง;nîng;still (not moving);สติล;🧊
รวด|เร็ว;rûuat-reo;rapid;แร-พิด;🚀
ซ้ำ;sám;repeat;รี-พีท;🔂
ทน;thon;bear / put up with;แบร์;😣
ห่วง;hùuang;worry about someone;เวอ-รี อะ-เบาท์;💗
บ้า;bâa;crazy;เคร-ซี;🤪
โบ|ราณ;boo-raan;ancient;เอน-เชินท์;🏺;โบ|ราน
มั่น|คง;mân-khong;secure / stable;ซี-เคียว;🏦`, `
ชีวิต มี ทั้ง สุข และ ทุกข์;Life has both joy and suffering
ป่า นี้ เงียบ และ สงบ;This forest is quiet and peaceful
เพื่อน ช่วยเหลือ กัน เมื่อ ลำบาก;Friends help each other in hard times
พายุ ทำลาย บ้าน หลาย หลัง;The storm destroyed many houses
แม่ ห่วง ลูก เสมอ;A mother always worries about her child
อย่า โทษ คนอื่น;Do not blame others
เด็ก โต เร็ว มาก;Children grow up very fast
ฝึก ซ้ำ ทุกวัน แล้ว จะ เก่ง;Repeat it every day and you will get good
พ่อแม่ สนับสนุน ความคิด ของ ลูก;The parents support their child's idea
สงคราม ทำลาย ความสุข ของ ประชาชน;War destroys the people's happiness`, `
f;เธอ ดู เศร้า นะ เป็น อะไร;You look sad. What is wrong?
m;อกหัก ผม กับ แฟน เลิกกัน แล้ว;My heart is broken. My girlfriend and I broke up
f;เสียใจ ด้วย นะ ฉัน ห่วง เธอ;I am sorry. I am worried about you
m;ขอบคุณ ผม ทน ได้;Thank you. I can bear it
f;ไป เดิน ริม ทะเล เถอะ จิตใจ จะ สงบ;Let's walk by the sea. It will calm your mind
m;ดี เหมือน กัน ขอบคุณ ที่ ช่วยเหลือ;That sounds good. Thank you for helping`, `
m;เมือง นี้ เจริญ ขึ้น อย่าง รวดเร็ว ครับ;This city has prospered rapidly
f;แต่ ก่อน เป็น ชุมชน เล็ก มาก ค่ะ;It used to be a tiny community
m;วัด โบราณ ยัง อยู่ ไหม ครับ;Is the ancient temple still there?
f;ยัง อยู่ ค่ะ ชาวบ้าน ช่วย กัน ดูแล;It is. The villagers take care of it together
m;ดี ครับ ไม่ ควร ทำลาย ของ เก่า;Good. Old things should not be destroyed
f;ใช่ ค่ะ มัน คือ พลัง ของ ชุมชน;Yes. It is the strength of the community`);

  theme("link3", ["Joining longer ideas", "เชื่อมความคิดที่ยาวขึ้น"], "⛓️", ["I can join ideas with although, while, because of and besides.", "ฉันเชื่อมประโยคด้วยคำว่า ถึงแม้ ขณะที่ และนอกจากนี้ได้"], `
แม้;máae;even though;อี-เวน โธ
หาก;hàak;if (formal);อิน เคส
ขณะ|ที่;khà-nà-thîi;while;ไวล์;⏳;ขะ|หนะ|ที่
เนื่อง|จาก;nûueang-jàak;due to;ดิว ทู
ต่อ|มา;dtàaw-maa;later on;เล-เทอร์ ออน;⏭️
โดย|เฉ|พาะ;dooi-chà-pháw;especially;เอส-เพ-เชิล-ลี;⭐;โดย|ฉะ|เพาะ
เพียง;phiiang;merely;เมียร์-ลี
เดิม;dooem;original / former;ออ-ริ-จิ-นัล;🔙
เดียว|กัน;diiao-gan;the same;เดอะ เซม;🟰
แต่|ละ;dtàae-lá;each;อีช
นอก|จาก|นี้;nâawk-jàak-níi;besides that;บี-ไซด์ส แดท;➕
จาก|นั้น;jàak-nán;after that;แอฟ-เทอร์ แดท;➡️
แห่ง;hàaeng;classifier: places;
ต่าง;dtàang;unlike;อัน-ไลค์;🔀
เท่า;thâo;equal to / times as much;อี-ควอล ทู;⚖️
เช่น|กัน;chên-gan;likewise;ไลค์-ไวส์;🤝`, `
แม้ ฝน ตก เรา ก็ ไป;Even though it is raining, we are going
เขา ฟัง เพลง ขณะที่ รีดผ้า;He listens to music while ironing
รถไฟ มา ช้า เนื่องจาก น้ำท่วม;The train is late due to the flood
ผม ชอบ ผลไม้ โดยเฉพาะ มังคุด;I like fruit, especially mangosteen
เรา เรียน โรงเรียน เดียวกัน;We go to the same school
แต่ละ คน มี ความคิด ต่าง กัน;Each person has different ideas
หั่น หัวหอม จากนั้น ใส่ ใน กระทะ;Chop the onion. After that, put it in the pan
ต่อมา เขา กลายเป็น นักแสดง;Later on he became an actor
ราคา แพง เป็น สอง เท่า;It is twice as expensive
หาก มี ปัญหา กรุณา ติดต่อ เรา;If there is a problem, please contact us`, `
f;ทำไม คุณ มา สาย คะ;Why are you late?
m;เนื่องจาก รถเมล์ เสีย ครับ;Because the bus broke down
f;แล้ว ต่อมา ทำ ยังไง คะ;And then what did you do?
m;ผม เรียก ตุ๊กตุ๊ก จากนั้น ก็ เดิน ครับ;I called a tuk-tuk, and after that I walked
f;แม้ เหนื่อย ก็ ยัง มา นะ คะ;Even though you were tired, you still came
m;ครับ โดยเฉพาะ วันนี้ เพราะ เป็น วันเกิด คุณ;Yes, especially today, because it is your birthday`, `
m;สวน สอง แห่ง นี้ ต่าง กัน อย่างไร ครับ;How do these two parks differ?
f;แต่ละ แห่ง มี ดอกไม้ ต่าง ชนิด ค่ะ;Each has different kinds of flowers
m;ค่า เข้า เท่า กัน ไหม ครับ;Is the entry fee the same?
f;ราคา เดียวกัน ค่ะ นอกจากนี้ เด็ก เข้า ฟรี;The same price. Besides that, children get in free
m;ผม จะ พา หลาน มา ครับ;I will bring my grandchildren
f;ดี ค่ะ ขณะที่ เดิน ระวัง งู ด้วย นะ คะ;Good. While you walk, watch out for snakes`);
})(typeof window !== "undefined" ? window : globalThis);
