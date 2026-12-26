/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the practice exams at A1, A2 and B1 ask for and no lesson taught yet: two themes for A1, two for A2, three
 * for B1. The words are those of the exams and their neighbors; the sentences are new, so the exams stay a test. Formats
 * are described in bank4.js. `more` holds further sentences for js/data/extra.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  const theme = g.addTheme, more = g.EXTRA_TEXT = g.EXTRA_TEXT || {};

  theme("signs1", ["Signs and messages", "ป้ายและข้อความ"], "🪧", ["I can understand short signs and notices, and ask what they mean.", "ฉันอ่านป้ายและข้อความสั้น ๆ เป็นภาษาอังกฤษเข้าใจ"], `
ป้าย;bpâai;sign;ไซน์;🪧
ยิน|ดี|ต้อน|รับ;yin-dii-dtâawn-ráp;welcome;เวล-คัม;🤗
สูบ|บุห|รี่;sùup-bù-rìi;smoke;สโมค;🚬;สูบ|บุ|หรี่
สระ|ว่าย|น้ำ;sà-wâai-náam;swimming pool;สวิม-มิง พูล;🏊;สะ|ว่าย|น้าม
ชั้น|เรียน;chán-riian;class;แคลส;🧑‍🏫
ข้าง|หน้า;khâang-nâa;in front;อิน ฟรันท์;⬆️
ข้าง|หลัง;khâang-lǎng;behind;บี-ฮายด์;⬇️
หมาย|เลข;mǎai-lêek;number;นัม-เบอร์;🔢
ซุป;súp;soup;ซูพ;🍲
อา|หาร|ทะ|เล;aa-hǎan-thá-lee;seafood;ซี-ฟู้ด;🦐
สัตว์|เลี้ยง;sàt-líiang;pet;เพ็ท;🐹;สัด|เลี้ยง
หิว|น้ำ;hǐu-náam;thirsty;เธิร์ส-ที;🥤;หิว|น้าม`, `
ห้าม สูบบุหรี่ ใน ห้อง นี้;You can't smoke in this room
สระว่ายน้ำ เปิด เก้า โมง เช้า;The swimming pool opens at nine in the morning
กรุณา ถอด รองเท้า;Please take off your shoes
ที่จอดรถ นี้ สำหรับ ลูกค้า เท่านั้น;This parking space is only for customers
อย่า พูด เสียงดัง ใน ห้องเรียน;Don't talk loudly in the classroom
ห้องน้ำ เสีย ใช้ ไม่ ได้;The bathroom is broken. You can't use it
รับ เงินสด เท่านั้น ไม่ รับ บัตร;Cash only. We don't take cards
ร้าน ปิด ตอน เที่ยง;The store closes at noon
ป้าย อยู่ ข้างหน้า ประตู;The sign is in front of the door`, `
m;ขอโทษ ครับ ป้าย นี้ บอก ว่า อะไร;Excuse me, what does this sign say?
f;บอก ว่า ห้าม สูบบุหรี่ ค่ะ;It says you can't smoke here
m;แล้ว สระว่ายน้ำ อยู่ ที่ไหน ครับ;And where is the swimming pool?
f;อยู่ ข้างหลัง โรงแรม ค่ะ;It is behind the hotel
m;ปิด กี่ โมง ครับ;What time does it close?
f;หก โมง เย็น ค่ะ กรุณา ถอด รองเท้า ด้วย;At six in the evening. Please take off your shoes`, `
f;ยินดีต้อนรับ ค่ะ กี่ คน คะ;Welcome! How many people?
m;สอง คน ครับ ผม หิวน้ำ มาก;Two. I am very thirsty
f;ดื่ม น้ำ ส้ม ไหม คะ;Would you like some orange juice?
m;ครับ แล้ว ขอ ซุป กับ อาหารทะเล;Yes, and soup and seafood, please
f;จ่าย บัตร หรือ เงินสด คะ;Do you want to pay by card or in cash?
m;เงินสด ครับ;In cash`);
  more.signs1 = `
หมายเลข ห้อง ของ คุณ คือ สี่ ร้อย ห้า;Your room number is four hundred five
กรุณา เงียบ นักเรียน กำลัง สอบ;Quiet, please. The students are taking an exam
เฉพาะ พนักงาน เท่านั้น;Staff only
อย่า เอา สัตว์เลี้ยง เข้า ร้าน;Don't take pets into the store
ลืม ร่ม ไว้ บน รถเมล์;I left my umbrella on the bus
ยินดีต้อนรับ นักเรียน ใหม่ ของเรา;Welcome to our new students
ชั้นเรียน อยู่ ข้างหลัง สวน;The class is behind the garden
วันนี้ ลด ราคา ชิ้น ละ ยี่สิบ บาท;On sale today: twenty baht a piece
แมว นอน ใต้ โต๊ะ ข้างหน้า หน้าต่าง;The cat sleeps under the table in front of the window
ป้าย บอก ว่า ห้าม เอา ซุป เข้า ห้องเรียน;The sign says you can't bring soup into the classroom
ขอ อาหารทะเล กับ น้ำ ผม หิวน้ำ;Seafood and water, please. I am thirsty
สั่ง แท็กซี่ ทาง โทรศัพท์;Order a taxi by phone
เบอร์ โทร ของ โรงแรม คือ อะไร;What is the hotel's phone number?
สัตว์ ใน สวน นี้ ไม่ ใช่ สัตว์เลี้ยง;The animals in this garden are not pets
เงิน อยู่ ข้างหลัง หนังสือ เล่ม นี้;The money is behind this book`;

  theme("about1", ["Me and my class", "ฉันและเพื่อนในห้อง"], "🧑‍🤝‍🧑", ["I can say more about myself, spell my name, and say what is the same and what is different.", "ฉันเล่าเรื่องตัวเอง สะกดชื่อ และบอกว่าอะไรเหมือนหรือต่างกันได้"], `
สะ|กด;sà-gòt;spell;สเปล;🔤
เหมือน|กัน;mǔuean-gan;same (as each other);เซม;🟰
ต่าง|กัน;dtàang-gan;different;ดิฟ-เฟอ-เรินท์;🔀
มี|ความ|สุข;mii-khwaam-sùk;happy;แฮพ-พี;😊
ของ|เรา;khǎawng-rao;our;เอา-เออร์;🫂
ทั้ง|สอง;tháng-sǎawng;both;โบธ;2️⃣
บาง|อย่าง;baang-yàang;something;ซัม-ธิง;🎁
กี|ตาร์;gii-dtâa;guitar;กิ-ทาร์;🎸;กี|ต้า
สี|น้ำ|เงิน;sǐi-nám-ngoen;blue;บลู;🟦;สี|น้าม|เงิน
สุข|สันต์|วัน|เกิด;sùk-sǎn-wan-gòoet;happy birthday;แฮพ-พี เบิร์ธ-เดย์;🎂
เพื่อน|ร่วม|ห้อง;phûuean-rûuam-hâwng;classmate;แคลส-เมท;🧑‍🎓
ซอย;saawy;side street;ไซด์ สตรีท;🏘️`, `
คุณ สะกด ชื่อ ของ คุณ ยังไง;How do you spell your name?
ภาพ ทั้งสอง เหมือนกัน;The two pictures are the same
สี ของ รถ ต่างกัน;The colors of the cars are different
พ่อแม่ ของเรา เป็น พยาบาล;Our parents are nurses
ผม ชอบ ดนตรี เพราะ พี่ เล่น กีตาร์;I like music because my brother plays the guitar
วันนี้ ฉัน มีความสุข มาก;I am very happy today
ปกติ ฉัน ไป โรงเรียน โดย รถเมล์;I usually go to school by bus
เล่า เรื่อง บ้าน ของ คุณ หน่อย;Please tell me about your home
ชั้นเรียน เริ่ม แปด โมง ครึ่ง;The class starts at half past eight`, `
f;ทุกคน นี่ คือ เพื่อนร่วมห้อง ใหม่ ค่ะ;Everyone, this is your new classmate
m;สวัสดี ครับ ผม ชื่อ ต้น;Hello. My name is Ton
f;สะกด ยังไง คะ;How do you spell that?
m;ผม เขียน ให้ ครับ;I will write it for you
f;คุณ ชอบ ทำ อะไร บ้าง คะ;What do you like to do?
m;ผม ชอบ กีฬา กับ ดนตรี ครับ;I like sports and music`, `
f;สุขสันต์วันเกิด นี่ บางอย่าง ให้ คุณ;Happy birthday! Here is something for you
m;ร่ม สีน้ำเงิน สวย มาก ครับ;A blue umbrella! It is very pretty
f;เพราะ ตอนนี้ ฝน ตก ทุก วัน;Because it rains every day now
m;พ่อแม่ ของ ผม ก็ ให้ ร่ม;My parents gave me an umbrella too
f;สี เหมือนกัน ไหม;Is it the same color?
m;ต่างกัน ครับ ผม มีความสุข มาก;No, it is different. I am very happy`);
  more.about1 = `
กระเป๋า ใบ แดง อยู่ ใต้ หน้าต่าง;The red bag is under the window
น้องชาย สูง แต่ พี่ชาย เตี้ย;My little brother is tall, but my big brother is short
พวกเรา อยู่ ใน ซอย เดียว กัน;We live on the same side street
อ่าน ข้อความ แล้ว เลือก คำตอบ;Read the message and choose the answer
อาชีพ ของ คุณ คือ อะไร;What is your job?
เขา ชวน ฉัน ไป เล่น กีฬา;He is asking me to play sports with him
ใน ภาพ มี หมา กับ ดาว;There is a dog and a star in the picture
คำตอบ ของ เขา สั้น เกินไป;His answer is too short
ฉัน ชอบ ก๋วยเตี๋ยว เขา ชอบ แกง;I like noodles and he likes curry
เพื่อนร่วมห้อง พูด ว่า สุขสันต์วันเกิด;My classmates said happy birthday
ตอบ คำถาม เป็น ประโยค;Answer the questions in sentences
ฉัน อ่าน หนังสือ เกี่ยวกับ สัตว์;I am reading a book about animals
ปู่ ของ เขา แก่ แล้ว จึง เดิน ช้า;His grandfather is old, so he walks slowly
รูป นี้ มี ฟ้า กับ แม่น้ำ;There is sky and a river in this picture
บ้าน ของเรา มี สอง ห้องนอน;Our house has two bedrooms
เงิน ห้า บาท อยู่ ใน กระเป๋า;There are five baht in the bag
ร้าน อยู่ หลัง โรงเรียน ของ เรา;The store is behind our school
เจอ กัน วันจันทร์ ที่ ร้าน อาหาร;See you on Monday at the restaurant`;

  theme("trip2", ["Plans and trips", "แผนและการเดินทาง"], "🧳", ["I can plan a trip, understand announcements, and say what I prefer.", "ฉันวางแผนเที่ยว ฟังประกาศ และบอกว่าชอบอะไรมากกว่าได้"], `
วัน|หยุด|ยาว;wan-yùt-yaao;vacation;เว-เค-ชัน;🏖️
ทริป;thríp;trip;ทริพ;🗺️
วาง|แผน;waang-phǎaen;make a plan;เมค อะ แพลน;📋
ชาน|ชา|ลา;chaan-chaa-laa;platform;แพลท-ฟอร์ม;🚉
ผู้|โดย|สาร;phûu-dooi-sǎan;passenger;แพส-เซิน-เจอร์;💺
แขก;khàaek;guest;เกสท์;🛎️
กาง|เต็นท์;gaang-dtén;go camping;โก แคม-พิง;⛺;กาง|เต๊น
บัน|ได;ban-dai;stairs;สแตร์ซ;🪜
วิว;wiu;view;วิว;🌄
แมลง;má-laaeng;insect;อิน-เซคท์;🐞;มะ|แลง
ดึก;dùek;late at night;เลท แอท ไนท์;🌃
โปรด|ทราบ;bpròot-sâap;attention, please;แอท-เทน-ชัน พลีส;📢;โปรด|ซาบ
เยอะ;yóe;a lot;อะ ล็อท;➕
เอา|มา;ao-maa;bring;บริง;🫴
ชอบ|มาก|กว่า;châawp-mâak-gwàa;prefer;พรี-เฟอร์;💚
กิ|โล;gì-loo;kilo;คี-โล;⚖️`, `
เรา วางแผน ทริป ไป เกาะ;We are planning a trip to an island
รถไฟ จะ ออก จาก ชานชาลา สอง;The train will leave from platform two
ผู้โดยสาร ต้อง ถือ บัตร;Passengers have to carry a card
ฉัน ไม่ ชอบ กางเต็นท์ เพราะ มี แมลง เยอะ;I don't like camping because there are a lot of insects
ผม ชอบมากกว่า ถ้า ไป กับ เพื่อน;I prefer to go with friends
เอามา ให้ ฉัน หน่อย;Please bring it to me
ลิฟต์ เสีย ใช้ บันได นะ;The elevator is broken. Use the stairs
แขก ชอบ วิว จาก ห้อง นี้;The guests like the view from this room
เมื่อวาน เรา นอน ดึก;Yesterday we went to bed late at night`, `
f;วันหยุดยาว นี้ คุณ จะ ไป ที่ไหน;Where are you going on your vacation?
m;เรา วางแผน ไป เกาะ ครับ;We are planning to go to an island
f;พัก ที่ โรงแรม หรือ กางเต็นท์ คะ;Are you staying at a hotel or camping?
m;กางเต็นท์ ครับ ชอบมากกว่า เพราะ วิว สวย;Camping. I prefer it because the view is beautiful
f;ระวัง แมลง นะ;Watch out for the insects
m;ครับ ผม จะ เอา ยา ไป ด้วย;Yes, I will take some medicine with me`, `
m;โปรดทราบ รถไฟ ไป เชียงใหม่ มา ช้า สิบ นาที;Attention, please. The train to Chiang Mai is ten minutes late
f;คุณ ได้ยิน ไหม;Did you hear that?
m;ได้ยิน ครับ ชานชาลา เดิม หรือ เปล่า;Yes. Is it still the same platform?
f;ไม่ เรา ต้อง ไป ชานชาลา ห้า;No, we have to go to platform five
m;กระเป๋า ของ ผม หนัก ยี่สิบ กิโล;My bag weighs twenty kilos
f;งั้น อย่า ใช้ บันได เลย;Then let's not take the stairs`);
  more.trip2 = `
กล้อง ของ ผม อยู่ กับ แขก;The guest has my camera
เรา ไป เที่ยว ทริป เดียว สาม เกาะ;We visited three islands on one trip
ส่ง ข้อความ มา ถ้า เปลี่ยน แผน;Send me a message if you change your plan
ใน เดือน นี้ มี ทัวร์ เยอะ;There are lots of tours this month
คน ไทย กับ แขก กิน ด้วย กัน;The Thais and their guests ate together
เงิน จำนวน นี้ ยัง ไม่ พอ;This amount of money is not enough yet
ผม จะ เอามา สอง ใบ;I will bring two of them
กิจกรรม นี้ สำหรับ ผู้ใหญ่ เท่านั้น;This activity is only for adults
โปรดทราบ รถ จะ ออก ใน ห้า นาที;Attention, please. The bus will leave in five minutes
วันหยุดยาว ปี ที่ ผ่าน มา เรา ไป ทาง เหนือ;On our last vacation we went to the northeast
รูป ที่ ฉัน ชอบ อยู่ ใน คอมพิวเตอร์;My favorite picture is on the computer
ค่า ห้อง ราคา หก พัน ห้า ร้อย บาท;The room costs six thousand five hundred baht`;

  theme("past2", ["Telling what happened", "เล่าเรื่องที่เกิดขึ้น"], "📖", ["I can tell a short story: how it began, what happened suddenly, and how it ended.", "ฉันเล่าเรื่องสั้น ๆ ได้ว่าเริ่มยังไง เกิดอะไรขึ้น และจบยังไง"], `
ตอน|แรก;dtaawn-râaek;in the beginning;อิน เดอะ บี-กิน-นิง;🎬
ทัน|ใด|นั้น;than-dai-nán;suddenly;ซัด-เดิน-ลี;⚡
ครั้ง|หนึ่ง;khráng-nùeng;once;วันซ์;1️⃣
คน|เดียว;khon-diiao;alone;อะ-โลน;🧍
ของ|ตัว|เอง;khǎawng-dtuua-eeng;one's own;วันส์ โอน;🔐
ไหม้;mâi;burn;เบิร์น;🔥
วิ|ดี|โอ;wí-dii-oo;video;วิ-ดี-โอ;🎥
วิ|ธี|ทำ;wí-thii-tham;recipe;เร-ซิ-พี;📜
การ|บ้าน;gaan-bâan;homework;โฮม-เวิร์ค;📝
งาน|เลี้ยง;ngaan-líiang;party;พาร์-ที;🎉
ร้าน|ขนม|ปัง;ráan-khà-nǒm-bpang;bakery;เบ-เคอ-รี;🥐;ร้าน|ขะ|หนม|ปัง
เด็ก|ทา|รก;dèk-thaa-rók;baby;เบ-บี;👶
ปก|ป้อง;bpòk-bpâwng;protect;โพร-เทคท์;🛡️
ยอด|เยี่ยม;yâawt-yîiam;wonderful;วัน-เดอร์-ฟูล;🌟
ลด|รา|คา;lót-raa-khaa;on sale;ออน เซล;🏷️
ผู้|เขียน;phûu-khǐian;writer;ไรท์-เทอร์;✍️
ล่า|สุด;lâa-sùt;latest;เล-ทิสท์;🆕
เหล่า|นี้;lào-níi;these;ดีซ;👇
มี|ปัญ|หา;mii-bpan-hǎa;have trouble;แฮฟ ทรับ-เบิล;⚠️`, `
ตอนแรก ผม ทำ อาหาร ไม่ เป็น;In the beginning I couldn't cook
ผม ดู วิดีโอ แล้ว ทำ ตาม วิธีทำ;I watched a video and followed the recipe
ครั้งหนึ่ง ฉัน ทำ ข้าว ไหม้;Once I burned the rice
เขา ชอบ กิน ข้าว คนเดียว;He likes to eat alone
งานเลี้ยง สนุก มาก ทุกคน มีความสุข;The party was great. Everyone was happy
ทันใดนั้น ไฟ ก็ ดับ;Suddenly the lights went out
แม่ ช้าง ปกป้อง ลูก;The mother elephant protects her baby
น้อง ทำ การบ้าน เสร็จ แล้ว;My little sister has finished her homework
เขา มี ร้านขนมปัง ของตัวเอง;He has his own bakery`, `
f;เมื่อวาน งานเลี้ยง เป็น ยังไง บ้าง;How was the party yesterday?
m;ตอนแรก ผม ทำ เค้ก ไหม้;In the beginning, I burned the cake
f;แล้ว คุณ ทำ ยังไง;So what did you do?
m;ผม ไป ร้านขนมปัง ซื้อ อัน ใหม่;I went to the bakery and bought a new one
f;ทุกคน ชอบ ไหม;Did everyone like it?
m;ชอบ ครับ เขา ว่า ยอดเยี่ยม;Yes. They said it was wonderful`, `
m;ครั้งหนึ่ง โทรศัพท์ ของ ผม หาย;Once I lost my phone
f;หาย ที่ไหน คะ;Where did you lose it?
m;บน รถไฟ ครับ ผม นั่ง คนเดียว แล้ว ก็ หลับ;On the train. I was sitting alone and I fell asleep
f;มี ขโมย หรือ คะ;Was there a thief?
m;ไม่ ครับ เพื่อน ใหม่ เก็บ ไว้ ให้;No. A new friend kept it for me
f;เรื่อง นี้ จบ ดี นะ;That story has a good ending`);
  more.past2 = `
โทรศัพท์ กับ คอมพิวเตอร์ กำลัง ลดราคา;Phones and computers are on sale
ช้าง หนัก กว่า สาม พัน กิโล;An elephant weighs more than three thousand kilos
เด็กทารก นอน ทั้ง วัน;The baby sleeps the whole day
หัวหน้า ช้าง เป็น ตัว ที่ แก่ ที่สุด;The leader of the elephants is the oldest one
คน ต้อง ปกป้อง ป่า;People must protect the forest
สุดท้าย พวกเขา กลับบ้าน ด้วย กัน;In the end they went home together
อย่า ลืม เขียน อีเมล หา เพื่อน สนิท;Don't forget to write an email to your best friend
วันนี้ ฉัน ยุ่ง เพราะ มี สอบ;I am busy today because I have an exam
ทันใดนั้น เด็กทารก ก็ ร้องไห้;Suddenly the baby started to cry
วิธีทำ ใน วิดีโอ นี้ ง่าย มาก;The recipe in this video is very easy
ผู้เขียน เล่า เรื่อง นี้ ยอดเยี่ยม;The writer tells this story wonderfully
หลังจาก ทำ การบ้าน เรา กิน ของหวาน;After doing our homework we ate dessert
ของ เหล่านี้ ลดราคา ถึง วันศุกร์;These things are on sale until Friday
ข่าว ล่าสุด บอก ว่า มี พายุ;The latest news says that there is a storm
ถ้า มีปัญหา โทร หา ผม;If you have trouble, call me
ผู้เขียน ย้าย ไป อยู่ เกาะ;The writer moved to an island
เพลง ล่าสุด ของ เขา เพราะ มาก;His latest song is beautiful
เขา ซื้อ ของขวัญ ให้ ภรรยา;He bought a gift for his wife`;

  theme("course4", ["Courses and services", "คอร์สเรียนและบริการ"], "🗓️", ["I can choose a course or a service from a description, and join a club.", "ฉันอ่านคำอธิบายแล้วเลือกคอร์สหรือบริการ และสมัครชมรมได้"], `
คอร์ส;kháawt;course;คอร์ส;🎓;ค้อด
ชม|รม;chom-rom;club;คลับ;👥
ผู้|เชี่ยว|ชาญ;phûu-chîiao-chaan;expert;เอกซ์-เพิร์ท;🧠
ช่าง|ประ|ปา;châang-bprà-bpaa;plumber;พลัม-เมอร์;🚰
ออน|ไลน์;aawn-laai;online;ออน-ไลน์;🌐
ตู้;dtûu;locker / cabinet;ล็อค-เคอร์;🗄️
ยก|เว้น;yók-wén;except;เอ็กซ์-เซ็พท์;🚫
อุป|กรณ์;ùp-bpà-gaawn;equipment;อิ-ควิพ-เมินท์;🛠️;อุบ|ปะ|กอน
ฝาก;fàak;leave with someone;ลีฟ วิธ ซัม-วัน;🎒
บท|ความ;bòt-khwaam;article;อาร์-ทิ-เคิล;📰
นิตย|สาร;nít-dtà-yá-sǎan;magazine;แมก-กา-ซีน;📔;นิด|ตะ|ยะ|สาน
เข้า|ร่วม;khâo-rûuam;join;จอยน์;🙋
คอน|เสิร์ต;khaawn-sòoet;concert;คอน-เซิร์ท;🎤;คอน|เสิด
นา|ฬิ|กา|ปลุก;naa-lí-gaa-bplùk;alarm clock;อะ-ลาร์ม คล็อค;⏰
เมตร;méet;meter;มี-เทอร์;📏;เม้ด
ศูนย์|กลาง;sǔun-glaang;center;เซน-เทอร์;🎯;สูน|กลาง
ให้|ยืม;hâi-yuuem;lend;เลนด์;🤲
บรร|ยาย;ban-yaai;describe;ดิส-ไครบ์;🖼️;บัน|ยาย
เกม;geem;game;เกม;🎮
บท|เรียน;bòt-riian;lesson;เลส-เซิน;📖`, `
คอร์ส นี้ เรียน ออนไลน์ ได้;You can take this course online
ใคร ก็ เข้าร่วม ชมรม ได้;Anyone can join the club
อุปกรณ์ ทุก อย่าง อยู่ ใน ตู้;All the equipment is in the locker
เรา เปิด ทุก วัน ยกเว้น วันจันทร์;We are open every day except Monday
ช่างประปา จะ มา พรุ่งนี้ เช้า;The plumber will come tomorrow morning
ฉัน อ่าน บทความ นี้ ใน นิตยสาร;I read this article in a magazine
ฝาก กระเป๋า ไว้ ที่ โรงแรม ได้ ไหม;Can I leave my bag at the hotel?
เพื่อน ให้ยืม นาฬิกาปลุก;My friend lent me an alarm clock
สระว่ายน้ำ ยาว ยี่สิบ ห้า เมตร;The pool is twenty-five meters long`, `
f;ฉัน อยาก เรียน ถ่ายรูป ค่ะ มี คอร์ส ไหม;I would like to learn photography. Do you have a course?
m;มี ครับ เรียน ออนไลน์ หรือ ที่ ชมรม;Yes. Do you want to study online or at the club?
f;ที่ ชมรม ค่ะ ต้อง มี กล้อง ของตัวเอง ไหม;At the club. Do I need my own camera?
m;ไม่ ต้อง ครับ เรา ให้ยืม อุปกรณ์;No, we lend you the equipment
f;ใคร สอน คะ;Who teaches it?
m;ผู้เชี่ยวชาญ จาก นิตยสาร ครับ;An expert from a magazine`, `
m;น้ำ ใน ห้องน้ำ ไม่ ไหล ครับ;There is no water in the bathroom
f;ฉัน จะ โทร หา ช่างประปา ค่ะ;I will call the plumber
m;เขา มา ได้ เมื่อไหร่ ครับ;When can he come?
f;พรุ่งนี้ ค่ะ คุณ อยู่ บ้าน ไหม;Tomorrow. Will you be at home?
m;อยู่ ครับ ยกเว้น ตอน เที่ยง;Yes, except at noon
f;งั้น ฝาก กุญแจ ไว้ กับ ฉัน ได้ ค่ะ;Then you can leave the key with me`);
  more.course4 = `
คอนเสิร์ต อยู่ ที่ ศูนย์กลาง ของ เมือง;The concert is in the center of the city
ของ ใน ตู้ เป็น ของ ใคร;Whose things are in the locker?
ฉัน เลือก คอร์ส นี้ เพราะ ไม่ แพง;I chose this course because it isn't expensive
อย่า ลืม คืน หนังสือ ที่ เพื่อน ให้ยืม;Don't forget to give back the books your friend lent you
บทความ นี้ บรรยาย ชีวิต ของ กัปตัน;This article describes the life of a captain
เข้าร่วม คอนเสิร์ต ที่ ศูนย์กลาง เมือง ฟรี;Join the concert in the city center for free
ตั้ง นาฬิกาปลุก ก่อน นอน;Set the alarm clock before you go to bed
ร้าน อยู่ ห่าง แค่ สิบ เมตร;The store is only ten meters away
บทเรียน ออนไลน์ มี เกม สำหรับ เด็ก;The online lesson has a game for children
ช่วย บรรยาย กระเป๋า ที่ หาย หน่อย;Please describe the bag that was lost
เด็ก เล่น เกม หลังจาก เรียน บทเรียน แรก;The children play a game after the first lesson`;

  theme("mind4", ["What people think", "สิ่งที่คนคิดและรู้สึก"], "💭", ["I can say what I expected, what went wrong, and why something was worth it.", "ฉันบอกได้ว่าคาดหวังอะไร ผิดหวังเรื่องอะไร และทำไมสิ่งหนึ่งจึงคุ้มค่า"], `
คาด|ว่า;khâat-wâa;expect;เอ็กซ์-เพ็คท์;🔮
ผิด|หวัง;phìt-wǎng;disappointed;ดิส-แอพ-พอยน์-ทิด;😞
แปลก|ใจ;bplàaek-jai;surprised;เซอร์-ไพรส์ด;😲
ประ|หม่า;bprà-màa;nervous;เนอร์-เวิส;😬
บ่น;bòn;complain;คอม-เพลน;😤
ข้อ|ผิด|พลาด;khâaw-phìt-phlâat;mistake;มิส-เทค;❌
ข้อ|ดี;khâaw-dii;advantage;แอด-แวน-ทิจ;👍
ทุก|อย่าง;thúk-yàang;everything;เอฟ-รี-ธิง;💯
อย่าง|น้อย;yàang-náawy;at least;แอท ลีสท์;📉
น้อย|กว่า;náawy-gwàa;less;เลส;➖
คุ้ม|ค่า;khúm-khâa;worth it;เวิร์ธ อิท;💎
ขึ้น|อยู่|กับ;khûen-yùu-gàp;depend on;ดี-เพนด์ ออน;⚖️
เป็น|ไป|ได้;bpen-bpai-dâi;possible;พอส-ซิ-เบิล;🤞
ทาง|เลือก;thaang-lûueak;choice;ชอยซ์;🔱
แก้|ปัญ|หา;gâae-bpan-hǎa;solve a problem;โซลฟ์ อะ พรอบ-เบลม;🧩
คง;khong;probably;พรอบ-บับ-ลี;🤔
ดู|เหมือน;duu-mǔuean;seem;ซีม;👀
เสีย|ดาย;sǐia-daai;what a pity;วอท อะ พิ-ที;💔
เพลิด|เพลิน;phlôoet-phlooen;enjoy oneself;เอน-จอย วัน-เซลฟ์;🎡
น่า|จะ;nâa-jà;should (probably);ชู้ด;🤔
ยอม;yaawm;be willing to;บี วิล-ลิง ทู;🙆
เกิน;gooen;go over (an amount);โก โอ-เวอร์;⬆️
น่า|เบื่อ;nâa-bùuea;boring;บอ-ริง;🥱`, `
ผม คาดว่า จะ มี คน มา เยอะ;I expected a lot of people to come
เขา คง ไม่ มา แล้ว;He probably isn't coming
ฉัน ผิดหวัง กับ อาหาร ที่ ร้าน นั้น;I was disappointed with the food at that restaurant
ทุกอย่าง ขึ้นอยู่กับ อากาศ;Everything depends on the weather
รอ อย่างน้อย หนึ่ง ชั่วโมง;Wait for at least one hour
เดิน ไป ใช้ เงิน น้อยกว่า ขับ รถ;Walking costs less than driving
ทุกคน ทำ ข้อผิดพลาด ได้;Everybody makes mistakes
ดูเหมือน ว่า เขา ประหม่า;He seems nervous
เหนื่อย แต่ คุ้มค่า;It was tiring, but it was worth it`, `
f;หนัง เรื่อง นั้น เป็น ยังไง บ้าง;How was that movie?
m;ผิดหวัง ครับ ผม คาดว่า จะ สนุก กว่า นี้;I was disappointed. I expected it to be more fun
f;เสียดาย นะ คน พูด ถึง เยอะ มาก;What a pity. So many people talked about it
m;ข้อดี คือ เพลง เพราะ;The advantage is that the music is beautiful
f;แล้ว คุ้มค่า ไหม;So was it worth it?
m;ขึ้นอยู่กับ ว่า คุณ ชอบ เพลง ไหม;It depends on whether you like music`, `
m;พรุ่งนี้ ผม ต้อง พูด ให้ คน ร้อย คน ฟัง;Tomorrow I have to speak in front of a hundred people
f;ประหม่า ไหม;Are you nervous?
m;มาก ครับ ผม กลัว ทำ ข้อผิดพลาด;Very. I am afraid of making mistakes
f;เป็นไปได้ แต่ คง ไม่ มี ใคร เห็น;It's possible, but probably nobody will notice
m;คุณ มี วิธี แก้ปัญหา ไหม;Do you have a way to solve the problem?
f;ฝึก พูด อย่างน้อย สาม ครั้ง;Practice at least three times`);
  more.mind4 = `
อย่า บ่น เลย เรา ไม่ มี ทางเลือก;Don't complain. We have no choice
ฉัน แปลกใจ ที่ เขา จำ ฉัน ได้;I was surprised that he remembered me
เด็ก เด็ก เพลิดเพลิน กับ ของเล่น;The children enjoyed themselves with the toys
เขา แนะนำ ให้ ฉัน พักผ่อน;He suggested that I relax
เขา บ่น ว่า หนัง น่าเบื่อ;He complained that the movie was boring
ข้อดี ของ รถไฟ คือ ไม่ มี รถ ติด;The advantage of the train is that there are no traffic jams
เป็นไปได้ ไหม ที่ จะ แก้ปัญหา วันนี้;Is it possible to solve the problem today?
เสียดาย ที่ คุณ ไม่ มา เรา เพลิดเพลิน มาก;What a pity you didn't come. We enjoyed ourselves so much
ดูเหมือน เรา มี ทางเลือก สอง ทาง;It seems that we have two choices
เขา น่าจะ ถึง แล้ว;He should be there by now
แม่ ไม่ ยอม ให้ น้อง ไป คนเดียว;Mother isn't willing to let my brother go alone
รอ เกิน หนึ่ง ชั่วโมง แล้ว;We have waited for more than an hour
งาน นี้ น่าเบื่อ แต่ เขา ยอม ทำ;This job is boring, but he is willing to do it
คน มา เกิน ร้อย คน น่าจะ พอ แล้ว;More than a hundred people came. That should be enough`;

  theme("world4", ["Science, places and journeys", "วิทยาศาสตร์ สถานที่ และการเดินทาง"], "🔬", ["I can follow a text about science, nature or a journey.", "ฉันอ่านเรื่องวิทยาศาสตร์ ธรรมชาติ และการเดินทางเข้าใจ"], `
นัก|วิท|ยา|ศาสตร์;nák-wít-thá-yaa-sàat;scientist;ไซ-เอิน-ทิสท์;🧑‍🔬;นัก|วิด|ทะ|ยา|สาด
การ|ทด|ลอง;gaan-thót-laawng;experiment;เอ็กซ์-เพอ-ริ-เมินท์;⚗️
อุท|ยาน|แห่ง|ชาติ;ùt-thá-yaan-hàeng-châat;national park;แนช-ชัน-เนิล พาร์ค;🏞️;อุด|ทะ|ยาน|แห่ง|ชาด
ผู้|มา|เยือน;phûu-maa-yuuean;visitor;วิส-ซิ-เทอร์;🚶
เมฆ|มาก;mêek-mâak;cloudy;คลาว-ดี;☁️;เมก|มาก
ลม|แรง;lom-raaeng;windy;วิน-ดี;🌬️
หาว;hǎao;yawn;ยอน;🥱
เสียง|รบ|กวน;sǐiang-róp-guuan;noise;นอยซ์;📣
พลาส|ติก;phláat-dtìk;plastic;แพลส-ติค;🧴;พล้าด|ติก
ทาง|รถ|ไฟ;thaang-rót-fai;railroad;เรล-โรด;🛤️
ทุ่ง|นา;thûng-naa;rice field;ไรซ์ ฟีลด์;🌾
กัป|ตัน;gàp-dtan;captain;แคพ-เทิน;🧑‍✈️
เมือง|หลวง;muueang-lǔuang;capital city;แคพ-พิ-เทิล ซิ-ที;🏛️
การ|เดิน|ทาง;gaan-dooen-thaang;journey;เจอร์-นี;🧭
ไว|ยา|กรณ์;wai-yaa-gaawn;grammar;แกรม-มาร์;📘;ไว|ยา|กอน
ชีส;chíit;cheese;ชีส;🧀;ชี้ด
ไว้;wái;keep (for later, particle);
ขวบ;khùuap;classifier: years of a child's age;
ลำ;lam;classifier: boats and planes;
เชือก;chûueak;rope;โรพ;🪢
ยิ่ง;yîng;the more;เดอะ มอร์;📈
หิ|มะ;hì-má;snow;สโนว์;❄️`, `
นักวิทยาศาสตร์ กำลัง ทำ การทดลอง;The scientist is doing an experiment
ใน อุทยานแห่งชาติ ห้าม ใช้ ถุง พลาสติก;You must not use plastic bags in the national park
วันนี้ เมฆมาก และ ลมแรง;It is cloudy and windy today
เมื่อ เห็น คน หาว เรา ก็ หาว;When we see someone yawn, we yawn
กัปตัน บอก ว่า เรือ จะ ออก ช้า;The captain says that the ship will leave late
ทางรถไฟ ผ่าน ทุ่งนา;The railroad goes past rice fields
การเดินทาง ไป เมืองหลวง ใช้ เวลา ห้า ชั่วโมง;The journey to the capital takes five hours
ผู้มาเยือน ชอบ เรือ ไม้ ลำ นี้;Visitors like this wooden boat
ผม นอน ไม่ หลับ เพราะ เสียงรบกวน;I can't sleep because of the noise`, `
f;อุทยานแห่งชาติ เปิด กี่ โมง คะ;What time does the national park open?
m;หก โมง เช้า ครับ แต่ วันนี้ ลมแรง;At six in the morning, but it is windy today
f;เรา ไป เรือ ได้ ไหม;Can we go by boat?
m;กัปตัน บอก ว่า รอ ก่อน ครับ;The captain says we should wait
f;ลูก ของ ฉัน อายุ แปด ขวบ ไป ได้ ไหม;My child is eight. Can she go?
m;ได้ ครับ ผู้มาเยือน ทุกคน ต้อง ใส่ เสื้อ นี้;Yes. All visitors have to wear this`, `
m;คุณ ทำงาน อะไร ครับ;What do you do?
f;ฉัน เป็น นักวิทยาศาสตร์ ค่ะ;I am a scientist
m;คุณ ทำ การทดลอง เรื่อง อะไร;What are your experiments about?
f;เรื่อง การ นอน ค่ะ ทำไม คน เรา หาว;About sleep. Why people yawn
m;ผม หาว ทุก ครั้ง ที่ เรียน ไวยากรณ์;I yawn every time I study grammar
f;ยิ่ง เบื่อ คน ก็ ยิ่ง หาว;The more bored people are, the more they yawn`);
  more.world4 = `
เก็บ ชีส ไว้ ใน ตู้เย็น;Keep the cheese in the refrigerator
ใช้ เชือก ผูก เรือ;Use a rope to tie the boat
ผู้มาเยือน ซื้อ เรือ พลาสติก ลำ เล็ก;The visitor bought a small plastic boat
ตอน อายุ สิบ ขวบ ผม อยู่ ใกล้ ทางรถไฟ;When I was ten, I lived near the railroad
เมืองหลวง ของ ประเทศ นี้ เมฆมาก และ มี หิมะ;The capital of this country is cloudy and has snow
ฉัน ทำ ข้อผิดพลาด เรื่อง ไวยากรณ์ บ่อย;I often make mistakes in grammar
เด็ก วิ่ง ผ่าน ทุ่งนา ไป ที่ ทางรถไฟ;The children ran through the rice fields to the railroad
ผูก เชือก ให้ แน่น ก่อน ลมแรง;Tie the rope tightly before it gets windy
ช้าง สาม เชือก เดิน ใน หิมะ;Three elephants are walking in the snow`;
})(typeof window !== "undefined" ? window : globalThis);
