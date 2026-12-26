/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The course for English speakers learning Thai, in study order.
 * Unit: { id, level, title, notes[], letters?, vowels?, topic?, tones?, sentences?, read? }
 * Sentences are "Thai words separated by spaces ; English"; every Thai word must be in the dictionary. */
(function (g) {
  "use strict";
  const S = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  const L = (s) => s.split("");

  g.COURSE_TH = [
    /* ───── Foundations: from zero to reading ───── */
    { id: "start", level: 0, title: "Start here: how Thai works", notes: [
      "Thai has 44 consonant letters, about 28 vowel forms and 5 tones. You do not need them all at once; this course adds them a few at a time.",
      "It is written left to right with no spaces between words. Spaces mark the end of a phrase or sentence.",
      "A vowel can sit before, after, above or below its consonant. In เก the vowel เ is written first but said second.",
      "Words do not change form: no plurals, no verb endings, no articles.",
      "Romanization here (like sà-wàt-dii) is a temporary support. Doubled vowels are long. You can switch it off in the top bar once you read Thai letters." ] },
    { id: "tones-ear", level: 0, title: "The five tones: train your ear", tones: true, notes: [
      "The pitch of a syllable is part of the word. มา (maa) is \"come\", ม้า (máa) is \"horse\", หมา (mǎa) is \"dog\".",
      "Mid: flat, no mark (maa). Low: flat and low (màa). Falling: starts high and drops (mâa). High: high and slightly rising (máa). Rising: dips then climbs (mǎa).",
      "Listen and repeat before you worry about how tones are spelled. The spelling rules come at the end of this level." ] },
    { id: "hello", level: 0, title: "First phrases", topic: "greetings", notes: [
      "End sentences with ครับ (khráp) if you are a man, or ค่ะ (khâ) / คะ (khá, in questions) if you are a woman. It is the easiest way to sound polite." ] },
    { id: "mid", level: 0, title: "Consonants 1: the middle class", letters: L("กจดตบปอ"), notes: [
      "Every consonant belongs to a class: middle, high or low. The class helps decide the tone, so learn it together with the letter.",
      "Each letter has a name made of its sound and an example word: ก is \"gaaw gài\", the g of chicken.",
      "ต is an unaspirated t (no puff of air), written dt here. ป is an unaspirated p, written bp. อ carries a vowel when there is no consonant sound." ] },
    { id: "vowel-long", level: 0, title: "Vowels 1: long vowels", vowels: ["อา", "อี", "อือ", "อู", "เอ", "แอ", "โอ", "ออ", "เออ"], notes: [
      "Vowels are shown here around อ, which stands for \"any consonant\".",
      "Add them to the letters you know: กา (gaa, crow), ตา (dtaa, eye), ปู (bpuu, crab), ดี (dii, good)." ] },
    { id: "high", level: 0, title: "Consonants 2: the high class", letters: L("ขฉถผฝสห"), notes: [
      "A high-class letter with a long vowel and no tone mark is said with a rising tone: ขา (khǎa, leg).",
      "ห also has a second job: placed silently before ง น ม ย ร ล ว it makes them behave like high-class letters, as in หมา (mǎa, dog)." ] },
    { id: "low-pairs", level: 0, title: "Consonants 3: low class with a high partner", letters: L("คชซทพฟฮ"), notes: [
      "These sound like letters you already know: ค like ข, ช like ฉ, ท like ถ, พ like ผ, ฟ like ฝ, ซ like ส, ฮ like ห. Only the class (and so the tone) differs." ] },
    { id: "low-single", level: 0, title: "Consonants 4: the sonorants", letters: L("งนมยรลว"), notes: [
      "These low-class letters have no high partner. They are also the sounds that keep a syllable ringing when they close it.",
      "ง (ng) can begin a Thai word: งู (nguu, snake)." ] },
    { id: "rare", level: 0, title: "Consonants 5: the less common letters", letters: L("ฃฅฆฌญฎฏฐฑฒณธภศษฬ"), notes: [
      "Mostly found in words borrowed from Sanskrit and Pali. Learn to recognize them; you will pick them up through reading.",
      "ฃ and ฅ are obsolete. They are still recited with the alphabet." ] },
    { id: "vowel-short", level: 0, title: "Vowels 2: short vowels", vowels: ["อะ", "อิ", "อึ", "อุ", "เอะ", "แอะ", "โอะ", "เอาะ", "เออะ"], notes: [
      "Length changes meaning, just as tone does. Short vowels are quick and clipped.",
      "Between two consonants, short o is often not written at all: คน (khon, person), นม (nom, milk). Short a changes shape to ั before a final consonant: วัด (wát, temple)." ] },
    { id: "vowel-glide", level: 0, title: "Vowels 3: glides and special vowels", vowels: ["เอีย", "เอือ", "อัว", "อำ", "ไอ", "ใอ", "เอา", "เอียะ", "เอือะ", "อัวะ"], notes: [
      "อัว drops its ั and is written with ว alone before a final consonant: สวน (sǔuan, garden)." ] },
    { id: "finals", level: 0, title: "Final consonants: live and dead syllables", notes: [
      "Only eight sounds can end a Thai syllable: k, t, p, ng, n, m, y (i) and w (o).",
      "Many letters change sound at the end: จ ช ซ ด ส and others all become t; บ พ ฟ become p; ร and ล become n.",
      "The stops k, t, p are not released. Your mouth closes and stays closed.",
      "A live syllable ends in a long vowel or in ng, n, m, i, o. A dead syllable ends in k, t, p or a short vowel. This matters for tones." ] },
    { id: "tone-rules", level: 0, title: "Tone rules: read any syllable", tones: true, rules: true, notes: [
      "Middle class: live = mid, dead = low. Marks: ่ low, ้ falling, ๊ high, ๋ rising.",
      "High class: live = rising, dead = low. Marks: ่ low, ้ falling.",
      "Low class: live = mid, dead with short vowel = high, dead with long vowel = falling. Marks: ่ falling, ้ high.",
      "A few words are said differently from their spelling, and some borrow their class from the letter before (ตลาด is dtà-làat)." ] },

    /* ───── Beginner: words ───── */
    { id: "w-people", level: 1, title: "People and family", topic: "people", notes: ["ผม is \"I\" for men, ฉัน for women (and informally for anyone). พี่ and น้อง are also used politely for people a little older or younger than you."] },
    { id: "w-numbers", level: 1, title: "Numbers", topic: "numbers", notes: ["Build numbers by stacking: สามสิบ = 30, สามสิบห้า = 35. Two exceptions: 20 is ยี่สิบ (yîi-sìp), and a final 1 is เอ็ด (èt): สิบเอ็ด = 11."] },
    { id: "w-food", level: 1, title: "Food and drink", topic: "food", notes: ["กินข้าว (gin khâao, \"eat rice\") means to have a meal."] },
    { id: "w-places", level: 1, title: "Places and travel", topic: "places", notes: ["โรง means a large building: โรงเรียน school, โรงแรม hotel."] },
    { id: "w-verbs", level: 1, title: "Everyday verbs", topic: "verbs", notes: ["Verbs never change form. Time comes from context or small words placed around the verb."] },
    { id: "w-desc", level: 1, title: "Describing things", topic: "describing", notes: ["Adjectives follow the noun and need no \"to be\": บ้านใหญ่ is \"the house is big\" or \"big house\"."] },
    { id: "w-time", level: 1, title: "Time", topic: "time", notes: ["Time words usually go at the start or end of the sentence."] },
    { id: "w-colors", level: 1, title: "Colors", topic: "colors", notes: ["Say สี before the color: สีแดง (sǐi daaeng)."] },
    { id: "w-body", level: 1, title: "The body", topic: "body", notes: ["ปวด (bpùuat) before a body part means it aches: ปวดหัว, headache."] },

    /* ───── Elementary: sentences ───── */
    { id: "s-order", level: 2, title: "Basic sentences: subject, verb, object", notes: ["Word order is like English. Descriptions come after the thing described."], sentences: S(`
ผม กิน ข้าว;I eat rice
แม่ ดื่ม กาแฟ;Mother drinks coffee
เขา อ่าน หนังสือ;He reads a book
ฉัน ชอบ แมว;I like cats
บ้าน ใหญ่ มาก;The house is very big
ข้าว นี้ อร่อย;This rice is delicious`) },
    { id: "s-question", level: 2, title: "Asking questions", notes: ["Add ไหม to the end for a yes/no question. Question words stay where the answer would go."], sentences: S(`
คุณ ชอบ กาแฟ ไหม;Do you like coffee?
คุณ ชื่อ อะไร;What is your name?
ห้องน้ำ อยู่ ที่ไหน;Where is the bathroom?
อัน นี้ เท่าไหร่;How much is this?
คุณ จะ ไป เมื่อไหร่;When will you go?
ทำไม คุณ เรียน ภาษา ไทย;Why do you study Thai?`) },
    { id: "s-negation", level: 2, title: "Saying no", notes: ["ไม่ goes before the verb or adjective. ยังไม่ means \"not yet\"; ไม่...เลย means \"not at all\"."], sentences: S(`
ผม ไม่ เข้าใจ;I do not understand
ฉัน ไม่ กิน หมู;I do not eat pork
ข้าว นี้ ไม่ เผ็ด;This rice is not spicy
เขา ยัง ไม่ มา;He has not come yet
ผม ไม่ หิว เลย;I am not hungry at all`) },
    { id: "s-time", level: 2, title: "Past, present and future", notes: ["จะ = will. กำลัง = in the middle of. แล้ว = already. เคย = have ever."], sentences: S(`
พรุ่งนี้ ผม จะ ไป ตลาด;Tomorrow I will go to the market
เรา กำลัง กิน ข้าว;We are eating
ฉัน กิน แล้ว;I have already eaten
คุณ เคย ไป วัด ไหม;Have you ever been to a temple?
เมื่อวาน ฝน ตก;It rained yesterday`) },
    { id: "s-want", level: 2, title: "Want, can, must", notes: ["อยาก and ต้อง go before the verb. ได้ meaning \"can\" goes after it."], sentences: S(`
ผม อยาก ดื่ม น้ำ;I want to drink water
คุณ พูด ภาษา ไทย ได้ ไหม;Can you speak Thai?
ฉัน ต้อง ไป ทำงาน;I must go to work
ช่วย พูด ช้า ช้า หน่อย;Please speak slowly
เขา อ่าน ภาษา อังกฤษ ได้;He can read English`) },
    { id: "s-class", level: 2, title: "Counting with classifiers", notes: ["The pattern is noun + number + classifier: แมวสองตัว, \"cat two body\". People use คน, animals ตัว, vehicles คัน, books เล่ม, small things อัน."], sentences: S(`
ผม มี แมว สอง ตัว;I have two cats
เขา มี ลูก สาม คน;He has three children
ฉัน ซื้อ หนังสือ ห้า เล่ม;I buy five books
ขอ กาแฟ หนึ่ง แก้ว;One cup of coffee, please
บ้าน เรา มี รถ หนึ่ง คัน;Our house has one car`) },

    /* ───── Intermediate ───── */
    { id: "s-compare", level: 3, title: "Comparing", notes: ["X + adjective + กว่า + Y. ที่สุด after the adjective means \"the most\"."], sentences: S(`
รถไฟ ถูก กว่า รถ;The train is cheaper than the car
วันนี้ ร้อน กว่า เมื่อวาน;Today is hotter than yesterday
ภาษา ไทย ยาก แต่ สนุก;Thai is difficult but fun
เมือง นี้ สวย ที่สุด;This city is the most beautiful`) },
    { id: "s-link", level: 3, title: "Joining ideas", notes: ["เพราะ because, ถ้า if, แม้ว่า although, ก่อน before, หลัง after. ก็ often opens the second half of an \"if\" sentence."], sentences: S(`
ผม ไม่ ไป เพราะ ฝน ตก;I am not going because it is raining
ถ้า คุณ มา เรา จะ กิน ข้าว กัน;If you come, we will eat together
แม้ว่า เหนื่อย แต่ เขา ยัง ทำงาน;Although tired, he is still working
ล้าง มือ ก่อน กิน ข้าว;Wash your hands before eating
ฉัน คิด ว่า ข้อสอบ ง่าย;I think the exam is easy`) },
    { id: "r-inter", level: 3, title: "Reading: a day in town", read: {
      th: "วันนี้อากาศดี ผมกับเพื่อนไปตลาดตอนเช้า เราซื้อผลไม้และขนม หลังจากนั้นเราไปกินข้าวที่ร้านใกล้วัด อาหารอร่อยและไม่แพง ตอนเย็นฝนตก เราจึงกลับบ้านโดยรถไฟ",
      en: "The weather was good today. My friend and I went to the market in the morning. We bought fruit and snacks. After that we went to eat at a restaurant near the temple. The food was delicious and not expensive. In the evening it rained, so we went home by train.",
      q: [["When did they go to the market?", ["In the morning", "In the evening", "At night"]], ["How did they get home?", ["By train", "By boat", "By car"]], ["What was the food like?", ["Tasty and cheap enough", "Spicy and expensive", "Cold"]]] },
      notes: ["Read it aloud once without help. Then tap for the translation and answer the questions."] },

    /* ───── Advanced ───── */
    { id: "s-formal", level: 4, title: "Formal Thai: news and writing", notes: ["Written Thai often uses ซึ่ง for \"which\", การ to turn a verb into a noun, ความ to turn a quality into a noun, and จึง for \"therefore\"."], sentences: S(`
ภาษา เป็น ส่วน สำคัญ ของ งาน;Language is an important part of the job
การ เรียน ภาษา ต้อง ใช้ เวลา;Learning a language takes time
ประเทศ ไทย มี ภาษา ที่ น่าสนใจ;Thailand has an interesting language`) },
    { id: "r-adv", level: 4, title: "Reading: the Thai writing system", read: {
      th: "อักษรไทยมีประวัติยาวนานกว่าเจ็ดร้อยปี ตามความเชื่อที่แพร่หลาย พ่อขุนรามคำแหงทรงประดิษฐ์ลายสือไทยขึ้นในสมัยสุโขทัย แม้ว่ารูปตัวอักษรจะเปลี่ยนแปลงไปมาก แต่หลักการสำคัญหลายอย่างยังคงอยู่ เช่น การใช้วรรณยุกต์เพื่อแสดงระดับเสียง",
      en: "The Thai script has a history of more than seven hundred years. According to the widely held view, King Ramkhamhaeng devised it in the Sukhothai period. Although the shapes of the letters have changed a great deal, several key principles remain, such as using tone marks to show pitch.",
      q: [["How old is the script said to be?", ["More than 700 years", "About 200 years", "Over 2,000 years"]], ["What has remained?", ["The use of tone marks", "The exact letter shapes", "Spaces between words"]]] },
      notes: ["This is formal written Thai. Notice แม้ว่า...แต่ (although... yet) and เช่น (for example)."] },
  ];

  /* Words the intermediate and advanced sentences need. */
  g.DICT.add("extra", `
ล้าง;láang;wash;วอช
ข้อ|สอบ;khâaw-sàawp;exam;เอ็ก-แซม
ส่วน;sùuan;part;พาร์ท
การ;gaan;the act of;ไอ-เอ็น-จี
ใช้;chái;use;ยูส
น่า|ส^น|ใจ;nâa-sǒn-jai;interesting;อิน-เทอ-เรส-ทิง`);
  const x = g.DICT.WORDS.get("น่าสนใจ"); if (x) x.syl = "น่า|สน|ใจ";
})(typeof window !== "undefined" ? window : globalThis);
