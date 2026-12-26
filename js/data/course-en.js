/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* คอร์สภาษาอังกฤษสำหรับคนไทย เรียงตามลำดับการเรียน */
(function (g) {
  "use strict";
  const S = (t) => t.trim().split("\n").map((l) => { const [en, th] = l.split(";"); return { en, th }; });
  /* ตัวอักษร | ชื่อ | เสียงที่พบบ่อย | คำตัวอย่าง | ความหมาย */
  const A = `A|เอ|แอะ|ant|มด
B|บี|บ|bird|นก
C|ซี|ค, ซ|cat|แมว
D|ดี|ด|dog|หมา
E|อี|เอะ|egg|ไข่
F|เอฟ|ฟ|fish|ปลา
G|จี|ก, จ|goat|แพะ
H|เอช|ฮ|hat|หมวก
I|ไอ|อิ|insect|แมลง
J|เจ|จ (ก้อง)|jar|โถ
K|เค|ค|kite|ว่าว
L|แอล|ล|lion|สิงโต
M|เอ็ม|ม|monkey|ลิง
N|เอ็น|น|nose|จมูก
O|โอ|เอาะ|orange|ส้ม
P|พี|พ|pig|หมู
Q|คิว|คว|queen|ราชินี
R|อาร์|ร (ม้วนลิ้น ไม่รัว)|rabbit|กระต่าย
S|เอส|ส|sun|พระอาทิตย์
T|ที|ท|tiger|เสือ
U|ยู|อะ|umbrella|ร่ม
V|วี|ฟ (ก้อง)|van|รถตู้
W|ดับเบิลยู|ว|water|น้ำ
X|เอกซ์|กซ์|box|กล่อง
Y|วาย|ย|yellow|สีเหลือง
Z|ซี (ก้อง)|ซ (ก้อง)|zebra|ม้าลาย`.split("\n").map((l) => { const [ch, name, sound, word, mean] = l.split("|"); return { ch, name, sound, word, mean }; });

  const P = (t) => t.trim().split("\n").map((l) => l.split("|"));

  g.ALPHABET_EN = A;
  g.COURSE_EN = [
    { id: "start", level: 0, title: "เริ่มต้น: ภาษาอังกฤษต่างจากภาษาไทยอย่างไร", notes: [
      "ภาษาอังกฤษมีตัวอักษร 26 ตัว มีตัวพิมพ์ใหญ่และตัวพิมพ์เล็ก เขียนจากซ้ายไปขวาและเว้นวรรคระหว่างคำ",
      "ประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่ และจบด้วยเครื่องหมาย . ? หรือ !",
      "ไม่มีวรรณยุกต์ เสียงสูงต่ำไม่เปลี่ยนความหมายของคำ แต่การเน้นพยางค์ (stress) สำคัญมาก",
      "คำเปลี่ยนรูปได้: เติม -s เมื่อเป็นพหูพจน์ และกริยาเปลี่ยนตามเวลา" ] },
    { id: "abc1", level: 0, title: "ตัวอักษร A–I", alpha: "ABCDEFGHI", notes: ["ชื่อตัวอักษรกับเสียงของตัวอักษรไม่เหมือนกัน เช่น A ชื่อ \"เอ\" แต่ใน ant ออกเสียง \"แอะ\""] },
    { id: "abc2", level: 0, title: "ตัวอักษร J–R", alpha: "JKLMNOPQR", notes: ["L ปลายลิ้นแตะปุ่มเหงือก ส่วน R ม้วนลิ้นขึ้นโดยไม่แตะ"] },
    { id: "abc3", level: 0, title: "ตัวอักษร S–Z", alpha: "STUVWXYZ", notes: ["V ใช้ฟันบนแตะริมฝีปากล่างแล้วให้เส้นเสียงสั่น ส่วน W ห่อปาก"] },
    { id: "pairs", level: 0, title: "เสียงที่คนไทยมักสับสน", pairs: P(`
rice|lice|R กับ L
right|light|R กับ L
vet|wet|V กับ W
vest|west|V กับ W
think|sink|TH กับ S
three|tree|TH กับ T
ship|sheep|สระสั้นกับสระยาว
live|leave|สระสั้นกับสระยาว
chip|ship|CH กับ SH
bad|bed|แอ กับ เอะ`), notes: ["ฟังคำแล้วเลือกให้ถูก เสียง th ให้แลบปลายลิ้นแตะฟันบนเบา ๆ", "คอร์สนี้สอนภาษาอังกฤษแบบอเมริกัน: ออกเสียง r ชัดทุกตำแหน่ง (car, water), t ระหว่างสระออกคล้าย ด เร็ว ๆ (water = วอ-เดอร์), และ a ใน ask, fast, bathroom ออกเสียง แอ"] },
    { id: "endings", level: 0, title: "เสียงท้ายคำและคำควบกล้ำ", pairs: P(`
rice|rye|มีเสียง s ท้ายคำ
nine|night|เสียงท้าย n กับ t
bag|back|เสียงท้าย g กับ k
five|fight|เสียงท้าย v กับ t
price|pry|เสียง s ท้ายคำ
cold|coal|เสียง d ท้ายคำ
play|pay|ควบ pl
street|seat|ควบ str`), notes: ["ภาษาอังกฤษออกเสียงตัวสะกดท้ายคำชัดเจน ถ้าตกเสียงท้าย ความหมายอาจเปลี่ยน"] },
    { id: "finals", level: 0, title: "ตัวสะกดที่ต้องได้ยิน: p t k และ b d g", pairs: P(`
cat|cap|เสียงท้าย t กับ p
back|bat|เสียงท้าย k กับ t
map|mat|เสียงท้าย p กับ t
seat|seed|ท้าย d สระยาวกว่าท้าย t
hat|had|ท้าย d สระยาวกว่าท้าย t
rope|robe|ท้าย b สระยาวกว่าท้าย p
cap|cab|ท้าย b สระยาวกว่าท้าย p
wash|watch|เสียงท้าย sh กับ ch
cash|catch|เสียงท้าย sh กับ ch
ball|bought|เสียงท้าย l กับ t`), notes: ["ภาษาไทยมีเสียงสะกดแค่ 8 เสียง ภาษาอังกฤษมีมากกว่านั้น cat, cap และ cab จึงเป็นคนละคำกัน", "เคล็ดลับ: ก่อน b d g สระจะยาวกว่า seed ยาวกว่า seat ฟังความยาวของสระจะแยกได้ง่ายขึ้น", "อย่าใช้ น แทน l ท้ายคำ: ball ปลายลิ้นค้างแตะปุ่มเหงือก ไม่ใช่ บอน"] },
    { id: "finals2", level: 0, title: "ตัวสะกดที่ต้องได้ยิน: s z f v th และ -s -ed", pairs: P(`
ice|eyes|เสียงท้าย s กับ z
bus|buzz|เสียงท้าย s กับ z
mouth|mouse|เสียงท้าย th กับ s
leaf|leave|เสียงท้าย f กับ v
safe|save|เสียงท้าย f กับ v
rice|right|เสียงท้าย s กับ t
book|books|มี -s เมื่อมีมากกว่าหนึ่ง
cup|cups|มี -s เมื่อมีมากกว่าหนึ่ง
walk|walked|มี -ed เมื่อเป็นอดีต
work|worked|มี -ed เมื่อเป็นอดีต
call|called|มี -ed เมื่อเป็นอดีต`), notes: ["เสียง s, z, f, v, th ท้ายคำต้องปล่อยลมออกมาให้ได้ยิน อย่าหยุดเสียงเหมือนตัวสะกดไทย", "-s และ -ed เปลี่ยนความหมาย: two book หรือ I walk yesterday ฟังแล้วรู้ทันทีว่าเสียงหายไป"] },

    { id: "w-hello", level: 1, title: "คำทักทาย", topic: "greetings", notes: ["Hello ใช้ได้ทุกเวลา ภาษาอังกฤษไม่มีคำลงท้าย ครับ/ค่ะ แต่ใช้ please และ thank you เพื่อความสุภาพ"] },
    { id: "w-people", level: 1, title: "ผู้คนและครอบครัว", topic: "people", notes: ["I ใช้ได้ทั้งชายและหญิง ต้องเขียนตัวใหญ่เสมอ"] },
    { id: "w-numbers", level: 1, title: "ตัวเลข", topic: "numbers", notes: ["13–19 ลงท้ายด้วย -teen และ 20, 30 ... ลงท้ายด้วย -ty"] },
    { id: "w-food", level: 1, title: "อาหารและเครื่องดื่ม", topic: "food", notes: ["น้ำและข้าวนับไม่ได้ ใช้ a glass of water, a plate of rice"] },
    { id: "w-places", level: 1, title: "สถานที่และการเดินทาง", topic: "places", notes: ["ใช้ by กับยานพาหนะ เช่น by car, by train"] },
    { id: "w-verbs", level: 1, title: "กริยาในชีวิตประจำวัน", topic: "verbs", notes: ["he, she, it ในปัจจุบันต้องเติม -s ที่กริยา: she eats"] },
    { id: "w-desc", level: 1, title: "คำคุณศัพท์", topic: "describing", notes: ["คำคุณศัพท์อยู่หน้าคำนาม (a big house) หรือหลัง is/are (the house is big)"] },
    { id: "w-time", level: 1, title: "เวลา", topic: "time", notes: ["on กับวัน, in กับเดือนและปี, at กับเวลา"] },

    { id: "s-be", level: 2, title: "am, is, are", notes: ["I am / you, we, they are / he, she, it is ภาษาอังกฤษต้องมีกริยา be หน้าคำคุณศัพท์"], sentences: S(`
I am a student;ฉันเป็นนักเรียน
She is very tired;เธอเหนื่อยมาก
We are at home;พวกเราอยู่ที่บ้าน
This food is delicious;อาหารนี้อร่อย
They are my friends;พวกเขาเป็นเพื่อนของฉัน`) },
    { id: "s-articles", level: 2, title: "a, an, the และพหูพจน์", notes: ["a/an ใช้กับของหนึ่งชิ้นที่ยังไม่เจาะจง (an หน้าเสียงสระ) the ใช้เมื่อรู้ว่าหมายถึงสิ่งไหน"], sentences: S(`
I have a dog;ฉันมีหมาตัวหนึ่ง
He eats an egg;เขากินไข่หนึ่งฟอง
The dog is black;หมาตัวนั้นสีดำ
I have two cats;ฉันมีแมวสองตัว
There are three books;มีหนังสือสามเล่ม`) },
    { id: "s-present", level: 2, title: "ปัจจุบัน: present simple และ -ing", notes: ["สิ่งที่ทำเป็นประจำใช้ present simple สิ่งที่กำลังทำใช้ am/is/are + กริยา-ing"], sentences: S(`
She drinks coffee every morning;เธอดื่มกาแฟทุกเช้า
I do not eat pork;ฉันไม่กินหมู
Do you like tea?;คุณชอบชาไหม
We are eating now;พวกเรากำลังกินอยู่
What are you doing?;คุณกำลังทำอะไร`) },
    { id: "s-past", level: 2, title: "อดีตและอนาคต", notes: ["อดีตมักเติม -ed แต่หลายคำเปลี่ยนรูป: go → went, eat → ate, buy → bought อนาคตใช้ will + กริยา"], sentences: S(`
I went to the market yesterday;เมื่อวานฉันไปตลาด
He bought a new car;เขาซื้อรถคันใหม่
Did you sleep well?;คุณหลับสบายไหม
I will call you tomorrow;พรุ่งนี้ฉันจะโทรหาคุณ
It did not rain;ฝนไม่ได้ตก`) },
    { id: "s-question", level: 2, title: "คำถาม", notes: ["คำถามใช่/ไม่ใช่ ให้นำกริยาช่วย (do, does, did, is, can) ขึ้นต้นประโยค คำแสดงคำถามอยู่หน้าสุด"], sentences: S(`
Where is the bathroom?;ห้องน้ำอยู่ที่ไหน
How much is this?;อันนี้ราคาเท่าไร
What is your name?;คุณชื่ออะไร
When will you go?;คุณจะไปเมื่อไร
Can you help me?;คุณช่วยฉันได้ไหม`) },

    { id: "s-perfect", level: 3, title: "present perfect", notes: ["have/has + กริยาช่องที่สาม ใช้กับประสบการณ์หรือสิ่งที่ยังส่งผลถึงปัจจุบัน"], sentences: S(`
I have already eaten;ฉันกินแล้ว
Have you ever been to Japan?;คุณเคยไปญี่ปุ่นไหม
She has lived here for five years;เธออยู่ที่นี่มาห้าปีแล้ว
He has not finished his work;เขายังทำงานไม่เสร็จ`) },
    { id: "s-link", level: 3, title: "เชื่อมประโยค", notes: ["because, if, although, before, after ประโยคที่ขึ้นด้วย although ไม่ต้องมี but"], sentences: S(`
I stayed home because it was raining;ฉันอยู่บ้านเพราะฝนตก
If you come, we will eat together;ถ้าคุณมา เราจะกินข้าวด้วยกัน
Although he was tired, he kept working;แม้ว่าเขาเหนื่อย เขาก็ยังทำงานต่อ
Wash your hands before you eat;ล้างมือก่อนกินข้าว`) },
    { id: "r-inter", level: 3, title: "การอ่าน: วันหนึ่งในเมือง", read: {
      en: "Yesterday was sunny, so my sister and I took the train into town. We visited a small museum in the morning and had lunch near the river. In the afternoon it started to rain. We bought an umbrella and walked back to the station.",
      th: "เมื่อวานอากาศแจ่มใส ฉันกับพี่สาวจึงนั่งรถไฟเข้าเมือง ตอนเช้าเราไปพิพิธภัณฑ์เล็ก ๆ และกินข้าวเที่ยงใกล้แม่น้ำ ตอนบ่ายฝนเริ่มตก เราซื้อร่มแล้วเดินกลับไปที่สถานี",
      q: [["How did they get to town?", ["By train", "By bus", "By car"]], ["What did they buy?", ["An umbrella", "A ticket to the river", "A hat"]]] },
      notes: ["อ่านออกเสียงก่อนหนึ่งรอบ แล้วค่อยดูคำแปล"] },

    { id: "s-adv", level: 4, title: "โครงสร้างขั้นสูง", notes: ["passive (be + กริยาช่องสาม), ประโยคเงื่อนไขสมมติ และ relative clause"], sentences: S(`
The temple was built two hundred years ago;วัดนี้สร้างเมื่อสองร้อยปีก่อน
If I had more time, I would travel;ถ้าฉันมีเวลามากกว่านี้ ฉันคงได้เดินทาง
The man who lives next door is a doctor;ผู้ชายที่อยู่บ้านข้าง ๆ เป็นหมอ
I wish I had studied harder;ฉันน่าจะตั้งใจเรียนมากกว่านี้`) },
    { id: "r-adv", level: 4, title: "การอ่าน: การเรียนภาษา", read: {
      en: "Learning a language is rarely a matter of talent alone. Research on memory suggests that short, frequent practice is more effective than occasional long sessions. Learners who review material just as they are about to forget it tend to remember far more, even when they spend less time overall.",
      th: "การเรียนภาษาไม่ได้ขึ้นอยู่กับพรสวรรค์เพียงอย่างเดียว งานวิจัยด้านความจำชี้ว่าการฝึกสั้น ๆ แต่บ่อยได้ผลดีกว่าการฝึกนาน ๆ เป็นครั้งคราว ผู้เรียนที่ทบทวนตอนใกล้จะลืมมักจำได้มากกว่า แม้จะใช้เวลารวมน้อยกว่า",
      q: [["What works better according to the text?", ["Short, frequent practice", "Long weekly sessions", "Natural talent"]], ["When is review most useful?", ["Just before forgetting", "Right after learning", "Once a year"]]] },
      notes: ["สังเกตภาษาทางการ: rarely a matter of, suggests that, tend to"] },
  ];
})(typeof window !== "undefined" ? window : globalThis);
