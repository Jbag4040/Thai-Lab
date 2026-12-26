/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the B2 practice exam: a short piece of every kind of task in it, with advice, and the answers after each
 * part. One "@" paper is one lesson (js/exam.js, train). Nothing here is taken from the exam itself, or it would no longer
 * measure anything. How the lines work: js/exams.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).B2 = `
@ u 0
= r mc ;; Read the text and choose the best word for each gap. ;; อ่านเรื่องนี้แล้วเลือกคำที่ดีที่สุดสำหรับแต่ละช่อง
i All four choices are possible words. The one you need goes together with its neighbors, so learn phrases and not single words. ;; ตัวเลือกทั้งสี่เป็นคำที่ความหมายใกล้กัน คำที่ถูกคือคำที่ใช้คู่กับคำข้าง ๆ จึงควรจำเป็นวลี
# Walking to think ;; เดินเพื่อคิด
[en] | Many writers claim that their best ideas come to them on foot, and research seems to (1) them right. In one study, people who had just been for a walk found far more uses for an ordinary object than those who had (2) seated. It made no (3) whether they walked in a park or on a machine facing a wall. So the next time you cannot (4) up with an answer, leave your desk.
[th] | นักเขียนหลายคนบอกว่าความคิดที่ดีที่สุดมาตอนเดิน และงานวิจัยก็ (1) ว่าจริง ในการทดลองหนึ่ง คนที่เพิ่งเดินมาคิดวิธีใช้ของธรรมดาได้มากกว่าคนที่ (2) นั่งอยู่ (3) จะเดินในสวนหรือบนเครื่องที่หันเข้ากำแพง ผลก็เหมือนกัน ครั้งต่อไปถ้าคุณคิดคำตอบไม่ (4) ให้ลุกจากโต๊ะ
? (1)
[en] * prove
[en] - make
[en] - tell
[en] - agree
[th] * พบ
[th] - ห้าม
[th] - ขอ
[th] - ลืม
? (2)
[en] * remained
[en] - continued
[en] - lasted
[en] - rested on
[th] * เอาแต่
[th] - เพิ่งเลิก
[th] - ไม่เคย
[th] - แทบไม่
? (3)
[en] * difference
[en] - change
[en] - matter
[en] - importance
[th] * ไม่ว่า
[th] - เว้นแต่
[th] - ทั้งที่
[th] - ราวกับ
? (4)
[en] * come
[en] - get
[en] - bring
[en] - think
[th] * ออก
[th] - เข้า
[th] - ลง
[th] - ขึ้น
= u gap ;; Read the text. Write ONE word in each gap. ;; อ่านข้อความ เติมคำเดียวในแต่ละช่อง
i Decide what job the word does: link two ideas, point back to something, or help a verb. Then only a few words are left. ;; ดูว่าคำที่หายไปทำหน้าที่อะไร เชื่อมความคิด อ้างถึงสิ่งก่อนหน้า หรือช่วยกริยา แล้วจะเหลือคำที่เป็นไปได้ไม่กี่คำ
# Letters in a bottle ;; จดหมายในขวด
[en] | A letter (1) had been in the sea for thirty years was found last week by a boy of ten. He was looking for shells (2) he saw something green in the sand. Not (3) was the letter still dry, but the address could be read as (4). The woman who wrote it says she has never been (5) surprised in her life.
[th] | จดหมาย (1) อยู่ในทะเลมาสามสิบปีถูกพบเมื่อสัปดาห์ที่แล้วโดยเด็กชายอายุสิบขวบ เขากำลังหาเปลือกหอยอยู่ (2) เห็นอะไรสีเขียว ๆ ในทราย จดหมายไม่ (3) แห้งสนิท แต่ (4) อ่านที่อยู่ได้ด้วย ผู้หญิงที่เขียนบอกว่าไม่ (5) แปลกใจขนาดนี้มาก่อนในชีวิต
? (1)
[en] + that / which
[th] + ที่ / ซึ่ง
? (2)
[en] + when
[th] + เมื่อ / ตอนที่ / แล้ว / พอ
? (3)
[en] + only
[th] + เพียง / เพียงแต่ / แค่
? (4)
[en] + well
[th] + ยัง
? (5)
[en] + so / more / as
[th] + เคย
= u gap ;; Use the word in brackets to make a new word that fits the gap. ;; ใช้คำในวงเล็บสร้างคำใหม่ให้เหมาะกับช่องว่าง
[en] i First ask: noun, adjective, adverb or person? Then ask: plural? negative? ;; ถามก่อนว่าช่องนี้ต้องการคำนาม คำคุณศัพท์ คำกริยาวิเศษณ์ หรือคน แล้วถามว่าพหูพจน์ไหม ปฏิเสธไหม
[th] i การ + action, ความ + state, นัก, ผู้ and ช่าง + what a person does, น่า + feeling. Look at the word before the gap. ;; การ + การกระทำ ความ + สภาพหรือความรู้สึก นัก ผู้ ช่าง + สิ่งที่คนทำ น่า + ความรู้สึก
# Bored at work ;; เบื่องาน
[en] | (1 BORED) at work is more common than people admit. According to a (2 SCIENCE) from Sweden, employees who have too little to do are (3 USUAL) tired, and many of them suffer in (4 SILENT). The best (5 SOLVE) is to talk to the manager early.
[th] | (1 เบื่อ) ในที่ทำงานพบบ่อยกว่าที่คนยอมรับ (2 วิทยาศาสตร์) ชาวสวีเดนพบว่าพนักงานที่มีงานน้อยเกินไปจะเหนื่อย ซึ่งเป็นเรื่อง (3 แปลกใจ) และหลายคนทนอยู่ใน (4 เงียบ) วิธีที่ดีคือคุยกับ (5 จัดการ) ตั้งแต่เนิ่น ๆ
? (1)
[en] + boredom
[th] + ความเบื่อ
? (2)
[en] + scientist
[th] + นักวิทยาศาสตร์
? (3)
[en] + unusually / usually
[th] + น่าแปลกใจ
? (4)
[en] + silence
[th] + ความเงียบ
? (5)
[en] + solution
[th] + ผู้จัดการ
= u trans x2 ;; Complete the second sentence so that it means the same as the first. Use the word given, and do not change it. ;; เติมประโยคที่สองให้มีความหมายเหมือนประโยคแรก ต้องใช้คำที่ให้มา
i Never change the word you are given. Each half is worth one mark, so write something even if you know only half. ;; ห้ามเปลี่ยนคำที่ให้มา แต่ละครึ่งได้หนึ่งคะแนน รู้แค่ครึ่งเดียวก็ให้เขียน
[en] ~ We started living here in May.
[en] k BEEN
[en] ? We ___ here since May.
[en] + have been | living
[en] + 've been | living
[th] ~ เขาป่วย แต่เขาก็มาทำงาน
[th] k ทั้งที่
[th] ? เขามาทำงาน ___
[th] + ทั้งที่ | ป่วย
[th] + ทั้งที่ | เขาป่วย
[en] ~ It's possible that they forgot the address.
[en] k MAY
[en] ? They ___ the address.
[en] + may have | forgotten
[th] ~ ตำรวจจับขโมยแล้ว
[th] k ถูก
[th] ? ขโมย ___ แล้ว
[th] + ถูก | ตำรวจจับ
[en] ~ The film was so boring that I fell asleep.
[en] k SUCH
[en] ? It was ___ that I fell asleep.
[en] + such a | boring film
[th] ~ ครูพูดว่า "อย่ามาสาย"
[th] k ไม่ให้
[th] ? ครูเตือนเรา ___
[th] + ไม่ให้ | มาสาย
[en] ~ I regret not buying that house.
[en] k WISH
[en] ? I ___ that house.
[en] + wish I had | bought
[en] + wish I'd | bought
[th] ~ ฉันไม่เคยเห็นวัดที่สวยเท่านี้มาก่อน
[th] k ที่สุด
[th] ? นี่เป็นวัดที่ ___ เท่าที่ฉันเคยเห็น
[th] + สวย | ที่สุด
@ r 0
= r mc x2 ;; Read the text and choose the best answer. Two marks each. ;; อ่านเรื่องนี้แล้วเลือกคำตอบที่ดีที่สุด ข้อละสองคะแนน
i The text says it one way, the right answer says it another. If a choice copies the text word for word, be careful. ;; เนื้อเรื่องพูดแบบหนึ่ง คำตอบที่ถูกพูดอีกแบบ ถ้าตัวเลือกลอกคำจากเรื่องมาตรง ๆ ให้ระวัง
i Questions follow the text. For "What does the writer suggest", read between the lines: what does she show without saying it? ;; คำถามเรียงตามเนื้อเรื่อง ถ้าถามว่าผู้เขียนบอกเป็นนัยว่าอะไร ให้ดูสิ่งที่แสดงให้เห็นโดยไม่ได้พูดตรง ๆ
# The piano tuner ;; ช่างจูนเปียโน
| My father tuned pianos for forty years, and he disliked music. This surprised people. They expected him to hum while he worked, or to play them something at the end. He never did. He would strike one key, tilt his head, turn a small metal tool by the width of a hair, and strike it again. When he had finished, he closed the lid, drank whatever he was offered and went home to a house with no radio. ;; พ่อของฉันจูนเปียโนมาสี่สิบปี และพ่อไม่ชอบดนตรี คนมักแปลกใจ เขาคิดว่าพ่อจะฮัมเพลงตอนทำงาน หรือเล่นเพลงให้ฟังตอนจบ แต่พ่อไม่เคยทำ พ่อกดคีย์หนึ่ง เอียงหัว หมุนเครื่องมือเล็ก ๆ นิดเดียว แล้วกดอีกครั้ง พอเสร็จก็ปิดฝา ดื่มอะไรก็ตามที่เจ้าของบ้านให้ แล้วกลับบ้านที่ไม่มีวิทยุ
| I once asked him why he had chosen the job. "I like it when things stop being wrong," he said. I was fourteen and I thought it was the saddest answer in the world. ;; ครั้งหนึ่งฉันถามพ่อว่าทำไมเลือกงานนี้ "พ่อชอบตอนที่สิ่งต่าง ๆ เลิกผิด" พ่อตอบ ตอนนั้นฉันอายุสิบสี่และคิดว่าเป็นคำตอบที่เศร้าที่สุดในโลก
| I am an editor now. I spend my days moving commas. Last week a young writer asked me whether I wrote anything myself, and I heard my father's answer come out of my mouth. She gave me exactly the look that I must have given him. ;; ตอนนี้ฉันเป็นบรรณาธิการ วัน ๆ ฉันย้ายเครื่องหมายไปมา สัปดาห์ที่แล้วนักเขียนสาวคนหนึ่งถามว่าฉันเขียนอะไรเองบ้างไหม แล้วคำตอบของพ่อก็หลุดออกจากปากฉัน เธอมองฉันแบบเดียวกับที่ฉันคงเคยมองพ่อ
? What surprised people about the writer's father? ;; อะไรเกี่ยวกับพ่อของผู้เขียนที่ทำให้คนแปลกใจ
* His work with instruments did not come from a love of music. ;; เขาทำงานกับเครื่องดนตรีแต่ไม่ได้รักดนตรี
- He played much better than they expected. ;; เขาเล่นเก่งกว่าที่คิด
- He would not accept anything to drink. ;; เขาไม่ยอมดื่มอะไร
- He worked very quickly. ;; เขาทำงานเร็วมาก
? What did the father enjoy about his job? ;; พ่อชอบอะไรในงานของเขา
* putting right what was not right ;; ทำสิ่งที่ไม่ถูกให้ถูกต้อง
- visiting other people's houses ;; ไปบ้านคนอื่น
- listening to people play ;; ฟังคนเล่นเปียโน
- working in silence ;; ทำงานในความเงียบ
? What does the end of the text suggest? ;; ตอนจบบอกเป็นนัยว่าอะไร
* The writer has become more like her father than she expected. ;; ผู้เขียนเหมือนพ่อมากกว่าที่เคยคิด
- The writer would like to change her job. ;; ผู้เขียนอยากเปลี่ยนงาน
- The young writer reminded her of her father. ;; นักเขียนสาวทำให้นึกถึงพ่อ
- The writer still thinks that the answer was sad. ;; ผู้เขียนยังคิดว่าคำตอบนั้นเศร้า
= r match x2 ;; Three sentences are missing. Choose the sentence (A to D) that fits each gap. There is one you do not need. Two marks each. ;; มีสามประโยคหายไป เลือกประโยค A ถึง D ที่เหมาะกับแต่ละช่อง มีหนึ่งประโยคที่ไม่ต้องใช้ ข้อละสองคะแนน
i Read the sentence before the gap and the one after it. The missing one must fit both. ;; อ่านประโยคก่อนและหลังช่องว่าง ประโยคที่หายไปต้องเข้ากับทั้งสองข้าง
# A library of things ;; ห้องสมุดสิ่งของ
| How often do you use your drill? According to one survey, the average drill works for thirteen minutes in its whole life. (1) That was the thought behind the first library of things, which opened in an old shop ten years ago. ;; คุณใช้สว่านบ่อยแค่ไหน การสำรวจหนึ่งพบว่าสว่านหนึ่งตัวทำงานแค่สิบสามนาทีตลอดอายุของมัน (1) นี่คือความคิดเบื้องหลังห้องสมุดสิ่งของแห่งแรก ซึ่งเปิดในร้านเก่าเมื่อสิบปีก่อน
| Members pay a little each month and borrow whatever they need: tents, ladders, even a chocolate fountain. (2) So far, though, only two things have disappeared, and one of them was returned a year later with an apology. ;; สมาชิกจ่ายเดือนละนิดหน่อยแล้วยืมอะไรก็ได้ที่ต้องการ เต็นท์ บันได หรือแม้แต่น้ำพุช็อกโกแลต (2) แต่จนถึงตอนนี้มีของหายไปแค่สองชิ้น และหนึ่งในนั้นถูกส่งคืนหลังจากหนึ่งปีพร้อมคำขอโทษ
| The people who run it say that the objects are not really the point. (3) Someone who comes in for a ladder often leaves with a neighbor who is willing to hold it. ;; คนที่ดูแลบอกว่าสิ่งของไม่ใช่เรื่องสำคัญที่สุด (3) คนที่มายืมบันไดมักกลับไปพร้อมเพื่อนบ้านที่ยินดีช่วยจับบันไดให้
: Everyone warned the founders that the things would be stolen. ;; ทุกคนเตือนผู้ก่อตั้งว่าของจะถูกขโมย
: What matters to them is the conversations. ;; สิ่งที่สำคัญสำหรับพวกเขาคือการพูดคุย
: So why does every house need one of its own? ;; แล้วทำไมทุกบ้านต้องมีของตัวเอง
: For this reason the shop closed after a year. ;; ด้วยเหตุนี้ร้านจึงปิดไปหลังจากหนึ่งปี
? (1)
* C
? (2)
* A
? (3)
* B
= r match ;; Three people write about learning something as an adult. For each question, choose A, B or C. ;; คนสามคนเขียนเรื่องการเรียนสิ่งใหม่ตอนโต เลือก A, B หรือ C ในแต่ละข้อ
i Read the questions first and mark them in the texts as you go. Each text answers more than one. ;; อ่านคำถามก่อน แล้วหาคำตอบไปทีละเรื่อง แต่ละเรื่องตอบได้มากกว่าหนึ่งข้อ
: Lena. I learned to swim at fifty, mainly because my grandson laughed at me. My teacher was younger than my shoes, but she never once made me feel foolish. I still can't dive, and I have stopped pretending that I want to. ;; ลีน่า ฉันหัดว่ายน้ำตอนอายุห้าสิบ เหตุผลหลักคือหลานหัวเราะเยาะ ครูอายุน้อยกว่ารองเท้าของฉัน แต่เธอไม่เคยทำให้ฉันรู้สึกโง่เลย ฉันยังดำน้ำไม่เป็น และเลิกแกล้งทำเป็นว่าอยากดำแล้ว
: Omar. I took up the violin during a long illness. For the first year my family were very polite about it. I practiced in the garage, for their sake. Then one evening the door was open, and I saw my wife sitting on the step outside, listening. ;; โอมาร์ ผมเริ่มเล่นไวโอลินตอนป่วยอยู่นาน ปีแรกครอบครัวสุภาพกับเรื่องนี้มาก ผมซ้อมในโรงรถเพื่อพวกเขา แล้วเย็นวันหนึ่งประตูเปิดอยู่ ผมเห็นภรรยานั่งฟังอยู่ที่บันไดข้างนอก
: Pim. I studied accounting at night while I was working in a hotel. Everyone said that I would give up. I nearly did, twice. What kept me going was not the money but a bet with my sister, who still owes me a dinner. ;; พิม ฉันเรียนบัญชีตอนกลางคืนขณะที่ทำงานโรงแรม ทุกคนบอกว่าฉันจะเลิก ฉันเกือบเลิกสองครั้ง สิ่งที่ทำให้ไปต่อไม่ใช่เงิน แต่เป็นการพนันกับพี่สาว ซึ่งยังติดข้าวเย็นฉันอยู่หนึ่งมื้อ
? Who praises a teacher? ;; ใครชมครู
* A
? Who tried not to disturb other people? ;; ใครพยายามไม่รบกวนคนอื่น
* B
? Who was not expected to finish? ;; ใครที่คนคิดว่าจะทำไม่สำเร็จ
* C
? Who is honest about something she cannot do? ;; ใครยอมรับตรง ๆ ว่ามีสิ่งที่ทำไม่ได้
* A
@ l 0
= l mc ;; You will hear people talking in different situations. Choose the best answer. ;; คุณจะได้ยินคนพูดในสถานการณ์ต่าง ๆ เลือกคำตอบที่ดีที่สุด
i The question may be about the purpose, the attitude or the reason. Speakers show it with their examples, not with one word. ;; คำถามอาจถามจุดประสงค์ ท่าที หรือเหตุผล ผู้พูดแสดงออกผ่านตัวอย่าง ไม่ใช่คำคำเดียว
> f: They keep telling me that the new office is wonderful. It has a slide! It has bean bags! What it doesn't have is a single door that you can close. ;; เขาบอกฉันอยู่เรื่อยว่าสำนักงานใหม่ยอดเยี่ยม มีสไลเดอร์ มีเบาะนั่งนุ่ม ๆ แต่ที่ไม่มีคือประตูที่ปิดได้สักบาน
? What does the woman think about the new office? ;; ผู้หญิงคิดอย่างไรกับสำนักงานใหม่
* It is hard to work there in peace. ;; ทำงานเงียบ ๆ ที่นั่นยาก
- It was too expensive. ;; แพงเกินไป
- It is a great improvement. ;; ดีขึ้นมาก
> m: I'm calling about the lamp you delivered on Tuesday. It's lovely, really. The trouble is that I ordered a chair. ;; ผมโทรมาเรื่องโคมไฟที่ส่งมาวันอังคารครับ สวยมากจริง ๆ ปัญหาคือผมสั่งเก้าอี้
? Why is the man calling? ;; ผู้ชายโทรมาทำไม
* He has received the wrong thing. ;; ได้ของผิด
- He wants to thank the company. ;; อยากขอบคุณบริษัท
- Something arrived damaged. ;; ของที่ส่งมาเสียหาย
= l gap ;; You will hear a man talking about repairing clocks. Write one or two words, or a number, in each gap. ;; คุณจะได้ยินผู้ชายพูดเรื่องการซ่อมนาฬิกา เติมหนึ่งหรือสองคำ หรือตัวเลขในแต่ละช่อง
i Use the time before the recording to guess each answer. The sentences on the page say the same as the speaker in other words. ;; ใช้เวลาก่อนเสียงเริ่มเดาคำตอบแต่ละช่อง ประโยคในกระดาษพูดเรื่องเดียวกับผู้พูดแต่ใช้คำอื่น
# The clock man ;; ช่างนาฬิกา
>> m: I was trained as an engineer, but I have been repairing old clocks for eighteen years now. ;; ผมเรียนมาเป็นวิศวกร แต่ตอนนี้ซ่อมนาฬิกาเก่ามาสิบแปดปีแล้วครับ
>> m: People think that the difficult part is the small wheels. It isn't. The difficult part is the dust. ;; คนคิดว่าส่วนที่ยากคือล้อเล็ก ๆ ไม่ใช่ครับ ที่ยากคือฝุ่น
>> m: Most of my customers don't bring me a clock because it is valuable. They bring it because of a memory. ;; ลูกค้าส่วนใหญ่ไม่ได้เอานาฬิกามาเพราะมันมีราคา แต่เอามาเพราะความทรงจำ
>> m: One woman wanted hers to stay five minutes fast, exactly as her grandfather had kept it. ;; มีผู้หญิงคนหนึ่งอยากให้นาฬิกาเดินเร็วไปห้านาที เหมือนที่คุณปู่ตั้งไว้
? He has repaired clocks for ___ years ;; เขาซ่อมนาฬิกามา ___ ปี
+ 18 / eighteen ;; 18 / สิบแปด
? The hardest thing to deal with is ___ ;; สิ่งที่จัดการยากที่สุดคือ___
+ dust / the dust ;; ฝุ่น
? Customers usually bring a clock because of a ___ ;; ลูกค้ามักเอานาฬิกามาเพราะ___
+ memory ;; ความทรงจำ
? One clock had to stay ___ minutes fast ;; นาฬิกาเรือนหนึ่งต้องเร็วไป ___ นาที
+ 5 / five ;; 5 / ห้า
= l match ;; You will hear three people talking about a decision. Choose what each speaker says (A to E). There are two you do not need. ;; คุณจะได้ยินคนสามคนพูดเรื่องการตัดสินใจ เลือกว่าแต่ละคนพูดอะไร (A ถึง E) มีสองข้อที่ไม่ต้องใช้
i Listen to the whole speaker before you choose. The first minute often fits two statements, and the last sentence only one. ;; ฟังให้จบทั้งคนก่อนเลือก ช่วงแรกมักตรงกับสองข้อ แต่ประโยคสุดท้ายตรงกับข้อเดียว
: I asked too many people for advice. ;; ฉันขอคำแนะนำจากคนมากเกินไป
: I changed my mind at the last moment. ;; ฉันเปลี่ยนใจในนาทีสุดท้าย
: I would make the same choice again. ;; ถ้าเลือกใหม่ฉันก็จะเลือกเหมือนเดิม
: I let chance decide. ;; ฉันปล่อยให้โชคตัดสิน
: I was forced to decide quickly. ;; ฉันถูกบังคับให้ตัดสินใจเร็ว
> f2: I had two job offers and a week to think about it. In the end I wrote them on two pieces of paper and let my daughter pull one out of a hat. She was four. ;; ฉันได้งานสองที่และมีเวลาคิดหนึ่งสัปดาห์ สุดท้ายฉันเขียนใส่กระดาษสองใบ แล้วให้ลูกสาวจับออกจากหมวก ตอนนั้นเธออายุสี่ขวบ
? Speaker 1 ;; คนที่ 1
* D
> m2: My mother said go, my brother said stay, and my neighbor drew me a chart. By Friday I knew less than on Monday. Next time I'll keep it to myself. ;; แม่บอกให้ไป น้องบอกให้อยู่ เพื่อนบ้านวาดตารางให้ พอวันศุกร์ผมรู้น้อยกว่าวันจันทร์อีก คราวหน้าผมจะเก็บไว้คนเดียว
? Speaker 2 ;; คนที่ 2
* A
> f: Leaving the city cost me my salary, my friends and my favorite coffee shop. It rains here all winter. And if you gave me the same train ticket tomorrow, I'd be on that train. ;; การออกจากเมืองทำให้ฉันเสียเงินเดือน เพื่อน และร้านกาแฟโปรด ที่นี่ฝนตกทั้งฤดู แต่ถ้าพรุ่งนี้มีคนให้ตั๋วรถไฟใบเดิม ฉันก็จะขึ้นรถไฟขบวนนั้นอีก
? Speaker 3 ;; คนที่ 3
* C
@ w 0
= w write 140 ;; Write an essay of 140 to 190 words. ;; เขียนเรียงความ 140 ถึง 190 คำ
i Five parts: say what it is about, one side, the other side, your own idea, your conclusion. About thirty-five words each. ;; ห้าส่วน เกริ่นเรื่อง ด้านหนึ่ง อีกด้านหนึ่ง ความคิดของคุณเอง สรุป ส่วนละประมาณสามสิบห้าคำ
i Your opinion must be clear, but a fair look at the other side earns more than a loud voice. ;; ความเห็นต้องชัด แต่การพูดถึงอีกด้านอย่างยุติธรรมได้คะแนนมากกว่าการยืนยันเสียงดัง
? Essay: "Everyone should learn to cook at school. Do you agree?" ;; เรียงความ "ทุกคนควรได้เรียนทำอาหารที่โรงเรียน คุณเห็นด้วยหรือไม่"
. health ;; สุขภาพ
. time at school ;; เวลาในโรงเรียน
. one idea of your own ;; ความคิดของคุณเองหนึ่งข้อ
m Many young people today leave home without knowing how to prepare a simple meal. For this reason, some people believe that every school should teach cooking. On the one hand, the benefits for health are obvious. Students who can cook depend less on fast food, and they learn what is actually in the things they eat. On the other hand, the school day is already full. If cooking is added, something else has to go, and many parents would not be happy to lose an hour of math or music. In addition, good kitchens are expensive. However, there is another point that is often forgotten: cooking teaches people to plan, to share and to clean up after themselves, and these skills are useful everywhere. To sum up, I agree that everyone should learn to cook at school, but it does not have to be a new subject. A few practical weeks each year would be enough to give students the confidence to continue at home. ;; ทุกวันนี้คนหนุ่มสาวหลายคนออกจากบ้านโดยไม่รู้วิธีทำอาหารง่าย ๆ ด้วยเหตุนี้บางคนจึงเชื่อว่าทุกโรงเรียนควรสอนทำอาหาร ด้านหนึ่ง ประโยชน์ต่อสุขภาพนั้นชัดเจน นักเรียนที่ทำอาหารเป็นจะพึ่งอาหารจานด่วนน้อยลง และได้เรียนรู้ว่าในอาหารมีอะไรอยู่ แต่อีกด้านหนึ่ง เวลาในโรงเรียนก็เต็มอยู่แล้ว ถ้าเพิ่มวิชาทำอาหาร ก็ต้องตัดวิชาอื่นออก และพ่อแม่หลายคนคงไม่พอใจที่ลูกเสียชั่วโมงคณิตศาสตร์หรือดนตรี นอกจากนี้ครัวที่ดีก็มีราคาแพง อย่างไรก็ตาม มีอีกประเด็นหนึ่งที่คนมักลืม การทำอาหารสอนให้คนวางแผน แบ่งปัน และเก็บกวาดด้วยตัวเอง ซึ่งเป็นทักษะที่ใช้ได้ทุกที่ โดยสรุป ฉันเห็นด้วยว่าทุกคนควรได้เรียนทำอาหารที่โรงเรียน แต่ไม่จำเป็นต้องเป็นวิชาใหม่ แค่ฝึกปฏิบัติปีละไม่กี่สัปดาห์ก็พอให้นักเรียนมั่นใจและกลับไปทำต่อที่บ้านได้
= w write 140 ;; Write an email or letter of 140 to 190 words. ;; เขียนอีเมลหรือจดหมาย 140 ถึง 190 คำ
i Who reads it decides the style. To a manager: no short forms, no jokes, and polite requests such as "I would be grateful if". ;; ผู้อ่านเป็นตัวกำหนดลีลา เขียนถึงผู้จัดการ ไม่ใช้รูปย่อ ไม่พูดเล่น และขออย่างสุภาพ
i Tell it in order: why you are writing, what happened, what you want, and by when. ;; เรียงตามลำดับ เขียนมาทำไม เกิดอะไรขึ้น ต้องการอะไร ภายในเมื่อไหร่
? You stayed at a hotel and there was building work all night. Write to the manager. ;; คุณพักที่โรงแรมและมีการก่อสร้างทั้งคืน เขียนถึงผู้จัดการ
. what happened ;; เกิดอะไรขึ้น
. how it affected you ;; มีผลกับคุณอย่างไร
. what you would like the hotel to do ;; อยากให้โรงแรมทำอะไร
m Dear Sir or Madam, I am writing to complain about my stay at your hotel from June 12 to June 14. When I booked the room, I was told that it was quiet. In fact, building work was going on directly above it, and the noise continued until three in the morning on both nights. I reported this at the front desk, but I was only offered a room on the same floor. As I had come to the city for an important meeting, I found it very difficult to work after two nights with hardly any sleep. I was also disappointed that nobody apologized when I left. I understand that repairs are sometimes necessary. However, guests should be informed about them before they arrive. I would therefore be grateful if you could return the cost of one night, and explain what you intend to do to prevent this from happening to others. I look forward to receiving your reply within ten days. Yours faithfully, Malee Suk ;; เรียน ผู้จัดการ ดิฉันเขียนมาเพื่อร้องเรียนเรื่องการเข้าพักที่โรงแรมของท่านระหว่างวันที่ 12 ถึง 14 มิถุนายน ตอนจองห้อง ดิฉันได้รับแจ้งว่าห้องเงียบ แต่ที่จริงมีการก่อสร้างอยู่ชั้นบน และเสียงดังจนถึงตีสามทั้งสองคืน ดิฉันแจ้งพนักงานแล้ว แต่ได้รับเพียงข้อเสนอให้ย้ายไปห้องอื่นในชั้นเดียวกัน เนื่องจากดิฉันมาประชุมเรื่องสำคัญ การทำงานหลังจากแทบไม่ได้นอนสองคืนจึงยากมาก และดิฉันรู้สึกผิดหวังที่ไม่มีใครขอโทษตอนที่ดิฉันออกจากโรงแรม ดิฉันเข้าใจว่าบางครั้งจำเป็นต้องซ่อมแซม อย่างไรก็ตาม ควรแจ้งให้แขกทราบก่อนเดินทางมาถึง ดิฉันจึงขอให้ท่านคืนเงินค่าห้องหนึ่งคืน และชี้แจงว่าจะป้องกันไม่ให้เกิดเรื่องนี้กับผู้อื่นอย่างไร หวังว่าจะได้รับคำตอบภายในสิบวัน ขอแสดงความนับถือ มาลี สุข
@ s 0
= s say ;; Compare the two pictures. Talk for one minute. ;; เปรียบเทียบสองภาพ พูดหนึ่งนาที
i Don't describe one picture and then the other. Compare from the first sentence: both, while, whereas, on the other hand. ;; อย่าบรรยายทีละภาพ ให้เปรียบเทียบตั้งแต่ประโยคแรก เช่น ทั้งสองภาพ ในขณะที่ ส่วนอีกภาพ
i Keep half of your minute for the question. It is the part most people forget. ;; เก็บเวลาครึ่งหนึ่งไว้ตอบคำถาม เป็นส่วนที่คนส่วนใหญ่ลืม
t 10 60
p A family dinner | A riverside café
> m2: Here are two pictures of people eating. Compare them, and say what the people might enjoy about each place. ;; นี่คือภาพคนกำลังกินอาหารสองภาพ เปรียบเทียบ และบอกว่าคนน่าจะชอบอะไรในแต่ละที่ครับ
m Both pictures show people sharing food or drinks, but the situations are quite different. In the first one a family is eating at home, whereas in the second one people are sitting outside by the river, probably on a day off. The family might enjoy the fact that nobody is in a hurry and that everybody can talk freely. In the café, on the other hand, you don't have to cook or clean up, and you have a beautiful view. If I had to choose, I'd say the dinner looks warmer, although the café would be better for a first date. ;; ทั้งสองภาพมีคนกินหรือดื่มด้วยกันค่ะ แต่สถานการณ์ต่างกันมาก ภาพแรกครอบครัวกินข้าวที่บ้าน ในขณะที่ภาพที่สองคนนั่งข้างนอกริมน้ำ น่าจะเป็นวันหยุด ครอบครัวคงชอบที่ไม่ต้องรีบและคุยกันได้ทุกเรื่อง ส่วนที่ร้านกาแฟไม่ต้องทำอาหารหรือล้างจาน แล้วยังได้ดูวิวสวย ๆ ถ้าต้องเลือก ดิฉันว่าภาพแรกอบอุ่นกว่า แต่ร้านกาแฟเหมาะกับการนัดเจอกันครั้งแรกมากกว่า
= s say ;; Talk about the question with the examiner, who plays your partner. ;; คุยเรื่องนี้กับผู้สอบซึ่งเล่นเป็นคู่ของคุณ
i Talk about two or three ideas properly instead of naming all of them, and hand the turn over: "Wouldn't you agree?" ;; คุยสองสามความคิดให้ลึก ดีกว่าพูดชื่อครบทุกอย่าง แล้วส่งต่อให้คู่ เช่น คุณเห็นด้วยไหม
t 15 60
> f2: A company wants its employees to be healthier. Here are some ideas: a gym in the building, longer lunch breaks, free fruit, and one day a week at home. How might each of these help? ;; บริษัทหนึ่งอยากให้พนักงานมีสุขภาพดีขึ้น มีความคิดดังนี้ ฟิตเนสในตึก พักเที่ยงนานขึ้น ผลไม้ฟรี และทำงานที่บ้านสัปดาห์ละวัน แต่ละอย่างจะช่วยได้อย่างไรคะ
m I'm not sure about the gym. The people who would use it probably exercise already, so it might not reach the others. A longer lunch break, on the other hand, would help everybody, because you could go for a walk or simply eat more slowly. Free fruit is a nice idea and it costs very little, but on its own it won't change much. Working at home saves travel time, although some people move even less there. Wouldn't you agree that the lunch break is the strongest idea? ;; ดิฉันไม่แน่ใจเรื่องฟิตเนสค่ะ คนที่จะใช้น่าจะออกกำลังกายอยู่แล้ว จึงอาจไม่ถึงคนอื่น แต่พักเที่ยงนานขึ้นช่วยทุกคนได้ เพราะจะได้เดินเล่นหรือกินช้าลง ผลไม้ฟรีก็ดีและใช้เงินน้อย แต่อย่างเดียวคงเปลี่ยนอะไรไม่ได้มาก ส่วนการทำงานที่บ้านประหยัดเวลาเดินทาง แต่บางคนอยู่บ้านแล้วยิ่งไม่ค่อยขยับ คุณเห็นด้วยไหมคะว่าเรื่องพักเที่ยงดีที่สุด
= s say ;; Discuss the topic. ;; แสดงความเห็นเรื่องนี้
i Give an opinion, a reason, an example, and then the other side. That is forty-five seconds. ;; บอกความเห็น เหตุผล ตัวอย่าง แล้วพูดถึงอีกด้าน ก็ครบสี่สิบห้าวินาที
t 0 45
> f2: Is it a company's job to look after the health of its employees? ;; การดูแลสุขภาพพนักงานเป็นหน้าที่ของบริษัทไหมคะ
m To some extent, yes. If the work itself makes people ill, for example because they sit for ten hours, the company should do something about it. But I wouldn't want my boss to tell me what to eat. There is a line between helping people and controlling them. ;; ในระดับหนึ่งก็ใช่ค่ะ ถ้างานทำให้คนป่วย เช่น ต้องนั่งสิบชั่วโมง บริษัทก็ควรแก้ไข แต่ดิฉันไม่อยากให้เจ้านายมาบอกว่าควรกินอะไร มันมีเส้นแบ่งระหว่างการช่วยกับการควบคุม
`;
})(typeof window !== "undefined" ? window : globalThis);
