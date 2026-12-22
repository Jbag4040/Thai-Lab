/* Interface text. Course "th" (learning Thai) is shown in English; course "en" (learning English) in Thai. */
(function (g) {
  "use strict";
  g.I18N = {
    th: {
      lessons: "Lessons", review: "Review", letters: "Letters", analyser: "Tone checker", account: "Account",
      levels: ["Foundations: sounds and letters", "Beginner: words", "Elementary: sentences", "Intermediate", "Advanced"],
      practise: "Practise", next: "Next", finish: "Finish", check: "Check", clear: "Clear", back: "All lessons",
      correct: "Correct.", incorrect: "Not quite.", answerIs: "Answer:", score: "Score", again: "Practise again",
      whatMeans: "What does this mean?", howSay: "Which is it in Thai?", listenPick: "Listen. Which did you hear?",
      whatSound: "What sound does this letter make?", whatClass: "Which class is this letter?", whichVowel: "Which vowel sound is this?",
      whichTone: "Which tone?", spell: "Spell the word", build: "Put the Thai words in order", listenBtn: "Listen", slow: "Slow",
      typeInstead: "…or type it", trace: "Practise writing", showTr: "Show translation", questions: "Questions",
      nothingDue: "Nothing to review right now. Missed answers come back here on a schedule.", due: "due", streak: "Streak",
      noVoice: "This device has no Thai voice, so audio and listening questions are off. On Windows: Settings → Time & language → Speech → Add voices → Thai.",
      rom: "Romanisation", on: "on", off: "off", switchTo: "เรียนอังกฤษ (ฉันพูดไทย)", start: "Start here", cont: "Continue",
      tones: { mid: "mid", low: "low", falling: "falling", high: "high", rising: "rising" }, classes: { mid: "middle", high: "high", low: "low" },
      signIn: "Sign in", register: "Create account", recover: "Forgot password", signOut: "Sign out", username: "Username", password: "Password (8+ characters)", phrase: "Six recovery words",
      savePhrase: "Write these six words down now. They are shown only once and are the only way to reset your password.", saved: "I have written them down",
      sharedNote: "The same account as Latin Lab and Linux Lab. Without signing in, progress stays in this browser.",
      export: "Export progress", import: "Import progress", reset: "Erase this device's progress", confirmReset: "Erase progress for this profile?",
      mergeGuest: "Add the progress made on this device before signing in to your account?",
      errors: { userBad: "Use lowercase letters, numbers, - or _ (max 20).", userTaken: "That username is taken.", signinBad: "Username and password do not match.", recoverBad: "Those recovery words do not match.", passShort: "Use at least 8 characters.", tooMany: "Too many attempts. Wait 15 minutes.", offline: "Cannot reach the account server.", other: "Something went wrong. Try again." },
    },
    en: {
      lessons: "บทเรียน", review: "ทบทวน", letters: "ตัวอักษร", account: "บัญชี",
      levels: ["พื้นฐาน: ตัวอักษรและเสียง", "ขั้นต้น: คำศัพท์", "ขั้นพื้นฐาน: ประโยค", "ขั้นกลาง", "ขั้นสูง"],
      practise: "ฝึกทำ", next: "ต่อไป", finish: "เสร็จสิ้น", check: "ตรวจ", clear: "ล้าง", back: "บทเรียนทั้งหมด",
      correct: "ถูกต้อง", incorrect: "ยังไม่ถูก", answerIs: "คำตอบ:", score: "คะแนน", again: "ฝึกอีกครั้ง",
      whatMeans: "คำนี้แปลว่าอะไร", howSay: "ภาษาอังกฤษคือคำไหน", listenPick: "ฟังแล้วเลือกคำที่ได้ยิน", letterName: "ตัวอักษรนี้ชื่ออะไร",
      spell: "สะกดคำ", build: "เรียงคำภาษาอังกฤษให้ถูกต้อง", listenBtn: "ฟัง", slow: "ช้า",
      typeInstead: "…หรือพิมพ์คำตอบ", trace: "ฝึกเขียน", showTr: "ดูคำแปล", questions: "คำถาม",
      nothingDue: "ยังไม่มีข้อที่ต้องทบทวน ข้อที่ตอบผิดจะกลับมาที่นี่ตามกำหนด", due: "ข้อ", streak: "ต่อเนื่อง",
      noVoice: "อุปกรณ์นี้ไม่มีเสียงอ่านภาษาอังกฤษ จึงปิดแบบฝึกฟัง", switchTo: "Learn Thai (I speak English)", start: "เริ่มที่นี่", cont: "เรียนต่อ",
      signIn: "เข้าสู่ระบบ", register: "สร้างบัญชี", recover: "ลืมรหัสผ่าน", signOut: "ออกจากระบบ", username: "ชื่อผู้ใช้ (a-z)", password: "รหัสผ่าน (8 ตัวขึ้นไป)", phrase: "คำกู้คืนหกคำ",
      savePhrase: "จดคำทั้งหกนี้ไว้เดี๋ยวนี้ ระบบแสดงเพียงครั้งเดียว และใช้ตั้งรหัสผ่านใหม่ได้", saved: "จดเรียบร้อยแล้ว",
      sharedNote: "ใช้บัญชีเดียวกับ Latin Lab และ Linux Lab หากไม่เข้าสู่ระบบ ความก้าวหน้าจะอยู่ในเบราว์เซอร์นี้เท่านั้น",
      export: "ส่งออกความก้าวหน้า", import: "นำเข้าความก้าวหน้า", reset: "ลบความก้าวหน้าในเครื่องนี้", confirmReset: "ลบความก้าวหน้าของโปรไฟล์นี้หรือไม่",
      mergeGuest: "ต้องการรวมความก้าวหน้าที่ทำไว้ก่อนเข้าสู่ระบบเข้ากับบัญชีหรือไม่",
      errors: { userBad: "ใช้ตัวอักษรพิมพ์เล็ก a-z ตัวเลข - หรือ _ (ไม่เกิน 20 ตัว)", userTaken: "ชื่อนี้มีคนใช้แล้ว", signinBad: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง", recoverBad: "คำกู้คืนไม่ถูกต้อง", passShort: "รหัสผ่านต้องมีอย่างน้อย 8 ตัว", tooMany: "ลองหลายครั้งเกินไป รอ 15 นาที", offline: "ติดต่อเซิร์ฟเวอร์ไม่ได้", other: "เกิดข้อผิดพลาด ลองอีกครั้ง" },
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
