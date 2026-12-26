/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The B1 practice exam. Its shape follows the public description of an accredited B1 exam (Cambridge B1 Preliminary);
 * every text, question and recording was written for Thai Lab. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.EXAM_TEXT = g.EXAM_TEXT || {}).B1 = `
@ R 45
= r mc ;; Read the five short texts. What does each one say? ;; อ่านข้อความสั้น ๆ ห้าข้อความ แต่ละข้อความหมายความว่าอะไร
~ Kai, the plumber called. He can come on Thursday morning or not until next week. You're at home on Thursday, aren't you? Let him know today, please. Mom ;; ไก่ ช่างประปาโทรมา เขามาได้เช้าวันพฤหัส ไม่อย่างนั้นต้องรอสัปดาห์หน้า วันพฤหัสลูกอยู่บ้านใช่ไหม โทรบอกเขาวันนี้นะ แม่
? Kai's mother wants him to ;; แม่อยากให้ไก่ทำอะไร
* tell the plumber if Thursday is possible. ;; บอกช่างว่าวันพฤหัสมาได้หรือไม่
- repair something before Thursday. ;; ซ่อมของให้เสร็จก่อนวันพฤหัส
- find another plumber for next week. ;; หาช่างคนใหม่สำหรับสัปดาห์หน้า
~ GYM MEMBERS: Lockers must be empty by 10 p.m. each night. Anything left inside will be kept at the front desk for one week only. ;; สมาชิกฟิตเนส กรุณาเก็บของออกจากตู้ก่อนสี่ทุ่มทุกคืน ของที่เหลืออยู่จะเก็บไว้ที่เคาน์เตอร์เพียงหนึ่งสัปดาห์
? What happens to things that people forget? ;; ของที่ลืมไว้จะเป็นอย่างไร
* You have seven days to get them back. ;; มีเวลาเจ็ดวันมารับคืน
- They stay in the locker for a week. ;; อยู่ในตู้ต่ออีกหนึ่งสัปดาห์
- They are thrown away the same night. ;; ถูกทิ้งในคืนนั้นเลย
~ To: Drama club. We've sold more tickets than we expected, so Saturday's show has moved from Room 12 to the main hall. It still starts at 7. Please tell your families! ;; ถึงชมรมละคร เราขายบัตรได้มากกว่าที่คิด การแสดงวันเสาร์จึงย้ายจากห้อง 12 ไปที่หอประชุมใหญ่ เริ่มหนึ่งทุ่มเหมือนเดิม ช่วยบอกครอบครัวด้วยนะ
? Why has the show moved? ;; ทำไมการแสดงต้องย้ายที่
* More people are coming than they thought. ;; คนจะมาดูมากกว่าที่คิดไว้
- The time of the show has changed. ;; เวลาแสดงเปลี่ยนไป
- Room 12 is being repaired. ;; ห้อง 12 กำลังซ่อม
~ This cheese should be eaten within three days of opening. Take it out of the fridge an hour before you serve it for the best taste. ;; นมกล่องนี้เปิดแล้วควรดื่มให้หมดภายในสามวัน แช่เย็นหนึ่งชั่วโมงก่อนดื่มจะอร่อยที่สุด
? The label tells you ;; ฉลากบอกว่า
[en] * when to eat the cheese and how to enjoy it most.
[en] - to keep the cheese out of the fridge once it is open.
[en] - that the cheese is ready to eat after an hour's cooking.
[th] * ควรดื่มภายในกี่วันและดื่มอย่างไรให้อร่อย
[th] - เปิดแล้วไม่ต้องแช่เย็น
[th] - ต้องอุ่นหนึ่งชั่วโมงก่อนดื่ม
~ Hi Fon, thanks for lending me your notes. I've copied everything except page 4. Your little brother has drawn a dinosaur on it! Can we go through it together? Win ;; ฝน ขอบใจที่ให้ยืมสมุดนะ เราลอกหมดแล้วยกเว้นหน้า 4 น้องชายเธอวาดไดโนเสาร์ทับไว้ เรามาดูด้วยกันได้ไหม วิน
? Why is Win writing to Fon? ;; วินเขียนถึงฝนทำไม
* He needs help with something he can't read. ;; มีส่วนที่อ่านไม่ออกและอยากให้ช่วย
- He wants to borrow her notes again. ;; อยากยืมสมุดอีกครั้ง
- He is sorry that he drew on her notes. ;; ขอโทษที่วาดรูปในสมุด

= r match ;; These five people want to take a weekend class. Choose the best class (A to H) for each person. There are three you do not need. ;; คนห้าคนนี้อยากเรียนอะไรในวันหยุด เลือกชั้นเรียน A ถึง H ที่เหมาะกับแต่ละคนที่สุด มีสามข้อที่ไม่ต้องใช้
: Clay and Coffee. Make your own cups and bowls. No experience needed. Classes are small, with six people at most, on Saturday afternoons. Everything is included, and you take your work home after two weeks. ;; ปั้นดินกับกาแฟ ปั้นแก้วและชามเอง ไม่ต้องมีประสบการณ์ ห้องเล็ก ไม่เกินหกคน บ่ายวันเสาร์ รวมอุปกรณ์ทุกอย่าง รับผลงานกลับบ้านหลังจากนั้นสองสัปดาห์
: Early Birds. Walk through the national park with an expert and learn to recognize forty birds. We start at 5 a.m. on Sundays. Bring strong shoes. Children over ten are welcome with an adult. ;; ดูนกตอนเช้า เดินในอุทยานกับผู้เชี่ยวชาญ เรียนรู้จักนกสี่สิบชนิด เริ่มตีห้าวันอาทิตย์ ใส่รองเท้าดี ๆ มา เด็กอายุเกินสิบขวบมากับผู้ใหญ่ได้
: Phone Photographer. You don't need an expensive camera! Learn to take and edit better pictures with your phone. Four Sunday evenings online, so you can join from anywhere. ;; ถ่ายรูปด้วยมือถือ ไม่ต้องมีกล้องแพง เรียนถ่ายและแต่งรูปให้สวยด้วยโทรศัพท์ เรียนออนไลน์เย็นวันอาทิตย์สี่ครั้ง เรียนจากที่ไหนก็ได้
: Speak Up! Do you get nervous when you have to talk in front of people? In this one-day course for working adults you will give three short talks and get advice after each one. ;; กล้าพูด ตื่นเต้นเวลาต้องพูดต่อหน้าคนมาก ๆ ไหม คอร์สหนึ่งวันสำหรับคนทำงาน คุณจะได้พูดสั้น ๆ สามครั้ง และได้คำแนะนำทุกครั้ง
: Market to Table. Meet our cook at the morning market, choose the food, then prepare five dishes and eat them together. Vegetarian group on Sundays. ;; จากตลาดถึงโต๊ะ เจอเชฟที่ตลาดเช้า เลือกซื้อของ แล้วทำอาหารห้าอย่างกินด้วยกัน วันอาทิตย์มีกลุ่มมังสวิรัติ
: Fix It Yourself. Don't throw it away! Bring a broken lamp, chair or bicycle and our team will show you how to repair it. Free, every Saturday morning. ;; ซ่อมเองได้ อย่าเพิ่งทิ้ง เอาโคมไฟ เก้าอี้ หรือจักรยานที่เสียมา ทีมของเราจะสอนวิธีซ่อม เรียนฟรี ทุกเช้าวันเสาร์
: Deep Water. Learn to dive in three weekends, first in the pool and then in the sea. You must be able to swim 200 meters. You get an international card at the end. ;; ดำน้ำลึก เรียนดำน้ำสามวันหยุด เริ่มในสระแล้วไปทะเล ต้องว่ายน้ำได้ 200 เมตร เรียนจบได้บัตรที่ใช้ได้ทั่วโลก
: Guitar for Groups. Already know a few songs? Play with four other people, and give a small concert in our café at the end of the month. Friday nights and Saturday nights. ;; กีตาร์วง เล่นได้สองสามเพลงแล้วใช่ไหม มาเล่นกับเพื่อนอีกสี่คน แล้วแสดงเล็ก ๆ ในร้านกาแฟของเราตอนสิ้นเดือน คืนวันศุกร์และวันเสาร์
? Mali has just been made a manager. She has to present her team's results every month, and it frightens her. She only has one free day. ;; มะลิเพิ่งได้เป็นหัวหน้า เธอต้องเสนอผลงานของทีมทุกเดือนและเธอกลัวมาก เธอว่างแค่วันเดียว
* D
? Oat loves nature and wants to do something with his twelve-year-old daughter. They both wake up early. ;; โอ๊ตรักธรรมชาติและอยากทำอะไรกับลูกสาวอายุสิบสอง ทั้งสองคนตื่นเช้า
* B
? Jane doesn't eat meat. She has learned to cook from videos, but now she would like to meet people and learn how to buy good vegetables. ;; เจนไม่กินเนื้อสัตว์ เธอเรียนทำอาหารจากวิดีโอ แต่ตอนนี้อยากเจอคนและอยากรู้วิธีเลือกซื้อผักดี ๆ
* E
? Pong has little money at the moment. His bicycle has not worked since last month and a new one is too expensive. ;; ช่วงนี้ป้องมีเงินน้อย จักรยานของเขาเสียตั้งแต่เดือนที่แล้ว คันใหม่ก็แพงเกินไป
* F
? Nok often travels for work, so she can't always be in the same place. She wants the pictures from her trips to look better. ;; นกเดินทางไปทำงานบ่อย จึงไม่ได้อยู่ที่เดิมทุกสัปดาห์ เธออยากให้รูปจากการเดินทางสวยขึ้น
* C

= r mc ;; Read the text and choose the best answer. ;; อ่านเรื่องนี้แล้วเลือกคำตอบที่ดีที่สุด
# The last boat maker ;; ช่างต่อเรือคนสุดท้าย
| When I was twenty-six, I had a good job in an office in the city. My friends were surprised when I told them that I was going back to my grandfather's village to build wooden boats. Some of them laughed. My parents did not laugh, but they did not speak to me for a week. ;; ตอนอายุยี่สิบหก ผมมีงานดีในสำนักงานในเมือง เพื่อน ๆ แปลกใจเมื่อผมบอกว่าจะกลับไปต่อเรือไม้ที่หมู่บ้านของปู่ บางคนหัวเราะ พ่อแม่ไม่ได้หัวเราะ แต่ไม่พูดกับผมหนึ่งสัปดาห์
| My grandfather was the last boat maker in the village. Fifty years ago there were eleven. Then people started to buy plastic boats, which are cheaper and need less work. My grandfather never complained about this. "Plastic is fine," he used to say, "but nobody ever fell in love with a plastic boat." ;; ปู่เป็นช่างต่อเรือคนสุดท้ายในหมู่บ้าน ห้าสิบปีก่อนมีสิบเอ็ดคน แล้วคนก็เริ่มซื้อเรือพลาสติก ซึ่งถูกกว่าและดูแลง่ายกว่า ปู่ไม่เคยบ่นเรื่องนี้ ปู่ชอบพูดว่า "เรือพลาสติกก็ดี แต่ไม่เคยมีใครรักเรือพลาสติกหรอก"
| The first year was terrible. I cut my hands, I cut the wood too short, and I slept badly because my back hurt. My grandfather did not say much. When I made a mistake, he just gave me another piece of wood. I thought that he was disappointed. Later he told me that he had made the same mistakes, and that nobody had told him so. ;; ปีแรกแย่มาก ผมตัดมือตัวเอง ตัดไม้สั้นเกินไป และนอนไม่ค่อยหลับเพราะปวดหลัง ปู่ไม่ค่อยพูด เวลาผมทำผิด ปู่แค่ส่งไม้ชิ้นใหม่ให้ ผมคิดว่าปู่ผิดหวัง ต่อมาปู่บอกว่าปู่ก็เคยทำผิดแบบเดียวกัน และตอนนั้นไม่มีใครบอกปู่แบบนี้
| Now I have been here for six years. My grandfather is too old to work, but he sits in the shade and watches. We sell only five or six boats a year, mostly to hotels. It is not enough, so on weekends I teach visitors to make small model boats. At first I felt ashamed of this, because it was not "real" work. Then a girl of nine wrote to me. She said that she wanted to be a boat maker too. ;; ตอนนี้ผมอยู่ที่นี่มาหกปีแล้ว ปู่แก่เกินกว่าจะทำงาน แต่ยังนั่งดูอยู่ในร่ม เราขายเรือได้แค่ปีละห้าหกลำ ส่วนใหญ่ขายให้โรงแรม รายได้ไม่พอ วันเสาร์อาทิตย์ผมจึงสอนนักท่องเที่ยวทำเรือจำลองลำเล็ก ๆ ตอนแรกผมรู้สึกอาย เพราะคิดว่าไม่ใช่งาน "จริง" แล้ววันหนึ่งเด็กผู้หญิงอายุเก้าขวบเขียนจดหมายมา เธอบอกว่าเธอก็อยากเป็นช่างต่อเรือ
| People ask me if I miss the city. I miss my friends, and I miss being able to buy a pizza at midnight. But I don't miss looking at the clock. Here I stop when the light goes. ;; คนชอบถามว่าผมคิดถึงเมืองไหม ผมคิดถึงเพื่อน และคิดถึงการซื้อพิซซ่าตอนเที่ยงคืน แต่ผมไม่คิดถึงการนั่งดูนาฬิกา ที่นี่ผมหยุดงานเมื่อแสงหมด
? How did the writer's parents feel about his plan? ;; พ่อแม่ของผู้เขียนรู้สึกอย่างไรกับแผนของเขา
* They were not happy about it. ;; ไม่พอใจ
- They thought it was funny. ;; คิดว่าตลก
- They had expected it. ;; คิดไว้อยู่แล้ว
- They wanted to come with him. ;; อยากไปด้วย
? What did the grandfather think about plastic boats? ;; ปู่คิดอย่างไรกับเรือพลาสติก
* They are useful, but people don't care about them in the same way. ;; ใช้ได้ดี แต่คนไม่ได้รักเหมือนเรือไม้
- They are dangerous and should not be sold. ;; อันตรายและไม่ควรขาย
- They are harder to look after than wooden boats. ;; ดูแลยากกว่าเรือไม้
- They were the reason he became angry with his neighbors. ;; ทำให้ปู่โกรธเพื่อนบ้าน
? When the writer made mistakes, his grandfather ;; เวลาผู้เขียนทำผิด ปู่ทำอย่างไร
* let him try again without saying much. ;; ให้ลองใหม่โดยไม่พูดมาก
- told him that everyone makes mistakes. ;; บอกทันทีว่าใคร ๆ ก็ทำผิดได้
- finished the work himself. ;; ทำงานนั้นให้เสร็จเอง
- said that he was disappointed. ;; บอกว่าผิดหวัง
? Why did the writer change his mind about teaching visitors? ;; ทำไมผู้เขียนจึงเปลี่ยนความคิดเรื่องการสอนนักท่องเที่ยว
* It made a child interested in his work. ;; เพราะทำให้เด็กคนหนึ่งสนใจงานนี้
- It earned more money than he had hoped. ;; เพราะได้เงินมากกว่าที่คิด
- The hotels asked him to do it. ;; เพราะโรงแรมขอให้ทำ
- His grandfather enjoyed it. ;; เพราะปู่ชอบ
? What would the writer say about his life now? ;; ผู้เขียนน่าจะพูดถึงชีวิตตอนนี้ว่าอย่างไร
* "I earn less and I miss some things, but my time belongs to me." ;; "รายได้น้อยลงและคิดถึงบางอย่าง แต่เวลาเป็นของผมเอง"
- "I should have stayed in the city with my friends." ;; "ผมน่าจะอยู่ในเมืองกับเพื่อนต่อไป"
- "Building boats has made me rich, as I always knew it would." ;; "การต่อเรือทำให้ผมรวยอย่างที่คิดไว้"
- "I am waiting for the right moment to find another job." ;; "ผมกำลังรอเวลาหางานใหม่"

= r match ;; Five sentences are missing from the text. Choose the sentence (A to H) that fits each gap. There are three you do not need. ;; มีห้าประโยคหายไปจากเรื่องนี้ เลือกประโยค A ถึง H ที่เหมาะกับแต่ละช่อง มีสามประโยคที่ไม่ต้องใช้
# A week without my phone ;; หนึ่งสัปดาห์โดยไม่มีโทรศัพท์
| Last month I decided to live without my phone for a week. I gave it to my neighbor and asked her not to give it back to me. (1) The first morning I was late for work, because my phone is also my alarm clock. ;; เดือนที่แล้วฉันตัดสินใจอยู่โดยไม่มีโทรศัพท์หนึ่งสัปดาห์ ฉันเอาโทรศัพท์ไปฝากเพื่อนบ้านและขอไม่ให้เธอคืนให้ (1) เช้าวันแรกฉันไปทำงานสาย เพราะโทรศัพท์เป็นนาฬิกาปลุกของฉันด้วย
| On the bus I didn't know what to do with my hands. Everyone around me was looking at a screen. (2) I saw a small park that I had never noticed before, although I had passed it every day for two years. ;; บนรถเมล์ฉันไม่รู้จะเอามือไปทำอะไร ทุกคนรอบตัวมองหน้าจอ (2) ฉันเห็นสวนเล็ก ๆ ที่ไม่เคยสังเกตมาก่อน ทั้งที่ผ่านทุกวันมาสองปี
| The hardest part was meeting friends. We had planned to eat together on Wednesday, but the restaurant was closed. (3) In the end I went home and ate noodles alone. ;; เรื่องยากที่สุดคือการนัดเพื่อน เรานัดกินข้าวกันวันพุธ แต่ร้านปิด (3) สุดท้ายฉันก็กลับบ้านไปกินก๋วยเตี๋ยวคนเดียว
| By Friday something had changed. I was sleeping better, and I had finished two books. (4) When my neighbor brought the phone back on Sunday, there were 214 messages. (5) The others could wait, and most of them were not even for me. ;; พอถึงวันศุกร์ บางอย่างก็เปลี่ยนไป ฉันนอนหลับดีขึ้น และอ่านหนังสือจบสองเล่ม (4) เมื่อเพื่อนบ้านเอาโทรศัพท์มาคืนวันอาทิตย์ มีข้อความ 214 ข้อความ (5) ที่เหลือรอได้ และส่วนใหญ่ไม่ได้ส่งถึงฉันด้วยซ้ำ
: So I looked out of the window instead. ;; ฉันจึงมองออกไปนอกหน้าต่างแทน
: I even remembered three phone numbers. ;; ฉันยังจำเบอร์โทรศัพท์ได้ตั้งสามเบอร์
: She laughed and said I would be back in an hour. ;; เธอหัวเราะและบอกว่าอีกหนึ่งชั่วโมงฉันก็คงกลับมา
: Only two of them were important. ;; มีแค่สองข้อความที่สำคัญ
: I bought a new one the next day. ;; วันต่อมาฉันก็ซื้อเครื่องใหม่
: They had all moved to another place, but I couldn't know that. ;; ทุกคนย้ายไปร้านอื่นแล้ว แต่ฉันไม่มีทางรู้
: The food there was better than I expected. ;; อาหารที่นั่นอร่อยกว่าที่คิด
: That is why I never take the bus. ;; นั่นคือเหตุผลที่ฉันไม่เคยนั่งรถเมล์
? (1)
* C
? (2)
* A
? (3)
* F
? (4)
* B
? (5)
* D

= r mc ;; Read the text and choose the best word for each gap. ;; อ่านเรื่องนี้แล้วเลือกคำที่ดีที่สุดสำหรับแต่ละช่อง
# Why we yawn ;; ทำไมคนเราหาว
[en] | Everybody yawns, and nobody is completely sure why. People used to think that we yawn because we need more air, but experiments have (1) that this is not true. Many scientists now (2) that a yawn helps to cool the brain. This would explain why we yawn when we are tired, as the brain is slightly warmer (3). What everyone knows is that yawning is easy to (4) from other people. If you see someone yawn, you will (5) do the same within five minutes. You may even be yawning now, just because you are reading (6) it!
[th] | ทุกคนหาว แต่ไม่มีใครแน่ใจว่าทำไม เมื่อก่อนคนคิดว่าเราหาวเพราะต้องการอากาศมากขึ้น แต่การทดลอง (1) ให้เห็นว่าไม่จริง ตอนนี้นักวิทยาศาสตร์หลายคน (2) ว่าการหาวช่วยให้สมองเย็นลง ซึ่งอาจเป็น (3) ที่เราหาวตอนเหนื่อย สิ่งที่ทุกคนรู้คือการหาว (4) กันได้ง่ายมาก ถ้าคุณเห็นคนอื่นหาว คุณก็ (5) จะหาวตามภายในห้านาที ตอนนี้คุณอาจกำลังหาวอยู่ก็ได้ เพียงเพราะกำลังอ่าน (6) เรื่องนี้
? (1)
[en] * shown
[en] - looked
[en] - seen
[en] - told
[th] * แสดง
[th] - มอง
[th] - เล่น
[th] - บอกลา
? (2)
[en] * believe
[en] - want
[en] - agree to
[en] - explain to
[th] * เชื่อ
[th] - สั่ง
[th] - ถาม
[th] - ลืม
? (3)
[en] * then
[en] - so
[en] - there
[en] - already
[th] * เหตุผล
[th] - ผลไม้
[th] - ปัญหา
[th] - คำตอบผิด
? (4)
[en] * catch
[en] - keep
[en] - bring
[en] - hold
[th] * ติดต่อ
[th] - ติดตั้ง
[th] - ตัดสิน
[th] - ต่อรอง
? (5)
[en] * probably
[en] - hardly
[en] - carefully
[en] - lately
[th] * มัก
[th] - ไม่เคย
[th] - เพิ่ง
[th] - ห้าม
? (6)
[en] * about
[en] - for
[en] - with
[en] - at
[th] * เกี่ยวกับ
[th] - สำหรับ
[th] - พร้อมกับ
[th] - ระหว่าง

= r gap ;; Read the text. Write ONE word in each gap. ;; อ่านข้อความ เติมคำเดียวในแต่ละช่อง
# My first job ;; งานแรกของฉัน
[en] | I got my first job (1) I was sixteen. My uncle has a small bookshop, and he asked me to help him (2) Saturdays. I didn't earn (3) money, but I loved it. The shop was usually quiet, so I had time to read. One day a woman came in who (4) looking for a book from her childhood. She didn't know the name of the book or (5) had written it. She only remembered a blue cover with a horse on it. I looked everywhere, and after an hour I found it. She was so happy (6) she started to cry.
[th] | ฉันได้งานแรก (1) อายุสิบหก ลุงของฉันมีร้านหนังสือเล็ก ๆ และขอให้ฉันไปช่วย (2) วันเสาร์ ฉันได้เงินไม่ (3) แต่ฉันรักงานนี้มาก ร้านมักจะเงียบ ฉันจึงมี (4) อ่านหนังสือ วันหนึ่งมีผู้หญิงคนหนึ่งมาหาหนังสือที่เคยอ่านตอนเด็ก เธอจำชื่อหนังสือไม่ได้ และไม่รู้ว่า (5) เป็นคนเขียน จำได้แค่ปกสีฟ้ามีรูปม้า ฉันหาทุกที่ หนึ่งชั่วโมงต่อมาก็เจอ เธอดีใจ (6) ร้องไห้
? (1)
[en] + when
[th] + ตอน / เมื่อ
? (2)
[en] + on
[th] + ทุก / ใน / ตอน
? (3)
[en] + much
[th] + มาก / เยอะ
? (4)
[en] + was
[th] + เวลา
? (5)
[en] + who
[th] + ใคร
? (6)
[en] + that
[th] + จน / จนถึงกับ / มากจน

@ W 45
= w write 100 ;; You must answer this question. Write about 100 words. ;; ทุกคนต้องทำข้อนี้ เขียนประมาณ 100 คำ
~ Hi! Great news: I'm coming to your city for a week in December! Where should I stay, in the center or somewhere quieter? I'd love to do one thing that tourists don't usually do. Any ideas? Also, my brother may come with me. He is 10. Is that okay? Write soon! Robin ;; สวัสดี มีข่าวดี เดือนธันวาคมเราจะไปเที่ยวเมืองของเธอหนึ่งสัปดาห์ เราควรพักที่ไหนดี กลางเมืองหรือที่เงียบ ๆ หน่อย เราอยากทำอะไรสักอย่างที่นักท่องเที่ยวไม่ค่อยทำ มีอะไรแนะนำไหม แล้วน้องชายอาจจะไปด้วย น้องอายุ 10 ขวบ ไปได้ไหม ตอบเร็ว ๆ นะ โรบิน
? Read the email from your friend Robin. Write your answer, using all the notes. ;; อ่านอีเมลจากเพื่อนชื่อโรบิน เขียนตอบโดยใช้ทุกข้อด้านล่าง
. say that you are happy ;; บอกว่าดีใจ
. say where to stay, and why ;; บอกว่าควรพักที่ไหน เพราะอะไร
. suggest something unusual to do ;; แนะนำกิจกรรมที่ไม่ธรรมดา
. answer the question about the brother ;; ตอบเรื่องน้องชาย
m Hi Robin! That's wonderful news. I can't wait to see you! I think you should stay near the river, not in the center. It's quieter there, and there are some small hotels that aren't too expensive. You can take a boat into the city in twenty minutes. If you want to do something different, we could go to the flower market at four in the morning. It's cold and dark, but it is beautiful, and there are hardly any tourists. Of course your brother can come! My cousin is the same age, so they can play together. Does he like spicy food? Tell me when your plane arrives, and I'll pick you up. See you soon, Nan ;; สวัสดีโรบิน ดีใจมากเลย อยากเจอเร็ว ๆ เราว่าเธอควรพักใกล้แม่น้ำ ไม่ใช่กลางเมือง เพราะเงียบกว่า และมีโรงแรมเล็ก ๆ ที่ไม่แพงมาก นั่งเรือเข้าเมืองแค่ยี่สิบนาที ถ้าอยากทำอะไรที่ไม่เหมือนคนอื่น เราไปตลาดดอกไม้ตอนตีสี่กันไหม อากาศเย็นและมืด แต่สวยมาก และแทบไม่มีนักท่องเที่ยวเลย ส่วนน้องชายมาได้แน่นอน ลูกพี่ลูกน้องของเราอายุเท่ากัน เล่นด้วยกันได้ น้องกินเผ็ดได้ไหม บอกเราด้วยว่าเครื่องบินถึงกี่โมง เราจะไปรับ แล้วเจอกันนะ แนน
= w write 100 ;; Choose ONE of these. Write about 100 words. ;; เลือกทำข้อเดียว เขียนประมาณ 100 คำ
? Write one of these texts. ;; เขียนข้อความหนึ่งแบบต่อไปนี้
o Story. Your story must begin with this sentence: "When I opened the door, there was a small dog sitting outside." ;; เรื่องสั้น เริ่มเรื่องด้วยประโยคนี้ "เมื่อฉันเปิดประตู มีหมาตัวเล็กนั่งอยู่ข้างนอก"
o Article. A magazine asks: "What is the best way to relax after a busy day? Do people today have enough time to relax?" Write the article. ;; บทความ นิตยสารถามว่า "หลังวันที่ยุ่ง วิธีพักผ่อนที่ดีที่สุดคืออะไร คนสมัยนี้มีเวลาพักผ่อนพอไหม" เขียนบทความตอบ
. give reasons or details ;; ให้เหตุผลหรือรายละเอียด
. link your ideas or events ;; เชื่อมความคิดหรือเหตุการณ์
. finish well ;; จบให้ดี
m When I opened the door, there was a small dog sitting outside. It was raining, and he was wet and shaking. I had never seen him before. I gave him some water and an old towel, and he fell asleep in my kitchen. The next morning I walked through the whole neighborhood and asked everyone, but nobody knew him. Then I saw a photo on a wall near the school. It was the same dog! I called the number, and a boy answered. Ten minutes later he was at my door with his father. The boy was crying because he was so happy. Now they visit me every Sunday, and the dog still sleeps in my kitchen. ;; เมื่อฉันเปิดประตู มีหมาตัวเล็กนั่งอยู่ข้างนอก ฝนกำลังตก มันเปียกและตัวสั่น ฉันไม่เคยเห็นมันมาก่อน ฉันให้น้ำและผ้าเช็ดตัวเก่า แล้วมันก็หลับในครัว เช้าวันต่อมา ฉันเดินถามทุกคนแถวบ้าน แต่ไม่มีใครรู้จักมัน แล้วฉันก็เห็นรูปบนกำแพงใกล้โรงเรียน เป็นหมาตัวเดียวกัน ฉันโทรไปตามเบอร์นั้น เด็กผู้ชายคนหนึ่งรับสาย สิบนาทีต่อมาเขามาที่บ้านกับพ่อ เขาร้องไห้เพราะดีใจมาก ตอนนี้เขามาหาฉันทุกวันอาทิตย์ และหมาตัวนั้นก็ยังชอบนอนในครัวของฉัน

@ L 30
= l mc ;; You will hear seven short recordings. Choose the right picture. ;; คุณจะได้ยินเสียงสั้น ๆ เจ็ดเรื่อง เลือกภาพที่ถูกต้อง
> f: Did you find anything for the kitchen? You said we needed new glasses. ;; หาของเข้าครัวได้ไหมคะ คุณบอกว่าเราต้องซื้อแก้วใหม่
> m: They only had expensive ones. But I saw this pan, and it was half price, so I couldn't say no. ;; มีแต่ของแพงครับ แต่ผมเห็นกระทะใบนี้ลดครึ่งราคา เลยอดซื้อไม่ได้
> f: As long as it isn't another knife! ;; ดีนะคะที่ไม่ใช่มีดอีก
? What did the man buy? ;; ผู้ชายซื้ออะไร
* 🍳
- 🥛
- 🔪
> m2: And now the weather. After a wet and windy night, the rain will stop before breakfast. It stays cloudy in the morning, but this afternoon we can all look forward to some sunshine. ;; ต่อไปเป็นข่าวอากาศครับ เมื่อคืนมีฝนและลมแรง ฝนจะหยุดก่อนเช้า ตอนเช้ายังมีเมฆมาก แต่บ่ายนี้ทุกคนจะได้เห็นแสงแดดครับ
? What will the weather be like in the afternoon? ;; ตอนบ่ายอากาศจะเป็นอย่างไร
* ☀️
- 🌧️
- ☁️
> f2: I'd like to send this to my son in Australia. How long will it take? ;; อยากส่งของไปให้ลูกชายที่ออสเตรเลียค่ะ ใช้เวลากี่วันคะ
> m: By ship it's two months. By plane it's a week, but for a box this size, that's not cheap. ;; ทางเรือสองเดือนครับ ทางเครื่องบินหนึ่งสัปดาห์ แต่กล่องขนาดนี้ราคาไม่ถูกครับ
> f2: His birthday is in ten days, so I have no choice. ;; อีกสิบวันเป็นวันเกิดเขา ก็คงไม่มีทางเลือกค่ะ
? How will the woman send the box? ;; ผู้หญิงจะส่งกล่องทางไหน
* ✈️
- 🚢
- 🚚
> m: What did the doctor say about your arm? ;; หมอว่ายังไงเรื่องแขนครับ
> f: The arm is fine. He was more worried about my knee, so I can't run for a month. He says I should swim. ;; แขนไม่เป็นไรค่ะ หมอห่วงเรื่องเข่ามากกว่า เลยวิ่งไม่ได้หนึ่งเดือน หมอบอกให้ว่ายน้ำแทน
? What should the woman do for exercise? ;; ผู้หญิงควรออกกำลังกายแบบไหน
* 🏊
- 🏃
- 🏋️
> f: Excuse me, is this seat free? ;; ขอโทษค่ะ ที่นั่งตรงนี้ว่างไหมคะ
> m2: Sorry, my wife is sitting here. She's just gone to get some coffee. But that one by the window is free. ;; ขอโทษครับ ภรรยาผมนั่งอยู่ เขาไปซื้อกาแฟ แต่ที่ริมหน้าต่างว่างครับ
> f: Oh, even better. I love looking at the sea. ;; ดีเลยค่ะ ฉันชอบดูทะเล
? What can the woman see from her seat? ;; จากที่นั่งผู้หญิงจะเห็นอะไร
* 🌊
- ⛰️
- 🏙️
> f2: This is your captain speaking. We have started our journey to the island a little late because of a problem with a passenger's car, but we should arrive on time. The restaurant is on deck two. ;; สวัสดีค่ะ นี่คือกัปตัน เราออกเดินทางไปเกาะช้าเล็กน้อย เพราะรถของผู้โดยสารมีปัญหา แต่เราจะไปถึงตรงเวลา ร้านอาหารอยู่ชั้นสองของเรือค่ะ
? Where are the passengers? ;; ผู้โดยสารอยู่ที่ไหน
* ⛴️
- 🚌
- ✈️
> m: Is it your turn to look after grandma's animals? ;; ถึงตาเธอดูแลสัตว์ของยายแล้วเหรอ
> f: Yes, all weekend. The cat is easy, and I love the birds. But the goat ate my homework! ;; ใช่ ตลอดวันหยุดเลย แมวดูแลง่าย นกฉันก็ชอบ แต่แพะกินการบ้านของฉัน
? Which animal caused a problem? ;; สัตว์ตัวไหนสร้างปัญหา
* 🐐
- 🐈
- 🐦

= l mc ;; You will hear six short conversations. Choose the best answer. ;; คุณจะได้ยินบทสนทนาสั้น ๆ หกบท เลือกคำตอบที่ดีที่สุด
> f: So how's the new apartment? ;; ห้องใหม่เป็นยังไงบ้างคะ
> m: I thought the noise from the street would drive me crazy, but I don't even hear it now. What I can't get used to is the kitchen. There's no room to put anything! ;; ผมคิดว่าเสียงถนนจะทำให้เป็นบ้า แต่ตอนนี้ไม่ได้ยินแล้วครับ ที่ยังไม่ชินคือครัว ไม่มีที่วางของเลย
? What does the man not like about his apartment? ;; ผู้ชายไม่ชอบอะไรในห้องใหม่
* The kitchen is too small. ;; ครัวเล็กเกินไป
- It is too noisy. ;; เสียงดังเกินไป
- It is too far from the street. ;; อยู่ไกลถนน
> m2: You were great in the show last night! ;; เมื่อคืนคุณแสดงเก่งมากเลยครับ
> f2: Really? I forgot two whole lines. Didn't you notice? ;; จริงเหรอคะ ฉันลืมบทสองประโยคเลย คุณไม่เห็นเหรอ
> m2: Nobody did. You just smiled, and we thought it was part of the play. ;; ไม่มีใครเห็นหรอกครับ คุณแค่ยิ้ม เราเลยคิดว่าเป็นส่วนหนึ่งของเรื่อง
? What do we learn about the woman's show? ;; เรารู้อะไรเกี่ยวกับการแสดงของผู้หญิง
* She made a mistake that people did not see. ;; เธอทำผิดแต่ไม่มีใครรู้
- She laughed at the wrong moment. ;; เธอหัวเราะผิดเวลา
- She had only two lines to say. ;; เธอมีบทพูดแค่สองประโยค
> f: Are you really going to walk to work every day? It's an hour! ;; จะเดินไปทำงานทุกวันจริงเหรอ ตั้งหนึ่งชั่วโมงนะ
> m: In the car it's fifty minutes, because of the traffic. And I don't have to pay for parking. My doctor will be happy too, but honestly, I'm doing it for my wallet. ;; ขับรถก็ห้าสิบนาทีเพราะรถติด แล้วก็ไม่ต้องจ่ายค่าที่จอดรถ หมอคงดีใจด้วย แต่จริง ๆ ผมทำเพื่อกระเป๋าเงิน
? What is the man's main reason for walking? ;; เหตุผลหลักที่ผู้ชายเดินไปทำงานคืออะไร
* to save money ;; ประหยัดเงิน
- to save time ;; ประหยัดเวลา
- to get healthier ;; ให้สุขภาพดี
> f2: Did you like the book I gave you? ;; ชอบหนังสือที่ฉันให้ไหมคะ
> m: The beginning was so slow that I almost gave up. But then I read the last hundred pages in one night. ;; ตอนต้นเรื่องช้ามากจนเกือบเลิกอ่านครับ แต่ร้อยหน้าสุดท้ายผมอ่านจบในคืนเดียว
? What did the man think of the book? ;; ผู้ชายคิดอย่างไรกับหนังสือ
* It got better toward the end. ;; ยิ่งใกล้จบยิ่งสนุก
- It was too long. ;; ยาวเกินไป
- It had a disappointing end. ;; ตอนจบน่าผิดหวัง
> m2: Should we invite the new neighbors to dinner? ;; ชวนเพื่อนบ้านใหม่มากินข้าวกันไหมครับ
> f: I'd love to, but let them unpack first. They only moved in yesterday. Let's take them some fruit, and ask them next week. ;; ดีค่ะ แต่ให้เขาจัดของก่อนนะ เพิ่งย้ายมาเมื่อวานเอง เอาผลไม้ไปให้ก่อน แล้วค่อยชวนสัปดาห์หน้า
? What does the woman suggest? ;; ผู้หญิงเสนอว่าอย่างไร
* waiting a few days before the dinner ;; รอสักหน่อยก่อนชวนมากินข้าว
- helping the neighbors to unpack ;; ไปช่วยเพื่อนบ้านจัดของ
- having fruit instead of dinner ;; กินผลไม้แทนข้าวเย็น
> f2: You look tired. Is it the baby? ;; ดูเหนื่อยนะคะ เพราะลูกหรือเปล่า
> m2: No, he sleeps like an angel. It's my sister. She's staying with us, and she talks on the phone until two in the morning! ;; ไม่ใช่ครับ ลูกหลับดีมาก น้องสาวต่างหาก เขามาพักด้วย แล้วคุยโทรศัพท์ถึงตีสองทุกคืน
? Why is the man tired? ;; ทำไมผู้ชายถึงเหนื่อย
* Someone in the house is noisy at night. ;; มีคนในบ้านเสียงดังตอนกลางคืน
- His baby does not sleep. ;; ลูกไม่ยอมนอน
- He works until late. ;; เขาทำงานดึก

= l gap ;; You will hear a man talking to volunteers at an animal hospital. Write one or two words, or a number, in each gap. ;; คุณจะได้ยินผู้ชายพูดกับอาสาสมัครที่โรงพยาบาลสัตว์ เติมหนึ่งหรือสองคำ หรือตัวเลขในแต่ละช่อง
# Elephant hospital ;; โรงพยาบาลช้าง
>> m: Good morning, and welcome to the elephant hospital. Thank you for giving us a week of your time. ;; สวัสดีครับ ยินดีต้อนรับสู่โรงพยาบาลช้าง ขอบคุณที่มาช่วยเราหนึ่งสัปดาห์
>> m: This hospital was opened in nineteen ninety-three. It was the first of its kind in the world. ;; โรงพยาบาลนี้เปิดเมื่อสามสิบกว่าปีก่อน เป็นโรงพยาบาลช้างแห่งแรกในโลก
>> m: At the moment we are looking after six elephants. The youngest is only two years old. She hurt her foot in the forest. ;; ตอนนี้เราดูแลช้างหกเชือก ตัวที่เล็กที่สุดอายุแค่สองปี เธอเจ็บเท้ามาจากในป่า
>> m: Your day will start at six thirty with breakfast. Not yours, theirs! Each elephant eats about two hundred kilos of food a day. ;; งานของคุณเริ่มหกโมงครึ่ง เริ่มจากอาหารเช้า ไม่ใช่ของคุณนะครับ ของช้าง ช้างหนึ่งเชือกกินอาหารวันละประมาณสองร้อยกิโล
>> m: Most of it is grass, but they also get bananas. We hide their medicine inside the bananas, because they don't like the taste. ;; ส่วนใหญ่เป็นหญ้า แต่เราให้กล้วยด้วย เราซ่อนยาไว้ในกล้วย เพราะช้างไม่ชอบรสยา
>> m: After that we walk with them to the river for their bath. This is what visitors enjoy most, but please be careful. Never stand behind an elephant. ;; หลังจากนั้นเราเดินพาช้างไปอาบน้ำที่แม่น้ำ นักท่องเที่ยวชอบตรงนี้มากที่สุด แต่ระวังด้วยนะครับ อย่ายืนข้างหลังช้าง
>> m: In the afternoon it is too hot to work outside, so you will help in the office, or paint the new wall. ;; ตอนบ่ายร้อนเกินกว่าจะทำงานข้างนอก คุณจะช่วยงานในสำนักงาน หรือทาสีกำแพงใหม่
>> m: One last thing. You can take as many photos as you like, but please don't use a flash. It frightens them. ;; เรื่องสุดท้ายครับ ถ่ายรูปได้มากเท่าที่ต้องการ แต่อย่าใช้แฟลช เพราะช้างจะตกใจ
? Number of elephants there now: ___ ;; ตอนนี้มีช้าง ___ เชือก
+ 6 / six ;; 6 / หก
? The youngest elephant has a problem with her ___ ;; ช้างตัวที่เล็กที่สุดเจ็บ___
+ foot ;; เท้า
? Work begins at: ___ ;; เริ่มงานเวลา ___
+ 6:30 / 6.30 / 630 / six thirty / half past six ;; 6:30 / 6.30 / 630 / หกโมงครึ่ง
? The medicine is put inside ___ ;; ซ่อนยาไว้ใน___
+ bananas / banana / the bananas ;; กล้วย
? Never stand ___ an elephant ;; อย่ายืน___ช้าง
+ behind ;; ข้างหลัง / หลัง / ด้านหลัง
? When you take photos, do not use a ___ ;; เวลาถ่ายรูป ห้ามใช้___
+ flash ;; แฟลช

= l mc ;; You will hear an interview with a young woman, Dao, who opened a restaurant on a train. Choose the best answer. ;; คุณจะได้ยินการสัมภาษณ์ผู้หญิงชื่อดาวที่เปิดร้านอาหารในตู้รถไฟ เลือกคำตอบที่ดีที่สุด
>> m: Today I'm talking to Dao, who has opened a restaurant in an old train. Dao, where did the idea come from? ;; วันนี้ผมคุยกับคุณดาว ผู้เปิดร้านอาหารในตู้รถไฟเก่า คุณดาวครับ ได้ความคิดนี้มาจากไหน
>> f: People think that my family worked on the railroad, but no. I was studying design, and we had to find a new use for something old. Everyone else chose bottles or clothes. ;; คนชอบคิดว่าครอบครัวฉันทำงานรถไฟ แต่ไม่ใช่ค่ะ ตอนนั้นฉันเรียนออกแบบ อาจารย์ให้หาวิธีใช้ของเก่าแบบใหม่ คนอื่นเลือกขวดหรือเสื้อผ้ากันหมด
>> m: And you chose a train! Was it difficult to get one? ;; แต่คุณเลือกรถไฟ หายากไหมครับ
>> f: Getting it was easy. It was standing in a field, and the owner was happy to sell it. Moving it was the hard part. We had to close a road for a whole night. ;; การหาไม่ยากค่ะ มันจอดอยู่ในทุ่งนา เจ้าของก็ยินดีขาย ที่ยากคือการย้าย เราต้องปิดถนนทั้งคืน
>> m: How did you pay for all this? ;; แล้วเอาเงินมาจากไหนครับ
>> f: The bank said no, twice. So I asked friends to give me a little each. In return, they eat for free for one year. Some of them come every day! ;; ธนาคารปฏิเสธสองครั้งค่ะ ฉันเลยขอเพื่อน ๆ คนละเล็กละน้อย แล้วให้พวกเขากินฟรีหนึ่งปี บางคนมาทุกวันเลย
>> m: What do you cook? ;; ทำอาหารอะไรบ้างครับ
>> f: Only six dishes, and they change every month. There's no space for a big kitchen, so we have to keep it simple. At first I was sorry about that. Now I think it's the best thing about the place, because nothing is ever old. ;; มีแค่หกอย่าง เปลี่ยนทุกเดือนค่ะ ที่ไม่พอสำหรับครัวใหญ่ เราเลยต้องทำง่าย ๆ ตอนแรกฉันเสียดาย แต่ตอนนี้คิดว่าเป็นข้อดีที่สุดของร้าน เพราะอาหารสดตลอด
>> m: Do your customers ever complain? ;; ลูกค้าเคยบ่นไหมครับ
>> f: Tall people do! The door is low, and at least one person hits his head every week. We put up a sign, but people look at their phones, not at the sign. ;; คนตัวสูงบ่นค่ะ ประตูเตี้ย มีคนหัวชนประตูอย่างน้อยสัปดาห์ละคน เราติดป้ายแล้ว แต่คนมองโทรศัพท์ ไม่ได้มองป้าย
>> m: And what's next? A second train? ;; แล้วต่อไปล่ะครับ จะมีตู้ที่สองไหม
>> f: Everyone asks me that. I'd rather make this one better. But my brother has just bought an old boat, so who knows? ;; ทุกคนถามแบบนี้ค่ะ ฉันอยากทำร้านนี้ให้ดีขึ้นมากกว่า แต่น้องชายเพิ่งซื้อเรือเก่ามาลำหนึ่ง ใครจะรู้ล่ะคะ
? Dao first had the idea ;; ดาวได้ความคิดนี้ครั้งแรกเมื่อไหร่
* when she was a student. ;; ตอนเป็นนักศึกษา
- from someone in her family. ;; จากคนในครอบครัว
- on a train journey. ;; ตอนนั่งรถไฟเที่ยว
? What was the biggest problem at the beginning? ;; ตอนเริ่มต้นปัญหาใหญ่ที่สุดคืออะไร
* taking the train to its new place ;; การย้ายตู้รถไฟ
- finding a train ;; การหาตู้รถไฟ
- talking to the owner ;; การคุยกับเจ้าของ
? Dao got the money for the restaurant from ;; ดาวได้เงินทำร้านจากใคร
* her friends. ;; เพื่อน
- the bank. ;; ธนาคาร
- her university. ;; มหาวิทยาลัย
? How does Dao feel now about having a small menu? ;; ตอนนี้ดาวรู้สึกอย่างไรที่มีอาหารไม่กี่อย่าง
* She thinks it is a good thing. ;; คิดว่าเป็นข้อดี
- She is still sorry about it. ;; ยังเสียดายอยู่
- She wants to change it soon. ;; อยากเปลี่ยนเร็ว ๆ นี้
? Some customers complain because ;; ลูกค้าบางคนบ่นเพราะอะไร
* they hurt themselves at the door. ;; หัวชนประตู
- they cannot read the sign. ;; อ่านป้ายไม่ออก
- other people use their phones. ;; คนอื่นเล่นโทรศัพท์
? What does Dao want to do next? ;; ต่อไปดาวอยากทำอะไร
* improve the restaurant she has ;; ทำร้านที่มีอยู่ให้ดีขึ้น
- open a restaurant on a boat ;; เปิดร้านบนเรือ
- buy a second train ;; ซื้อตู้รถไฟอีกตู้

@ S 12
= s say ;; The examiner asks about you. ;; ผู้สอบถามเรื่องของคุณ
t 0 20
> f2: Where do you live, and who do you live with? ;; คุณอยู่ที่ไหน และอยู่กับใครคะ
m I live in a small town about an hour from the capital. I share a house with two friends from work, which is fun most of the time. ;; ผมอยู่ในเมืองเล็ก ๆ ห่างจากกรุงเทพประมาณหนึ่งชั่วโมง ผมเช่าบ้านอยู่กับเพื่อนที่ทำงานสองคน ส่วนใหญ่ก็สนุกดีครับ
> f2: What do you enjoy about learning languages? ;; คุณชอบอะไรในการเรียนภาษาคะ
m I like it when I suddenly understand something, for example a song. The grammar is less fun, but talking to people makes it worth it. ;; ผมชอบตอนที่อยู่ดี ๆ ก็เข้าใจ เช่น ฟังเพลงแล้วรู้เรื่อง ไวยากรณ์ไม่ค่อยสนุก แต่ได้คุยกับคนก็คุ้มครับ
> f2: What did you do yesterday evening? ;; เมื่อวานตอนเย็นคุณทำอะไรคะ
m I was going to go to the gym, but it was raining, so I stayed at home and called my sister instead. ;; ผมตั้งใจจะไปฟิตเนส แต่ฝนตก เลยอยู่บ้านโทรคุยกับพี่สาวแทนครับ
> f2: Do you think you will still live in the same place in five years? Why? ;; อีกห้าปีคุณคิดว่าจะยังอยู่ที่เดิมไหม เพราะอะไรคะ
m Probably not. I'd like to work in another country for a while, because I think I would learn a lot. ;; คงไม่ครับ ผมอยากไปทำงานต่างประเทศสักพัก เพราะคิดว่าจะได้เรียนรู้มาก
= s say ;; Describe the picture. Talk for about one minute. ;; บรรยายภาพ พูดประมาณหนึ่งนาที
t 5 60
p A night market
> f2: Here is your picture. Please tell us what you can see. ;; นี่คือภาพของคุณ ช่วยบรรยายสิ่งที่เห็นด้วยค่ะ
m This picture shows a market at night. There are a lot of lights, and there are small shops where people sell things, probably food. I think it's quite warm, because nobody is wearing a coat. In the front I can see some people who are walking around and looking. They might be tourists, or maybe a family on their day off. It looks busy, but everyone seems relaxed. I'd like to go there, because I love trying different kinds of food. ;; ภาพนี้เป็นตลาดตอนกลางคืน มีไฟเยอะมาก มีร้านเล็ก ๆ ขายของ น่าจะเป็นของกิน อากาศคงร้อน เพราะไม่มีใครใส่เสื้อหนาว ข้างหน้ามีคนเดินดูของอยู่ อาจจะเป็นนักท่องเที่ยว หรือครอบครัวที่มาเที่ยววันหยุด ดูคนเยอะ แต่ทุกคนดูสบาย ๆ ผมอยากไปเหมือนกัน เพราะชอบลองอาหารหลาย ๆ อย่างครับ
= s say ;; Talk about the situation with the examiner, who plays your partner. ;; คุยเรื่องนี้กับผู้สอบซึ่งเล่นเป็นคู่ของคุณ
t 15 45
p A riverside café | Muay Thai training | A bicycle ride | Making som tam
> f: A friend from another country is visiting your town for one day. Here are some things you could do together. Talk about the different ideas, and say which would be best. ;; เพื่อนจากต่างประเทศจะมาเที่ยวเมืองของคุณหนึ่งวัน นี่คือสิ่งที่ทำด้วยกันได้ ช่วยคุยถึงแต่ละความคิด และบอกว่าอันไหนดีที่สุด
m Well, we could sit in a café by the river, but he can do that at home too. What about a cooking class? It would be more interesting, and he could make the food again for his family. A bicycle ride is also a good idea, but it depends on the weather. ;; เราอาจจะไปนั่งร้านกาแฟริมน้ำ แต่อยู่บ้านเขาก็ทำได้ เรียนทำส้มตำดีไหม น่าสนใจกว่า และเขากลับไปทำให้ครอบครัวกินได้ด้วย ปั่นจักรยานก็ดี แต่ต้องดูอากาศก่อนครับ
t 0 25
> m: I'm not sure about cooking. Maybe your friend doesn't like spicy food. How about watching some Thai boxing? ;; ผมไม่แน่ใจเรื่องทำอาหารนะ เพื่อนอาจจะไม่กินเผ็ด ไปดูมวยไทยดีไหมครับ
m That's a good point. But we can make it without chili. Boxing is exciting, but some people don't like to see it. Should we ask him first? ;; ก็จริงครับ แต่ทำแบบไม่ใส่พริกก็ได้ มวยไทยน่าตื่นเต้น แต่บางคนไม่ชอบดู ถามเขาก่อนดีไหมครับ
> m: Okay. So what should we choose in the end? ;; ได้ครับ แล้วสุดท้ายเราเลือกอะไรดี
m Let's go for the bicycle ride in the morning, when it's cool, and then cook lunch together. Do you agree? ;; ตอนเช้าอากาศเย็น เราปั่นจักรยานกันก่อน แล้วค่อยทำอาหารเที่ยงด้วยกัน ตกลงไหมครับ
= s say ;; Talk more about the same topic. ;; คุยต่อในเรื่องเดียวกัน
t 0 30
> f2: Do you prefer to plan your trips, or to decide when you are there? Why? ;; เวลาไปเที่ยว คุณชอบวางแผนก่อน หรือไปคิดเอาตอนถึงแล้ว เพราะอะไรคะ
m I plan the first day, and after that I just see what happens. If you plan everything, you never get a surprise. ;; ผมวางแผนแค่วันแรก หลังจากนั้นก็แล้วแต่ครับ ถ้าวางแผนทุกอย่าง ก็จะไม่เจออะไรที่คาดไม่ถึง
> f2: What can people learn when they travel? ;; การเดินทางทำให้คนได้เรียนรู้อะไรบ้างคะ
m They learn that other people live in different ways, and that there isn't just one right way to do things. You also learn to solve problems on your own. ;; ได้เรียนรู้ว่าคนที่อื่นใช้ชีวิตไม่เหมือนเรา และไม่ได้มีวิธีที่ถูกแค่วิธีเดียว แล้วยังได้ฝึกแก้ปัญหาด้วยตัวเองครับ
> f2: Is it a good thing for a town to have a lot of tourists? ;; การที่เมืองมีนักท่องเที่ยวมากเป็นเรื่องดีไหมคะ
m Yes and no. They bring money and jobs, but things become more expensive for the people who live there. I think a town needs some rules. ;; มีทั้งดีและไม่ดีครับ นักท่องเที่ยวทำให้มีเงินและมีงาน แต่ของก็แพงขึ้นสำหรับคนที่อยู่ที่นั่น ผมคิดว่าต้องมีกฎบ้าง
`;
})(typeof window !== "undefined" ? window : globalThis);
