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
f;มี ห้า คน ค่ะ;There are five of us
m;คุณ มี พี่ ไหม ครับ;Do you have any older brothers or sisters?
f;มี พี่ หนึ่ง คน ค่ะ;Yes, I have one older brother
m;พี่ ทำงาน อะไร ครับ;What does your brother do?
f;เป็น หมอ ค่ะ;He's a doctor`);
  talk("food", `
f;คุณ หิว ไหม คะ;Are you hungry?
m;หิว มาก ครับ;Very hungry
f;อยาก ดื่ม อะไร คะ;What would you like to drink?
m;ขอ กาแฟ หนึ่ง แก้ว ครับ;A cup of coffee, please
f;ใส่ น้ำแข็ง ไหม คะ;With ice?
m;ใส่ ครับ;Yes, please`);
  talk("feel", `
f;ทำไม คุณ ดีใจ คะ;Why are you so happy?
m;พรุ่งนี้ ผม ไม่ ทำงาน ครับ;I don't have to work tomorrow
f;ดี มาก ค่ะ;Very good
m;คุณ ง่วง ไหม ครับ;Are you sleepy?
f;ง่วง นิดหน่อย ค่ะ;A little sleepy`);
  talk("weather", `
m;วันนี้ ร้อน มาก นะ ครับ;It's really hot today
f;ร้อน มาก ค่ะ อยาก ไป ทะเล;I know. I want to go to the beach
m;พรุ่งนี้ ฝน จะ ตก ไหม ครับ;Will it rain tomorrow?
f;ไม่ ตก ค่ะ อากาศ ดี;No, it's going to be nice
m;ไป ด้วย กัน ไหม ครับ;Do you want to go together?
f;ไป ค่ะ;Sure, let's go`);

  sentences("home", `
ผม นอน ใน ห้อง นี้;I sleep in this room
จาน อยู่ บน โต๊ะ;The plate is on the table
แม่ อยู่ ที่ บ้าน;My mom is at home`);
  talk("home", `
f;คุณ อยู่ บ้าน ไหม คะ;Are you at home?
m;อยู่ ครับ;Yes, I am
f;ทำ อะไร คะ;What are you doing?
m;ดู ทีวี ครับ;Watching TV
f;กิน ข้าว แล้ว หรือ ยัง คะ;Have you eaten yet?
m;ยัง ครับ;Not yet`);
  sentences("school", `
ครู ถาม และ นักเรียน ตอบ;The teacher asks and the student answers
ผม เขียน ใน สมุด;I write in my notebook
ข้อสอบ ง่าย มาก;The test is really easy`);
  talk("school", `
f;คำ นี้ อ่าน ว่า อะไร คะ;How do you read this word?
m;อ่าน ว่า แมว ครับ;It says "maew," cat
f;เขียน ยาก ไหม คะ;Is it hard to write?
m;ไม่ ยาก ครับ;No, it's not
f;ขอบคุณ ค่ะ เข้าใจ แล้ว;Thank you. I get it now`);
  sentences("work", `
ผม พัก ตอน เที่ยง;I take my break at noon
ส่ง งาน พรุ่งนี้ ได้ ไหม;Can you send me the work tomorrow?
เดือน นี้ งาน มาก;There's a lot of work this month`);
  talk("work", `
m;วันนี้ คุณ ยุ่ง ไหม ครับ;Are you busy today?
f;ไม่ ยุ่ง ค่ะ;No, I'm not
m;ช่วย ผม หน่อย ได้ ไหม ครับ;Could you help me with something?
f;ได้ ค่ะ ช่วย อะไร คะ;Sure. What do you need?
m;ส่ง งาน นี้ ให้ เจ้านาย ครับ;Send this to the boss`);
  sentences("health", `
ผม ไอ มาก;I'm coughing a lot
ร้านยา อยู่ ใกล้ บ้าน;The drugstore is near my house
เขา แข็งแรง มาก;He's strong and healthy`);
  talk("health", `
m;คุณ เป็น ไข้ หรือ ครับ;Do you have a fever?
f;ค่ะ ปวด หัว ด้วย;Yes, and a headache too
m;กิน ยา แล้ว หรือ ยัง ครับ;Did you take anything for it?
f;ยัง ค่ะ;Not yet
m;ผม จะ ไป ร้านยา ให้ ครับ;I'll go to the drugstore for you
f;ขอบคุณ มาก ค่ะ;Thank you very much`);
  sentences("hotel", `
ลิฟต์ อยู่ ที่นั่น;The elevator is over there
ห้อง นี้ สวย และ ใหญ่;This room is big and pretty
ผม จะ พัก สาม คืน;I'm staying three nights`);
  talk("hotel", `
m;ห้อง มี น้ำ อุ่น ไหม ครับ;Does the room have hot water?
f;มี ค่ะ;Yes, it does
m;อาหาร เช้า กี่ โมง ครับ;What time is breakfast?
f;เจ็ด โมง ค่ะ;At seven
m;ขอบคุณ ครับ;Thank you`);
  sentences("hobbies", `
ผม ว่ายน้ำ ทุก เช้า;I swim every morning
เรา ชอบ ดู หนัง;We like watching movies
เพลง นี้ เพราะ มาก;This song is really pretty`);
  talk("hobbies", `
m;คุณ ชอบ ฟัง เพลง ไหม ครับ;Do you like listening to music?
f;ชอบ มาก ค่ะ;Yes, a lot
m;คุณ ร้องเพลง ได้ ไหม ครับ;Can you sing?
f;ได้ นิดหน่อย ค่ะ;A little
m;เรา ไป ร้องเพลง กัน นะ ครับ;Let's go sing`);
  sentences("phone", `
เบอร์ ของ ผม อยู่ ใน โทรศัพท์;My number is in your phone
ส่ง ข้อความ มา นะ;Text me
คุณ ได้ยิน ไหม;Can you hear me?`);
  talk("phone", `
f;ฮัลโหล คุณ อยู่ ที่ไหน คะ;Hello? Where are you?
m;ผม อยู่ ที่ ตลาด ครับ;I'm at the market
f;จะ กลับ กี่ โมง คะ;What time are you coming back?
m;ห้า โมง ครับ;At five
f;ซื้อ ผลไม้ ด้วย นะ คะ;Get some fruit too`);
  sentences("festival", `
วัด นี้ เก่า และ สวย;This temple is old and beautiful
คืน นี้ พระจันทร์ สวย;The moon is beautiful tonight
เรา ลอย กระทง ที่ แม่น้ำ;We float krathongs on the river`);
  talk("festival", `
m;คุณ เคย ไป ลอยกระทง ไหม ครับ;Have you ever been to Loy Krathong?
f;เคย ค่ะ สนุก มาก;Yes, it was a lot of fun
m;ปี นี้ ไป ด้วย กัน ไหม ครับ;Do you want to go together this year?
f;ไป ค่ะ ไป ที่ไหน คะ;Sure. Where?
m;ที่ แม่น้ำ ใกล้ วัด ครับ;At the river near the temple`);

  g.DICT.add("extra4", `
ครอบ|ครัว;khrâawp-khruua;family;แฟม-มิ-ลี
พี่;phîi;older brother or sister;โอล-เดอร์ บรา-เธอร์ ออร์ ซิส-เทอร์
กา|แฟ;gaa-faae;coffee;คอฟ-ฟี
หรือ;rǔue;or;ออร์
ยัง;yang;yet / still;เย็ท
ตอบ;dtàawp;answer;แอน-เซอร์
เขียน;khǐian;write;ไรท์
เที่ยง;thîiang;noon;นูน
ให้;hâi;give / for;กิฟ
ฮัล|โหล;han-lǒo;hello (on the phone);เฮล-โล
โทร|ศัพท์;thoo-rá-sàp;phone;โฟน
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
    "I get up at six in the morning. I take a shower and then eat breakfast. I have a cup of coffee and walk to work. My office is close to my house.",
    [["What time does he wake up?", ["Six", "Seven", "Eight"]], ["How does he get to work?", ["He walks", "By train", "By car"]]],
    [["เขาตื่นกี่โมง", ["หกโมง", "เจ็ดโมง", "แปดโมง"]], ["เขาไปทำงานอย่างไร", ["เดิน", "นั่งรถไฟ", "ขับรถ"]]]);
  S("st-cat", 2, "Story: where is the cat?", "เรื่องสั้น: แมวอยู่ที่ไหน",
    "แมวของน้องหายไป น้องหาในห้องและใต้เตียง แต่ไม่เจอ แม่เปิดกระเป๋าใบใหญ่ แมวนอนอยู่ในนั้น ทุกคนหัวเราะ",
    "My little sister couldn't find her cat. She looked in her room and under the bed, but it wasn't there. Then my mom opened a big bag. The cat was sleeping inside. Everyone laughed.",
    [["Where was the cat?", ["In a bag", "Under the bed", "Outside"]], ["Who opened the bag?", ["Her mom", "Her dad", "Her brother"]]],
    [["แมวอยู่ที่ไหน", ["ในกระเป๋า", "ใต้เตียง", "ข้างนอก"]], ["ใครเปิดกระเป๋า", ["แม่", "พ่อ", "น้อง"]]]);
  S("st-rain", 3, "Story: caught in the rain", "เรื่อง: ติดฝน",
    "เมื่อวานฉันลืมร่มไว้ที่บ้าน ตอนเย็นฝนตกหนัก ฉันจึงรออยู่ที่ร้านกาแฟ เพื่อนเห็นฉันและให้ยืมร่ม เรากลับบ้านด้วยกัน",
    "Yesterday I left my umbrella at home. It rained hard in the evening, so I waited in a coffee shop. A friend saw me and lent me an umbrella. We went home together.",
    [["Where did the writer wait?", ["In a coffee shop", "At school", "At a temple"]], ["Who lent the writer an umbrella?", ["A friend", "The writer's mom", "The shop owner"]]],
    [["ผู้เขียนรอที่ไหน", ["ร้านกาแฟ", "โรงเรียน", "วัด"]], ["ใครให้ยืมร่ม", ["เพื่อน", "แม่", "เจ้าของร้าน"]]]);
  S("st-phone", 3, "Story: the lost phone", "เรื่อง: โทรศัพท์หาย",
    "พี่ชายทำโทรศัพท์หายบนรถไฟ เขาโทรเข้าเบอร์ตัวเองจากโทรศัพท์ของเพื่อน มีผู้หญิงคนหนึ่งรับสาย เธอบอกว่าจะรอเขาที่สถานีถัดไป เขาขอบคุณเธอหลายครั้ง",
    "My older brother lost his phone on the train. He called his number from a friend's phone, and a woman answered. She said she'd wait for him at the next station. He thanked her over and over.",
    [["Where did he lose it?", ["On a train", "In a store", "At home"]], ["Who answered the call?", ["A woman", "His friend", "A police officer"]]],
    [["เขาทำโทรศัพท์หายที่ไหน", ["บนรถไฟ", "ในร้าน", "ที่บ้าน"]], ["ใครรับสาย", ["ผู้หญิงคนหนึ่ง", "เพื่อน", "ตำรวจ"]]]);
  S("st-health", 4, "Reading: sleep", "บทอ่าน: การนอนหลับ",
    "การนอนหลับที่เพียงพอช่วยให้ร่างกายแข็งแรงและความจำดีขึ้น ผู้ใหญ่ส่วนมากควรนอนอย่างน้อยวันละเจ็ดชั่วโมง การใช้โทรศัพท์ก่อนนอนอาจทำให้หลับยาก จึงควรวางโทรศัพท์ก่อนเข้านอนสักครู่",
    "Getting enough sleep keeps your body strong and helps your memory. Most adults should sleep at least seven hours a night. Using your phone before bed can make it hard to fall asleep, so it's a good idea to put it down a little while before you go to bed.",
    [["How much sleep should most adults get?", ["At least seven hours", "At most five hours", "Exactly ten hours"]], ["What can make sleep harder?", ["Using a phone before bed", "Resting", "A good memory"]]],
    [["ผู้ใหญ่ส่วนมากควรนอนเท่าไร", ["อย่างน้อยเจ็ดชั่วโมง", "ไม่เกินห้าชั่วโมง", "สิบชั่วโมงพอดี"]], ["อะไรอาจทำให้หลับยาก", ["ใช้โทรศัพท์ก่อนนอน", "การพักผ่อน", "ความจำดี"]]]);
  S("st-rice", 4, "Reading: rice in Thai life", "บทอ่าน: ข้าวกับชีวิตคนไทย",
    "ข้าวเป็นอาหารหลักของคนไทยมาช้านาน คำว่า \"กินข้าว\" จึงมักหมายถึงการกินอาหารโดยทั่วไป เมื่อพบกันคนไทยอาจถามว่า \"กินข้าวหรือยัง\" เพื่อแสดงความห่วงใย มากกว่าจะต้องการคำตอบอย่างละเอียด",
    "Rice has been the main food in Thailand for a very long time, so \"eat rice\" often just means \"eat.\" When Thai people see each other, they might ask, \"Have you eaten yet?\" They're showing that they care. They don't really expect a long answer.",
    [["What does \"eat rice\" often mean?", ["Eating in general", "Only eating rice", "Cooking"]], ["Why might someone ask if you have eaten?", ["To show they care", "To sell you food", "To find out the time"]]],
    [["คำว่ากินข้าวมักหมายถึงอะไร", ["การกินอาหารทั่วไป", "กินแต่ข้าว", "การทำอาหาร"]], ["ถามว่ากินข้าวหรือยังเพื่ออะไร", ["แสดงความห่วงใย", "ขายอาหาร", "ถามเวลา"]]]);
  S("st-market-city", 4, "Reading: night markets", "บทอ่าน: ตลาดกลางคืน",
    "ตลาดกลางคืนเป็นที่นิยมในหลายจังหวัด เพราะอากาศตอนเย็นไม่ร้อนมาก และคนเลิกงานแล้ว พ่อค้าแม่ค้าขายทั้งอาหาร เสื้อผ้า และของใช้ นักท่องเที่ยวจำนวนมากมาเดินเล่นและชิมอาหารท้องถิ่น",
    "Night markets are popular all over Thailand, because it's not too hot in the evening and people are done with work. You can buy food, clothes, and things for the house. Lots of tourists come to walk around and try the local food.",
    [["Why are they popular in the evening?", ["It's cooler and people are done with work", "The food is free", "Stores are closed all day"]], ["What do tourists do there?", ["Walk around and try the food", "Sleep", "Work"]]],
    [["ทำไมตลาดกลางคืนเป็นที่นิยม", ["อากาศไม่ร้อนมากและเลิกงานแล้ว", "อาหารฟรี", "ร้านปิดทั้งวัน"]], ["นักท่องเที่ยวทำอะไร", ["เดินเล่นและชิมอาหาร", "นอน", "ทำงาน"]]]);
  S("st-manners", 4, "Reading: Thai manners", "บทอ่าน: มารยาทไทย",
    "การไหว้เป็นการทักทายที่สุภาพในสังคมไทย โดยปกติผู้ที่อายุน้อยกว่าจะไหว้ผู้ใหญ่ก่อน นอกจากนี้ คนไทยถือว่าศีรษะเป็นของสูง จึงไม่ควรจับศีรษะผู้อื่นโดยไม่ได้รับอนุญาต และควรถอดรองเท้าก่อนเข้าบ้าน",
    "The wai is a polite way to say hello in Thailand. The younger person usually does it first. To Thai people, the head is the most respected part of the body, so you shouldn't touch someone's head without asking. You should also take off your shoes before you go into someone's home.",
    [["Who usually greets first?", ["The younger person", "The older person", "The host"]], ["What should you do before you go into someone's home?", ["Take off your shoes", "Touch your head", "Eat"]]],
    [["ปกติใครไหว้ก่อน", ["ผู้ที่อายุน้อยกว่า", "ผู้ใหญ่", "เจ้าของบ้าน"]], ["ก่อนเข้าบ้านควรทำอะไร", ["ถอดรองเท้า", "จับศีรษะ", "กินข้าว"]]]);
})(typeof window !== "undefined" ? window : globalThis);
