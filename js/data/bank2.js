/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A second round of themes, more conversations for the first ten, and longer stories.
 * Same formats as bank.js. */
(function (g) {
  "use strict";
  const D = g.DICT;
  D.add("school", `
หนัง|สือ^;nǎng-sǔue;book;บุ๊ก
ปาก|กา;bpàak-gaa;pen;เพน
ส|มุด^;sà-mùt;notebook;โน้ต-บุ๊ก
นัก|เรียน;nák-riian;student;สทู-เดินท์
ห้อง|เรียน;hâwng-riian;classroom;แคลส-รูม
ข้อ|สอบ;khâaw-sàawp;exam;เอ็ก-แซม
คำ;kham;word;เวิร์ด
ภา|ษา;phaa-sǎa;language;แลง-เกวจ
ง่าย;ngâai;easy;อี-ซี
ยาก;yâak;difficult;ดิฟ-ฟิ-คัลท์
เข้า|ใจ;khâo-jai;understand;อัน-เดอร์-สแตนด์
ฝึก;fùek;practice;แพรค-ทิส`);
  D.add("work", `
งาน;ngaan;work / a job;จ็อบ
เจ้า|นาย;jâo-naai;boss;บอส
ประ|ชุม;bprà-chum;meet (at work);มี-ดิง
เงิน;ngoen;money;มัน-นี
เดือน;duuean;month;มันธ์
ปี;bpii;year;เยียร์
เริ่ม;rôoem;start;สตาร์ท
เสร็จ;sèt;finished;ฟิ-นิชด์
ยุ่ง;yûng;busy;บิซ-ซี
พัก;phák;rest / stay;เรสท์
ช่วย;chûuai;help;เฮลพ์
ส่ง;sòng;send;เซนด์`);
  D.add("restaurant", `
เมนู;mee-nuu;menu;เมนู
สั่ง;sàng;order;ออร์-เดอร์
เช็ก|บิล;chék-bin;the check, please;เดอะ เช็ค พลีส
ข้าว|ผัด;khâao-phàt;fried rice;ฟรายด์ ไรซ์
ต้ม|ยำ;dtôm-yam;tom yum soup;ต้มยำ ซุป
ผัก;phàk;vegetables;เว็จ-จะ-เทิล
เนื้อ;núuea;beef / meat;มีท
กุ้ง;gûng;shrimp;ชริมพ์
หวาน;wǎan;sweet;สวีท
เปรี้ยว;bprîiao;sour;ซาวร์
เค็ม;khem;salty;ซอลที
น้ำ|แข็ง;nám-khǎeng;ice;ไอซ์
อิ่ม;ìm;full (from eating);ฟูล`);
  D.add("health", `
ยา;yaa;medicine;เมด-ดิ-ซิน
ไข้;khâi;fever;ฟี-เวอร์
ไอ;ai;cough;คอฟ
โรง|พยา|บาล;roong-phá-yaa-baan;hospital;ฮอส-พิ-เดิล
ร้าน|ยา;ráan-yaa;drugstore / pharmacy;ดรัก-สโตร์
พัก|ผ่อน;phák-phàwn;rest;เรสท์
แพ้;pháae;allergic / lose;อะ-เลอร์-จิก
ดื่ม;dùuem;drink;ดริงก์
อุ่น;ùn;warm;วอร์ม
แข็ง|แรง;khǎeng-raaeng;strong and healthy;เฮล-ธี
อาการ;aa-gaan;symptom;ซิม-ทัม`);
  const hp = D.WORDS.get("โรงพยาบาล"); hp.syl = "โรง|พะ|ยา|บาล";
  const ak = D.WORDS.get("อาการ"); ak.syl = "อา|การ";
  const mn = D.WORDS.get("เมนู"); mn.syl = "เม|นู";
  D.add("hotel", `
โรง|แรม;roong-raaem;hotel;โฮ-เทล
จอง;jaawng;book / reserve;บุ๊ก
คืน;khuuen;night / give back;ไนท์
ชั้น;chán;floor / level;ฟลอร์
กระ|เป๋า;grà-bpǎo;suitcase / pocket;สูท-เคส
หนังสือ|เดินทาง;nǎng-sǔue-dooen-thaang;passport;แพส-พอร์ต
ลิฟต์;líp;elevator;เอ-เลอะ-เว-เดอร์
ว่าย|น้ำ;wâai-náam;swim;สวิม
สระ;sà;pool;พูล
ฟรี;frii;free of charge;ฟรี
พรุ่ง|นี้;phrûng-níi;tomorrow;ทู-มอร์-โรว์`);
  D.WORDS.get("หนังสือเดินทาง").syl = "หนัง|สือ^|เดิน|ทาง";
  D.add("hobbies", `
ร้อง|เพลง;ráawng-phleeng;sing;ซิง
ฟัง;fang;listen;ลิส-เซิน
เพลง;phleeng;song;ซอง
เล่น;lên;play;เพลย์
กี|ฬา;gii-laa;sport;สปอร์ต
ฟุต|บอล;fút-bawn;soccer;ซ็อก-เกอร์
ถ่าย|รูป;thàai-rûup;take photos;เทค โฟ-โตส์
วาด;wâat;draw;ดรอว์
เที่ยว;thîiao;travel for fun;แทรฟ-เวิล
สนุก;sà-nùk;fun;ฟัน
เบื่อ;bùuea;bored;บอร์ด
บ่อย;bàwy;often;ออฟ-เฟิน`);
  D.add("phone", `
โทร;thoo;call someone;คอล
เบอร์;booe;phone number;นัม-เบอร์
ข้อ|ความ;khâaw-khwaam;message;เมส-เสจ
ได้|ยิน;dâi-yin;hear;เฮียร์
อีก|ครั้ง;ìik-khráng;one more time;วัน มอร์ ไทม์
ช้า|ช้า;cháa-cháa;slowly;สโลว์-ลี
สัก|ครู่;sàk-khrûu;a moment;อะ โม-เมนท์
พูด;phûut;speak;สปีค`);
  D.add("festival", `
สง|กรานต์;sǒng-graan;Songkran (Thai New Year);สงกรานต์
ลอย|กระ|ทง;laawy-grà-thong;Loy Krathong festival;ลอยกระทง
วัด;wát;temple;เทม-เพิล
พระ;phrá;monk;มังค์
ทำ|บุญ;tham-bun;make merit;เมค เมอ-ริท
ไหว้;wâai;greet with palms together;ไหว้
ประ|เพณี;bprà-phee-nii;tradition;ทรา-ดิช-ชัน
สาด|น้ำ;sàat-náam;splash water;สแปลช วอ-เดอร์
แม่|น้ำ;mâae-náam;river;ริฟ-เวอร์
จัน|ทร์;jan;moon;มูน
สวย|งาม;sǔuai-ngaam;beautiful;บิว-ดิ-ฟูล`);
  D.WORDS.get("ประเพณี").syl = "ประ|เพ|ณี";
  D.WORDS.get("จันทร์").syl = "จัน";

  const T = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  const C = (t) => t.trim().split("\n").map((l) => { const [who, th, en] = l.split(";"); return { who, th: th.split(" "), en }; });
  const theme = (id, th, en, icon, sentences, talk) => g.THEMES.push({ id, title: { th, en }, icon, topics: [id], sentences: T(sentences), talk: C(talk) });
  const more = (id, talk) => { const t = g.THEMES.find((x) => x.id === id); (t.more = t.more || []).push(C(talk)); };

  theme("school", "School and study", "โรงเรียนและการเรียน", "📚", `
ฉัน เป็น นักเรียน;I'm a student
หนังสือ เล่ม นี้ ยาก;This book is hard
ผม ไม่ เข้าใจ;I don't understand
คุณ เรียน ภาษา อะไร;What language are you studying?
เรา ต้อง ฝึก ทุก วัน;We have to practice every day
คำ นี้ แปล ว่า อะไร;What does this word mean?`, `
m;คุณ เรียน ภาษา ไทย ที่ไหน ครับ;Where do you study Thai?
f;ฉัน เรียน ที่ บ้าน ค่ะ;I study at home
m;ยาก ไหม ครับ;Is it hard?
f;ยาก แต่ สนุก ค่ะ;It's hard, but it's fun
m;ฝึก ทุก วัน นะ ครับ;Practice every day`);
  theme("work", "At work", "ที่ทำงาน", "💼", `
ผม ทำงาน ที่ โรงเรียน;I work at a school
วันนี้ งาน ยุ่ง มาก;Work is really busy today
ช่วย ผม หน่อย ได้ ไหม;Can you help me, please?
งาน เสร็จ แล้ว;I'm done with my work
พรุ่งนี้ เรา มี ประชุม;We have a meeting tomorrow
เจ้านาย ยัง ไม่ มา;The boss isn't here yet`, `
f;คุณ เริ่ม งาน กี่ โมง คะ;What time do you start work?
m;แปด โมง เช้า ครับ;Eight in the morning
f;งาน ยุ่ง ไหม คะ;Are you busy at work?
m;ยุ่ง มาก ครับ;Very busy
f;พัก บ้าง นะ คะ;Get some rest`);
  theme("restaurant", "At a restaurant", "ที่ร้านอาหาร", "🍽️", `
ขอ เมนู หน่อย;Can I see a menu, please?
ผม ขอ สั่ง ข้าวผัด กุ้ง;I'd like the shrimp fried rice
ไม่ ใส่ เนื้อ;No meat, please
ต้มยำ เปรี้ยว และ เผ็ด;Tom yum is sour and spicy
ขอ น้ำแข็ง ด้วย;And some ice, please
เช็กบิล ด้วย ครับ;Can I get the check, please?`, `
f;กี่ คน คะ;How many people?
m;สอง คน ครับ;Two, please
f;สั่ง อะไร ดี คะ;What would you like to order?
m;ขอ ต้มยำ กุ้ง และ ข้าว ครับ;Shrimp tom yum and rice, please
f;เผ็ด มาก ไหม คะ;Do you want it very spicy?
m;ไม่ เผ็ด มาก ครับ;Not too spicy`);
  more("restaurant", `
f;อร่อย ไหม คะ;Is it good?
m;อร่อย มาก ครับ แต่ อิ่ม แล้ว;It's delicious, but I'm full
f;เอา ของ หวาน ไหม คะ;Would you like some dessert?
m;ไม่ ครับ เช็กบิล ด้วย;No, thanks. Just the check, please
f;สาม ร้อย บาท ค่ะ;Three hundred baht`);
  theme("health", "At the doctor", "ไปหาหมอ", "🩺", `
ผม เป็น ไข้;I have a fever
ฉัน แพ้ กุ้ง;I'm allergic to shrimp
โรงพยาบาล อยู่ ที่ไหน;Where's the hospital?
ดื่ม น้ำ อุ่น มาก มาก;Drink plenty of warm water
กิน ยา หลัง กิน ข้าว;Take the medicine after you eat
คุณ ต้อง พักผ่อน;You need to rest`, `
f;มี อาการ อะไร คะ;What are your symptoms?
m;ผม ปวด หัว และ ไอ ครับ;I have a headache and a cough
f;มี ไข้ ไหม คะ;Do you have a fever?
m;มี นิดหน่อย ครับ;A little
f;กิน ยา และ พักผ่อน นะ คะ;Take some medicine and get some rest`);
  theme("hotel", "At a hotel", "ที่โรงแรม", "🏨", `
ผม จอง ห้อง แล้ว;I have a reservation
มี ห้อง ว่าง ไหม;Do you have any rooms available?
ห้อง คืน ละ เท่าไหร่;How much is a room per night?
ห้อง ของ คุณ อยู่ ชั้น สาม;Your room is on the third floor
สระ ว่ายน้ำ เปิด กี่ โมง;What time does the pool open?
ขอ หนังสือเดินทาง ด้วย;And your passport, please`, `
m;สวัสดี ครับ ผม จอง ห้อง แล้ว;Hello, I have a reservation
f;ขอ ชื่อ ด้วย ค่ะ;Can I have your name, please?
m;ชื่อ ต้น ครับ;It's Ton
f;สอง คืน ใช่ ไหม คะ;Two nights, right?
m;ใช่ ครับ;Yes
f;ห้อง อยู่ ชั้น สาม ค่ะ;The room is on the third floor`);
  theme("hobbies", "Free time", "เวลาว่าง", "⚽", `
ผม ชอบ เล่น ฟุตบอล;I like playing soccer
ฉัน ฟัง เพลง ทุก วัน;I listen to music every day
เขา ร้องเพลง เพราะ มาก;He has a beautiful singing voice
คุณ ชอบ เที่ยว ไหม;Do you like to travel?
เรา ไป ถ่ายรูป กัน;Let's go take pictures
ผม เบื่อ แล้ว;I'm bored`, `
f;เวลา ว่าง คุณ ทำ อะไร คะ;What do you do in your free time?
m;ผม เล่น กีฬา ครับ;I play sports
f;เล่น บ่อย ไหม คะ;Do you play a lot?
m;ทุก เย็น ครับ;Every evening
f;ฉัน ชอบ วาด รูป ค่ะ;I like drawing`);
  theme("phone", "On the phone", "คุยโทรศัพท์", "📞", `
ขอ เบอร์ ของ คุณ ได้ ไหม;Can I have your number?
พูด ช้าช้า หน่อย;Please speak slowly
ผม ไม่ ได้ยิน;I can't hear you
พูด อีกครั้ง ได้ ไหม;Can you say it again?
รอ สักครู่ นะ;Just a moment
ฉัน จะ โทร พรุ่งนี้;I'll call you tomorrow`, `
m;สวัสดี ครับ คุณ แดง อยู่ ไหม;Hello, is Daeng there?
f;รอ สักครู่ นะ คะ;One moment, please
m;ขอโทษ ครับ พูด อีกครั้ง ได้ ไหม;Sorry, can you say that again?
f;รอ สักครู่ ค่ะ;Please hold on a moment
m;ได้ ครับ;Okay`);
  theme("festival", "Festivals and temples", "เทศกาลและวัด", "🪷", `
สงกรานต์ เป็น ปี ใหม่ ไทย;Songkran is the Thai New Year
คน ไทย ไป ทำบุญ ที่ วัด;Thai people make merit at the temple
เด็ก ชอบ สาดน้ำ;Kids love splashing water
เรา ไหว้ พระ;We pay respect to the monk
ลอยกระทง สวยงาม มาก;Loy Krathong is so beautiful
นี่ เป็น ประเพณี ไทย;This is a Thai tradition`, `
f;สงกรานต์ คุณ จะ ทำ อะไร คะ;What are you doing for Songkran?
m;ผม จะ กลับ บ้าน ครับ;I'm going home
f;ไป วัด ไหม คะ;Are you going to the temple?
m;ไป ครับ ไป ทำบุญ กับ แม่;Yes, to make merit with my mom
f;สนุก นะ คะ;Have fun`);

  more("hello", `
f;ยินดี ที่ ได้ รู้จัก ค่ะ;Nice to meet you
m;ยินดี ครับ;Nice to meet you too
f;คุณ มา จาก ไหน คะ;Where are you from?
m;ผม มา จาก เชียงใหม่ ครับ;I'm from Chiang Mai
f;แล้ว พบ กัน ใหม่ นะ คะ;See you again`);
  more("numbers", `
m;เสื้อ ตัว นี้ เท่าไหร่ ครับ;How much is this shirt?
f;สอง ร้อย ห้า สิบ บาท ค่ะ;Two hundred and fifty baht
m;มี สี อื่น ไหม ครับ;Do you have it in another color?
f;มี สี ขาว และ สี ดำ ค่ะ;Yes, in white and black
m;เอา สี ขาว สอง ตัว ครับ;Two white ones, please`);
  more("travel", `
m;ไป สนามบิน เท่าไหร่ ครับ;How much is it to the airport?
f;สาม ร้อย บาท ค่ะ;Three hundred baht
m;ใช้ เวลา นาน ไหม ครับ;Does it take long?
f;ครึ่ง ชั่วโมง ค่ะ;Half an hour
m;ไป เลย ครับ;Let's go`);
  D.add("extra3", `
นิด|หน่อย;nít-nàwy;a little;อะ ลิ-เดิล
แดง;daaeng;Daeng (a name);แดง
ยิน|ดี;yin-dii;pleased;พลีสด์
รู้|จัก;rúu-jàk;be acquainted;โน
จาก;jàak;from;ฟรอม
เชียง|ใหม่;chiiang-mài;Chiang Mai;เชียงใหม่
อื่น;ùuen;other;อะ-เธอร์
นาน;naan;a long time;ลอง ไทม์
ชั่ว|โมง;chûua-moong;hour;อาวร์
ของ|หวาน;khǎawng-wǎan;dessert;ดิ-เซิร์ท
รูป;rûup;picture;พิก-เชอร์
บ้าง;bâng;some;ซัม
ละ;lá;each / per;เพอร์
แปล;bplaae;mean / translate;มีน
ว่า;wâa;that / say;แดท
เลย;looei;right away;ไรท์ อะเวย์
เพราะ;phráw;melodious / because;บิ-คอส
ไหน;nǎi;which / where;แวร์`);

  /* Stories: the Thai, the English, and questions in each learner's own language (first answer is right). */
  const S = (id, level, th, en, textTh, textEn, qEn, qTh) => ({ id, level, title: { th, en }, th: textTh, en: textEn, qEn, qTh });
  g.STORIES = [
    S("st-family", 2, "Story: my family", "เรื่องสั้น: ครอบครัวของฉัน",
      "ฉันชื่อมะลิ บ้านของฉันมีสี่คน มีพ่อ แม่ น้อง และฉัน พ่อเป็นครู แม่เป็นหมอ น้องชอบเล่นกับแมว ตอนเย็นเรากินข้าวด้วยกัน",
      "My name is Mali. There are four of us at home: my mom, my dad, my little brother, and me. My dad is a teacher and my mom is a doctor. My little brother likes playing with the cat. We eat dinner together every night.",
      [["How many people live in the home?", ["Four", "Three", "Five"]], ["What does Mali's mom do?", ["She's a doctor", "She's a teacher", "She sells food"]]],
      [["ในบ้านมีกี่คน", ["สี่คน", "สามคน", "ห้าคน"]], ["แม่ทำงานอะไร", ["เป็นหมอ", "เป็นครู", "ขายอาหาร"]]]),
    S("st-market", 2, "Story: at the market", "เรื่องสั้น: ที่ตลาด",
      "เช้านี้แม่ไปตลาด แม่ซื้อปลาหนึ่งตัว ไข่สิบฟอง และมะม่วงสามลูก มะม่วงแพง แต่หวานมาก แม่จ่ายเงินสองร้อยบาท แล้วกลับบ้าน",
      "This morning my mom went to the market. She bought a fish, ten eggs, and three mangoes. The mangoes were expensive, but they were really sweet. She paid two hundred baht and went home.",
      [["What did she buy ten of?", ["Eggs", "Mangoes", "Fish"]], ["What were the mangoes like?", ["Expensive but sweet", "Cheap and sour", "Small and cheap"]]],
      [["แม่ซื้ออะไรสิบฟอง", ["ไข่", "มะม่วง", "ปลา"]], ["มะม่วงเป็นอย่างไร", ["แพงแต่หวาน", "ถูกและเปรี้ยว", "เล็กและถูก"]]]),
    S("st-sick", 3, "Story: a sick day", "เรื่อง: วันที่ไม่สบาย",
      "เมื่อคืนผมนอนไม่หลับ เช้านี้ผมปวดหัวและมีไข้ ผมจึงโทรบอกเจ้านายว่าวันนี้ไปทำงานไม่ได้ แม่พาผมไปหาหมอ หมอให้ยาและบอกว่าต้องพักสองวัน",
      "I couldn't sleep last night. This morning I had a headache and a fever, so I called my boss and told him I couldn't come in today. My mom took me to the doctor. The doctor gave me some medicine and told me to rest for two days.",
      [["Who did he call?", ["His boss", "The doctor", "His mom"]], ["How long does he have to rest?", ["Two days", "One week", "One night"]]],
      [["เขาโทรหาใคร", ["เจ้านาย", "หมอ", "แม่"]], ["เขาต้องพักกี่วัน", ["สองวัน", "หนึ่งสัปดาห์", "หนึ่งคืน"]]]),
    S("st-trip", 3, "Story: a trip north", "เรื่อง: ไปเที่ยวภาคเหนือ",
      "เดือนที่แล้วเราไปเที่ยวเชียงใหม่โดยรถไฟ รถไฟออกตอนเย็นและถึงตอนเช้า อากาศที่นั่นเย็นกว่ากรุงเทพ เราขึ้นไปดูวัดบนภูเขา แล้วกินข้าวซอยที่ตลาด ทุกคนบอกว่าอยากกลับไปอีก",
      "Last month we took the train to Chiang Mai. The train left in the evening and got there in the morning. It was cooler there than in Bangkok. We went up the mountain to see a temple, and then we had khao soi at the market. Everyone said they wanted to go back.",
      [["How did they get there?", ["By train", "By plane", "By bus"]], ["Where was the temple?", ["On a mountain", "By the sea", "In the market"]]],
      [["พวกเขาเดินทางอย่างไร", ["โดยรถไฟ", "โดยเครื่องบิน", "โดยรถบัส"]], ["วัดอยู่ที่ไหน", ["บนภูเขา", "ริมทะเล", "ในตลาด"]]]),
    S("st-city", 4, "Reading: city and countryside", "บทอ่าน: เมืองกับชนบท",
      "หลายคนย้ายเข้ามาอยู่ในเมืองเพราะมีงานให้เลือกมากกว่า อย่างไรก็ตาม ชีวิตในเมืองมีค่าใช้จ่ายสูงและการจราจรติดขัด บางคนจึงตัดสินใจกลับไปอยู่ต่างจังหวัด ซึ่งอากาศดีกว่าและได้อยู่ใกล้ครอบครัว ปัจจุบันอินเทอร์เน็ตช่วยให้หลายคนทำงานจากบ้านได้",
      "A lot of people move to the city because there are more jobs. But city life is expensive, and the traffic is terrible. That's why some people decide to move back to their hometowns, where the air is better and they can be close to their families. These days, the internet lets many people work from home.",
      [["Why do people move to the city?", ["There are more jobs", "The air is better", "It's cheaper"]], ["What helps people work from home?", ["The internet", "The traffic", "Their families"]]],
      [["ทำไมคนย้ายเข้าเมือง", ["มีงานให้เลือกมากกว่า", "อากาศดีกว่า", "ค่าครองชีพถูกกว่า"]], ["อะไรช่วยให้ทำงานจากบ้านได้", ["อินเทอร์เน็ต", "การจราจร", "ครอบครัว"]]]),
    S("st-language", 4, "Reading: learning a language", "บทอ่าน: การเรียนภาษา",
      "การเรียนภาษาใหม่ไม่ได้อาศัยความจำเพียงอย่างเดียว ผู้เรียนควรฟังและพูดอย่างสม่ำเสมอ แม้ว่าจะผิดบ้างก็ตาม การฝึกวันละสิบห้านาทีมักได้ผลดีกว่าการเรียนหลายชั่วโมงเพียงสัปดาห์ละครั้ง สิ่งสำคัญที่สุดคือความอดทน",
      "Learning a new language isn't just about having a good memory. You should listen and speak often, even if you make mistakes. Practicing for fifteen minutes a day usually works better than studying for hours once a week. The most important thing is to be patient.",
      [["What often works better?", ["Fifteen minutes a day", "Several hours once a week", "Reading only"]], ["What matters most?", ["Being patient", "A good memory", "Never making mistakes"]]],
      [["อะไรมักได้ผลดีกว่า", ["ฝึกวันละสิบห้านาที", "เรียนหลายชั่วโมงสัปดาห์ละครั้ง", "อ่านอย่างเดียว"]], ["อะไรสำคัญที่สุด", ["ความอดทน", "ความจำดี", "ไม่ทำผิดเลย"]]]),
  ];
})(typeof window !== "undefined" ? window : globalThis);
