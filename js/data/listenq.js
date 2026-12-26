/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* One question about each conversation, for listening without the text: "id | English question | right | wrong | wrong"
 * and the same in Thai. Conversations are numbered as in js/studio.js: theme.0 is the first, theme.1 the second.
 * The Thai course asks in English, the English course in Thai. */
(function (g) {
  "use strict";
  const T = (t) => new Map(t.trim().split("\n").map((l) => { const [id, q, ...a] = l.split("|").map((x) => x.trim()); return [id, { q, a }]; }));
  g.LISTENQ = { th: T(`
signs1.0|What does the sign say?|Smoking is not allowed|The pool is closed|No shoes in the hotel
signs1.1|How does the man pay?|In cash|By card|He does not pay
about1.0|Who is Ton?|A new student|A teacher|A musician
about1.1|What did the man get twice?|An umbrella|A bag|A cake
trip2.0|Why does the man prefer camping?|The view is beautiful|It is cheaper|He likes insects
trip2.1|Why don't they take the stairs?|A bag is too heavy|They are closed|They have lots of time
past2.0|What went wrong before the party?|The cake burned|Nobody came|The bakery was closed
past2.1|Who had the phone?|A new friend|A thief|The man's sister
course4.0|Whose equipment will the woman use?|The club's|Her own|Her friend's
course4.1|When will the man not be at home?|At noon|In the morning|In the evening
mind4.0|What was good about the movie?|The music|The story|The actors
mind4.1|What is the woman's advice?|To practice|To stay at home|To speak faster
world4.0|Why do they have to wait?|It is windy|The park is closed|The child is too young
world4.1|What does the woman study?|Sleep|Languages|Animals
people5.0|Why hasn't the man told his boss?|He did not want to bother him|He likes the work|His boss is away
people5.1|What will the woman do about the criticism?|Correct her story|Ignore it|Write a new story
career5.0|Why did the man quit?|He was bored|He was paid badly|He was ill
career5.1|What does success mean to the woman now?|Helping other people|Being a manager|Retiring early
argue5.0|What solution does the man suggest?|Two days a week in the office|Always working from home|Shorter trips
argue5.1|What does the man think cities need more?|Parks|Roads|Offices
city5.0|Who is not happy about the otters?|People who keep fish|The city council|The factory
city5.1|What does the woman miss?|The silence|Her car|Her family
letter5.0|What does the man want?|His money back|A new TV|A visit from a technician
letter5.1|What is the woman worried about?|Not being polite|Not getting an answer|Writing too much
story5.0|Where did they meet?|On the wrong train|At a party|At work
story5.1|What has the man done with his grandmother's stories?|He has recorded them|He has sold them|He has forgotten them
health5.0|What will the woman have an operation on?|Her knee|Her arm|Her back
health5.1|What does the man think boredom is good for?|It makes children think|It helps them sleep|It is not good for anything
links5.0|Why might the man stay?|He has not found a better place|The rent has gone down|He has a large room
links5.1|What does the woman decide to do?|Talk to one person at a time|Leave the city|Become more patient
hello.0|What are the two people doing?|Greeting each other|Buying something|Making an appointment
hello.1|What do we learn about the man?|He is from Chiang Mai|He is a doctor|He is late
people.0|Who is with Ton?|His younger sibling|His father|His teacher
people.1|What does the older sibling do?|Works as a doctor|Works as a teacher|Drives a taxi
numbers.0|What price do they agree on?|90 baht|100 baht|80 baht
numbers.1|What does the man buy?|Two white shirts|One black shirt|A pair of pants
food.0|What does the woman want to eat?|Fish|Chicken|Fruit
food.1|What does the man order?|Coffee with ice|Hot tea|A glass of water
home.0|Where was the key?|In the bag|On the table|In the car
home.1|What is the man doing?|Watching television|Cooking|Sleeping
travel.0|How should the woman get to the market?|Walk there|Take a taxi|Take the train
travel.1|How long is the ride to the airport?|Half an hour|One hour|Ten minutes
time.0|What are they planning?|Going to a movie|Going to work|Eating at home
describe.0|Why does she not want that shirt?|It is too big|It is too expensive|It is the wrong color
feel.0|What is wrong with the woman?|Her stomach hurts|She has a fever|She is angry
feel.1|Why is the man happy?|He has tomorrow off|He got a present|He won a game
weather.0|How will they stay dry?|By sharing an umbrella|By taking a taxi|By waiting inside
weather.1|What will tomorrow be like?|Good weather|Rainy|Cold
school.0|Where does the woman study Thai?|At home|At a school|At work
school.1|What does the word they read mean?|Cat|Dog|Fish
work.0|When does the man start work?|At eight|At nine|At seven
work.1|What does the man need help with?|Sending work to the boss|Finding his phone|Cleaning the office
restaurant.0|How many people are eating?|Two|Three|Four
restaurant.1|What does the man ask for?|The check|Dessert|More rice
health.0|What does the doctor say to do?|Take medicine and rest|Go to the hospital|Drink coffee
health.1|What will the man do?|Go to the pharmacy|Call a doctor|Cook soup
hotel.0|How many nights will Ton stay?|Two|One|Three
hotel.1|When is breakfast?|At seven|At six|At eight
hobbies.0|What does the man do every evening?|Plays sports|Draws|Watches movies
hobbies.1|What will they do together?|Go sing|Go dancing|Buy music
phone.0|What does the man ask the woman to do?|Say it again|Call back later|Send a message
phone.1|What should the man bring home?|Fruit|Rice|Medicine
festival.0|Who will the man go to the temple with?|His mother|His friend|His boss
festival.1|Where will they go this year?|To the river by the temple|To the beach|To Chiang Mai
small.0|How does the man practice Thai?|By talking with friends|By reading books|By watching TV
small.1|What does the man drink in the end?|Tea|Coffee with milk|Water
relatives.0|Who are they talking about?|The man's uncle|The man's father|The woman's boss
relatives.1|Where is the woman going?|To her grandma's house|To the market|To school
numbers2.0|What does the woman pay for all the mangoes?|300 baht|350 baht|250 baht
numbers2.1|When was her first trip to Thailand?|Two years ago|Last year|Five years ago
fruitveg.0|What does the woman buy?|A watermelon|Grapes|Mangoes
fruitveg.1|Why has she not eaten durian yet?|It is expensive|It smells|She does not like fruit
kitchen.0|What is the man cooking?|Fried vegetables|Fish|Eggs
kitchen.1|What do they need to buy?|Fish sauce and sugar|Rice and eggs|A new pan
town.0|Where is the bank?|Next to the mall|Across from the temple|Near the station
town.1|What will they do after the museum?|Go to a coffee shop|Go home|Go shopping
routine.0|When does the man get up?|At six|At seven|At five
routine.1|How long did the woman wait?|Five minutes|Half an hour|One hour
dates.0|What is happening on Sunday?|The man's birthday|A meeting|A wedding
dates.1|When will they go to the movies?|On Saturday|On Friday|On Sunday
countries.0|Where is the man from?|America|Thailand|Japan
countries.1|What did she like in Japan?|The food|The weather|The trains
useful.0|What does the man want more of?|Water|Rice|Fish
useful.1|Where was the key?|Between the books|Under the bed|In a bag
clothes2.0|Which shirt does she want to try?|The white one|The black one|The red one
clothes2.1|Why does she try another one?|The first is too loose|The first is too expensive|The first is dirty
looks.0|What does the brother look like?|Tall, with glasses|Short, with long hair|Old, with a hat
looks.1|Who is the man looking for?|His daughter|His wife|His cat
personality.0|What is the new boss like?|Kind and quiet|Loud and funny|Lazy
personality.1|What is the friend really like?|Talkative and funny|Always quiet|Bad-tempered
animals2.0|How many turtles does he have?|Three|One|Five
animals2.1|What do they see first?|A crocodile|Butterflies|An elephant
housework.0|What will the woman do?|Mop the floor|Wash the dishes|Take out the trash
housework.1|What will they do about the washing machine?|Call a repairman|Buy a new one|Fix it themselves
transport.0|How long will the ride take?|Fifty minutes|Thirty minutes|Fifteen minutes
transport.1|Why not take the bus?|There is a traffic jam|It is too expensive|It does not run today
thaifood.0|How many chilies do they want?|Two|None|Five
thaifood.1|What does the woman not want in her food?|Fish sauce|Sugar|Peanuts
jobs.0|What is the woman's job?|Reporter|Engineer|Teacher
jobs.1|When will the man start work?|On Monday|Today|Next month
small2.0|What happened to the man?|He got wet in the rain|He lost his shirt|He fell down
small2.1|What did the family do in the dark?|Listened to stories|Went to sleep|Played music
tech.0|What might be wrong with the computer?|The battery is empty|The screen is broken|There is no internet
tech.1|Where is the password?|On the menu|On the wall|On her phone
money.0|What does the woman want to do?|Exchange money|Open an account|Buy a ticket
money.1|How will the man pay?|By bank transfer|By credit card|In cash
beach.0|What does the tour price include?|Lunch and diving|A hotel room|Dinner
beach.1|Why should they not swim?|The waves are strong|The water is cold|It is getting dark
renting.0|What does the room cost a month?|8,000 baht|5,000 baht|10,000 baht
renting.1|What is broken?|The air conditioner|The door|The bed
fitness.0|What does the man do twice a week?|Muay Thai|Swimming|Running
fitness.1|Who won the game?|The Thai team|The other team|Nobody
emergency.0|What happened to the friend?|She fell and is bleeding|She lost her bag|She is lost
emergency.1|What did the man lose?|His bag|His car key|His dog
nature2.0|What does he like about the cool season?|The fog and nice weather|The rain|The long days
nature2.1|What do they decide to do?|Wait in the cave|Go home|Swim in the waterfall
love.0|When is the wedding?|In November|In June|Next week
love.1|What does the man suggest at the end?|Sending a message|Finding new friends|Calling her mother
opinions.0|What does the man say about the movie?|Fun but long|Boring|Too short
opinions.1|What is the problem?|The customer dislikes the style|The customer has not paid|The work is late
now2.0|What will they do?|Watch the next showing|Go home|Watch at home
now2.1|When is the meeting now?|On Friday|Today|Next month
doing.0|Why is the child crying?|The cat ran away|The child fell|The food is gone
doing.1|What are they getting ready for?|A party with cake|A trip|An exam
describe3.0|Which bed do they choose?|A small one|The hard one|The expensive one
describe3.1|What do they find out about the bag?|It is fake|It is broken|It is new
feel2.0|Why is the woman stressed?|She has an exam|She is ill|She lost her job
feel2.1|What will the man do for her?|Take care of her cat|Drive her to the beach|Lend her money
help2.0|What time will they eat?|At seven|At six|At five
help2.1|What is not allowed there?|Taking pictures|Wearing hats|Talking
society.0|Why does the man live here and not at home?|His job is here|He does not like home|He is studying
society.1|What are they talking about?|Religion|Food|Sports
learn2.0|What does the man study?|Science|Art|History
learn2.1|What job is the woman applying for?|Teaching|Cooking|Driving
work2.0|When will the documents be sent?|Before noon|Tomorrow|On Friday
work2.1|What do they want this year?|More customers|Fewer workers|A new office
link2.0|Which one is for children?|The smaller one|The bigger one|Neither one
link2.1|What made her want to learn Thai?|Thai songs|A Thai friend|Her job
world2.0|What is in the news?|A flood in the north|A big storm at sea|An election
world2.1|Where is the job?|In Europe|In Bangkok|In Japan
speak3.0|What is wrong with the man?|His shoulder hurts|He is late|He lost his phone
speak3.1|What is the man looking for?|The police station|The bridge|A gas station
move3.0|What are they about to do?|Cook|Go to the market|Clean the kitchen
move3.1|What are they watching?|A bird|A cat|Some children
thing3.0|What was the sound?|Only the wind|A ghost|A dog
thing3.1|What are they talking about?|A TV drama|A concert|A book
people3.0|What kind of group is it?|A dance group|A music group|A soccer team
people3.1|What does the man like?|A picture|A song|A dress
think3.0|What is wrong with the project?|The details are not clear|It costs too much|It is too late
think3.1|What does the man want to do first?|Learn from the customers|Hire more people|Close the office
place3.0|Where is the hotel?|By the river|By the sea|On a mountain
place3.1|What can people do on the lake?|Row and fish|Swim and dive|Ride a big ship
life3.0|Why is the man sad?|He broke up with his girlfriend|He lost his job|He is ill
life3.1|What still stands in the city?|An old temple|An old school|An old bridge
link3.0|Why is the man late?|His bus broke down|He slept too long|He got lost
link3.1|What is the same in both parks?|The entry fee|The flowers|The animals
tale.1|Who is Som?|Ton's cat|Mali's brother|A teacher
tale.2|What does Mali buy?|Mangoes and bananas|Fish and rice|A white shirt
tale.3|Where did the pork go?|The cat ate it|Mali cooked it|Ton forgot to buy it
tale.4|What are they looking for?|A key|A glass|The cat
tale.5|Where does Ton end up?|At the airport|At the hotel|At the hospital
tale.6|What does Ton want to do on the day off?|Sleep|See a movie|Buy shirts
tale.7|Why does the family come together?|It is Grandma's birthday|There is a wedding|Uncle is ill
tale.8|Where does this episode take place?|In a garden|In a kitchen|On a boat
tale.9|Why did Ton not need to hurry?|It was a holiday|He was early|The clock was wrong
tale.10|What do Ton and Mali decide to do?|Open a coffee shop|Move to America|Sell their house
tale.11|Why do they dress up?|They are going to the bank|They are going to a wedding|They are going to work
tale.12|What is the problem with the man at the bank?|He is allergic to cats|He is angry|He does not like coffee
tale.13|What are the neighbors doing?|Helping with the shop|Having a party|Looking for the cat
tale.14|What happened?|The cat disappeared|The shop flooded|Ton fell in the river
tale.15|What do they find out about Som?|She has kittens|She is ill|She belongs to someone else
tale.16|How does Ton sell his coffee?|To drivers stuck in traffic|To children at a school|On a train
tale.17|What is wrong with Aunt's food?|It does not taste good|It is too expensive|There is not enough
tale.18|Who makes the shop famous?|An actress|A police officer|A lawyer
tale.19|Why can't Ton sleep?|Mali may go back to her old job|The shop is too loud|He drank too much coffee
tale.20|What is Ton hiding?|A small box|A letter from the bank|A new kitten
tale.21|Who does Mali ask for advice?|Her aunt|Her boss|Ton
tale.22|What does Ton give Mali?|A key to the shop|A new cat|A plane ticket
tale.23|Who took the ring?|A bird|The cat|A customer
tale.24|Where do they look for the ring?|In the forest|At the market|In the shop
tale.25|Where does Ton ask Mali to marry him?|Up in a tree|In the shop|By the lake
tale.26|Where is the ring in the end?|On the cat's tail|In the curry|In the bank`), en: T(`
signs1.0|ป้ายบอกว่าอะไร|ห้ามสูบบุหรี่|สระว่ายน้ำปิด|ห้ามใส่รองเท้าในโรงแรม
signs1.1|ผู้ชายจ่ายเงินยังไง|เงินสด|บัตร|ไม่ได้จ่าย
about1.0|ต้นเป็นใคร|นักเรียนใหม่|ครู|นักดนตรี
about1.1|ผู้ชายได้อะไรซ้ำกันสองชิ้น|ร่ม|กระเป๋า|เค้ก
trip2.0|ทำไมผู้ชายชอบกางเต็นท์มากกว่า|วิวสวย|ถูกกว่า|ชอบแมลง
trip2.1|ทำไมเขาไม่ใช้บันได|กระเป๋าหนักเกินไป|บันไดปิด|มีเวลาเยอะ
past2.0|ก่อนงานเลี้ยงเกิดปัญหาอะไร|เค้กไหม้|ไม่มีใครมา|ร้านขนมปังปิด
past2.1|โทรศัพท์อยู่ที่ใคร|เพื่อนใหม่|ขโมย|น้องสาวของผู้ชาย
course4.0|ผู้หญิงจะใช้อุปกรณ์ของใคร|ของชมรม|ของตัวเอง|ของเพื่อน
course4.1|ผู้ชายไม่อยู่บ้านตอนไหน|ตอนเที่ยง|ตอนเช้า|ตอนเย็น
mind4.0|หนังเรื่องนั้นดีตรงไหน|เพลง|เนื้อเรื่อง|นักแสดง
mind4.1|ผู้หญิงแนะนำอะไร|ให้ฝึกพูด|ให้อยู่บ้าน|ให้พูดเร็วขึ้น
world4.0|ทำไมต้องรอ|ลมแรง|อุทยานปิด|เด็กอายุน้อยเกินไป
world4.1|ผู้หญิงศึกษาเรื่องอะไร|การนอน|ภาษา|สัตว์
people5.0|ทำไมผู้ชายยังไม่บอกหัวหน้า|ไม่อยากรบกวน|ชอบงานนี้|หัวหน้าไม่อยู่
people5.1|ผู้หญิงจะทำยังไงกับคำวิจารณ์|แก้ไขเรื่อง|ไม่สนใจ|เขียนเรื่องใหม่
career5.0|ทำไมผู้ชายลาออก|เบื่อ|เงินเดือนน้อย|ป่วย
career5.1|ตอนนี้ความสำเร็จของผู้หญิงคืออะไร|ได้ช่วยคนอื่น|เป็นผู้จัดการ|เกษียณเร็ว
argue5.0|ผู้ชายเสนอวิธีแก้อะไร|เข้าสำนักงานสัปดาห์ละสองวัน|ทำงานที่บ้านตลอด|เดินทางสั้นลง
argue5.1|ผู้ชายคิดว่าเมืองควรมีอะไรมากกว่า|สวน|ถนน|สำนักงาน
city5.0|ใครไม่ดีใจที่นากกลับมา|คนเลี้ยงปลา|เทศบาล|โรงงาน
city5.1|ผู้หญิงคิดถึงอะไร|ความเงียบ|รถ|ครอบครัว
letter5.0|ผู้ชายต้องการอะไร|เงินคืน|ทีวีเครื่องใหม่|ให้ช่างมาดู
letter5.1|ผู้หญิงกังวลเรื่องอะไร|กลัวไม่สุภาพ|กลัวไม่ได้คำตอบ|เขียนยาวเกินไป
story5.0|สองคนนี้เจอกันที่ไหน|บนรถไฟผิดขบวน|ในงานเลี้ยง|ที่ทำงาน
story5.1|ผู้ชายทำอะไรกับเรื่องของยาย|อัดเสียงไว้|ขายไปแล้ว|ลืมหมดแล้ว
health5.0|ผู้หญิงต้องผ่าตัดอะไร|เข่า|แขน|หลัง
health5.1|ผู้ชายคิดว่าความเบื่อดียังไง|ทำให้เด็กคิดเอง|ช่วยให้หลับ|ไม่มีข้อดี
links5.0|ทำไมผู้ชายอาจจะไม่ย้าย|ยังไม่เจอที่ดีกว่า|ค่าเช่าลดลง|ห้องกว้าง
links5.1|ผู้หญิงตัดสินใจทำอะไร|คุยกับคนทีละคน|ออกจากเมือง|ใจเย็นขึ้น
hello.0|สองคนนี้กำลังทำอะไร|ทักทายกัน|ซื้อของ|นัดหมาย
hello.1|เรารู้อะไรเกี่ยวกับผู้ชาย|มาจากเชียงใหม่|เป็นหมอ|มาสาย
people.0|ใครอยู่กับต้น|น้อง|พ่อ|ครู
people.1|พี่ทำงานอะไร|เป็นหมอ|เป็นครู|ขับแท็กซี่
numbers.0|ตกลงราคากันที่เท่าไหร่|90 บาท|100 บาท|80 บาท
numbers.1|ผู้ชายซื้ออะไร|เสื้อสีขาวสองตัว|เสื้อสีดำหนึ่งตัว|กางเกงหนึ่งตัว
food.0|ผู้หญิงอยากกินอะไร|ปลา|ไก่|ผลไม้
food.1|ผู้ชายสั่งอะไร|กาแฟใส่น้ำแข็ง|ชาร้อน|น้ำเปล่า
home.0|กุญแจอยู่ที่ไหน|ในกระเป๋า|บนโต๊ะ|ในรถ
home.1|ผู้ชายกำลังทำอะไร|ดูทีวี|ทำอาหาร|นอน
travel.0|ผู้หญิงควรไปตลาดอย่างไร|เดินไป|นั่งแท็กซี่|นั่งรถไฟ
travel.1|ไปสนามบินใช้เวลานานแค่ไหน|ครึ่งชั่วโมง|หนึ่งชั่วโมง|สิบนาที
time.0|พวกเขาวางแผนทำอะไร|ไปดูหนัง|ไปทำงาน|กินข้าวที่บ้าน
describe.0|ทำไมไม่เอาเสื้อตัวนั้น|ใหญ่เกินไป|แพงเกินไป|สีไม่ถูกใจ
feel.0|ผู้หญิงเป็นอะไร|ปวดท้อง|มีไข้|โกรธ
feel.1|ทำไมผู้ชายดีใจ|พรุ่งนี้ไม่ต้องทำงาน|ได้ของขวัญ|ชนะการแข่งขัน
weather.0|พวกเขากันฝนอย่างไร|ใช้ร่มด้วยกัน|นั่งแท็กซี่|รออยู่ข้างใน
weather.1|พรุ่งนี้อากาศเป็นอย่างไร|อากาศดี|ฝนตก|หนาว
school.0|ผู้หญิงเรียนภาษาไทยที่ไหน|ที่บ้าน|ที่โรงเรียน|ที่ทำงาน
school.1|คำที่อ่านแปลว่าอะไร|แมว|หมา|ปลา
work.0|ผู้ชายเริ่มงานกี่โมง|แปดโมงเช้า|เก้าโมงเช้า|เจ็ดโมงเช้า
work.1|ผู้ชายขอให้ช่วยอะไร|ส่งงานให้เจ้านาย|หาโทรศัพท์|ทำความสะอาดห้อง
restaurant.0|มากินกันกี่คน|สองคน|สามคน|สี่คน
restaurant.1|ผู้ชายขออะไร|บิล|ของหวาน|ข้าวเพิ่ม
health.0|หมอบอกให้ทำอะไร|กินยาและพักผ่อน|ไปโรงพยาบาล|ดื่มกาแฟ
health.1|ผู้ชายจะทำอะไร|ไปร้านยา|โทรหาหมอ|ทำซุป
hotel.0|ต้นจะพักกี่คืน|สองคืน|หนึ่งคืน|สามคืน
hotel.1|อาหารเช้ากี่โมง|เจ็ดโมง|หกโมง|แปดโมง
hobbies.0|ผู้ชายทำอะไรทุกเย็น|เล่นกีฬา|วาดรูป|ดูหนัง
hobbies.1|พวกเขาจะไปทำอะไรกัน|ไปร้องเพลง|ไปเต้น|ไปซื้อเพลง
phone.0|ผู้ชายขอให้ทำอะไร|พูดอีกครั้ง|โทรกลับทีหลัง|ส่งข้อความ
phone.1|ผู้ชายต้องซื้ออะไรกลับบ้าน|ผลไม้|ข้าว|ยา
festival.0|ผู้ชายจะไปวัดกับใคร|แม่|เพื่อน|เจ้านาย
festival.1|ปีนี้พวกเขาจะไปที่ไหน|ที่แม่น้ำใกล้วัด|ทะเล|เชียงใหม่
small.0|ผู้ชายฝึกภาษาไทยอย่างไร|คุยกับเพื่อน|อ่านหนังสือ|ดูทีวี
small.1|สุดท้ายผู้ชายดื่มอะไร|ชา|กาแฟใส่นม|น้ำเปล่า
relatives.0|พวกเขาพูดถึงใคร|ลุงของผู้ชาย|พ่อของผู้ชาย|เจ้านายของผู้หญิง
relatives.1|ผู้หญิงจะไปไหน|บ้านยาย|ตลาด|โรงเรียน
numbers2.0|ผู้หญิงจ่ายค่ามะม่วงทั้งหมดเท่าไหร่|300 บาท|350 บาท|250 บาท
numbers2.1|มาเมืองไทยครั้งแรกเมื่อไหร่|สองปีที่แล้ว|ปีที่แล้ว|ห้าปีที่แล้ว
fruitveg.0|ผู้หญิงซื้ออะไร|แตงโม|องุ่น|มะม่วง
fruitveg.1|ทำไมเธอยังไม่เคยกินทุเรียน|แพง|เหม็น|ไม่ชอบผลไม้
kitchen.0|ผู้ชายกำลังทำอะไรกิน|ผัดผัก|ปลา|ไข่
kitchen.1|ต้องซื้ออะไร|น้ำปลาและน้ำตาล|ข้าวและไข่|กระทะใหม่
town.0|ธนาคารอยู่ที่ไหน|ข้างห้าง|ตรงข้ามวัด|ใกล้สถานี
town.1|หลังจากพิพิธภัณฑ์จะไปไหน|ร้านกาแฟ|กลับบ้าน|ไปซื้อของ
routine.0|ผู้ชายตื่นกี่โมง|หกโมง|เจ็ดโมง|ตีห้า
routine.1|ผู้หญิงรอนานแค่ไหน|ห้านาที|ครึ่งชั่วโมง|หนึ่งชั่วโมง
dates.0|วันอาทิตย์มีอะไร|วันเกิดของผู้ชาย|ประชุม|งานแต่งงาน
dates.1|จะไปดูหนังวันไหน|วันเสาร์|วันศุกร์|วันอาทิตย์
countries.0|ผู้ชายมาจากไหน|อเมริกา|ไทย|ญี่ปุ่น
countries.1|เธอชอบอะไรที่ญี่ปุ่น|อาหาร|อากาศ|รถไฟ
useful.0|ผู้ชายขออะไรเพิ่ม|น้ำ|ข้าว|ปลา
useful.1|กุญแจอยู่ที่ไหน|ระหว่างหนังสือ|ใต้เตียง|ในกระเป๋า
clothes2.0|เธออยากลองเสื้อตัวไหน|สีขาว|สีดำ|สีแดง
clothes2.1|ทำไมเธอลองอีกตัว|ตัวแรกหลวม|ตัวแรกแพง|ตัวแรกสกปรก
looks.0|น้องชายเป็นอย่างไร|สูง ใส่แว่น|เตี้ย ผมยาว|แก่ ใส่หมวก
looks.1|ผู้ชายตามหาใคร|ลูกสาว|ภรรยา|แมว
personality.0|เจ้านายใหม่เป็นอย่างไร|ใจดีและพูดน้อย|เสียงดังและตลก|ขี้เกียจ
personality.1|จริง ๆ แล้วเพื่อนเป็นอย่างไร|พูดเก่งและตลก|เงียบตลอด|ใจร้อน
animals2.0|เขาเลี้ยงเต่ากี่ตัว|สามตัว|หนึ่งตัว|ห้าตัว
animals2.1|พวกเขาเห็นอะไรก่อน|จระเข้|ผีเสื้อ|ช้าง
housework.0|ผู้หญิงจะทำอะไร|ถูพื้น|ล้างจาน|ทิ้งขยะ
housework.1|จะทำอย่างไรกับเครื่องซักผ้า|เรียกช่าง|ซื้อใหม่|ซ่อมเอง
transport.0|ใช้เวลาเดินทางเท่าไหร่|50 นาที|30 นาที|15 นาที
transport.1|ทำไมไม่ไปรถเมล์|รถติด|แพง|วันนี้ไม่วิ่ง
thaifood.0|ใส่พริกกี่เม็ด|สองเม็ด|ไม่ใส่|ห้าเม็ด
thaifood.1|ผู้หญิงไม่ต้องการอะไรในอาหาร|น้ำปลา|น้ำตาล|ถั่ว
jobs.0|ผู้หญิงทำงานอะไร|นักข่าว|วิศวกร|ครู
jobs.1|ผู้ชายเริ่มงานวันไหน|วันจันทร์|วันนี้|เดือนหน้า
small2.0|เกิดอะไรขึ้นกับผู้ชาย|เปียกฝน|เสื้อหาย|หกล้ม
small2.1|ตอนไฟดับครอบครัวทำอะไร|ฟังเรื่องเล่า|นอน|เล่นดนตรี
tech.0|คอมพิวเตอร์อาจเป็นอะไร|แบตหมด|หน้าจอแตก|ไม่มีอินเทอร์เน็ต
tech.1|รหัสผ่านอยู่ที่ไหน|ในเมนู|บนกำแพง|ในโทรศัพท์ของเธอ
money.0|ผู้หญิงต้องการทำอะไร|แลกเงิน|เปิดบัญชี|ซื้อตั๋ว
money.1|ผู้ชายจะจ่ายอย่างไร|โอนเงิน|บัตรเครดิต|เงินสด
beach.0|ราคาทัวร์รวมอะไร|อาหารกลางวันและดำน้ำ|ห้องพัก|อาหารเย็น
beach.1|ทำไมไม่ควรว่ายน้ำ|คลื่นแรง|น้ำเย็น|เริ่มมืด
renting.0|ค่าห้องเดือนละเท่าไหร่|8,000 บาท|5,000 บาท|10,000 บาท
renting.1|อะไรเสีย|แอร์|ประตู|เตียง
fitness.0|ผู้ชายทำอะไรสัปดาห์ละสองครั้ง|มวยไทย|ว่ายน้ำ|วิ่ง
fitness.1|ใครชนะ|ทีมไทย|อีกทีม|เสมอกัน
emergency.0|เกิดอะไรขึ้นกับเพื่อน|หกล้มและเลือดออก|กระเป๋าหาย|หลงทาง
emergency.1|ผู้ชายทำอะไรหาย|กระเป๋า|กุญแจรถ|หมา
nature2.0|เขาชอบอะไรในหน้าหนาว|หมอกและอากาศดี|ฝน|กลางวันยาว
nature2.1|พวกเขาตัดสินใจทำอะไร|หลบในถ้ำ|กลับบ้าน|เล่นน้ำตก
love.0|งานแต่งงานเดือนอะไร|พฤศจิกายน|มิถุนายน|สัปดาห์หน้า
love.1|ผู้ชายแนะนำอะไรในตอนท้าย|ส่งข้อความ|หาเพื่อนใหม่|โทรหาแม่ของเธอ
opinions.0|ผู้ชายคิดอย่างไรกับหนัง|สนุกแต่ยาว|น่าเบื่อ|สั้นเกินไป
opinions.1|ปัญหาคืออะไร|ลูกค้าไม่ชอบแบบ|ลูกค้ายังไม่จ่าย|งานเสร็จช้า
now2.0|พวกเขาจะทำอย่างไร|ดูรอบต่อไป|กลับบ้าน|ดูที่บ้าน
now2.1|ประชุมวันไหน|วันศุกร์|วันนี้|เดือนหน้า
doing.0|ทำไมน้องร้องไห้|แมวหนีไป|หกล้ม|ขนมหมด
doing.1|พวกเขาเตรียมอะไร|งานเลี้ยงที่มีเค้ก|ไปเที่ยว|สอบ
describe3.0|เลือกเตียงไหน|เตียงเล็ก|เตียงแข็ง|เตียงแพง
describe3.1|รู้อะไรเกี่ยวกับกระเป๋า|เป็นของปลอม|ขาดแล้ว|เป็นของใหม่
feel2.0|ทำไมผู้หญิงเครียด|มีสอบ|ป่วย|ตกงาน
feel2.1|ผู้ชายจะช่วยอะไร|ดูแลแมว|ขับรถไปส่งที่ทะเล|ให้ยืมเงิน
help2.0|จะกินข้าวกันกี่โมง|หนึ่งทุ่ม|หกโมงเย็น|ห้าโมงเย็น
help2.1|ที่นั่นห้ามทำอะไร|ถ่ายรูป|ใส่หมวก|คุยกัน
society.0|ทำไมผู้ชายอยู่ที่นี่|งานอยู่ที่นี่|ไม่ชอบบ้านเกิด|มาเรียน
society.1|พวกเขาคุยเรื่องอะไร|ศาสนา|อาหาร|กีฬา
learn2.0|ผู้ชายเรียนอะไร|วิทยาศาสตร์|ศิลปะ|ประวัติศาสตร์
learn2.1|ผู้หญิงสมัครงานอะไร|สอน|ทำอาหาร|ขับรถ
work2.0|จะส่งเอกสารเมื่อไหร่|ก่อนเที่ยง|พรุ่งนี้|วันศุกร์
work2.1|ปีนี้ต้องการอะไร|ลูกค้าเพิ่ม|ลดคนงาน|สำนักงานใหม่
link2.0|อันไหนสำหรับเด็ก|อันเล็กกว่า|อันใหญ่กว่า|ไม่มี
link2.1|อะไรทำให้เธออยากเรียนภาษาไทย|เพลงไทย|เพื่อนคนไทย|งาน
world2.0|มีข่าวอะไร|น้ำท่วมภาคเหนือ|พายุในทะเล|การเลือกตั้ง
world2.1|งานอยู่ที่ไหน|ยุโรป|กรุงเทพ|ญี่ปุ่น
speak3.0|ผู้ชายเป็นอะไร|ปวดไหล่|มาสาย|โทรศัพท์หาย
speak3.1|ผู้ชายกำลังหาอะไร|สถานีตำรวจ|สะพาน|ปั๊มน้ำมัน
move3.0|พวกเขากำลังจะทำอะไร|ทำอาหาร|ไปตลาด|ทำความสะอาดครัว
move3.1|พวกเขากำลังดูอะไร|นก|แมว|เด็ก ๆ
thing3.0|เสียงนั้นคืออะไร|เสียงลม|ผี|หมา
thing3.1|พวกเขาคุยกันเรื่องอะไร|ละคร|คอนเสิร์ต|หนังสือ
people3.0|เป็นกลุ่มอะไร|กลุ่มเต้น|กลุ่มดนตรี|ทีมฟุตบอล
people3.1|ผู้ชายชอบอะไร|ภาพ|เพลง|ชุด
think3.0|โครงการมีปัญหาอะไร|รายละเอียดยังไม่ชัดเจน|แพงเกินไป|สายเกินไป
think3.1|ผู้ชายอยากทำอะไรก่อน|เรียนรู้จากลูกค้า|รับคนเพิ่ม|ปิดสำนักงาน
place3.0|โรงแรมอยู่ที่ไหน|ริมแม่น้ำ|ริมทะเล|บนภูเขา
place3.1|ที่ทะเลสาบทำอะไรได้บ้าง|พายเรือและตกปลา|ว่ายน้ำและดำน้ำ|นั่งเรือใหญ่
life3.0|ทำไมผู้ชายเศร้า|เลิกกับแฟน|ตกงาน|ป่วย
life3.1|อะไรยังอยู่ในเมืองนี้|วัดเก่า|โรงเรียนเก่า|สะพานเก่า
link3.0|ทำไมผู้ชายมาสาย|รถเมล์เสีย|ตื่นสาย|หลงทาง
link3.1|อะไรเหมือนกันในสวนสองแห่ง|ค่าเข้า|ดอกไม้|สัตว์
tale.1|ส้มคือใคร|แมวของต้น|น้องของมะลิ|ครู
tale.2|มะลิซื้ออะไร|มะม่วงกับกล้วย|ปลากับข้าว|เสื้อสีขาว
tale.3|หมูหายไปไหน|แมวกิน|มะลิทำอาหาร|ต้นลืมซื้อ
tale.4|พวกเขากำลังหาอะไร|กุญแจ|แก้ว|แมว
tale.5|สุดท้ายต้นไปถึงที่ไหน|สนามบิน|โรงแรม|โรงพยาบาล
tale.6|วันหยุดต้นอยากทำอะไร|นอน|ดูหนัง|ซื้อเสื้อ
tale.7|ทำไมครอบครัวมาเจอกัน|วันเกิดของยาย|งานแต่งงาน|ลุงป่วย
tale.8|ตอนนี้เกิดขึ้นที่ไหน|ในสวน|ในครัว|บนเรือ
tale.9|ทำไมต้นไม่ต้องรีบ|เป็นวันหยุด|มาเร็วเกินไป|นาฬิกาผิด
tale.10|ต้นกับมะลิตัดสินใจทำอะไร|เปิดร้านกาแฟ|ย้ายไปอเมริกา|ขายบ้าน
tale.11|ทำไมพวกเขาแต่งตัวดี|จะไปธนาคาร|จะไปงานแต่งงาน|จะไปทำงาน
tale.12|ผู้ชายที่ธนาคารมีปัญหาอะไร|แพ้แมว|โกรธ|ไม่ชอบกาแฟ
tale.13|คนในหมู่บ้านกำลังทำอะไร|ช่วยงานที่ร้าน|จัดงานเลี้ยง|หาแมว
tale.14|เกิดอะไรขึ้น|แมวหาย|น้ำท่วมร้าน|ต้นตกน้ำ
tale.15|พวกเขารู้อะไรเกี่ยวกับส้ม|มีลูกแมว|ป่วย|เป็นแมวของคนอื่น
tale.16|ต้นขายกาแฟให้ใคร|คนขับรถที่รถติด|เด็กที่โรงเรียน|คนบนรถไฟ
tale.17|อาหารของป้าเป็นอย่างไร|ไม่อร่อย|แพงเกินไป|น้อยเกินไป
tale.18|ใครทำให้ร้านดัง|นักแสดง|ตำรวจ|ทนายความ
tale.19|ทำไมต้นนอนไม่หลับ|มะลิอาจกลับไปทำงานเก่า|ร้านเสียงดัง|ดื่มกาแฟมากไป
tale.20|ต้นซ่อนอะไร|กล่องเล็ก|จดหมายจากธนาคาร|ลูกแมวตัวใหม่
tale.21|มะลิปรึกษาใคร|ป้า|เจ้านาย|ต้น
tale.22|ต้นให้อะไรมะลิ|กุญแจร้าน|แมวตัวใหม่|ตั๋วเครื่องบิน
tale.23|ใครเอาแหวนไป|นก|แมว|ลูกค้า
tale.24|พวกเขาไปหาแหวนที่ไหน|ในป่า|ที่ตลาด|ในร้าน
tale.25|ต้นขอมะลิแต่งงานที่ไหน|บนต้นไม้|ในร้าน|ริมทะเลสาบ
tale.26|สุดท้ายแหวนอยู่ที่ไหน|บนหางแมว|ในแกง|ในธนาคาร`) };
})(typeof window !== "undefined" ? window : globalThis);
