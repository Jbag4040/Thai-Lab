/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The A1 practice exam. Its shape follows the public description of an accredited A1 exam (LanguageCert International
 * ESOL A1); every text, question and recording was written for Thai Lab. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  g.EXAM_SIDES = ["en", "th"]; /* the order of the two languages in every exam file */
  /* Names and words of the A1 and A2 exams that the course has no reading for: shown to learners who cannot read the
   * script yet, under what they hear and choose from. */
  g.EXAM_SOUNDS = Object.fromEntries("แคนาดา khaae-naa-daa|นีน่า nii-nâa|ลีน่า lii-nâa|ทีน่า thii-nâa|อังคาร ang-khaan|พฤหัส phá-rúe-hàt|ต้อนรับ dtâawn-ráp|เบนจามิน been-jaa-min|เบน been|สุขสันต์ sùk-sǎn|เยอะ yóe|อ้าว âao|บี bii|แขก khàaek|ดึก dùek|แอน aaen|ชานชาลา chaan-chaa-laa|โปรดทราบ bpròot-sâap|กีตาร์ gii-dtâa|ลิน lin|ทอม thaawm|เมย์ mee|พอล phaawn|จิม jim|เอ็มม่า em-mâa|ออฟฟิศ áawf-fít|เหล่านี้ lào-níi|กางเต็นท์ gaang-dtén|แมลง má-laaeng|เล็ก ๆ lék-lék|วิว wiu".split("|").map((x) => { const i = x.lastIndexOf(" "); return [x.slice(0, i), x.slice(i + 1)]; }));
  (g.EXAM_TEXT = g.EXAM_TEXT || {}).A1 = `
@ L 20
= l mc ;; You will hear seven short sentences. Choose the picture, number or words that match. ;; คุณจะได้ยินประโยคสั้น ๆ เจ็ดประโยค เลือกภาพ ตัวเลข หรือคำที่ตรงกับที่ได้ยิน
> f: The train leaves at half past eight. ;; รถไฟออกแปดโมงครึ่งค่ะ
? What time is the train? ;; รถไฟออกกี่โมง
* 8:30
- 7:30
- 8:15
> m: My phone number is four one nine, two zero six. ;; เบอร์โทรของผมคือ สี่ หนึ่ง เก้า สอง ศูนย์ หก ครับ
? What is the phone number? ;; เบอร์โทรอะไร
* 419206
- 419260
- 491206
> f2: It's raining today, so take an umbrella. ;; วันนี้ฝนตก เอาร่มไปด้วยนะคะ
? What is the weather like? ;; วันนี้อากาศเป็นยังไง
* 🌧️
- ☀️
- 🌬️
> m2: I would like fish and rice, please. ;; ขอปลากับข้าวครับ
? What does he order? ;; เขาสั่งอะไร
* 🐟 🍚
- 🍗 🍚
- 🐟 🍞
> f: My father is a doctor. ;; พ่อของฉันเป็นหมอค่ะ
? What does her father do? ;; พ่อของเธอทำงานอะไร
* 👨‍⚕️
- 👨‍🍳
- 👨‍🏫
> m: The cat is under the chair. ;; แมวอยู่ใต้เก้าอี้ครับ
? Where is the cat? ;; แมวอยู่ที่ไหน
* under the chair ;; ใต้เก้าอี้
- on the chair ;; บนเก้าอี้
- next to the chair ;; ข้างเก้าอี้
> f2: This bag costs two hundred fifty. ;; กระเป๋าใบนี้สองร้อยห้าสิบบาทค่ะ
? How much is the bag? ;; กระเป๋าราคาเท่าไหร่
* 250
- 215
- 520

= l mc ;; You will hear seven sentences or questions. Choose the best answer to each. ;; คุณจะได้ยินประโยคหรือคำถามเจ็ดข้อ เลือกคำตอบที่เหมาะที่สุด
> m: How are you today? ;; สบายดีไหมครับ
? What do you say? ;; คุณตอบว่าอะไร
* I'm fine, thank you. ;; สบายดีค่ะ
- I'm from Canada. ;; มาจากแคนาดาค่ะ
- It's Monday. ;; วันจันทร์ค่ะ
> f: Where are you from? ;; คุณมาจากไหนคะ
? What do you say? ;; คุณตอบว่าอะไร
* I'm from Japan. ;; มาจากญี่ปุ่นครับ
- At seven o'clock. ;; เจ็ดโมงครับ
- I'm twenty. ;; อายุยี่สิบครับ
> m2: Would you like some coffee? ;; ดื่มกาแฟไหมครับ
? What do you say? ;; คุณตอบว่าอะไร
* Yes, please. ;; ดื่มค่ะ ขอบคุณค่ะ
- Yes, I am. ;; ใช่ ฉันเป็นครูค่ะ
- It's over there. ;; อยู่ที่นั่นค่ะ
> f2: How much is this shirt? ;; เสื้อตัวนี้ราคาเท่าไหร่คะ
? What do you say? ;; คุณตอบว่าอะไร
* It's twenty dollars. ;; สามร้อยบาทครับ
- It's blue. ;; สีฟ้าครับ
- It's in the bag. ;; อยู่ในถุงครับ
> m: I'm sorry, I'm late. ;; ขอโทษครับ ผมมาสาย
? What do you say? ;; คุณตอบว่าอะไร
* That's all right. ;; ไม่เป็นไรค่ะ
- Nice to meet you. ;; ยินดีที่ได้รู้จักค่ะ
- Very delicious. ;; อร่อยมากค่ะ
> f: What time do you get up? ;; คุณตื่นกี่โมงคะ
? What do you say? ;; คุณตอบว่าอะไร
* At six thirty. ;; หกโมงครึ่งครับ
- By bus. ;; ไปรถเมล์ครับ
- With my brother. ;; กับพี่ชายครับ
> m2: Can you help me, please? ;; ช่วยผมหน่อยได้ไหมครับ
? What do you say? ;; คุณตอบว่าอะไร
* Yes, of course. ;; ได้ค่ะ
- No, I'm not. ;; ไม่ใช่ค่ะ
- Yes, it is. ;; มีค่ะ

= l mc ;; You will hear six short conversations. Choose the right answer. ;; คุณจะได้ยินบทสนทนาสั้น ๆ หกบท เลือกคำตอบที่ถูกต้อง
> f: Excuse me, where is the bank? ;; ขอโทษค่ะ ธนาคารอยู่ที่ไหนคะ
> m: It's over there, next to the hotel. ;; อยู่ที่นั่นครับ ข้างโรงแรม
? Where is the bank? ;; ธนาคารอยู่ที่ไหน
* next to the hotel ;; ข้างโรงแรม
- behind the market ;; หลังตลาด
- in front of the school ;; หน้าโรงเรียน
> m2: Are you hungry? ;; หิวไหมครับ
> f2: No, but I'm very thirsty. ;; ไม่หิวค่ะ แต่หิวน้ำมาก
? What does the woman want? ;; ผู้หญิงอยากทำอะไร
* to drink something ;; ดื่มน้ำ
- to eat something ;; กินข้าว
- to sleep ;; นอน
> f: Is that your sister in the picture? ;; คนในรูปเป็นน้องสาวของคุณไหมคะ
> m: No, that's my wife. ;; ไม่ใช่ครับ เป็นภรรยาของผม
? Who is in the picture? ;; ใครอยู่ในรูป
* the man's wife ;; ภรรยาของผู้ชาย
- the man's sister ;; น้องสาวของผู้ชาย
- the man's mother ;; แม่ของผู้ชาย
> m: Let's go to the beach tomorrow. ;; พรุ่งนี้ไปทะเลกันไหมครับ
> f: I can't. I have to work. How about Sunday? ;; ไปไม่ได้ค่ะ ฉันต้องทำงาน วันอาทิตย์ได้ไหมคะ
> m: Sunday is good. ;; วันอาทิตย์ได้ครับ
? When will they go to the beach? ;; เขาจะไปทะเลวันไหน
* on Sunday ;; วันอาทิตย์
- tomorrow ;; พรุ่งนี้
- today ;; วันนี้
> f2: How do you go to work? ;; คุณไปทำงานยังไงคะ
> m2: I usually take the bus, but today I walked. ;; ปกติผมไปรถเมล์ แต่วันนี้ผมเดินมาครับ
? How did the man go to work today? ;; วันนี้ผู้ชายไปทำงานยังไง
* on foot ;; เดิน
- by bus ;; รถเมล์
- by taxi ;; แท็กซี่
> m: This black bag is nice. ;; กระเป๋าสีดำใบนี้สวยนะครับ
> f: Yes, but it's too big. I'll take the red one. ;; สวยค่ะ แต่ใหญ่เกินไป ฉันเอาใบสีแดงค่ะ
? Which bag will the woman buy? ;; ผู้หญิงจะซื้อกระเป๋าสีอะไร
* the red one ;; สีแดง
- the black one ;; สีดำ
- the white one ;; สีขาว

= l mc ;; You will hear a woman at a language school. Complete the form. ;; คุณจะได้ยินผู้หญิงคนหนึ่งที่โรงเรียนสอนภาษา เติมแบบฟอร์มให้ครบ
>> m: Good morning. Welcome to our language school. What's your name? ;; สวัสดีครับ ยินดีต้อนรับ คุณชื่ออะไรครับ
>> f: Hello. My name is Nina. ;; สวัสดีค่ะ ฉันชื่อนีน่าค่ะ
>> m: Where are you from, Nina? ;; คุณนีน่ามาจากไหนครับ
>> f: I'm from Germany, but I live here now. ;; มาจากเยอรมันค่ะ แต่ตอนนี้อยู่ที่นี่
>> m: And what do you do? ;; คุณทำงานอะไรครับ
>> f: I'm a nurse. I work at the hospital near here. ;; เป็นพยาบาลค่ะ ทำงานที่โรงพยาบาลใกล้ที่นี่
>> m: Can I have your phone number, please? ;; ขอเบอร์โทรด้วยครับ
>> f: Yes. It's five five three, eight zero two. ;; ห้า ห้า สาม แปด ศูนย์ สอง ค่ะ
>> m: Thank you. Our new class starts on Tuesday. ;; ขอบคุณครับ ห้องเรียนใหม่เริ่มวันอังคารครับ
>> f: Tuesday is fine. But I work in the morning. ;; วันอังคารได้ค่ะ แต่ตอนเช้าฉันทำงาน
>> m: No problem. The class is at six in the evening. ;; ไม่มีปัญหาครับ เรียนตอนหกโมงเย็นครับ
>> f: Great. See you on Tuesday. ;; ดีค่ะ เจอกันวันอังคารค่ะ
? First name: ___ ;; ชื่อ: ___
* Nina ;; นีน่า
- Lena ;; ลีน่า
- Tina ;; ทีน่า
? Country: ___ ;; ประเทศ: ___
* Germany ;; เยอรมัน
- France ;; ฝรั่งเศส
- China ;; จีน
? Job: ___ ;; อาชีพ: ___
* nurse ;; พยาบาล
- teacher ;; ครู
- student ;; นักเรียน
? Phone number: ___ ;; เบอร์โทร: ___
* 553802
- 553820
- 535802
? First day of class: ___ ;; เริ่มเรียนวัน: ___
* Tuesday ;; อังคาร
- Thursday ;; พฤหัส
- Monday ;; จันทร์
? Time: ___ ;; เวลา: ___
* 6 p.m. ;; หกโมงเย็น
- 6 a.m. ;; หกโมงเช้า
- 4 p.m. ;; สี่โมงเย็น

@ RW 80
= r mc ;; Read the six short texts. Choose the word that fits. ;; อ่านข้อความสั้น ๆ หกข้อความ เลือกคำที่ถูกต้อง
? Hi Sam, I'm at the market. Do you want some ___? They have bananas and mangoes. ;; แซม ฉันอยู่ที่ตลาด เอา___ไหม มีกล้วยกับมะม่วง
* fruit ;; ผลไม้
- shoes ;; รองเท้า
- water ;; น้ำ
? My brother is tall, but I am ___. ;; พี่ชายของฉันสูง แต่ฉัน___
* short ;; เตี้ย
- old ;; แก่
- hungry ;; หิว
? The restaurant is ___ on Mondays. Please come on Tuesday. ;; วันจันทร์ร้านอาหาร___ มาวันอังคารนะคะ
* closed ;; ปิด
- open ;; เปิด
- hot ;; ร้อน
? I go to bed ___ eleven o'clock. ;; ฉันนอน___ห้าทุ่ม
* at ;; ตอน
- on ;; บน
- in ;; ใน
? It's very hot today. Please open the ___. ;; วันนี้ร้อนมาก ช่วยเปิด___หน่อยค่ะ
* window ;; หน้าต่าง
- table ;; โต๊ะ
- chair ;; เก้าอี้
? "___ is your birthday?" "It's in May." ;; "วันเกิดของคุณ___" "เดือนพฤษภาคมค่ะ"
* When ;; เมื่อไหร่
- Where ;; ที่ไหน
- Who ;; ใคร

= r match ;; Read the text. Choose the words (A to F) that fit each gap. There is one you do not need. ;; อ่านเรื่องนี้ เลือกข้อ A ถึง F เติมในช่องว่าง มีหนึ่งข้อที่ไม่ต้องใช้
# My day ;; วันของฉัน
| My name is Dao. I live in a small house (1). Every morning I get up at six and (2). I go to work (3) because my office is far away. In the evening I cook dinner, and then (4). On Saturdays I don't work, so (5). ;; ฉันชื่อดาว ฉันอยู่บ้านเล็ก (1) ทุกเช้าฉันตื่นหกโมงแล้ว (2) ฉันไปทำงาน (3) เพราะที่ทำงานอยู่ไกล ตอนเย็นฉันทำอาหาร แล้ว (4) วันเสาร์ฉันไม่ทำงาน ฉันจึง (5)
: I watch TV ;; ดูทีวี
: by train ;; โดยรถไฟ
: with my parents and my dog ;; กับพ่อแม่และหมา
: very delicious ;; อร่อยมาก
: take a shower ;; อาบน้ำ
: I get up late ;; ตื่นสาย
? (1)
* C
? (2)
* E
? (3)
* B
? (4)
* A
? (5)
* F

= r match ;; Four people write about their free time. For each question, choose A, B, C or D. ;; คนสี่คนเขียนเรื่องเวลาว่าง เลือก A, B, C หรือ D ในแต่ละข้อ
: Ben. I love music. I play the guitar with my friends every Friday. I don't like sports. ;; เบน ผมชอบดนตรีมาก ผมเล่นกีตาร์กับเพื่อนทุกวันศุกร์ ผมไม่ชอบกีฬา
: Fah. On Sundays I go to the beach with my sister. We swim, and then we eat seafood. ;; ฟ้า วันอาทิตย์ฉันไปทะเลกับพี่สาว เราว่ายน้ำ แล้วกินอาหารทะเล
: Mina. I read at home. I have more than one hundred books! I also have two cats. ;; มีนา ฉันอ่านหนังสือที่บ้าน ฉันมีหนังสือมากกว่าหนึ่งร้อยเล่ม ฉันมีแมวสองตัวด้วย
: Leo. I cook for my family on Saturdays. My children like my soup. I buy the vegetables at the market. ;; ลีโอ วันเสาร์ผมทำอาหารให้ครอบครัว ลูกของผมชอบซุปของผม ผมซื้อผักที่ตลาด
? Who goes to the sea? ;; ใครไปทะเล
* B
? Who has pets? ;; ใครมีสัตว์ที่บ้าน
* C
? Who makes food? ;; ใครทำอาหาร
* D
? Who plays music? ;; ใครเล่นดนตรี
* A
? Who goes out with a sister? ;; ใครไปเที่ยวกับพี่สาว
* B
? Who has children? ;; ใครมีลูก
* D
? Who does not like sports? ;; ใครไม่ชอบกีฬา
* A

= r match ;; Read the notices (A to I) and the sentences. Which notice says the same thing? There is one you do not need. ;; อ่านป้าย A ถึง I และประโยคด้านล่าง ป้ายไหนมีความหมายเหมือนกัน มีหนึ่งป้ายที่ไม่ต้องใช้
: No smoking ;; ห้ามสูบบุหรี่
: Pool open 6 a.m. to noon ;; สระว่ายน้ำเปิดหกโมงเช้าถึงเที่ยง
: Please take off your shoes ;; กรุณาถอดรองเท้า
: This bathroom is out of order ;; ห้องน้ำเสีย
: Buy two, get one free ;; ซื้อสองแถมหนึ่ง
: Quiet, please. Exam today. ;; กรุณาเงียบ วันนี้มีสอบ
: Staff only ;; เฉพาะพนักงาน
: Cash only ;; รับเงินสดเท่านั้น
: Parking for customers ;; ที่จอดรถสำหรับลูกค้า
? You cannot use this. ;; ใช้ไม่ได้
* D
? You cannot pay by card here. ;; ที่นี่จ่ายด้วยบัตรไม่ได้
* H
? You must not smoke here. ;; สูบบุหรี่ที่นี่ไม่ได้
* A
? You pay for two and take home three. ;; จ่ายเงินสองชิ้น แต่ได้สามชิ้น
* E
? Only people who work here can come in. ;; คนที่ทำงานที่นี่เท่านั้นที่เข้าได้
* G
? You can swim here in the morning. ;; ตอนเช้ามาว่ายน้ำได้
* B
? Do not talk loudly. ;; อย่าพูดเสียงดัง
* F
? Do not wear shoes here. ;; อย่าใส่รองเท้าเข้ามา
* C

= w write 30 ;; Write about 30 words. ;; เขียนประมาณ 30 คำ
? Write four sentences about your family or a friend. ;; เขียนสี่ประโยคเกี่ยวกับครอบครัวหรือเพื่อนของคุณ
. who the person is ;; เขาเป็นใคร
. what he or she does ;; เขาทำอะไร
. what he or she likes ;; เขาชอบอะไร
m My best friend is Joy. She is twenty-five and she is a teacher. She lives near the river with her mother. She likes music and Thai food, and we eat together every Sunday. ;; เพื่อนของฉันชื่อจอย เขาอายุยี่สิบห้าและเป็นครู เขาอยู่ใกล้แม่น้ำกับแม่ เขาชอบดนตรีและอาหารไทย เรากินข้าวด้วยกันทุกวันอาทิตย์
= w write 25 ;; Write 20 to 30 words. ;; เขียน 20 ถึง 30 คำ
? Write a message to a friend. Invite your friend to dinner. ;; เขียนข้อความถึงเพื่อน ชวนเพื่อนมากินข้าวเย็น
. say when ;; บอกว่าเมื่อไหร่
. say what you will eat ;; บอกว่าจะกินอะไร
m Hi Nan! Do you want to come to my house for dinner on Friday? Come at seven. We will have fried rice and fish soup. See you! ;; สวัสดีแนน วันศุกร์มากินข้าวเย็นที่บ้านฉันไหม มาตอนหนึ่งทุ่มนะ เราจะกินข้าวผัดกับแกงปลา เจอกันนะ

@ S 6
= s say ;; The examiner asks about you. ;; ผู้สอบถามเรื่องของคุณ
t 0 15
> f: Hello. What's your name? How do you spell it? ;; สวัสดีค่ะ คุณชื่ออะไรคะ
m My name is Anna. A, N, N, A. ;; ผมชื่อเบนครับ ชื่อจริงชื่อเบนจามินครับ
> f: Where are you from? ;; คุณมาจากไหนคะ
m I'm from Thailand, from Chiang Mai. ;; มาจากอเมริกาครับ
> f: What do you do? ;; คุณทำงานอะไรคะ
m I'm a student. I study at a school near my house. ;; ผมเป็นครูครับ ทำงานที่โรงเรียนใกล้บ้าน
> f: What do you like to eat? ;; คุณชอบกินอะไรคะ
m I like noodles and fruit, but I don't like fish. ;; ผมชอบกินก๋วยเตี๋ยวกับผลไม้ แต่ไม่ชอบปลาครับ
> f: What do you do on Sundays? ;; วันอาทิตย์คุณทำอะไรคะ
m I get up late and go to the market with my mother. ;; ผมตื่นสายแล้วไปตลาดกับแม่ครับ
= s say ;; The examiner plays a person. Answer, or start the conversation. ;; ผู้สอบเล่นเป็นคนอื่น ตอบ หรือเริ่มพูดก่อน
t 0 15
> f: I work in a shop. You want to buy some water. You start. ;; ฉันเป็นคนขายของ คุณอยากซื้อน้ำ คุณพูดก่อนค่ะ
m Hello. Can I have a bottle of water, please? How much is it? ;; สวัสดีครับ ขอน้ำหนึ่งขวดครับ เท่าไหร่ครับ
> f: I'm your friend. It's my birthday today! ;; ฉันเป็นเพื่อนของคุณ วันนี้เป็นวันเกิดของฉัน
m Happy birthday! How old are you today? ;; สุขสันต์วันเกิดครับ อายุเท่าไหร่แล้วครับ
> f: We are on the street. You don't know where the train station is. You start. ;; เราอยู่บนถนน คุณไม่รู้ว่าสถานีรถไฟอยู่ที่ไหน คุณพูดก่อนค่ะ
m Excuse me, where is the train station, please? ;; ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ
= s say ;; Look at the picture and talk about it. ;; ดูภาพแล้วพูดถึงภาพ
t 0 30
p A family dinner
> f: What can you see in this picture? ;; ในภาพนี้คุณเห็นอะไรบ้างคะ
m I can see a family. They are having dinner. There is rice and soup on the table. They look happy. ;; ผมเห็นครอบครัวหนึ่งครับ เขากินข้าวเย็นด้วยกัน มีข้าวและแกง ทุกคนดูมีความสุขครับ
p A fruit stall
> f: And in this picture? What is the same, and what is different? ;; แล้วภาพนี้ล่ะคะ อะไรเหมือนกัน อะไรไม่เหมือนกัน
m There is food in both pictures. But here a person sells fruit at a market. In the first picture the people are at home. ;; สองภาพมีอาหารเหมือนกันครับ แต่ภาพนี้มีคนขายผลไม้ที่ตลาด ภาพแรกคนอยู่ที่บ้านครับ
= s say ;; You have 30 seconds to get ready. Then talk for 30 seconds. ;; มีเวลาเตรียม 30 วินาที แล้วพูด 30 วินาที
t 30 30
> f: Tell me about your home. ;; เล่าเรื่องบ้านของคุณให้ฟังหน่อยค่ะ
m I live in a small house with my family. It has two bedrooms and a kitchen. My room is small, but I like it because it has a big window. There is a market near my house. ;; บ้านของผมเล็กครับ มีสองห้องนอนและครัว ผมอยู่กับครอบครัว ห้องของผมเล็กแต่ผมชอบ เพราะมีหน้าต่างใหญ่ ใกล้บ้านมีตลาดครับ
t 0 15
> f: Who do you live with? ;; คุณอยู่กับใครคะ
m I live with my parents and my little brother. ;; ผมอยู่กับพ่อแม่และน้องชายครับ
> f: What is near your home? ;; ใกล้บ้านของคุณมีอะไรบ้างคะ
m There is a school, a temple and a coffee shop. ;; มีโรงเรียน วัด และร้านกาแฟครับ
`;
})(typeof window !== "undefined" ? window : globalThis);
