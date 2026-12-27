/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* More sentences for each theme, written around the words that the rest of the course hardly repeats: a word met once
 * is mostly forgotten, one met ten times mostly stays. "= theme", then "Thai, words apart | English".
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  for (const block of `
= hello
คุณ สบาย ไหม | Are you comfortable?
ผม ชื่อ ต้น ยินดี ที่ ได้ รู้จัก | My name is Ton. Nice to meet you
ลาก่อน แล้ว พบ กัน ใหม่ | Goodbye! See you again soon
= numbers
เสื้อ ตัว นี้ หนึ่ง พัน บาท | This shirt is one thousand baht
ส้ม เก้า ลูก กล้วย หก ลูก | Nine oranges and six bananas
ผม จ่าย สด หนึ่ง พัน ห้า ร้อย บาท | I'll pay one thousand five hundred baht in cash
= home
ชาม ช้อน และ จาน อยู่ บน โต๊ะ | The bowl, the spoon and the plate are on the table
กุญแจ อยู่ ใน ถุง หรือ บน เตียง | Is the key in the bag or on the bed?
แมว นอน บน เก้าอี้ ใกล้ ทีวี | The cat sleeps on a chair near the TV
มี แมว อยู่ ใน บ้าน | There's a cat inside the house
= travel
ซื้อ ตั๋ว เรือ ที่ไหน | Where can I buy a boat ticket?
นั่ง เรือ ไป โรงแรม ใช้เวลา ครึ่ง ชั่วโมง | It takes half an hour to get to the hotel by boat
โรงพยาบาล อยู่ ซ้าย โรงแรม อยู่ ขวา | The hospital is on the left and the hotel is on the right
ตั๋ว รถไฟ แพง กว่า ตั๋ว เรือ | The train ticket is more expensive than the boat ticket
= small
ของเล่น ของ เด็ก หมด แล้ว | The kids don't have any toys left
ช่าง ยก ของเล่น ขึ้น รถ | The repairman is putting the toys in the car
= relatives
สามี ของ ป้า เป็น ลุง ของ ผม | My aunt's husband is my uncle
อา มี ลูกชาย หนึ่ง คน และ ลูกสาว สอง คน | My uncle has one son and two daughters
ย่า รัก หลาน ทุก คน | My grandma loves all her grandchildren
ภรรยา ของ เขา เป็น พี่สาว ของ น้า | His wife is my aunt's older sister
= numbers2
สิบ บวก สิบเอ็ด เท่ากับ ยี่สิบเอ็ด | Ten plus eleven is twenty-one
ยี่สิบเอ็ด ลบ ยี่สิบเอ็ด เท่ากับ ศูนย์ | Twenty-one minus twenty-one is zero
สิบ หมื่น เท่ากับ หนึ่ง แสน | Ten times ten thousand is one hundred thousand
บ้าน ราคา สาม ล้าน ห้า แสน บาท | The house costs three million five hundred thousand baht
ไข่ หนึ่ง โหล มี สิบสอง ใบ | A dozen eggs is twelve eggs
วันนี้ เรา ขาย ไข่ ได้ สอง หมื่น ใบ | Today we sold twenty thousand eggs
ลูก คน ที่สอง อายุ หนึ่ง เดือน | My second child is one month old
= fruitveg
มะละกอ กับ ฝรั่ง ลูก ละ ยี่สิบ บาท | The papayas and guavas are twenty baht each
ขอ มะนาว แตงกวา และ ผักบุ้ง | I'd like some limes, cucumbers and morning glory, please
มะนาว ไม่ หวาน แต่ มะละกอ สุก หวาน มาก | Limes aren't sweet, but ripe papaya is very sweet
ป้า ขาย ฝรั่ง มังคุด และ องุ่น | My aunt sells guavas, mangosteens and grapes
= kitchen
มีด ส้อม และ ตะเกียบ อยู่ ใน ครัว | The knives, forks and chopsticks are in the kitchen
หั่น กระเทียม แล้ว ใส่ ใน กระทะ | Chop the garlic, then put it in the pan
ใส่ เกลือ น้ำตาล และ น้ำปลา | Add salt, sugar and fish sauce
ต้ม น้ำ บน เตา แล้ว ใส่ ไข่ | Boil some water on the stove, then add the eggs
คุณ ชอบ ไก่ ต้ม ไก่ ทอด หรือ ไก่ ผัด | Do you like your chicken boiled, fried or stir-fried?
ใช้ มีด หั่น หมู แล้ว ผัด กับ กระเทียม | Use a knife to cut the pork, then stir-fry it with garlic
คน จีน ใช้ ตะเกียบ คน ไทย ใช้ ช้อน กับ ส้อม | Chinese people use chopsticks and Thai people use a spoon and fork
เกลือ อยู่ ข้าง เตา | The salt is next to the stove
= town
ไปรษณีย์ อยู่ ตรงข้าม สถานีตำรวจ | The post office is across from the police station
ป้ายรถเมล์ อยู่ ข้าง ปั๊มน้ำมัน | The bus stop is next to the gas station
ดู แผนที่ ห้องสมุด อยู่ ตรง มุม นี้ | Look at the map. The library is on this corner
ร้านอาหาร อยู่ ชั้น สาม ของ ตึก นี้ | The restaurant is on the third floor of this building
เดิน จาก ไปรษณีย์ ข้าม สะพาน ไป ห้องสมุด | Walk from the post office over the bridge to the library
จาก ตึก นี้ เห็น สถานีตำรวจ | You can see the police station from this building
= routine
ผม ล้างหน้า แปรงฟัน แล้ว หวีผม | I wash my face, brush my teeth, then comb my hair
สบู่ ยาสีฟัน และ ผ้าเช็ดตัว อยู่ ใน ห้องน้ำ | The soap, toothpaste and towel are in the bathroom
เรา กิน อาหารเย็น ตอน สอง ทุ่ม | We eat dinner at eight in the evening
ดู นาฬิกา บ่าย สาม โมง แล้ว | Look at the time. It's already three in the afternoon
แต่งตัว ก่อน แล้ว กิน อาหารเย็น | Get dressed first, then eat dinner
= dates
โรงเรียน เปิด เดือน พฤษภาคม ถึง เดือน กันยายน | School is open from May to September
เดือน มีนาคม และ เมษายน ร้อน มาก | March and April are very hot
ฝน ตก ใน เดือน มิถุนายน กรกฎาคม และ สิงหาคม | It rains in June, July and August
อากาศ ดี ใน เดือน พฤศจิกายน และ มกราคม | The weather is good in November and January
วันเกิด ผม เดือน กุมภาพันธ์ วันเกิด เธอ เดือน ตุลาคม | My birthday is in February and hers is in October
ผม ว่าง วันอังคาร กับ วันพฤหัส | I'm free on Tuesday and Thursday
ทุก วันพุธ และ วันพฤหัส ผม ไป ว่ายน้ำ | I go swimming every Wednesday and Thursday
วันอังคาร ที่ สิบ มกราคม | Tuesday, the tenth of January
= countries
เพื่อน ผม มา จาก อินเดีย ลาว และ เวียดนาม | My friends are from India, Laos and Vietnam
ออสเตรเลีย ใหญ่ กว่า ฝรั่งเศส | Australia is bigger than France
ธง ของ ฝรั่งเศส มี สาม สี | The French flag has three colors
คุณ อยาก เที่ยว ประเทศ ไหน ใน โลก | Which country in the world would you like to visit?
อาหาร ลาว กับ อาหาร เวียดนาม อร่อย มาก | Lao food and Vietnamese food are delicious
เขา เคย ไป อินเดีย และ ออสเตรเลีย | He's been to India and Australia
ฉัน ไม่ เคย ไป ญี่ปุ่น | I've never been to Japan
= useful
บาง คน ตอบ ผิด | Some people got it wrong
บาง คน เลือก ผิด | Some people picked the wrong one
= describe
ม้า วัว และ ช้าง ตัว ใหญ่ | Horses, cows and elephants are big
ลิง กับ เสือ อยู่ ใน ป่า | Monkeys and tigers live in the forest
กบ สี เขียว กิน มด สี แดง | The green frog eats red ants
หมา สี เหลือง วิ่ง เร็ว กว่า ม้า | The yellow dog runs faster than the horse
เสือ กลัว ช้าง แต่ มด ไม่ กลัว | The tiger is afraid of the elephant, but the ant is not
วัว กับ ลิง กิน กล้วย | The cow and the monkey eat bananas
= clothes2
ผม ใส่ เสื้อยืด ถุงเท้า และ รองเท้าแตะ | I wear a T-shirt, socks and flip-flops
อากาศ หนาว ใส่ เสื้อกันหนาว กับ ผ้าพันคอ | It's cold. Wear a sweater and a scarf
ชุดนอน ตัว นี้ นุ่ม มาก | These pajamas are very soft
เข็มขัด กับ แหวน ราคา เท่าไหร่ | How much are the belt and the ring?
ลอง เสื้อยืด กับ เสื้อกันหนาว ได้ ไหม | Can I try on the T-shirt and the sweater?
= looks
ลุง อ้วน และ เตี้ย ป้า ผอม และ สูง | My uncle is short and heavy, and my aunt is tall and thin
ผม ปวด คอ แขน และ เข่า | My neck, arm and knee hurt
ผม ของ เธอ ยาว ผม ของ เขา สั้น | Her hair is long and his is short
หนวด ของ ลุง ยาว ที่สุด | My uncle's mustache is the longest
หมอ ดู ลิ้น นิ้ว และ ผิว ของ ผม | The doctor is looking at my tongue, fingers and skin
ขา สั้น แต่ แขน ยาว | Its legs are short, but its arms are long
เจ็บ นิ้ว กับ เข่า | My finger and knee hurt
= feel
จมูก กับ ปาก ของ เขา เล็ก | His nose and mouth are small
ปวด ฟัน ต้อง ไป หา หมอ | My tooth hurts. I have to see the doctor
เท้า ของ ผม ใหญ่ หู ของ ผม ก็ ใหญ่ | My feet are big, and so are my ears
ล้าง มือ และ เท้า ก่อน นอน | Wash your hands and feet before bed
ปิด ปาก เปิด หู | Close your mouth and open your ears
= personality
นิสัย ของ เขา ดี แต่ ขี้ลืม | He's a good person, but he's forgetful
คน ใจกว้าง ไม่ เห็นแก่ตัว | Generous people aren't selfish
เธอ ซื่อสัตย์ กล้า และ อารมณ์ดี | She's honest, brave and cheerful
เจ้านาย ใจกว้าง และ อารมณ์ดี เสมอ | The boss is always generous and cheerful
= weather
แดด แรง มาก ใส่ หมวก ด้วย | It's really sunny. Wear a hat
กางเกง เปียก เพราะ ฝน | My pants are wet from the rain
= animals2
แพะ แกะ และ กระต่าย กิน หญ้า | Goats, sheep and rabbits eat grass
สิงโต กับ หมี กลัว ผึ้ง | The lion and the bear are afraid of bees
ผีเสื้อ บิน เหนือ ดอกไม้ | A butterfly flies above the flowers
ปลาฉลาม กิน ปลาหมึก และ ปู | The shark eats squid and crabs
จระเข้ อยู่ ใน แม่น้ำ อย่า ว่ายน้ำ | There's a crocodile in the river. Don't swim in it
แมงมุม กิน ผีเสื้อ | The spider eats the butterfly
หมี ชอบ ปลา กระต่าย ชอบ แคร์รอต | Bears like fish and rabbits like carrots
= housework
ผม ซักผ้า เธอ รีดผ้า | I do the laundry and she does the ironing
เก็บ ไม้กวาด แล้ว จัด ห้อง | Put the broom away, then clean up the room
รดน้ำ ดอกไม้ ข้าง กำแพง | Water the flowers by the wall
บ้าน สะอาด เพราะ ทุกคน ช่วย จัด | The house is clean because everyone helps clean up
= transport
คนขับ ต้อง มี ใบขับขี่ | Drivers must have a driver's license
ระวัง ไฟแดง แล้ว ต้อง จอด | Watch out! The light is red. You have to stop
เครื่องบิน ใช้ น้ำมัน มาก | Planes use a lot of fuel
คนขับ แท็กซี่ จอด ที่ สี่แยก | The taxi driver stops at the intersection
= thaifood
ขนมปัง กับ โรตี หวาน กว่า ไอศกรีม | The bread and the roti are sweeter than the ice cream
ลาบ รส เผ็ด โจ๊ก รส จืด | Larb is spicy, and rice porridge is mild
สั่ง หมูปิ้ง กับ ลูกชิ้น อีก สอง จาน | Order two more plates of grilled pork and meatballs
เธอ กิน ไอศกรีม กับ ขนมปัง | She eats ice cream with bread
= jobs
วิศวกร กับ ทนายความ มี เงินเดือน สูง | Engineers and lawyers make a lot of money
พ่อครัว กับ พนักงาน เริ่ม งาน ตอน เช้า | The cook and the staff start work in the morning
ชาวนา ตื่น เช้า นักร้อง ตื่น สาย | Farmers get up early, and singers get up late
ช่างตัดผม คน นี้ เคย เป็น นักร้อง | This barber used to be a singer
พี่สาว ของ ฉัน เป็น วิศวกร | My older sister is an engineer
ธุรกิจ ของ ทนายความ คน นี้ ดี มาก | This lawyer's business is doing really well
= now2
ช่วง กลางวัน ร้อน กลางคืน เย็น | It's hot during the day and cool at night
ใน สมัย ก่อน ไม่ มี ไฟ | In the old days there was no electricity
รอบ ต่อไป เริ่ม ทันที | The next showing starts right away
อดีต กับ อนาคต ไม่ เหมือน กัน | The past and the future aren't the same
= doing
เขา ยืน แล้ว ผลัก ประตู | He stands up and pushes the door
ปล่อย มือ แล้ว ลุก ขึ้น | Let go of my hand and get up
เด็ก ซ่อน เค้ก ใต้ เตียง | The boy is hiding the cake under the bed
เรา เตรียม ตัด เค้ก | We're getting ready to cut the cake
เมื่อ คืน ผม ฝัน ว่า ช้าง ตี ผม | Last night I dreamed that an elephant hit me
เขา พยายาม ยืน แต่ หกล้ม | He tried to stand up, but he fell down
= describe3
ผ้า นี้ หนา แต่ นุ่ม และ เบา | This cloth is thick, but soft and light
เตียง แข็ง เกินไป | The bed is too hard
ห้อง นี้ กว้าง และ สว่าง | This room is big and bright
ดอกไม้ หอม แต่ ขยะ เหม็น | Flowers smell good, but trash stinks
รถเมล์ เต็ม และ แน่น มาก | The bus is full and very crowded
โต๊ะ สี่เหลี่ยม ต่ำ เกินไป | The square table is too low
ชีวิต ลำบาก แต่ ผม มีความสุข | Life is hard, but I'm happy
ผ้า แห้ง แล้ว เก็บ ได้ | The clothes are dry. You can put them away
= feel2
เขา เหงา เพราะ ไม่ มี ใคร ชวน ไป เที่ยว | He's lonely because nobody ever invites him anywhere
แม่ ภูมิใจ และ พอใจ มาก | My mom is so proud and happy
อย่า เครียด อย่า กังวล | Don't stress, and don't worry
ตั้งใจ ฟัง ความรู้สึก ของ เพื่อน | Pay attention to how your friend feels
เธอ อาย แต่ ไม่ เกลียด งาน นี้ | She's shy, but she doesn't hate this job
ผม สงสัย ว่า ทำไม เธอ เครียด | I wonder why she's so stressed
= help2
คุณ ปฏิเสธ ได้ | You can say no
ขอ ปรึกษา หน่อย | Can I ask you for some advice?
ทำตาม วิธี นี้ แล้ว จะ สำเร็จ | Do it this way and it will work
นี่ เป็น โอกาส ดี ที่ จะ ช่วย คนอื่น | This is a good chance to help others
หมอ เตือน ว่า อย่า กิน เค็ม | The doctor told me not to eat salty food
ผม แน่ใจ ว่า คุณ สามารถ ทำ ได้ | I'm sure you can do it
= speak3
เปล่า ฉัน ไม่ หิว หรอก | No, I'm not really hungry
คน ทั่วไป ไม่ ทราบ เรื่อง นี้ | Most people don't know about this
พวกเรา มา ถึง สาย เล็กน้อย | We got here a little late
เหรอ ผม ไม่ ทราบ เลย | Really? I had no idea
= move3
เขา ถือ ร่ม แล้ว หัน หน้า มา | He's holding an umbrella, and he turned to look at us
หายใจ เข้า นับ หนึ่ง ถึง ห้า | Breathe in and count to five
น้ำ ไหล ผ่าน หิน | The water flows past the rocks
เด็ก แอบ ชี้ คน ที่ คอย รถเมล์ | The boy is secretly pointing at the people waiting for the bus
เรา ตั้ง โต๊ะ แล้ว ปลูก ดอกไม้ | We set up the table, then planted some flowers
สวม หมวก แล้ว แยก ขวด | Put on your hat, then sort the bottles
= thing3
ร่างกาย และ สมอง ต้อง พักผ่อน | Your body and your brain need rest
ไม้ แผ่น นี้ มี กลิ่น หอม | This piece of wood smells nice
ดอกไม้ สาม ดอก กับ เค้ก สอง ชิ้น | Three flowers and two pieces of cake
วาด เส้น จาก จุด นี้ ถึง จุด นั้น | Draw a line from this dot to that dot
เครื่อง นี้ เสียงดัง มาก | This machine is really loud
ละคร เรื่อง นี้ มา จาก นิทาน | This TV drama is based on a folk tale
= school
ปากกา กับ สมุด อยู่ ใน ห้องเรียน | The pens and notebooks are in the classroom
ครู แปล คำ ใน สมุด | The teacher is translating the words in the notebook
= restaurant
ต้มยำ ทั้ง เปรี้ยว และ เค็ม | Tom yum is both sour and salty
เนื้อ นี้ เค็ม เกินไป | This meat is too salty
= health
เธอ มี ไข้ กับ ไอ | She has a fever and a cough
พัก ก่อน แล้ว อาการ จะ ดี ขึ้น | Get some rest first and you'll feel better
= hotel
ลิฟต์ เสีย ต้อง เดิน ขึ้น | The elevator is broken. You have to take the stairs
สระ อยู่ ข้าง ลิฟต์ | The pool is next to the elevator
= hobbies
ผม เบื่อ ทีวี ไป เล่น กีฬา ดีกว่า | I'm tired of watching TV. Let's play some sports instead
= phone
ฮัลโหล พูด ภาษา อังกฤษ ได้ ไหม | Hello? Can you speak English?
ช่วย แปล ข้อความ นี้ เป็น ภาษา อังกฤษ | Can you translate this message into English, please?
= festival
คืน นี้ พระจันทร์ เต็ม เรา ลอย กระทง | Tonight the moon is full and we float our krathongs
เขา สาดน้ำ ใส่ เพื่อน แต่ ไม่ สาดน้ำ ใส่ พระ | He splashes his friends, but he doesn't splash the monks
= tech
ค้นหา เว็บไซต์ แล้ว ดาวน์โหลด แอป | Search for the website, then download the app
แก้ รหัสผ่าน ใน เว็บไซต์ นี้ | Change your password on this website
= money
ผม จะ ฝากเงิน วันนี้ และ ถอนเงิน พรุ่งนี้ | I'll put the money in today and take it out tomorrow
โอนเงิน เข้า บัญชี ของ ฉัน | Can you transfer the money to my account?
ใช้ บัตรเครดิต มาก แล้ว มี หนี้ | He used his credit card too much, and now he's in debt
เงินทอน เป็น เหรียญ ทั้งหมด | My change is all in coins
คืนเงิน หนี้ ก่อน แล้ว จ่าย ภาษี | Pay back what you owe first, then pay your taxes
คน ประหยัด ไม่ มี หนี้ | People who are careful with money don't have debts
แลกเงิน หนึ่ง ร้อย ดอลลาร์ ที่ ธนาคาร | Exchange one hundred dollars at the bank
= beach
นักท่องเที่ยว ใส่ ชุดว่ายน้ำ และ ใช้ ครีมกันแดด | The tourists wear swimsuits and use sunscreen
เรา พายเรือ ไป ดู ปะการัง | We're rowing out to see the coral
เด็ก หา หอย ใน ทราย | The kids are looking for shells in the sand
น้ำ ตื้น เห็น หอย กับ ปะการัง | The water is shallow, so you can see the shells and coral
นอน บน เปล ดู พระอาทิตย์ ตก | Lie in a hammock and watch the sunset
ทัวร์ นี้ มี พายเรือ ด้วย | This tour includes a rowboat ride
= renting
ฉัน อยาก เช่า อพาร์ตเมนต์ ที่ มี ที่จอดรถ | I want to rent an apartment with parking
ห้องนั่งเล่น มี โซฟา และ พัดลม | The living room has a sofa and a fan
จ่าย มัดจำ แล้ว เซ็น ชื่อ ที่นี่ | Pay the deposit, then sign here
ค่าไฟ กับ ค่าน้ำ แพง ขึ้น | The electric and water bills went up
ห้องนอน มี ระเบียง แต่ ไม่ มี เฟอร์นิเจอร์ | The bedroom has a balcony, but it has no furniture
เจ้าของ อพาร์ตเมนต์ ซ่อม พัดลม ใน ห้องนอน | The landlord is fixing the fan in the bedroom
= fitness
นักกีฬา กระโดด และ เตะ ลูกบอล | The athlete jumps and kicks the ball
โค้ช บอก ว่า อย่า ชก แรง | The coach says not to punch too hard
ไป ฟิตเนส แล้ว มี กล้าม | Go to the gym and you'll build muscle
เหงื่อ ออก มาก แต่ น้ำหนัก ลด | I sweat a lot, but I'm losing weight
ทีม บาสเกตบอล แข่ง วันนี้ คะแนน เท่า กัน | The basketball team is playing today. The score is tied
= emergency
เกิด อุบัติเหตุ กระดูกหัก เรียก รถพยาบาล ด่วน | There's been an accident. Someone broke a bone. Call an ambulance, quick
ไฟไหม้ รีบ หนี ออก ไป | Fire! Hurry, get out
เด็ก หลงทาง และ ตกใจ มาก | The boy is lost and really scared
เบอร์ ฉุกเฉิน คือ อะไร | What's the emergency number?
= nature2
หน้าร้อน แห้ง หน้าฝน เปียก | The hot season is dry and the rainy season is wet
น้ำตก สวย แต่ มี มลพิษ | The waterfall is beautiful, but it's polluted
อุณหภูมิ ของ ดิน สูง ขึ้น | The soil is getting warmer
มลพิษ ทำลาย สิ่งแวดล้อม | Pollution is destroying the environment
= love
เขา จูบ ภรรยา ใน งานแต่งงาน | He kissed his wife at the wedding
เขา อกหัก แต่ ยัง รัก เธอ | He's heartbroken, but he still loves her
เขา หึง แฟน แล้ว เลิกกัน | He got jealous, and they broke up
คน โสด ก็ มี ความสุข ได้ | Single people can be happy too
คิดถึง คุณ มาก สัญญา ว่า จะ กลับ มา | I miss you so much. I promise I'll come back
= opinions
ขอ ตัวอย่าง ง่าย ง่าย หน่อย | Can you give me an easy example?
บางที คน ก็ โกหก | Sometimes people lie
ผม ไม่ แน่ใจ ช่วย แนะนำ หน่อย | I'm not sure. What do you recommend?
อาหาร แย่ แต่ วันนี้ เป็น วัน พิเศษ | The food is bad, but today is a special day
= society
ประชาชน มี สิทธิ และ หน้าที่ | People have rights and responsibilities
กฎ และ กฎหมาย ทำให้ สังคม ปลอดภัย | Rules and laws keep society safe
หลาย คน ตาย ใน สงคราม | Many people died in the war
คน ไทย ส่วนใหญ่ นับถือ ศาสนา พุทธ | Most Thai people are Buddhist
เศรษฐกิจ ดี ประชาชน มี ความสุข | The economy is good and the people are happy
อย่า ไว้ใจ คนแปลกหน้า | Don't trust strangers
= learn2
วิชา คณิตศาสตร์ กับ วิทยาศาสตร์ ยาก | Math and science are hard subjects
นักศึกษา เรียน ศิลปะ และ ประวัติศาสตร์ | The students study art and history
อธิบาย ความหมาย ของ ประโยค นี้ | Explain what this sentence means
การศึกษา ให้ ความรู้ | Education gives us knowledge
= work2
โรงงาน ผลิต สินค้า จำนวน มาก | The factory makes a lot of products
ตรวจ เอกสาร แล้ว ส่ง จดหมาย | Check the documents, then send the letter
บริการ ดี ทำให้ รายได้ เพิ่ม | Good service brings in more money
เขา ลาออก แล้ว เปิด บริษัท เอง | He quit and started his own company
โฆษณา ช่วย พัฒนา ธุรกิจ | Ads help your business grow
= link2
สาเหตุ คล้าย กัน แต่ ผล แตกต่าง กัน | The causes are similar, but the results are different
รถ เสีย ดังนั้น เรา เดิน แทน | The car broke down, so we walked instead
นอกจาก ภาษา ไทย เขา พูด ภาษา จีน ได้ | Besides Thai, he can speak Chinese
ที่จริง ร้าน นี้ เปิด เฉพาะ วันเสาร์ | Actually, this shop is only open on Saturdays
เด็ก คน นั้น กลายเป็น หมอ | That kid grew up to be a doctor
= world2
ลม มา จาก ตะวันตก ไป ตะวันออก | The wind is blowing from the west to the east
อุตสาหกรรม ใช้ พลังงาน มาก | Industry uses a lot of energy
หนังสือพิมพ์ ประกาศ รางวัล | The newspaper announced the prize
โรค นี้ เริ่ม ใน ยุโรป เรา ต้อง ป้องกัน | This disease started in Europe. We have to stop it from spreading
เหตุการณ์ เกิด ใน พื้นที่ ภาค กลาง | The event happened in the central region
นักข่าว สัมภาษณ์ คน ใน พื้นที่ | The reporter interviewed people in the area
= people3
ชาย และ หญิง ทุก วัย มี ความสามารถ | Men and women of all ages have talent
ประธาน เคารพ เจ้าหน้าที่ ทุกคน | The chairperson respects all the officials
ผู้คน จาก หลาย ชาติ เล่า เรื่องราว | People from many countries tell their stories
มนุษย์ ทุกคน เป็น พี่น้อง กัน | We're all brothers and sisters
สาว คน นั้น เป็น ประธาน กลุ่ม | That young woman is the head of the group
= think3
นักศึกษา ศึกษา ระบบ นี้ | The students are studying this system
สังเกต ตำแหน่ง ของ ดาว | Look at where the stars are
เขา เสนอ คำตอบ ที่ ชัดเจน และ ถูกต้อง | He gave a clear and correct answer
ผม ยอมรับ ว่า มัน ไม่ มี ประโยชน์ | I admit it isn't useful
ตรวจสอบ ว่า เวลา เหมาะสม ไหม | Check if the time works for everyone
นึก ถึง ความสำคัญ ของ ครอบครัว | Think about how important family is
= place3
อาคาร นี้ มี สภาพ ดี | This building is in good condition
สื่อ พูด เรื่อง การเมือง ทุก วัน | The news talks about politics every day
เรา จะ ขยาย ร้าน ภายใน ปี นี้ | We're going to expand the shop this year
แหล่ง น้ำ อยู่ นอก หมู่บ้าน | The water source is outside the village
สถานที่ ประเภท นี้ มี ไม่ มาก | There aren't many places like this
ระบบ นี้ ใช้ ใน อาคาร ใหญ่ | They use this system in big buildings
= life3
จิตใจ ที่ นิ่ง มี พลัง | A calm mind is a strong mind
ทุกคน มี ทั้ง สุข และ ทุกข์ | Everyone has good times and bad times
พวกเขา ต่อสู้ มา นาน | They've been fighting for a long time
อย่า โทษ ตัวเอง ซ้ำ | Don't keep blaming yourself
เมือง โบราณ แห่ง นี้ เคย เจริญ และ มั่นคง | This ancient city was once rich and safe
ผ้า บาง แห้ง เร็ว | Thin cloth dries quickly
ลูก โต แล้ว แต่ พ่อแม่ ยัง สนับสนุน | Their kids are grown, but they still help them out
= link3
หาก ฝน ตก เรา จะ ใช้ แผน เดิม | If it rains, we'll go back to the original plan
ผม ชอบ แมว เธอ ก็ เช่นกัน | I like cats, and so does she`.trim().split(/\n?= /).filter(Boolean).concat(Object.entries(g.EXTRA_TEXT || {}).map(([id, t]) => id + t.replace(/;/g, " | ")))) {
    const [id, ...rows] = block.trim().split("\n"), theme = g.THEMES.find((t) => t.id === id.trim());
    if (!theme) throw new Error("no such theme: " + id);
    if (g.EXTRA_TEXT && g.EXTRA_TEXT[theme.id]) theme.fresh = true; /* a theme added later: see markFresh in js/path.js */
    theme.extra = rows.map((r) => { const [th, en] = r.split(" | "); return { th: th.trim().split(" "), en: en.trim() }; });
  }
})(typeof window !== "undefined" ? window : globalThis);
