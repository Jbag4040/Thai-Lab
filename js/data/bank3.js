/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A third round: more sentences and conversations for the shorter themes, and more stories. */
(function (g) {
  "use strict";
  const T = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  const C = (t) => t.trim().split("\n").map((l) => { const [who, th, en] = l.split(";"); return { who, th: th.split(" "), en }; });
  const theme = (id) => g.THEMES.find((x) => x.id === id);
  const sentences = (id, s) => theme(id).sentences.push(...T(s));
  const talk = (id, c) => { const t = theme(id); (t.more = t.more || []).push(C(c)); };

  talk("people", `
m;ครอบครัว ของ คุณ มี กี่ คน ครับ;How many people are in your family?
f;มี ห้า คน ค่ะ;There are five
m;คุณ มี พี่ ไหม ครับ;Do you have an older sibling?
f;มี พี่ หนึ่ง คน ค่ะ;I have one older sibling
m;พี่ ทำงาน อะไร ครับ;What does your sibling do for work?
f;เป็น หมอ ค่ะ;A doctor`);
  talk("food", `
f;คุณ หิว ไหม คะ;Are you hungry?
m;หิว มาก ครับ;Very hungry
f;อยาก ดื่ม อะไร คะ;What would you like to drink?
m;ขอ กาแฟ หนึ่ง แก้ว ครับ;One cup of coffee, please
f;ใส่ น้ำแข็ง ไหม คะ;With ice?
m;ใส่ ครับ;Yes, please`);
  talk("feel", `
f;ทำไม คุณ ดีใจ คะ;Why are you glad?
m;พรุ่งนี้ ผม ไม่ ทำงาน ครับ;I am not working tomorrow
f;ดี มาก ค่ะ;Very good
m;คุณ ง่วง ไหม ครับ;Are you sleepy?
f;ง่วง นิดหน่อย ค่ะ;A little sleepy`);
  talk("weather", `
m;วันนี้ ร้อน มาก นะ ครับ;It is very hot today
f;ร้อน มาก ค่ะ อยาก ไป ทะเล;Very hot. I want to go to the beach
m;พรุ่งนี้ ฝน จะ ตก ไหม ครับ;Will it rain tomorrow?
f;ไม่ ตก ค่ะ อากาศ ดี;No. The weather will be good
m;ไป ด้วย กัน ไหม ครับ;Do you want to go together?
f;ไป ค่ะ;Yes, let's go`);

  sentences("home", `
ผม นอน ใน ห้อง;I sleep in the room
จาน อยู่ บน โต๊ะ;The plate is on the table
แม่ อยู่ ที่ บ้าน;Mother is at home`);
  talk("home", `
f;คุณ อยู่ บ้าน ไหม คะ;Are you at home?
m;อยู่ ครับ;Yes, I am
f;ทำ อะไร คะ;What are you doing?
m;ดู ทีวี ครับ;Watching television
f;กิน ข้าว แล้ว หรือ ยัง คะ;Have you eaten yet?
m;ยัง ครับ;Not yet`);
  sentences("school", `
ครู ถาม และ นักเรียน ตอบ;The teacher asks and the student answers
ผม เขียน ใน สมุด;I write in the notebook
ข้อสอบ ง่าย มาก;The exam is very easy`);
  talk("school", `
f;คำ นี้ อ่าน ว่า อะไร คะ;How do you read this word?
m;อ่าน ว่า แมว ครับ;It reads "maew", cat
f;เขียน ยาก ไหม คะ;Is it hard to write?
m;ไม่ ยาก ครับ;It is not hard
f;ขอบคุณ ค่ะ เข้าใจ แล้ว;Thank you, I understand now`);
  sentences("work", `
ผม พัก ตอน เที่ยง;I take a break at noon
ส่ง งาน พรุ่งนี้ ได้ ไหม;Can you send the work tomorrow?
เดือน นี้ งาน มาก;There is a lot of work this month`);
  talk("work", `
m;วันนี้ คุณ ยุ่ง ไหม ครับ;Are you busy today?
f;ไม่ ยุ่ง ค่ะ;I am not busy
m;ช่วย ผม หน่อย ได้ ไหม ครับ;Could you help me?
f;ได้ ค่ะ ช่วย อะไร คะ;Yes. With what?
m;ส่ง งาน นี้ ให้ เจ้านาย ครับ;Send this work to the boss`);
  sentences("health", `
ผม ไอ มาก;I am coughing a lot
ร้านยา อยู่ ใกล้ บ้าน;The pharmacy is near the house
เขา แข็งแรง มาก;He is very strong and healthy`);
  talk("health", `
m;คุณ เป็น ไข้ หรือ ครับ;Do you have a fever?
f;ค่ะ ปวด หัว ด้วย;Yes, and a headache too
m;กิน ยา แล้ว หรือ ยัง ครับ;Have you taken medicine?
f;ยัง ค่ะ;Not yet
m;ผม จะ ไป ร้านยา ให้ ครับ;I will go to the pharmacy for you
f;ขอบคุณ มาก ค่ะ;Thank you very much`);
  sentences("hotel", `
ลิฟต์ อยู่ ที่นั่น;The elevator is over there
ห้อง นี้ สวย และ ใหญ่;This room is pretty and big
ผม จะ พัก สาม คืน;I will stay three nights`);
  talk("hotel", `
m;ห้อง มี น้ำ อุ่น ไหม ครับ;Does the room have hot water?
f;มี ค่ะ;Yes, it does
m;อาหาร เช้า กี่ โมง ครับ;What time is breakfast?
f;เจ็ด โมง ค่ะ;Seven o'clock
m;ขอบคุณ ครับ;Thank you`);
  sentences("hobbies", `
ผม ว่ายน้ำ ทุก เช้า;I swim every morning
เรา ชอบ ดู หนัง;We like watching movies
เพลง นี้ เพราะ มาก;This song is very beautiful`);
  talk("hobbies", `
m;คุณ ชอบ ฟัง เพลง ไหม ครับ;Do you like listening to music?
f;ชอบ มาก ค่ะ;Very much
m;คุณ ร้องเพลง ได้ ไหม ครับ;Can you sing?
f;ได้ นิดหน่อย ค่ะ;A little
m;เรา ไป ร้องเพลง กัน นะ ครับ;Let's go sing`);
  sentences("phone", `
เบอร์ ของ ผม อยู่ ใน โทรศัพท์;My number is in the phone
ส่ง ข้อความ มา นะ;Send me a message
คุณ ได้ยิน ไหม;Can you hear me?`);
  talk("phone", `
f;ฮัลโหล คุณ อยู่ ที่ไหน คะ;Hello, where are you?
m;ผม อยู่ ที่ ตลาด ครับ;I am at the market
f;จะ กลับ กี่ โมง คะ;What time will you come back?
m;ห้า โมง ครับ;Five o'clock
f;ซื้อ ผลไม้ ด้วย นะ คะ;Buy some fruit too`);
  sentences("festival", `
วัด นี้ เก่า และ สวย;This temple is old and beautiful
คืน นี้ พระจันทร์ สวย;The moon is beautiful tonight
เรา ลอย กระทง ที่ แม่น้ำ;We float a krathong on the river`);
  talk("festival", `
m;คุณ เคย ไป ลอยกระทง ไหม ครับ;Have you ever been to Loy Krathong?
f;เคย ค่ะ สนุก มาก;Yes. It was a lot of fun
m;ปี นี้ ไป ด้วย กัน ไหม ครับ;Do you want to go together this year?
f;ไป ค่ะ ไป ที่ไหน คะ;Yes. Where?
m;ที่ แม่น้ำ ใกล้ วัด ครับ;At the river near the temple`);

  g.DICT.add("extra4", `
ครอบ|ครัว;khrâawp-khruua;family;แฟม-มิ-ลี
พี่;phîi;older sibling;โอล-เดอร์ บรัธ-เธอร์
กา|แฟ;gaa-faae;coffee;คอฟ-ฟี
หรือ;rǔue;or;ออร์
ยัง;yang;yet / still;เย็ท
ตอบ;dtàawp;answer;แอน-เซอร์
เขียน;khǐian;write;ไรท์
เที่ยง;thîiang;noon;นูน
ให้;hâi;give / for;กิฟ
ฮัล|โหล;han-lǒo;hello (on the phone);เฮล-โล
โทร|ศัพท์;thoo-rá-sàp;telephone;โฟน
พระ|จันทร์;phrá-jan;the moon;เดอะ มูน
กระ|ทง;grà-thong;floating offering;กระทง
เก่า;gào;old (things);โอลด์
ลอย;laawy;float;โฟลต
เคย;khooei;have ever;เอฟ-เวอร์
อา|หาร;aa-hǎan;food;ฟู้ด`);
  const fix = (w, syl) => { const x = g.DICT.WORDS.get(w); if (x) x.syl = syl; };
  fix("โทรศัพท์", "โท|ระ|สับ"); fix("พระจันทร์", "พระ|จัน"); fix("ฮัลโหล", "ฮัน|โหล");

  const S = (id, level, th, en, textTh, textEn, qEn, qTh) => g.STORIES.push({ id, level, title: { th, en }, th: textTh, en: textEn, qEn, qTh });
  S("st-morning", 2, "Story: my morning", "เรื่องสั้น: ตอนเช้าของฉัน",
    "ผมตื่นหกโมงเช้า ผมอาบน้ำแล้วกินข้าว ผมดื่มกาแฟหนึ่งแก้ว แล้วเดินไปทำงาน ที่ทำงานอยู่ใกล้บ้าน",
    "I wake up at six in the morning. I take a shower and then eat. I drink one cup of coffee and then walk to work. My workplace is near my house.",
    [["What time does he wake up?", ["Six", "Seven", "Eight"]], ["How does he get to work?", ["He walks", "By train", "By car"]]],
    [["เขาตื่นกี่โมง", ["หกโมง", "เจ็ดโมง", "แปดโมง"]], ["เขาไปทำงานอย่างไร", ["เดิน", "นั่งรถไฟ", "ขับรถ"]]]);
  S("st-cat", 2, "Story: where is the cat?", "เรื่องสั้น: แมวอยู่ที่ไหน",
    "แมวของน้องหายไป น้องหาในห้องและใต้เตียง แต่ไม่เจอ แม่เปิดกระเป๋าใบใหญ่ แมวนอนอยู่ในนั้น ทุกคนหัวเราะ",
    "My little sister's cat went missing. She looked in the room and under the bed but could not find it. Mother opened the big bag. The cat was sleeping inside. Everyone laughed.",
    [["Where was the cat?", ["In a bag", "Under the bed", "Outside"]], ["Who opened the bag?", ["Mother", "Father", "The sister"]]],
    [["แมวอยู่ที่ไหน", ["ในกระเป๋า", "ใต้เตียง", "ข้างนอก"]], ["ใครเปิดกระเป๋า", ["แม่", "พ่อ", "น้อง"]]]);
  S("st-rain", 3, "Story: caught in the rain", "เรื่อง: ติดฝน",
    "เมื่อวานฉันลืมร่มไว้ที่บ้าน ตอนเย็นฝนตกหนัก ฉันจึงรออยู่ที่ร้านกาแฟ เพื่อนเห็นฉันและให้ยืมร่ม เรากลับบ้านด้วยกัน",
    "Yesterday I left my umbrella at home. In the evening it rained heavily, so I waited in a coffee shop. A friend saw me and lent me an umbrella. We went home together.",
    [["Where did the writer wait?", ["In a coffee shop", "At school", "At a temple"]], ["Who lent an umbrella?", ["A friend", "Mother", "The shop owner"]]],
    [["ผู้เขียนรอที่ไหน", ["ร้านกาแฟ", "โรงเรียน", "วัด"]], ["ใครให้ยืมร่ม", ["เพื่อน", "แม่", "เจ้าของร้าน"]]]);
  S("st-phone", 3, "Story: the lost phone", "เรื่อง: โทรศัพท์หาย",
    "พี่ชายทำโทรศัพท์หายบนรถไฟ เขาโทรเข้าเบอร์ตัวเองจากโทรศัพท์ของเพื่อน มีผู้หญิงคนหนึ่งรับสาย เธอบอกว่าจะรอเขาที่สถานีถัดไป เขาขอบคุณเธอหลายครั้ง",
    "My older brother lost his phone on the train. He called his own number from a friend's phone. A woman answered. She said she would wait for him at the next station. He thanked her many times.",
    [["Where did he lose it?", ["On a train", "In a store", "At home"]], ["Who answered the call?", ["A woman", "His friend", "A police officer"]]],
    [["เขาทำโทรศัพท์หายที่ไหน", ["บนรถไฟ", "ในร้าน", "ที่บ้าน"]], ["ใครรับสาย", ["ผู้หญิงคนหนึ่ง", "เพื่อน", "ตำรวจ"]]]);
  S("st-health", 4, "Reading: sleep", "บทอ่าน: การนอนหลับ",
    "การนอนหลับที่เพียงพอช่วยให้ร่างกายแข็งแรงและความจำดีขึ้น ผู้ใหญ่ส่วนมากควรนอนอย่างน้อยวันละเจ็ดชั่วโมง การใช้โทรศัพท์ก่อนนอนอาจทำให้หลับยาก จึงควรวางโทรศัพท์ก่อนเข้านอนสักครู่",
    "Enough sleep helps the body stay strong and improves memory. Most adults should sleep at least seven hours a day. Using a phone before bed can make it hard to fall asleep, so it is best to put the phone down a while before going to bed.",
    [["How much sleep should most adults get?", ["At least seven hours", "At most five hours", "Exactly ten hours"]], ["What can make sleep harder?", ["Using a phone before bed", "Resting", "A good memory"]]],
    [["ผู้ใหญ่ส่วนมากควรนอนเท่าไร", ["อย่างน้อยเจ็ดชั่วโมง", "ไม่เกินห้าชั่วโมง", "สิบชั่วโมงพอดี"]], ["อะไรอาจทำให้หลับยาก", ["ใช้โทรศัพท์ก่อนนอน", "การพักผ่อน", "ความจำดี"]]]);
  S("st-rice", 4, "Reading: rice in Thai life", "บทอ่าน: ข้าวกับชีวิตคนไทย",
    "ข้าวเป็นอาหารหลักของคนไทยมาช้านาน คำว่า \"กินข้าว\" จึงมักหมายถึงการกินอาหารโดยทั่วไป เมื่อพบกันคนไทยอาจถามว่า \"กินข้าวหรือยัง\" เพื่อแสดงความห่วงใย มากกว่าจะต้องการคำตอบอย่างละเอียด",
    "Rice has long been the staple food of Thai people, so the phrase \"eat rice\" often means eating in general. On meeting, a Thai may ask \"Have you eaten rice yet?\" to show care, more than to get a detailed answer.",
    [["What does \"eat rice\" often mean?", ["Eating in general", "Only eating rice", "Cooking"]], ["Why might someone ask if you have eaten?", ["To show care", "To sell food", "To ask the time"]]],
    [["คำว่ากินข้าวมักหมายถึงอะไร", ["การกินอาหารทั่วไป", "กินแต่ข้าว", "การทำอาหาร"]], ["ถามว่ากินข้าวหรือยังเพื่ออะไร", ["แสดงความห่วงใย", "ขายอาหาร", "ถามเวลา"]]]);
  S("st-market-city", 4, "Reading: night markets", "บทอ่าน: ตลาดกลางคืน",
    "ตลาดกลางคืนเป็นที่นิยมในหลายจังหวัด เพราะอากาศตอนเย็นไม่ร้อนมาก และคนเลิกงานแล้ว พ่อค้าแม่ค้าขายทั้งอาหาร เสื้อผ้า และของใช้ นักท่องเที่ยวจำนวนมากมาเดินเล่นและชิมอาหารท้องถิ่น",
    "Night markets are popular in many provinces, because evenings are not too hot and people have finished work. Traders sell food, clothes, and household goods. Many tourists come to stroll and taste local food.",
    [["Why are they popular in the evening?", ["It is cooler and work is over", "Food is free", "Stores are closed all day"]], ["What do tourists do there?", ["Stroll and taste food", "Sleep", "Work"]]],
    [["ทำไมตลาดกลางคืนเป็นที่นิยม", ["อากาศไม่ร้อนมากและเลิกงานแล้ว", "อาหารฟรี", "ร้านปิดทั้งวัน"]], ["นักท่องเที่ยวทำอะไร", ["เดินเล่นและชิมอาหาร", "นอน", "ทำงาน"]]]);
  S("st-manners", 4, "Reading: Thai manners", "บทอ่าน: มารยาทไทย",
    "การไหว้เป็นการทักทายที่สุภาพในสังคมไทย โดยปกติผู้ที่อายุน้อยกว่าจะไหว้ผู้ใหญ่ก่อน นอกจากนี้ คนไทยถือว่าศีรษะเป็นของสูง จึงไม่ควรจับศีรษะผู้อื่นโดยไม่ได้รับอนุญาต และควรถอดรองเท้าก่อนเข้าบ้าน",
    "The wai is a polite greeting in Thai society. Usually the younger person greets the elder first. Thai people also regard the head as something high, so one should not touch another person's head without permission, and shoes should be taken off before entering a home.",
    [["Who usually greets first?", ["The younger person", "The elder", "The host"]], ["What should you do before entering a home?", ["Take off your shoes", "Touch your head", "Eat"]]],
    [["ปกติใครไหว้ก่อน", ["ผู้ที่อายุน้อยกว่า", "ผู้ใหญ่", "เจ้าของบ้าน"]], ["ก่อนเข้าบ้านควรทำอะไร", ["ถอดรองเท้า", "จับศีรษะ", "กินข้าว"]]]);
})(typeof window !== "undefined" ? window : globalThis);
