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
ลาก่อน แล้ว พบ กัน ใหม่ | Goodbye, see you again
= numbers
เสื้อ ตัว นี้ หนึ่ง พัน บาท | This shirt is one thousand baht
ส้ม เก้า ลูก กล้วย หก ลูก | Nine oranges and six bananas
ผม จ่าย สด หนึ่ง พัน ห้า ร้อย บาท | I pay one thousand five hundred baht in cash
= home
ชาม ช้อน และ จาน อยู่ บน โต๊ะ | The bowl, the spoon and the plate are on the table
กุญแจ อยู่ ใน ถุง หรือ บน เตียง | Is the key in the bag or on the bed?
แมว นอน บน เก้าอี้ ใกล้ ทีวี | The cat sleeps on a chair near the TV
= travel
ซื้อ ตั๋ว เรือ ที่ไหน | Where do I buy a boat ticket?
เรือ ถึง โรงแรม ใน ครึ่ง ชั่วโมง | The boat reaches the hotel in half an hour
โรงพยาบาล อยู่ ซ้าย โรงแรม อยู่ ขวา | The hospital is on the left and the hotel is on the right
ตั๋ว รถไฟ แพง กว่า ตั๋ว เรือ | The train ticket is more expensive than the boat ticket
= small
ของเล่น ของ เด็ก หมด แล้ว | The children's toys are all gone
ช่าง ยก ของเล่น ขึ้น รถ | The repairman lifts the toys into the car
= relatives
สามี ของ ป้า เป็น ลุง ของ ผม | My aunt's husband is my uncle
อา มี ลูกชาย หนึ่ง คน และ ลูกสาว สอง คน | My uncle has one son and two daughters
ย่า รัก หลาน ทุก คน | Grandmother loves all her grandchildren
ภรรยา ของ เขา เป็น พี่สาว ของ น้า | His wife is my aunt's older sister
= numbers2
สิบ บวก สิบเอ็ด เท่ากับ ยี่สิบเอ็ด | Ten plus eleven equals twenty-one
ยี่สิบเอ็ด ลบ ยี่สิบเอ็ด เท่ากับ ศูนย์ | Twenty-one minus twenty-one equals zero
สิบ หมื่น เท่ากับ หนึ่ง แสน | Ten ten-thousands equal one hundred thousand
บ้าน ราคา สาม ล้าน ห้า แสน บาท | The house costs three million five hundred thousand baht
ไข่ หนึ่ง โหล มี สิบสอง ใบ | A dozen eggs is twelve eggs
วันนี้ เรา ขาย ไข่ ได้ สอง หมื่น ใบ | Today we sold twenty thousand eggs
ลูก คน ที่สอง อายุ หนึ่ง เดือน | The second child is one month old
= fruitveg
มะละกอ กับ ฝรั่ง ลูก ละ ยี่สิบ บาท | The papayas and guavas are twenty baht each
ขอ มะนาว แตงกวา และ ผักบุ้ง | Limes, cucumbers and morning glory, please
มะนาว ไม่ หวาน แต่ มะละกอ สุก หวาน มาก | Limes are not sweet, but ripe papaya is very sweet
ป้า ขาย ฝรั่ง มังคุด และ องุ่น | Aunt sells guavas, mangosteens and grapes
= kitchen
มีด ส้อม และ ตะเกียบ อยู่ ใน ครัว | The knives, forks and chopsticks are in the kitchen
หั่น กระเทียม แล้ว ใส่ ใน กระทะ | Chop the garlic, then put it in the pan
ใส่ เกลือ น้ำตาล และ น้ำปลา | Add salt, sugar and fish sauce
ต้ม น้ำ บน เตา แล้ว ใส่ ไข่ | Boil water on the stove, then add the eggs
คุณ ชอบ ไก่ ต้ม ไก่ ทอด หรือ ไก่ ผัด | Do you like chicken boiled, fried or stir-fried?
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
ดู นาฬิกา บ่าย สาม โมง แล้ว | Look at the clock. It is three in the afternoon already
แต่งตัว ก่อน แล้ว กิน อาหารเย็น | Get dressed first, then eat dinner
= dates
โรงเรียน เปิด เดือน พฤษภาคม ถึง เดือน กันยายน | School is open from May to September
เดือน มีนาคม และ เมษายน ร้อน มาก | March and April are very hot
ฝน ตก ใน เดือน มิถุนายน กรกฎาคม และ สิงหาคม | It rains in June, July and August
อากาศ ดี ใน เดือน พฤศจิกายน และ มกราคม | The weather is good in November and January
วันเกิด ผม เดือน กุมภาพันธ์ วันเกิด เธอ เดือน ตุลาคม | My birthday is in February and hers is in October
ผม ว่าง วันอังคาร กับ วันพฤหัส | I am free on Tuesday and Thursday
ทุก วันพุธ และ วันพฤหัส ผม ไป ว่ายน้ำ | Every Wednesday and Thursday I go swimming
วันอังคาร ที่ สิบ มกราคม | Tuesday, the tenth of January
= countries
เพื่อน ผม มา จาก อินเดีย ลาว และ เวียดนาม | My friends come from India, Laos and Vietnam
ออสเตรเลีย ใหญ่ กว่า ฝรั่งเศส | Australia is bigger than France
ธง ของ ฝรั่งเศส มี สาม สี | The flag of France has three colors
คุณ อยาก เที่ยว ประเทศ ไหน ใน โลก | Which country in the world would you like to visit?
อาหาร ลาว กับ อาหาร เวียดนาม อร่อย มาก | Lao food and Vietnamese food are very delicious
เขา เคย ไป อินเดีย และ ออสเตรเลีย | He has been to India and Australia
= useful
บาง คน ตอบ ผิด | Some people answer wrong
บาง คน เลือก ผิด | Some people choose wrong
= describe
ม้า วัว และ ช้าง ตัว ใหญ่ | Horses, cows and elephants are big
ลิง กับ เสือ อยู่ ใน ป่า | Monkeys and tigers live in the forest
กบ สี เขียว กิน มด สี แดง | The green frog eats red ants
หมา สี เหลือง วิ่ง เร็ว กว่า ม้า | The yellow dog runs faster than the horse
เสือ กลัว ช้าง แต่ มด ไม่ กลัว | The tiger is afraid of the elephant, but the ant is not
วัว กับ ลิง กิน กล้วย | The cow and the monkey eat bananas
= clothes2
ผม ใส่ เสื้อยืด ถุงเท้า และ รองเท้าแตะ | I wear a T-shirt, socks and flip-flops
อากาศ หนาว ใส่ เสื้อกันหนาว กับ ผ้าพันคอ | It is cold. Wear a sweater and a scarf
ชุดนอน ตัว นี้ นุ่ม มาก | These pajamas are very soft
เข็มขัด กับ แหวน ราคา เท่าไหร่ | How much are the belt and the ring?
ลอง เสื้อยืด กับ เสื้อกันหนาว ได้ ไหม | May I try the T-shirt and the sweater on?
= looks
ลุง อ้วน และ เตี้ย ป้า ผอม และ สูง | Uncle is fat and short, and Aunt is thin and tall
ผม ปวด คอ แขน และ เข่า | My neck, arm and knee hurt
เส้นผม ของ เธอ ยาว ผม ของ เขา สั้น | Her hair is long and his is short
หนวด ของ ลุง ยาว ที่สุด | Uncle's mustache is the longest
หมอ ดู ลิ้น นิ้ว และ ผิว ของ ผม | The doctor looks at my tongue, fingers and skin
ขา สั้น แต่ แขน ยาว | The legs are short but the arms are long
เจ็บ นิ้ว กับ เข่า | My finger and knee hurt
= feel
จมูก กับ ปาก ของ เขา เล็ก | His nose and mouth are small
ปวด ฟัน ต้อง ไป หา หมอ | My tooth hurts. I have to see the doctor
เท้า ของ ผม ใหญ่ หู ของ ผม ก็ ใหญ่ | My feet are big, and so are my ears
ล้าง มือ และ เท้า ก่อน นอน | Wash your hands and feet before bed
ปิด ปาก เปิด หู | Close your mouth and open your ears
= personality
นิสัย ของ เขา ดี แต่ ขี้ลืม | He has a good character, but he is forgetful
คน ใจกว้าง ไม่ เห็นแก่ตัว | Generous people are not selfish
เธอ ซื่อสัตย์ กล้า และ อารมณ์ดี | She is honest, brave and cheerful
เจ้านาย ใจกว้าง และ อารมณ์ดี เสมอ | The boss is always generous and cheerful
= weather
แดด แรง มาก ใส่ หมวก ด้วย | The sun is very strong. Wear a hat
กางเกง เปียก เพราะ ฝน | My pants are wet because of the rain
= animals2
แพะ แกะ และ กระต่าย กิน หญ้า | Goats, sheep and rabbits eat grass
สิงโต กับ หมี กลัว ผึ้ง | The lion and the bear are afraid of bees
ผีเสื้อ บิน เหนือ ดอกไม้ | A butterfly flies above the flowers
ปลาฉลาม กิน ปลาหมึก และ ปู | The shark eats squid and crabs
จระเข้ อยู่ ใน แม่น้ำ อย่า ว่ายน้ำ | There is a crocodile in the river. Do not swim
แมงมุม กิน ผีเสื้อ | The spider eats the butterfly
หมี ชอบ ปลา กระต่าย ชอบ แคร์รอต | Bears like fish and rabbits like carrots
= housework
ผม ซักผ้า เธอ รีดผ้า | I do the laundry and she does the ironing
เก็บ ไม้กวาด แล้ว จัด ห้อง | Put the broom away, then tidy the room
รดน้ำ ดอกไม้ ข้าง กำแพง | Water the flowers beside the wall
บ้าน สะอาด เพราะ ทุกคน ช่วย จัด | The house is clean because everyone helps tidy up
= transport
คนขับ ต้อง มี ใบขับขี่ | Drivers must have a driver's license
อันตราย ไฟแดง แล้ว ต้อง จอด | Danger! The light is red. You have to stop
เครื่องบิน ใช้ น้ำมัน มาก | Planes use a lot of fuel
คนขับ แท็กซี่ จอด ที่ สี่แยก | The taxi driver stops at the intersection
= thaifood
ขนมปัง กับ โรตี หวาน กว่า ไอศกรีม | The bread and the roti are sweeter than the ice cream
ลาบ รส เผ็ด โจ๊ก รส จืด | Laap is spicy, and rice porridge is mild
สั่ง หมูปิ้ง กับ ลูกชิ้น อีก สอง จาน | Order two more plates of grilled pork and meatballs
เธอ กิน ไอศกรีม กับ ขนมปัง | She eats ice cream with bread
= jobs
วิศวกร กับ ทนายความ มี เงินเดือน สูง | Engineers and lawyers have high salaries
พ่อครัว กับ พนักงาน เริ่ม งาน ตอน เช้า | The cook and the staff start work in the morning
ชาวนา ตื่น เช้า นักร้อง ตื่น สาย | Farmers get up early, and singers get up late
ช่างตัดผม คน นี้ เคย เป็น นักร้อง | This barber used to be a singer
อาชีพ ของ พี่สาว คือ วิศวกร | My older sister's profession is engineer
ธุรกิจ ของ ทนายความ คน นี้ ดี มาก | This lawyer's business is very good
= now2
ช่วง กลางวัน ร้อน กลางคืน เย็น | It is hot during the day and cool at night
ใน สมัย ก่อน ไม่ มี ไฟ | In the old days there was no electricity
รอบ ต่อไป เริ่ม ทันที | The next showing starts right away
อดีต กับ อนาคต ไม่ เหมือน กัน | The past and the future are not the same
= doing
เขา ยืน แล้ว ผลัก ประตู | He stands up and pushes the door
ปล่อย มือ แล้ว ลุก ขึ้น | Let go of my hand and get up
เด็ก ซ่อน เค้ก ใต้ เตียง | The child hides the cake under the bed
เรา เตรียม ตัด เค้ก | We get ready to cut the cake
เมื่อ คืน ผม ฝัน ว่า ช้าง ตี ผม | Last night I dreamed that an elephant hit me
เขา พยายาม ยืน แต่ หกล้ม | He tries to stand but falls down
= describe3
ผ้า นี้ หนา แต่ นุ่ม และ เบา | This cloth is thick, but soft and light
เตียง แข็ง เกินไป | The bed is too hard
ห้อง นี้ กว้าง และ สว่าง | This room is wide and bright
ดอกไม้ หอม แต่ ขยะ เหม็น | Flowers smell good, but trash stinks
รถเมล์ เต็ม และ แน่น มาก | The bus is full and very crowded
โต๊ะ สี่เหลี่ยม ต่ำ เกินไป | The square table is too low
ชีวิต ลำบาก แต่ ใจ เบา | Life is hard, but the heart is light
ผ้า แห้ง แล้ว เก็บ ได้ | The clothes are dry. You can put them away
= feel2
เขา เหงา เพราะ ไม่ มี ใคร ชวน ไป เที่ยว | He is lonely because nobody invites him out
แม่ ภูมิใจ และ พอใจ มาก | Mom is very proud and pleased
อย่า เครียด อย่า กังวล | Do not be stressed and do not worry
ตั้งใจ ฟัง ความรู้สึก ของ เพื่อน | Listen carefully to your friend's feelings
เธอ อาย แต่ ไม่ เกลียด งาน นี้ | She is shy, but she does not hate this work
ผม สงสัย ว่า ทำไม เธอ เครียด | I wonder why she is stressed
= help2
คุณ สามารถ ปฏิเสธ ได้ | You are able to refuse
ขอ อนุญาต ปรึกษา หน่อย | May I ask you for some advice?
ทำตาม วิธี นี้ แล้ว จะ สำเร็จ | Follow this method and you will succeed
นี่ เป็น โอกาส ดี ที่ จะ ช่วย คนอื่น | This is a good chance to help others
หมอ เตือน ว่า อย่า กิน เค็ม | The doctor warned me not to eat salty food
ผม แน่ใจ ว่า คุณ สามารถ ทำ ได้ | I am sure that you are able to do it
= speak3
เปล่า ฉัน ไม่ หิว หรอก | No, I am not really hungry
คน ทั่วไป ไม่ ทราบ เรื่อง นี้ | People in general do not know about this
พวกเรา มา ถึง สาย เล็กน้อย | We arrived slightly late
เหรอ ผม ไม่ ทราบ เลย | Oh really? I did not know at all
= move3
เขา ถือ ร่ม แล้ว หัน หน้า มา | He holds an umbrella and turns to face us
หายใจ เข้า นับ หนึ่ง ถึง ห้า | Breathe in and count from one to five
น้ำ ไหล ผ่าน หิน | The water flows past the rocks
เด็ก แอบ ชี้ คน ที่ คอย รถเมล์ | The child secretly points at the people waiting for the bus
เรา ตั้ง โต๊ะ แล้ว ปลูก ดอกไม้ | We set up the table, then plant flowers
สวม หมวก แล้ว แยก ขวด | Put on your hat, then sort the bottles
= thing3
ร่างกาย และ สมอง ต้อง พักผ่อน | The body and the brain need rest
ไม้ แผ่น นี้ มี กลิ่น หอม | This piece of wood smells nice
ดอกไม้ สาม ดอก กับ เค้ก สอง ชิ้น | Three flowers and two pieces of cake
วาด เส้น จาก จุด นี้ ถึง จุด นั้น | Draw a line from this dot to that dot
เครื่อง นี้ เสียงดัง มาก | This machine is very loud
ละคร เรื่อง นี้ มา จาก นิทาน | This drama comes from a folk tale
= school
ปากกา กับ สมุด อยู่ ใน ห้องเรียน | The pens and notebooks are in the classroom
ครู แปล คำ ใน สมุด | The teacher translates the words in the notebook
= restaurant
ต้มยำ ทั้ง เปรี้ยว และ เค็ม | Tom yum is both sour and salty
เนื้อ นี้ เค็ม เกินไป | This meat is too salty
= health
อาการ ของ เธอ คือ ไข้ กับ ไอ | Her symptoms are fever and a cough
พัก ก่อน แล้ว อาการ จะ ดี ขึ้น | Rest first and your symptoms will improve
= hotel
ลิฟต์ เสีย ต้อง เดิน ขึ้น | The elevator is broken. You have to walk up
สระ อยู่ ข้าง ลิฟต์ | The pool is next to the elevator
= hobbies
ผม เบื่อ ทีวี ไป เล่น กีฬา ดีกว่า | I am bored with TV. Let's play sports instead
= phone
ฮัลโหล พูด ภาษา อังกฤษ ได้ ไหม | Hello? Can you speak English?
ช่วย แปล ข้อความ นี้ เป็น ภาษา อังกฤษ | Please translate this message into English
= festival
คืน นี้ พระจันทร์ เต็ม เรา ลอย กระทง | Tonight the moon is full and we float our krathongs
เขา สาดน้ำ ใส่ เพื่อน แต่ ไม่ สาดน้ำ ใส่ พระ | He splashes his friends, but he does not splash the monks
= tech
ค้นหา เว็บไซต์ แล้ว ดาวน์โหลด แอป | Search for the website, then download the app
แก้ รหัสผ่าน ใน เว็บไซต์ นี้ | Change the password on this website
= money
ผม ฝากเงิน วันนี้ และ ถอนเงิน พรุ่งนี้ | I deposit money today and withdraw it tomorrow
โอนเงิน เข้า บัญชี ของ ฉัน | Transfer the money into my account
ใช้ บัตรเครดิต มาก แล้ว มี หนี้ | He used his credit card too much and now has debts
เงินทอน เป็น เหรียญ ทั้งหมด | The change is all coins
คืนเงิน หนี้ ก่อน แล้ว จ่าย ภาษี | Pay back the debt first, then pay the taxes
คน ประหยัด ไม่ มี หนี้ | Thrifty people have no debts
แลกเงิน หนึ่ง ร้อย ดอลลาร์ ที่ ธนาคาร | Exchange one hundred dollars at the bank
= beach
นักท่องเที่ยว ใส่ ชุดว่ายน้ำ และ ใช้ ครีมกันแดด | The tourists wear swimsuits and use sunscreen
เรา พายเรือ ไป ดู ปะการัง | We row out to see the coral
เด็ก หา หอย ใน ทราย | The children look for shells in the sand
น้ำ ตื้น เห็น หอย กับ ปะการัง | The water is shallow. You can see shells and coral
นอน บน เปล ดู พระอาทิตย์ ตก | Lie in a hammock and watch the sun go down
ทัวร์ นี้ มี พายเรือ ด้วย | This tour includes rowing
= renting
เช่า อพาร์ตเมนต์ ที่ มี ที่จอดรถ | Rent an apartment with a parking space
ห้องนั่งเล่น มี โซฟา และ พัดลม | The living room has a sofa and a fan
จ่าย มัดจำ แล้ว เซ็น ชื่อ ที่นี่ | Pay the deposit, then sign your name here
ค่าไฟ กับ ค่าน้ำ แพง ขึ้น | The electric and water bills went up
ห้องนอน มี ระเบียง แต่ ไม่ มี เฟอร์นิเจอร์ | The bedroom has a balcony but no furniture
เจ้าของ อพาร์ตเมนต์ ซ่อม พัดลม ใน ห้องนอน | The apartment owner fixes the fan in the bedroom
= fitness
นักกีฬา กระโดด และ เตะ ลูกบอล | The athlete jumps and kicks the ball
โค้ช บอก ว่า อย่า ชก แรง | The coach says not to punch hard
ไป ฟิตเนส แล้ว มี กล้าม | Go to the gym and you will have muscles
เหงื่อ ออก มาก แต่ น้ำหนัก ลด | I sweat a lot, but my weight is going down
ทีม บาสเกตบอล แข่ง วันนี้ คะแนน เท่า กัน | The basketball team is playing today. The score is even
= emergency
เกิด อุบัติเหตุ กระดูกหัก เรียก รถพยาบาล ด่วน | There was an accident. A broken bone. Call an ambulance, fast
ไฟไหม้ รีบ หนี ออก ไป | Fire! Hurry and get out
เด็ก หลงทาง และ ตกใจ มาก | The child is lost and very frightened
เบอร์ ฉุกเฉิน คือ อะไร | What is the emergency number?
= nature2
หน้าร้อน แห้ง หน้าฝน เปียก | The hot season is dry and the rainy season is wet
น้ำตก สวย แต่ มี มลพิษ | The waterfall is beautiful, but there is pollution
อุณหภูมิ ของ ดิน สูง ขึ้น | The temperature of the soil is rising
มลพิษ ทำลาย สิ่งแวดล้อม | Pollution destroys the environment
= love
เขา จูบ ที่รัก ใน งานแต่งงาน | He kisses his darling at the wedding
หัวใจ อกหัก แต่ ยัง มี ความรัก | A broken heart still has love
เขา หึง แฟน แล้ว เลิกกัน | He was jealous over his girlfriend, and they broke up
คน โสด ก็ มี ความสุข ได้ | Single people can be happy too
คิดถึง คุณ มาก สัญญา ว่า จะ กลับ มา | I miss you so much. I promise to come back
= opinions
ขอ ตัวอย่าง ที่ ธรรมดา | Give me an ordinary example
บางที ข่าว ก็ โกหก | Sometimes the news lies
ผม ไม่ แน่ใจ ช่วย แนะนำ หน่อย | I am not sure. Please give me some advice
อาหาร แย่ แต่ วันนี้ เป็น วัน พิเศษ | The food is bad, but today is a special day
= society
ประชาชน มี สิทธิ และ หน้าที่ | The people have rights and duties
กฎ และ กฎหมาย ทำให้ สังคม ปลอดภัย | Rules and laws keep society safe
หลาย คน ตาย ใน สงคราม | Many people died in the war
คน ไทย ส่วนใหญ่ นับถือ ศาสนา พุทธ | Most Thai people are Buddhist
เศรษฐกิจ ดี ประชาชน มี ความสุข | The economy is good and the people are happy
อย่า ไว้ใจ คนแปลกหน้า | Do not trust strangers
= learn2
วิชา คณิตศาสตร์ กับ วิทยาศาสตร์ ยาก | Math and science are difficult subjects
นักศึกษา เรียน ศิลปะ และ ประวัติศาสตร์ | The students study art and history
อธิบาย ความหมาย ของ ประโยค นี้ | Explain the meaning of this sentence
การศึกษา ให้ ความรู้ | Education gives us knowledge
= work2
โรงงาน ผลิต สินค้า จำนวน มาก | The factory makes a large number of products
ตรวจ เอกสาร แล้ว ส่ง จดหมาย | Check the documents, then send the letter
บริการ ดี ทำให้ รายได้ เพิ่ม | Good service increases income
เขา ลาออก แล้ว สร้าง บริษัท เอง | He quit, then built his own company
โฆษณา ช่วย พัฒนา ธุรกิจ | Advertising helps a business develop
= link2
สาเหตุ คล้าย กัน แต่ ผล แตกต่าง กัน | The causes are similar, but the results are different
รถ เสีย ดังนั้น เรา เดิน แทน | The car broke down, so we walked instead
นอกจาก ภาษา ไทย เขา พูด ภาษา จีน ได้ | Besides Thai, he can speak Chinese
ที่จริง ร้าน นี้ เปิด เฉพาะ วันเสาร์ | Actually, this shop is open only on Saturdays
เด็ก คน นั้น กลายเป็น หมอ | That child became a doctor
= world2
ลม มา จาก ตะวันตก ไป ตะวันออก | The wind comes from the west and goes to the east
อุตสาหกรรม ใช้ พลังงาน มาก | Industry uses a lot of energy
หนังสือพิมพ์ ประกาศ รางวัล | The newspaper announced the prize
โรค นี้ เริ่ม ใน ยุโรป เรา ต้อง ป้องกัน | This disease began in Europe. We have to prevent it
เหตุการณ์ เกิด ใน พื้นที่ ภาค กลาง | The event happened in the central region
นักข่าว สัมภาษณ์ คน ใน พื้นที่ | The reporter interviewed people in the area
= people3
ชาย และ หญิง ทุก วัย มี ความสามารถ | Men and women of every age have abilities
ประธาน เคารพ เจ้าหน้าที่ ทุกคน | The chairperson respects every official
ผู้คน จาก หลาย ชาติ เล่า เรื่องราว | People from many nations tell their stories
มนุษย์ ทุกคน เป็น พี่น้อง กัน | All human beings are brothers and sisters
สาว คน นั้น เป็น ประธาน กลุ่ม | That young woman is the head of the group
= think3
นักศึกษา ศึกษา ระบบ นี้ | The students study this system in depth
สังเกต ตำแหน่ง ของ ดาว | Notice the position of the stars
เขา เสนอ คำตอบ ที่ ชัดเจน และ ถูกต้อง | He proposed an answer that was clear and accurate
ยอมรับ ว่า มัน ไม่ มี ประโยชน์ | Admit that it has no benefit
ตรวจสอบ ว่า เวลา เหมาะสม ไหม | Check whether the time is appropriate
นึก ถึง ความสำคัญ ของ ครอบครัว | Think of the importance of family
= place3
อาคาร นี้ มี สภาพ ดี | This building is in good condition
สื่อ พูด เรื่อง การเมือง ทุก วัน | The media talk about politics every day
เรา จะ ขยาย ร้าน ภายใน ปี นี้ | We will expand the shop within this year
แหล่ง น้ำ อยู่ นอก หมู่บ้าน | The water source is outside the village
สถานที่ ประเภท นี้ มี ไม่ มาก | There are not many places of this type
ระบบ นี้ ใช้ ใน อาคาร ใหญ่ | This system is used in large buildings
= life3
จิตใจ ที่ นิ่ง มี พลัง | A still mind has power
คน บ้า ก็ มี ทั้ง สุข และ ทุกข์ | Even crazy people have both joy and suffering
พวกเขา ต่อสู้ และ ทน มา นาน | They have fought and endured for a long time
อย่า โทษ ตัวเอง ซ้ำ | Do not blame yourself again and again
เมือง โบราณ แห่ง นี้ เคย เจริญ และ มั่นคง | This ancient city was once prosperous and secure
ผ้า อ่อน แห้ง อย่าง รวดเร็ว | The soft cloth dries rapidly
ลูก โต แล้ว แต่ พ่อแม่ ยัง สนับสนุน | The children are grown, but their parents still support them
= link3
หาก ฝน ตก เรา จะ ใช้ แผน เดิม | If it rains, we will use the original plan
ผม ชอบ แมว เธอ ก็ เช่นกัน | I like cats, and she does likewise`.trim().split(/\n?= /).filter(Boolean).concat(Object.entries(g.EXTRA_TEXT || {}).map(([id, t]) => id + t.replace(/;/g, " | ")))) {
    const [id, ...rows] = block.trim().split("\n"), theme = g.THEMES.find((t) => t.id === id.trim());
    if (!theme) throw new Error("no such theme: " + id);
    if (g.EXTRA_TEXT && g.EXTRA_TEXT[theme.id]) theme.fresh = true; /* a theme added later: see markFresh in js/path.js */
    theme.extra = rows.map((r) => { const [th, en] = r.split(" | "); return { th: th.trim().split(" "), en: en.trim() }; });
  }
})(typeof window !== "undefined" ? window : globalThis);
