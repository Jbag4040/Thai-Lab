/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* One long story in short episodes, "The orange cat": Ton moves to Bangkok, meets his neighbor Mali, and the two of
 * them end up with a cat, a small shop and a good deal of trouble. It is told almost only with words the course has
 * taught by then, and on purpose with the ones the lessons hardly repeat. tests/seriestest.js checks both.
 *   = id | the theme it follows | Thai title | English title
 *   who | Thai, words apart | English      who: n the storyteller, f a woman, m a man
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  /* Names: they have a reading but are never taught as words. */
  for (const [th, syl, rom, en, enth] of [["มะลิ", "มะ|ลิ", "má-lí", "Mali (a name)", "มะลิ"]]) if (!g.DICT.WORDS.has(th)) g.DICT.WORDS.set(th, { th, syl, rom, en, enth, name: true });
  const S = (text) => text.trim().split(/\n= /).map((block) => {
    const [head, ...rows] = block.replace(/^= /, "").split("\n"), [id, after, th, en] = head.split(" | ");
    return { id, after, title: { th: en, en: th } /* by course, as everywhere: the course in Thai is shown in English */, lines: rows.map((r) => { const [who, a, b] = r.split(" | "); return { who, th: a.split(" "), en: b }; }) };
  });
  g.SERIES = S(`
= 1 | people | เพื่อนใหม่ | A new friend
n | นี่ มะลิ | This is Mali.
n | ครอบครัว ของ มะลิ มี ห้า คน | There are five people in Mali's family.
n | พ่อ เป็น หมอ แม่ เป็น ครู | Her dad is a doctor and her mom is a teacher.
n | นี่ ต้น | This is Ton.
n | ต้น มา จาก เชียงใหม่ | Ton is from Chiang Mai.
m | สวัสดี ครับ ผม ชื่อ ต้น ครับ | Hello. My name is Ton.
f | สวัสดี ค่ะ ฉัน ชื่อ มะลิ | Hello. My name is Mali.
f | ยินดี ที่ ได้ รู้จัก ค่ะ | Nice to meet you.
m | ยินดี ที่ ได้ รู้จัก ครับ คุณ สบายดี ไหม ครับ | Nice to meet you too. How are you?
f | สบายดี ค่ะ นี่ ใคร คะ น่ารัก มาก | I'm fine. Who's this? So cute!
m | เพื่อน ของ ผม ครับ ชื่อ ส้ม | This is my friend. His name is Som.
f | สวัสดี ค่ะ ส้ม | Hello, Som.
n | ส้ม ไม่ ใช่ คน | Som isn't a person.
n | ส้ม เป็น แมว | Som is a cat.
= 2 | numbers | ที่ตลาด | At the market
n | มะลิ ซื้อ ผลไม้ | Mali is buying fruit.
f | มะม่วง ราคา เท่าไหร่ คะ | How much are the mangoes?
m | สาม ลูก หนึ่ง ร้อย บาท ครับ | Three for one hundred baht.
f | แพง ค่ะ ลด หน่อย ได้ ไหม คะ | That's expensive. Can you give me a discount?
m | ได้ ครับ เก้า สิบ บาท | Okay. Ninety baht.
f | เอา มะม่วง สาม ลูก กล้วย หก ลูก ค่ะ | I'll take three mangoes and six bananas.
m | กล้วย สี่ สิบ บาท ครับ | The bananas are forty baht.
n | มะลิ จ่าย สด | Mali pays in cash.
n | แล้ว มะลิ พบ ต้น | Then Mali meets Ton.
m | มะลิ เสื้อ สี ขาว ของ คุณ น่ารัก มาก ครับ | Mali, your white shirt is really cute.
f | ขอบคุณ ค่ะ เสื้อ ตัว นี้ สอง ร้อย บาท | Thank you. It was two hundred baht.
f | ส้ม อยู่ ไหน คะ | Where's Som?
n | ส้ม อยู่ ใน ถุง นี้ | Som is in this bag.
= 3 | food | ข้าวเย็น | Dinner
n | วันนี้ ต้น ทำ อาหาร | Today Ton is cooking.
n | เขา ทำ ไก่ ทำ ผัก และ ทำ ไข่ | He makes chicken, vegetables and eggs.
m | เชิญ ครับ คุณ ชอบ กิน เผ็ด ไหม | Please come in. Do you like spicy food?
f | ชอบ ค่ะ แต่ ไม่ เผ็ด มาก | Yes, but not too spicy.
m | ดื่ม อะไร ดี ครับ ชา หรือ กาแฟ | What would you like to drink? Tea or coffee?
f | ขอ ชา ใส่ น้ำแข็ง ค่ะ | Iced tea, please.
n | มะลิ กิน ไก่ | Mali eats the chicken.
f | อร่อย มาก ค่ะ | It's delicious.
m | ขอบคุณ ครับ กิน หมู ด้วย ไหม ครับ | Thank you. Would you like some pork too?
f | หมู อยู่ ที่ไหน คะ | Where's the pork?
n | จาน มี แต่ ผัก | There are only vegetables on the plate.
n | ส้ม อิ่ม มาก | Som is really full.
= 4 | home | บ้านของต้น | Ton's home
n | บ้าน ของ ต้น เล็ก มาก | Ton's home is very small.
n | มี ห้อง สอง ห้อง | It has two rooms.
n | ใน ห้อง มี โต๊ะ หนึ่ง ตัว เก้าอี้ สอง ตัว และ เตียง | One room has a table, two chairs and a bed.
n | บน โต๊ะ มี ชาม ช้อน และ แก้ว | There's a bowl, a spoon and a glass on the table.
m | มะลิ ช่วย ผม หา กุญแจ หน่อย ครับ | Mali, can you help me find my key?
f | อยู่ ใน ถุง ไหม คะ | Is it in the bag?
m | ไม่ อยู่ ครับ | No, it's not.
f | อยู่ บน ทีวี ไหม คะ | Is it on the TV?
m | ไม่ อยู่ ครับ ผม หา แล้ว | No. I already looked.
f | เปิด ไฟ หน่อย ค่ะ | Can you turn on the light?
n | มะลิ ดู ใน ชาม ของ ส้ม | Mali looks in Som's bowl.
f | นี่ ค่ะ กุญแจ อยู่ ใน ชาม ของ แมว | Here it is. The key is in the cat's bowl.
n | ส้ม นอน บน เตียง ไม่ พูด อะไร | Som is lying on the bed and doesn't say a word.
= 5 | travel | หลงทางในเมือง | Lost in the city
n | ต้น ไป หา เพื่อน ที่ โรงแรม | Ton is going to see a friend at a hotel.
n | เขา ไป โดย รถไฟ | He takes the train.
m | ขอโทษ ครับ โรงแรม อยู่ ที่ไหน ครับ | Excuse me, where is the hotel?
f | เดิน ตรงไป แล้ว เลี้ยว ซ้าย ค่ะ | Go straight, then turn left.
n | ต้น เลี้ยว ขวา | Ton turns right.
n | เขา เห็น วัด โรงเรียน และ โรงพยาบาล | He sees a temple, a school and a hospital.
n | เขา ไม่ เห็น โรงแรม | He doesn't see a hotel.
m | ขอโทษ ครับ ห้องน้ำ อยู่ ที่ไหน ครับ | Excuse me, where is the bathroom?
f | อยู่ ที่นั่น ค่ะ ใกล้ ตลาด | Over there, near the market.
n | ต้น เดิน นาน มาก ครึ่ง ชั่วโมง | Ton walks for a long time, half an hour.
n | แล้ว เขา ก็ ถึง สนามบิน | And then he ends up at the airport.
m | มะลิ ผม อยู่ ที่ สนามบิน ครับ | Mali, I'm at the airport.
f | คุณ จะ ไป ไหน คะ | Where are you going?
m | ผม อยาก กลับ บ้าน ครับ | I want to go home.
= 6 | time | วันหยุดของมะลิ | Mali's day off
n | เช้า นี้ มะลิ ไม่ ทำงาน | Mali isn't working this morning.
n | เธอ ตื่น สาย อาบน้ำ แล้ว ดื่ม กาแฟ | She gets up late, takes a shower and drinks coffee.
f | ต้น วันนี้ คุณ ว่าง ไหม คะ | Ton, are you free today?
m | ว่าง ครับ ทำ อะไร ดี | Yes. What should we do?
f | ไป ดู หนัง ไหม คะ | Do you want to go see a movie?
m | ผม ดู หนัง เมื่อวาน แล้ว ครับ | I saw a movie yesterday.
f | ไป ซื้อ เสื้อ ไหม คะ | Do you want to go shopping for clothes?
m | เสื้อ ผม มี มาก แล้ว ครับ | I already have a lot of shirts.
f | คุณ รัก อะไร คะ | So what do you love to do?
m | ผม รัก การ นอน ครับ | I love sleeping.
n | ตอน เย็น มะลิ อ่าน หนังสือ | In the evening Mali reads a book.
n | ต้น นอน ส้ม ก็ นอน | Ton sleeps, and Som sleeps too.
= 7 | relatives | ครอบครัวใหญ่ | A big family
n | วันนี้ เป็น วันเกิด ของ ยาย | Today is Grandma's birthday.
n | ปู่ ย่า ลุง ป้า น้า และ อา มา ที่ บ้าน | Her grandparents and all her aunts and uncles come to the house.
f | ต้น นี่ พี่สาว ของ ฉัน และ สามี ของ พี่ ค่ะ | Ton, this is my older sister and her husband.
m | สวัสดี ครับ ลูกสาว ของ พี่ น่ารัก มาก ครับ | Hello. Your daughter is so cute.
f | นี่ น้องชาย ค่ะ เขา ชอบ เล่น ฟุตบอล | This is my younger brother. He likes to play soccer.
n | ลุง เป็น ผู้ชาย ที่ พูด มาก | Her uncle talks a lot.
m | ต้น มี ภรรยา หรือ ยัง | Ton, are you married yet?
n | ต้น ไม่ พูด อะไร มะลิ ดื่ม น้ำ | Ton doesn't say anything. Mali drinks some water.
n | ป้า ให้ ขนม หลาน ทุก คน | Her aunt gives snacks to all the kids.
n | แล้ว ลูกชาย ของ พี่ ก็ ถาม | Then her sister's son asks:
m | ใคร กิน ปลา ของ ยาย ครับ | Who ate Grandma's fish?
n | ผู้หญิง ทุก คน ดู ส้ม | All the women look at Som.
= 8 | fruitveg | สวนของป้า | The garden
n | ป้า ของ มะลิ มี สวน อยู่ ไกล จาก เมือง | Mali's aunt has a garden far from the city.
n | ป้า ขาย แตงโม สับปะรด มะละกอ และ มะพร้าว | She sells watermelons, pineapples, papayas and coconuts.
n | ใน สวน มี แตงกวา ข้าวโพด หัวหอม และ ถั่ว ด้วย | There are also cucumbers, corn, onions and beans in the garden.
f | ต้น ลอง ฝรั่ง สุก นี้ ค่ะ | Ton, try this ripe guava.
m | หวาน มาก ครับ แล้ว ลิ้นจี่ ล่ะ ครับ | It's really sweet. How about the lychees?
f | ลิ้นจี่ ยัง ไม่ สุก ค่ะ องุ่น ก็ ยัง ไม่ สุก | The lychees aren't ripe yet, and neither are the grapes.
m | ผม ขอ ซื้อ มะเขือเทศ มันฝรั่ง และ เห็ด ครับ | I'd like to buy some tomatoes, potatoes and mushrooms.
f | คุณ จะ ทำ อะไร คะ | What are you going to make?
m | ผม จะ ทำ แกง ครับ | I'm going to make a curry.
n | ส้ม ไม่ ชอบ ผักบุ้ง | Som doesn't like morning glory.
n | ส้ม ไม่ ชอบ แคร์รอต | Som doesn't like carrots.
n | ส้ม นั่ง บน แตงโม | Som sits on a watermelon.
= 9 | routine | เช้าวันจันทร์ | Monday morning
n | เช้า นี้ ต้น ตื่น สาย มาก | This morning Ton wakes up very late.
n | นาฬิกา ของ เขา ไม่ เดิน | His clock has stopped.
n | เขา แปรงฟัน แต่ ยาสีฟัน หมด แล้ว | He goes to brush his teeth, but he's out of toothpaste.
n | เขา ล้างหน้า แต่ ไม่ มี สบู่ | He washes his face, but there's no soap.
n | ผ้าเช็ดตัว อยู่ ที่ไหน | Where's the towel?
n | ส้ม นอน บน ผ้าเช็ดตัว | Som is lying on the towel.
n | ต้น แต่งตัว เร็ว มาก เขา ไม่ หวีผม | Ton gets dressed really fast. He doesn't comb his hair.
n | เขา ไม่ กิน อาหารเช้า | He doesn't eat breakfast.
f | ต้น คะ จะ ไป ไหน | Ton, where are you going?
m | ไป ทำงาน ครับ ผม สาย แล้ว | To work. I'm late.
f | วันนี้ เป็น วันหยุด ค่ะ | Today is a holiday.
n | ต้น กลับ บ้าน แล้ว นอน จนถึง บ่าย | Ton goes home and sleeps until the afternoon.
= 10 | countries | ร้านในหมู่บ้าน | A shop in the village
n | ใน หมู่บ้าน มี ร้าน เล็ก อยู่ ที่ มุม ถนน | There's a small shop on the street corner in the neighborhood.
n | เจ้าของ ร้าน เป็น ยาย แก่ คน หนึ่ง | The owner is an old woman.
f | ยาย จะ ไป อยู่ กับ ลูก ที่ อเมริกา เดือน มกราคม นี้ | I'm going to live with my daughter in America this January.
m | แล้ว ร้าน ล่ะ ครับ ยาย | What about the shop, ma'am?
f | ปิด วันพฤหัส นี้ | I'm closing it this Thursday.
n | มะลิ ชอบ ร้าน นี้ มาก | Mali really likes this shop.
f | ต้น เรา ทำ ร้านกาแฟ ที่นี่ ไหม คะ | Ton, should we open a coffee shop here?
m | ร้านกาแฟ หรือ ครับ ผม ทำ ได้ แค่ ไข่ | A coffee shop? The only thing I can make is eggs.
f | คน จาก หลาย ประเทศ จะ มา ค่ะ จีน ญี่ปุ่น เกาหลี เยอรมัน | People from many countries will come: China, Japan, Korea, Germany.
m | แต่ ที่นี่ มี ชาวต่างชาติ แค่ คน เดียว นะ ครับ | But there's only one foreigner around here.
f | คน ฝรั่งเศส คน นั้น ดื่ม กาแฟ วัน ละ ห้า แก้ว ค่ะ | That French man drinks five cups of coffee a day.
m | จริง หรือ ครับ | Really?
n | วันอังคาร ต้น และ มะลิ เช่า ร้าน | On Tuesday, Ton and Mali rent the shop.
= 11 | clothes2 | แต่งตัวไปธนาคาร | Dressing for the bank
n | ต้น และ มะลิ ต้อง ไป ธนาคาร | Ton and Mali have to go to the bank.
n | พวกเขา ไม่ มี เงิน พอ | They don't have enough money.
f | คุณ จะ ใส่ ชุดนอน ไป ธนาคาร หรือ คะ | Are you going to the bank in your pajamas?
m | ผม มี แต่ กางเกงยีนส์ เก่า กับ รองเท้าแตะ ครับ | All I have is old jeans and flip-flops.
f | ลอง ชุด นี้ ค่ะ ของ พ่อ ฉัน | Try this suit. It's my dad's.
n | เสื้อ หลวม เกินไป แต่ กางเกง คับ | The shirt is too loose, but the pants are tight.
f | ใส่ เข็มขัด ถุงเท้า และ แว่นตา ด้วย ค่ะ | Put on a belt, socks and glasses too.
m | ผม ไม่ ต้อง ใส่ แว่นตา ครับ | I don't need glasses.
f | ใส่ แล้ว ดู ฉลาด ค่ะ | They make you look smart.
n | มะลิ ใส่ กระโปรง สี เขียว กับ สร้อยคอ | Mali wears a green skirt and a necklace.
n | ส้ม นอน บน ผ้าพันคอ สี แดง | Som is lying on the red scarf.
m | ส้ม ไป ด้วย ไม่ ได้ นะ | Som, you can't come with us.
n | แต่ กระเป๋า ของ มะลิ หนัก มาก | But Mali's bag is very heavy.
= 12 | feel | ที่ธนาคาร | At the bank
n | คน ใน ธนาคาร เป็น ผู้ชาย ผอม ไม่ มี ผม | The man at the bank is thin and has no hair.
n | จมูก ของ เขา ยาว ตา ของ เขา เล็ก | His nose is long and his eyes are small.
m | คุณ มี ร้าน แล้ว หรือ ยัง ครับ | Do you have a shop yet?
f | มี แล้ว ค่ะ ร้าน เล็ก แต่ สวย | Yes. It's small, but it's pretty.
m | ใคร จะ มา ครับ คน หนุ่ม หรือ คน แก่ | Who's going to come? Young people or old people?
f | ทุก คน ค่ะ | Everyone.
n | แล้ว ผู้ชาย คน นั้น ก็ ได้ยิน เสียง แมว | Then the man hears a cat.
n | หู ของ ส้ม ออก มา จาก กระเป๋า | Som's ears come out of the bag.
n | ต้น กลัว มาก เขา ปิด ปาก | Ton is really scared. He covers his mouth.
m | แมว หรือ ครับ ผม แพ้ แมว | A cat? I'm allergic to cats.
f | ขอโทษ ค่ะ อย่า โกรธ นะ คะ | I'm sorry. Please don't be mad.
m | ผม ไม่ โกรธ ครับ ผม รัก แมว แต่ ตา ผม แดง | I'm not mad. I love cats, but my eyes get red.
n | แล้ว พวกเขา ก็ ได้ เงิน | And so they get the money.
= 13 | personality | คนในหมู่บ้าน | The neighbors
n | คน ใน หมู่บ้าน มา ช่วย ต้น และ มะลิ | People from the neighborhood come to help Ton and Mali.
n | ลุง ใจดี แต่ ขี้ลืม | One older man is kind but forgetful.
n | เขา ลืม แว่นตา ทุกวัน | He forgets his glasses every day.
n | ป้า ข้าง บ้าน พูดมาก แต่ ซื่อสัตย์ | The woman next door talks a lot, but she's honest.
n | เด็ก หนุ่ม คน หนึ่ง ขี้อาย และ เงียบ | One young man is shy and quiet.
n | เขา อดทน ที่สุด เขา ยก โต๊ะ ทุก ตัว | He's the most patient one. He carries every table.
f | นิสัย ของ แมว ตัว นี้ เป็น ยังไง คะ | What's this cat like?
m | ขี้เกียจ เห็นแก่ตัว แต่ มั่นใจ มาก ครับ | He's lazy and selfish, but he's very confident.
f | แล้ว เจ้านาย ใน ร้าน นี้ คือ ใคร คะ | So who's the boss in this shop?
n | ต้น ดู มะลิ | Ton looks at Mali.
n | มะลิ อารมณ์ดี เธอ ดู ส้ม | Mali, in a good mood, looks at Som.
= 14 | animals2 | แมวหาย | The cat is gone
n | เช้า นี้ ส้ม หาย | This morning Som is gone.
n | มะลิ หา ใต้ เตียง และ บน ต้นไม้ | Mali looks under the bed and up in the tree.
f | คุณ เห็น แมว สี ส้ม ไหม คะ | Have you seen an orange cat?
m | ไม่ เห็น ครับ เห็น แต่ หนู กับ จิ้งจก | No, only a mouse and a gecko.
n | ต้น เดิน ไป ที่ แม่น้ำ | Ton walks to the river.
n | เขา เห็น เป็ด ควาย และ วัว แต่ ไม่ เห็น ส้ม | He sees ducks, a water buffalo and cows, but not Som.
n | ใน ป่า มี งู และ ลิง ด้วย | In the forest there are snakes and monkeys too.
m | ส้ม กลัว งู มาก | Som is really scared of snakes.
n | เย็น นี้ ฝน ตก แรง มี ลม แรง | This evening it's raining hard and it's really windy.
n | ไม่ มี ดาว บน ฟ้า | There are no stars in the sky.
f | ต้น อย่า ร้องไห้ นะ | Ton, don't cry.
m | ผม ไม่ ร้องไห้ ครับ มัน คือ ฝน | I'm not crying. It's the rain.
= 15 | housework | แมวกลับมา | The cat comes back
n | มะลิ ทำความสะอาด ร้าน แต่ เธอ คิด ถึง ส้ม | Mali cleans the shop, but she's thinking about Som.
n | ต้น กวาดบ้าน แล้ว ถูพื้น | Ton sweeps and then mops the floor.
n | ไม้กวาด พัง แล้ว | The broom breaks.
f | พื้น ยัง สกปรก อยู่ ค่ะ | The floor is still dirty.
m | ผม จะ ซักผ้า ก่อน ครับ | I'll do the laundry first.
n | ต้น เปิด เครื่องซักผ้า | Ton opens the washing machine.
n | ใน นั้น มี ผ้า และ แมว สี ส้ม หนึ่ง ตัว | Inside there are clothes, and one orange cat.
m | มะลิ ส้ม อยู่ ที่นี่ ครับ | Mali, Som is here!
n | แต่ ส้ม ไม่ ได้ อยู่ ตัว เดียว | But Som isn't alone.
n | ข้าง ส้ม มี ลูก แมว ห้า ตัว | Next to Som there are five kittens.
f | ส้ม ไม่ ใช่ ผู้ชาย หรือ คะ | Isn't Som a boy?
m | ผม ก็ เพิ่ง รู้ ครับ | I just found out myself.
= 16 | transport | ส่งกาแฟ | Delivering coffee
n | ร้าน เปิด แล้ว แต่ ไม่ มี ลูกค้า | The shop is open, but there are no customers.
n | ต้น จึง ขี่ จักรยาน ไป ส่ง กาแฟ | So Ton rides his bike to deliver coffee.
n | วันนี้ รถติด มาก รถเมล์ และ แท็กซี่ ไม่ ไป ไหน | Traffic is bad today. The buses and taxis aren't going anywhere.
n | ตุ๊กตุ๊ก คัน หนึ่ง จอด บน ทาง | A tuk-tuk is parked in the way.
m | ขอ ทาง หน่อย ครับ กาแฟ จะ เย็น แล้ว | Excuse me, can I get by? The coffee is getting cold.
f | ตรง สี่แยก มี ไฟแดง ค่ะ ต้อง รอ | There's a red light at the intersection. You have to wait.
n | คนขับ หลาย คน หิว และ ง่วง | Many drivers are hungry and sleepy.
m | กาแฟ ไหม ครับ แก้ว ละ สามสิบ บาท | Coffee? Thirty baht a cup.
n | สิบ นาที กาแฟ หมด | Ten minutes later, the coffee is all gone.
m | มะลิ รถติด เป็น เรื่อง ดี ครับ | Mali, traffic jams are a good thing.
f | ใส่ หมวกกันน็อก ด้วย นะ คะ | Wear your helmet, okay?
= 17 | thaifood | เมนูใหม่ | The new menu
n | มะลิ อยาก มี อาหาร ใน ร้าน | Mali wants to have food in the shop.
f | คุณ ทำ อะไร ได้ บ้าง คะ | What can you cook?
m | ไข่เจียว ครับ | An omelet.
f | แล้ว อะไร อีก คะ | What else?
m | ไข่เจียว ใส่ หมู ครับ | An omelet with pork.
n | มะลิ จึง ถาม ป้า ข้าง บ้าน | So Mali asks the woman next door.
f | ป้า ทำ แกง ลูกชิ้น ต้มข่าไก่ และ หมูปิ้ง ได้ | I can make curry, meatballs, coconut chicken soup and grilled pork.
n | ป้า ทำ โจ๊ก และ โรตี ตอน เช้า | She makes rice porridge and roti in the morning.
n | แต่ ต้มข่าไก่ จืด และ แกง ขม | But the soup is bland and the curry is bitter.
m | รส นี้ พิเศษ มาก ครับ ป้า | Wow. This tastes very... special.
f | จริง หรือ งั้น กิน อีก จาน | Really? Then have another plate.
n | ต้น ดื่ม น้ำ สาม แก้ว | Ton drinks three glasses of water.
= 18 | jobs | ลูกค้าคนแรก | The first customers
n | วันนี้ มี ลูกค้า หลาย คน | There are a lot of customers today.
n | ตำรวจ สั่ง กาแฟ ดำ ทหาร สั่ง ชา เย็น | The police officer orders black coffee and the soldier orders iced tea.
n | ทนายความ คน หนึ่ง คุย เรื่อง ธุรกิจ | A lawyer is talking about business.
n | ช่างตัดผม ชอบ ขนมปัง | The barber likes the bread.
n | ผู้หญิง คน หนึ่ง ใส่ แว่นตา สี ดำ | One woman is wearing dark glasses.
f | ต้น นั่น นักแสดง ใช่ ไหม คะ | Ton, that's an actress, right?
m | ไม่ ใช่ ครับ เธอ เป็น พยาบาล | No, she's a nurse.
f | แล้ว ทำไม นักข่าว ถ่ายรูป เธอ คะ | Then why is a reporter taking her picture?
n | นักแสดง ไม่ สนใจ นักข่าว | The actress pays no attention to the reporter.
n | เธอ ถ่ายรูป กับ ลูก แมว ของ ส้ม | She takes a picture with Som's kittens.
n | คืน นั้น คน ทั้ง ประเทศ เห็น รูป นั้น | That night the whole country sees the picture.
= 19 | now2 | ร้านดัง | A famous shop
n | ตอนนี้ ลูกค้า มา ตลอด วัน | Now customers come all day long.
n | ใน อดีต ไม่ มี ใคร มา | In the past, nobody came.
n | ปัจจุบัน ลูกค้า ต้อง รอ เกือบ หนึ่ง ชั่วโมง | Today, customers have to wait almost an hour.
f | กลางวัน คน มาก ที่สุด ช่วง เย็น ก็ ไม่ ว่าง | It's busiest during the day, and the evenings are busy too.
m | มะลิ เรา ต้อง หา คน ช่วย ทันที ครับ | Mali, we have to find help right away.
f | เจ้านาย เก่า โทร มา ค่ะ เขา อยาก ให้ ฉัน กลับ ไป | My old boss called. He wants me to come back.
m | คุณ จะ ไป หรือ ครับ | Are you going to do it?
f | ฉัน บอก ว่า รอ คำตอบ ก่อน ค่ะ | I told him to wait for my answer.
n | ต้น พยายาม ยิ้ม | Ton tries to smile.
n | คืน นั้น เขา นอน ไม่ หลับ | That night he can't sleep.
n | ส้ม นอน ข้าง เขา ตลอด คืน | Som lies next to him all night.
= 20 | describe3 | ของขวัญ | The present
n | ต้น หยิบ กระดาษ และ เริ่ม เขียน | Ton picks up some paper and starts to write.
n | เขา เขียน แล้ว ทิ้ง เขียน แล้ว ทิ้ง | He writes something and throws it away, again and again.
n | เขา ลุก ขึ้น แล้ว เดิน ไป ที่ ตลาด | He gets up and walks to the market.
n | เขา ซื้อ กล่อง สี่เหลี่ยม เล็ก กับ เค้ก กลม | He buys a small square box and a round cake.
f | แพง ไหม คะ ใน กล่อง มี อะไร | Was it expensive? What's in the box?
m | ยัง บอก ไม่ ได้ ครับ อย่า จับ | I can't tell you yet. Don't touch it.
n | ต้น วาง กล่อง บน โต๊ะ | Ton puts the box on the table.
n | ลูก แมว ตี กล่อง กล่อง ตก | A kitten hits the box, and the box falls.
n | ต้น ไม่ ปล่อย กล่อง นั้น อีก เลย | Ton doesn't let go of the box again.
n | มือ ของ เขา จับ แน่น | He's holding on tight.
f | วันนี้ คุณ แปลก มาก ค่ะ | You're acting really strange today.
= 21 | feel2 | ความรู้สึก | Feelings
n | มะลิ สงสัย | Mali is suspicious.
n | เธอ รู้สึก กังวล เรื่อง งาน เก่า | She's worried about her old job.
f | ป้า คะ มะลิ ต้อง ตัดสินใจ | I have to make a decision.
f | มะลิ ไม่ เกลียด งาน เก่า แต่ มะลิ รัก ร้าน นี้ | I don't hate my old job, but I love this shop.
n | ป้า ฟัง อย่าง ตั้งใจ | Her aunt listens carefully.
f | แล้ว ใจ บอก ว่า อะไร | And what does your heart say?
n | มะลิ อาย หน้า ของ เธอ แดง | Mali is embarrassed. Her face is red.
f | มะลิ สงสาร ต้น เขา ทำงาน หนัก มาก | I feel sorry for Ton. He works so hard.
f | นั่น ไม่ ใช่ ความรู้สึก สงสาร หรอก | I don't think that's what you feel, honey.
n | ป้า พอใจ มาก เธอ เดา ถูก | Her aunt is very happy. She guessed right.
n | ข้าง หน้าต่าง ต้น เศร้า เพราะ ไม่ ได้ยิน ชัด | By the window, Ton is sad because he couldn't hear them very well.
= 22 | help2 | คำตอบ | The answer
n | เย็น นี้ ฝน ตก ไม่ มี ลูกค้า | It's raining this evening, and there are no customers.
m | มะลิ ผม มี คำถาม ครับ | Mali, I have a question.
f | ฉัน ก็ มี คำตอบ ค่ะ | And I have an answer.
m | คุณ ปฏิเสธ งาน เก่า หรือ ครับ | You turned down your old job?
f | ค่ะ ฉัน ติดต่อ เจ้านาย แล้ว ฉัน จะ อยู่ ที่นี่ | Yes. I already called my boss. I'm staying here.
n | ต้น เปิด กล่อง | Ton opens the box.
n | ใน กล่อง มี กุญแจ | There's a key in the box.
m | กุญแจ ร้าน ครับ ร้าน นี้ เป็น ของ คุณ ด้วย | It's the key to the shop. This shop is yours too.
f | ฉัน คิด ว่า เป็น แหวน | I thought it was a ring.
m | แหวน อยู่ ใน ชาม ของ ส้ม ครับ | The ring is in Som's bowl.
n | ชาม ว่าง | The bowl is empty.
f | ส้ม | Som!
= 23 | tech | แหวนหาย | The missing ring
n | แหวน ไม่ อยู่ ใน ชาม และ ไม่ อยู่ ใน ส้ม | The ring isn't in the bowl, and not in Som.
n | หมอ ถ่ายรูป ท้อง ของ ส้ม แล้ว | The vet took a picture of Som's stomach.
f | ร้าน มี กล้อง ค่ะ ลอง ดู ใน คอมพิวเตอร์ | The shop has a camera. Let's look on the computer.
n | มะลิ ค้นหา ใน เว็บไซต์ ของ กล้อง | Mali searches on the camera's website.
m | สัญญาณ ไม่ ดี ครับ หน้าจอ มืด | The signal is bad. The screen is dark.
f | กด ตรง นี้ แล้ว พิมพ์ รหัสผ่าน ค่ะ | Press here and type the password.
n | พวกเขา เห็น นก ตัว หนึ่ง เข้า ทาง หน้าต่าง | They see a bird come in through the window.
n | นก หยิบ แหวน แล้ว บิน ไป | The bird picks up the ring and flies away.
m | แอป แก้ เรื่อง นี้ ไม่ ได้ ครับ | There's no app for this.
f | บันทึก รูป นก ค่ะ | Save the picture of the bird.
n | แล้ว มะลิ ส่ง ข้อความ และ อีเมล ถึง ทุกคน | Then Mali sends a message and an email to everyone.
= 24 | nature2 | ตามหานก | Looking for the bird
n | ต้น และ มะลิ เดิน เข้า ไป ใน ป่า | Ton and Mali walk into the forest.
n | ใบไม้ และ หญ้า เปียก ดิน ก็ เปียก | The leaves and the grass are wet, and so is the ground.
n | อุณหภูมิ ยี่สิบ องศา มี หมอก | It's twenty degrees and foggy.
n | พวกเขา ข้าม หิน แล้ว ผ่าน ถ้ำ | They cross some rocks and pass a cave.
f | ธรรมชาติ ที่นี่ สวยงาม มาก ค่ะ | Nature is so beautiful here.
m | ครับ แต่ เมฆ สี ดำ แล้ว | Yes, but the clouds are black now.
n | ต้น หกล้ม ข้าง ทะเลสาบ | Ton falls down beside the lake.
f | มี แผล ไหม คะ มี เลือด ไหม | Are you hurt? Are you bleeding?
m | ไม่ เป็น อะไร ครับ ผม หยุด ไม่ ได้ | I'm fine. I can't stop now.
n | บน ต้นไม้ สูง มี บ้าน ของ นก | High in a tree there's a bird's nest.
n | ใน นั้น มี แสง สี ทอง | Inside, something shines like gold.
= 25 | love | บนต้นไม้ | Up in the tree
n | ต้น กลัว ที่ สูง แต่ เขา ขึ้น ต้นไม้ | Ton is afraid of heights, but he climbs the tree.
f | ระวัง นะ คะ อย่า รีบ | Be careful. Take your time.
n | เขา เห็น แหวน เหรียญ และ กุญแจ เก่า | He sees the ring, some coins and an old key.
m | ผม ได้ แหวน แล้ว ครับ แต่ ผม ลง ไม่ ได้ | I've got the ring! But I can't get down.
n | มะลิ หัวเราะ แล้ว โทร หา ตำรวจ | Mali laughs and calls the police.
m | มะลิ ฟัง ผม นะ ครับ หัวใจ ผม เต้น แรง มาก | Mali, listen to me. My heart is beating so hard.
m | ความรัก ของ ผม อยู่ ที่นี่ แต่งงาน กับ ผม นะ ครับ | My love is right here. Will you marry me?
f | คุณ ถาม บน ต้นไม้ หรือ คะ | You're asking me from up in a tree?
m | ผม สัญญา ว่า จะ ไม่ โกหก ผม กลัว มาก | I promise I'll never lie to you. I'm terrified.
f | ตกลง ค่ะ ฉัน เชื่อ คุณ ลง มา ได้ แล้ว ที่รัก | Yes. I believe you. You can come down now, honey.
n | ตำรวจ มา ถึง แล้ว ร้องเพลง | The police get there and start singing.
= 26 | people3 | งานแต่งงาน | The wedding
n | ญาติ ทุกคน มา ที่ งานแต่งงาน | All the relatives come to the wedding.
n | ยาย บิน มา จาก อเมริกา | Grandma flies in from America.
n | ผู้ชาย จาก ธนาคาร ก็ มา ตา ของ เขา แดง | The man from the bank comes too. His eyes are red.
n | นักแสดง เต้น กับ ลุง | The actress dances with her uncle.
n | ป้า ทำ แกง หม้อ ใหญ่ ไม่ มี ใคร บอก ความจริง | The woman next door makes a big pot of curry. Nobody tells her the truth.
m | มะลิ คุณ มี ความสุข ไหม ครับ | Mali, are you happy?
f | มี ค่ะ แต่ แหวน อยู่ ที่ไหน คะ | Yes. But where is the ring?
n | ต้น มอง มือ ของ เขา แล้ว มอง ส้ม | Ton looks at his hand, then at Som.
n | ส้ม นอน บน เก้าอี้ ของ เจ้านาย | Som is lying on the boss's chair.
n | แหวน อยู่ บน หาง ของ ส้ม | The ring is on Som's tail.
n | ทุกคน หัวเราะ | Everybody laughs.
n | ส้ม หลับ ตา เธอ เหนื่อย แล้ว | Som closes her eyes. She's tired now.
n | จบ แล้ว | The end.`);
})(typeof window !== "undefined" ? window : globalThis);
