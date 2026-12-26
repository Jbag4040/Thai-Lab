/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Grammar that the practice exams ask for and the earlier lessons left out: a little at A1, A2 and B1, and what makes
 * B2 different. js/lang/*.js place them, A1, A2x and B1x in the section that prepares for the level's exam. Every Thai word must be in the dictionary.
 * The sentences are never those of the exams. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  const T = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  const E = (t) => t.trim().split("\n").map((l) => { const [en, th] = l.split(";"); return { en, th }; });
  const G = g.GRAMMAR2;
  G.th.A1 = [
    { id: "g-rules", title: "Rules on signs", icon: "🚷", notes: ["ห้าม (hâam) before a verb means it is forbidden. อย่า (yàa) is a softer \"don't\". กรุณา (gà-rú-naa) is the \"please\" of signs.", "เท่านั้น (thâo-nán) at the end means \"only\", and เฉพาะ (chà-pháw) says it in front."], sentences: T(`
ห้าม ถ่ายรูป;No photos
อย่า วิ่ง ใน ห้องเรียน;Don't run in the classroom
กรุณา รอ ข้างหน้า;Please wait in front
เงินสด เท่านั้น;Cash only
เฉพาะ นักเรียน;Students only`) },
  ];
  G.th.B2 = [
    { id: "g-people", title: "Words for people: นัก, ผู้, ช่าง, ชาว", icon: "🧑‍🎨", notes: ["นัก (nák) makes someone who does it by training or habit: เรียน study, นักเรียน student. ผู้ (phûu) is \"the one who\", often formal: ฟัง listen, ผู้ฟัง listener. ช่าง (châang) is a skilled worker, ชาว (chaao) belongs to a place or way of life.", "In the exam you get the bare word and add the right front piece."], sentences: T(`
นักวิทยาศาสตร์ ทำ การทดลอง;The scientist does an experiment
ผู้โดยสาร ต้อง รอ;The passengers have to wait
ช่างประปา มา แล้ว;The plumber has come
ชาวประมง ออก เรือ ตอน ดึก;The fishermen go out late at night
ผู้เชี่ยวชาญ ให้ คำแนะนำ;The expert gives advice`) },
    { id: "g-naa", title: "น่า: how it makes you feel", icon: "😱", notes: ["น่า (nâa) before a verb or feeling makes \"it makes you want to\" or \"-ing\": กลัว fear, น่ากลัว frightening; เบื่อ bored, น่าเบื่อ boring; กิน eat, น่ากิน looks tasty.", "การ (gaan) names an action, การเดินทาง the journey. ความ (khwaam) names a state or feeling, ความเงียบ silence. So one root gives several words: เบื่อ, น่าเบื่อ, ความเบื่อ."], sentences: T(`
หนัง เรื่อง นั้น น่ากลัว มาก;That movie is very frightening
ความเงียบ ทำให้ ฉัน กลัว;The silence frightens me
การทดลอง นี้ น่าแปลกใจ;This experiment is surprising
ความเบื่อ ทำให้ เด็ก วาด รูป;Boredom made the child draw a picture
การเดินทาง มี ความเสี่ยง;The journey has its risks`) },
    { id: "g-since", title: "Since when, for how long", icon: "📆", notes: ["ตั้งแต่ (dtâng-dtàae) gives the starting point: ตั้งแต่ปีที่แล้ว since last year. มา (maa) after the verb leads up to now, and แล้ว (láaeo) closes a length of time: อยู่มาสิบปีแล้ว.", "The same fact can be said both ways. An exam may give one and ask for the other."], sentences: T(`
เขา เล่น กีตาร์ มา ตั้งแต่ เด็ก;He has played the guitar since he was a child
ฉัน รู้จัก เธอ มา ห้า ปี แล้ว;I have known her for five years
เรา ไม่ ได้ เจอ กัน ตั้งแต่ เดือน ก่อน;We haven't met since last month
ร้าน นี้ เปิด มา นาน แล้ว;This shop has been open for a long time
ผม รอ มา ตั้งแต่ เที่ยง;I have been waiting since noon`) },
    { id: "g-most", title: "The best I have ever...", icon: "🥇", notes: ["ที่สุด (thîi-sùt) after an adjective is \"the most\". เท่าที่เคย (thâo-thîi khooei) adds \"that I have ever\".", "\"I have never eaten anything this good\" says the same: ไม่เคย...เท่านี้มาก่อน."], sentences: T(`
นี่ เป็น หนัง ที่ สนุก ที่สุด ที่ ฉัน เคย ดู;This is the most enjoyable movie that I have ever seen
เขา เป็น คน ที่ ใจดี ที่สุด ใน บริษัท;He is the kindest person in the company
วันนี้ ร้อน ที่สุด ใน เดือน นี้;Today is the hottest day this month
ผม ไม่ เคย เหนื่อย แบบ นี้;I have never been this tired
นั่น คือ ความทรงจำ ที่ ดี ที่สุด ของ ฉัน;That is my best memory`) },
    { id: "g-told", title: "Telling, asking and warning someone", icon: "🗣️", notes: ["After บอก tell, ขอ ask, แนะนำ advise, สั่ง order and เตือน warn, put ให้ (hâi) before the person who is to act: หมอแนะนำให้ฉันพัก.", "\"Not to\" is ไม่ให้ (mâi hâi): แม่เตือนไม่ให้วิ่ง."], sentences: T(`
หมอ แนะนำ ให้ ฉัน พักผ่อน;The doctor advised me to rest
แม่ เตือน ไม่ ให้ เรา วิ่ง;Mother warned us not to run
ผู้จัดการ ขอ ให้ เพื่อนร่วมงาน ช่วย;The manager asked a colleague to help
เขา บอก ให้ ผม รอ ข้างหลัง;He told me to wait behind
ครู สั่ง ให้ นักเรียน เขียน เรียงความ;The teacher told the students to write an essay`) },
    { id: "g-passive2", title: "ถูก: done to someone", icon: "🎯", notes: ["ถูก (thùuk) + who did it + verb turns the sentence around: ตำรวจจับเขา, the police arrested him; เขาถูกตำรวจจับ, he was arrested by the police.", "For good things use ได้รับ (dâai-ráp), \"receive\"."], sentences: T(`
เขา ถูก ผู้จัดการ เรียก;He was called by the manager
โทรศัพท์ ถูก ขโมย บน รถไฟ;The phone was stolen on the train
ผม ถูก เตือน สอง ครั้ง แล้ว;I have been warned twice already
เธอ ได้รับ คำแนะนำ ที่ ดี;She was given good advice
เรา ได้รับ จดหมาย ตอบกลับ;We received a reply`) },
    { id: "g-contrast", title: "Even though, unless, as if", icon: "🌗", notes: ["ทั้งที่ (tháng-thîi) \"in spite of the fact that\" can stand in the middle: เขาไปทำงานทั้งที่ป่วย. แม้ว่า (máae-wâa) usually starts the sentence and is answered by แต่ or ก็ยัง.", "เว้นแต่ (wén-dtàae) is \"unless\", ราวกับ (raao-gàp) \"as if\"."], sentences: T(`
เธอ ยิ้ม ทั้งที่ เสียใจ;She smiled in spite of being sad
แม้ว่า จะ แพง คน ก็ ยัง ซื้อ;Although it is expensive, people still buy it
ฉัน ไม่ พูด เว้นแต่ เขา จะ ถาม;I won't speak unless he asks
เขา วิ่ง ราวกับ มี เสือ ตาม มา;He ran as if a tiger were following him
เรา แพ้ ทั้งที่ เล่น ดี;We lost in spite of playing well`) },
    { id: "g-more", title: "Not only, and the more the better", icon: "📈", notes: ["ไม่เพียงแต่...แต่ยัง...ด้วย (mâi-phiiang-dtàae ... dtàae yang ... dûuai) is \"not only ... but also\".", "ยิ่ง...ยิ่ง (yîng ... yîng) is \"the more ... the more\"."], sentences: T(`
เขา ไม่เพียงแต่ ร้องเพลง แต่ ยัง เล่น กีตาร์ ด้วย;He not only sings but also plays the guitar
ยิ่ง ฝึก ยิ่ง เก่ง;The more you practice, the better you get
ยิ่ง ดึก ยิ่ง เงียบ;The later it gets, the quieter it is
น้ำผึ้ง ไม่เพียงแต่ หวาน แต่ ยัง ดี ต่อ สุขภาพ ด้วย;Honey is not only sweet but also good for your health
ยิ่ง รู้ มาก ยิ่ง สงสัย มาก;The more you know, the more you wonder`) },
    { id: "g-letter", title: "Writing formally", icon: "🖋️", notes: ["In a letter or essay use ดิฉัน or ผม, ท่าน for the reader, and leave out ครับ, ค่ะ and นะ. Use จึง for \"so\", เนื่องจาก for \"because\", ต้องการ for \"want\".", "Open with เรียน and the title of the reader, and close with ขอแสดงความนับถือ."], sentences: T(`
ดิฉัน ซื้อ โทรศัพท์ จาก บริษัท ของ ท่าน;I bought a phone from your company
เนื่องจาก หน้าจอ เสียหาย ดิฉัน จึง ใช้ ไม่ ได้;As the screen is damaged, I am unable to use it
ผม ต้องการ ให้ ท่าน คืนเงิน;I would like you to return my money
กรุณา แจ้ง ขั้นตอน ต่อไป;Please inform me of the next step
ในความเห็นของฉัน เมือง ควร มี สวน มาก กว่า นี้;In my opinion, the city should have more parks`) },
  ];
  G.en.A1 = [
    { id: "g-words1", title: "คำที่เจอบ่อยในข้อสอบ A1", icon: "🗝️", notes: ["คำเหล่านี้อยู่ในคำสั่งและโจทย์เกือบทุกข้อ: phone, number, picture, sentence, message, course", "อ่านคำสั่งให้จบก่อนตอบเสมอ"], sentences: E(`
What is your phone number?;เบอร์โทรของคุณเบอร์อะไร
The course costs ninety dollars;คอร์สนี้ราคาเก้าสิบดอลลาร์
There is a problem with my taxi, so I will be late;แท็กซี่มีปัญหา ฉันเลยจะไปสาย
You cannot come in with your shoes on;ใส่รองเท้าเข้าไปไม่ได้
The hotel is by the river. It's great!;โรงแรมอยู่ริมแม่น้ำ ดีมากเลย
He is from Germany and she is from Canada;เขามาจากเยอรมนี เธอมาจากแคนาดา
I go to school on foot;ฉันเดินไปโรงเรียน
The house has three bedrooms;บ้านมีสามห้องนอน`) },
    { id: "g-polite1", title: "can, can't, would like", icon: "🙋", notes: ["can = ทำได้หรืออนุญาต can't = cannot = ทำไม่ได้หรือห้าม ป้ายมักใช้ Please... และ Don't...", "Would you like...? ใช้เสนอ I'd like... ใช้ขออย่างสุภาพ"], sentences: E(`
You can't take photos here;ที่นี่ห้ามถ่ายรูป
Can I have some water, please?;ขอน้ำหน่อยได้ไหม
Would you like some soup?;รับซุปไหม
I would like a blue shirt;ฉันอยากได้เสื้อสีน้ำเงิน
Don't open the window;อย่าเปิดหน้าต่าง
Please be quiet in class;กรุณาเงียบในชั้นเรียน`) },
    { id: "g-there1", title: "in front of, behind, under, next to", icon: "📍", notes: ["บอกที่อยู่ของสิ่งของ: The cat is under the table.", "past ในการบอกเวลา: ten past six = หกโมงสิบนาที half past six = หกโมงครึ่ง"], sentences: E(`
The dog is behind the door;หมาอยู่ข้างหลังประตู
The bank is next to the hotel;ธนาคารอยู่ข้างโรงแรม
There is something under the chair;มีบางอย่างอยู่ใต้เก้าอี้
We meet in front of the school at half past eight;เราเจอกันหน้าโรงเรียนตอนแปดโมงครึ่ง
There are two different pictures;มีภาพสองภาพที่ต่างกัน`) },
  ];
  G.en.A2x = [
    { id: "g-words2", title: "คำที่เจอบ่อยในข้อสอบ A2", icon: "🗝️", notes: ["things, part, end, problem, sometimes, maybe เป็นคำที่ใช้ได้กับทุกเรื่อง ข้อสอบจึงใช้บ่อย", "won't = will not, though = แม้ว่า, since = ตั้งแต่"], sentences: E(`
Sometimes the elevator has a problem;บางครั้งลิฟต์มีปัญหา
These things are important to me;สิ่งเหล่านี้สำคัญสำหรับฉัน
The largest island is in the northeast part of the country;เกาะที่ใหญ่ที่สุดอยู่ทางตะวันออกเฉียงเหนือของประเทศ
I won't have dessert, though it looks perfect;ฉันจะไม่กินของหวาน ทั้งที่มันดูดีมาก
Maybe it will be sunny tomorrow;พรุ่งนี้แดดอาจจะออก
They have lived on this land since 2015;พวกเขาอยู่บนที่ดินนี้มาตั้งแต่ปี 2015
Wild animals eat for most of the day;สัตว์ป่ากินอาหารเกือบทั้งวัน
Joe wants to win and earn a lot of money;โจอยากชนะและหาเงินได้เยอะ`) },
    { id: "g-was", title: "was doing: เหตุการณ์ที่กำลังเกิดในอดีต", icon: "🎞️", notes: ["was / were + กริยา -ing บอกสิ่งที่กำลังเกิดขึ้น เมื่อมีอีกเหตุการณ์หนึ่งแทรกเข้ามา", "ใช้คู่กับ when: I was sleeping when the phone rang."], sentences: E(`
I was cooking when the phone rang;ฉันกำลังทำอาหารตอนที่โทรศัพท์ดัง
They were waiting on the platform;พวกเขากำลังรออยู่ที่ชานชาลา
What were you doing yesterday evening?;เมื่อวานตอนเย็นคุณกำลังทำอะไร
She wasn't listening to the teacher;เธอไม่ได้ฟังครู
It was raining, so we took a taxi;ฝนกำลังตก เราเลยนั่งแท็กซี่`) },
    { id: "g-own", title: "my own, by myself, his, hers", icon: "🔐", notes: ["my own room = ห้องของฉันเอง by myself หรือ alone = คนเดียว", "mine, yours, his, hers, ours, theirs ใช้แทนของที่พูดไปแล้ว"], sentences: E(`
He has his own bakery;เขามีร้านขนมปังของตัวเอง
I like to travel alone;ฉันชอบเที่ยวคนเดียว
My phone is old, but hers is new;โทรศัพท์ของฉันเก่า แต่ของเธอใหม่
They brought their own food;พวกเขาเอาอาหารของตัวเองมา
Whose bag is this? It's ours;กระเป๋าของใคร ของเราเอง`) },
  ];
  G.en.B1x = [
    { id: "g-words3", title: "คำที่เจอบ่อยในข้อสอบ B1", icon: "🗝️", notes: ["คำตระกูล -where และ -body: somewhere, anywhere, everywhere, nobody ใช้ตามรูปประโยคบอกเล่า คำถาม และปฏิเสธ", "คำที่เปลี่ยนหน้าที่ได้: return (กลับ, การกลับ) design (ออกแบบ, การออกแบบ) cover (ปก, คลุม)"], sentences: E(`
I looked everywhere, but my wallet wasn't anywhere;ฉันหาทุกที่แล้ว แต่ไม่เจอกระเป๋าเงินเลย
She is ashamed of her unusual coat;เธออายเสื้อโค้ตแปลก ๆ ของเธอ
My cousin spent his childhood somewhere in this neighborhood;ลูกพี่ลูกน้องของฉันโตมาแถวนี้
The main thing is a simple design;สิ่งสำคัญคือการออกแบบที่เรียบง่าย
The photographer didn't recognize the girl on the cover;ช่างภาพจำเด็กผู้หญิงบนปกไม่ได้
He was shaking and completely wet when he returned;ตอนกลับมาเขาตัวสั่นและเปียกไปทั้งตัว
The label is on page forty of the international magazine;ฉลากอยู่หน้าสี่สิบของนิตยสารต่างประเทศ
The desk was empty, and the lamp had been thrown away;โต๊ะว่างเปล่า และโคมไฟถูกทิ้งไปแล้ว
The boy copied a model that he had drawn at fifteen;เด็กผู้ชายลอกแบบที่เขาเคยวาดตอนอายุสิบห้า`) },
    { id: "g-ing", title: "enjoy doing, want to do", icon: "🏊", notes: ["ตามด้วย -ing: enjoy, finish, mind, suggest, stop, keep และหลังคำบุพบท: good at cooking", "ตามด้วย to: want, decide, plan, hope, learn, forget, would like"], sentences: E(`
I enjoy walking in the national park;ฉันชอบเดินเล่นในอุทยานแห่งชาติ
She suggested joining a club;เธอแนะนำให้เข้าร่วมชมรม
We decided to leave earlier;เราตัดสินใจออกเร็วขึ้น
He is good at solving problems;เขาแก้ปัญหาเก่ง
Don't forget to lock your locker;อย่าลืมล็อกตู้ของคุณ`) },
    { id: "g-sothat", title: "so...that, such a...that, too...to", icon: "🌶️", notes: ["so + คำคุณศัพท์ + that: so hot that I couldn't sleep", "such + (a) + คำนาม + that: such a hot day that... และ too + คำคุณศัพท์ + to: too hot to sleep"], sentences: E(`
The box was so heavy that nobody could move it;กล่องหนักมากจนไม่มีใครยกไหว
It was such a good book that I read it twice;หนังสือดีมากจนฉันอ่านสองรอบ
I was too nervous to eat;ฉันประหม่าเกินกว่าจะกินได้
The noise was so loud that the baby woke up;เสียงดังมากจนเด็กทารกตื่น
There are so many choices that I can't decide;มีทางเลือกเยอะจนฉันตัดสินใจไม่ได้`) },
    { id: "g-advice", title: "probably, at least, except: คำเล็กที่ข้อสอบชอบถาม", icon: "🔎", notes: ["probably = คงจะ วางก่อนกริยาหลัก: She will probably come.", "ในช่องว่างที่ต้องเติมคำเดียว มักเป็นคำเล็กเหล่านี้: who, that, when, much, on, at, was, have"], sentences: E(`
They will probably arrive late;พวกเขาคงจะมาถึงช้า
You need at least three hours;คุณต้องใช้เวลาอย่างน้อยสามชั่วโมง
Everybody came except the captain;ทุกคนมายกเว้นกัปตัน
It depends on how much time we have;ขึ้นอยู่กับว่าเรามีเวลาเท่าไหร่
This is the woman who fixed the pipes;นี่คือผู้หญิงที่ซ่อมท่อน้ำ`) },
  ];
  G.en.B2 = [
    { id: "g-words4", title: "คำที่เจอบ่อยในข้อสอบ B2: คนและความคิด", icon: "🗝️", notes: ["คำเหล่านี้มาจากเรื่องที่ข้อสอบ B2 ชอบใช้ จำทั้งวลี ไม่ใช่จำเป็นคำเดี่ยว", "doubt = ไม่แน่ใจว่าจริง suspect = คิดว่าน่าจะจริง"], sentences: E(`
I doubt that anyone will recognize my voice;ฉันไม่คิดว่าจะมีใครจำเสียงฉันได้
Perhaps he simply assumed that you were guilty;บางทีเขาอาจจะแค่คิดไปเองว่าคุณผิด
Whoever behaves like that is usually terrified;ใครที่ทำตัวแบบนั้นมักจะกลัวมาก
It is rude to ignore a guest, and it certainly isn't fair;การไม่สนใจแขกเป็นเรื่องไม่สุภาพ และไม่ยุติธรรมแน่นอน
The psychologist discovered an impressive range of attitudes;นักจิตวิทยาพบทัศนคติที่หลากหลายน่าทึ่ง
Neither of us could imagine a more pleasant conversation;เราทั้งคู่นึกไม่ออกว่าจะมีบทสนทนาไหนที่ดีกว่านี้
She insisted that friendships need encouragement;เธอยืนยันว่ามิตรภาพต้องการกำลังใจ
My granddaughter was obviously delighted with her film;หลานสาวของฉันดีใจกับหนังของเธออย่างเห็นได้ชัด`) },
    { id: "g-words5", title: "คำที่เจอบ่อยในข้อสอบ B2: สิ่งของและสถานที่", icon: "🔑", notes: ["heat, surface, direction, spring มีหลายความหมาย ให้ดูจากประโยค", "affect = มีผลกระทบต่อ (กริยา) effect = ผลกระทบ (นาม)"], sentences: E(`
The objects appeared to be worthless, but one jar was very old;สิ่งของดูเหมือนไม่มีค่า แต่มีขวดใบหนึ่งที่เก่ามาก
In spring the heat rises from the surface of the street;ในฤดูใบไม้ผลิความร้อนลอยขึ้นจากผิวถนน
A thin net covers the garage and the empty carts;ตาข่ายบาง ๆ คลุมโรงรถและรถเข็นที่ว่างเปล่า
The recent statistics contain sixty or eighty wrong figures;สถิติล่าสุดมีตัวเลขผิดหกสิบถึงแปดสิบตัว
Snow affected the underground trains in both directions;หิมะมีผลกับรถไฟใต้ดินทั้งสองทิศทาง
The attached text describes the top five recordings;ข้อความที่แนบมาบรรยายเทปที่ดีที่สุดห้าอันดับ
Someone from the local lottery wrote a further review;คนจากสลากท้องถิ่นเขียนรีวิวเพิ่มอีก
We walked against the wind for miles with a sore throat;เราเดินต้านลมหลายไมล์ทั้งที่เจ็บคอ`) },
    { id: "g-words6", title: "คำที่เจอบ่อยในข้อสอบ B2: งานเขียนทางการ", icon: "📝", notes: ["คำทางการกับคำธรรมดา: particularly กับ especially, return กับ give back, extend กับ make longer, grateful กับ thankful", "Dear Sir or Madam ใช้เมื่อไม่รู้ชื่อผู้รับ"], sentences: E(`
Dear Sir or Madam, I would be grateful for a reply;เรียน ท่านผู้เกี่ยวข้อง ดิฉันจะขอบคุณมากหากได้รับคำตอบ
Please return the qualified translation of the booklet;กรุณาส่งคืนคำแปลคู่มือที่ผ่านการรับรอง
The mayor extended the course until the examinations;นายกเทศมนตรีขยายเวลาเรียนไปจนถึงช่วงสอบ
I was shocked that my list had been ignored overnight;ดิฉันตกใจที่รายการของดิฉันถูกมองข้ามไปในคืนเดียว
The professional structure of the text is particularly clear;โครงสร้างแบบมืออาชีพของข้อความนี้ชัดเจนเป็นพิเศษ
This is definitely an ideal aim, but it demands work;นี่เป็นเป้าหมายที่ดีแน่นอน แต่ต้องใช้ความพยายาม`) },
    { id: "g-wish", title: "I wish I had...", icon: "🌠", notes: ["เสียดายเรื่องในอดีต: I wish + had + กริยาช่องที่ 3 หรือ If I had known, I would have come.", "อยากให้ปัจจุบันต่างไป: I wish + อดีต: I wish I lived nearer."], sentences: E(`
I wish I had brought an umbrella;รู้งี้ฉันเอาร่มมาก็ดี
I wish I spoke better English;ฉันอยากพูดภาษาอังกฤษเก่งกว่านี้
If I had known, I would have called you;ถ้าฉันรู้ ฉันคงโทรหาคุณแล้ว
She regrets selling her house;เธอเสียดายที่ขายบ้าน
I should have listened to my wife;ฉันน่าจะฟังภรรยา`) },
    { id: "g-might", title: "might have, must have, can't have", icon: "🕵️", notes: ["เดาเรื่องในอดีต: must have + ช่อง 3 = คงจะแน่ ๆ might have = อาจจะ can't have = เป็นไปไม่ได้", "It's possible that he forgot = He might have forgotten."], sentences: E(`
He might have forgotten the meeting;เขาอาจจะลืมการประชุม
You must have been very tired;คุณคงจะเหนื่อยมาก
She can't have finished already;เป็นไปไม่ได้ที่เธอทำเสร็จแล้ว
They may have taken the wrong road;พวกเขาอาจจะไปผิดทาง
Somebody must have left the door open;ต้องมีคนเปิดประตูทิ้งไว้แน่ ๆ`) },
    { id: "g-passive2", title: "is being built, has been cleaned", icon: "🏗️", notes: ["กำลังถูกทำ: is / are being + ช่อง 3 ทำเสร็จแล้ว: has / have been + ช่อง 3", "They are painting the house = The house is being painted."], sentences: E(`
The road is being repaired this week;สัปดาห์นี้กำลังซ่อมถนน
The canal has been cleaned;คลองได้รับการทำความสะอาดแล้ว
The photos were being taken outside;กำลังถ่ายรูปกันข้างนอก
My reply has not been answered;ยังไม่มีใครตอบกลับฉัน
A new system will be introduced next year;ปีหน้าจะเริ่มใช้ระบบใหม่`) },
    { id: "g-verbs2", title: "warned me not to, advised me to", icon: "📣", notes: ["เล่าว่าใครพูดอะไรด้วยกริยาที่ตรงความหมาย: warn, advise, remind, ask, tell + คน + (not) to", "suggest, admit, deny + -ing และ apologize for + -ing"], sentences: E(`
The doctor advised me to rest;หมอแนะนำให้ฉันพักผ่อน
They warned us not to swim there;พวกเขาเตือนไม่ให้เราว่ายน้ำที่นั่น
She reminded me to lock the door;เธอเตือนให้ฉันล็อกประตู
He apologized for being late;เขาขอโทษที่มาสาย
The guard refused to let us in;ยามไม่ยอมให้เราเข้า`) },
    { id: "g-same2", title: "พูดความเดิมด้วยโครงสร้างใหม่", icon: "♻️", notes: ["ข้อสอบ B2 ให้ประโยคหนึ่งกับคำหนึ่งคำ แล้วให้เขียนใหม่ให้ความหมายเท่าเดิม ห้ามเปลี่ยนรูปคำที่ให้มา", "คู่ที่พบบ่อย: haven't...for / the last time... started...ago / have been...for ...prefer / would rather"], sentences: E(`
The last time we met was in May;ครั้งสุดท้ายที่เราเจอกันคือเดือนพฤษภาคม
We haven't met since May;เราไม่ได้เจอกันตั้งแต่เดือนพฤษภาคม
She started working here ten years ago;เธอเริ่มทำงานที่นี่เมื่อสิบปีก่อน
She has been working here for ten years;เธอทำงานที่นี่มาสิบปีแล้ว
I would rather stay at home;ฉันอยากอยู่บ้านมากกว่า
There is no point in complaining;บ่นไปก็ไม่มีประโยชน์`) },
    { id: "g-build", title: "สร้างคำ: solve, solution, unsolved", icon: "🧱", notes: ["คำนาม: -tion (pollute, pollution) -ness (ill, illness) -ence (silent, silence) -ist (science, scientist) คำคุณศัพท์: -ful, -less, -able, -ous", "ดูว่าช่องว่างต้องการคำชนิดไหน แล้วดูความหมายว่าต้องเติม un-, in-, dis- หรือไม่ และเป็นพหูพจน์หรือไม่"], sentences: E(`
The solution was surprisingly simple;วิธีแก้ง่ายอย่างน่าแปลกใจ
Her illness made her weak;ความเจ็บป่วยทำให้เธออ่อนแอ
It was an unforgettable performance;เป็นการแสดงที่ลืมไม่ลง
The musicians were unusually nervous;นักดนตรีประหม่าผิดปกติ
Pollution makes the river dangerous;มลพิษทำให้แม่น้ำอันตราย`) },
    { id: "g-together", title: "คำที่ไปด้วยกัน: play a part, make a decision", icon: "🧲", notes: ["ช่องเลือกคำในข้อสอบ B2 มักถามคำที่ใช้คู่กัน จำเป็นวลี: make a decision, take a risk, pay attention, play a part, serve a purpose", "คำที่ความหมายใกล้กันแต่ใช้ต่างกัน: remember จำได้ remind ทำให้นึกถึง"], sentences: E(`
Luck played a part in his success;โชคมีส่วนในความสำเร็จของเขา
She paid no attention to the noise;เธอไม่สนใจเสียงรบกวน
You will have to make a decision soon;คุณต้องตัดสินใจเร็ว ๆ นี้
This song reminds me of my childhood;เพลงนี้ทำให้ฉันนึกถึงวัยเด็ก
People who take risks sometimes fail;คนที่กล้าเสี่ยงบางครั้งก็ล้มเหลว
An old map may come in useful;แผนที่เก่าอาจจะมีประโยชน์สักวัน`) },
    { id: "g-essay", title: "เรียงความและจดหมายทางการ", icon: "🖋️", notes: ["เรียงความ: เปิดเรื่อง ให้สองด้าน ให้ความคิดของตัวเอง แล้วสรุป ใช้ On the one hand, However, In addition, To sum up", "จดหมาย: Dear Sir or Madam ... Yours faithfully หรือ Dear Ms. Lee ... Sincerely และไม่ใช้รูปย่อ เช่น I'm"], sentences: E(`
On the one hand, living alone gives you freedom;ด้านหนึ่ง การอยู่คนเดียวทำให้มีอิสระ
However, it can also be lonely;อย่างไรก็ตาม มันก็อาจจะเหงาได้
In my opinion, both sides would benefit;ในความเห็นของฉัน ทั้งสองฝ่ายจะได้ประโยชน์
I am writing to complain about a delivery;ดิฉันเขียนมาเพื่อร้องเรียนเรื่องการจัดส่ง
I look forward to receiving your reply;ดิฉันหวังว่าจะได้รับคำตอบจากท่าน`) },
  ];
  for (const x of [G.th.A1, G.th.B2, G.en.A1, G.en.A2x, G.en.B1x, G.en.B2].flat()) x.fresh = true; /* added after the course was in use: js/path.js */
})(typeof window !== "undefined" ? window : globalThis);
