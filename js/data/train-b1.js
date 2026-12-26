/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the B1 practice exam: a short piece of every kind of task in it, with advice, and the answers after each
 * part. One "@" paper is one lesson (js/exam.js, train). Nothing here is taken from the exam itself, or it would no longer
 * measure anything. How the lines work: js/exams.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).B1 = `
@ l 0
= l mc ;; Listen to the short conversations. Choose the best answer. ;; ฟังบทสนทนาสั้น ๆ เลือกคำตอบที่ดีที่สุด
i At B1 the answer is rarely said in the same words. Listen for feelings and reasons, not for single words. ;; ระดับ B1 คำตอบมักไม่ใช้คำเดียวกับบทพูด ฟังความรู้สึกและเหตุผล ไม่ใช่คำเดี่ยว ๆ
> m: How was the concert? You waited three months for it! ;; คอนเสิร์ตเป็นยังไงบ้างครับ รอมาตั้งสามเดือน
> f2: The musicians were great. But the man in front of me was two meters tall, so I only heard it! ;; นักดนตรีเก่งมากค่ะ แต่ผู้ชายข้างหน้าสูงสองเมตร ฉันเลยได้แค่ฟัง
? What was the problem? ;; ปัญหาคืออะไร
* She couldn't see. ;; เธอมองไม่เห็น
- She arrived late. ;; เธอมาสาย
- The music was bad. ;; ดนตรีไม่ดี
> f: Shouldn't we call a plumber? ;; เราโทรหาช่างประปาดีไหมคะ
> m2: Let me try first. It's probably only this small part, and he costs a fortune. ;; ผมลองดูก่อน คงเสียแค่ตรงนี้ แล้วช่างก็แพงมากด้วย
? Why does the man want to repair it himself? ;; ทำไมผู้ชายอยากซ่อมเอง
* to spend less ;; จะได้ใช้เงินน้อยลง
- to save time ;; จะได้ไม่เสียเวลา
- because he enjoys it ;; เพราะเขาชอบ
= l gap ;; You will hear a woman talking about a photography club. Write one or two words, or a number, in each gap. ;; คุณจะได้ยินผู้หญิงพูดเรื่องชมรมถ่ายรูป เติมหนึ่งหรือสองคำ หรือตัวเลขในแต่ละช่อง
i Two possible answers are often mentioned and only one is right: "It used to be Monday, but now...". Write the second. ;; มักมีคำตอบที่เป็นไปได้สองอย่าง เช่น เมื่อก่อนวันจันทร์ แต่ตอนนี้... คำตอบที่ถูกคืออันหลัง
# Photo club ;; ชมรมถ่ายรูป
>> f: Welcome to the photo club. We used to meet on Mondays, but now we meet every Thursday at six. ;; ยินดีต้อนรับสู่ชมรมถ่ายรูปค่ะ เมื่อก่อนเราเจอกันวันจันทร์ แต่ตอนนี้เจอกันทุกวันพฤหัสตอนหกโมงเย็น
>> f: You don't need an expensive camera. Most of our members use their phones. ;; ไม่ต้องมีกล้องแพง ๆ สมาชิกส่วนใหญ่ใช้โทรศัพท์
>> f: Next month there is a trip to the national park. The bus leaves from the library, not from the club. ;; เดือนหน้ามีทริปไปอุทยานแห่งชาติ รถออกจากห้องสมุด ไม่ใช่จากชมรมนะคะ
>> f: The best pictures will be printed in a magazine. ;; รูปที่ดีที่สุดจะได้ลงนิตยสาร
? The club meets on ___ ;; ชมรมเจอกันวัน___
+ Thursday / Thursdays ;; พฤหัส / พฤหัสบดี / วันพฤหัส
? Most members take pictures with a ___ ;; สมาชิกส่วนใหญ่ถ่ายรูปด้วย___
+ phone ;; โทรศัพท์ / มือถือ
? The bus leaves from the ___ ;; รถออกจาก___
+ library ;; ห้องสมุด
? The best pictures will be in a ___ ;; รูปที่ดีที่สุดจะอยู่ใน___
+ magazine ;; นิตยสาร
= l mc ;; You will hear an interview with a baker. Choose the best answer. ;; คุณจะได้ยินการสัมภาษณ์คนทำขนมปัง เลือกคำตอบที่ดีที่สุด
i The interviewer's questions tell you which question you are on. When you hear a new one, move on. ;; คำถามของผู้สัมภาษณ์บอกว่าถึงข้อไหน เมื่อได้ยินคำถามใหม่ให้ไปข้อต่อไป
>> m: You were a teacher for ten years. Why did you open a bakery? ;; คุณเป็นครูมาสิบปี ทำไมถึงเปิดร้านขนมปังครับ
>> f: I loved teaching. But my mother was getting old, and I wanted to live near her. There was no school there, only an empty shop. ;; ฉันรักการสอนค่ะ แต่แม่แก่แล้ว ฉันอยากอยู่ใกล้แม่ แถวนั้นไม่มีโรงเรียน มีแต่ร้านว่าง ๆ
>> m: Were people surprised? ;; คนแปลกใจไหมครับ
>> f: They thought I would close after a month! In fact the first week was the best. Everybody came to look. ;; เขาคิดว่าเดือนเดียวฉันก็ปิด แต่สัปดาห์แรกขายดีที่สุด ทุกคนมาดู
>> m: What is the hardest thing? ;; อะไรยากที่สุดครับ
>> f: Not the work. I get up at three, and I have learned to go to bed at eight. But I never see my friends in the evening. ;; ไม่ใช่งานค่ะ ฉันตื่นตีสาม ก็หัดนอนสองทุ่ม แต่ฉันไม่ได้เจอเพื่อนตอนเย็นเลย
? She opened the bakery because she ;; เธอเปิดร้านขนมปังเพราะอะไร
* wanted to be close to her mother. ;; อยากอยู่ใกล้แม่
- was tired of teaching. ;; เบื่อการสอน
- had always liked baking. ;; ชอบทำขนมปังมาตลอด
? At first, other people ;; ตอนแรกคนอื่นคิดอย่างไร
* did not expect her to succeed. ;; ไม่คิดว่าเธอจะประสบความสำเร็จ
- did not notice the shop. ;; ไม่สังเกตเห็นร้าน
- helped her with the work. ;; ช่วยเธอทำงาน
? What does she find most difficult? ;; อะไรยากที่สุดสำหรับเธอ
* having no evenings with friends ;; ไม่มีเวลาตอนเย็นกับเพื่อน
- getting up early ;; ตื่นเช้า
- the hard work ;; งานหนัก
@ r 0
= r match ;; These people want to do something on the weekend. Choose the best activity (A to E) for each person. There are two you do not need. ;; คนเหล่านี้อยากหากิจกรรมวันหยุด เลือกกิจกรรม A ถึง E ที่เหมาะกับแต่ละคนที่สุด มีสองข้อที่ไม่ต้องใช้
i Each person has two or three wishes. The right activity has all of them; the wrong ones have only one. ;; แต่ละคนมีความต้องการสองสามอย่าง ข้อที่ถูกต้องตรงทุกอย่าง ข้อที่ผิดตรงแค่อย่างเดียว
: Night Market Walk. Taste ten dishes with a local expert. Saturday from six until ten. Not for vegetarians. ;; เดินตลาดกลางคืน ชิมอาหารสิบอย่างกับผู้เชี่ยวชาญ วันเสาร์หกโมงเย็นถึงสี่ทุ่ม ไม่เหมาะกับคนกินมังสวิรัติ
: Beach Clean-Up. Join fifty others and collect plastic. Free, lunch included. Families welcome. ;; เก็บขยะชายหาด เข้าร่วมกับคนอีกห้าสิบคนเก็บพลาสติก ฟรี มีอาหารเที่ยง พาครอบครัวมาได้
: Drawing Online. Four quiet hours at home with a teacher on your screen. We send you all the equipment. ;; วาดรูปออนไลน์ สี่ชั่วโมงเงียบ ๆ ที่บ้านกับครูในหน้าจอ เราส่งอุปกรณ์ให้
: River Swim. Two kilometers in open water, for strong swimmers over eighteen. ;; ว่ายน้ำในแม่น้ำ สองกิโลเมตร สำหรับคนที่ว่ายน้ำแข็งและอายุเกินสิบแปด
: Vegetarian Kitchen. Cook three meat-free dishes in a small group on Sunday morning. ;; ครัวมังสวิรัติ ทำอาหารไม่มีเนื้อสัตว์สามอย่าง กลุ่มเล็ก เช้าวันอาทิตย์
? Som wants to do something useful with her children. She doesn't want to pay. ;; ส้มอยากทำสิ่งที่มีประโยชน์กับลูก ๆ และไม่อยากเสียเงิน
* B
? Ken doesn't eat meat. He would like to meet a few new people. ;; เคนไม่กินเนื้อสัตว์ อยากรู้จักคนใหม่ ๆ สักสองสามคน
* E
? Fah has hurt her foot and must stay at home, but she is bored. ;; ฟ้าเจ็บเท้าต้องอยู่บ้าน แต่เบื่อมาก
* C
= r match ;; Three sentences are missing from the text. Choose the sentence (A to E) that fits each gap. There are two you do not need. ;; มีสามประโยคหายไปจากเรื่องนี้ เลือกประโยค A ถึง E ที่เหมาะกับแต่ละช่อง มีสองประโยคที่ไม่ต้องใช้
i Look at the little words. "He", "it", "that", "but" and "so" in a sentence must point to something just before it. ;; ดูคำเล็ก ๆ เช่น เขา มัน นั้น แต่ จึง ในประโยค ต้องอ้างถึงสิ่งที่อยู่ก่อนหน้า
# The wrong suitcase ;; กระเป๋าผิดใบ
| Last summer I flew to Chiang Mai for a wedding. At the airport I took a black suitcase and went to the hotel. (1) Inside there were only children's toys and a pair of very small shoes. ;; หน้าร้อนที่แล้วฉันบินไปงานแต่งงานที่เชียงใหม่ ที่สนามบินฉันหยิบกระเป๋าสีดำแล้วไปโรงแรม (1) ข้างในมีแต่ของเล่นเด็กและรองเท้าคู่เล็กมาก
| I called the airport at once. (2) So I put on my travel clothes again and went to the wedding in jeans. ;; ฉันโทรไปที่สนามบินทันที (2) ฉันจึงใส่ชุดเดิมแล้วไปงานแต่งงานด้วยกางเกงยีนส์
| At the party a little girl was crying. Her father told me that she had lost all her toys. (3) We looked at each other and started to laugh. ;; ในงานมีเด็กผู้หญิงคนหนึ่งร้องไห้ พ่อบอกว่าของเล่นของเธอหายหมด (3) เรามองหน้ากันแล้วก็หัวเราะ
: They could not help me until the next day. ;; เขาช่วยฉันได้พรุ่งนี้เท่านั้น
: When I opened it, I could not believe my eyes. ;; พอเปิดออก ฉันแทบไม่เชื่อสายตา
: It was the best food I had ever eaten. ;; เป็นอาหารที่อร่อยที่สุดที่ฉันเคยกิน
: "Was your suitcase black?" I asked him. ;; "กระเป๋าของคุณสีดำหรือเปล่าคะ" ฉันถามเขา
: That is why I never fly. ;; นั่นคือเหตุผลที่ฉันไม่เคยขึ้นเครื่องบิน
? (1)
* B
? (2)
* A
? (3)
* D
= r mc ;; Read the text and choose the best word for each gap. ;; อ่านเรื่องนี้แล้วเลือกคำที่ดีที่สุดสำหรับแต่ละช่อง
i Read the text once without the choices. Often you already know what kind of word is missing. ;; อ่านรอบแรกโดยไม่ดูตัวเลือก บ่อยครั้งจะรู้เองว่าต้องการคำแบบไหน
# Why cats sleep so much ;; ทำไมแมวนอนเยอะ
[en] | A cat sleeps for about fifteen hours a day. This may (1) lazy, but there is a good reason for it. In nature, cats hunt early in the morning and late in the evening, and hunting (2) a lot of energy. Even cats that have never had to look (3) food still follow the same plan.
[th] | แมวนอนวันละประมาณสิบห้าชั่วโมง (1) ขี้เกียจ แต่มีเหตุผลที่ดี ในธรรมชาติแมวหาอาหารตอนเช้ามืดและตอนค่ำ ซึ่ง (2) พลังงานมาก แม้แต่แมวที่ไม่เคยต้อง (3) อาหารเองก็ยังทำแบบเดียวกัน
? (1)
[en] * seem
[en] - watch
[en] - show
[en] - believe
[th] * ดูเหมือน
[th] - ดูแล
[th] - มองหา
[th] - เชื่อฟัง
? (2)
[en] * takes
[en] - puts
[en] - goes
[en] - does
[th] * ใช้
[th] - ให้
[th] - ใส่
[th] - ขาย
? (3)
[en] * for
[en] - after
[en] - up
[en] - to
[th] * หา
[th] - ลืม
[th] - ห้าม
[th] - ถาม
= r gap ;; Read the text. Write ONE word in each gap. ;; อ่านข้อความ เติมคำเดียวในแต่ละช่อง
i Read past the gap to the end of the sentence. The word that decides it often comes later. ;; อ่านเลยช่องว่างไปจนจบประโยค คำที่บอกคำตอบมักอยู่ข้างหลัง
# My neighbor ;; เพื่อนบ้านของฉัน
[en] | The man (1) lives next door is ninety years old. He was a captain, and he has been (2) more than fifty countries. He gets up earlier (3) anyone else in our street, and he always waters my plants (4) I am away.
[th] | ผู้ชาย (1) อยู่บ้านข้าง ๆ อายุเก้าสิบปี เมื่อก่อนเขาเป็นกัปตันและเคย (2) มาแล้วกว่าห้าสิบประเทศ เขาตื่นเช้า (3) ทุกคนในซอย และรดน้ำต้นไม้ให้ฉันเสมอ (4) ฉันไม่อยู่
? (1)
[en] + who / that
[th] + ที่ / ซึ่ง
? (2)
[en] + to
[th] + ไป / เที่ยว
? (3)
[en] + than
[th] + กว่า
? (4)
[en] + when / while / if
[th] + เมื่อ / ตอน / ตอนที่ / เวลา / ถ้า
@ w 0
= w write 100 ;; Write about 100 words, using all the notes. ;; เขียนประมาณ 100 คำ ใช้ทุกข้อด้านล่าง
i Give each note two sentences: the answer, and a reason or a detail. Four notes make a hundred words. ;; แต่ละข้อเขียนสองประโยค คำตอบกับเหตุผลหรือรายละเอียด สี่ข้อก็ครบหนึ่งร้อยคำ
i Sound like a friend: How are you? Guess what! I can't wait. Finish with a question or a wish. ;; เขียนเหมือนคุยกับเพื่อน เช่น เป็นยังไงบ้าง รู้ไหมว่า ดีใจมาก แล้วจบด้วยคำถามหรือคำอวยพร
~ Hi! Our teacher wants us to do a project about free time in other countries. What do people your age do after school or work? Is it expensive? Could you send me a photo? Kim ;; สวัสดี ครูให้เราทำรายงานเรื่องเวลาว่างในประเทศอื่น คนรุ่นเดียวกับเธอทำอะไรหลังเลิกเรียนหรือเลิกงาน แพงไหม ส่งรูปให้หน่อยได้ไหม คิม
? Read the email from your friend Kim and write your answer. ;; อ่านอีเมลจากเพื่อนชื่อคิม แล้วเขียนตอบ
. thank Kim ;; ขอบคุณคิม
. say what people do ;; บอกว่าคนทำอะไรกัน
. say if it is expensive ;; บอกว่าแพงไหม
. offer to send something ;; เสนอว่าจะส่งอะไรให้
m Hi Kim, thanks for your email. It was great to hear from you! That's an interesting project. After work most of my friends meet at a night market, because it is cooler then and the food is good. Some of them go to a gym or play soccer. I usually ride my bicycle by the river. It isn't expensive at all. You can eat for two dollars, and the park is free. Only the gym costs a lot, so I don't go there. I'll take some photos this evening and send them to you. What about you? What do people do in your country when it snows? Write soon, Nan ;; สวัสดีคิม ขอบคุณสำหรับอีเมลนะ ดีใจมากที่ได้ข่าว รายงานของเธอน่าสนใจดี หลังเลิกงานเพื่อนของฉันส่วนใหญ่ไปเจอกันที่ตลาดกลางคืน เพราะอากาศเย็นกว่าและอาหารอร่อย บางคนไปฟิตเนสหรือเล่นฟุตบอล ส่วนฉันชอบปั่นจักรยานริมแม่น้ำ ไม่แพงเลย กินข้าวหกสิบบาทก็อิ่มแล้ว สวนก็ไม่ต้องเสียเงิน มีแค่ฟิตเนสที่แพง ฉันเลยไม่ค่อยไป เย็นนี้ฉันจะถ่ายรูปแล้วส่งให้นะ แล้วเธอล่ะ เวลาหิมะตกคนในประเทศของเธอทำอะไรกัน เขียนมาอีกนะ แนน
= w write 100 ;; Write a story of about 100 words. It must begin with the sentence you are given. ;; เขียนเรื่องประมาณ 100 คำ เริ่มด้วยประโยคที่กำหนด
i Plan before you write: who and where, what went wrong, how it ended. Three short paragraphs. ;; วางแผนก่อนเขียน ใคร ที่ไหน เกิดปัญหาอะไร จบยังไง แบ่งเป็นสามย่อหน้าสั้น ๆ
? Your story must begin: "The bus stopped, but nobody got on." ;; เริ่มเรื่องด้วย "รถเมล์จอด แต่ไม่มีใครขึ้น"
. say who is on the bus ;; บอกว่าใครอยู่บนรถ
. make something unexpected happen ;; ให้มีเรื่องที่ไม่คาดคิด
. give it an ending ;; มีตอนจบ
m The bus stopped, but nobody got on. It was late at night, and I was the only passenger. The driver looked at the empty road and shook his head. "Every night at eleven," he said, "somebody presses the button at this stop. But there is never anybody here." I felt cold, although it was a warm evening. Then I heard a small noise behind me. I turned around slowly. On the last seat there was a cat, and its foot was on the red button! The driver laughed until he cried. Now the cat has its own ticket, and I always sit next to it. ;; รถเมล์จอด แต่ไม่มีใครขึ้น ตอนนั้นดึกมากแล้ว และฉันเป็นผู้โดยสารคนเดียว คนขับมองถนนที่ว่างเปล่าแล้วส่ายหัว "ทุกคืนตอนห้าทุ่ม" เขาบอก "มีคนกดปุ่มที่ป้ายนี้ แต่ไม่เคยมีใครอยู่เลย" ฉันรู้สึกหนาว ทั้งที่คืนนั้นอากาศร้อน แล้วฉันก็ได้ยินเสียงเบา ๆ ข้างหลัง ฉันค่อย ๆ หันไป บนที่นั่งสุดท้ายมีแมวตัวหนึ่ง เท้าของมันอยู่บนปุ่มสีแดง คนขับหัวเราะจนน้ำตาไหล ตอนนี้แมวตัวนั้นมีตั๋วของตัวเอง และฉันก็นั่งข้างมันเสมอ
@ s 0
= s say ;; Answer the questions about yourself. ;; ตอบคำถามเรื่องของคุณ
i Two or three sentences are right for this part. Longer is not better. ;; ตอนนี้ตอบสองสามประโยคกำลังดี ยาวกว่านี้ไม่ได้คะแนนเพิ่ม
t 0 20
> f2: What do you like about the place where you live? ;; คุณชอบอะไรในที่ที่คุณอยู่คะ
m It's quiet, but the center is only ten minutes away. My neighbors are friendly too. The only thing I don't like is the traffic. ;; เงียบดีครับ แต่ไปกลางเมืองแค่สิบนาที เพื่อนบ้านก็ใจดี ที่ไม่ชอบอย่างเดียวคือรถติด
= s say ;; Describe the picture. Talk for about one minute. ;; บรรยายภาพ พูดประมาณหนึ่งนาที
i Go from the whole to the details: This is..., in front..., behind..., on the left. Then guess: maybe, probably, it looks as if. ;; เริ่มจากภาพรวมแล้วลงรายละเอียด ภาพนี้เป็น ข้างหน้า ข้างหลัง ทางซ้าย แล้วเดาด้วยคำว่า อาจจะ คงจะ ดูเหมือนว่า
i If you don't know a word, describe it: "the thing you use to...". The examiner gives points for that. ;; ถ้าไม่รู้คำ ให้อธิบาย เช่น สิ่งที่ใช้สำหรับ... ผู้สอบให้คะแนนด้วย
t 5 60
p A bicycle ride
> f2: Here is your picture. Please tell us what you can see. ;; นี่คือภาพของคุณ ช่วยบรรยายสิ่งที่เห็นด้วยค่ะ
m This picture shows somebody riding a bicycle in the countryside. There are fields and some trees, and I think there are mountains behind them. The weather is probably good, because the sky is clear. The person looks relaxed. Maybe it is a weekend, or maybe he or she is on the way home from work. I would like to be there, because where I live there are too many cars to ride a bicycle safely. ;; ภาพนี้มีคนกำลังปั่นจักรยานในชนบทครับ มีทุ่งนาและต้นไม้ ข้างหลังดูเหมือนจะเป็นภูเขา อากาศคงดีเพราะท้องฟ้าโปร่ง คนในภาพดูสบายใจ อาจจะเป็นวันหยุด หรือกำลังกลับบ้านจากที่ทำงาน ผมอยากไปอยู่ตรงนั้น เพราะแถวบ้านผมรถเยอะเกินกว่าจะปั่นจักรยานได้อย่างปลอดภัย
= s say ;; Talk about the situation with the examiner, who plays your partner. ;; คุยเรื่องนี้กับผู้สอบซึ่งเล่นเป็นคู่ของคุณ
i Suggest, react, decide: What about...? Yes, but... So should we choose...? Use all three. ;; เสนอ โต้ตอบ ตัดสินใจ เช่น ...ดีไหม ก็จริง แต่... งั้นเราเลือก... ใช้ให้ครบทั้งสามแบบ
t 15 45
p A family dinner | A riverside café | Making som tam
> f: A colleague is leaving the company. Here are some ideas for a goodbye party. Talk about them, and say which is best. ;; เพื่อนร่วมงานกำลังจะลาออก นี่คือความคิดเรื่องงานเลี้ยงส่ง ช่วยคุยถึงแต่ละอย่าง และบอกว่าอันไหนดีที่สุด
m What about dinner at somebody's house? It would be friendly, but it is a lot of work for one person. The café is easier, although we couldn't stay long. I think cooking together is the best idea, because everybody can do something and we will remember it. ;; กินข้าวที่บ้านใครสักคนดีไหมครับ เป็นกันเองดี แต่เจ้าของบ้านจะเหนื่อย ร้านกาแฟง่ายกว่า แต่อยู่นานไม่ได้ ผมว่าทำอาหารด้วยกันดีที่สุด เพราะทุกคนได้ช่วยกัน และเราจะจำได้นาน
`;
})(typeof window !== "undefined" ? window : globalThis);
