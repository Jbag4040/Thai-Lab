/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The A2 practice exam. Its shape follows the public description of an accredited A2 exam (Cambridge A2 Key); every text,
 * question and recording was written for Thai Lab. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.EXAM_TEXT = g.EXAM_TEXT || {}).A2 = `
@ RW 60
= r mc ;; Read the six short texts. What does each one say? ;; อ่านข้อความสั้น ๆ หกข้อความ แต่ละข้อความหมายความว่าอะไร
~ Joy, I can't meet you at the station. Please take a taxi to my house. I'll pay for it. Nan ;; จอย ฉันไปรับที่สถานีไม่ได้ นั่งแท็กซี่มาที่บ้านนะ ฉันจะจ่ายเงินให้ แนน
? What should Joy do? ;; จอยควรทำอะไร
* take a taxi to Nan's house ;; นั่งแท็กซี่ไปบ้านแนน
- wait for Nan at the station ;; รอแนนที่สถานี
- pay for Nan's taxi ;; จ่ายค่าแท็กซี่ให้แนน
~ LIBRARY. This Friday we close at 5 p.m. because of a staff meeting. On Saturday we are open as usual, 9 a.m. to 8 p.m. ;; ห้องสมุด วันศุกร์นี้ปิดห้าโมงเย็น เพราะพนักงานมีประชุม วันเสาร์เปิดตามปกติ เก้าโมงเช้าถึงสองทุ่ม
? What is different this week? ;; สัปดาห์นี้มีอะไรไม่เหมือนเดิม
* The library closes early on Friday. ;; วันศุกร์ห้องสมุดปิดเร็ว
- The library is closed all day on Friday. ;; วันศุกร์ห้องสมุดปิดทั้งวัน
- The library opens late on Saturday. ;; วันเสาร์ห้องสมุดเปิดสาย
~ FOR SALE: child's bicycle, blue, almost new. My son is too big for it now. Call Ton after 6 p.m. ;; ขายจักรยานเด็ก สีฟ้า เกือบใหม่ ลูกชายตัวโตเกินไปแล้ว โทรหาต้นหลังหกโมงเย็น
? Why is Ton selling the bicycle? ;; ทำไมต้นขายจักรยาน
* His son needs a bigger one. ;; ลูกชายตัวใหญ่กว่าจักรยานแล้ว
- It is old and broken. ;; จักรยานเก่าและเสีย
- His son does not like the color. ;; ลูกชายไม่ชอบสี
~ Take one tablet after breakfast and one after dinner. Do not drive after taking this medicine. ;; กินครั้งละหนึ่งเม็ด หลังอาหารเช้าและหลังอาหารเย็น กินยาแล้วอย่าขับรถ
? You should take this medicine ;; ยานี้ต้องกิน
* twice a day, after eating. ;; วันละสองครั้ง หลังอาหาร
- twice a day, before eating. ;; วันละสองครั้ง ก่อนอาหาร
- when you have to drive. ;; เวลาต้องขับรถ
~ To all staff: Someone is repairing the elevator today. Please use the stairs behind the kitchen. ;; ถึงพนักงานทุกคน วันนี้มีคนมาซ่อมลิฟต์ กรุณาใช้บันไดหลังครัว
? What can't people do today? ;; วันนี้ทำอะไรไม่ได้
* use the elevator ;; ใช้ลิฟต์
- use the stairs ;; ใช้บันได
- go into the kitchen ;; เข้าครัว
~ Mom, I've gone to Ann's house to do my homework. There is soup in the fridge. I'll be back at nine. Mai ;; แม่คะ หนูไปทำการบ้านที่บ้านแอน มีแกงในตู้เย็น หนูจะกลับสามทุ่มค่ะ ใหม่
? Mai wants to tell her mother ;; ใหม่อยากบอกแม่ว่า
* where she is and when she will be home. ;; เธออยู่ที่ไหนและจะกลับเมื่อไหร่
- that Ann is coming for dinner. ;; แอนจะมากินข้าวเย็น
- to make some soup. ;; ให้แม่ทำแกง

= r match ;; Three people write about learning to cook. For each question, choose A, B or C. ;; คนสามคนเขียนเรื่องการเรียนทำอาหาร เลือก A, B หรือ C ในแต่ละข้อ
: Pim. When I was a child, I helped my grandmother in the kitchen every day. She never used a book. She just tasted the food and knew. Now she is old, so I cook for her. My curry is good, but hers was better. One day I want to write down all her recipes for my daughter. ;; พิม ตอนเด็กฉันช่วยยายทำอาหารทุกวัน ยายไม่เคยใช้หนังสือ ยายชิมแล้วก็รู้ ตอนนี้ยายแก่แล้ว ฉันจึงทำอาหารให้ยาย แกงของฉันอร่อย แต่แกงของยายอร่อยกว่า วันหนึ่งฉันอยากเขียนวิธีทำอาหารของยายไว้ให้ลูกสาว
: Max. I couldn't cook at all before I moved to another city. Restaurants were expensive, so I started to watch videos on my phone. The first week I burned the rice three times! Now my friends come to eat at my place every Saturday, and they bring dessert. ;; แม็กซ์ ก่อนย้ายไปอยู่เมืองอื่น ผมทำอาหารไม่เป็นเลย ร้านอาหารแพง ผมจึงเริ่มดูวิดีโอในโทรศัพท์ สัปดาห์แรกผมทำข้าวไหม้สามครั้ง ตอนนี้เพื่อนมากินข้าวที่ห้องผมทุกวันเสาร์ และเพื่อนเอาขนมมาด้วย
: Joe. My wife gave me a cooking class for my birthday. I was the only man there, and I was very shy at first. But the teacher was funny, and I learned to make six dishes in one day. I like to cook on my own now, with music on. My wife says it is the best present she ever bought. ;; โจ ภรรยาให้ของขวัญวันเกิดผมเป็นชั้นเรียนทำอาหาร ผมเป็นผู้ชายคนเดียวในห้อง ตอนแรกผมอายมาก แต่ครูตลก และผมเรียนทำอาหารหกอย่างในวันเดียว ตอนนี้ผมชอบทำอาหารคนเดียวและเปิดเพลงฟัง ภรรยาบอกว่าเป็นของขวัญที่ดีที่สุดที่เธอเคยซื้อ
? Who learned from someone in the family? ;; ใครเรียนจากคนในครอบครัว
* A
? Who had problems at the beginning with rice? ;; ใครมีปัญหากับการทำข้าวตอนเริ่มต้น
* B
? Who got a present? ;; ใครได้ของขวัญ
* C
? Who cooks for friends? ;; ใครทำอาหารให้เพื่อน
* B
? Who likes to be alone in the kitchen? ;; ใครชอบทำอาหารคนเดียว
* C
? Who wants to write something for a child? ;; ใครอยากเขียนอะไรให้ลูก
* A
? Who learned to cook to save money? ;; ใครเรียนทำอาหารเพราะร้านอาหารแพง
* B

= r mc ;; Read the text and answer the questions. ;; อ่านเรื่องนี้แล้วตอบคำถาม
# The phone on the bus ;; โทรศัพท์บนรถเมล์
| Last month I took the night bus to Chiang Mai to see my sister. The bus left at nine in the evening. I sat next to an old man who had a big box on his knees. He was very friendly, and he told me about his farm and his seven grandchildren. After an hour I fell asleep. ;; เดือนที่แล้วผมนั่งรถเมล์กลางคืนไปเชียงใหม่ไปหาพี่สาว รถออกสามทุ่ม ผมนั่งข้างลุงแก่คนหนึ่งที่วางกล่องใหญ่บนตัก เขาใจดีมาก เขาเล่าเรื่องสวนของเขาและหลานเจ็ดคนให้ฟัง หนึ่งชั่วโมงต่อมาผมก็หลับ
| When I woke up, it was morning and the bus was at the station. The old man was not there. I got my bag and went to find my sister. We were already at her house when I wanted to show her a photo. My phone was not in my pocket. ;; ผมตื่นตอนเช้า รถถึงสถานีแล้ว ลุงคนนั้นไม่อยู่แล้ว ผมเอากระเป๋าแล้วไปหาพี่สาว พอถึงบ้านพี่สาว ผมอยากให้พี่สาวดูรูป แต่โทรศัพท์ไม่อยู่ในกระเป๋า
| I was sure that the old man had it. I was angry, and I did not want to eat anything. Then my sister's phone rang. It was the old man! He said that he had found my phone on the seat, and my sister's number was the last one I had called. ;; ผมคิดว่าลุงคนนั้นเอาไปแน่ ๆ ผมโกรธและไม่อยากกินอะไร แล้วโทรศัพท์ของพี่สาวก็ดัง ลุงคนนั้นโทรมา เขาบอกว่าเขาเจอโทรศัพท์ของผมบนที่นั่ง และเบอร์ของพี่สาวเป็นเบอร์ล่าสุดที่ผมโทร
| We drove to his farm that afternoon. He gave me my phone, and he gave my sister a big box. It was full of mangoes. I still feel bad about what I thought that morning. ;; บ่ายวันนั้นเราขับรถไปที่สวนของเขา เขาคืนโทรศัพท์ให้ผม และให้กล่องใหญ่กับพี่สาว ในกล่องมีมะม่วงเต็มเลย ผมยังรู้สึกไม่ดีที่คิดแบบนั้นในตอนเช้า
? Why did the writer go to Chiang Mai? ;; ทำไมผู้เขียนไปเชียงใหม่
* to visit someone in his family ;; ไปหาคนในครอบครัว
- to work on a farm ;; ไปทำงานที่สวน
- to buy fruit ;; ไปซื้อผลไม้
? What did the old man talk about on the bus? ;; ลุงคุยเรื่องอะไรบนรถเมล์
* his grandchildren ;; หลานของเขา
- his box ;; กล่องของเขา
- his phone ;; โทรศัพท์ของเขา
? When did the writer see that his phone was gone? ;; ผู้เขียนรู้ว่าโทรศัพท์หายตอนไหน
* at his sister's house ;; ตอนอยู่ที่บ้านพี่สาว
- when he woke up ;; ตอนตื่นนอน
- at the station ;; ตอนอยู่ที่สถานี
? How did the old man find the writer? ;; ลุงหาผู้เขียนเจอได้ยังไง
* He called the last number in the phone. ;; เขาโทรไปเบอร์ล่าสุดในโทรศัพท์
- He waited at the bus station. ;; เขารอที่สถานีรถเมล์
- He knew the writer's sister. ;; เขารู้จักพี่สาวของผู้เขียน
? How does the writer feel at the end? ;; ตอนจบผู้เขียนรู้สึกยังไง
* sorry that he thought the old man was a thief ;; เสียใจที่คิดว่าลุงเป็นขโมย
- angry with the old man ;; โกรธลุง
- sad because the phone was broken ;; เศร้าเพราะโทรศัพท์เสีย

= r mc ;; Read the text about elephants. Choose the best word for each gap. ;; อ่านเรื่องช้าง เลือกคำที่ดีที่สุดสำหรับแต่ละช่อง
# Elephants ;; ช้าง
[en] | Elephants are the largest animals on land. An adult can (1) more than five thousand kilos. They live in families, and the oldest female is usually the (2). Elephants eat for most of the day and need a lot of (3) to drink. They use their long noses to pick up food, and also to (4) hello to each other. Baby elephants stay (5) to their mothers for many years. Today there are not many wild elephants left, so it is important to (6) the forests where they live.
[th] | ช้างเป็นสัตว์บกที่ (1) ที่สุดในโลก ช้างหนึ่งตัวหนักกว่าห้าพันกิโล ช้างอยู่ด้วยกันเป็น (2) และตัวเมียที่แก่ที่สุดมักเป็นหัวหน้า ช้างกินอาหารเกือบ (3) วัน และต้องดื่มน้ำมาก มันใช้จมูกยาว ๆ (4) อาหาร และใช้ทักทายกันด้วย ลูกช้างอยู่ (5) แม่หลายปี ตอนนี้ช้างป่าเหลือไม่มาก เราจึงต้องช่วยกัน (6) ป่าที่ช้างอยู่
? (1)
[en] * weigh
[en] - carry
[en] - grow
[th] * ใหญ่
[th] - ยาว
[th] - หนา
? (2)
[en] * leader
[en] - teacher
[en] - owner
[th] * ครอบครัว
[th] - บ้าน
[th] - ประเทศ
? (3)
[en] * water
[en] - air
[en] - space
[th] * ทั้ง
[th] - ทุก
[th] - ต่อ
? (4)
[en] * say
[en] - tell
[en] - speak
[th] * หยิบ
[th] - ฟัง
[th] - ขาย
? (5)
[en] * close
[en] - next
[en] - beside
[th] * กับ
[th] - ของ
[th] - จาก
? (6)
[en] * protect
[en] - build
[en] - win
[th] * ดูแล
[th] - ซื้อ
[th] - ลืม

= r gap ;; Read the message. Write ONE word in each gap. ;; อ่านข้อความ เติมคำเดียวในแต่ละช่อง
# A message to Lek ;; ข้อความถึงเล็ก
[en] | Hi Lek! Thank you (1) your message. I'm very happy that you (2) coming to visit us next month. How long are you going (3) stay? Our house isn't big, (4) you can sleep in my brother's room. He is studying in another city. The weather here is hot in April, so don't forget (5) bring a hat. (6) you like, we can go to the islands together. See you soon! Gun
[th] | สวัสดีเล็ก ขอบคุณ (1) ข้อความ ฉันดีใจมาก (2) เธอจะมาเที่ยวเดือนหน้า เธอจะอยู่ (3) วัน บ้านเราไม่ใหญ่ (4) เธอนอนห้องน้องชายได้ เพราะเขาไปเรียนที่เมืองอื่น เดือนเมษายนอากาศร้อนมาก อย่า (5) เอาหมวกมาด้วยนะ ถ้าเธออยาก (6) ทะเล เราไปที่เกาะด้วยกันได้ เจอกันนะ กัน
? (1)
[en] + for
[th] + สำหรับ
? (2)
[en] + are
[th] + ที่ / เพราะ
? (3)
[en] + to
[th] + กี่
? (4)
[en] + but / though
[th] + แต่
? (5)
[en] + to
[th] + ลืม
? (6)
[en] + If
[th] + ไป / เที่ยว / ไปเที่ยว / เห็น / ดู

= w write 25 ;; Write 25 words or more. ;; เขียน 25 คำขึ้นไป
? You want to go to a market with your friend Lin on Saturday. Write an email to Lin. ;; วันเสาร์คุณอยากไปตลาดกับเพื่อนชื่อลิน เขียนอีเมลถึงลิน
. ask Lin to go with you ;; ชวนลินไปด้วย
. say where you will meet ;; บอกว่าจะเจอกันที่ไหน
. say what you want to buy ;; บอกว่าอยากซื้ออะไร
m Hi Lin, are you free on Saturday? Would you like to go to the night market with me? We can meet in front of the train station at six. I want to buy a present for my mother, maybe a bag or some tea. Let me know! Pat ;; สวัสดีลิน วันเสาร์ว่างไหม ไปตลาดกลางคืนด้วยกันไหม เจอกันหน้าสถานีรถไฟตอนหกโมงเย็นนะ ฉันอยากซื้อของขวัญให้แม่ อาจจะเป็นกระเป๋าหรือชา บอกฉันด้วยนะ แพท
= w write 35 ;; Look at the three pictures. Write the story they show, in 35 words or more. ;; ดูภาพสามภาพ เขียนเรื่องจากภาพ 35 คำขึ้นไป
p A fruit stall | Monsoon rain in the city | A family dinner
? Write the story. ;; เขียนเรื่อง
m One afternoon Nok went to the market to buy fruit for her family. When she was walking home, it suddenly started to rain very hard. She did not have an umbrella, so she ran home. Her clothes were wet, but the mangoes were fine. That evening the whole family ate dinner together and laughed about it. ;; บ่ายวันหนึ่งนกไปตลาดเพื่อซื้อผลไม้ให้ครอบครัว ตอนเดินกลับบ้าน ฝนก็ตกหนักมาก นกไม่มีร่ม เธอจึงวิ่งกลับบ้าน เสื้อผ้าของเธอเปียก แต่มะม่วงไม่เป็นไร เย็นนั้นทุกคนในครอบครัวกินข้าวด้วยกันและหัวเราะเรื่องนี้

@ L 30
= l mc ;; You will hear five short conversations. Choose the right picture. ;; คุณจะได้ยินบทสนทนาสั้น ๆ ห้าบท เลือกภาพที่ถูกต้อง
> f: What did you buy your dad for his birthday? A hat again? ;; ซื้ออะไรให้พ่อในวันเกิดคะ หมวกอีกหรือเปล่า
> m: No, he has too many hats. I looked at some books, but in the end I got him a watch. ;; เปล่าครับ พ่อมีหมวกเยอะแล้ว ผมดูหนังสือด้วย แต่สุดท้ายก็ซื้อนาฬิกาครับ
? What did the man buy? ;; ผู้ชายซื้ออะไร
* ⌚
- 🧢
- 📚
> m2: How are we getting to the airport? The train is so slow. ;; เราจะไปสนามบินยังไงดีครับ รถไฟช้ามาก
> f2: And taxis are expensive. My brother says he can drive us. ;; แท็กซี่ก็แพงค่ะ น้องชายของฉันบอกว่าจะขับรถไปส่ง
> m2: Perfect. ;; ดีเลยครับ
? How will they go to the airport? ;; เขาจะไปสนามบินยังไง
* 🚗
- 🚆
- 🚕
> f: Can I take your order? ;; รับอะไรดีคะ
> m: I'll have the chicken noodles. No, wait. Is there any fried rice left? ;; ขอก๋วยเตี๋ยวไก่ครับ เดี๋ยวครับ ยังมีข้าวผัดไหมครับ
> f: Sorry, that's finished. ;; หมดแล้วค่ะ ขอโทษด้วยค่ะ
> m: Then the noodles, please. ;; งั้นเอาก๋วยเตี๋ยวครับ
? What will the man eat? ;; ผู้ชายจะกินอะไร
* 🍜
- 🍛
- 🥗
> f2: Did you have a good weekend? Did you go swimming? ;; วันหยุดเป็นยังไงบ้างคะ ไปว่ายน้ำหรือเปล่า
> m2: We wanted to, but the weather was bad. So we stayed at home and watched movies. ;; อยากไปครับ แต่อากาศไม่ดี เราเลยอยู่บ้านดูหนังกัน
? What did the man do on the weekend? ;; วันหยุดผู้ชายทำอะไร
* 🎬
- 🏊
- ⚽
> m: Where did I put my glasses? They're not on the table. ;; แว่นตาของผมอยู่ไหน บนโต๊ะก็ไม่มี
> f: Did you look in the car? You were driving this morning. ;; ดูในรถหรือยังคะ เมื่อเช้าคุณขับรถ
> m: Oh, here they are. In my bag! ;; อ้าว เจอแล้วครับ อยู่ในกระเป๋า
? Where were the glasses? ;; แว่นตาอยู่ที่ไหน
* 👜
- 🚗
- 🛏️

= l gap ;; You will hear a woman talking about a boat trip. Write one word or a number in each gap. ;; คุณจะได้ยินผู้หญิงพูดเรื่องทัวร์เรือ เติมคำเดียวหรือตัวเลขในแต่ละช่อง
# Boat trip ;; ทัวร์เรือ
>> f2: Good morning, everyone. My name is Som, and I would like to tell you about tomorrow's boat trip. ;; สวัสดีตอนเช้าค่ะทุกคน ฉันชื่อส้ม ขอบอกเรื่องทัวร์เรือพรุ่งนี้นะคะ
>> f2: Please meet in front of the hotel at seven fifteen. The bus leaves at seven thirty, so don't be late. ;; เจอกันหน้าโรงแรมตอนเจ็ดโมงสิบห้านาที รถจะออกเจ็ดโมงครึ่ง อย่ามาสายนะคะ
>> f2: We will visit three islands. On the first one you can go swimming, and on the second one we will have lunch. ;; เราจะไปสามเกาะ เกาะแรกว่ายน้ำได้ เกาะที่สองเราจะกินข้าวเที่ยง
>> f2: Lunch is seafood, but if you don't eat fish, please tell me today. We can make you some vegetables. ;; ข้าวเที่ยงเป็นอาหารทะเล แต่ถ้าใครไม่กินปลา บอกฉันวันนี้นะคะ เราจะทำผักให้
>> f2: It will be very sunny, so bring a hat. You don't need to bring a towel. We have towels on the boat. ;; พรุ่งนี้แดดแรงมาก เอาหมวกมาด้วยนะคะ ไม่ต้องเอาผ้าเช็ดตัวมา เพราะบนเรือมีแล้ว
>> f2: The trip costs nine hundred for adults and four hundred fifty for children. You can pay me now. Thank you! ;; ผู้ใหญ่คนละเก้าร้อยบาท เด็กคนละสี่ร้อยห้าสิบบาท จ่ายตอนนี้ได้เลยค่ะ ขอบคุณค่ะ
? The bus leaves at: ___ ;; รถออกเวลา: ___
+ 7:30 / 7.30 / 730 / seven thirty / half past seven ;; 7:30 / 7.30 / 730 / เจ็ดโมงครึ่ง / เจ็ดโมงสามสิบนาที
? Number of islands: ___ ;; จำนวนเกาะ: ___
+ 3 / three ;; 3 / สาม / สามเกาะ
? People who don't eat fish can have: ___ ;; คนที่ไม่กินปลาจะได้กิน: ___
+ vegetables / vegetable / some vegetables ;; ผัก
? Bring: a ___ ;; ต้องเอา___มาด้วย
+ hat ;; หมวก
? Price for a child: ___ ;; ราคาสำหรับเด็ก: ___ บาท
+ 450 / four hundred fifty / four hundred and fifty ;; 450 / สี่ร้อยห้าสิบ

= l mc ;; You will hear Ann talking to her friend Bee about a new job. Choose the right answer. ;; คุณจะได้ยินแอนคุยกับเพื่อนชื่อบีเรื่องงานใหม่ เลือกคำตอบที่ถูกต้อง
>> f: Bee! I heard you have a new job. Are you still at the bank? ;; บี ได้ยินว่ามีงานใหม่แล้ว ยังทำที่ธนาคารอยู่ไหม
>> f2: No, I left the bank in March. I work in a hotel now, near the river. ;; เปล่า ออกจากธนาคารเดือนมีนาคม ตอนนี้ทำงานที่โรงแรมใกล้แม่น้ำ
>> f: Why did you leave? Was the money bad? ;; ทำไมออกล่ะ เงินเดือนน้อยเหรอ
>> f2: No, the money was fine. But I sat in front of a computer all day. I wanted to talk to people. ;; เปล่า เงินเดือนดี แต่นั่งหน้าคอมพิวเตอร์ทั้งวัน ฉันอยากคุยกับคน
>> f: So what do you do at the hotel? ;; แล้วที่โรงแรมทำอะไร
>> f2: I help guests when they arrive. Sometimes I also plan trips for them. That's the part I like best. ;; ช่วยแขกตอนมาถึง บางทีก็วางแผนเที่ยวให้แขกด้วย ฉันชอบตรงนี้ที่สุด
>> f: It sounds great. Is there anything you don't like? ;; ฟังดูดีนะ มีอะไรที่ไม่ชอบไหม
>> f2: Well, I have to start at six in the morning. I go to bed at nine, like a child! ;; ต้องเริ่มงานหกโมงเช้า ฉันต้องนอนสามทุ่มเหมือนเด็กเลย
>> f: Can you visit me this weekend? ;; วันหยุดนี้มาหาฉันได้ไหม
>> f2: I work on Saturday, but I'm free on Sunday. Let's have lunch. ;; วันเสาร์ทำงาน แต่วันอาทิตย์ว่าง ไปกินข้าวเที่ยงกันนะ
? Where does Bee work now? ;; ตอนนี้บีทำงานที่ไหน
* at a hotel ;; โรงแรม
- at a bank ;; ธนาคาร
- on a boat ;; เรือ
? Why did Bee leave her old job? ;; ทำไมบีออกจากงานเก่า
* She wanted to meet people. ;; อยากคุยกับคน
- She did not earn enough. ;; เงินเดือนน้อย
- It was too far away. ;; อยู่ไกลเกินไป
? What does Bee like most? ;; บีชอบทำอะไรมากที่สุด
* planning trips for guests ;; วางแผนเที่ยวให้แขก
- working with computers ;; ทำงานกับคอมพิวเตอร์
- eating at the hotel ;; กินข้าวที่โรงแรม
? What is the problem with the new job? ;; งานใหม่มีปัญหาอะไร
* It starts very early. ;; เริ่มงานเช้ามาก
- It finishes late at night. ;; เลิกงานดึก
- The guests are not friendly. ;; แขกไม่ใจดี
? When will Ann and Bee meet? ;; แอนกับบีจะเจอกันวันไหน
* on Sunday ;; วันอาทิตย์
- on Saturday ;; วันเสาร์
- on Friday ;; วันศุกร์

= l mc ;; You will hear five short recordings. Choose the right answer. ;; คุณจะได้ยินเสียงสั้น ๆ ห้าเรื่อง เลือกคำตอบที่ถูกต้อง
> m: Attention, please. The ten o'clock train to the north will leave from platform four, not platform two. We are sorry for the change. ;; โปรดทราบ รถไฟสิบโมงไปภาคเหนือจะออกจากชานชาลาที่สี่ ไม่ใช่ชานชาลาที่สอง ขอโทษด้วยครับ
? What is different? ;; มีอะไรเปลี่ยนไป
* the platform ;; ชานชาลา
- the time ;; เวลา
- the city ;; เมืองที่ไป
> f: How was the movie? ;; หนังเป็นยังไงบ้างคะ
> m: The actors were very good, but it was three hours long. I almost fell asleep. ;; นักแสดงเก่งมากครับ แต่หนังยาวสามชั่วโมง ผมเกือบหลับ
? What does the man think about the movie? ;; ผู้ชายคิดยังไงกับหนัง
* It was too long. ;; ยาวเกินไป
- The actors were bad. ;; นักแสดงไม่เก่ง
- It was very funny. ;; ตลกมาก
> f2: Hi, this is Mom. Don't cook tonight. Dad is bringing food home. But could you please feed the dog? ;; ลูก นี่แม่นะ คืนนี้ไม่ต้องทำอาหาร พ่อจะซื้ออาหารกลับบ้าน แต่ช่วยให้ข้าวหมาหน่อยนะ
? What does the mother want her child to do? ;; แม่อยากให้ลูกทำอะไร
* give the dog its food ;; ให้ข้าวหมา
- make dinner ;; ทำอาหารเย็น
- buy some food ;; ไปซื้ออาหาร
> m2: Excuse me, I bought this shirt here yesterday, but there is a hole in it. ;; ขอโทษครับ เมื่อวานผมซื้อเสื้อตัวนี้ที่นี่ แต่เสื้อขาดครับ
> f: I'm so sorry. Would you like a new one, or your money back? ;; ขอโทษด้วยค่ะ จะเปลี่ยนตัวใหม่หรือเอาเงินคืนคะ
> m2: A new one, please. ;; เปลี่ยนตัวใหม่ครับ
? What does the man want? ;; ผู้ชายต้องการอะไร
* a different shirt of the same kind ;; เสื้อตัวใหม่
- his money ;; เงินคืน
- a bigger size ;; เสื้อตัวใหญ่กว่า
> f: Are you ready for the exam tomorrow? ;; พร้อมสอบพรุ่งนี้หรือยังคะ
> m: I studied every day this week. I'm just worried that I won't sleep tonight. ;; สัปดาห์นี้ผมอ่านหนังสือทุกวันครับ กลัวแต่ว่าคืนนี้จะนอนไม่หลับ
? What is the man worried about? ;; ผู้ชายกังวลเรื่องอะไร
* not sleeping ;; นอนไม่หลับ
- not studying enough ;; อ่านหนังสือไม่พอ
- getting up late ;; ตื่นสาย

= l match ;; You will hear two friends planning a party. What will each person bring? There are three things you do not need. ;; คุณจะได้ยินเพื่อนสองคนวางแผนงานเลี้ยง แต่ละคนจะเอาอะไรมา มีสามอย่างที่ไม่ต้องใช้
: cake ;; เค้ก
: chairs ;; เก้าอี้
: drinks ;; เครื่องดื่ม
: flowers ;; ดอกไม้
: fruit ;; ผลไม้
: ice ;; น้ำแข็ง
: a guitar ;; กีตาร์
: a camera ;; กล้อง
>> m: So the party is on Friday. Who is bringing what? ;; งานเลี้ยงวันศุกร์นี้ ใครจะเอาอะไรมาบ้างครับ
>> f: Let's see. Lin wanted to make a cake, but she's too busy. She'll bring fruit from her garden. ;; เดี๋ยวนะคะ ลินอยากทำเค้ก แต่เขายุ่งมาก เขาจะเอาผลไม้จากสวนมาค่ะ
>> m: Good. And Tom? Is he playing the guitar again? ;; ดีครับ แล้วทอมล่ะ จะเล่นกีตาร์อีกไหม
>> f: No, his guitar is broken. But he has a car, so he will bring the chairs. ;; ไม่ค่ะ กีตาร์เสีย แต่เขามีรถ เขาจะเอาเก้าอี้มาค่ะ
>> m: What about your sister May? ;; แล้วเมย์น้องสาวคุณล่ะครับ
>> f: May works in a bakery now. She'll bring the cake. ;; เมย์ทำงานที่ร้านขนมปัง เขาจะเอาเค้กมาค่ะ
>> m: Great. Paul asked me what we need. I told him flowers. ;; ดีเลยครับ พอลถามผมว่าต้องการอะไร ผมบอกเขาว่าดอกไม้
>> f: Flowers? We already have flowers. Ask him to bring his camera. He takes good pictures. ;; ดอกไม้เหรอคะ เรามีแล้วค่ะ บอกให้เขาเอากล้องมาดีกว่า เขาถ่ายรูปสวย
>> m: Okay, I'll tell him. And I'll bring the drinks myself. ;; ได้ครับ ผมจะบอกเขา ส่วนผมจะเอาเครื่องดื่มมาเองครับ
>> f: Thanks, Jim. You're wonderful. ;; ขอบคุณนะคะจิม ดีมากเลย
? Lin ;; ลิน
* E
? Tom ;; ทอม
* B
? May ;; เมย์
* A
? Paul ;; พอล
* H
? Jim ;; จิม
* C

@ S 10
= s say ;; The examiner asks about you. ;; ผู้สอบถามเรื่องของคุณ
t 0 20
> m: Good morning. What's your name, and where do you live? ;; สวัสดีครับ คุณชื่ออะไร อยู่ที่ไหนครับ
m My name is Mek, and I live in Khon Kaen, in the northeast of Thailand. ;; ฉันชื่อเอ็มม่าค่ะ ตอนนี้อยู่ที่กรุงเทพ
> m: Do you work, or are you a student? ;; คุณทำงานหรือเรียนอยู่ครับ
m I work in an office. I usually start at eight and finish at five. ;; ทำงานที่ออฟฟิศค่ะ ปกติเริ่มงานแปดโมง เลิกห้าโมงเย็น
> m: What did you do last weekend? ;; วันหยุดที่แล้วคุณทำอะไรครับ
m I visited my parents. We cooked together, and on Sunday we went to the temple. ;; ฉันไปหาพ่อแม่ค่ะ เราทำอาหารด้วยกัน แล้ววันอาทิตย์เราไปวัด
> m: Tell me something about your best friend. ;; เล่าเรื่องเพื่อนสนิทของคุณให้ฟังหน่อยครับ
m My best friend is Ann. She is tall and very funny. We have known each other since school, and we like to travel together. ;; เพื่อนสนิทของฉันชื่อแอนค่ะ เขาตัวสูงและตลกมาก เรารู้จักกันตั้งแต่อยู่โรงเรียน และเราชอบไปเที่ยวด้วยกันค่ะ
= s say ;; Look at the pictures of things to do on vacation. Talk with the examiner, who plays your partner. ;; ดูภาพกิจกรรมในวันหยุด คุยกับผู้สอบซึ่งเล่นเป็นคู่ของคุณ
t 10 40
p A floating market | A train journey | Pine forest camping
> f: Do you like these things to do on vacation? Say why, or why not. ;; คุณชอบกิจกรรมในวันหยุดเหล่านี้ไหม เพราะอะไรคะ
m I like the floating market because the food is good and you can take nice photos. I also like trains. But I don't like camping, because there are insects and I can't sleep. ;; ผมชอบตลาดน้ำครับ เพราะอาหารอร่อยและถ่ายรูปสวย ผมชอบรถไฟด้วย แต่ไม่ชอบกางเต็นท์ เพราะมีแมลงและผมนอนไม่หลับครับ
t 0 25
> f: I think camping is the best. It's cheap and quiet. What do you think? ;; ฉันว่ากางเต็นท์ดีที่สุดค่ะ ถูกและเงียบด้วย คุณคิดว่ายังไงคะ
m You're right, it is cheap. But I think a small hotel near the forest is better, because then we have a bathroom. ;; จริงครับ ถูกดี แต่ผมคิดว่าโรงแรมเล็ก ๆ ใกล้ป่าดีกว่า เพราะมีห้องน้ำครับ
> f: Which of these do you like best? ;; คุณชอบอันไหนมากที่สุดคะ
m I like the train best, because you can see the country and talk to people. ;; ผมชอบรถไฟมากที่สุดครับ เพราะได้ดูวิวและได้คุยกับคน
> f: Do you prefer to go on vacation with friends or with your family? Why? ;; คุณชอบไปเที่ยวกับเพื่อนหรือกับครอบครัวมากกว่า เพราะอะไรคะ
m With friends, because we like the same things. But once a year I go to the sea with my family. ;; กับเพื่อนครับ เพราะเราชอบเหมือนกัน แต่ปีละครั้งผมไปทะเลกับครอบครัวครับ
> f: Where would you like to go next year? ;; ปีหน้าคุณอยากไปเที่ยวที่ไหนคะ
m I would like to go to the mountains in the north, because it is cool there and I have never seen them. ;; ผมอยากไปภูเขาทางเหนือครับ เพราะอากาศเย็นและผมยังไม่เคยไป
`;
})(typeof window !== "undefined" ? window : globalThis);
