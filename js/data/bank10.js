/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* B2: nine themes on people, careers, argument, the environment, formal letters, stories, health and linking words.
 * They prepare for the B2 practice exam (js/data/exam-b2.js) in sentences of their own. A whole B2 vocabulary is some
 * thousands of words more. Formats are described in bank4.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  const theme = g.addTheme, more = g.EXTRA_TEXT = g.EXTRA_TEXT || {};

  theme("people5", ["Reading people", "อ่านใจคน"], "🎭", ["I can describe how people behave and react, and what they really mean.", "ฉันบรรยายได้ว่าคนทำตัวและตอบสนองอย่างไร และจริง ๆ แล้วหมายความว่าอะไร"], `
พยัก|หน้า;phá-yák-nâa;nod;น็อด;🙂;พะ|ยัก|หน้า
เกรง|ใจ;greeng-jai;be too polite to ask;บี ทู โพ-ไลท์;🙇
ท่า|ทาง;thâa-thaang;manner;แมน-เนอร์;🧍
ป|ฏิ|กิ|ริ|ยา;bpà-dtì-gì-rí-yaa;reaction;รี-แอค-ชัน;😮;ปะ|ติ|กิ|ริ|ยา
อิท|ธิ|พล;ìt-thí-phon;influence;อิน-ฟลู-เอินซ์;🧲;อิด|ทิ|พน
อิจ|ฉา;ìt-chǎa;jealous;เจล-ลัส;😒;อิด|ฉา
ประ|ทับ|ใจ;bprà-tháp-jai;impressed;อิม-เพรสท์;🤩
สาร|ภาพ;sǎa-rá-phâap;confess;คอน-เฟส;🙏;สา|ระ|พาบ
ปิด|บัง;bpìt-bang;hide the truth;ฮายด์ เดอะ ทรูธ;🤐
รอบ|คอบ;râawp-khâawp;careful and thorough;แคร์-ฟูล;🔎
เข้ม|งวด;khêm-ngûuat;strict;สทริคท์;📏
จริง|จัง;jing-jang;serious;ซี-เรียส;😐
คำ|วิ|จารณ์;kham-wí-jaan;criticism;คริท-ทิ-ซิ-ซึม;🗯️;คำ|วิ|จาน
หมาย|ความ|ว่า;mǎai-khwaam-wâa;mean (that);มีน;💡
แกล้ง;glâaeng;pretend;พรี-เทนด์;🃏
รำ|คาญ;ram-khaan;annoyed;แอน-นอยด์;😠;รำ|คาน
ความ|สัม|พันธ์;khwaam-sǎm-phan;relationship;รี-เล-ชัน-ชิพ;🤝
มิตร|ภาพ;mít-dtrà-phâap;friendship;เฟรนด์-ชิพ;🫶;มิด|ตระ|พาบ
ดุ;dù;scold / fierce;สโคลด์;😾`, `
เขา พยักหน้า แต่ ไม่ เข้าใจ;He nodded, but he did not understand
คน ไทย หลาย คน เกรงใจ จึง ไม่ กล้า ถาม;Many Thai people are too polite to ask
ท่าทาง ของ เธอ บอก ว่า เธอ รำคาญ;Her manner shows that she is annoyed
ครู คน นี้ มี อิทธิพล ต่อ ชีวิต ของ ผม;This teacher has had an influence on my life
ปฏิกิริยา ของ เขา ทำให้ ฉัน แปลกใจ;His reaction surprised me
เขา สารภาพ ว่า ปิดบัง ความจริง;He confessed that he had hidden the truth
พ่อ เข้มงวด แต่ ใจดี;My father is strict but kind
หมอ อธิบาย อย่าง รอบคอบ;The doctor explained it carefully
คำ นี้ หมายความว่า อะไร;What does this word mean?`, `
f;คุณ บอก หัวหน้า หรือ ยัง ว่า งาน เยอะ เกินไป;Have you told your boss that you have too much work?
m;ยัง ครับ ผม เกรงใจ;Not yet. I didn't want to bother him
f;เขา คง ไม่ รู้ เพราะ คุณ พยักหน้า ตลอด;He probably doesn't know, because you always nod
m;จริง หรือ ผม แค่ อยาก สุภาพ;Really? I only wanted to be polite
f;บาง คน คิด ว่า พยักหน้า หมายความว่า เห็นด้วย;Some people think a nod means that you agree
m;งั้น พรุ่งนี้ ผม จะ พูด ตรง ตรง;Then I will say it directly tomorrow`, `
m;ฉัน อ่าน เรื่อง ของ คุณ แล้ว ประทับใจ มาก;I read your story. I was very impressed
f;ขอบคุณ ค่ะ แต่ บาง คน มี คำวิจารณ์;Thank you, but some people had criticism
m;เขา อาจ จะ อิจฉา ก็ ได้;They may be jealous
f;ไม่ หรอก เขา จริงจัง และ ให้ เหตุผล ดี;No, they were serious and gave good reasons
m;แล้ว คุณ จะ ทำ ยังไง;So what are you going to do?
f;ฉัน จะ แก้ไข อย่าง รอบคอบ;I will correct it carefully`);
  more.people5 = `
เธอ แกล้ง หลับ เพราะ ไม่ อยาก คุย;She pretended to be asleep because she didn't want to talk
ปฏิกิริยา แรก ของ ผม คือ โกรธ;My first reaction was anger
อย่า รำคาญ เลย เขา ยัง เด็ก;Don't be annoyed. He is still a child
ถ้า เห็นด้วย ช่วย พยักหน้า หน่อย;Please nod if you agree
คำวิจารณ์ ที่ ดี มี อิทธิพล มาก;Good criticism has a lot of influence
เขา อิจฉา ความสำเร็จ ของ น้อง;He is jealous of his brother's success
ครู เข้มงวด และ ดุ แต่ ท่าทาง ใจดี;The teacher is strict and fierce, but her manner is kind
อย่า ปิดบัง ถ้า มีปัญหา จริงจัง;Don't hide the truth if you have a serious problem
แกล้ง ไม่ รู้ ทำให้ ความสัมพันธ์ แย่ ลง;Pretending not to know makes a relationship worse
มิตรภาพ เริ่ม จาก ความสัมพันธ์ ที่ ดี;Friendship begins with a good relationship
มิตรภาพ มี คุณค่า กว่า เงิน;Friendship is worth more than money
แมว ตัว นี้ ดุ อย่า แตะ;This cat is fierce. Don't touch it`;

  theme("career5", ["Careers and success", "อาชีพและความสำเร็จ"], "🏆", ["I can talk about careers, changing jobs and what success means.", "ฉันคุยเรื่องอาชีพ การเปลี่ยนงาน และความหมายของความสำเร็จได้"], `
เพื่อน|ร่วม|งาน;phûuean-rûuam-ngaan;colleague;คอล-ลีก;🤝
ผู้|จัด|การ;phûu-jàt-gaan;manager;แมน-เนอ-เจอร์;👔
เกษียณ;gà-sǐian;retire;รี-ไทร์;🏖️;กะ|เสียน
ประ|สบ|ความ|สำ|เร็จ;bprà-sòp-khwaam-sǎm-rèt;be successful;บี ซัค-เซส-ฟูล;🏆;ประ|สบ|ความ|สำ|เหร็ด
ความ|สำ|เร็จ;khwaam-sǎm-rèt;success;ซัค-เซส;🥇;ความ|สำ|เหร็ด
ล่าม;lâam;interpreter;อิน-เทอร์-พรี-เทอร์;🗣️
นัก|บัญ|ชี;nák-ban-chii;accountant;แอค-เคาน์-แทนท์;🧮
นัก|ดน|ตรี;nák-don-dtrii;musician;มิว-ซิ-ชัน;🎻
ชาว|ประ|มง;chaao-bprà-mong;fisherman;ฟิช-เชอร์-เมิน;🎣
หมอ|ฟัน;mǎaw-fan;dentist;เดน-ทิสท์;🦷
งาน|วิ|จัย;ngaan-wí-jai;research;รี-เซิร์ช;📊
เงิน|เดือน|สูง;ngoen-duuean-sǔung;well paid;เวล เพด;💵
ส่วน|ตัว;sùuan-dtuua;personal;เพอร์-ซะ-เนิล;🔒
งาน|อ|ดิ|เรก;ngaan-à-dì-rèek;hobby;ฮอบ-บี;🎨;งาน|อะ|ดิ|เหรก
เบื่อ|หน่าย;bùuea-nàai;bored and tired of;ฟีล บอร์ด;🥱
เมื่อ|ก่อน;mûuea-gàawn;in the old days;อิน ดิ โอลด์ เดย์ส;🕰️
สมัย|ใหม่;sà-mǎi-mài;modern;มอ-เดิร์น;🏙️;สะ|ไหม|ใหม่
เว|ที;wee-thii;stage;สเทจ;🎭
ผู้|ฟัง;phûu-fang;listener;ลิส-เซิน-เนอร์;👂`, `
เพื่อนร่วมงาน ของ ผม เป็น ล่าม;My colleague is an interpreter
ผู้จัดการ จะ เกษียณ ปี หน้า;The manager is going to retire next year
นักดนตรี คน นี้ ประสบความสำเร็จ มาก;This musician is very successful
ความสำเร็จ ไม่ ได้ หมายความว่า มี เงิน มาก;Success does not mean having a lot of money
นักบัญชี คน หนึ่ง เลี้ยง ผึ้ง เป็น งานอดิเรก;One accountant keeps bees as a hobby
เขา เปลี่ยน อาชีพ เพราะ เบื่อหน่าย;He changed his career because he was bored
หมอฟัน ถาม เรื่อง ส่วนตัว ของ ฉัน;The dentist asked me about personal matters
งานวิจัย นี้ ใช้ เวลา สิบ ปี;This research took ten years
ลูก ของ ชาวประมง อยาก เป็น หมอ;The fisherman's child wants to be a doctor`, `
f;ได้ยิน ว่า คุณ ลาออก แล้ว;I heard that you quit your job
m;ครับ งาน เงินเดือนสูง แต่ ผม เบื่อหน่าย;Yes. It was well paid, but I was bored
f;เพื่อนร่วมงาน ว่า ยังไง บ้าง;What did your colleagues say?
m;เขา คิด ว่า ผม กล้า มาก;They think I am very brave
f;แล้ว ตอนนี้ ทำ อะไร คะ;And what are you doing now?
m;สอน ดนตรี ครับ งานอดิเรก กลายเป็น อาชีพ;I teach music. My hobby has become my career`, `
m;สำหรับ คุณ ความสำเร็จ คือ อะไร;What is success to you?
f;เมื่อก่อน ฉัน คิด ว่า ต้อง เป็น ผู้จัดการ;I used to think that I had to be a manager
m;แล้ว ตอนนี้ ล่ะ;And now?
f;ได้ ทำ งานวิจัย ที่ ช่วย คน อื่น;Doing research that helps other people
m;คุณ จะ ทำ ต่อ จน เกษียณ ไหม;Will you go on until you retire?
f;ถ้า ยัง สนุก อยู่ ก็ ไม่ อยาก หยุด;If I still enjoy it, I won't want to stop`);
  more.career5 = `
ล่าม ต้อง ฟัง อย่าง ตั้งใจ;An interpreter has to listen with attention
โรงงาน สมัยใหม่ ใช้ คน น้อยกว่า;A modern factory uses fewer people
ผู้จัดการ ประทับใจ งานวิจัย ของเรา;The manager was impressed by our research
นักดนตรี หลาย คน มี อาชีพ อื่น ด้วย;Many musicians have another job as well
นักบัญชี สมัยใหม่ ใช้ คอมพิวเตอร์;Modern accountants use computers
งาน เงินเดือนสูง อาจ ไม่ มี เวลา ส่วนตัว;A well paid job may leave no personal time
ผู้ฟัง ยืน ขึ้น เมื่อ เขา เดิน บน เวที;The listeners stood up when he walked onto the stage
นักดนตรี ขึ้น เวที ช้า ผู้ฟัง เริ่ม บ่น;The musicians came on stage late, and the listeners began to complain`;

  theme("argue5", ["Giving your opinion", "การแสดงความเห็น"], "⚖️", ["I can weigh advantages and disadvantages and argue for my own opinion.", "ฉันเปรียบเทียบข้อดีข้อเสียและให้เหตุผลสนับสนุนความเห็นของตัวเองได้"], `
ความ|เห็น;khwaam-hěn;opinion;โอ-พิน-เนียน;💬
ข้อ|เสีย;khâaw-sǐia;disadvantage;ดิส-แอด-แวน-ทิจ;👎
วิ|ธี|แก้;wí-thii-gâae;solution;โซ-ลู-ชัน;🔧
จุด|ประ|สงค์;jùt-bprà-sǒng;purpose;เพอร์-เพิส;🎯;จุด|ประ|สง
คุณ|ค่า;khun-khâa;value;แวล-ลู;💎;คุน|ค่า
ความ|แตก|ต่าง;khwaam-dtàaek-dtàang;difference;ดิฟ-เฟอ-เรินซ์;🔀
ซับ|ซ้อน;sáp-sáawn;complicated;คอม-พลิ-เค-ทิด;🌀
อ้าง|ว่า;âang-wâa;claim that;เคลม แดท;📣
เรียง|ความ;riiang-khwaam;essay;เอส-เซ;📝
ย่อ|หน้า;yâaw-nâa;paragraph;แพ-รา-กราฟ;📃
ใน|ความ|เห็น|ของ|ฉัน;nai-khwaam-hěn-khǎawng-chǎn;in my opinion;อิน มาย โอ-พิน-เนียน;🙋
ด้าน|หนึ่ง;dâan-nùeng;on the one hand;ออน เดอะ วัน แฮนด์;🫱
อีก|ด้าน|หนึ่ง;ìik-dâan-nùeng;on the other hand;ออน ดิ อา-เธอร์ แฮนด์;🫲
โดย|สรุป;dooi-sà-rùp;to sum up;ทู ซัม อัพ;🧾;โดย|สะ|หรุบ
ตาม|ที่;dtaam-thîi;according to;แอค-คอร์-ดิง ทู;📎
ผู้|อ่าน;phûu-àan;reader;รีด-เดอร์;📖
ตัว|เลข;dtuua-lêek;figure (number);ฟิก-เกียร์;🔢
นำ|ไป|สู่;nam-bpai-sùu;lead to;ลีด ทู;➡️`, `
ในความเห็นของฉัน วิธีแก้ นี้ ดี ที่สุด;In my opinion, this solution is the best
ด้านหนึ่ง ทำงาน ที่ บ้าน ประหยัด เวลา;On the one hand, working from home saves time
อีกด้านหนึ่ง เรา ไม่ ได้ เจอ เพื่อนร่วมงาน;On the other hand, we don't see our colleagues
เรียงความ ที่ ดี มี ย่อหน้า ชัดเจน;A good essay has clear paragraphs
บริษัท อ้างว่า โทรศัพท์ นี้ ไม่ มี ข้อเสีย;The company claims that this phone has no disadvantages
จุดประสงค์ ของ กฎ นี้ คือ อะไร;What is the purpose of this rule?
ปัญหา ซับซ้อน กว่า ที่ คิด;The problem is more complicated than we thought
โดยสรุป ทั้งสอง ฝ่าย ได้ ประโยชน์;To sum up, both sides benefit
ตามที่ ข่าว บอก ราคา จะ ขึ้น อีก;According to the news, prices will go up again`, `
f;คุณ คิด ว่า ทำงาน ที่ บ้าน ดีกว่า ไหม;Do you think that working from home is better?
m;ด้านหนึ่ง มัน ประหยัด เวลา เดินทาง;On the one hand, it saves travel time
f;แล้ว ข้อเสีย ล่ะ;And the disadvantages?
m;เรา คุย กับ เพื่อนร่วมงาน น้อย ลง;We talk to our colleagues less
f;งั้น วิธีแก้ คือ อะไร;So what is the solution?
m;เข้า สำนักงาน สัปดาห์ ละ สอง วัน;Going to the office two days a week`, `
m;ฉัน เขียน เรียงความ เรื่อง เมือง ใหญ่ อยู่;I am writing an essay about big cities
f;จุดประสงค์ ของ ย่อหน้า แรก คือ อะไร;What is the purpose of the first paragraph?
m;บอก ว่า ทำไม เรื่อง นี้ สำคัญ;To say why the topic is important
f;แล้ว คุณ มี ความเห็น ของตัวเอง ไหม;And do you have an opinion of your own?
m;มี ผม คิด ว่า สวน มี คุณค่า กว่า ถนน;Yes. I think that parks have more value than roads
f;ดี อย่า ลืม เขียน อีกด้านหนึ่ง ด้วย;Good. Don't forget to give the other side too`);
  more.argue5 = `
สอง ความคิด นี้ มี ความแตกต่าง อย่างไร;What is the difference between these two ideas?
เขา อ้างว่า การทดลอง ประสบความสำเร็จ;He claims that the experiment was successful
ของ เก่า บางอย่าง มี คุณค่า ทาง ใจ;Some old things have value because of our feelings
วิธีแก้ ที่ ง่าย มัก ดี ที่สุด;A simple solution is often the best
ความเห็น ของ ผู้อ่าน มี ความแตกต่าง มาก;There are great differences between the readers' opinions
โดยสรุป วิธีแก้ ไม่ ซับซ้อน;To sum up, the solution is not complicated
ตามที่ ผู้เขียน บอก ตัวเลข นี้ ผิด;According to the writer, this figure is wrong
ความคิด นี้ อาจ นำไปสู่ ปัญหา ใหม่;This idea might lead to new problems
ตัวเลข ทำให้ ผู้อ่าน เชื่อ;Figures make the reader believe
การทดลอง นั้น นำไปสู่ ความสำเร็จ;That experiment led to success`;

  theme("city5", ["City and countryside", "เมืองกับชนบท"], "🌆", ["I can follow an article about the environment and life in the city.", "ฉันอ่านบทความเรื่องสิ่งแวดล้อมและชีวิตในเมืองเข้าใจ"], `
ชน|บท;chon-ná-bòt;countryside;คัน-ทรี-ไซด์;🌾;ชน|นะ|บด
คลอง;khlaawng;canal;คะ-แนล;🛶;คลอง
นาก;nâak;otter;ออท-เทอร์;🦦
บ่อ|น้ำ;bàaw-náam;pond;พอนด์;🪷;บ่อ|น้าม
ฝั่ง;fàng;bank / side (of a river);แบงค์;🏞️
น้ำ|เสีย;náam-sǐia;waste water;เวสท์ วอ-เทอร์;🏭;น้าม|เสีย
พืช;phûuet;plant (in nature);แพลนท์;🌿;พืด
น้ำ|ผึ้ง;nám-phûeng;honey;ฮัน-นี;🍯;น้าม|ผึ้ง
หลัง|คา;lǎng-khaa;roof;รูฟ;🏠
เครื่อง|ยนต์;khrûueang-yon;engine;เอน-จิน;⚙️;เครื่อง|ยน
การ|ขน|ส่ง|สา|ธาร|ณะ;gaan-khǒn-sòng-sǎa-thaa-rá-ná;public transportation;พับ-ลิค แทรนส์-พอร์-เท-ชัน;🚈;กาน|ขน|ส่ง|สา|ทา|ระ|นะ
เลน|จักร|ยาน;leen-jàk-grà-yaan;bicycle lane;ไบ-ซิ-เคิล เลน;🚴;เลน|จัก|กระ|ยาน
เทศ|บาล;thêet-sà-baan;city council;ซิ-ที เคาน์-ซิล;🏛️;เทด|สะ|บาน
ชาว|เมือง;chaao-muueang;resident;เร-ซิ-เดินท์;🏘️
พวก|มัน;phûuak-man;they (animals and things);เดย์;🐾
ก่อ|สร้าง;gàaw-sâang;construct;คอน-สทรัคท์;🏗️;ก่อ|ส้าง
คลาส;khláat;fitness class;ฟิท-เนิส แคลส;🧘;คล้าด`, `
นาก กลับ มา อยู่ ใน คลอง อีก ครั้ง;The otters have come back to live in the canal
โรงงาน ปล่อย น้ำเสีย ลง แม่น้ำ;The factory released waste water into the river
ใน ชนบท มี พืช ชนิด เดียว เยอะ;In the countryside there is often a lot of only one kind of plant
เธอ เลี้ยง ผึ้ง บน หลังคา ตึก;She keeps bees on the roof of a building
น้ำผึ้ง ท้องถิ่น อร่อย กว่า;Local honey tastes better
เสียง เครื่องยนต์ ทำให้ นก ตกใจ;The noise of the engine frightens the birds
เทศบาล สร้าง เลนจักรยาน ใหม่;The city council built a new bicycle lane
ชาวเมือง อยาก ได้ การขนส่งสาธารณะ ที่ ดีกว่า;The residents want better public transportation
เรา ยืน ดู จาก อีก ฝั่ง หนึ่ง;We watched from the other side`, `
f;คุณ เห็น นาก ใน คลอง ไหม;Did you see the otters in the canal?
m;เห็น ครับ พวกมัน ว่ายน้ำ เร็ว มาก;Yes. They swim very fast
f;ทำไม พวกมัน กลับ มา;Why have they come back?
m;เพราะ เทศบาล ห้าม ปล่อย น้ำเสีย;Because the city council stopped people from releasing waste water
f;ชาวเมือง ดีใจ ไหม;Are the residents happy?
m;ดีใจ ครับ ยกเว้น คน ที่ มี บ่อน้ำ เลี้ยง ปลา;Yes, except the ones who keep fish in a pond`, `
m;คุณ อยู่ ชนบท หรือ ใน เมือง;Do you live in the countryside or in the city?
f;เมื่อก่อน อยู่ ชนบท ตอนนี้ อยู่ ใน เมือง;I used to live in the countryside. Now I live in the city
m;คุณ คิดถึง อะไร มาก ที่สุด;What do you miss most?
f;ความเงียบ ค่ะ ที่นี่ มี เสียง เครื่องยนต์ ทั้ง คืน;The silence. Here there are engines all night
m;แต่ การขนส่งสาธารณะ ดีกว่า ใช่ ไหม;But public transportation is better, isn't it?
f;ใช่ ค่ะ ฉัน ไม่ ต้อง มี รถ เลย;Yes. I don't need a car at all`);
  more.city5 = `
หลังคา บ้าน เสียหาย เพราะ พายุ;The roof of the house was damaged by the storm
พืช ท้องถิ่น ต้องการ น้ำ น้อยกว่า;Local plants need less water
นาก กิน ปลา ใน บ่อน้ำ หมด;The otter ate all the fish in the pond
เลนจักรยาน อยู่ ริม คลอง;The bicycle lane is by the canal
เรา ยืน อยู่ อีก ฝั่ง ของ แม่น้ำ;We are standing on the other side of the river
บริษัท จะ ก่อสร้าง ตึก ใหม่ ริม คลอง;The company will construct a new building by the canal
เสียงรบกวน มา จาก การ ก่อสร้าง;The noise comes from the construction
สวน ใหม่ มี คลาส ฟรี ทุก เช้า;The new park has free fitness classes every morning
คลาส นี้ เหมาะ กับ คน ที่ ไม่ เคย ออกกำลังกาย;This fitness class is good for people who never exercise`;

  theme("letter5", ["Letters and complaints", "จดหมายและการร้องเรียน"], "✉️", ["I can write a polite, formal letter to complain, explain and ask for a solution.", "ฉันเขียนจดหมายทางการที่สุภาพ เพื่อร้องเรียน อธิบาย และขอวิธีแก้ได้"], `
ร้อง|เรียน;ráawng-riian;make a complaint;เมค อะ คอม-เพลนท์;📮
ท่าน;thâan;you (very polite, particle);
ชี้|แจง;chíi-jaaeng;explain officially;เอ็กซ์-เพลน;📄
ขั้น|ตอน;khân-dtaawn;step;สเทพ;🪜
ตอบ|กลับ;dtàawp-glàp;reply;รี-พลาย;↩️
จัด|ส่ง;jàt-sòng;deliver;เด-ลิ-เวอร์;📦
เสีย|หาย;sǐia-hǎai;damaged;แดม-มิจด์;💥
เต็ม|จำ|นวน;dtem-jam-nuuan;in full;อิน ฟูล;🧾
ฝ่าย;fàai;department / side;ดี-พาร์ท-เมินท์;🏢
คู่|มือ;khûu-muue;instructions;อิน-สทรัค-ชันซ์;📘
แจ้ง;jâaeng;inform;อิน-ฟอร์ม;📢
ขอ|แสดง|ความ|นับ|ถือ;khǎaw-sà-daaeng-khwaam-náp-thǔue;yours faithfully;ยัวร์ส เฟธ-ฟูล-ลี;🖋️;ขอ|สะ|แดง|ความ|นับ|ถือ
รูป|ถ่าย;rûup-thàai;photograph;โฟ-โท-กราฟ;🖼️`, `
ดิฉัน เขียน มา เพื่อ ร้องเรียน เรื่อง บริการ;I am writing to complain about the service
หน้าจอ โทรศัพท์ เสียหาย ตั้งแต่ วัน แรก;The phone screen has been damaged since the first day
ผม ทำ ตาม คู่มือ ทุก ขั้นตอน แล้ว;I have followed every step of the instructions
ฝ่าย บริการ ยัง ไม่ ตอบกลับ;The service department has not replied yet
กรุณา คืนเงิน เต็มจำนวน;Please give the money back in full
ขอ ให้ ท่าน ชี้แจง ด้วย;Please explain what happened
เนื่องจาก ฝน ตก หนัก เรา จัดส่ง ไม่ ได้;Due to heavy rain, we cannot deliver
เรา จะ แจ้ง ท่าน ทาง อีเมล;We will inform you by email
จดหมาย จบ ด้วย คำ ว่า ขอแสดงความนับถือ;At the end of the letter you write yours faithfully`, `
f;ฝ่าย บริการ ลูกค้า ค่ะ;Customer service
m;ผม ต้องการ ร้องเรียน ครับ ทีวี มา ถึง แล้ว เสียหาย;I want to make a complaint. My TV arrived damaged
f;ขอโทษ ด้วย ค่ะ จัดส่ง วัน ไหน คะ;I am sorry. What day was it delivered?
m;วันศุกร์ ครับ ผม ส่ง อีเมล แล้ว ไม่ มี ใคร ตอบกลับ;On Friday. I sent an email, but nobody replied
f;ท่าน ต้องการ อัน ใหม่ หรือ ให้ คืนเงิน คะ;Would you like a new one or your money back?
m;คืนเงิน เต็มจำนวน ครับ;My money back in full, please`, `
m;คุณ เขียน อีเมล ถึง ผู้จัดการ หรือ ยัง;Have you written to the manager yet?
f;เขียน แล้ว แต่ กลัว ว่า ไม่ สุภาพ;Yes, but I am afraid that it isn't polite
m;เริ่ม ยังไง;How does it start?
f;ดิฉัน เขียน มา เพื่อ แจ้ง ปัญหา;I am writing to inform you of a problem
m;ดี ขั้นตอน ต่อไป คือ บอก ว่า ต้องการ อะไร;Good. The next step is to say what you want
f;แล้ว จบ ด้วย ขอแสดงความนับถือ;And then finish with yours faithfully`);
  more.letter5 = `
คู่มือ นี้ อ่าน ยาก เกินไป;These instructions are too hard to read
บริษัท คืนเงิน ให้ ลูกค้า ทุกคน;The company gave the money back to every customer
ขอ ชี้แจง ว่า เรา ทำ ทุก ขั้นตอน แล้ว;Let me explain that we have taken every step
ผม ผิดหวัง กับ บริการ ของ ท่าน;I am disappointed with your service
ดิฉัน ส่ง รูปถ่าย หน้าจอ มา ด้วย;I have attached a photograph of the screen
รูปถ่าย ทั้งสอง แสดง ว่า ของ เสียหาย;Both photographs show that it was damaged`;

  theme("story5", ["Telling a longer story", "เล่าเรื่องที่ยาวขึ้น"], "🕯️", ["I can tell and follow a longer story with memories, surprises and a turning point.", "ฉันเล่าและอ่านเรื่องยาวที่มีความทรงจำ ความประหลาดใจ และจุดเปลี่ยนได้"], `
ความ|ทรง|จำ;khwaam-song-jam;memory;เม-เมอ-รี;🧠
ความ|เงียบ;khwaam-ngîiap;silence;ไซ-เลินซ์;🤫
บัง|เอิญ;bang-ooen;by chance;บาย แชนซ์;🎲
โชค|ดี;chôok-dii;lucky;ลัค-คี;🍀
ปรา|กฏ|ว่า;bpraa-gòt-wâa;it turned out that;อิท เทิร์นด์ เอาท์;🎬;ปรา|กด|ว่า
หาย|ไป;hǎai-bpai;disappear;ดิส-แอพ-เพียร์;🫥
ตะ|โกน;dtà-goon;shout;เชาท์;📢
จน|กระ|ทั่ง;jon-grà-thâng;until (at last);อัน-ทิล;⌛
หัน|หลัง;hǎn-lǎng;turn one's back;เทิร์น แบค;🔙
หมุน;mǔn;turn round;เทิร์น ราวน์ด;🔄
ลิ้น|ชัก;lín-chák;drawer;ดรอร์;🗄️
จด;jòt;write down;ไรท์ ดาวน์;✍️
อัด|เสียง;àt-sǐiang;record (sound);เร-คอร์ด;🎙️
รุ่น;rûn;generation / model;เจน-เนอ-เร-ชัน;👵
โยน;yoon;throw;โธรว์;🤾
เทป;théep;tape;เทพ;📼;เท้บ`, `
ผม เจอ รูป เก่า ใน ลิ้นชัก โดย บังเอิญ;I found an old photo in a drawer by chance
รูป นั้น ทำให้ ความทรงจำ กลับ มา;The photo brought back memories
ปรากฏว่า เขา อยู่ ซอย เดียว กับ เรา;It turned out that he lived on the same street as us
แล้ว ก็ มี แต่ ความเงียบ;And then there was only silence
เธอ ตะโกน จนกระทั่ง มี คน ได้ยิน;She shouted until somebody heard her
โชคดี ที่ ไม่ มี ใคร เจ็บ;Luckily nobody was hurt
แมว หายไป สาม วัน แล้ว กลับ มา ตัว เปียก;The cat disappeared for three days and came back wet
ฉัน จด ทุกอย่าง ที่ ยาย เล่า;I wrote down everything my grandmother told me
เขา อัดเสียง เด็ก เด็ก ร้องเพลง;He recorded the children singing`, `
f;คุณ เจอ ภรรยา ได้ ยังไง;How did you meet your wife?
m;โดย บังเอิญ ครับ เรา ขึ้น รถไฟ ผิด ทั้งสอง คน;By chance. We both got on the wrong train
f;แล้ว ใคร พูด ก่อน;So who spoke first?
m;ตอนแรก มี แต่ ความเงียบ ปรากฏว่า เรา ลง สถานี เดียว กัน;At first there was only silence. It turned out that we got off at the same station
f;โชคดี มาก;How lucky!
m;ครับ ผม ยัง เก็บ ตั๋ว ไว้ ใน ลิ้นชัก;Yes. I still keep the ticket in a drawer`, `
m;ยาย ของ ฉัน เล่า เรื่อง เก่ง มาก;My grandmother tells stories very well
f;คุณ เคย อัดเสียง ยาย ไหม;Have you ever recorded her?
m;เคย ครับ ตอนนี้ คน รุ่น หลัง ฟัง ได้;Yes. Now the next generation can listen
f;เรื่อง ไหน ดี ที่สุด;Which story is the best?
m;เรื่อง ช้าง ที่ หายไป จนกระทั่ง มี คน ร้องเพลง;The one about an elephant that disappeared until somebody sang
f;ฉัน อยาก จด เรื่อง นั้น ไว้;I would like to write that one down`);
  more.story5 = `
เขา หันหลัง แล้ว เดิน ออก ไป;He turned his back and walked away
หมุน กุญแจ สอง รอบ;Turn the key around twice
ความทรงจำ ของ คน รุ่น ปู่ มี คุณค่า;The memories of our grandparents' generation have value
โชคดี ที่ ฉัน จด หมายเลข ไว้;Luckily I had written down the number
เธอ หันหลัง แล้ว ตะโกน ว่า ไม่;She turned her back and shouted no
เขา หมุน ตัว แล้ว โยน หมวก;He turned around and threw his hat
ยาย เก็บ เทป เก่า ไว้ ใน ลิ้นชัก;Grandma keeps the old tapes in a drawer
เด็ก โยน หิน ลง ใน บ่อน้ำ;The child threw a stone into the pond
ฉัน ฟัง เทป นั้น จนกระทั่ง หลับ;I listened to that tape until I fell asleep`;

  theme("health5", ["Health, risk and rest", "สุขภาพ ความเสี่ยง และการพักผ่อน"], "🩺", ["I can follow a talk about health and explain risks and advice.", "ฉันฟังเรื่องสุขภาพเข้าใจ และอธิบายความเสี่ยงกับคำแนะนำได้"], `
ผ่า|ตัด;phàa-dtàt;operate on;ออพ-เพอ-เรท;🏥
ความ|เสี่ยง;khwaam-sìiang;risk;ริสค์;⚠️
ความ|เจ็บ|ป่วย;khwaam-jèp-bpùuai;illness;อิล-เนส;🤒
แตะ;dtàe;touch;ทัช;👆
คน|ไข้;khon-khâi;patient (in a hospital);เพ-เชินท์;🛌
เคลื่อน|ไหว;khlûuean-wǎi;move about;มูฟ อะ-เบาท์;🤸
ความ|เบื่อ;khwaam-bùuea;boredom;บอร์-เดิม;🥱
เวลา|ว่าง;wee-laa-wâang;free time;ฟรี ไทม์;🛋️;เว|ลา|ว่าง
ใช้|เวลา;chái-wee-laa;spend time;สเพนด์ ไทม์;⏳;ใช้|เว|ลา
ความ|กัง|วล;khwaam-gang-won;worry;เวอร์-รี;😟;ความ|กัง|วน
เงียบ|สนิท;ngîiap-sà-nìt;completely silent;คอม-พลีท-ลี ไซ-เลินท์;🔇;เงียบ|สะ|หนิด
น้ำ|หอม;nám-hǎawm;perfume;เพอร์-ฟิวม์;🌸;น้าม|หอม
คำ|แนะ|นำ;kham-náe-nam;advice;แอด-ไวซ์;🧭
ดู|แล|ตัว|เอง;duu-laae-dtuua-eeng;take care of oneself;เทค แคร์;🧘
ตั้ง|ใจ|ฟัง;dtâng-jai-fang;pay attention;เพย์ แอท-เทน-ชัน;👂
สม|บูรณ์;sǒm-buun;complete;คอม-พลีท;✅;สม|บูน
รัก|ษา;rák-sǎa;treat (an illness);ทรีท;💊;รัก|สา`, `
หมอ อธิบาย ความเสี่ยง ก่อน ผ่าตัด;The doctor explained the risks before the operation
คนไข้ ยัง แตะ แขน ไม่ ได้;The patient still can't touch his arm
เสียงรบกวน เพิ่ม ความเสี่ยง ของ ความเจ็บป่วย;Noise increases the risk of illness
ค่อย ค่อย เคลื่อนไหว อย่า รีบ;Move slowly. Don't hurry
คุณ ใช้เวลา ว่าง ยังไง;How do you spend your free time?
ความเบื่อ มี ประโยชน์ เหมือน กัน;Boredom is useful too
คืน นั้น บ้าน เงียบสนิท;The house was completely silent that night
อย่า ใส่ น้ำหอม เวลา ไป หา ผึ้ง;Don't wear perfume when you visit the bees
ตั้งใจฟัง คำแนะนำ ของ หมอ;Pay attention to the doctor's advice`, `
f;หมอ บอก ว่า ต้อง ผ่าตัด เข่า;The doctor says I need an operation on my knee
m;มี ความเสี่ยง ไหม ครับ;Are there any risks?
f;มี บ้าง แต่ น้อย มาก ค่ะ;Some, but very few
m;หลัง ผ่าตัด เคลื่อนไหว ได้ เลย ไหม;Can you move about right after the operation?
f;ได้ ค่ะ แต่ ต้อง ทำ ตาม คำแนะนำ;Yes, but I have to follow the advice
m;ดูแลตัวเอง ด้วย นะ ครับ;Take care of yourself`, `
m;เวลาว่าง ของ เด็ก สมัย นี้ เต็ม ไป หมด;Children have no free time left these days
f;พ่อแม่ กลัว ความเบื่อ ค่ะ;Their parents are afraid of boredom
m;แต่ ความเบื่อ ทำให้ เด็ก คิด เอง;But boredom makes children think for themselves
f;ฉัน เห็นด้วย ค่ะ เรา ก็ ควร พัก บ้าง;I agree. We should rest sometimes too
m;คุณ ใช้เวลา กับ โทรศัพท์ วัน ละ กี่ ชั่วโมง;How many hours a day do you spend on your phone?
f;มาก เกินไป ค่ะ ฉัน สารภาพ;Too many, I confess`);
  more.health5 = `
ระบบ นี้ ช่วย ลด ความกังวล ของ คนไข้;This system reduces patients' worry
หมอฟัน ให้ คำแนะนำ เรื่อง ชีส;The dentist gave some advice about cheese
คน ที่ เกษียณ แล้ว มี เวลาว่าง มาก ขึ้น;People who have retired have more free time
อย่า แตะ หน้าจอ ถ้า มือ เปียก;Don't touch the screen if your hands are wet
ดูแลตัวเอง ด้วย การ พักผ่อน;Take care of yourself by resting
ความกังวล อาจ นำไปสู่ ความเจ็บป่วย;Worry may lead to illness
ห้อง เงียบสนิท มี แค่ กลิ่น น้ำหอม;The room was completely silent. There was only the smell of perfume
ถ้า ตั้งใจฟัง คุณ จะ ได้ยิน เสียง หัวใจ;If you pay attention, you will hear your heart
หมอ รักษา ความเจ็บป่วย ไม่ ใช่ แค่ อาการ;Doctors treat the illness, not only the symptoms
เขา ยัง ไม่ แข็งแรง สมบูรณ์;He is not completely well yet
ระบบ สมบูรณ์ แล้ว;The system is complete
โรค นี้ รักษา ได้;This disease can be treated`;

  theme("links5", ["Words that shape an argument", "คำที่ทำให้ประโยคซับซ้อน"], "🧵", ["I can link long ideas with unless, as if, hardly, not only and therefore.", "ฉันเชื่อมความคิดยาว ๆ ด้วยคำอย่าง unless, as if, hardly, not only และ therefore ได้"], `
เว้น|แต่;wén-dtàae;unless;อัน-เลส;🚧
ราว|กับ;raao-gàp;as if;แอส อิฟ;🎭
แทบ;thâaep;hardly / almost;ฮาร์ด-ลี;🤏
ไม่|เพียง|แต่;mâi-phiiang-dtàae;not only;น็อท โอน-ลี;➕
เพราะ|ฉะ|นั้น;phráw-chà-nán;therefore;แดร์-ฟอร์;➡️
ทั้ง|ที่;tháng-thîi;in spite of the fact that;อิน สไปท์ ออฟ;🌧️
อย่าง|ไร|ก็|ตาม;yàang-rai-gâaw-dtaam;however;ฮาว-เอฟ-เวอร์;↪️;อย่าง|ไร|ก้อ|ตาม
ที|ละ;thii-lá;one at a time;วัน แอท อะ ไทม์;🔢
ดัง|นี้;dang-níi;as follows;แอส ฟอล-โลวซ์;📋
โดย|ทั่ว|ไป;dooi-thûua-bpai;in general;อิน เจ-เนอ-รัล;🌐
มัก|จะ;mák-jà;tend to;เทนด์ ทู;📊
ผู้|อื่น;phûu-ùuen;others (formal);อา-เธอร์ส;👥
น่า|แปลก|ใจ;nâa-bplàaek-jai;surprising;เซอร์-ไพร-ซิง;😲
น่า|กลัว;nâa-gluua;frightening;ไฟรท์-เทิน-นิง;👻
ข้อ;khâaw;point (in a list);พอยท์;📌`, `
เรา จะ ไป เว้นแต่ ฝน จะ ตก;We will go unless it rains
เขา ยิ้ม ราวกับ ไม่ มี ปัญหา;He smiled as if there were no problem
ฉัน แทบ ไม่ มี เวลาว่าง;I have hardly any free time
อาหาร ไม่เพียงแต่ ถูก แต่ ยัง อร่อย ด้วย;The food is not only cheap but also delicious
เสียงดัง มาก เพราะฉะนั้น เรา จึง ย้าย บ้าน;It was very noisy, and therefore we moved
เขา มา ทำงาน ทั้งที่ ไม่ สบาย;He came to work in spite of being ill
แม้ว่า จะ เหนื่อย เธอ ก็ ยัง ยิ้ม;Although she was tired, she was still smiling
น้ำ กลายเป็น สีน้ำเงิน;The water became blue
คน มักจะ จำ เรื่อง ที่ น่ากลัว;People tend to remember frightening things`, `
f;แม้ว่า ห้อง จะ เล็ก ฉัน ก็ ชอบ ที่นี่;Although the room is small, I like it here
m;ผม ก็ เหมือน กัน อย่างไรก็ตาม ค่าเช่า แพง ขึ้น;Me too. However, the rent has gone up
f;คุณ จะ ย้าย ไหม;Are you going to move?
m;คง ไม่ เว้นแต่ จะ เจอ ที่ ดีกว่า;Probably not, unless I find a better place
f;น่าแปลกใจ นะ ที่ ราคา ไม่ ลด ลง;It is surprising that prices don't go down
m;ใช่ ผม แทบ ไม่ มี เงิน เหลือ;Yes. I have hardly any money left`, `
m;คน ใน เมือง ใหญ่ กลายเป็น คน ใจร้อน ไหม;Do people in big cities become impatient?
f;โดยทั่วไป ก็ ใช่ แต่ ไม่ ทุกคน;In general, yes, but not everybody
m;ผม คิด ว่า ไม่เพียงแต่ ใจร้อน แต่ ยัง เหงา ด้วย;I think they are not only impatient but also lonely
f;ทั้งที่ อยู่ กับ คน เยอะ;In spite of living with so many people
m;เพราะฉะนั้น เรา ควร คุย กับ ผู้อื่น มาก ขึ้น;Therefore we should talk to other people more
f;ฉัน จะ เริ่ม ทีละ คน ค่ะ;I will start with one at a time`);
  more.links5 = `
ขั้นตอน มี ดังนี้;The steps are as follows
โดยทั่วไป ผู้อื่น ไม่ เห็น ข้อผิดพลาด ของเรา;In general, other people don't notice our mistakes
ราคา ลด ลง น่าแปลกใจ มาก;Prices have gone down. It is very surprising
เขา เล่า ราวกับ อยู่ ที่นั่น;He tells it as if he had been there
อ่าน ทีละ ประโยค;Read one sentence at a time
เหตุผล ของ ฉัน มี ดังนี้;My reasons are as follows
เขา ให้ เหตุผล สาม ข้อ;He gave three reasons, point by point
ข้อ แรก สำคัญ ที่สุด;The first point is the most important`;
})(typeof window !== "undefined" ? window : globalThis);
