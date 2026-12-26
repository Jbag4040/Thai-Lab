/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the A1 practice exam: a short piece of every kind of task in it, with advice, and the answers after each
 * part. One "@" paper is one lesson (js/exam.js, train). Nothing here is taken from the exam itself, or it would no longer
 * measure anything. How the lines work: js/exams.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).A1 = `
@ l 0
= l mc ;; Listen and choose the picture, number or words. ;; ฟังแล้วเลือกภาพ ตัวเลข หรือคำ
i Look at the three choices before you listen. Ask yourself how they differ, and listen for that. ;; ดูตัวเลือกสามข้อก่อนฟัง ถามตัวเองว่าต่างกันตรงไหน แล้วตั้งใจฟังตรงนั้น
i In the exam you hear everything twice. The first time, find the answer. The second time, check it. ;; ในข้อสอบจะได้ฟังสองครั้ง ครั้งแรกหาคำตอบ ครั้งที่สองตรวจคำตอบ
> f: My class starts at ten o'clock. ;; ชั้นเรียนของฉันเริ่มสิบโมงค่ะ
? What time is the class? ;; ชั้นเรียนกี่โมง
* 10:00
- 2:00
- 10:30
> m: This umbrella costs one hundred thirty. ;; ร่มคันนี้หนึ่งร้อยสามสิบบาทครับ
? How much is the umbrella? ;; ร่มราคาเท่าไหร่
* 130
- 113
- 103
> f2: My brother plays the guitar. ;; พี่ชายของฉันเล่นกีตาร์ค่ะ
? What does her brother play? ;; พี่ชายของเธอเล่นอะไร
* 🎸
- ⚽
- 🎹
= l mc ;; Listen and choose the best answer. ;; ฟังแล้วเลือกคำตอบที่เหมาะที่สุด
i Listen to the first word of the question: who, where, when, how much. The right answer fits that word. ;; ฟังคำถามให้ดีว่าถามว่าใคร ที่ไหน เมื่อไหร่ หรือเท่าไหร่ คำตอบต้องตรงกับคำถาม
[th] i Thai question words often come last: ที่ไหน where, กี่โมง what time, เท่าไหร่ how much. ;; คำถามภาษาไทยมักอยู่ท้ายประโยค
> m: Where is the bathroom? ;; ห้องน้ำอยู่ที่ไหนครับ
? What do you say? ;; คุณตอบว่าอะไร
* It's behind the stairs. ;; อยู่ข้างหลังร้านค่ะ
- It's half past two. ;; บ่ายสองโมงครึ่งค่ะ
- Yes, I do. ;; ชอบค่ะ
> f: Do you like seafood? ;; คุณชอบอาหารทะเลไหมคะ
? What do you say? ;; คุณตอบว่าอะไร
* Yes, very much. ;; ชอบมากครับ
- At the market. ;; ที่ตลาดครับ
- She's thirsty. ;; เขาหิวน้ำครับ
> m2: How old is your sister? ;; น้องสาวอายุเท่าไหร่ครับ
? What do you say? ;; คุณตอบว่าอะไร
* She's sixteen. ;; สิบหกปีค่ะ
- She's at school. ;; อยู่ที่โรงเรียนค่ะ
- She's happy. ;; มีความสุขค่ะ
= l mc ;; Listen to the conversations and choose the right answer. ;; ฟังบทสนทนาแล้วเลือกคำตอบที่ถูก
i People often say more than one of the choices. Wait for the end: words such as "no" and "but" change the answer. ;; คนพูดมักพูดถึงตัวเลือกมากกว่าหนึ่งข้อ ฟังให้จบ คำว่า ไม่ และ แต่ ทำให้คำตอบเปลี่ยน
> f: Do you go to work by car? ;; คุณไปทำงานโดยรถใช่ไหมคะ
> m: No, by bus. My wife takes the car. ;; ไม่ใช่ครับ ไปรถเมล์ ภรรยาใช้รถ
? How does the man go to work? ;; ผู้ชายไปทำงานยังไง
* by bus ;; รถเมล์
- by car ;; รถ
- by train ;; รถไฟ
> m: Is this your dog? ;; นี่หมาของคุณใช่ไหมครับ
> f: No, it's my mother's. I have a cat. ;; ไม่ใช่ค่ะ ของแม่ ฉันมีแมว
? What pet does the woman have? ;; ผู้หญิงมีสัตว์เลี้ยงอะไร
* a cat ;; แมว
- a dog ;; หมา
- a bird ;; นก
= l mc ;; Listen to a man at a hotel. Complete the form. ;; ฟังผู้ชายที่โรงแรม เติมข้อมูลในแบบฟอร์ม
i Forms come in the same order as the conversation. Read the headings first, so that you know what comes next. ;; ข้อมูลในแบบฟอร์มเรียงตามบทสนทนา อ่านหัวข้อก่อนจะได้รู้ว่าต่อไปต้องฟังอะไร
>> f: Welcome! What's your name, please? ;; ยินดีต้อนรับค่ะ คุณชื่ออะไรคะ
>> m: Ben. I would like a room for two nights. ;; ผมชื่อเบนครับ ขอห้องหนึ่งห้อง สองคืนครับ
>> f: Okay. How many people? ;; ได้ค่ะ กี่คนคะ
>> m: Three. My wife, my son and me. ;; สามคนครับ ผม ภรรยา และลูกชาย
>> f: Your room number is two hundred six. ;; หมายเลขห้องสองร้อยหกค่ะ
? How many nights? ;; กี่คืน
* 2
- 3
- 6
? How many people? ;; กี่คน
* 3
- 2
- 4
? What is the room number? ;; ห้องหมายเลขอะไร
* 206
- 260
- 216
@ r 0
= r mc ;; Read the short texts. Choose the word that fits. ;; อ่านข้อความสั้น ๆ เลือกคำที่เหมาะ
i Read the whole text before you choose. The word after the gap often tells you more than the word before it. ;; อ่านให้จบก่อนเลือก คำที่อยู่หลังช่องว่างมักช่วยได้มากกว่าคำที่อยู่ข้างหน้า
~ Hello! I am at the ___. I am buying fruit for dinner. ;; สวัสดี ฉันอยู่ที่___ กำลังซื้อผลไม้
? Which word fits? ;; คำไหนเหมาะ
* market ;; ตลาด
- school ;; โรงเรียน
- pool ;; สระว่ายน้ำ
~ Please ___ quiet. The baby is sleeping. ;; กรุณา___ น้องกำลังนอน
? Which word fits? ;; คำไหนเหมาะ
[en] * be
[en] - is
[en] - are
[th] * เงียบ
[th] - วิ่ง
[th] - ร้อน
~ I like this bag, but it is too ___. I only have fifty. ;; ฉันชอบกระเป๋าใบนี้ แต่___เกินไป ฉันมีเงินห้าสิบบาท
? Which word fits? ;; คำไหนเหมาะ
* expensive ;; แพง
- small ;; เล็ก
- blue ;; ถูก
= r match ;; Read the text. Choose the words (A to D) that fit each gap. There is one you do not need. ;; อ่านเรื่องนี้ เลือกคำ A ถึง D ที่เหมาะกับแต่ละช่อง มีหนึ่งข้อที่ไม่ต้องใช้
i Do the easy gaps first. Every choice is used once, so the hard ones get easier. ;; ทำช่องที่ง่ายก่อน แต่ละข้อใช้ครั้งเดียว ช่องที่ยากจะง่ายขึ้นเอง
# My day ;; วันของฉัน
| I get up at six. I have breakfast with (1). Then I go to school (2). In the evening I play (3) with my friends. ;; ฉันตื่นหกโมง กินข้าวเช้ากับ (1) แล้วไปโรงเรียนโดย (2) ตอนเย็นเล่น (3) กับเพื่อน
: by bus ;; รถเมล์
: my mother ;; แม่
: under the table ;; ใต้โต๊ะ
: sports ;; กีฬา
? (1)
* B
? (2)
* A
? (3)
* D
= r match ;; Three people write about their pets. For each question, choose A, B or C. ;; คนสามคนเขียนเรื่องสัตว์เลี้ยง เลือก A, B หรือ C ในแต่ละข้อ
i Read the question first, then look for the same idea in other words: "old" may be "fifteen years". ;; อ่านคำถามก่อน แล้วหาความหมายเดียวกันที่ใช้คำอื่น เช่น แก่ อาจเขียนว่า อายุสิบห้าปี
: Tim. My dog is black and very big. He is fifteen, so he sleeps all day. ;; ทิม หมาของผมสีดำและตัวใหญ่มาก อายุสิบห้าปี เลยนอนทั้งวัน
: Mina. I have two birds. They sing in the morning and I am never late for school. ;; มีนา ฉันมีนกสองตัว ตอนเช้านกร้องเพลง ฉันเลยไม่เคยไปโรงเรียนสาย
: Joe. I want a cat, but my father says no. I look at cats on my phone. ;; โจ ผมอยากมีแมว แต่พ่อไม่ให้ ผมเลยดูแมวในโทรศัพท์
? Whose pet is old? ;; สัตว์เลี้ยงของใครแก่
* A
? Who does not have a pet? ;; ใครไม่มีสัตว์เลี้ยง
* C
? Who gets up because of a pet? ;; ใครตื่นเพราะสัตว์เลี้ยง
* B
= r match ;; Read the notices (A to D) and the sentences. Which notice says the same thing? There is one you do not need. ;; อ่านป้าย A ถึง D และประโยค ป้ายไหนมีความหมายเดียวกัน มีหนึ่งป้ายที่ไม่ต้องใช้
i A notice is short, a sentence is long, and the meaning is the same. Look for "only", "no" and "please". ;; ป้ายสั้น ประโยคยาว แต่ความหมายเหมือนกัน มองหาคำว่า เท่านั้น ห้าม และ กรุณา
: No food in the classroom ;; ห้ามกินอาหารในห้องเรียน
: Closed on Mondays ;; ปิดวันจันทร์
: Cash only ;; รับเงินสดเท่านั้น
: Please wash your hands ;; กรุณาล้างมือ
? You can't pay by card. ;; จ่ายบัตรไม่ได้
* C
? You can't come here every day. ;; มาทุกวันไม่ได้
* B
? You can't eat here. ;; กินข้าวที่นี่ไม่ได้
* A
@ w 0
= w write 25 ;; Write about 25 words. ;; เขียนประมาณ 25 คำ
i Write short sentences that you are sure of. One idea, one sentence. ;; เขียนประโยคสั้น ๆ ที่แน่ใจว่าถูก หนึ่งความคิดต่อหนึ่งประโยค
[en] i Check three things at the end: a capital letter at the start, a period at the end, and -s after he and she. ;; ก่อนส่งตรวจสามอย่าง ขึ้นต้นด้วยตัวใหญ่ จบด้วยจุด และเติม -s หลัง he กับ she
[th] i Thai has no capital letters and no periods. Leave a space where one sentence ends and the next begins. ;; ภาษาไทยไม่มีตัวใหญ่และไม่มีจุด เว้นวรรคเมื่อจบประโยค
? Write about a friend. ;; เขียนเรื่องเพื่อนของคุณ
. name and age ;; ชื่อและอายุ
. what he or she looks like ;; หน้าตาเป็นยังไง
. what you do together ;; ทำอะไรด้วยกัน
m My friend is Lek. She is twenty years old. She is short and has long hair. We are in the same class. On Sundays we play sports and eat noodles. I like her because she is funny. ;; เพื่อนของฉันชื่อเล็ก เขาอายุยี่สิบปี เขาตัวเตี้ยและผมยาว เราเรียนห้องเดียวกัน วันอาทิตย์เราเล่นกีฬาและกินก๋วยเตี๋ยวด้วยกัน ฉันชอบเขาเพราะเขาตลก
= w write 25 ;; Write 20 to 30 words. ;; เขียน 20 ถึง 30 คำ
i A message has a beginning (Hi Tom,) and an end (See you! Ann). They are easy points. ;; ข้อความต้องมีคำขึ้นต้น เช่น สวัสดี และคำลงท้าย ได้คะแนนง่าย ๆ
? Write a message to a friend. You can't come to class today. ;; เขียนข้อความถึงเพื่อน วันนี้คุณไปเรียนไม่ได้
. say why ;; บอกว่าเพราะอะไร
. ask one question ;; ถามคำถามหนึ่งข้อ
m Hi Tom, I can't come to class today because I am sick. I have a headache and I want to sleep. What is the homework? Please send me a message. See you on Monday! Ann ;; สวัสดีทอม วันนี้ฉันไปเรียนไม่ได้เพราะไม่สบาย ฉันปวดหัวและอยากนอน การบ้านคืออะไร ส่งข้อความหาฉันหน่อยนะ เจอกันวันจันทร์ แอน
@ s 0
= s say ;; Answer the questions about yourself. ;; ตอบคำถามเรื่องของคุณ
i Never answer with one word. Say the answer and one thing more: "I'm from Chiang Mai. It's in the north." ;; อย่าตอบคำเดียว ตอบแล้วพูดต่ออีกหนึ่งอย่าง เช่น มาจากเชียงใหม่ อยู่ทางเหนือ
i If you don't understand, ask. "Can you say that again, please?" costs you nothing. ;; ถ้าไม่เข้าใจ ขอให้พูดอีกครั้งได้ ไม่เสียคะแนน
t 0 15
> f: Where do you live? ;; คุณอยู่ที่ไหนคะ
m I live in a small town. My house is next to a school. ;; ผมอยู่ในเมืองเล็ก ๆ บ้านอยู่ข้างโรงเรียนครับ
> f: What do you do in the evening? ;; ตอนเย็นคุณทำอะไรคะ
m I cook dinner, and then I watch a movie with my sister. ;; ผมทำอาหารเย็น แล้วดูหนังกับน้องสาวครับ
= s say ;; The examiner plays a person. Answer, or start. ;; ผู้สอบเล่นเป็นคนอื่น ตอบหรือเริ่มพูดก่อน
i Think of three polite phrases before you begin: "Excuse me", "please" and "thank you". They fit almost everywhere. ;; เตรียมคำสุภาพไว้สามคำ ขอโทษ ขอ และ ขอบคุณ ใช้ได้เกือบทุกสถานการณ์
t 0 15
> f: I work in a restaurant. You want to order. You start. ;; ฉันทำงานในร้านอาหาร คุณอยากสั่งอาหาร คุณพูดก่อนค่ะ
m Hello. I would like soup and rice, please. How much is it? ;; สวัสดีครับ ขอซุปกับข้าวครับ เท่าไหร่ครับ
> f: I'm your friend. I'm very tired today. ;; ฉันเป็นเพื่อนของคุณ วันนี้ฉันเหนื่อยมาก
m Oh, I'm sorry. Why are you tired? Do you want some water? ;; เหรอ ทำไมเหนื่อย ดื่มน้ำไหม
= s say ;; Look at the picture and talk about it. ;; ดูภาพแล้วพูดถึงภาพ
i Start with the place, then the people, then what they are doing. Three sentences are enough. ;; เริ่มจากสถานที่ แล้วพูดถึงคน แล้วบอกว่าเขาทำอะไร สามประโยคก็พอ
t 0 30
p Making som tam
> f: What can you see in this picture? ;; ในภาพนี้คุณเห็นอะไรบ้างคะ
m This is a kitchen or a market. There is a person. She is making food. I can see red chilies and green papaya. ;; ที่นี่เป็นครัวหรือตลาดครับ มีคนหนึ่งคน เขาทำอาหาร ผมเห็นพริกสีแดงและมะละกอสีเขียว
= s say ;; Get ready for 30 seconds. Then talk for 30 seconds. ;; เตรียม 30 วินาที แล้วพูด 30 วินาที
i Plan with question words: who, where, when, why. One sentence for each fills thirty seconds. ;; วางแผนด้วยคำถาม ใคร ที่ไหน เมื่อไหร่ ทำไม ตอบอย่างละหนึ่งประโยคก็ครบสามสิบวินาที
t 30 30
> f: Tell me about your family. ;; เล่าเรื่องครอบครัวของคุณให้ฟังหน่อยค่ะ
m There are four people in my family. My father is a taxi driver and my mother is a nurse. I have one brother. He is tall and likes music. On Sundays we eat together. ;; ครอบครัวของผมมีสี่คน พ่อขับแท็กซี่ แม่เป็นพยาบาล ผมมีพี่ชายหนึ่งคน เขาสูงและชอบดนตรี วันอาทิตย์เรากินข้าวด้วยกันครับ
`;
})(typeof window !== "undefined" ? window : globalThis);
