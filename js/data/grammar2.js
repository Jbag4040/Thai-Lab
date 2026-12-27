/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* More grammar lessons for both courses, and more stories.
 * Loaded after the word banks: every Thai word in a sentence must be in the dictionary. */
(function (g) {
  "use strict";
  const S = (t) => t.trim().split("\n").map((l) => { const [th, en] = l.split(";"); return { th: th.split(" "), en }; });
  const E = (t) => t.trim().split("\n").map((l) => { const [en, th] = l.split(";"); return { en, th }; });
  g.GRAMMAR2 = {
    /* Thai course: "Building sentences" (A2) and "Longer sentences" (B1) */
    th: {
      A2: [
        { id: "g-can", title: "Three ways to say can", icon: "💪", notes: ["ได้ (dâai) after the verb: it is possible or allowed. เป็น (bpen) after the verb: you know how to. ไหว (wǎi): you have the strength for it.", "To say you cannot, put ไม่ (mâi) just before that word: ไม่ได้, ไม่เป็น, ไม่ไหว."], sentences: S(`
ผม ว่ายน้ำ เป็น;I know how to swim
ฉัน ขับ รถ ไม่ เป็น;I don't know how to drive
วันนี้ ไป ไม่ ได้;I can't go today
เดิน ไหว ไหม;Can you walk okay?
กิน อีก ไม่ ไหว แล้ว;I can't eat any more
ถ่ายรูป ที่นี่ ได้ ไหม;Can I take photos here?`) },
        { id: "g-place", title: "Where things are", icon: "📍", notes: ["Use อยู่ (yùu), then the place word, then the thing: แมวอยู่ใต้โต๊ะ, \"cat is under table\".", "บน on, ใน in, ใต้ under, ข้าง beside, ระหว่าง between, ตรงข้าม across from."], sentences: S(`
หนังสือ อยู่ บน เก้าอี้;The book is on the chair
รองเท้า อยู่ ใต้ เตียง;The shoes are under the bed
ร้านยา อยู่ ตรงข้าม ธนาคาร;The drugstore is across from the bank
บ้าน ผม อยู่ ข้าง วัด;My house is next to the temple
ร้านกาแฟ อยู่ ระหว่าง ตลาด กับ สถานี;The coffee shop is between the market and the station
เงิน อยู่ ใน กระเป๋า;The money is in the bag`) },
        { id: "g-count", title: "More counting words", icon: "🔢", notes: ["Fruit and balls take ลูก (lûuk), rooms take ห้อง, drinks take แก้ว or ขวด, food takes จาน or ชาม, pairs take คู่.", "The order never changes: thing, number, counting word."], sentences: S(`
ขอ น้ำ สอง ขวด;Two bottles of water, please
ฉัน ซื้อ ส้ม ห้า ลูก;I bought five oranges
ขอ จอง ห้อง สาม ห้อง;I'd like to book three rooms
เขา มี รองเท้า สิบ คู่;He has ten pairs of shoes
ขอ ข้าวผัด สอง จาน;Two fried rice, please
ผม มี เสื้อ ใหม่ สี่ ตัว;I have four new shirts`) },
        { id: "g-please", title: "Asking politely", icon: "🙏", notes: ["ขอ (khǎaw) asks for a thing or for permission. ช่วย (chûuai) asks someone to do something. หน่อย (nàwy) at the end makes both softer.", "อย่า (yàa) means \"do not\". Add นะ (ná) so it sounds like advice, not an order."], sentences: S(`
ขอ เมนู หน่อย ครับ;Can I see the menu, please?
ช่วย ปิด ประตู หน่อย;Please close the door
ช่วย พูด ช้าช้า หน่อย ค่ะ;Please speak slowly
ขอ นั่ง ที่นี่ ได้ ไหม;Can I sit here?
อย่า ลืม นะ;Don't forget, okay?
รอ ผม ด้วย นะ;Wait for me, okay?`) },
        { id: "g-give", title: "ให้: give, let, for", icon: "🎁", notes: ["ให้ (hâi) alone means give. After a verb it means \"for someone\": ซื้อให้แม่, buy it for Mom.", "Before a person and a verb it means let or have them do it: แม่ให้น้องนอน, Mom makes my little brother go to bed."], sentences: S(`
เขา ให้ ดอกไม้ ฉัน;He gave me flowers
ฉัน ทำ อาหาร ให้ ลูก;I cook for my kids
พ่อ ไม่ ให้ ผม ขับ รถ;My dad won't let me drive
ซื้อ กาแฟ ให้ หน่อย ได้ ไหม;Can you buy me a coffee?
หมอ ให้ ฉัน พัก สอง วัน;The doctor told me to rest for two days`) },
        { id: "g-degree", title: "A little, very, too much", icon: "📈", notes: ["Words for \"how much\" come after the adjective: ร้อนมาก very hot, เหนื่อยนิดหน่อย a little tired.", "เกินไป (gooen-bpai) means too much. ไม่...เลย (mâi ... looei) means not at all."], sentences: S(`
กาแฟ แก้ว นี้ หวาน เกินไป;This coffee is too sweet
ผม เหนื่อย นิดหน่อย;I'm a little tired
ข้อสอบ ไม่ ยาก เลย;The test wasn't hard at all
เสื้อ ตัว นี้ แพง เกินไป;This shirt is too expensive
บ้าน เขา ใหญ่ มาก;His house is really big`) },
      ],
      B1: [
        { id: "g-if", title: "If this, then that", icon: "🔀", notes: ["ถ้า (thâa) starts the condition and ก็ (gâw) often starts the result. ก็ comes after the subject: ถ้าฝนตก ผมก็ไม่ไป.", "Thai uses the same words for likely and imagined conditions; the situation tells you which."], sentences: S(`
ถ้า ฝน ตก เรา ก็ ไม่ ไป;If it rains, we're not going
ถ้า มี เวลา ฉัน จะ โทร หา คุณ;If I have time, I'll call you
ถ้า ไม่ เข้าใจ ก็ ถาม ได้;If you don't understand, just ask
ถ้า รวย ผม จะ ซื้อ บ้าน ให้ แม่;If I were rich, I'd buy my mom a house
ถ้า หิว ก็ กิน ก่อน เลย;If you're hungry, go ahead and eat first`) },
        { id: "g-that", title: "The one that...", icon: "🔗", notes: ["ที่ (thîi) joins a description to a thing, like \"who\", \"which\" or \"that\": คนที่ใส่แว่น, the person who wears glasses."], sentences: S(`
ร้าน ที่ เรา ชอบ ปิด แล้ว;The store we like is closed
คน ที่ ใส่ หมวก เป็น พี่ ผม;The guy in the hat is my brother
นี่ คือ หนังสือ ที่ ฉัน อยาก อ่าน;This is the book I want to read
อาหาร ที่ แม่ ทำ อร่อย ที่สุด;My mom's cooking is the best
ผม หา กุญแจ ที่ หาย ไป เจอ แล้ว;I found the key I lost`) },
        { id: "g-passive", title: "Things that happen to you", icon: "🎯", notes: ["ถูก (thùuk) or โดน (doon) before a verb means something was done to the subject, usually something unwelcome.", "The person who did it goes in the middle: ผมถูกหมากัด, I was bitten by a dog."], sentences: S(`
ผม ถูก หมา กัด;I got bitten by a dog
กระเป๋า ของ เขา ถูก ขโมย;Someone stole his bag
ฉัน โดน ยุง กัด;I got bitten by a mosquito
รถ ของ เรา โดน ชน;Someone hit our car
น้อง ถูก แม่ ว่า เพราะ มา สาย;My little brother got in trouble with Mom for being late`) },
        { id: "g-say", title: "He said that, I think that", icon: "💬", notes: ["ว่า (wâa) works like \"that\" after say, think, know and hear. Unlike English \"that\", it is rarely left out.", "The verb does not change its form: Thai has no tense to shift."], sentences: S(`
เขา บอก ว่า จะ มา สาย;He said he'd be late
ฉัน คิด ว่า ร้าน นี้ ดีกว่า;I think this restaurant is better
ผม ไม่ รู้ ว่า เขา อยู่ ที่ไหน;I don't know where he is
หมอ บอก ว่า ต้อง พักผ่อน;The doctor said I have to rest
ฉัน ได้ยิน ว่า คุณ จะ แต่งงาน;I heard you're getting married`) },
        { id: "g-when", title: "Before, after, while", icon: "⏳", notes: ["ก่อน (gàawn) before, หลังจาก (lǎng-jàak) after, ตอนที่ or ขณะที่ while, จนถึง (jon-thǔeng) until.", "จบ or เสร็จ after a verb means the action is finished."], sentences: S(`
ล้าง มือ ก่อน ทำ อาหาร;Wash your hands before cooking
หลังจาก กิน ข้าว ฉัน ล้างจาน;After I eat, I wash the dishes
ตอน ที่ ผม เป็น เด็ก ผม อยู่ เชียงใหม่;When I was a kid, I lived in Chiang Mai
เขา ทำงาน จนถึง เที่ยงคืน;He worked until midnight
อ่าน หนังสือ จบ แล้ว ค่อย นอน;Finish reading your book, then go to sleep`) },
        { id: "g-because", title: "So, but, so that", icon: "➡️", notes: ["เพราะ because, เลย (looei) or จึง (jueng, more formal) so, เพื่อ in order to, แต่ but.", "เลย and จึง go after the subject: ฝนตก เราเลยกลับบ้าน, it rained, so we went home."], sentences: S(`
ฝน ตก เรา เลย กลับ บ้าน;It was raining, so we went home
ผม เก็บเงิน เพื่อ ไป เที่ยว;I'm saving money to travel
เขา ป่วย จึง ไม่ มา ทำงาน;He was sick, so he didn't come to work
ฉัน ชอบ แต่ แฟน ไม่ ชอบ;I like it, but my boyfriend doesn't
รถติด เพราะ มี อุบัติเหตุ;There's a traffic jam because there was an accident`) },
      ],
      C1: [
        { id: "g-noun", title: "Turning words into nouns", icon: "📰", notes: ["การ (gaan) before a verb names the activity: การเดินทาง, traveling. ความ (khwaam) before a quality or feeling names the idea: ความสุข, happiness.", "Written and formal Thai uses these far more than everyday speech."], sentences: S(`
การ ออกกำลังกาย ดี ต่อ สุขภาพ;Exercise is good for your health
การ เดิน ใน ป่า ทำ ให้ ใจเย็น;Walking in the forest calms me down
ความจริง สำคัญ ที่สุด;The truth is what matters most
การ เลี้ยง สัตว์ ต้อง ใช้ ทั้ง เวลา และ เงิน;Having pets takes time and money
ความสุข ไม่ ได้ มา จาก เงิน เท่านั้น;Money isn't the only thing that makes you happy`) },
        { id: "g-although", title: "Weighing two sides", icon: "⚖️", notes: ["แม้ว่า...แต่ (máae-wâa ... dtàae): although. Thai keeps both words where English uses one.", "ซึ่ง (sûeng) adds a remark about what was just said, like \"which\" after a comma."], sentences: S(`
แม้ว่า งาน จะ ยาก แต่ น่าสนใจ มาก;The work is hard, but it's really interesting
แม้ว่า เขา จะ รวย แต่ ไม่ มี ความสุข;He's rich, but he isn't happy
เรา ไป โดย รถไฟฟ้า ซึ่ง สะดวก กว่า มาก;We took the skytrain, which is much easier
แม้ว่า ฝน จะ ตก แต่ ทุก คน ก็ มา ตรงเวลา;It was raining, but everyone was on time
บริษัท ให้ เงินเดือน ดี ซึ่ง เป็น เหตุผล ที่ ผม เลือก;The company pays well, which is why I chose it`) },
      ],
    },
    /* English course: "สร้างประโยค" (A2) and "ประโยคที่ยาวขึ้น" (B1) */
    en: {
      A2: [
        { id: "g-there", title: "there is / there are", icon: "📍", notes: ["ใช้บอกว่า \"มี\" สิ่งของอยู่ในที่หนึ่ง: there is + ของหนึ่งชิ้น, there are + ของหลายชิ้น", "ระวัง: \"มี\" แบบเป็นเจ้าของใช้ have ไม่ใช่ there is"], sentences: E(`
There's a bank near my house;มีธนาคารใกล้บ้านฉัน
There are two cats on the sofa;มีแมวสองตัวบนโซฟา
There's no milk in the fridge;ไม่มีนมในตู้เย็น
Is there a bathroom here?;ที่นี่มีห้องน้ำไหม
Are there any questions?;มีคำถามไหม`) },
        { id: "g-can", title: "can, can't, could", icon: "💪", notes: ["can + กริยารูปเดิม ไม่ต้องเติม to และไม่เติม -s", "Could you...? สุภาพกว่า Can you...?"], sentences: E(`
I can swim but I can't dive;ฉันว่ายน้ำได้แต่ดำน้ำไม่ได้
She can speak three languages;เธอพูดได้สามภาษา
Could you help me, please?;ช่วยฉันหน่อยได้ไหม
Can I sit here?;ฉันนั่งตรงนี้ได้ไหม
I couldn't sleep last night;เมื่อคืนฉันนอนไม่หลับ`) },
        { id: "g-prep", title: "in, on, at", icon: "🗓️", notes: ["เวลา: at + เวลา (at six), on + วัน (on Monday), in + เดือนหรือปี (in May)", "สถานที่: at + จุด, on + พื้นผิว, in + ข้างใน"], sentences: E(`
The meeting is at nine on Monday;ประชุมเก้าโมงวันจันทร์
My birthday is in April;วันเกิดของฉันอยู่ในเดือนเมษายน
The keys are on the table;กุญแจอยู่บนโต๊ะ
She lives in Chiang Mai;เธออาศัยอยู่ที่เชียงใหม่
I'll meet you at the station;ฉันจะไปเจอคุณที่สถานี`) },
        { id: "g-going", title: "will และ be going to", icon: "🔮", notes: ["be going to ใช้กับแผนที่ตั้งใจไว้แล้ว", "will ใช้กับการตัดสินใจทันที คำสัญญา หรือการคาดการณ์"], sentences: E(`
I'm going to visit my grandma this weekend;สุดสัปดาห์นี้ฉันจะไปเยี่ยมยาย
We're going to move next month;เราจะย้ายบ้านเดือนหน้า
Don't worry, I'll call you;ไม่ต้องห่วง ฉันจะโทรหาคุณ
It's going to rain;ฝนกำลังจะตก
What are you going to do tomorrow?;พรุ่งนี้คุณจะทำอะไร`) },
        { id: "g-comp", title: "การเปรียบเทียบ", icon: "⚖️", notes: ["คำสั้นเติม -er / -est: cheap, cheaper, the cheapest คำยาวใช้ more / the most", "คำพิเศษ: good, better, the best / bad, worse, the worst"], sentences: E(`
This hotel is cheaper than that one;โรงแรมนี้ถูกกว่าโรงแรมนั้น
My brother is taller than me;พี่ชายสูงกว่าฉัน
English is more difficult than I thought;ภาษาอังกฤษยากกว่าที่ฉันคิด
This is the best restaurant in town;นี่คือร้านอาหารที่ดีที่สุดในเมือง
Today is hotter than yesterday;วันนี้ร้อนกว่าเมื่อวาน`) },
        { id: "g-much", title: "some, any, much, many", icon: "🧮", notes: ["many ใช้กับของที่นับได้ (many books) much ใช้กับของที่นับไม่ได้ (much water)", "some มักใช้ในประโยคบอกเล่า any ใช้ในคำถามและปฏิเสธ"], sentences: E(`
How many people are there?;มีกี่คน
How much time do we have?;เรามีเวลาเท่าไหร่
I need some water;ฉันต้องการน้ำ
We don't have any eggs;เราไม่มีไข่เลย
There are too many cars on the road;มีรถบนถนนมากเกินไป`) },
      ],
      B1: [
        { id: "g-should", title: "should, must, have to", icon: "☝️", notes: ["should = ควร, must และ have to = ต้อง, don't have to = ไม่จำเป็นต้อง (ไม่ใช่ \"ห้าม\")", "เวลาพูด คนอเมริกันใช้ have to มากกว่า must ส่วน must มักใช้เดาว่า \"คงจะ\"", "must not = ห้าม มักเห็นบนป้ายหรือในกฎ เวลาพูดใช้ can't: You can't smoke here"], sentences: E(`
You should see a doctor;คุณควรไปหาหมอ
I have to work on Saturday;ฉันต้องทำงานวันเสาร์
You don't have to pay now;คุณไม่ต้องจ่ายตอนนี้
You must be tired;คุณคงเหนื่อยแล้ว
She should get more rest;เธอควรพักผ่อนมากกว่านี้`) },
        { id: "g-if", title: "ประโยคเงื่อนไข if", icon: "🔀", notes: ["เรื่องที่เป็นไปได้: If + ปัจจุบัน, will + กริยา", "เรื่องสมมติ: If + อดีต, would + กริยา"], sentences: E(`
If it rains, we'll stay home;ถ้าฝนตก เราจะอยู่บ้าน
If you hurry, you'll catch the bus;ถ้าคุณรีบ คุณจะทันรถเมล์
If I had more money, I'd travel;ถ้าฉันมีเงินมากกว่านี้ ฉันจะไปเที่ยว
If I were you, I'd call her;ถ้าฉันเป็นคุณ ฉันจะโทรหาเธอ
What will you do if the train is late?;คุณจะทำอย่างไรถ้ารถไฟมาช้า`) },
        { id: "g-passive", title: "ประโยคถูกกระทำ", icon: "🎯", notes: ["be + กริยาช่องที่สาม ใช้เมื่อไม่รู้หรือไม่จำเป็นต้องบอกว่าใครทำ", "ภาษาอังกฤษใช้รูปนี้กับเรื่องดีและเรื่องกลาง ๆ ได้ด้วย ต่างจาก \"ถูก\" ในภาษาไทย"], sentences: E(`
My phone was stolen yesterday;โทรศัพท์ของฉันถูกขโมยเมื่อวาน
This house was built in 1990;บ้านหลังนี้สร้างในปี 1990
English is spoken in many countries;มีการพูดภาษาอังกฤษในหลายประเทศ
The room is cleaned every day;ห้องนี้มีคนทำความสะอาดทุกวัน
Dinner will be served at seven;อาหารเย็นจะเสิร์ฟตอนหนึ่งทุ่ม`) },
        { id: "g-phrasal", title: "กริยาวลีที่ใช้บ่อย", icon: "🧷", notes: ["กริยา + คำเล็ก ๆ มีความหมายใหม่: turn on เปิด, turn off ปิด, pick up ไปรับ, give up ยอมแพ้, look for หา"], sentences: E(`
Please turn off the lights;กรุณาปิดไฟ
I'm looking for my keys;ฉันกำลังหากุญแจ
Can you pick me up at the airport?;คุณมารับฉันที่สนามบินได้ไหม
Don't give up;อย่ายอมแพ้
What time do you get up?;คุณตื่นกี่โมง`) },
        { id: "g-used", title: "used to: เมื่อก่อนเคย", icon: "🕰️", notes: ["used to + กริยา ใช้กับสิ่งที่เคยทำเป็นประจำในอดีตแต่ตอนนี้ไม่ทำแล้ว", "คำถามและปฏิเสธใช้ did และตัด d ออก: Did you use to...?"], sentences: E(`
I used to live in Bangkok;เมื่อก่อนฉันเคยอยู่กรุงเทพ
He used to play soccer every day;เมื่อก่อนเขาเล่นฟุตบอลทุกวัน
We didn't use to have the internet;เมื่อก่อนเราไม่มีอินเทอร์เน็ต
Did you use to have long hair?;เมื่อก่อนคุณผมยาวหรือเปล่า
There used to be a market here;เมื่อก่อนตรงนี้เคยมีตลาด`) },
        { id: "g-said", title: "เล่าว่าใครพูดอะไร", icon: "💬", notes: ["เมื่อเล่าคำพูดคนอื่นหลัง said กริยามักถอยไปเป็นอดีต: \"I am tired\" → She said she was tired", "tell ต้องมีคนฟัง: He told me... แต่ say ไม่ต้อง: He said..."], sentences: E(`
She said she was tired;เธอบอกว่าเธอเหนื่อย
He told me he would be late;เขาบอกฉันว่าเขาจะมาสาย
They said the food was delicious;พวกเขาบอกว่าอาหารอร่อย
The doctor told me to rest;หมอบอกให้ฉันพักผ่อน
She asked me where I lived;เธอถามฉันว่าฉันอยู่ที่ไหน`) },
      ],
      C1: [
        { id: "g-relative", title: "who, which, that, where", icon: "🔗", notes: ["who ใช้กับคน which และ that ใช้กับสิ่งของ where ใช้กับสถานที่", "ถ้ามีเครื่องหมายจุลภาคคั่น เป็นข้อมูลเสริมและใช้ that ไม่ได้"], sentences: E(`
The woman who called you is my sister;ผู้หญิงที่โทรหาคุณคือพี่สาวฉัน
This is the restaurant where we first met;นี่คือร้านอาหารที่เราเจอกันครั้งแรก
The book that you gave me is really good;หนังสือที่คุณให้ฉันดีมาก
My boss, who lives nearby, often walks to work;เจ้านายของฉันซึ่งอยู่ใกล้ ๆ มักเดินมาทำงาน
I like people who tell the truth;ฉันชอบคนที่พูดความจริง`) },
        { id: "g-despite", title: "although, despite, however", icon: "⚖️", notes: ["although + ประโยค, despite + คำนาม หรือกริยา -ing, however ใช้เริ่มประโยคใหม่", "ห้ามใช้ although กับ but ในประโยคเดียวกัน"], sentences: E(`
Although it was late, we kept working;แม้ว่าจะดึกแล้ว แต่เราก็ทำงานต่อ
Despite the rain, the game continued;แม้ฝนจะตก การแข่งขันก็ดำเนินต่อไป
The job is hard. However, it pays well;งานหนัก อย่างไรก็ตาม รายได้ดี
Despite being tired, she finished the report;แม้จะเหนื่อย เธอก็ทำรายงานจนเสร็จ
I would've called if I'd known;ถ้าฉันรู้ ฉันคงโทรไปแล้ว`) },
      ],
    },
  };
  /* Stories, written with spaces between words so the reading room can always split them; "_" is a real space. */
  const join = (t) => t.replace(/ /g, "").replace(/_/g, " ");
  const story = (id, level, th, en, textTh, textEn, qEn, qTh) => g.STORIES.push({ id, level, title: { th, en }, th: join(textTh), en: textEn, qEn, qTh });
  story("st-slowday", 2, "Story: a slow morning", "เรื่องสั้น: เช้าที่แสนช้า",
    "วันนี้ วันเสาร์ _ ฉัน ตื่น สาย _ ฉัน อาบน้ำ แล้ว กิน อาหารเช้า _ แมว ของ ฉัน นอน บน เก้าอี้ _ ข้างนอก ฝน ตก _ ฉัน ดื่ม กาแฟ และ อ่าน หนังสือ _ วันนี้ ฉัน ไม่ ต้อง ไป ไหน",
    "It's Saturday. I got up late. I took a shower and had breakfast. My cat is sleeping on the chair. It's raining outside. I'm drinking coffee and reading a book. I don't have to go anywhere today.",
    [["What day is it?", ["Saturday", "Monday", "Friday"]], ["What is the cat doing?", ["Sleeping on the chair", "Eating fish", "Playing outside"]]],
    [["วันนี้วันอะไร", ["วันเสาร์", "วันจันทร์", "วันศุกร์"]], ["แมวกำลังทำอะไร", ["นอนบนเก้าอี้", "กินปลา", "เล่นข้างนอก"]]]);
  story("st-birthday", 2, "Story: Grandma's birthday", "เรื่องสั้น: วันเกิดยาย",
    "วันอาทิตย์ นี้ เป็น วันเกิด ของ ยาย _ ยาย อายุ แปด สิบ ปี _ พ่อ ซื้อ ดอกไม้ _ แม่ ทำ แกงเขียวหวาน _ น้องสาว ร้องเพลง ให้ ยาย ฟัง _ ยาย ยิ้ม และ กอด ทุก คน",
    "Today is Sunday, and it's my grandma's birthday. She's eighty years old. My dad bought flowers. My mom made green curry. My little sister sang for Grandma. Grandma smiled and hugged everyone.",
    [["How old is Grandma?", ["Eighty", "Seventy", "Ninety"]], ["Who bought flowers?", ["Dad", "Mom", "The little sister"]]],
    [["ยายอายุเท่าไหร่", ["แปดสิบปี", "เจ็ดสิบปี", "เก้าสิบปี"]], ["ใครซื้อดอกไม้", ["พ่อ", "แม่", "น้องสาว"]]]);
  story("st-noodle", 2, "Story: the noodle shop", "เรื่องสั้น: ร้านก๋วยเตี๋ยว",
    "ข้าง สถานี มี ร้าน ก๋วยเตี๋ยว เล็ก _ เจ้าของ ร้าน ชื่อ ลุง ดำ _ ลุง เปิด ร้าน ตอน หก โมง เช้า ทุกวัน _ ก๋วยเตี๋ยว ชาม ละ ห้าสิบ บาท _ ลูกค้า มาก แต่ ลุง ไม่ เคย ใจร้อน _ ผม ชอบ กิน ที่นี่ เพราะ อร่อย และ ลุง ใจดี",
    "There's a small noodle shop next to the station. The owner's name is Uncle Dam. He opens the shop at six every morning. A bowl of noodles is fifty baht. There are always a lot of customers, but Uncle Dam never gets impatient. I like eating here because the food is delicious and he's so nice.",
    [["When does the shop open?", ["Six in the morning", "Noon", "Six in the evening"]], ["Why does the writer like it?", ["The food is good and the owner is nice", "It's always quiet", "It's free"]]],
    [["ร้านเปิดกี่โมง", ["หกโมงเช้า", "เที่ยง", "หกโมงเย็น"]], ["ทำไมผู้เขียนชอบร้านนี้", ["อาหารอร่อยและเจ้าของใจดี", "เงียบตลอดเวลา", "กินฟรี"]]]);
  story("st-lostcat", 3, "Story: the lost cat", "เรื่อง: แมวหาย",
    "เมื่อวาน แมว ของ เรา หาย ไป _ เรา หา ใต้ เตียง _ ใน ครัว _ และ ใน สวน _ แต่ ไม่ เจอ _ น้อง เสียใจ มาก _ ตอน เย็น เพื่อนบ้าน โทร มา บอก ว่า มี แมว นอน อยู่ ใน รถ ของ เขา _ เรา วิ่ง ไป ดู _ ใช่ แมว ของ เรา จริง _ น้อง ดีใจ จน ยิ้ม ไม่ หยุด",
    "Our cat went missing yesterday. We looked under the bed, in the kitchen and in the yard, but we couldn't find it. My little brother was really sad. That evening our neighbor called and said there was a cat sleeping in his car. We ran over to look. It really was our cat! My little brother was so happy that he couldn't stop smiling.",
    [["Where was the cat?", ["In the neighbor's car", "Under the bed", "In the yard"]], ["Who called?", ["The neighbor", "The police", "A friend from school"]]],
    [["แมวอยู่ที่ไหน", ["ในรถของเพื่อนบ้าน", "ใต้เตียง", "ในสวน"]], ["ใครโทรมา", ["เพื่อนบ้าน", "ตำรวจ", "เพื่อนที่โรงเรียน"]]]);
  story("st-island", 3, "Story: two days on an island", "เรื่อง: สองวันบนเกาะ",
    "เดือน ที่แล้ว ผม กับ แฟน ไป เที่ยว เกาะ _ เรา นั่ง เรือหางยาว _ คลื่น แรง และ แฟน ผม กลัว นิดหน่อย _ แต่ น้ำ ที่ เกาะ ใส มาก _ เรา ดำน้ำ ดู ปะการัง และ ปลา หลาย สี _ ตอน เย็น เรา นั่ง ดู พระอาทิตย์ตก ที่ หาด _ วัน สุดท้าย เรา ไม่ อยาก กลับ บ้าน เลย",
    "Last month my girlfriend and I went to an island. We took a long-tail boat. The waves were big and my girlfriend was a little scared, but the water at the island was so clear. We went diving and saw coral and fish of all different colors. In the evening we sat on the beach and watched the sunset. On the last day, we didn't want to go home.",
    [["How did they get there?", ["By long-tail boat", "By airplane", "By bus"]], ["What did they do in the evening?", ["Watched the sunset", "Went diving", "Went home"]]],
    [["พวกเขาไปเกาะอย่างไร", ["นั่งเรือหางยาว", "นั่งเครื่องบิน", "นั่งรถเมล์"]], ["ตอนเย็นพวกเขาทำอะไร", ["ดูพระอาทิตย์ตก", "ดำน้ำ", "กลับบ้าน"]]]);
  story("st-interview", 3, "Story: the first interview", "เรื่อง: สัมภาษณ์งานครั้งแรก",
    "วันนี้ ฉัน ไป สมัครงาน ที่ บริษัท ใหญ่ _ ฉัน ใส่ ชุด ใหม่ และ ออก จาก บ้าน เช้า มาก _ แต่ รถติด _ ฉัน กลัว ว่า จะ สาย _ ฉัน เลย ลง จาก รถเมล์ แล้ว ขึ้น มอเตอร์ไซค์ _ ฉัน ถึง ตรงเวลา พอดี _ เจ้านาย ถาม ว่า ทำไม อยาก ทำงาน ที่นี่ _ ฉัน ตอบ ว่า อยาก เรียน สิ่ง ใหม่ ทุกวัน _ เขา ยิ้ม และ บอก ว่า เริ่ม งาน วันจันทร์ ได้ เลย",
    "Today I went to apply for a job at a big company. I wore new clothes and left home really early, but there was a traffic jam. I was afraid I'd be late, so I got off the bus and took a motorcycle taxi. I got there just in time. The boss asked me why I wanted to work there. I told him I wanted to learn something new every day. He smiled and said I could start on Monday.",
    [["Why did she take a motorcycle?", ["There was a traffic jam", "It was cheaper", "The bus broke down"]], ["When does she start?", ["On Monday", "Today", "Next month"]]],
    [["ทำไมเธอขึ้นมอเตอร์ไซค์", ["เพราะรถติด", "เพราะถูกกว่า", "เพราะรถเมล์เสีย"]], ["เธอเริ่มงานเมื่อไหร่", ["วันจันทร์", "วันนี้", "เดือนหน้า"]]]);
  story("st-storm", 3, "Story: the night of the storm", "เรื่อง: คืนที่มีพายุ",
    "คืน นั้น พายุ แรง มาก _ ฟ้าร้อง เสียงดัง และ ไฟ ดับ _ เด็ก ใน บ้าน ตกใจ _ ปู่ บอก ว่า ไม่ ต้อง กลัว _ เรา ทุก คน ปลอดภัย _ แล้ว ปู่ ก็ เล่า เรื่อง ตลก ให้ ฟัง _ เรา นั่ง ฟัง จน ลืม พายุ _ ตอน เช้า อากาศ ดี และ ฟ้า ใส",
    "There was a really bad storm that night. The thunder was loud, and the power went out. All of us kids were scared. Grandpa told us not to worry, because we were all safe. Then he told us funny stories. We sat and listened until we forgot about the storm. In the morning, the weather was nice and the sky was clear.",
    [["What did Grandpa do?", ["He told funny stories", "He went outside", "He slept"]], ["What was the morning like?", ["Clear", "Rainy", "Foggy"]]],
    [["ปู่ทำอะไร", ["เล่าเรื่องตลก", "ออกไปข้างนอก", "นอนหลับ"]], ["ตอนเช้าอากาศเป็นอย่างไร", ["ฟ้าใส", "ฝนตก", "มีหมอก"]]]);
  story("st-nophone", 4, "Reading: a day without a phone", "บทอ่าน: หนึ่งวันที่ไม่มีมือถือ",
    "วันเสาร์ ที่แล้ว ฉัน ตัดสินใจ ไม่ ใช้ มือถือ ทั้ง วัน _ ตอน แรก ฉัน รู้สึก แปลก มาก เพราะ มัก จะ ดู หน้าจอ ทุก สิบ นาที _ แต่ หลังจาก เที่ยง ฉัน เริ่ม ใจเย็น ขึ้น _ ฉัน เดิน ใน สวนสาธารณะ _ คุย กับ เพื่อนบ้าน _ และ ทำ อาหาร กับ ลูก _ ตอน กลางคืน ฉัน นอน ดี กว่า ทุก คืน _ ปัญหา อาจ ไม่ ใช่ มือถือ _ แต่ เป็น เรา ที่ ใช้ มาก เกินไป",
    "Last Saturday I decided not to use my phone all day. At first it felt really strange, because I usually look at it every ten minutes. But in the afternoon I started to feel calmer. I went for a walk in the park, talked with a neighbor, and cooked with my daughter. That night I slept better than I had in a long time. Maybe the problem isn't the phone. Maybe we just use it too much.",
    [["How did the writer feel at first?", ["Strange", "Happy", "Sleepy"]], ["What does the writer think at the end?", ["We use phones too much", "Phones are bad for children", "Everyone should buy a new phone"]]],
    [["ตอนแรกผู้เขียนรู้สึกอย่างไร", ["แปลก", "มีความสุข", "ง่วง"]], ["ผู้เขียนสรุปว่าอย่างไร", ["เราใช้มือถือมากเกินไป", "มือถือไม่ดีสำหรับเด็ก", "ทุกคนควรซื้อมือถือใหม่"]]]);
})(typeof window !== "undefined" ? window : globalThis);
