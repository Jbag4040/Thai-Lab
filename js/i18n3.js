/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Interface text for sentence review, second tries, the story series, retelling, missions and check-ups. "th" is shown
 * in English, "en" in Thai. */
(function (g) {
  "use strict";
  Object.assign(g.I18N.th, {
    sayLine: "Say this whole sentence in Thai", hearBuild: "Listen and build what you hear",
    /* a second try */
    notYet2: "Not that one. Look again.", youPicked: "You picked", tryOnce: "Have another go", showMe: "Show me the answer", fixedIt: "You fixed it yourself. That sticks better than being told.",
    startRight: (n, of) => (n ? `The first ${n === 1 ? "word is" : `${n} words are`} right. Fix the rest.` : `The first word is not right yet. The sentence has ${of} words.`), almost: "Very close: only a letter or two is off.", startsWith: (x) => `It starts like this: ${x}`, heardYou: (x) => `I heard "${x}". Listen to how it begins, then say it again.`,
    /* the series */
    tale: "Story series", taleName: "The orange cat", taleSub: "One story in short episodes, told with words you have learned", taleEp: (n) => `Episode ${n}`, taleNew: "Words you may not know yet", taleListen: "Listen first, without the text", taleHow: "Follow the story with your ears. Getting the main idea is enough.", taleRead: "Read along", taleAsk: "I'm ready for the questions", taleRetell: "Now tell it yourself", taleLater: (t) => `Opens for you after "${t}". You can also try it now.`, taleReady: "ready for you", taleHard: "a stretch", taleBack: "All episodes", taleNext: "Next episode", taleGo: "Listen", taleWhat: "What happens in this episode?", who3: { n: "The storyteller", f: "The woman", m: "The man" },
    /* retelling */
    retell: "Tell the story", retellSub: "Tell the same story three times, a little faster each time. Mistakes are fine; keep going.", retellRound: (n) => `Round ${n} of 3`, retellTime: (s) => `${s} seconds`, retellGo: "Start talking", retellStop: "I'm done", retellNow: "Tell the story now. Don't stop to correct yourself.", retellCues: "Words to use", retellNoCues: "This time without the words", retellSpoke: (s, of) => `You spoke for ${s} of ${of} seconds`, retellGap: (s) => `Longest pause: ${s} seconds`, retellNoMic: "No microphone here, so there is nothing to measure. Tell it out loud against the clock.", retellNext: "Next round, less time", retellDone: "Three times told", retellUp: "You paused less in the last round than in the first. That is fluency growing.", retellSame: "The same story again tomorrow will come out smoother.", retellSkip: "Skip the retelling", retellSay: "You can use simple words. Two or three sentences are a good start.",
    /* speed round */
    speed: "Speed round", speedSub: "One minute with words you already know. Speed is the point.", speedGo: "Start the minute", speedEnd: (n) => `${n} in one minute`, speedBest: (n) => `Your best: ${n}`, speedNew: "A new best", speedFew: "Learn a few more words first. This round uses words you already know well.", speedAgain: "Again",
    /* check-ups */
    test: "Check-up", testSub: "How much of the language you can use now. About five minutes.", testIntro: "Three short parts: words, listening, and writing from memory. It is not a lesson, so it does not say what was right. Don't guess: \"I don't know\" makes the result more useful.", testWhy: "Take it at the start, after 30 days and after 90. Comparing them shows whether the lessons work for you.", testGo: "Start the check-up", testZero: "I'm a complete beginner: start from zero", testDone: "Here is where you are", testWords: "Words you know, estimated", testHear: "Sentences understood by ear", testSay: "Words written from memory", testDue: (d) => `Your ${d}-day check-up is ready`, testDueSub: "Five minutes, to see what has stuck", testNext: (d) => `Next check-up in ${d} day${d === 1 ? "" : "s"}`, testPast: "Your check-ups", testFirst: "Start", testDay: (d) => `Day ${d}`, testUp: (n) => `${n} more words than at your first check-up`, testPart: ["Words", "Listening", "Writing"], testMean: "What does it mean?", testHearQ: "What did they say?", testSayQ: "How do you say this? Type it", testSkip: "I don't know",
  });
  Object.assign(g.I18N.th, {
    renew: "Get the latest version", micDeaf: "Your iPhone stopped listening. Close Thai Lab completely, open it again, and the microphone works. Until then you can type or skip.",
    micPhone: "The iPhone did not allow it. Turn on Settings > General > Keyboard > Enable Dictation, and allow the microphone when Thai Lab asks.",
  });
  Object.assign(g.I18N.th, {
    eraseTitle: "Clear or start over", eraseHere: "Clear this device", eraseHereSub: "Signs you out and removes Thai Lab's progress from this device. Your account keeps everything.", eraseHereSure: "Sign out and clear your progress from this device? It stays safe in your account.",
    eraseAll: "Erase my progress everywhere", eraseAllSub: "Your lessons, reviews, points and certificates go back to zero on every device. This can't be undone, so export a copy first if you might want it back. Your account and the other labs stay as they are.",
    eraseType: (who) => `Type ${who} to confirm`, eraseWait: "Checking with your account…", eraseOffline: "Your account can't be reached right now, so nothing was erased. Try again when you have a connection.",
    erasedHere: "This device is clear. Sign in to get your progress back.", erasedAll: "Your progress was erased. You're starting fresh.",
  });

  Object.assign(g.I18N.en, {
    renew: "รับเวอร์ชันล่าสุด", micDeaf: "iPhone หยุดฟังแล้ว ปิด Thai Lab ให้สนิทแล้วเปิดใหม่ ไมโครโฟนจะใช้ได้อีก ระหว่างนี้พิมพ์หรือข้ามไปก่อนได้",
    micPhone: "iPhone ไม่อนุญาต เปิดที่ การตั้งค่า > ทั่วไป > แป้นพิมพ์ > เปิดใช้การป้อนตามคำบอก แล้วอนุญาตไมโครโฟนเมื่อ Thai Lab ถาม",
  });
  Object.assign(g.I18N.th.steps, { tale: "Hear the story" });
  Object.assign(g.I18N.th.stepSub, { tale: (t) => t });
  g.I18N.th.countsNote = "Sends which lesson was started, finished or left halfway, and at what step, and the score of a check-up as a bare number. No name, account, answers or address is kept with it, so it cannot be traced to you.";

  Object.assign(g.I18N.en, {
    sayLine: "พูดประโยคนี้เป็นภาษาอังกฤษ", hearBuild: "ฟังแล้วเรียงคำตามที่ได้ยิน",
    notYet2: "ยังไม่ใช่ ลองดูอีกครั้ง", youPicked: "คุณเลือก", tryOnce: "ลองอีกครั้ง", showMe: "ดูคำตอบ", fixedIt: "คุณแก้เองได้ แบบนี้จำได้ดีกว่ามีคนบอก",
    startRight: (n, of) => (n ? `${n} คำแรกถูกแล้ว ลองแก้ส่วนที่เหลือ` : `คำแรกยังไม่ถูก ประโยคนี้มี ${of} คำ`), almost: "ใกล้มาก ผิดแค่หนึ่งหรือสองตัวอักษร", startsWith: (x) => `ขึ้นต้นแบบนี้: ${x}`, heardYou: (x) => `ได้ยินว่า "${x}" ฟังคำขึ้นต้น แล้วลองพูดอีกครั้ง`,
    tale: "นิยายเป็นตอน", taleName: "แมวสีส้ม", taleSub: "เรื่องเดียวแบ่งเป็นตอนสั้น ๆ ใช้คำที่คุณเรียนแล้ว", taleEp: (n) => `ตอนที่ ${n}`, taleNew: "คำที่อาจยังไม่รู้จัก", taleListen: "ฟังก่อน โดยยังไม่ดูข้อความ", taleHow: "ตามเรื่องด้วยหู จับใจความหลักได้ก็พอ", taleRead: "อ่านตาม", taleAsk: "พร้อมตอบคำถาม", taleRetell: "ลองเล่าเอง", taleLater: (t) => `เหมาะกับคุณหลังเรียน "${t}" แต่จะลองตอนนี้ก็ได้`, taleReady: "พร้อมสำหรับคุณ", taleHard: "ค่อนข้างยาก", taleBack: "ทุกตอน", taleNext: "ตอนต่อไป", taleGo: "ฟัง", taleWhat: "ตอนนี้เกิดอะไรขึ้น", who3: { n: "ผู้เล่าเรื่อง", f: "ผู้หญิง", m: "ผู้ชาย" },
    retell: "เล่าเรื่อง", retellSub: "เล่าเรื่องเดิมสามรอบ เร็วขึ้นทีละนิด ผิดได้ ขอให้พูดต่อไป", retellRound: (n) => `รอบที่ ${n} จาก 3`, retellTime: (s) => `${s} วินาที`, retellGo: "เริ่มพูด", retellStop: "พูดจบแล้ว", retellNow: "เล่าเรื่องเลย ไม่ต้องหยุดแก้คำผิด", retellCues: "คำที่ใช้ได้", retellNoCues: "รอบนี้ไม่มีคำช่วย", retellSpoke: (s, of) => `คุณพูด ${s} จาก ${of} วินาที`, retellGap: (s) => `หยุดนานที่สุด ${s} วินาที`, retellNoMic: "ใช้ไมโครโฟนไม่ได้ จึงวัดผลไม่ได้ ลองเล่าออกเสียงแข่งกับเวลา", retellNext: "รอบต่อไป เวลาน้อยลง", retellDone: "เล่าครบสามรอบแล้ว", retellUp: "รอบสุดท้ายคุณหยุดน้อยกว่ารอบแรก แปลว่าพูดคล่องขึ้น", retellSame: "พรุ่งนี้เล่าเรื่องเดิมอีกครั้งจะคล่องกว่านี้", retellSkip: "ข้ามการเล่าเรื่อง", retellSay: "ใช้คำง่าย ๆ ได้ เริ่มจากสองสามประโยคก็พอ",
    speed: "รอบความเร็ว", speedSub: "หนึ่งนาทีกับคำที่รู้แล้ว เน้นความเร็ว", speedGo: "เริ่มจับเวลา", speedEnd: (n) => `${n} คำในหนึ่งนาที`, speedBest: (n) => `สถิติของคุณ: ${n}`, speedNew: "สถิติใหม่", speedFew: "เรียนเพิ่มอีกหน่อยก่อน รอบนี้ใช้คำที่คุณจำได้ดีแล้ว", speedAgain: "อีกรอบ",
    test: "วัดผล", testSub: "ดูว่าตอนนี้คุณใช้ภาษาได้แค่ไหน ประมาณห้านาที", testIntro: "มีสามส่วนสั้น ๆ: คำศัพท์ การฟัง และการเขียนจากความจำ นี่ไม่ใช่บทเรียน จึงไม่บอกว่าข้อไหนถูก ไม่ต้องเดา ถ้าไม่รู้ให้แตะ \"ไม่รู้\" ผลจะแม่นกว่า", testWhy: "ทำตอนเริ่ม หลัง 30 วัน และหลัง 90 วัน แล้วเทียบกันว่าบทเรียนได้ผลกับคุณไหม", testGo: "เริ่มวัดผล", testZero: "ฉันเพิ่งเริ่มเรียน: เริ่มจากศูนย์", testDone: "ผลของคุณตอนนี้", testWords: "คำที่รู้ (ประมาณ)", testHear: "ประโยคที่ฟังเข้าใจ", testSay: "คำที่เขียนได้จากความจำ", testDue: (d) => `ถึงเวลาวัดผลหลัง ${d} วัน`, testDueSub: "ห้านาที เพื่อดูว่าจำอะไรได้บ้าง", testNext: (d) => `วัดผลครั้งต่อไปในอีก ${d} วัน`, testPast: "ผลที่ผ่านมา", testFirst: "เริ่ม", testDay: (d) => `วันที่ ${d}`, testUp: (n) => `รู้เพิ่มขึ้น ${n} คำจากครั้งแรก`, testPart: ["คำศัพท์", "การฟัง", "การเขียน"], testMean: "แปลว่าอะไร", testHearQ: "เขาพูดว่าอะไร", testSayQ: "พูดว่าอย่างไร พิมพ์คำตอบ", testSkip: "ไม่รู้",
  });
  Object.assign(g.I18N.en.steps, { tale: "ฟังนิยาย" });
  Object.assign(g.I18N.en.stepSub, { tale: (t) => t });
  g.I18N.en.countsNote = "ส่งเฉพาะข้อมูลว่าบทไหนถูกเริ่ม เรียนจบ หรือหยุดกลางทางที่ขั้นไหน และคะแนนวัดผลเป็นตัวเลขอย่างเดียว ไม่เก็บชื่อ บัญชี คำตอบ หรือที่อยู่เครื่อง จึงย้อนมาถึงคุณไม่ได้";
  Object.assign(g.I18N.en, {
    eraseTitle: "ล้างข้อมูลหรือเริ่มใหม่", eraseHere: "ล้างข้อมูลในเครื่องนี้", eraseHereSub: "ออกจากระบบและลบความก้าวหน้าของ Thai Lab ออกจากเครื่องนี้ ข้อมูลในบัญชียังอยู่ครบ", eraseHereSure: "ออกจากระบบและล้างความก้าวหน้าในเครื่องนี้หรือไม่ ข้อมูลในบัญชียังอยู่",
    eraseAll: "ลบความก้าวหน้าทั้งหมดทุกเครื่อง", eraseAllSub: "บทเรียน การทบทวน คะแนน และใบรับรองจะกลับเป็นศูนย์ในทุกเครื่อง และกู้คืนไม่ได้ ถ้าอาจต้องใช้อีก ให้ส่งออกข้อมูลเก็บไว้ก่อน บัญชีและแล็บอื่นไม่เปลี่ยนแปลง",
    eraseType: (who) => `พิมพ์ ${who} เพื่อยืนยัน`, eraseWait: "กำลังตรวจสอบกับบัญชี…", eraseOffline: "ตอนนี้ติดต่อบัญชีไม่ได้ จึงยังไม่ได้ลบอะไร ลองใหม่เมื่อมีอินเทอร์เน็ต",
    erasedHere: "ล้างข้อมูลในเครื่องนี้แล้ว เข้าสู่ระบบเพื่อเรียนต่อจากเดิม", erasedAll: "ลบความก้าวหน้าแล้ว เริ่มต้นใหม่ได้เลย",
  });
})(typeof window !== "undefined" ? window : globalThis);
