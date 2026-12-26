/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the A2 practice exam: a short piece of every kind of task in it, with advice, and the answers after each
 * part. One "@" paper is one lesson (js/exam.js, train). Nothing here is taken from the exam itself, or it would no longer
 * measure anything. How the lines work: js/exams.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).A2 = `
@ l 0
= l mc ;; Listen and choose the right picture. ;; ฟังแล้วเลือกภาพที่ถูกต้อง
i All three things are usually mentioned. Ask which one is true now, or which one they chose in the end. ;; ปกติจะพูดถึงทั้งสามอย่าง ถามตัวเองว่าอันไหนจริงตอนนี้ หรือสุดท้ายเลือกอันไหน
> f: Are we going camping this weekend? ;; เสาร์อาทิตย์นี้เราไปกางเต็นท์กันไหม
> m: There's going to be a storm. Let's see a movie instead. ;; พายุจะมา ไปดูหนังกันดีกว่า
> f: Okay. I'll buy the tickets. ;; ได้ ฉันจะซื้อตั๋วเอง
? What will they do? ;; เขาจะทำอะไรกัน
* 🎬
- ⛺
- 🏊
> m: Did you bring your camera? ;; เอากล้องมาหรือเปล่าครับ
> f: No, I forgot it. But I have my phone and an umbrella. ;; เปล่าค่ะ ลืม แต่มีโทรศัพท์กับร่ม
? What did the woman forget? ;; ผู้หญิงลืมอะไร
* 📷
- 📱
- ☂️
= l gap ;; Listen to a message about a trip. Write one word or a number in each gap. ;; ฟังข้อความเรื่องทริป เติมคำเดียวหรือตัวเลขในแต่ละช่อง
i Before you listen, decide what each gap needs: a time, a price, a place, a name. ;; ก่อนฟัง คิดว่าแต่ละช่องต้องการอะไร เวลา ราคา สถานที่ หรือชื่อ
i Write exactly the word you hear. One word is enough, and you may write numbers as digits. ;; เขียนคำที่ได้ยิน คำเดียวก็พอ ตัวเลขเขียนเป็นเลขได้
# River trip ;; ทริปล่องแม่น้ำ
>> f: Hello, everyone. Our river trip is on Sunday. ;; สวัสดีค่ะทุกคน ทริปล่องแม่น้ำของเราวันอาทิตย์นี้ค่ะ
>> f: We meet in front of the bakery at seven fifteen in the morning. ;; เจอกันหน้าร้านขนมปังตอนเจ็ดโมงสิบห้านาที
>> f: The trip costs three hundred fifty for each person. Please bring a hat. ;; ค่าทริปคนละสามร้อยห้าสิบบาท กรุณาเอาหมวกมาด้วยนะคะ
? Meet in front of the ___ ;; เจอกันหน้า___
+ bakery ;; ร้านขนมปัง
? Price: ___ ;; ราคา ___ บาท
+ 350 / three hundred fifty ;; 350 / สามร้อยห้าสิบ
? Bring a ___ ;; เอา___มาด้วย
+ hat ;; หมวก
= l mc ;; Listen to two friends talking about a party. Choose the right answer. ;; ฟังเพื่อนสองคนคุยเรื่องงานเลี้ยง เลือกคำตอบที่ถูก
i The questions follow the order of the conversation. If you miss one, let it go and wait for the next. ;; คำถามเรียงตามบทสนทนา ถ้าพลาดข้อหนึ่งให้ปล่อยไปก่อน แล้วรอฟังข้อต่อไป
>> m: Why didn't you come to the party last night? ;; เมื่อคืนทำไมไม่มางานเลี้ยงล่ะ
>> f: I wanted to, but my baby was sick, so I stayed at home. How was it? ;; อยากไป แต่ลูกไม่สบาย เลยอยู่บ้าน เป็นยังไงบ้าง
>> m: The music was wonderful, but there wasn't enough food. ;; ดนตรียอดเยี่ยม แต่อาหารไม่พอ
>> f: Oh no! When is the next one? ;; เสียดาย แล้วครั้งต่อไปเมื่อไหร่
>> m: Next month, at my office. Bring your husband too. ;; เดือนหน้า ที่บริษัทของฉัน พาสามีมาด้วยนะ
? Why did the woman stay at home? ;; ทำไมผู้หญิงอยู่บ้าน
* Her child was ill. ;; ลูกไม่สบาย
- She was tired. ;; เหนื่อย
- She forgot about the party. ;; ลืม
? What was the problem at the party? ;; งานเลี้ยงมีปัญหาอะไร
* the food ;; อาหาร
- the music ;; ดนตรี
- the guests ;; แขก
? Where will the next party be? ;; งานเลี้ยงครั้งต่อไปอยู่ที่ไหน
* at the man's office ;; ที่บริษัทของผู้ชาย
- at the woman's house ;; ที่บ้านของผู้หญิง
- in a restaurant ;; ที่ร้านอาหาร
= l match ;; Listen to two people talking about their family. What does each person do in his or her free time? There are two you do not need. ;; ฟังสองคนคุยเรื่องครอบครัว เวลาว่างแต่ละคนทำอะไร มีสองข้อที่ไม่ต้องใช้
i Cross out each choice as you use it. The people come in the same order as the questions. ;; ใช้ข้อไหนแล้วขีดออก คนจะถูกพูดถึงตามลำดับคำถาม
: cooking ;; ทำอาหาร
: swimming ;; ว่ายน้ำ
: playing the guitar ;; เล่นกีตาร์
: reading ;; อ่านหนังสือ
: taking photos ;; ถ่ายรูป
>> f: What does your father do on weekends? ;; เสาร์อาทิตย์พ่อของคุณทำอะไรคะ
>> m: He used to swim, but now he is always in the kitchen. He tries a new recipe every week. ;; เมื่อก่อนพ่อว่ายน้ำ แต่ตอนนี้อยู่ในครัวตลอด ลองวิธีทำใหม่ทุกสัปดาห์
>> f: And your sister? ;; แล้วพี่สาวล่ะคะ
>> m: She got a camera for her birthday, so she is always outside with it. ;; พี่ได้กล้องเป็นของขวัญวันเกิด เลยออกไปข้างนอกกับกล้องตลอด
>> f: And your brother? He loves music, doesn't he? ;; แล้วน้องชายล่ะ เขาชอบดนตรีใช่ไหม
>> m: He likes to listen, but what he really does all day is read. ;; เขาชอบฟัง แต่จริง ๆ แล้วเขาอ่านหนังสือทั้งวัน
? Father ;; พ่อ
* A
? Sister ;; พี่สาว
* E
? Brother ;; น้องชาย
* D
@ r 0
= r mc ;; Read the short texts. What does each one say? ;; อ่านข้อความสั้น ๆ แต่ละข้อความหมายความว่าอะไร
i The wrong choices use the same words as the text. Choose by meaning, not by the words you recognize. ;; ข้อที่ผิดมักใช้คำเดียวกับข้อความ เลือกจากความหมาย ไม่ใช่จากคำที่คุ้นตา
~ Ann, your sister called. She'll be an hour late. Can you start dinner without her? Dad ;; แอน พี่สาวโทรมา จะมาช้าหนึ่งชั่วโมง ลูกเริ่มทำอาหารเย็นก่อนเลยนะ พ่อ
? What does Dad want Ann to do? ;; พ่ออยากให้แอนทำอะไร
* begin to cook ;; เริ่มทำอาหาร
- call her sister ;; โทรหาพี่สาว
- wait for an hour ;; รอหนึ่งชั่วโมง
~ FOR SALE: child's bicycle, one year old. My son is too tall for it now! Call Lek. ;; ขายจักรยานเด็ก ใช้มาหนึ่งปี ตอนนี้ลูกชายผมสูงเกินไปแล้ว โทรหาเล็ก
? Why is Lek selling the bicycle? ;; ทำไมเล็กขายจักรยาน
* His son has grown. ;; ลูกชายโตแล้ว
- It is broken. ;; จักรยานเสีย
- He wants a car. ;; อยากได้รถ
= r match ;; Three people write about a trip. For each question, choose A, B or C. ;; คนสามคนเขียนเรื่องทริป เลือก A, B หรือ C ในแต่ละข้อ
i Underline the key word in the question: "first", "alone", "money". Then look for it in all three texts. ;; หาคำสำคัญในคำถาม เช่น ครั้งแรก คนเดียว เงิน แล้วหาในทั้งสามเรื่อง
: Nan. I went to the mountains by myself. At first I was afraid, but the people were kind. I spent almost nothing, because a family let me stay with them. ;; แนน ฉันไปภูเขาคนเดียว ตอนแรกกลัว แต่คนใจดี ฉันแทบไม่ได้ใช้เงิน เพราะครอบครัวหนึ่งให้พักด้วย
: Paul. We took the night train to the beach. My little brother had never seen the sea, and he ran into it with his shoes on! ;; พอล เรานั่งรถไฟกลางคืนไปทะเล น้องชายผมไม่เคยเห็นทะเลมาก่อน เขาวิ่งลงน้ำทั้งที่ใส่รองเท้า
: Mek. The hotel was wonderful, but the weather wasn't. It rained for five days. We played cards and ate too much. ;; เมฆ โรงแรมยอดเยี่ยม แต่อากาศไม่ดี ฝนตกห้าวัน เราเล่นไพ่และกินมากเกินไป
? Who had bad weather? ;; ใครเจออากาศไม่ดี
* C
? Who traveled alone? ;; ใครเดินทางคนเดียว
* A
? Who writes about somebody's first time? ;; ใครเขียนเรื่องครั้งแรกของคนอื่น
* B
= r mc ;; Read the text and choose the best word for each gap. ;; อ่านเรื่องนี้แล้วเลือกคำที่ดีที่สุดสำหรับแต่ละช่อง
i Put each choice into the sentence and read it to yourself. Only one sounds right with the words around it. ;; ลองใส่แต่ละคำแล้วอ่านในใจ มีคำเดียวที่เข้ากับคำรอบ ๆ
# The gecko ;; ตุ๊กแก
[en] | Geckos are small animals that (1) in many Thai houses. They come out at night to (2) insects, so most people are happy to have them. A gecko can walk (3) a wall and even across the ceiling.
[th] | ตุ๊กแกเป็นสัตว์ตัวเล็กที่ (1) ในบ้านคนไทยหลายบ้าน มันออกมาตอนกลางคืนเพื่อ (2) แมลง คนส่วนใหญ่จึงชอบ ตุ๊กแกเดิน (3) กำแพงได้
? (1)
[en] * live
[en] - sit down
[en] - grow
[th] * อยู่
[th] - ขาย
[th] - เรียน
? (2)
[en] * catch
[en] - drink
[en] - keep
[th] * กิน
[th] - ดื่ม
[th] - ใส่
? (3)
[en] * up
[en] - in
[en] - between
[th] * บน
[th] - ใน
[th] - ระหว่าง
= r gap ;; Read the message. Write ONE word in each gap. ;; อ่านข้อความ เติมคำเดียวในแต่ละช่อง
[en] i The missing words are the little ones: is, was, to, at, for, the, a, are, you, much. ;; คำที่หายไปมักเป็นคำเล็ก ๆ เช่น is, was, to, at, for, the, a, are, you, much
[th] i The missing words are the little ones: ที่, ให้, กับ, ไหม, แล้ว, ว่า, เพราะ. ;; คำที่หายไปมักเป็นคำเล็ก ๆ
[en] | Hi Bee, thanks (1) your email. I'm sorry I didn't write sooner, but I (2) been very busy. Would you like (3) come to my house on Saturday? See you, Joy
[th] | สวัสดีบี ขอบคุณ (1) อีเมล ขอโทษที่ตอบช้า (2) ช่วงนี้ฉันยุ่งมาก วันเสาร์มาที่บ้านฉัน (3) เจอกันนะ จอย
? (1)
[en] + for
[th] + สำหรับ
? (2)
[en] + have
[th] + เพราะ
? (3)
[en] + to
[th] + ไหม
@ w 0
= w write 25 ;; Write 25 words or more. ;; เขียน 25 คำขึ้นไป
i Answer every point, one after the other. A missing point costs more than a spelling mistake. ;; ตอบให้ครบทุกข้อ ข้อที่ขาดไปเสียคะแนนมากกว่าคำที่สะกดผิด
? Your friend Pat wants to visit you next weekend. Write an email to Pat. ;; เพื่อนชื่อแพทอยากมาหาคุณเสาร์อาทิตย์หน้า เขียนอีเมลถึงแพท
. say you are happy ;; บอกว่าดีใจ
. say how to get to your house ;; บอกว่ามาบ้านคุณยังไง
. suggest something to do ;; เสนอว่าจะทำอะไรกัน
m Hi Pat, I'm so happy that you are coming! Take the train to the last station and call me. My house is five minutes from there. On Saturday we can go to the night market and eat seafood. Do you like insects? Ha ha! See you soon, Ann ;; สวัสดีแพท ดีใจมากที่จะมา นั่งรถไฟไปสถานีสุดท้ายแล้วโทรหาฉัน บ้านฉันอยู่ห่างแค่ห้านาที วันเสาร์เราไปตลาดกลางคืนและกินอาหารทะเลกันนะ แพทกินแมลงไหม แล้วเจอกัน แอน
= w write 35 ;; Look at the three pictures. Write the story they show, in 35 words or more. ;; ดูภาพสามภาพ เขียนเรื่องจากภาพ 35 คำขึ้นไป
i Write at least one sentence for each picture, all in the past, and join them: first, then, suddenly, in the end. ;; เขียนอย่างน้อยภาพละหนึ่งประโยค แล้วเชื่อมด้วยคำว่า ตอนแรก แล้ว ทันใดนั้น สุดท้าย
p A train journey | A floating market | Pine forest camping
? Write the story. ;; เขียนเรื่อง
. one sentence or more for each picture ;; ภาพละหนึ่งประโยคขึ้นไป
. how it ended ;; จบยังไง
m Last month Tom and his sister went on a trip by train. In the morning they visited a floating market and bought fruit. In the evening they went camping in the forest. Suddenly it started to rain, and their tent was full of water. In the end they slept at the station! ;; เดือนที่แล้วทอมกับพี่สาวไปเที่ยวโดยรถไฟ ตอนเช้าเขาไปตลาดน้ำและซื้อผลไม้ ตอนเย็นเขากางเต็นท์ในป่า ทันใดนั้นฝนก็ตก ในเต็นท์มีแต่น้ำ สุดท้ายเขาไปนอนที่สถานีรถไฟ
@ s 0
= s say ;; Answer the questions about yourself. ;; ตอบคำถามเรื่องของคุณ
i Answer, give a reason with "because", then add an example. That is three sentences. ;; ตอบ ให้เหตุผลด้วยคำว่า เพราะ แล้วยกตัวอย่าง รวมเป็นสามประโยค
t 0 20
> m: What do you like to do on weekends? ;; เสาร์อาทิตย์คุณชอบทำอะไรครับ
m I like to stay at home, because I am busy all week. I cook something new, and in the evening I call my parents. ;; ฉันชอบอยู่บ้านค่ะ เพราะยุ่งทั้งสัปดาห์ ฉันทำอาหารใหม่ ๆ แล้วตอนเย็นโทรหาพ่อแม่
> m: Tell me about a trip you enjoyed. ;; เล่าเรื่องทริปที่คุณชอบให้ฟังหน่อยครับ
m Last year I went to an island with my friends. We swam every day and ate seafood. The view from our room was wonderful. ;; ปีที่แล้วฉันไปเกาะกับเพื่อนค่ะ เราว่ายน้ำทุกวันและกินอาหารทะเล วิวจากห้องยอดเยี่ยมมาก
= s say ;; Look at the pictures. Talk with the examiner, who plays your partner. ;; ดูภาพ คุยกับผู้สอบซึ่งเล่นเป็นคู่ของคุณ
i Talk about every picture, not only your favorite. Compare: cheaper, more interesting, better for children. ;; พูดถึงทุกภาพ ไม่ใช่แค่ภาพที่ชอบ เปรียบเทียบว่า ถูกกว่า น่าสนใจกว่า ดีสำหรับเด็กมากกว่า
i Ask your partner too: "What do you think?" It earns points for conversation. ;; ถามคู่ของคุณด้วยว่า คุณคิดว่ายังไง จะได้คะแนนการโต้ตอบ
t 10 40
p A riverside café | A bicycle ride | A fruit stall
> f: Here are some things to do on a day off. Which do you like, and why? ;; นี่คือสิ่งที่ทำได้ในวันหยุด คุณชอบอันไหน เพราะอะไรคะ
m I like the bicycle ride, because it's good for you and it costs nothing. The café is quieter, but it is more expensive. The market is fun if you are hungry. What do you think? ;; ผมชอบปั่นจักรยานครับ เพราะดีต่อสุขภาพและไม่ต้องใช้เงิน ร้านกาแฟเงียบกว่า แต่แพงกว่า ตลาดก็สนุกถ้าหิว คุณคิดว่ายังไงครับ
`;
})(typeof window !== "undefined" ? window : globalThis);
