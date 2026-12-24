/* Interface text. Course "th" (learning Thai) is shown in English; course "en" (learning English) in Thai. */
(function (g) {
  "use strict";
  g.I18N = {
    th: {
      learn: "Learn", review: "Review", letters: "Alphabet", me: "Me", tones: { mid: "mid", low: "low", falling: "falling", high: "high", rising: "rising" }, classes: { mid: "middle", high: "high", low: "low" },
      section: "Section", start: "START", cont: "Continue", check: "Check", clear: "Clear", gotIt: "Got it", newItem: "New", great: "Nice!", oops: "Not quite", answerIs: "Answer:",
      whatMeans: "What does this mean?", howSay: "Which is this in Thai?", listenPick: "What did you hear?", whatSound: "What sound does this make?", whatClass: "Which class is this letter?", whichVowel: "Which vowel is this?", whichMark: "Name this tone mark", howRead: "How do you read this?", whichTone: "Which tone?", build: "Say it in Thai", match: "Tap the pairs", pickShown: "Tap the same word", typeInstead: "…or type it",
      done: "Lesson complete!", accuracy: "First-try accuracy", jump: "You haven't reached this lesson yet. Jump ahead anyway?", quit: "Leave this lesson? Progress in it will be lost.", listen: "Listen", slow: "Slow", trace: "Practise writing", read: "Read this", showTr: "Show translation", hideRom: "Romanisation", sounds: "Sounds", goal: "Today's goal", streak: "day streak", nothing: "Nothing to review yet. Missed answers come back here.", due: "ready to review", practise: "Practise", checker: "Tone checker", switchTo: "Switch to: เรียนภาษาอังกฤษ",
      noVoice: "No Thai voice in this browser yet, so words can't be played. Open Thai Lab in Microsoft Edge, or on Windows: Settings → Time & language → Speech → Add voices → Thai.", talkIntro: "Listen to the conversation, then practise each line.",
      signIn: "Sign in", register: "Create account", recover: "Forgot password", signOut: "Sign out", username: "Username", password: "Password (8+ characters)", phrase: "Six recovery words", savePhrase: "Write these six words down now. They are shown only once and are the only way to reset your password.", saved: "I have written them down",
      sharedNote: "The same account as Latin Lab and Linux Lab. Without signing in, progress stays in this browser.", export: "Export progress", import: "Import progress", reset: "Erase progress on this device", confirmReset: "Erase progress for this profile?", mergeGuest: "Add the progress made before signing in to your account?", on: "on", off: "off",
      errors: { userBad: "Use lowercase letters, numbers, - or _ (max 20).", userTaken: "That username is taken.", signinBad: "Username and password do not match.", recoverBad: "Those recovery words do not match.", passShort: "Use at least 8 characters.", tooMany: "Too many attempts. Wait 15 minutes.", offline: "Cannot reach the account server.", other: "Something went wrong. Try again." },
    },
    en: {
      learn: "เรียน", review: "ทบทวน", letters: "ตัวอักษร", me: "ฉัน",
      section: "หมวด", start: "เริ่ม", cont: "ต่อไป", check: "ตรวจ", clear: "ล้าง", gotIt: "เข้าใจแล้ว", newItem: "ใหม่", great: "เก่งมาก!", oops: "ยังไม่ถูก", answerIs: "คำตอบ:",
      whatMeans: "แปลว่าอะไร", howSay: "ภาษาอังกฤษคือคำไหน", listenPick: "คุณได้ยินคำไหน", letterName: "ตัวอักษรนี้ชื่ออะไร", howRead: "อ่านว่าอย่างไร", build: "แปลเป็นภาษาอังกฤษ", match: "แตะจับคู่", pickShown: "แตะคำเดียวกัน", typeInstead: "…หรือพิมพ์คำตอบ",
      done: "จบบทเรียนแล้ว!", accuracy: "ตอบถูกในครั้งแรก", jump: "คุณยังเรียนไม่ถึงบทนี้ ต้องการข้ามไปเลยหรือไม่", quit: "ออกจากบทเรียนนี้หรือไม่", listen: "ฟัง", slow: "ช้า", trace: "ฝึกเขียน", read: "อ่านเรื่องนี้", showTr: "ดูคำแปล", sounds: "เสียงเอฟเฟกต์", goal: "เป้าหมายวันนี้", streak: "วันต่อเนื่อง", nothing: "ยังไม่มีข้อที่ต้องทบทวน ข้อที่ตอบผิดจะกลับมาที่นี่", due: "ข้อรอทบทวน", practise: "ฝึกฝน", switchTo: "เปลี่ยนเป็น: Learn Thai",
      noVoice: "อุปกรณ์นี้ไม่มีเสียงภาษาอังกฤษ จึงไม่มีเสียงอ่าน", talkIntro: "ฟังบทสนทนาก่อน แล้วฝึกทีละประโยค",
      signIn: "เข้าสู่ระบบ", register: "สร้างบัญชี", recover: "ลืมรหัสผ่าน", signOut: "ออกจากระบบ", username: "ชื่อผู้ใช้ (a-z)", password: "รหัสผ่าน (8 ตัวขึ้นไป)", phrase: "คำกู้คืนหกคำ", savePhrase: "จดคำทั้งหกนี้ไว้เดี๋ยวนี้ ระบบแสดงเพียงครั้งเดียว และใช้ตั้งรหัสผ่านใหม่ได้", saved: "จดเรียบร้อยแล้ว",
      sharedNote: "ใช้บัญชีเดียวกับ Latin Lab และ Linux Lab หากไม่เข้าสู่ระบบ ความก้าวหน้าจะอยู่ในเบราว์เซอร์นี้เท่านั้น", export: "ส่งออกความก้าวหน้า", import: "นำเข้าความก้าวหน้า", reset: "ลบความก้าวหน้าในเครื่องนี้", confirmReset: "ลบความก้าวหน้าของโปรไฟล์นี้หรือไม่", mergeGuest: "รวมความก้าวหน้าก่อนเข้าสู่ระบบเข้ากับบัญชีหรือไม่", on: "เปิด", off: "ปิด",
      errors: { userBad: "ใช้ a-z ตัวเลข - หรือ _ (ไม่เกิน 20 ตัว)", userTaken: "ชื่อนี้มีคนใช้แล้ว", signinBad: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง", recoverBad: "คำกู้คืนไม่ถูกต้อง", passShort: "รหัสผ่านต้องมีอย่างน้อย 8 ตัว", tooMany: "ลองหลายครั้งเกินไป รอ 15 นาที", offline: "ติดต่อเซิร์ฟเวอร์ไม่ได้", other: "เกิดข้อผิดพลาด ลองอีกครั้ง" },
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
