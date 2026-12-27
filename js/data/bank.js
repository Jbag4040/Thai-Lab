/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* More vocabulary, plus the sentence and conversation bank both courses share.
 * Words: Thai syllables ; romanization ; English ; English sound in Thai letters.
 * Sentences and lines: Thai words separated by spaces, each of them in the dictionary. */
(function (g) {
  "use strict";
  const D = g.DICT;
  D.add("animals", `
หมา;mǎa;dog;ด็อก
แมว;maaeo;cat;แคท
ช้าง;cháang;elephant;เอ-เล-เฟินท์
ม้า;máa;horse;ฮอร์ส
นก;nók;bird;เบิร์ด
วัว;wuua;cow;คาว
ลิง;ling;monkey;มัง-คี
เสือ;sǔuea;tiger;ไท-เกอร์
กบ;gòp;frog;ฟร็อก
มด;mót;ant;แอนท์
งู;nguu;snake;สเนค
หนู;nǔu;mouse;เมาส์`);
  D.add("home", `
ห้อง;hâwng;room;รูม
ประ|ตู;bprà-dtuu;door;ดอร์
โต๊ะ;dtó;table;เท-เบิล
เก้า|อี้;gâo-îi;chair;แชร์
เตียง;dtiiang;bed;เบด
จาน;jaan;plate;เพลท
ชาม;chaam;bowl;โบวล์
แก้ว;gâaeo;glass;แกลส
ช้อน;cháawn;spoon;สปูน
ไฟ;fai;light / fire;ไลท์
กุญ|แจ;gun-jaae;key;คีย์
โทร|ศัพท์;thoo-rá-sàp;phone;โฟน`);
  D.TOPICS.home.pop();
  D.WORDS.delete("โทรศัพท์");
  D.add("clothes", `
เสื้อ;sûuea;shirt;เชิร์ต
กาง|เกง;gaang-geeng;pants;แพนท์ส
รอง|เท้า;raawng-tháao;shoes;ชูส์
หมวก;mùuak;hat;แฮท
ถุง;thǔng;bag;แบ็ก
ร่ม;rôm;umbrella;อัม-เบรล-ลา
ใส่;sài;wear / put in;แวร์`);
  D.add("weather", `
อา|กาศ;aa-gàat;weather / air;เว-เธอร์
ฝน;fǒn;rain;เรน
แดด;dàaet;sunshine;ซัน-ไชน์
ลม;lom;wind;วินด์
ฟ้า;fáa;sky;สกาย
ดาว;daao;star;สตาร์
ต้น|ไม้;dtôn-máai;tree;ทรี
ดอก|ไม้;dàawk-máai;flower;ฟลาว-เวอร์
ทะ|เล;thá-lee;sea;ซี
ภู|เขา;phuu-khǎo;mountain;เมาน์-เทน`);
  D.add("feelings", `
ดี|ใจ;dii-jai;glad;แกลด
เสีย|ใจ;sǐia-jai;sorry / sad;แซด
โกรธ;gròot;angry;แอง-กรี้
กลัว;gluua;afraid;อะ-เฟรด
ง่วง;ngûuang;sleepy;สลี-พี
ป่วย;bpùuai;sick;ซิก
เจ็บ;jèp;hurt;เฮิร์ท
สบาย|ดี;sà-baai-dii;fine / well;ไฟน์`);
  const sd = D.TOPICS.feelings[7]; sd.syl = "ส|บาย|ดี";
  D.add("travel", `
ซ้าย;sáai;left;เลฟท์
ขวา;khwǎa;right;ไรท์
ตรง|ไป;dtrong-bpai;straight ahead;สเตรท อะ-เฮด
ใกล้;glâi;near;เนียร์
ไกล;glai;far;ฟาร์
ที่|นี่;thîi-nîi;here;เฮียร์
ที่|นั่น;thîi-nân;there;แธร์
ตั๋ว;dtǔua;ticket;ทิก-เก็ต
ถึง;thǔeng;arrive;อะ-ไรฟ์
กลับ;glàp;go back;โก แบ็ก`);
  D.add("shopping", `
ราคา;raa-khaa;price;ไพรซ์
บาท;bàat;baht;บาท
ลด;lót;reduce;ริ-ดูซ
เอา;ao;take / want;เทค
ขอ;khǎaw;ask for;พลีส
จ่าย;jàai;pay;เพย์
สด;sòt;fresh;เฟรช
ผล|ไม้;phǒn-lá-máai;fruit;ฟรุต
กล้วย;glûuai;banana;บะ-แน-นา
ส้ม;sôm;orange;ออ-เรนจ์
มะ|ม่วง;má-mûuang;mango;แมง-โก`);
  const r = D.TOPICS.shopping[0]; r.syl = "รา|คา";
  const f = D.TOPICS.shopping[7]; f.syl = "ผล|ละ|ไม้";
  D.add("glue", `
นั่น;nân;that;แดท
นี่;nîi;this (thing);ดิส
ทุก;thúk;every;เอฟ-รี
ขึ้น;khûen;up;อัพ
ลง;long;down;ดาวน์
นั่ง;nâng;sit;ซิท
เดิน;dooen;walk;วอล์ค
วิ่ง;wîng;run;รัน
ถาม;thǎam;ask;แอสก์
บอก;bàawk;tell;เทล
เห็น;hěn;see;ซี
หา;hǎa;look for;ลุค ฟอร์
เปิด;bpòoet;open;โอ-เพิน
ปิด;bpìt;close;โคลส
รอ;raaw;wait;เวท
อาบ|น้ำ;àap-náam;take a shower;เทค อะ ชาว-เวอร์
ตื่น;dtùuen;wake up;เวค อัพ
โมง;moong;o'clock;โอ-คล็อก
กี่;gìi;how many;ฮาว เมนี
ครึ่ง;khrûeng;half;แฮฟ`);

  const T = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  /* Conversations: speaker (m or f) ; Thai ; English */
  const C = (t) => t.trim().split("\n").map((l) => { const [who, th, en] = l.split(";"); return { who, th: th.split(" "), en }; });

  const theme = (id, th, en, icon, topics, sentences, talk) => ({ id, title: { th, en }, icon, topics, sentences: T(sentences), talk: C(talk) });
  /* title.th is shown to the learner of Thai (English); title.en to the learner of English (Thai). */
  g.THEMES = [
    theme("hello", "Say hello", "ทักทาย", "👋", ["greetings"], `
สวัสดี ครับ;Hello
ขอบคุณ ค่ะ;Thank you
ขอโทษ ครับ;I'm sorry
ไม่เป็นไร ค่ะ;It's okay
สบายดี ไหม;How are you?
ผม สบายดี;I'm fine`, `
m;สวัสดี ครับ;Hello
f;สวัสดี ค่ะ;Hello
m;สบายดี ไหม ครับ;How are you?
f;สบายดี ค่ะ ขอบคุณ;I'm fine, thank you
m;ลาก่อน ครับ;Goodbye`),
    theme("people", "People and family", "ผู้คนและครอบครัว", "👨‍👩‍👧", ["people"], `
นี่ แม่ ของ ฉัน;This is my mom
พ่อ ของ ผม เป็น ครู;My dad is a teacher
เขา เป็น เพื่อน ของ ผม;He's my friend
ฉัน มี น้อง;I have a little brother
คุณ เป็น หมอ ไหม;Are you a doctor?
เด็ก คน นี้ ชื่อ อะไร;What's this child's name?`, `
f;คุณ ชื่อ อะไร คะ;What's your name?
m;ผม ชื่อ ต้น ครับ;My name is Ton
f;นี่ ใคร คะ;Who's this?
m;นี่ น้อง ของ ผม ครับ;This is my little brother
f;น่ารัก มาก ค่ะ;He's so cute`),
    theme("numbers", "Numbers and prices", "ตัวเลขและราคา", "🔢", ["numbers", "shopping"], `
อัน นี้ ราคา เท่าไหร่;How much is this?
ห้า สิบ บาท;Fifty baht
แพง มาก;That's so expensive
ลด หน่อย ได้ ไหม;Can you give me a discount?
เอา สอง อัน;I'll take two
ขอ กล้วย สาม ลูก;Three bananas, please`, `
f;มะม่วง ราคา เท่าไหร่ คะ;How much are the mangoes?
m;ร้อย บาท ครับ;One hundred baht
f;แพง ค่ะ ลด หน่อย ได้ ไหม;That's expensive. Can you lower the price?
m;เก้า สิบ บาท ครับ;Ninety baht
f;เอา ค่ะ;I'll take them`),
    theme("food", "Food and drink", "อาหารและเครื่องดื่ม", "🍜", ["food"], `
ผม หิว ข้าว;I'm hungry
ฉัน ชอบ กิน ผลไม้;I like fruit
ขอ น้ำ หนึ่ง แก้ว;A glass of water, please
ไก่ นี้ อร่อย มาก;This chicken is delicious
คุณ กิน เผ็ด ได้ ไหม;Can you eat spicy food?
เรา ไป กิน ข้าว กัน;Let's go eat`, `
m;กิน อะไร ดี ครับ;What should we eat?
f;ฉัน อยาก กิน ปลา ค่ะ;I want to eat fish
m;เผ็ด ได้ ไหม ครับ;Is spicy food okay?
f;ได้ ค่ะ แต่ ไม่ เผ็ด มาก;Yes, but not too spicy
m;อร่อย ไหม ครับ;Is it good?
f;อร่อย มาก ค่ะ;It's delicious`),
    theme("home", "At home", "ที่บ้าน", "🏠", ["home"], `
บ้าน ของ ฉัน เล็ก;My house is small
แมว อยู่ บน เตียง;The cat is on the bed
เปิด ประตู หน่อย;Please open the door
ปิด ไฟ ด้วย;Turn off the light too
กุญแจ อยู่ ที่ไหน;Where's the key?
นั่ง ที่นี่ ได้;You can sit here`, `
m;กุญแจ อยู่ ที่ไหน ครับ;Where's the key?
f;อยู่ บน โต๊ะ ค่ะ;It's on the table
m;ไม่ เห็น ครับ;I don't see it
f;ดู ใน ถุง;Look in the bag
m;เห็น แล้ว ขอบคุณ ครับ;I see it now. Thank you`),
    theme("travel", "Getting around", "การเดินทาง", "🛺", ["places", "travel"], `
ห้องน้ำ อยู่ ที่ไหน;Where's the bathroom?
ตรงไป แล้ว เลี้ยว ซ้าย;Go straight and turn left
โรงเรียน อยู่ ใกล้ บ้าน;The school is near the house
สนามบิน ไกล มาก;The airport is very far
ผม จะ กลับ บ้าน;I'm going home
รถไฟ ถึง กี่ โมง;What time does the train arrive?`, `
f;ขอโทษ ค่ะ ตลาด อยู่ ที่ไหน;Excuse me, where is the market?
m;ตรงไป แล้ว เลี้ยว ขวา ครับ;Go straight, then turn right
f;ไกล ไหม คะ;Is it far?
m;ไม่ ไกล ครับ เดิน ไป ได้;No, it's not. You can walk there
f;ขอบคุณ มาก ค่ะ;Thank you very much`),
    theme("time", "Time and daily life", "เวลาและกิจวัตร", "⏰", ["time", "verbs"], `
ผม ตื่น หก โมง;I get up at six o'clock
ฉัน อาบน้ำ ตอน เช้า;I take a shower in the morning
เขา ทำงาน ทุก วัน;He works every day
ตอน เย็น เรา ดู ทีวี;In the evening we watch TV
คุณ นอน กี่ โมง;What time do you go to bed?
วันนี้ ฉัน ไม่ ทำงาน;I'm not working today`, `
m;พรุ่งนี้ ว่าง ไหม ครับ;Are you free tomorrow?
f;ว่าง ค่ะ ทำไม คะ;Yes. Why?
m;ไป ดู หนัง กัน ไหม ครับ;Do you want to go see a movie?
f;ดี ค่ะ กี่ โมง;Sure. What time?
m;หก โมง เย็น ครับ;Six in the evening`),
    theme("describe", "Describing things", "การบรรยายสิ่งต่าง ๆ", "🎨", ["describing", "colors", "animals"], `
ช้าง ตัว ใหญ่;The elephant is big
มด ตัว เล็ก;The ant is small
เสื้อ สี แดง สวย;The red shirt is pretty
หมา วิ่ง เร็ว;The dog runs fast
รองเท้า ใหม่ แพง;New shoes are expensive
แมว สี ดำ ตัว นี้ ของ ใคร;Whose black cat is this?`, `
f;คุณ ชอบ สี อะไร คะ;What color do you like?
m;ผม ชอบ สี เขียว ครับ;I like green
f;เสื้อ ตัว นี้ สวย ไหม คะ;Is this shirt pretty?
m;สวย ครับ แต่ ใหญ่ เกินไป;It's pretty, but it's too big
f;เอา ตัว เล็ก ดี กว่า;The small one is better`),
    theme("feel", "Feelings and health", "ความรู้สึกและสุขภาพ", "💪", ["feelings", "body"], `
ฉัน ง่วง แล้ว;I'm sleepy now
ผม ปวด หัว;I have a headache
น้อง กลัว หมา;My little sister is afraid of dogs
ดีใจ ที่ ได้ พบ คุณ;I'm happy to meet you
เขา ป่วย ต้อง ไป หา หมอ;He's sick and has to see a doctor
คุณ เจ็บ ที่ไหน;Where does it hurt?`, `
m;คุณ เป็น อะไร ครับ;What's wrong?
f;ฉัน ปวด ท้อง ค่ะ;I have a stomachache
m;ไป หา หมอ ไหม ครับ;Are you going to see a doctor?
f;ไม่เป็นไร ค่ะ อยาก นอน;I'm okay. I just want to sleep
m;หาย เร็ว เร็ว นะ ครับ;I hope you feel better soon`),
    theme("weather", "Weather and nature", "อากาศและธรรมชาติ", "🌦️", ["weather", "clothes"], `
วันนี้ อากาศ ดี;The weather is nice today
ฝน ตก หนัก;It's raining hard
ลม แรง มาก;It's really windy
ใส่ หมวก เพราะ แดด ร้อน;Wear a hat. It's really sunny
ฉัน ชอบ ทะเล มาก กว่า ภูเขา;I like the beach more than the mountains
อย่า ลืม ร่ม;Don't forget your umbrella`, `
f;ข้างนอก ฝน ตก ไหม คะ;Is it raining outside?
m;ตก ครับ;Yes, it is
f;คุณ มี ร่ม ไหม คะ;Do you have an umbrella?
m;มี ครับ ไป ด้วย กัน;Yes. We can share it
f;ขอบคุณ ค่ะ;Thank you`),
  ];
  D.add("extra2", `
น่า|รัก;nâa-rák;cute;คิวท์
เลี้ยว;líiao;turn;เทิร์น
บน;bon;on;ออน
ใน;nai;in;อิน
ว่าง;wâang;free (not busy);ฟรี
หนัง;nǎng;movie;มูฟ-วี
ที|วี;thii-wii;TV / television;ที-วี
พบ;phóp;meet;มีท
ปวด;bpùuat;ache;เอค
ท้อง;tháawng;stomach;สตั๊ม-มัค
หาย;hǎai;recover / lost;รี-คัฟ-เวอร์
นะ;ná;softening particle;นะ
หนัก;nàk;heavy;เฮฟ-วี
แรง;raaeng;strong;สตรอง
อย่า;yàa;do not;โดนท์
ลืม;luuem;forget;ฟอร์-เก็ต
ข้าง|นอก;khâang-nâawk;outside;เอาท์-ไซด์
ต้น;dtôn;Ton (a name);ต้น`);
})(typeof window !== "undefined" ? window : globalThis);
