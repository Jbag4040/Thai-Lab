/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The B2 practice exam. Its shape follows the public description of an accredited B2 exam (Cambridge B2 First); every
 * text, question and recording was written for Thai Lab. How the lines work: js/exams.js. Thai builds words with little
 * words in front and does not change their form, so the two parts on grammar are not translations but tasks of their own.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.EXAM_TEXT = g.EXAM_TEXT || {}).B2 = `
@ R 75
= r mc ;; Read the text and choose the best word for each gap. ;; อ่านเรื่องนี้แล้วเลือกคำที่ดีที่สุดสำหรับแต่ละช่อง
# Things we cannot throw away ;; ของที่ทิ้งไม่ลง
[en] | Almost everyone has a drawer full of objects that no longer serve any (1): old keys, foreign coins, a watch that stopped years ago. We tell ourselves that they might (2) in useful one day, but the truth is more complicated. According to psychologists, we tend to (3) a higher value on something simply because it belongs to us. In one well-known experiment, people who had been given a cup (4) twice as much money for it as others were willing to pay. Memories also play a (5). A bus ticket is worthless, unless it (6) you of your first trip abroad. This does not mean that we should keep everything. People who clear out their homes often (7) feeling lighter, as if a weight had been lifted. The trick, it seems, is to take a photo of the object, and then (8) go.
[th] | แทบทุกคนมีลิ้นชักที่เต็มไปด้วยของที่ไม่มี (1) แล้ว เช่น กุญแจเก่า เหรียญต่างประเทศ หรือนาฬิกาที่หยุดเดินไปหลายปี เราบอกตัวเองว่าสักวัน (2) ได้ใช้ แต่ความจริงซับซ้อนกว่านั้น นักจิตวิทยาพบว่าเรา (3) ให้ค่ากับของชิ้นหนึ่งสูงขึ้นเพียงเพราะมันเป็นของเรา ในการทดลองหนึ่ง คนที่ได้รับแก้วไปแล้ว (4) ราคาสูงเป็นสองเท่าของราคาที่คนอื่นยอมจ่าย ความทรงจำก็มี (5) เช่นกัน ตั๋วรถเมล์ไม่มีค่าอะไร (6) มันจะทำให้นึกถึงการเดินทางครั้งแรก แต่ไม่ได้หมายความว่าเราควรเก็บทุกอย่างไว้ คนที่จัดบ้านมักบอกว่ารู้สึกเบาขึ้น (7) ยกของหนักออกจากอก เคล็ดลับคือถ่ายรูปของชิ้นนั้นไว้ (8) ค่อยปล่อยมันไป
? (1)
[en] * purpose
[en] - reason
[en] - aim
[en] - cause
[th] * ประโยชน์
[th] - ประเภท
[th] - ประสบการณ์
[th] - ประชุม
? (2)
[en] * come
[en] - go
[en] - get
[en] - turn
[th] * คงจะ
[th] - เคย
[th] - เพิ่งจะ
[th] - ไม่น่า
? (3)
[en] * place
[en] - make
[en] - hold
[en] - give
[th] * มักจะ
[th] - แทบไม่
[th] - ห้าม
[th] - เลิก
? (4)
[en] * demanded
[en] - insisted
[en] - claimed
[en] - applied
[th] * ตั้ง
[th] - วาง
[th] - ปัก
[th] - ยืน
? (5)
[en] * part
[en] - piece
[en] - place
[en] - side
[th] * ส่วน
[th] - ชิ้น
[th] - ข้าง
[th] - มุม
? (6)
[en] * reminds
[en] - remembers
[en] - recalls
[en] - memorizes
[th] * เว้นแต่
[th] - เพื่อที่
[th] - ดังนั้น
[th] - ไม่เพียง
? (7)
[en] * report
[en] - tell
[en] - inform
[en] - announce
[th] * ราวกับ
[th] - สำหรับ
[th] - จนกว่า
[th] - ตามที่
? (8)
[en] * let it
[en] - leave it to
[en] - make it to
[en] - allow it
[th] * แล้ว
[th] - ซึ่ง
[th] - แม้
[th] - โดย

= u gap ;; Read the text. Write ONE word in each gap. ;; อ่านข้อความ เติมคำเดียวในแต่ละช่อง
# The city that eats at night ;; เมืองที่กินข้าวตอนกลางคืน
[en] | If you want to understand a Thai city, do not start with (1) temples. Go out after dark instead, (2) the day's heat has finally gone and the food carts begin to appear. Nobody seems to be in charge, and yet everyone knows exactly (3) to stand. A woman who has been selling the same soup (4) thirty years will remember how you like it, even if you have only been there once. Eating like this is not only cheap (5) also social. Students share tables with bank managers, and it is perfectly normal to ask a stranger (6) he or she is having. Some city officials would like the streets to be tidier, and a few areas (7) already been cleared. Visitors and residents alike have complained. After (8), a street without food is just a place for cars.
[th] | ถ้าอยากเข้าใจเมืองไทย อย่าเริ่มที่วัด ให้ออกไปตอนค่ำแทน (1) อากาศหายร้อนและรถเข็นขายอาหารเริ่มออกมา ดูเหมือนไม่มีใครเป็นหัวหน้า (2) ทุกคนรู้ว่าต้องยืนตรงไหน ป้าที่ขายก๋วยเตี๋ยวแบบเดิม (3) สามสิบปี จะจำได้ว่าคุณชอบแบบไหน ถึง (4) คุณจะเคยมาแค่ครั้งเดียว การกินแบบนี้ไม่เพียงแต่ถูกเท่านั้น แต่ (5) ได้เจอผู้คนด้วย นักเรียนนั่งโต๊ะเดียวกับผู้จัดการธนาคาร และเป็นเรื่องธรรมดาที่จะถามคนแปลกหน้า (6) กำลังกินอะไร เจ้าหน้าที่บางคนอยากให้ถนนเป็นระเบียบ (7) ขึ้น และบางที่ก็ถูกย้ายออกไปแล้ว ทั้งนักท่องเที่ยวและคนในเมืองต่างบ่น เพราะ (8) ไม่มีอาหาร ถนนก็เป็นแค่ที่สำหรับรถ
? (1)
[en] + the / its / any
[th] + เมื่อ / ตอนที่ / ตอน / หลังจาก
? (2)
[en] + when / once / after / as
[th] + แต่ / แต่ว่า
? (3)
[en] + where
[th] + มา / มาตลอด / มานาน / นาน
? (4)
[en] + for
[th] + แม้ / แม้ว่า
? (5)
[en] + but
[th] + ยัง
? (6)
[en] + what
[th] + ว่า
? (7)
[en] + have
[th] + มาก
? (8)
[en] + all
[th] + ถ้า / หาก

= u gap ;; Use the word in brackets to make a new word that fits the gap. ;; ใช้คำในวงเล็บสร้างคำใหม่ให้เหมาะกับช่องว่าง (เช่น เติม การ ความ นัก ช่าง ผู้ น่า ขี้)
# A quieter world ;; โลกที่เงียบกว่านี้
[en] | Noise is a form of (1 POLLUTE) that we cannot see, and for this reason it is easy to ignore. However, (2 SCIENCE) have shown that people who live beside busy roads sleep badly and are more likely to suffer from (3 ILL) of the heart. Children in noisy schools find it harder to learn to read. The (4 SOLVE) are often surprisingly simple. Trees and soft walls make a big (5 DIFFERENT), and so do slower cars. In one European city, a new road surface was so (6 SUCCESS) that people who lived nearby thought the street had been closed. Of course, complete (7 SILENT) is not what we want either. Most people find it rather (8 COMFORT).
[th] | เสียงดังเป็นมลพิษที่มองไม่เห็น คนจึงมักไม่สนใจ แต่ (1 วิทยาศาสตร์) พบว่าคนที่อยู่ริมถนนใหญ่นอนหลับไม่ดี และมี (2 เสี่ยง) ที่จะเป็นโรคหัวใจมากกว่า เด็กในโรงเรียนที่เสียงดังจะ (3 เรียน) อ่านได้ช้ากว่า วิธีแก้มักง่ายจน (4 แปลกใจ) ต้นไม้และกำแพงนุ่ม ๆ ช่วยได้มาก (5 ขับรถ) ให้ช้าลงก็ช่วยได้เช่นกัน ในเมืองหนึ่งในยุโรป (6 ก่อสร้าง) ถนนแบบใหม่ทำให้คนแถวนั้นคิดว่าถนนปิด แต่ (7 เงียบ) สนิทก็ไม่ใช่สิ่งที่เราต้องการ เพราะหลายคนรู้สึกว่ามัน (8 กลัว)
? (1)
[en] + pollution
[th] + นักวิทยาศาสตร์
? (2)
[en] + scientists
[th] + ความเสี่ยง
? (3)
[en] + illnesses / illness
[th] + เรียนรู้การ / เรียนรู้ / เรียนรู้ที่จะ
? (4)
[en] + solutions
[th] + น่าแปลกใจ
? (5)
[en] + difference
[th] + การขับรถ
? (6)
[en] + successful
[th] + การก่อสร้าง
? (7)
[en] + silence
[th] + ความเงียบ
? (8)
[en] + uncomfortable
[th] + น่ากลัว

= u trans x2 ;; Complete the second sentence so that it means the same as the first. Use the word given, and do not change it. Write two to five words. ;; เติมประโยคที่สองให้มีความหมายเหมือนประโยคแรก ต้องใช้คำที่ให้มา
[en] ~ I haven't seen Tom for two years.
[en] k LAST
[en] ? The ___ Tom was two years ago.
[en] + last time | I saw
[en] + last time that | I saw
[th] ~ ฝนตกหนัก เราจึงไม่ได้ออกไปข้างนอก
[th] k เพราะ
[th] ? เราไม่ได้ออกไปข้างนอก ___
[th] + เพราะ | ฝนตกหนัก
[en] ~ It's possible that she missed the bus.
[en] k MIGHT
[en] ? She ___ the bus.
[en] + might have | missed
[th] ~ ครูเรียกสมชายไปพบ
[th] k ถูก
[th] ? สมชาย ___ ไปพบ
[th] + ถูก | ครูเรียก
[en] ~ They are building a new bridge near the school.
[en] k BEING
[en] ? A new bridge ___ near the school.
[en] + is being | built
[th] ~ ฉันไม่เคยกินส้มตำที่อร่อยเท่านี้มาก่อน
[th] k ที่สุด
[th] ? นี่เป็นส้มตำที่ ___ เท่าที่ฉันเคยกินมา
[th] + อร่อย | ที่สุด
[en] ~ I'm sorry now that I didn't study harder.
[en] k WISH
[en] ? I ___ harder.
[en] + wish I had | studied
[en] + wish that I had | studied
[en] + wish I'd | studied
[th] ~ เขาเริ่มทำงานที่นี่เมื่อสิบปีก่อน และตอนนี้ก็ยังทำอยู่
[th] k ตั้งแต่
[th] ? เขาทำงานที่นี่มา ___
[th] + ตั้งแต่ | สิบปีก่อน
[th] + ตั้งแต่ | สิบปีที่แล้ว
[th] + ตั้งแต่ | เมื่อสิบปีก่อน
[en] ~ "Don't touch the wire," he said to me.
[en] k WARNED
[en] ? He ___ the wire.
[en] + warned me | not to touch
[en] + warned me | against touching
[th] ~ "คุณควรไปหาหมอนะ" เขาบอกฉัน
[th] k ให้
[th] ? เขาแนะนำ ___
[th] + ให้ฉัน | ไปหาหมอ
[th] + ให้ฉัน | ไปพบหมอ
[th] + ให้ผม | ไปหาหมอ
[en] ~ The soup was too hot for us to eat.
[en] k SO
[en] ? The soup was ___ couldn't eat it.
[en] + so hot | that we
[en] + so hot | we
[th] ~ ถึงแม้เขาจะเหนื่อย แต่เขาก็ทำงานต่อ
[th] k ทั้งที่
[th] ? เขาทำงานต่อ ___
[th] + ทั้งที่ | เหนื่อย

= r mc x2 ;; Read the story and choose the best answer. ;; อ่านเรื่องนี้แล้วเลือกคำตอบที่ดีที่สุด
# The interpreter ;; ล่าม
| On my first day as an interpreter at the hospital, I was given a white coat, a map of the building and one piece of advice. "You are a window," said Mrs. Orn, who had been doing the job for twenty years. "A good window is one that nobody notices." I wrote this down. I was twenty-three, and I wrote everything down. ;; วันแรกที่ฉันทำงานเป็นล่ามในโรงพยาบาล ฉันได้เสื้อกาวน์สีขาว แผนที่อาคาร และคำแนะนำหนึ่งข้อ "เธอคือหน้าต่าง" คุณอรบอก เธอทำงานนี้มายี่สิบปี "หน้าต่างที่ดีคือหน้าต่างที่ไม่มีใครสังเกตเห็น" ฉันจดไว้ ตอนนั้นฉันอายุยี่สิบสามและจดทุกอย่าง
| For the first few weeks I was an excellent window. A doctor spoke, I spoke; a patient answered, I answered. If a sentence was cold, I made it equally cold in the other language. I went home each evening with a sore throat and a feeling of great importance. My mother, who ran a noodle shop and talked to two hundred people a day, was not impressed. "So you repeat things," she said. ;; สองสามสัปดาห์แรกฉันเป็นหน้าต่างที่ยอดเยี่ยม หมอพูด ฉันพูด คนไข้ตอบ ฉันตอบ ถ้าประโยคไหนเย็นชา ฉันก็แปลให้เย็นชาเท่ากัน ทุกเย็นฉันกลับบ้านด้วยอาการเจ็บคอและความรู้สึกว่าตัวเองสำคัญมาก แม่ของฉันซึ่งขายก๋วยเตี๋ยวและคุยกับคนวันละสองร้อยคนไม่รู้สึกตื่นเต้นเลย "ก็คือพูดซ้ำนั่นแหละ" แม่ว่า
| Then came the old fisherman. He sat on the edge of the bed with his hat in his hands, and he looked at the floor while the doctor explained the operation. The doctor was young and careful. He listed the risks one by one, and he asked if there were any questions. I turned all of it into Thai, risk by risk. The old man nodded. "He says he understands," I told the doctor, because that is what a nod means. ;; แล้ววันหนึ่งก็มีชาวประมงแก่คนหนึ่ง เขานั่งขอบเตียง ถือหมวกไว้ในมือ มองพื้นขณะที่หมออธิบายเรื่องการผ่าตัด หมอยังหนุ่มและรอบคอบ เขาบอกความเสี่ยงทีละข้อ แล้วถามว่ามีคำถามไหม ฉันแปลทุกอย่างเป็นภาษาไทยทีละข้อ ชายแก่พยักหน้า "เขาบอกว่าเข้าใจแล้วค่ะ" ฉันบอกหมอ เพราะการพยักหน้าหมายความว่าอย่างนั้น
| But I had grown up in a noodle shop, and I knew that nod. It was the nod of a customer who has been brought the wrong bowl and is too polite to say so. The doctor was already closing his folder. I heard Mrs. Orn's voice in my head, and I heard my own voice, out loud, saying in Thai: "Uncle, what are you worried about?" ;; แต่ฉันโตมาในร้านก๋วยเตี๋ยว และฉันรู้จักการพยักหน้าแบบนั้น มันคือการพยักหน้าของลูกค้าที่ได้ก๋วยเตี๋ยวผิดชามแต่เกรงใจไม่กล้าบอก หมอกำลังปิดแฟ้มแล้ว ฉันได้ยินเสียงคุณอรในหัว และได้ยินเสียงตัวเองพูดออกมาเป็นภาษาไทยว่า "ลุงคะ ลุงกังวลเรื่องอะไรคะ"
| There was a long silence. The doctor looked at me, then at his watch. The old man turned his hat around once, all the way. "Who will feed my birds?" he said. ;; เงียบไปนาน หมอมองฉัน แล้วมองนาฬิกา ชายแก่หมุนหมวกในมือหนึ่งรอบ "แล้วใครจะให้อาหารนกของผม" เขาพูด
| It turned out that he lived alone and that he had decided, quite calmly, not to come back for the operation. He had not wanted to hurt the doctor's feelings by saying so. It took us eleven minutes to find a neighbor who liked birds. The doctor, to his credit, stayed for all eleven. ;; ปรากฏว่าเขาอยู่คนเดียว และตัดสินใจไว้เงียบ ๆ แล้วว่าจะไม่กลับมาผ่าตัด เขาไม่พูดเพราะไม่อยากให้หมอเสียใจ เราใช้เวลาสิบเอ็ดนาทีหาเพื่อนบ้านที่ชอบนก และต้องชมหมอที่อยู่ด้วยตลอดสิบเอ็ดนาทีนั้น
| I confessed to Mrs. Orn that afternoon. I expected her to be angry, and in a way I wanted her to be. She was eating a mango, and she went on eating it. "Twenty years," she said at last, "and you think I have never opened the window?" ;; บ่ายวันนั้นฉันสารภาพกับคุณอร ฉันคิดว่าเธอจะโกรธ และในใจก็อยากให้เธอโกรธ เธอกำลังกินมะม่วงและกินต่อไปเรื่อย ๆ "ยี่สิบปี" เธอพูดในที่สุด "เธอคิดว่าฉันไม่เคยเปิดหน้าต่างเลยเหรอ"
? What did Mrs. Orn mean by calling an interpreter "a window"? ;; คุณอรหมายความว่าอย่างไรที่บอกว่าล่ามคือ "หน้าต่าง"
* An interpreter should pass on the words without being noticed. ;; ล่ามควรส่งต่อคำพูดโดยไม่ให้ใครสังเกตเห็นตัวเอง
- An interpreter should make people feel comfortable. ;; ล่ามควรทำให้คนรู้สึกสบายใจ
- An interpreter should explain things more clearly than the doctor. ;; ล่ามควรอธิบายให้ชัดกว่าหมอ
- An interpreter should watch everyone in the room. ;; ล่ามควรสังเกตทุกคนในห้อง
? The writer mentions her mother's reaction to show that ;; ผู้เขียนเล่าปฏิกิริยาของแม่เพื่อแสดงว่า
* her job was perhaps less impressive than she believed. ;; งานของเธออาจไม่ได้ยิ่งใหญ่อย่างที่เธอคิด
- her mother was jealous of her success. ;; แม่อิจฉาความสำเร็จของเธอ
- her mother would have preferred her to work in the shop. ;; แม่อยากให้เธอทำงานที่ร้านมากกว่า
- talking to customers is harder than interpreting. ;; การคุยกับลูกค้ายากกว่าการเป็นล่าม
? Why did the writer doubt that the old man had understood? ;; ทำไมผู้เขียนจึงไม่เชื่อว่าชายแก่เข้าใจ
* She recognized the way people behave when they are too polite to object. ;; เธอรู้จักท่าทางของคนที่เกรงใจจนไม่กล้าพูด
- She had made a mistake in her translation. ;; เธอแปลผิด
- He had asked her a question while the doctor was talking. ;; เขาถามเธอตอนที่หมอกำลังพูด
- The doctor had spoken too fast. ;; หมอพูดเร็วเกินไป
? What was the old man's real reason for refusing the operation? ;; เหตุผลจริงที่ชายแก่ไม่อยากผ่าตัดคืออะไร
* There was nobody to look after his animals. ;; ไม่มีใครดูแลสัตว์ของเขา
- He was afraid of the risks. ;; เขากลัวความเสี่ยง
- He did not trust such a young doctor. ;; เขาไม่เชื่อใจหมอที่ยังหนุ่ม
- He could not pay for it. ;; เขาไม่มีเงินจ่าย
? What does the writer suggest about the doctor? ;; ผู้เขียนบอกเป็นนัยอย่างไรเกี่ยวกับหมอ
* He behaved better than she might have expected. ;; เขาทำดีกว่าที่เธอคาดไว้
- He was annoyed with her for the rest of the day. ;; เขาโกรธเธอตลอดวัน
- He should have noticed the problem himself. ;; เขาควรเห็นปัญหาเอง
- He was more interested in the birds than in the patient. ;; เขาสนใจนกมากกว่าคนไข้
? What do we learn from Mrs. Orn's final words? ;; เรารู้อะไรจากคำพูดสุดท้ายของคุณอร
* She has broken her own rule in the past. ;; เธอก็เคยทำผิดกฎของตัวเอง
- She is planning to leave the job. ;; เธอกำลังจะออกจากงาน
- She thinks the writer has a lot to learn. ;; เธอคิดว่าผู้เขียนยังต้องเรียนรู้อีกมาก
- She does not believe the story. ;; เธอไม่เชื่อเรื่องที่เล่า

= r match x2 ;; Six sentences are missing from the article. Choose the sentence (A to G) that fits each gap. There is one you do not need. ;; มีหกประโยคหายไปจากบทความ เลือกประโยค A ถึง G ที่เหมาะกับแต่ละช่อง มีหนึ่งประโยคที่ไม่ต้องใช้
# The otters who came back ;; นากที่กลับมา
| For forty years nobody had seen an otter in the old canal. The water was brown, it smelled, and the only things that lived in it were rats and shopping bags. (1) So when a night guard sent the local newspaper a blurry photo of a wet, whiskered face, most people assumed that it was a joke. ;; สี่สิบปีแล้วที่ไม่มีใครเห็นนากในคลองเก่าแห่งนี้ น้ำเป็นสีน้ำตาล มีกลิ่น และสิ่งที่อยู่ในคลองมีแค่หนูกับถุงพลาสติก (1) เพราะฉะนั้นเมื่อยามกลางคืนส่งรูปมัว ๆ ของหน้าเปียก ๆ ที่มีหนวดไปให้หนังสือพิมพ์ คนส่วนใหญ่จึงคิดว่าเป็นเรื่องตลก
| Dr. Kanya, a biologist at the city's university, did not laugh. She put six cameras along the water and waited. (2) By the end of the month she had counted a family of five, including two young ones who appeared to be learning to swim beside a parking garage. ;; ดร.กัญญา นักชีววิทยาของมหาวิทยาลัยในเมือง ไม่ได้หัวเราะ เธอติดกล้องหกตัวริมน้ำแล้วรอ (2) พอสิ้นเดือน เธอนับได้ห้าตัวเป็นครอบครัวเดียวกัน รวมทั้งลูกสองตัวที่ดูเหมือนกำลังหัดว่ายน้ำข้างอาคารจอดรถ
| How had they got there? The answer lies in a decision that had nothing to do with animals. Eight years ago, the city finally stopped factories from emptying their waste into the canal. (3) First came the insects, then the small fish, and then the birds that eat them. ;; พวกมันมาได้อย่างไร คำตอบอยู่ที่การตัดสินใจครั้งหนึ่งซึ่งไม่เกี่ยวกับสัตว์เลย แปดปีก่อน ในที่สุดเมืองก็ห้ามโรงงานปล่อยน้ำเสียลงคลอง (3) เริ่มจากแมลง แล้วก็ปลาเล็ก แล้วก็นกที่กินปลา
| Not everybody is delighted. Mr. Prasit keeps expensive fish in a pond behind his restaurant, or at least he used to. (4) He now covers the pond with a net at night, and he has given the guilty animal a name. ;; ไม่ใช่ทุกคนที่ดีใจ คุณประสิทธิ์เลี้ยงปลาราคาแพงในบ่อหลังร้านอาหาร หรืออย่างน้อยก็เคยเลี้ยง (4) ตอนนี้เขาใช้ตาข่ายคลุมบ่อทุกคืน และตั้งชื่อให้ตัวที่ขโมยปลาด้วย
| Dr. Kanya worries about something else. Since the story appeared on television, crowds have been gathering on the bridge every evening. (5) A frightened mother may leave her young behind. For this reason the university has put up signs, and has asked people to watch from the far bank. ;; ดร.กัญญากังวลเรื่องอื่น ตั้งแต่เรื่องนี้ออกโทรทัศน์ คนก็มายืนกันเต็มสะพานทุกเย็น (5) แม่นากที่ตกใจอาจทิ้งลูกไว้ มหาวิทยาลัยจึงติดป้ายและขอให้คนดูจากอีกฝั่งหนึ่ง
| Still, she is hopeful. Last week a boy of about seven stopped her in the street and explained, very seriously, why nobody should throw rice into the canal. (6) "We cleaned the water because of a law," she says. "We will keep it clean because of him." ;; ถึงอย่างนั้นเธอก็ยังมีหวัง สัปดาห์ที่แล้ว เด็กชายอายุราวเจ็ดขวบหยุดเธอกลางถนนและอธิบายอย่างจริงจังว่าทำไมไม่ควรโยนข้าวลงคลอง (6) "เราทำให้น้ำสะอาดได้เพราะกฎหมาย" เธอพูด "แต่เราจะรักษาให้สะอาดต่อไปได้เพราะเด็กคนนั้น"
: He had learned it at school, he told her, and he had already told his whole street. ;; เขาบอกว่าเรียนมาจากโรงเรียน และบอกคนทั้งซอยไปแล้ว
: Parents warned their children not to go near it. ;; พ่อแม่เตือนลูกไม่ให้เข้าใกล้
: One night in March, eleven of them disappeared. ;; คืนหนึ่งในเดือนมีนาคม ปลาหายไปสิบเอ็ดตัว
: She only had to be patient for three nights. ;; เธออดทนรอแค่สามคืนเท่านั้น
: Nobody planned what happened next. ;; สิ่งที่เกิดขึ้นหลังจากนั้นไม่มีใครวางแผนไว้
: Otters, however, need quiet, especially when they have babies. ;; แต่นากต้องการความเงียบ โดยเฉพาะเวลามีลูกอ่อน
: As a result, the factories moved to another country. ;; ผลก็คือโรงงานย้ายไปประเทศอื่น
? (1)
* B
? (2)
* D
? (3)
* E
? (4)
* C
? (5)
* F
? (6)
* A

= r match ;; Four people write about changing their careers. For each question, choose A, B, C or D. ;; คนสี่คนเขียนเรื่องการเปลี่ยนอาชีพ เลือก A, B, C หรือ D ในแต่ละข้อ
: Araya. I was a lawyer for eleven years, and I was good at it. People assume that I left because of the stress, but in fact I left because I was bored. One lunchtime I walked past a school where a teacher was explaining the moon with an orange, and I stood there until my meal got cold. Retraining took two years, and I had to move back in with my parents, which at thirty-six is an education in itself. I earn a third of what I used to. My old colleagues think I am brave; my students think I am strict. They are the ones who are right. ;; อารยา ฉันเป็นทนายความสิบเอ็ดปีและทำได้ดี คนมักคิดว่าฉันลาออกเพราะเครียด แต่จริง ๆ แล้วฉันลาออกเพราะเบื่อ เที่ยงวันหนึ่งฉันเดินผ่านโรงเรียน ครูกำลังใช้ส้มอธิบายเรื่องดวงจันทร์ ฉันยืนดูจนข้าวเที่ยงเย็น ฉันเรียนใหม่สองปีและต้องย้ายกลับไปอยู่กับพ่อแม่ ซึ่งตอนอายุสามสิบหกก็เป็นบทเรียนอย่างหนึ่ง ตอนนี้ฉันมีรายได้แค่หนึ่งในสามของเดิม เพื่อนร่วมงานเก่าคิดว่าฉันกล้า ส่วนนักเรียนคิดว่าฉันดุ นักเรียนคิดถูกแล้ว
: Brian. I didn't choose to change. The factory where I had worked since school closed on a Friday, and on Monday I had nothing to get up for. For months I told my neighbors I was on vacation. Then my daughter gave me her old camera, mostly to get me out of the house. I photographed bridges, because bridges don't mind waiting. A man from a building company saw the pictures in a café and asked if I was a professional. I said yes. It was the first lie of my new career, and luckily it was also the last. ;; ไบรอัน ผมไม่ได้เลือกที่จะเปลี่ยน โรงงานที่ผมทำงานมาตั้งแต่เรียนจบปิดลงในวันศุกร์ พอวันจันทร์ผมก็ไม่มีเหตุผลที่จะตื่น หลายเดือนที่ผมบอกเพื่อนบ้านว่ากำลังลาพักร้อน แล้วลูกสาวก็ให้กล้องเก่ามา ส่วนใหญ่ก็เพื่อให้ผมออกจากบ้านบ้าง ผมถ่ายรูปสะพาน เพราะสะพานไม่รังเกียจที่จะรอ ผู้ชายจากบริษัทก่อสร้างเห็นรูปในร้านกาแฟและถามว่าผมเป็นมืออาชีพหรือเปล่า ผมตอบว่าใช่ มันเป็นคำโกหกแรกในอาชีพใหม่ และโชคดีที่เป็นคำสุดท้ายด้วย
: Chai. I loved cooking until I opened a restaurant. Then I spent my days looking at bills, and my nights shouting at people I liked. My doctor told me to choose between the business and my heart. Now I drive a school bus in the mornings and the afternoons, and in between I cook lunch for whoever is at home. The children sing the whole way. I have never slept so well, and I only regret not listening to my wife, who had said all this two years earlier. ;; ชัย ผมรักการทำอาหารจนกระทั่งเปิดร้าน หลังจากนั้นกลางวันผมก็นั่งดูบิล กลางคืนก็ตะโกนใส่คนที่ผมชอบ หมอบอกให้เลือกระหว่างธุรกิจกับหัวใจ ตอนนี้ผมขับรถโรงเรียนตอนเช้ากับตอนบ่าย ระหว่างนั้นก็ทำข้าวเที่ยงให้ใครก็ตามที่อยู่บ้าน เด็ก ๆ ร้องเพลงกันตลอดทาง ผมไม่เคยหลับสบายเท่านี้ และเสียดายอย่างเดียวที่ไม่ฟังภรรยา ซึ่งพูดเรื่องนี้ไว้ตั้งแต่สองปีก่อน
: Diana. Everyone told me that it was too late to study medicine at forty. I made a list of the reasons, stuck it on the fridge, and crossed them out one at a time. The hardest one was not my age or the money, but the examinations: I had forgotten how to learn. I recorded my notes and listened to them while I was running. I qualified last spring. Some patients think that I have thirty years of experience, and I have to correct them, although I admit that I sometimes wait a moment before I do. ;; ไดอาน่า ทุกคนบอกว่าอายุสี่สิบสายเกินไปที่จะเรียนหมอ ฉันเขียนเหตุผลทั้งหมดติดไว้ที่ตู้เย็น แล้วขีดออกทีละข้อ ข้อที่ยากที่สุดไม่ใช่อายุหรือเงิน แต่เป็นการสอบ ฉันลืมไปแล้วว่าต้องเรียนยังไง ฉันอัดเสียงบทเรียนไว้ฟังตอนวิ่ง และเรียนจบเมื่อต้นปีนี้ คนไข้บางคนคิดว่าฉันมีประสบการณ์สามสิบปี ฉันต้องบอกความจริง แต่ก็ยอมรับว่าบางครั้งฉันรอสักครู่ก่อนบอก
? Who left a job because it was no longer interesting? ;; ใครออกจากงานเพราะงานไม่น่าสนใจแล้ว
* A
? Who hid the truth from the people next door? ;; ใครปิดบังความจริงจากเพื่อนบ้าน
* B
? Who changed jobs for health reasons? ;; ใครเปลี่ยนงานเพราะเรื่องสุขภาพ
* C
? Who found it difficult to study again? ;; ใครรู้สึกว่าการกลับไปเรียนเป็นเรื่องยาก
* D
? Who was given something that led to a new career? ;; ใครได้รับของที่นำไปสู่อาชีพใหม่
* B
? Who had to live with family again? ;; ใครต้องกลับไปอยู่กับครอบครัว
* A
? Who did not follow good advice at first? ;; ใครไม่ฟังคำแนะนำที่ดีในตอนแรก
* C
? Who is sometimes thought to be more experienced than is true? ;; ใครที่บางครั้งคนคิดว่ามีประสบการณ์มากกว่าความจริง
* D
? Who agrees with a criticism? ;; ใครยอมรับคำวิจารณ์ว่าถูกต้อง
* A
? Who lost a job without wanting to? ;; ใครตกงานโดยไม่ได้ตั้งใจ
* B

@ W 80
= w write 140 ;; You must answer this question. Write 140 to 190 words. ;; ทุกคนต้องทำข้อนี้ เขียน 140 ถึง 190 คำ
? Essay. In your class you have talked about work. Your teacher has asked you to write an essay: "It is better to work from home than in an office. Do you agree?" ;; เรียงความ ในห้องเรียนคุณคุยกันเรื่องการทำงาน ครูให้เขียนเรียงความเรื่อง "การทำงานที่บ้านดีกว่าการทำงานในสำนักงาน คุณเห็นด้วยหรือไม่"
. time and money ;; เวลาและเงิน
. working with other people ;; การทำงานร่วมกับผู้อื่น
. one idea of your own ;; ความคิดของคุณเองหนึ่งข้อ
m In recent years many people have started to work from home, and some of them never want to go back to the office. In my opinion, however, the best solution lies somewhere in between. On the one hand, working from home saves both time and money. People who used to spend two hours a day in traffic can now sleep longer, or have breakfast with their children. They also spend less on travel and lunch. On the other hand, it is harder to work with others when you only see them on a screen. New ideas often come from a short conversation in the hallway, and new employees in particular learn by watching their colleagues. A further point is that not everyone has a suitable place to work at home. A person who shares a small apartment with three others may find the office much quieter. To sum up, working from home is a great advantage for many people, but it is not better for everyone. If companies allowed their staff to choose, for example by coming in two days a week, I believe that both sides would benefit. ;; ในช่วงไม่กี่ปีที่ผ่านมา หลายคนเริ่มทำงานที่บ้าน และบางคนไม่อยากกลับไปที่สำนักงานอีก แต่ในความเห็นของฉัน วิธีที่ดีที่สุดน่าจะอยู่ตรงกลาง ด้านหนึ่ง การทำงานที่บ้านประหยัดทั้งเวลาและเงิน คนที่เคยเสียเวลากับรถติดวันละสองชั่วโมงมีเวลานอนมากขึ้น หรือได้กินข้าวเช้ากับลูก อีกทั้งยังเสียค่าเดินทางและค่าอาหารน้อยลง แต่อีกด้านหนึ่ง การทำงานร่วมกับผู้อื่นยากขึ้นเมื่อเห็นกันแค่ในหน้าจอ ความคิดใหม่ ๆ มักเกิดจากการคุยกันสั้น ๆ หน้าห้อง และพนักงานใหม่ก็เรียนรู้จากการดูเพื่อนร่วมงาน นอกจากนี้ ไม่ใช่ทุกคนที่มีที่ทำงานเหมาะสมในบ้าน คนที่อยู่ห้องเล็กกับคนอื่นอีกสามคนอาจรู้สึกว่าสำนักงานเงียบกว่ามาก โดยสรุป การทำงานที่บ้านเป็นข้อดีสำหรับหลายคน แต่ไม่ได้ดีกว่าสำหรับทุกคน ถ้าบริษัทให้พนักงานเลือกได้ เช่น เข้าสำนักงานสัปดาห์ละสองวัน ฉันเชื่อว่าทั้งสองฝ่ายจะได้ประโยชน์
= w write 140 ;; Choose ONE of these. Write 140 to 190 words. ;; เลือกทำข้อเดียว เขียน 140 ถึง 190 คำ
? Write one of these texts. ;; เขียนข้อความหนึ่งแบบต่อไปนี้
o Email. You bought a phone online and it does not work. The company has not answered your first message. Write to the manager: explain what happened, and say what you want. ;; อีเมล คุณซื้อโทรศัพท์ทางออนไลน์แล้วใช้ไม่ได้ บริษัทไม่ตอบข้อความแรก เขียนถึงผู้จัดการ อธิบายว่าเกิดอะไรขึ้นและต้องการอะไร
o Review. Write a review of a restaurant for a website: describe the food and the place, and say who would enjoy it. ;; รีวิว เขียนรีวิวร้านอาหารลงเว็บไซต์ บรรยายอาหารและร้าน และบอกว่าเหมาะกับใคร
o Report. Your town has money for one new thing for young people. Write a report for the mayor: compare two ideas, and recommend one. ;; รายงาน เมืองของคุณมีเงินทำสิ่งใหม่ให้วัยรุ่นได้หนึ่งอย่าง เขียนรายงานถึงนายกเทศมนตรี เปรียบเทียบสองความคิดและแนะนำหนึ่งอย่าง
. use the right style for the reader ;; ใช้ภาษาให้เหมาะกับผู้อ่าน
. put your ideas in paragraphs ;; แบ่งย่อหน้าให้ชัดเจน
. use a range of words and structures ;; ใช้คำและประโยคหลายแบบ
m Dear Sir or Madam, I am writing to complain about a phone which I bought from your website on May 3. The phone arrived two days late, and when I opened the box I found that the screen did not work at all. I charged it overnight and followed all the instructions in the booklet, but nothing changed. I sent a message to your customer service team on the same day and attached three photos. More than two weeks have now passed, and I have still not received a reply. This is particularly disappointing because your website promises an answer within twenty-four hours. As I need the phone for my work, I have had to borrow one from a friend. I would therefore like you to send me a new phone by the end of this week, or, if this is not possible, to return my money in full, including the cost of delivery. I would also be grateful if you could explain why my first message was ignored. I look forward to hearing from you soon. Yours faithfully, Somchai Dee ;; เรียน ผู้จัดการ ดิฉันเขียนอีเมลฉบับนี้เพื่อร้องเรียนเรื่องโทรศัพท์ที่ซื้อจากเว็บไซต์ของท่านเมื่อวันที่ 3 พฤษภาคม โทรศัพท์มาถึงช้าสองวัน และเมื่อเปิดกล่องก็พบว่าหน้าจอใช้งานไม่ได้เลย ดิฉันชาร์จไฟไว้ทั้งคืนและทำตามคู่มือทุกขั้นตอนแล้ว แต่ก็ไม่ดีขึ้น วันเดียวกันนั้นดิฉันส่งข้อความถึงฝ่ายบริการลูกค้าพร้อมรูปถ่ายสามรูป ตอนนี้ผ่านไปกว่าสองสัปดาห์แล้ว ดิฉันยังไม่ได้รับคำตอบ ซึ่งน่าผิดหวังมาก เพราะเว็บไซต์ของท่านสัญญาว่าจะตอบภายในยี่สิบสี่ชั่วโมง ดิฉันจำเป็นต้องใช้โทรศัพท์ในการทำงาน จึงต้องยืมของเพื่อนมาใช้ ดิฉันจึงขอให้ท่านส่งโทรศัพท์เครื่องใหม่มาให้ภายในสัปดาห์นี้ หากทำไม่ได้ ขอให้คืนเงินเต็มจำนวนรวมทั้งค่าส่ง และขอให้ชี้แจงด้วยว่าเหตุใดจึงไม่มีการตอบข้อความแรก หวังว่าจะได้รับคำตอบจากท่านในเร็ววัน ขอแสดงความนับถือ สมหญิง ดีใจ

@ L 40
= l mc ;; You will hear people talking in eight different situations. Choose the best answer. ;; คุณจะได้ยินคนพูดในแปดสถานการณ์ เลือกคำตอบที่ดีที่สุด
> f: I've been going to the same dentist since I was six, so when I heard that he was retiring, I felt quite lost. The new one is perfectly nice, and she's certainly more modern. But she never asks about my family. She just asks me to open wide. ;; ฉันไปหาหมอฟันคนเดิมตั้งแต่หกขวบค่ะ พอได้ยินว่าหมอจะเกษียณก็รู้สึกใจหาย หมอคนใหม่ก็ใจดีนะคะ เครื่องมือทันสมัยกว่าด้วย แต่หมอไม่เคยถามเรื่องครอบครัวเลย บอกแค่ให้อ้าปากกว้าง ๆ
? What does the woman miss about her old dentist? ;; ผู้หญิงคิดถึงอะไรในหมอฟันคนเดิม
* the personal interest he took in her ;; ความใส่ใจเรื่องส่วนตัวของเธอ
- the skill he showed in his work ;; ฝีมือในการทำฟัน
- the modern methods he used ;; เครื่องมือที่ทันสมัย
> m: Listeners often ask me how I learned to write songs. Well, I tried courses, and I read all the books. Then my car broke down, and I had to take a three-hour bus ride every weekend. I had nothing to do but listen to people. Everything I've written since then comes from that bus. ;; ผู้ฟังชอบถามว่าผมเรียนแต่งเพลงมาจากไหน ผมเคยลงคอร์สและอ่านหนังสือมาหมดแล้วครับ แต่แล้วรถผมเสีย ต้องนั่งรถเมล์สามชั่วโมงทุกวันหยุด ไม่มีอะไรทำนอกจากฟังคนคุยกัน เพลงทุกเพลงหลังจากนั้นมาจากรถเมล์คันนั้นครับ
? According to the man, his songs come from ;; ผู้ชายบอกว่าเพลงของเขามาจากไหน
* conversations he heard by chance. ;; บทสนทนาที่บังเอิญได้ยิน
- lessons he took when he was younger. ;; บทเรียนที่เคยเรียน
- long drives in his own car. ;; การขับรถทางไกล
> f2: So you finally sold the house by the sea! ;; ในที่สุดก็ขายบ้านริมทะเลได้แล้วเหรอคะ
> m2: Yes, and before you ask, it wasn't the storms, and it wasn't the money. The children stopped coming. A house with six empty chairs is just a lot of cleaning. ;; ครับ ก่อนคุณจะถาม ไม่ใช่เพราะพายุและไม่ใช่เรื่องเงินนะครับ ลูก ๆ ไม่ค่อยมาแล้ว บ้านที่มีเก้าอี้ว่างหกตัวก็มีแต่งานทำความสะอาด
? Why did the man sell the house? ;; ทำไมผู้ชายจึงขายบ้าน
* His family no longer used it. ;; ครอบครัวไม่ได้มาใช้แล้ว
- It was damaged by bad weather. ;; บ้านเสียหายเพราะพายุ
- It cost too much to keep. ;; ค่าใช้จ่ายสูงเกินไป
> m: This is a message for guests in the east building. Because of work on the water pipes, there will be no hot water between nine and noon. Guests are welcome to use the showers at the pool, and breakfast has been extended to eleven to say sorry. ;; เรียนแขกอาคารตะวันออกทุกท่าน เนื่องจากมีการซ่อมท่อน้ำ จะไม่มีน้ำร้อนตั้งแต่เก้าโมงถึงเที่ยง ท่านสามารถใช้ห้องอาบน้ำที่สระว่ายน้ำได้ และเราขยายเวลาอาหารเช้าถึงสิบเอ็ดโมงเพื่อเป็นการขอโทษครับ
? What is the speaker doing? ;; ผู้พูดกำลังทำอะไร
* warning people about a problem ;; แจ้งเตือนเรื่องปัญหา
- advertising the hotel's new pool ;; โฆษณาสระว่ายน้ำใหม่
- explaining why breakfast is late ;; อธิบายว่าทำไมอาหารเช้ามาช้า
> f: I expected to hate the course. Statistics, on a Saturday! But the teacher started by asking how many of us had ever won the lottery, and for two hours nobody looked at the clock. I'm not saying that I understood it all. I'm saying that I went back. ;; ฉันคิดว่าจะเกลียดวิชานี้แน่ ๆ ค่ะ สถิติ แถมเรียนวันเสาร์ แต่อาจารย์เริ่มด้วยการถามว่ามีใครเคยถูกหวยบ้าง แล้วตลอดสองชั่วโมงไม่มีใครมองนาฬิกาเลย ไม่ได้บอกว่าเข้าใจหมดนะคะ แต่บอกว่าฉันกลับไปเรียนอีก
? How did the woman feel about the course? ;; ผู้หญิงรู้สึกอย่างไรกับวิชานี้
* surprised by how interesting it was ;; แปลกใจที่น่าสนใจขนาดนี้
- pleased that it was easy ;; ดีใจที่เรียนง่าย
- annoyed about losing her Saturday ;; ไม่พอใจที่ต้องเสียวันเสาร์
> m2: You've read the report, haven't you? What did you make of it? ;; อ่านรายงานแล้วใช่ไหมครับ คิดว่าเป็นยังไงบ้าง
> f2: The figures are fine, and the photos are lovely. But I got to the last page and I still didn't know what they want us to do. ;; ตัวเลขก็ดี รูปก็สวยค่ะ แต่อ่านถึงหน้าสุดท้ายแล้วยังไม่รู้เลยว่าเขาอยากให้เราทำอะไร
? What is wrong with the report, in the woman's opinion? ;; ผู้หญิงคิดว่ารายงานมีปัญหาอะไร
* It does not say what should happen next. ;; ไม่ได้บอกว่าควรทำอะไรต่อไป
- It contains mistakes in the numbers. ;; มีตัวเลขผิด
- It is much too long. ;; ยาวเกินไปมาก
> f2: When my grandmother died, we found forty-one umbrellas in her house. Not one of them was broken. We laughed until we cried, and then we just cried. I kept the ugliest one. It's in my bag now, and there isn't a cloud in the sky. ;; ตอนคุณยายเสีย เราเจอร่มสี่สิบเอ็ดคันในบ้าน ไม่มีคันไหนพังเลย เราหัวเราะจนน้ำตาไหล แล้วก็ร้องไห้กันจริง ๆ ฉันเก็บคันที่น่าเกลียดที่สุดไว้ ตอนนี้อยู่ในกระเป๋า ทั้งที่วันนี้ฟ้าไม่มีเมฆสักก้อน
? Why does the woman carry the umbrella? ;; ทำไมผู้หญิงจึงพกร่ม
* It reminds her of someone. ;; ร่มทำให้นึกถึงคนคนหนึ่ง
- She thinks that it will rain. ;; คิดว่าฝนจะตก
- She thinks that it is beautiful. ;; คิดว่าร่มสวย
> m: The council says the new bicycle lanes are a success, because twice as many people are cycling. Fair enough. But twice as many as what? I counted yesterday morning. Four bicycles, two of them mine and my wife's. ;; เทศบาลบอกว่าทางจักรยานใหม่ประสบความสำเร็จ เพราะคนปั่นจักรยานเพิ่มเป็นสองเท่า ก็ดีครับ แต่สองเท่าของเท่าไหร่ล่ะ เมื่อวานเช้าผมนับดู มีสี่คัน สองคันเป็นของผมกับภรรยา
? What is the speaker's attitude to the council's claim? ;; ผู้พูดรู้สึกอย่างไรกับสิ่งที่เทศบาลบอก
* He doubts that it means very much. ;; สงสัยว่าไม่ได้มีความหมายอะไรมาก
- He is proud of the result. ;; ภูมิใจกับผลที่ออกมา
- He is angry that lanes were built. ;; โกรธที่มีการสร้างทางจักรยาน

= l gap ;; You will hear a woman called Nida talking about keeping bees on a city roof. Write one or two words, or a number, in each gap. ;; คุณจะได้ยินผู้หญิงชื่อนิดาพูดเรื่องการเลี้ยงผึ้งบนดาดฟ้าในเมือง เติมหนึ่งหรือสองคำ หรือตัวเลขในแต่ละช่อง
# Bees on the roof ;; ผึ้งบนดาดฟ้า
>> f: Hello, everyone. I'm Nida, and I keep sixty thousand animals on top of an office building. I used to be an accountant, and I still am, three days a week. The rest of the time I look after bees. ;; สวัสดีค่ะทุกคน ฉันชื่อนิดา ฉันเลี้ยงสัตว์หกหมื่นตัวไว้บนตึกสำนักงาน เมื่อก่อนฉันเป็นนักบัญชี และตอนนี้ก็ยังเป็นอยู่ สัปดาห์ละสามวัน เวลาที่เหลือฉันเลี้ยงผึ้งค่ะ
>> f: People always ask me the same thing. Why the city, and not the countryside? The answer surprises them. In the countryside there is often only one kind of plant for miles. ;; คนมักถามฉันเหมือนกันหมดว่า ทำไมต้องเป็นในเมือง ไม่ใช่ชนบท คำตอบทำให้หลายคนแปลกใจ ในชนบทมักมีพืชแค่ชนิดเดียวกว้างไปหลายกิโล
>> f: In the city there are parks, balconies and gardens, so my bees have flowers from January to December. The honey tastes different every month. My favorite is the one from April, when the trees along the railroad are in flower. ;; แต่ในเมืองมีสวนสาธารณะ ระเบียง และสวนหน้าบ้าน ผึ้งของฉันจึงมีดอกไม้ตั้งแต่มกราคมถึงธันวาคม น้ำผึ้งแต่ละเดือนรสไม่เหมือนกัน ที่ฉันชอบที่สุดคือของเดือนเมษายน ตอนที่ต้นไม้ริมทางรถไฟออกดอก
>> f: I started seven years ago, with one box and a book. The book didn't help much. What helped was an old man called Uncle Sing, who sold honey outside my office. He let me work with him every Sunday for a year. ;; ฉันเริ่มเมื่อเจ็ดปีก่อน มีแค่กล่องเดียวกับหนังสือหนึ่งเล่ม หนังสือไม่ค่อยช่วยเท่าไหร่ คนที่ช่วยคือลุงสิงห์ที่ขายน้ำผึ้งหน้าสำนักงาน ลุงให้ฉันไปทำงานด้วยทุกวันอาทิตย์เป็นเวลาหนึ่งปี
>> f: The first thing he taught me was to move slowly. Bees don't mind people, but they hate wind and sudden movements. The second thing was never to wear perfume. I forgot that once. Only once. ;; สิ่งแรกที่ลุงสอนคือให้เคลื่อนไหวช้า ๆ ผึ้งไม่ได้เกลียดคน แต่เกลียดลมและการเคลื่อนไหวเร็ว ๆ สิ่งที่สองคืออย่าใส่น้ำหอม ฉันเคยลืมครั้งหนึ่ง ครั้งเดียวเท่านั้นค่ะ
>> f: Is it dangerous for the people in the building? In seven years there has been one accident, and it had nothing to do with bees. Someone fell on the stairs while he was carrying the honey. ;; แล้วอันตรายกับคนในตึกไหม เจ็ดปีที่ผ่านมามีอุบัติเหตุครั้งเดียว และไม่เกี่ยวกับผึ้งเลย มีคนตกบันไดตอนยกน้ำผึ้ง
>> f: The biggest problem is actually water. On a hot day the bees need a lot of it, and they used to drink from the swimming pool next door. The neighbors weren't pleased. Now I put out bowls of water with small stones in them, so that the bees can stand and drink. ;; ปัญหาใหญ่ที่สุดจริง ๆ แล้วคือน้ำค่ะ วันที่ร้อนผึ้งต้องการน้ำมาก เมื่อก่อนพวกมันไปกินน้ำในสระว่ายน้ำข้าง ๆ เพื่อนบ้านไม่ค่อยพอใจ ตอนนี้ฉันเลยวางชามน้ำใส่หินก้อนเล็ก ๆ ไว้ ผึ้งจะได้ยืนกินได้
>> f: Last year we made eighty kilos of honey. I don't sell it. I give a jar to everyone who works in the building, and the rest goes to a school, where the children sell it to pay for books. ;; ปีที่แล้วเราได้น้ำผึ้งแปดสิบกิโล ฉันไม่ได้ขายค่ะ ฉันแจกให้ทุกคนที่ทำงานในตึกคนละขวด ที่เหลือให้โรงเรียนแห่งหนึ่ง เด็ก ๆ เอาไปขายเพื่อซื้อหนังสือ
>> f: If you would like to start, please don't buy bees first. Join a club, and visit it in the rainy season, when the work is boring. If you still like it then, you're ready. Thank you. ;; ถ้าคุณอยากเริ่มเลี้ยง อย่าเพิ่งซื้อผึ้งค่ะ ให้ไปเข้าชมรมก่อน และไปในช่วงหน้าฝนตอนที่งานน่าเบื่อ ถ้าตอนนั้นยังชอบอยู่ แปลว่าคุณพร้อมแล้ว ขอบคุณค่ะ
? For three days a week, Nida still works as an ___ ;; สัปดาห์ละสามวัน นิดายังทำงานเป็น___
+ accountant ;; นักบัญชี / บัญชี
? Bees do well in cities because there are ___ all year ;; ผึ้งอยู่ในเมืองได้ดีเพราะมี___ทั้งปี
+ flowers ;; ดอกไม้
? Nida likes the honey from ___ best ;; นิดาชอบน้ำผึ้งของเดือน___ที่สุด
+ April ;; เมษายน / เมษา / เดือนเมษายน
? She learned most from a man who sold honey outside her ___ ;; เธอเรียนรู้มากที่สุดจากลุงที่ขายน้ำผึ้งหน้า___
+ office / office building ;; สำนักงาน / ที่ทำงาน / ออฟฟิศ
? Bees do not like sudden movements or ___ ;; ผึ้งไม่ชอบการเคลื่อนไหวเร็ว ๆ และ___
+ wind / the wind ;; ลม
? You should never wear ___ near bees ;; เวลาอยู่ใกล้ผึ้ง อย่าใส่___
+ perfume ;; น้ำหอม
? The only accident happened on the ___ ;; อุบัติเหตุครั้งเดียวเกิดขึ้นที่___
+ stairs ;; บันได
? The bees used to drink from a ___ ;; เมื่อก่อนผึ้งไปกินน้ำใน___
+ swimming pool / pool ;; สระว่ายน้ำ / สระ
? The honey helps a school to buy ___ ;; น้ำผึ้งช่วยให้โรงเรียนมีเงินซื้อ___
+ books ;; หนังสือ
? Nida's advice is to join a ___ before you buy bees ;; นิดาแนะนำให้เข้า___ก่อนซื้อผึ้ง
+ club ;; ชมรม

= l match ;; You will hear five people talking about something they gave up. Choose what each speaker says (A to H). There are three you do not need. ;; คุณจะได้ยินคนห้าคนพูดถึงสิ่งที่เลิกทำ เลือกว่าแต่ละคนพูดอะไร (A ถึง H) มีสามข้อที่ไม่ต้องใช้
: I did it to win a bet. ;; ฉันทำเพราะพนันกับเพื่อน
: I discovered that I had more time than I thought. ;; ฉันพบว่ามีเวลามากกว่าที่คิด
: I started again after a short time. ;; ฉันกลับไปทำอีกหลังจากหยุดไม่นาน
: I did it because of an illness. ;; ฉันเลิกเพราะป่วย
: It changed how I get on with my family. ;; มันทำให้ความสัมพันธ์กับครอบครัวเปลี่ยนไป
: I did not tell anyone about it. ;; ฉันไม่ได้บอกใคร
: I saved enough money for something special. ;; ฉันเก็บเงินได้พอสำหรับสิ่งพิเศษ
: I would not advise other people to do the same. ;; ฉันไม่แนะนำให้คนอื่นทำตาม
> f: Everyone says that giving up coffee changes your life. I managed four days. On the fifth I was so rude to a customer that my own boss went out and bought me one. I've been happy ever since. ;; ใคร ๆ ก็บอกว่าเลิกกาแฟแล้วชีวิตจะเปลี่ยน ฉันทำได้สี่วันค่ะ วันที่ห้าฉันพูดไม่ดีกับลูกค้า จนหัวหน้าต้องเดินไปซื้อกาแฟมาให้เอง ตั้งแต่นั้นฉันก็มีความสุขดี
? Speaker 1 ;; คนที่ 1
* C
> m: I stopped watching television on the first of January. I'd always said that I was too busy to learn anything new. Well, it turned out that I'd been watching nearly twenty hours a week. I speak quite good Spanish now. ;; ผมเลิกดูโทรทัศน์ตั้งแต่วันที่หนึ่งมกราคม ผมเคยพูดเสมอว่ายุ่งเกินกว่าจะเรียนอะไรใหม่ ปรากฏว่าผมดูทีวีสัปดาห์ละเกือบยี่สิบชั่วโมง ตอนนี้ผมพูดภาษาสเปนได้ดีเลยครับ
? Speaker 2 ;; คนที่ 2
* B
> f2: I sold my car last year. My friends were shocked, because I live a long way out. I put the money I would have spent on gas into a tin, every single week. In June I took my mother to see the snow. She's eighty. ;; ปีที่แล้วฉันขายรถ เพื่อน ๆ ตกใจ เพราะบ้านฉันอยู่ไกล ฉันเอาเงินที่ต้องจ่ายค่าน้ำมันใส่กระป๋องไว้ทุกสัปดาห์ แล้วเดือนมิถุนายนฉันก็พาแม่ไปดูหิมะ แม่อายุแปดสิบแล้วค่ะ
? Speaker 3 ;; คนที่ 3
* G
> m2: I gave up meat, and I didn't make a big thing of it. I just quietly moved it to the side of my plate. It was six months before my wife noticed, and she only noticed because the dog had got so fat. ;; ผมเลิกกินเนื้อสัตว์ แต่ไม่ได้ทำให้เป็นเรื่องใหญ่ ผมแค่เขี่ยไว้ข้างจานเงียบ ๆ หกเดือนกว่าภรรยาจะสังเกต แล้วที่สังเกตก็เพราะหมาอ้วนขึ้นมาก
? Speaker 4 ;; คนที่ 4
* F
> f: I stopped answering work messages after six. I was terrified the first week. But my son, who's fifteen and never says anything, started sitting in the kitchen while I cook. We just talk. I'd forgotten that he was funny. ;; ฉันเลิกตอบข้อความเรื่องงานหลังหกโมงเย็น สัปดาห์แรกฉันกลัวมากค่ะ แต่ลูกชายอายุสิบห้าที่ไม่ค่อยพูด เริ่มมานั่งในครัวตอนฉันทำอาหาร เราก็คุยกัน ฉันลืมไปเลยว่าลูกเป็นคนตลก
? Speaker 5 ;; คนที่ 5
* E

= l mc ;; You will hear an interview with Mr. Tawan, who records the sounds of nature. Choose the best answer. ;; คุณจะได้ยินการสัมภาษณ์คุณตะวันซึ่งอัดเสียงธรรมชาติ เลือกคำตอบที่ดีที่สุด
>> f2: My guest today has spent thirty years recording forests, rivers and storms. Mr. Tawan, how does a person end up doing that? ;; แขกรับเชิญวันนี้ใช้เวลาสามสิบปีอัดเสียงป่า แม่น้ำ และพายุ คุณตะวันคะ คนเราเริ่มทำอาชีพนี้ได้ยังไง
>> m: By accident, really. I was working on a film, and the actors were terrible. One evening I listened to the tape again, and behind their voices there was a bird. I forgot about the actors completely. I just wanted to know what that bird was. ;; บังเอิญครับ ตอนนั้นผมทำงานถ่ายหนัง นักแสดงแย่มาก เย็นวันหนึ่งผมฟังเทปอีกครั้ง แล้วได้ยินเสียงนกอยู่ข้างหลัง ผมลืมนักแสดงไปเลย อยากรู้แค่ว่านกตัวนั้นคือนกอะไร
>> f2: And did you find out? ;; แล้วรู้ไหมคะ
>> m: It took me four years. It's called a pitta, and it's very shy. By the time I found one, I had left the film company, and I had eleven hundred hours of recordings under my bed. ;; ใช้เวลาสี่ปีครับ มันชื่อนกแต้วแล้ว เป็นนกที่ขี้อายมาก กว่าจะเจอ ผมก็ลาออกจากบริษัทหนังแล้ว และมีเทปอยู่ใต้เตียงพันกว่าชั่วโมง
>> f2: People imagine that your work is very peaceful. ;; คนมักคิดว่างานของคุณสงบมาก
>> m: They should try it! You get up at three. You carry twenty kilos. Then you sit still for five hours while insects eat you, and just when the sun comes up and everything is singing, a plane flies over. That's the real job. Waiting for planes to go away. ;; ให้เขามาลองดูครับ ตื่นตีสาม แบกของยี่สิบกิโล แล้วนั่งนิ่ง ๆ ห้าชั่วโมงให้แมลงกัด พอพระอาทิตย์ขึ้นและทุกอย่างเริ่มร้อง เครื่องบินก็บินผ่าน นั่นแหละงานจริง ๆ รอให้เครื่องบินไป
>> f2: Has it become harder over the years? ;; หลายปีมานี้งานยากขึ้นไหมคะ
>> m: Much harder. When I started, I could record for an hour without hearing an engine. Now I'm lucky if I get four minutes. But that's not what worries me most. I go back to the same places every ten years, and I play the old tapes. The forest looks the same. It's green, it's beautiful, tourists take photos. But half of the voices are missing. You can't see that. You can only hear it. ;; ยากขึ้นมากครับ ตอนเริ่มผมอัดได้หนึ่งชั่วโมงโดยไม่ได้ยินเสียงเครื่องยนต์ ตอนนี้ได้สี่นาทีก็โชคดีแล้ว แต่นั่นไม่ใช่เรื่องที่ผมกังวลที่สุด ผมกลับไปที่เดิมทุกสิบปีและเปิดเทปเก่าฟัง ป่าดูเหมือนเดิม เขียว สวย นักท่องเที่ยวถ่ายรูป แต่เสียงหายไปครึ่งหนึ่ง เรามองไม่เห็นหรอกครับ ต้องฟังเท่านั้น
>> f2: What happens to all your recordings? ;; แล้วเทปทั้งหมดเอาไปทำอะไรคะ
>> m: Scientists use them, which makes me proud. Film companies use them, which pays the rent. But the letters I keep are from hospitals. There's a nurse who plays my rain to patients who can't sleep. She told me that they don't ask for music anymore. They ask for the rain. ;; นักวิทยาศาสตร์เอาไปใช้ ซึ่งทำให้ผมภูมิใจ บริษัทหนังก็เอาไปใช้ ซึ่งช่วยจ่ายค่าเช่าบ้าน แต่จดหมายที่ผมเก็บไว้มาจากโรงพยาบาลครับ มีพยาบาลคนหนึ่งเปิดเสียงฝนของผมให้คนไข้ที่นอนไม่หลับฟัง เธอบอกว่าคนไข้ไม่ขอเพลงแล้ว ขอฟังเสียงฝนแทน
>> f2: You've started to teach as well. ;; ตอนนี้คุณเริ่มสอนด้วยใช่ไหมคะ
>> m: Yes, children. I don't let them touch the equipment for the first two days. They complain, of course. I make them sit under a tree and write down what they hear. On the first day they write three things. By the third day it's twenty-five. The tree hasn't changed. They have. ;; ครับ สอนเด็ก ๆ สองวันแรกผมไม่ให้แตะเครื่องมือเลย เด็กก็บ่นแน่นอน ผมให้นั่งใต้ต้นไม้แล้วจดว่าได้ยินอะไร วันแรกจดได้สามอย่าง พอวันที่สามได้ยี่สิบห้าอย่าง ต้นไม้ไม่ได้เปลี่ยน แต่เด็กเปลี่ยน
>> f2: And is there a sound that you still want to record? ;; ยังมีเสียงไหนที่อยากอัดอีกไหมคะ
>> m: My granddaughter was born last month. I've got forty hours already. ;; หลานสาวผมเพิ่งเกิดเดือนที่แล้วครับ ตอนนี้อัดไว้สี่สิบชั่วโมงแล้ว
? How did Mr. Tawan become interested in the sounds of nature? ;; คุณตะวันสนใจเสียงธรรมชาติได้อย่างไร
* He noticed something while he was doing another job. ;; สังเกตเห็นบางอย่างขณะทำงานอื่น
- He was asked to make a film about birds. ;; มีคนให้ทำหนังเกี่ยวกับนก
- He grew up near a forest. ;; โตมาใกล้ป่า
? What does he say about looking for the pitta? ;; เขาพูดถึงการตามหานกแต้วแล้วว่าอย่างไร
* It changed the direction of his life. ;; มันเปลี่ยนเส้นทางชีวิตของเขา
- It was less difficult than he had expected. ;; ง่ายกว่าที่คิด
- It made his film company successful. ;; ทำให้บริษัทหนังประสบความสำเร็จ
? He describes a normal working day in order to ;; เขาเล่าวันทำงานปกติเพื่ออะไร
* correct a wrong idea that people have. ;; แก้ความเข้าใจผิดของคน
- show how much he enjoys the mornings. ;; แสดงว่าเขาชอบตอนเช้ามาก
- encourage listeners to try the job. ;; ชวนผู้ฟังให้มาทำงานนี้
? What worries him most about the forests? ;; เขากังวลเรื่องอะไรเกี่ยวกับป่ามากที่สุด
* Many animals have gone, although the forest looks healthy. ;; สัตว์หายไปมาก ทั้งที่ป่าดูสมบูรณ์
- There are too many tourists taking photos. ;; มีนักท่องเที่ยวมาถ่ายรูปมากเกินไป
- He can no longer record without engine noise. ;; อัดเสียงโดยไม่มีเสียงเครื่องยนต์ไม่ได้แล้ว
? Which use of his recordings means most to him? ;; การใช้เสียงแบบไหนมีความหมายกับเขามากที่สุด
* helping people who are ill to rest ;; ช่วยให้คนไข้ได้พักผ่อน
- helping scientists with their research ;; ช่วยงานวิจัยของนักวิทยาศาสตร์
- making films sound more real ;; ทำให้หนังสมจริงขึ้น
? What does he want the children to learn first? ;; เขาอยากให้เด็กเรียนรู้อะไรก่อน
* to pay attention ;; การตั้งใจฟัง
- to use the equipment safely ;; การใช้เครื่องมืออย่างปลอดภัย
- to know the names of the trees ;; ชื่อของต้นไม้
? What does his last answer show? ;; คำตอบสุดท้ายแสดงให้เห็นอะไร
* His hobby and his family life have come together. ;; งานที่รักกับครอบครัวกลายเป็นเรื่องเดียวกัน
- He plans to stop working soon. ;; เขาจะเลิกทำงานเร็ว ๆ นี้
- He misses his family when he travels. ;; เขาคิดถึงครอบครัวเวลาเดินทาง

@ S 14
= s say ;; The examiner asks about you. ;; ผู้สอบถามเรื่องของคุณ
t 0 30
> m2: Where are you from, and what do you like about living there? ;; คุณมาจากที่ไหน และชอบอะไรในการอยู่ที่นั่นครับ
m I'm from a small town in the north. What I like most is that you can be in the mountains in ten minutes. On the other hand, there isn't much to do in the evenings, so young people tend to move away. ;; ดิฉันมาจากเมืองเล็ก ๆ ทางเหนือค่ะ สิ่งที่ชอบที่สุดคือไปถึงภูเขาได้ในสิบนาที แต่ตอนเย็นไม่ค่อยมีอะไรทำ คนหนุ่มสาวจึงมักย้ายออกไป
> m2: Tell me about a person who has had an influence on your life. ;; เล่าถึงคนที่มีอิทธิพลต่อชีวิตของคุณให้ฟังหน่อยครับ
m That would be my grandmother. She never went to school, but she could fix anything. She taught me that you should always try to solve a problem before you complain about it. ;; คงเป็นคุณยายค่ะ ท่านไม่เคยเรียนหนังสือ แต่ซ่อมได้ทุกอย่าง ท่านสอนว่าควรลองแก้ปัญหาก่อนที่จะบ่น
> m2: How important is it for you to have time on your own? ;; การมีเวลาอยู่คนเดียวสำคัญกับคุณแค่ไหนครับ
m Very important. I work with people all day, so if I don't get at least an hour alone in the evening, I become impatient. ;; สำคัญมากค่ะ ดิฉันทำงานกับคนทั้งวัน ถ้าตอนเย็นไม่ได้อยู่คนเดียวสักชั่วโมง ก็จะใจร้อน
> m2: What do you hope to be doing in three years' time? ;; อีกสามปีคุณหวังว่าจะทำอะไรอยู่ครับ
m If everything goes well, I'll have finished my degree and started my own small business, probably something to do with design. ;; ถ้าทุกอย่างเป็นไปด้วยดี ดิฉันคงเรียนจบและเปิดธุรกิจเล็ก ๆ ของตัวเอง น่าจะเกี่ยวกับการออกแบบค่ะ
= s say ;; Compare the two pictures. Talk for one minute. ;; เปรียบเทียบสองภาพ พูดหนึ่งนาที
t 10 60
p The Bangkok skytrain | A river ferry
> m2: Here are two pictures of people traveling in a city. Compare them, and say why the people might have chosen to travel in these ways. ;; นี่คือภาพการเดินทางในเมืองสองแบบ เปรียบเทียบสองภาพ และบอกว่าทำไมคนจึงเลือกเดินทางแบบนั้นครับ
m Both pictures show public transportation in a big city, but the feeling is completely different. In the first one there is a modern train above the street. It must be fast, and it isn't affected by the traffic, so the passengers are probably on their way to work and don't want to be late. In the second one people are crossing a river by boat. It looks slower, but also more pleasant, since you get some fresh air and a view. Some of them may be tourists, while others might simply live on the other side. If I were in a hurry, I would take the train, but on a free day I'd definitely choose the boat. ;; ทั้งสองภาพเป็นการขนส่งสาธารณะในเมืองใหญ่ แต่ให้ความรู้สึกต่างกันมาก ภาพแรกเป็นรถไฟฟ้าทันสมัยวิ่งเหนือถนน คงเร็วและไม่ต้องเจอรถติด ผู้โดยสารน่าจะกำลังไปทำงานและไม่อยากสาย ส่วนภาพที่สองคนกำลังข้ามแม่น้ำด้วยเรือ ดูช้ากว่าแต่น่าสบายกว่า เพราะได้รับลมและชมวิว บางคนอาจเป็นนักท่องเที่ยว บางคนอาจแค่อยู่อีกฝั่ง ถ้าดิฉันรีบก็จะเลือกรถไฟฟ้า แต่ถ้าเป็นวันหยุดจะเลือกเรือแน่นอนค่ะ
t 0 30
> m2: Which of these would you enjoy more, and why? ;; คุณจะชอบแบบไหนมากกว่ากัน เพราะอะไรครับ
m The boat, without a doubt. I spend enough time underground and in stations, and being on the water always calms me down. ;; เรือแน่นอนค่ะ ดิฉันอยู่ในสถานีมากพอแล้ว และการได้อยู่บนน้ำทำให้ใจสงบ
= s say ;; Talk about the question with the examiner, who plays your partner. ;; คุยเรื่องนี้กับผู้สอบซึ่งเล่นเป็นคู่ของคุณ
t 15 60
> f2: A town wants to get more people to use their free time well. Here are some ideas: a library that is open all night, free sports classes, a community garden, and a stage for local musicians. How might each of these help people? ;; เมืองหนึ่งอยากให้คนใช้เวลาว่างให้เป็นประโยชน์ มีความคิดดังนี้ ห้องสมุดที่เปิดทั้งคืน คลาสกีฬาฟรี สวนชุมชน และเวทีสำหรับนักดนตรีท้องถิ่น แต่ละอย่างจะช่วยคนได้อย่างไรคะ
m Let me start with the library. It would be ideal for students who can't study at home, although it might be expensive to keep it open at night. Sports classes would obviously be good for people's health, and if they're free, everybody can join. What I like about the garden is that old and young people would meet there. A stage might be fun, but it would only be used on weekends, wouldn't it? ;; ขอเริ่มที่ห้องสมุดนะคะ เหมาะมากสำหรับนักเรียนที่อ่านหนังสือที่บ้านไม่ได้ แต่การเปิดทั้งคืนอาจใช้เงินมาก ส่วนคลาสกีฬาดีต่อสุขภาพแน่นอน และถ้าฟรีทุกคนก็เข้าร่วมได้ สิ่งที่ชอบในสวนชุมชนคือคนแก่กับเด็กจะได้เจอกัน ส่วนเวทีก็สนุกดี แต่คงได้ใช้แค่วันหยุดใช่ไหมคะ
t 0 30
> m: I see what you mean, but don't you think music brings more people together than a garden? ;; ผมเข้าใจนะ แต่คุณไม่คิดเหรอว่าดนตรีทำให้คนมารวมกันได้มากกว่าสวน
m It does for one evening, but a garden needs people every day, and that's how friendships start. Having said that, you could put the stage in the garden! ;; ก็จริงค่ะ แต่แค่เย็นเดียว ส่วนสวนต้องมีคนดูแลทุกวัน มิตรภาพก็เริ่มจากตรงนั้น แต่จะว่าไป เราเอาเวทีไปไว้ในสวนก็ได้นะคะ
> f2: Now decide which two ideas would be best for the town. ;; ตอนนี้ช่วยตัดสินใจว่าสองความคิดไหนดีที่สุดสำหรับเมืองนี้คะ
m So how about the sports classes and the garden? They reach the largest number of people, and neither of them costs very much. Are you happy with that? ;; งั้นเลือกคลาสกีฬากับสวนชุมชนดีไหมคะ เพราะเข้าถึงคนได้มากที่สุดและใช้เงินไม่มาก คุณเห็นด้วยไหมคะ
= s say ;; Talk more about the same topic. ;; คุยต่อในเรื่องเดียวกัน
t 0 45
> f2: Some people say that we have more free time than our grandparents, but enjoy it less. What do you think? ;; บางคนบอกว่าเรามีเวลาว่างมากกว่ารุ่นปู่ย่า แต่มีความสุขกับมันน้อยกว่า คุณคิดอย่างไรคะ
m There's some truth in that. We're always reachable, so even when we're free, part of us is still waiting for a message. My grandparents worked harder, but when they stopped, they really stopped. ;; ก็มีส่วนจริงค่ะ เราติดต่อได้ตลอดเวลา แม้จะว่างก็ยังเหมือนรอข้อความอยู่ รุ่นปู่ย่าทำงานหนักกว่า แต่พอหยุดก็หยุดจริง ๆ
> f2: Should children's free time be planned by their parents? ;; พ่อแม่ควรวางแผนเวลาว่างให้ลูกไหมคะ
m Only up to a point. A few activities are fine, but children who are never bored don't learn to invent anything. I think boredom is underrated. ;; ได้บ้างค่ะ มีกิจกรรมบ้างก็ดี แต่เด็กที่ไม่เคยเบื่อเลยจะไม่ได้ฝึกคิดอะไรเอง ดิฉันคิดว่าความเบื่อก็มีประโยชน์
> f2: How might the way we spend our free time change in the future? ;; ในอนาคตวิธีใช้เวลาว่างของเราอาจเปลี่ยนไปอย่างไรคะ
m I imagine that more of it will happen online, and as a result people may start to value things that you can't do on a screen, such as cooking together or growing something. ;; ดิฉันคิดว่าจะอยู่ในโลกออนไลน์มากขึ้น แล้วคนก็อาจจะเริ่มเห็นค่าของสิ่งที่ทำบนหน้าจอไม่ได้ เช่น ทำอาหารด้วยกันหรือปลูกต้นไม้
`;
})(typeof window !== "undefined" ? window : globalThis);
