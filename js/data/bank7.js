/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A fifth round, chosen by frequency: everyday words from the thousand most common in Thai (Thai National Corpus and
 * Thai Textbook Corpus counts, by way of PyThaiNLP) that the course did not teach yet. Five themes for A2, five for
 * B1. Formats are described in bank4.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Thai here. */
(function (g) {
  "use strict";
  const theme = g.addTheme;

  /* ── A2 ── */
  theme("now2", ["Now, soon and always", "ตอนนี้ เร็ว ๆ นี้ และเสมอ"], "⏳", ["I can say how often, how long and when things happen.", "ฉันบอกได้ว่าสิ่งต่าง ๆ เกิดบ่อยแค่ไหนและเมื่อไหร่"], `
ตอน|นี้;dtaawn-níi;now;นาว;⏱️
เพิ่ง;phôeng;just (a moment ago);จัสท์
เกือบ;gùueap;almost;ออล-โมสท์
ประ|มาณ;bprà-maan;about / approximately;อะ-เบาท์
เสมอ;sà-mǒoe;always;ออล-เวย์ส;♾️;สะ|เหมอ
ทัน|ที;than-thii;right away;ไรท์ อะ-เวย์;⚡
พร้อม;phráawm;ready;เรด-ดี;✅
ต่อ|ไป;dtàaw-bpai;next / from now on;เนกซ์ท์;⏭️
ตลอด;dtà-làawt;all the time;ออล เดอะ ไทม์;🔁;ตะ|หลอด
อนาคต;à-naa-khót;future;ฟิว-เจอร์;🔮;อะ|นา|คด
อดีต;à-dìit;past;แพสท์;📜;อะ|ดีด
ปัจจุบัน;bpàt-jù-ban;present day;เพรส-เซินท์ เดย์;;ปัด|จุ|บัน
วัน|ที่;wan-thîi;date;เดท;📆
ช่วง;chûuang;period (of time);เพีย-เรียด
กลาง|วัน;glaang-wan;daytime;เดย์-ไทม์;🌞
รอบ;râawp;round / showing;ราวด์;🔄
สมัย;sà-mǎi;era;เอีย-รา;🏺;สะ|ไหม
ทัน;than;in time;อิน ไทม์;🏁
เลื่อน;lûuean;postpone;โพสท์-โพน;📅`, `
ตอนนี้ กี่ โมง แล้ว;What time is it now?
ผม เพิ่ง ตื่น;I just woke up
เธอ มา สาย เสมอ;She always comes late
อาหาร เกือบ เสร็จ แล้ว;The food is almost ready
รอ ประมาณ สิบ นาที;Wait about ten minutes
คุณ พร้อม หรือ ยัง;Are you ready yet?
เรา ไป ไม่ ทัน รถไฟ;We did not make it in time for the train
ใน อนาคต ฉัน อยาก เป็น หมอ;In the future I want to be a doctor
เลื่อน ประชุม เป็น พรุ่งนี้;Postpone the meeting to tomorrow`, `
f;ตอนนี้ คุณ อยู่ ที่ไหน คะ;Where are you now?
m;ผม เพิ่ง ออก จาก บ้าน ครับ;I just left home
f;หนัง จะ เริ่ม แล้ว ค่ะ;The movie is about to start
m;ไป ไม่ ทัน แน่;I will not make it in time
f;เรา ดู รอบ ต่อไป ได้ ค่ะ;We can watch the next showing
m;ดี ครับ อีก ประมาณ ยี่สิบ นาที ผม ถึง;Good. I will be there in about twenty minutes`, `
m;วันนี้ วันที่ เท่าไหร่ ครับ;What is the date today?
f;วันที่ สิบ ค่ะ;The tenth
m;เรา ประชุม วันนี้ ใช่ ไหม ครับ;We have a meeting today, right?
f;เลื่อน เป็น วันศุกร์ แล้ว ค่ะ;It has been postponed to Friday
m;งาน เกือบ เสร็จ แล้ว ครับ;The work is almost finished
f;ดี ค่ะ มี เวลา อีก สอง วัน;Good. You have two more days`);

  theme("doing", ["Things people do", "กริยาที่ใช้ทุกวัน"], "🤲", ["I can describe what someone is doing, from laughing to cutting a cake.", "ฉันบอกได้ว่าคนอื่นกำลังทำอะไร"], `
มอง;maawng;look at;ลุค แอท;👀
จับ;jàp;catch / hold;แคทช์;🤝
ยืน;yuuen;stand;สแตนด์;🧍
หัว|เราะ;hǔua-ráw;laugh;ลาฟ;😂
ร้อง|ไห้;ráawng-hâai;cry;คราย;😭
หลับ;làp;fall asleep;ฟอลล์ อะ-สลีพ;😴
ฝัน;fǎn;dream;ดรีม;💭
ดึง;dueng;pull;พูลล์;🪢
ผลัก;phlàk;push;พุช;👐
ตัด;dtàt;cut;คัท;✂️
ผูก;phùuk;tie;ไท;🎀
ปล่อย;bplàwy;let go;เล็ท โก;🕊️
หยิบ;yìp;pick up;พิค อัพ
ตี;dtii;hit;ฮิท;🥁
ลุก;lúk;get up;เก็ท อัพ
พยายาม;phá-yaa-yaam;try hard;ทราย ฮาร์ด;💪;พะ|ยา|ยาม
เตรียม;dtriiam;prepare;พรี-แพร์;🧺
สอน;sǎawn;teach;ทีช;👩‍🏫
แบ่ง;bàeng;share / divide;แชร์;🍕
รีบ;rîip;hurry;เฮอร์-รี;🏃
ซ่อน;sâawn;hide;ไฮด์;🙈
หาง;hǎang;tail;เทล;🐕
ลูก|โป่ง;lûuk-bpòong;balloon;บัล-ลูน;🎈
เค้ก;khéek;cake;เคค;🎂`, `
เด็ก กำลัง ร้องไห้;The child is crying
อย่า หัวเราะ ฉัน;Do not laugh at me
ผม หลับ ใน รถเมล์;I fell asleep on the bus
เมื่อ คืน ฉัน ฝัน แปลก;Last night I had a strange dream
แม่ สอน ผม ทำอาหาร;My mother taught me to cook
แบ่ง ขนม ให้ น้อง ด้วย;Share the snack with your younger sibling
เรา ต้อง รีบ;We have to hurry
ผลัก ประตู ไม่ ใช่ ดึง;Push the door, do not pull it
เขา ยืน อยู่ หน้า ร้าน;He is standing in front of the store`, `
f;ทำไม น้อง ร้องไห้ คะ;Why is the little one crying?
m;แมว หนี ไป ครับ;The cat ran away
f;มอง ใต้ โต๊ะ หรือ ยัง คะ;Have you looked under the table yet?
m;เจอ แล้ว มัน ซ่อน อยู่ ที่นั่น;Found it. It is hiding there
f;อย่า ดึง หาง มัน นะ คะ;Do not pull its tail
m;ครับ ผม จะ จับ ช้าช้า;Okay. I will pick it up slowly`, `
m;เรา ต้อง เตรียม อะไร บ้าง ครับ;What do we have to prepare?
f;ผูก ลูกโป่ง แล้ว ตัด เค้ก ค่ะ;Tie the balloons, then cut the cake
m;ผม จะ ผูก ลูกโป่ง ครับ;I will tie the balloons
f;รีบ นะ คะ เพื่อน จะ มา แล้ว;Hurry. Our friends are about to arrive
m;ใคร จะ แบ่ง เค้ก ครับ;Who will share out the cake?
f;ฉัน เอง ค่ะ;I will`);

  theme("describe3", ["More ways to describe", "คำบรรยายเพิ่มเติม"], "📐", ["I can say whether something is wide, dry, dark, fragrant or fake.", "ฉันบอกลักษณะของสิ่งของได้ละเอียดขึ้น"], `
กว้าง;gwâang;wide;ไวด์;↔️
แคบ;khâaep;narrow;แนร์-โรว์
หนา;nǎa;thick;ธิค;📚
เบา;bao;light (not heavy);ไลท์;🪶
แข็ง;khǎeng;hard (to the touch);ฮาร์ด;🧱
นุ่ม;nûm;soft;ซอฟท์;🧸
แห้ง;hâaeng;dry;ดราย;🏜️
เต็ม;dtem;full (no space);ฟุลล์
มืด;mûuet;dark;ดาร์ค;🌑
สว่าง;sà-wàang;bright;ไบรท์;💡;สะ|หว่าง
ต่ำ;dtàm;low;โลว์;⬇️
หอม;hǎawm;fragrant;เฟร-เกรินท์;🌸
เหม็น;měn;smelly;สเมล-ลี;🦨
กลม;glom;round (shape);ราวด์;⚪
สี่|เหลี่ยม;sìi-lìiam;square;สแควร์;🟦
แน่น;nâen;tight / packed;ไททฺ
ชัด;chát;clear (easy to see);เคลียร์;🔎
แท้;tháae;genuine;เจน-ยู-อิน;💎
ปลอม;bplaawm;fake;เฟค;🎭
ลำ|บาก;lam-bàak;difficult (life);ดิฟ-ฟิ-คัลท์`, `
ถนน นี้ แคบ มาก;This street is very narrow
กระเป๋า ใบ นี้ เบา;This bag is light
ผ้า ยัง ไม่ แห้ง;The clothes are not dry yet
ข้างนอก มืด แล้ว;It is dark outside already
ดอกไม้ หอม มาก;The flowers are very fragrant
รถเมล์ เต็ม แล้ว;The bus is full already
ขยะ เหม็น;The trash is smelly
แหวน นี้ แท้ หรือ ปลอม;Is this ring genuine or fake?
ห้อง นี้ สว่าง และ กว้าง;This room is bright and spacious`, `
m;เตียง นี้ เป็น อย่างไร ครับ;How is this bed?
f;แข็ง ไป หน่อย ค่ะ;It is a little too hard
m;แล้ว เตียง นั้น ล่ะ ครับ;And how about that bed?
f;นุ่ม ดี ค่ะ แต่ แพง;Nice and soft, but expensive
m;ห้อง เรา แคบ ด้วย ครับ;Our room is narrow too
f;เอา เตียง เล็ก ดีกว่า ค่ะ;A small bed is better`, `
f;กระเป๋า นี้ แท้ ไหม คะ;Is this bag genuine?
m;แท้ ครับ;Yes, it is
f;ทำไม ราคา ต่ำ มาก คะ;Why is the price so low?
m;เพราะ เป็น ของ เก่า ครับ;Because it is an old one
f;ชื่อ บน กระเป๋า ไม่ ชัด ค่ะ;The name on the bag is not clear
m;ขอ ดู หน่อย ครับ จริง ด้วย มัน ปลอม;Let me see. You are right, it is fake`);

  theme("feel2", ["Hopes and worries", "ความหวังและความกังวล"], "💭", ["I can talk about hope, stress, pride and what interests me.", "ฉันพูดถึงความหวัง ความเครียด และสิ่งที่สนใจได้"], `
ใจ;jai;heart / mind;ฮาร์ท;❤️
สน|ใจ;sǒn-jai;be interested in;บี อิน-ทรัส-เตด อิน;🧐
ตื่น|เต้น;dtùuen-dtên;excited;เอ็ก-ไซ-เตด;🤩
เศร้า;sâo;sad;แซด;😢;เส้า
เหงา;ngǎo;lonely;โลน-ลี;🥺
สง|สัย;sǒng-sǎi;wonder / suspect;วัน-เดอร์;🤔
หวัง;wǎng;hope;โฮพ;🌈
ตั้ง|ใจ;dtâng-jai;intend / do with care;อิน-เทนด์;🎯
พอ|ใจ;phaaw-jai;satisfied;แซท-ทิส-ฟายด์;😌
เป็น|ห่วง;bpen-hùuang;be worried about;บี เวอร์-รีด อะ-เบาท์;😟
เกลียด;glìiat;hate;เฮท;😡
ชวน;chuuan;invite along;อิน-ไวท์ อะ-ลอง;🙋
สง|สาร;sǒng-sǎan;feel sorry for;ฟีล ซอ-รี ฟอร์
ต้อง|การ;dtâwng-gaan;need;นีด
ความ|รู้|สึก;khwaam-rúu-sùek;feeling;ฟีล-ลิง;💗
ภูมิใจ;phuum-jai;proud;พราวด์;🏅;พูม|ใจ
เครียด;khrîiat;stressed;สเตรสท์;😣
อาย;aai;embarrassed;เอ็ม-แบร์-รัสท์;😳
เดา;dao;guess;เกส;🎲
กัง|วล;gang-won;anxious;แองค์-เชิส;😰;กัง|วน`, `
ผม สนใจ ประเพณี ไทย;I am interested in Thai traditions
เด็ก ตื่นเต้น มาก;The children are very excited
อย่า เครียด;Do not be stressed
พ่อ ภูมิใจ ใน ตัว คุณ;Dad is proud of you
ฉัน หวัง ว่า ฝน จะ ไม่ ตก;I hope it will not rain
แม่ เป็นห่วง คุณ;Mom is worried about you
คุณ ต้องการ อะไร;What do you need?
ฉัน เหงา ตอน กลางคืน;I am lonely at night
ลอง เดา ราคา;Try to guess the price`, `
m;คุณ ดู เครียด ครับ;You look stressed
f;ค่ะ พรุ่งนี้ มี ข้อสอบ;Yes. There is an exam tomorrow
m;คุณ เรียน เก่ง อย่า กังวล ครับ;You are a good student. Do not be anxious
f;ฉัน หวัง ว่า จะ ทำ ได้ ค่ะ;I hope I can do it
m;ทำ ได้ แน่ พ่อแม่ จะ ภูมิใจ ครับ;You surely can. Your parents will be proud
f;ขอบคุณ ค่ะ รู้สึก ดี ขึ้น;Thank you. I feel better`, `
f;เพื่อน ชวน ฉัน ไป ทะเล ค่ะ;A friend invited me to go to the beach
m;คุณ สนใจ ไหม ครับ;Are you interested?
f;สนใจ ค่ะ แต่ เป็นห่วง แมว;Yes, but I am worried about my cat
m;ผม ดู แมว ให้ ได้ ครับ;I can watch your cat for you
f;จริง หรือ คะ ดีใจ มาก;Really? I am so glad
m;ไป เที่ยว ให้ สนุก ครับ;Go and have fun`);

  theme("help2", ["Agreeing and helping", "ตกลงและช่วยเหลือ"], "🤝", ["I can agree, refuse politely, make an appointment and ask how something is done.", "ฉันตกลง ปฏิเสธอย่างสุภาพ และนัดหมายได้"], `
ตก|ลง;dtòk-long;agree / okay;อะ-กรี;👌
แน่|นอน;nâae-naawn;of course;ออฟ คอร์ส;💯
อนุญาต;à-nú-yâat;allow;อะ-เลา;🟢;อะ|นุ|ยาด
ห้าม;hâam;forbidden;ฟอร์-บิด-เดิน;🚫
จำ|เป็น;jam-bpen;necessary;เนส-ซิส-แซ-รี;❗
สามารถ;sǎa-mâat;be able to;บี เอ-เบิล ทู;;สา|มาด
ปฏิเสธ;bpà-dtì-sèet;refuse;รี-ฟิวส์;🙅;ปะ|ติ|เสด
เตือน;dtuuean;remind / warn;รี-ไมนด์;🔔
นัด;nát;appointment;อะ-พอยท์-เมินท์;🗓️
ติด|ต่อ;dtìt-dtàaw;contact;คอน-แทคท์;📇
ปรึกษา;bprùek-sǎa;ask for advice;อาสค์ ฟอร์ แอด-ไวซ์;🗣️;ปรึก|สา
ดู|แล;duu-laae;take care of;เทค แคร์ ออฟ;🤱
โอ|กาส;oo-gàat;chance / opportunity;ชานซ์;🍀
วิธี;wí-thii;way to do something;เวย์ ทู ดู ซัม-ธิง;🧭;วิ|ที
คำ|ถาม;kham-thǎam;question;เควส-ชัน;❓
คำ|ตอบ;kham-dtàawp;answer (reply);แอน-เซอร์;💬
สำเร็จ;sǎm-rèt;succeed;ซัค-ซีด;🏆;สำ|เหร็ด
ทำ|ตาม;tham-dtaam;follow (instructions);ฟอล-โลว์
คน|อื่น;khon-ùuen;other people;อา-เธอร์ พี-เพิล;👥
ทุก|คน;thúk-khon;everyone;เอ-ฟรี-วัน;🧑‍🤝‍🧑
มัน;man;it;อิท
แน่;nâae;surely;ชัวร์-ลี
กรุณา;gà-rú-naa;please (formal);พลีส;;กะ|รุ|นา`, `
ห้าม จอด รถ ที่นี่;No parking here
แน่นอน ผม จะ ช่วย คุณ;Of course I will help you
คุณ มี คำถาม ไหม;Do you have any questions?
ผม มี นัด กับ หมอ;I have an appointment with the doctor
ช่วย เตือน ฉัน ด้วย;Please remind me
ใคร ดูแล เด็ก;Who takes care of the children?
มัน ไม่ จำเป็น;It is not necessary
ผม ไม่ รู้ คำตอบ;I do not know the answer
ทุกคน ตกลง แล้ว;Everyone has agreed`, `
f;พรุ่งนี้ ไป กิน ข้าว กัน ไหม คะ;Would you like to go eat together tomorrow?
m;ตกลง ครับ กี่ โมง;Okay. What time?
f;หก โมง เย็น ได้ ไหม คะ;Is six in the evening all right?
m;ผม มี นัด ตอน ห้า โมง ครับ;I have an appointment at five
f;หนึ่ง ทุ่ม ดีกว่า ไหม คะ;Is seven better?
m;แน่นอน ครับ;Of course`, `
m;ขอ ถ่ายรูป ใน นี้ ได้ ไหม ครับ;May I take pictures in here?
f;ขอโทษ ค่ะ ห้าม ถ่ายรูป;Sorry, taking pictures is not allowed
m;ผม ต้อง ถอด รองเท้า ไหม ครับ;Do I have to take off my shoes?
f;ค่ะ จำเป็น ค่ะ;Yes, it is necessary
m;ผม มี คำถาม อีก ครับ;I have another question
f;เชิญ ถาม ได้ ค่ะ;Please go ahead and ask`);

  /* ── B1 ── */
  theme("society", ["People and society", "ผู้คนและสังคม"], "🏛️", ["I can talk about family, religion, law and life in a community.", "ฉันพูดถึงครอบครัว ศาสนา กฎหมาย และชุมชนได้"], `
ชีวิต;chii-wít;life;ไลฟ์;🌱;ชี|วิด
สัง|คม;sǎng-khom;society;โซ-ไซ-อิ-ที;🏙️
ผู้|ใหญ่;phûu-yài;adult;อะ-ดัลท์;🧑
พ่อ|แม่;phâaw-mâae;parents;แพ-เรินทฺส;👨‍👩‍👧
ญาติ;yâat;relative;เร-ลา-ทิฟ;👪;ยาด
ตาย;dtaai;die;ดาย
ศาสนา;sàat-sà-nǎa;religion;รี-ลิ-เจิน;🙏;สาด|สะ|หนา
วัฒนธรรม;wát-thá-ná-tham;culture;คัล-เจอร์;🎎;วัด|ทะ|นะ|ทำ
รัฐบาล;rát-thà-baan;government;กัฟ-เวิร์น-เมินท์;🏛️;รัด|ถะ|บาน
กฎหมาย;gòt-mǎai;law;ลอว์;⚖️;กด|หมาย
กฎ;gòt;rule;รูล;📏;กด
จังหวัด;jang-wàt;province;พรอ-วินซ์;🗺️;จัง|หวัด
ชุม|ชน;chum-chon;community;คอม-มิว-นิ-ที;🏘️
ชาว|บ้าน;chaao-bâan;villager;วิล-ลิจ-เจอร์;👨‍🌾
สงคราม;sǒng-khraam;war;วอร์;🪖;สง|คราม
เศรษฐกิจ;sèet-thà-gìt;economy;อี-คอ-โน-มี;📈;เสด|ถะ|กิด
หน้า|ที่;nâa-thîi;duty;ดู-ที;📋
สิทธิ;sìt-thí;right (to do something);ไรท์;🗳️;สิด|ทิ
คน|แปลก|หน้า;khon-bplàaek-nâa;stranger;สเตรน-เจอร์;🕶️
ประชาชน;bprà-chaa-chon;the public;เดอะ พับ-ลิค;;ประ|ชา|ชน
นับ|ถือ;náp-thǔue;respect / believe in;รี-สเปคท์
พุทธ;phút;Buddhist;บุด-ดิสท์;🪷;พุด`, `
ชีวิต ใน เมือง ไม่ ง่าย;Life in the city is not easy
พ่อแม่ ของ ผม อยู่ จังหวัด อื่น;My parents live in another province
เรา ต้อง ทำตาม กฎหมาย;We must follow the law
ทุกคน มี สิทธิ พูด;Everyone has the right to speak
ผม สนใจ วัฒนธรรม ญี่ปุ่น;I am interested in Japanese culture
อย่า ไป กับ คนแปลกหน้า;Do not go with strangers
เศรษฐกิจ ปี นี้ ดี ขึ้น;The economy is better this year
ผู้ใหญ่ มี หน้าที่ ดูแล เด็ก;Adults have a duty to take care of children
ชาวบ้าน ช่วย กัน ทำความสะอาด วัด;The villagers cleaned the temple together`, `
f;พ่อแม่ คุณ อยู่ จังหวัด อะไร คะ;Which province do your parents live in?
m;เชียงใหม่ ครับ;Chiang Mai
f;ชีวิต ที่นั่น เป็น อย่างไร คะ;What is life like there?
m;เงียบ ครับ ชาวบ้าน รู้จัก กัน ทุกคน;Quiet. The villagers all know each other
f;คุณ อยาก กลับ ไป อยู่ ไหม คะ;Do you want to move back?
m;ใน อนาคต ครับ ตอนนี้ งาน อยู่ ที่นี่;In the future. For now my job is here`, `
m;คน ไทย นับถือ ศาสนา อะไร มาก ที่สุด ครับ;What religion do most Thai people follow?
f;ศาสนา พุทธ ค่ะ;Buddhism
m;เด็ก ต้อง เรียน เรื่อง นี้ ไหม ครับ;Do children have to study it?
f;เรียน ที่ โรงเรียน ค่ะ;They study it at school
m;น่าสนใจ มาก ครับ;Very interesting
f;วัฒนธรรม กับ ศาสนา อยู่ ด้วย กัน ค่ะ;Culture and religion go together`);

  theme("learn2", ["Knowledge and study", "ความรู้และการศึกษา"], "🎓", ["I can talk about school subjects, results, and what words mean.", "ฉันพูดถึงวิชาเรียน ผลสอบ และความหมายของคำได้"], `
การ|ศึก|ษา;gaan-sùek-sǎa;education;เอ็ด-ดู-เค-ชัน;🏫;กาน|สึก|สา
ความ|รู้;khwaam-rúu;knowledge;นอ-เล็จ;🧠
ความ|หมาย;khwaam-mǎai;meaning;มีน-นิง;💡
หมาย|ถึง;mǎai-thǔeng;mean (stand for);มีน
วิชา;wí-chaa;subject (at school);ซับ-เจกท์;📚;วิ|ชา
วิทยาศาสตร์;wít-thá-yaa-sàat;science;ไซ-เอินซ์;🔬;วิด|ทะ|ยา|สาด
ประวัติศาสตร์;bprà-wàt-dtì-sàat;history;ฮิส-ทอ-รี;🏺;ประ|หวัด|ติ|สาด
คณิตศาสตร์;khá-nít-dtà-sàat;math;แมธ;➗;คะ|นิด|ตะ|สาด
ศิลปะ;sǐn-lá-bpà;art;อาร์ท;🎨;สิน|ละ|ปะ
อาจารย์;aa-jaan;professor;โพร-เฟส-เซอร์;👨‍🏫;อา|จาน
นักศึกษา;nák-sùek-sǎa;college student;คอล-ลิจ สทู-เดินท์;🧑‍🎓;นัก|สึก|สา
ราย|งาน;raai-ngaan;report;รี-พอร์ท;📄
ข้อ|มูล;khâaw-muun;information;อิน-ฟอร์-เม-ชัน;ℹ️
โครง|การ;khroong-gaan;project;พรอ-เจกท์;🗂️
ประสบการณ์;bprà-sòp-gaan;experience;เอ็กซ์-เพีย-เรียนซ์;🧗;ประ|สบ|กาน
ประโยค;bprà-yòok;sentence;เซน-เทินซ์;✍️;ประ|โหยก
สอบ;sàawp;take an exam;เทค แอน เอ็ก-แซม;📝
ผล;phǒn;result;รี-ซัลท์;📊
ระ|ดับ;rá-dàp;level;เลฟ-เวิล;🪜
ตั้ง|แต่;dtâng-dtàae;since;ซินซ์`, `
คำ นี้ หมายถึง อะไร;What does this word mean?
ผม ไม่ เข้าใจ ความหมาย;I do not understand the meaning
วิชา ที่ ฉัน ชอบ คือ ศิลปะ;The subject I like is art
เขา เรียน ประวัติศาสตร์ ที่ มหาวิทยาลัย;He studies history at the university
ผล สอบ ออก แล้ว;The exam results are out
ฉัน ต้อง ส่ง รายงาน วันศุกร์;I have to turn in the report on Friday
ผม อยู่ ที่นี่ ตั้งแต่ ปี ที่ แล้ว;I have been here since last year
การศึกษา สำคัญ มาก;Education is very important
อาจารย์ อธิบาย ชัด;The professor explains clearly`, `
f;คุณ เรียน วิชา อะไร คะ;What subject do you study?
m;วิทยาศาสตร์ ครับ;Science
f;ยาก ไหม คะ;Is it hard?
m;ยาก ครับ แต่ อาจารย์ สอน ดี;It is, but the professor teaches well
f;สอบ เมื่อไหร่ คะ;When is the exam?
m;สัปดาห์ หน้า ครับ ผม ยัง ไม่ พร้อม;Next week. I am not ready yet`, `
m;คุณ มี ประสบการณ์ สอน ไหม ครับ;Do you have teaching experience?
f;มี ค่ะ ฉัน สอน ภาษา ตั้งแต่ อายุ ยี่สิบ;Yes. I have taught languages since I was twenty
m;นักเรียน อยู่ ระดับ ไหน ครับ;What level were your students?
f;ทุก ระดับ ค่ะ ทั้ง เด็ก และ ผู้ใหญ่;Every level, both children and adults
m;ดี มาก ครับ เริ่ม งาน ได้ เมื่อไหร่;Very good. When can you start?
f;วันจันทร์ หน้า ค่ะ;Next Monday`);

  theme("work2", ["Getting things done", "ทำงานให้สำเร็จ"], "📈", ["I can talk about plans, documents, quality and who is responsible.", "ฉันพูดเรื่องแผนงาน เอกสาร และความรับผิดชอบได้"], `
หัวหน้า;hǔua-nâa;supervisor;ซู-เพอร์-ไว-เซอร์;👔;หัว|น่า
สำนักงาน;sǎm-nák-ngaan;office;ออฟ-ฟิส;🏢;สำ|นัก|งาน
โรง|งาน;roong-ngaan;factory;แฟค-ทอ-รี;🏭
เอกสาร;èek-gà-sǎan;document;ดอค-คิว-เมินท์;📑;เอก|กะ|สาน
แผน;phǎaen;plan;แพลน;🗓️
เป้า|หมาย;bpâo-mǎai;goal;โกล;🎯
ราย|ได้;raai-dâai;income;อิน-คัม;💵
สิน|ค้า;sǐn-kháa;goods;กูดส์;📦
บริการ;baaw-rí-gaan;service;เซอร์-วิส;🛎️;บอ|ริ|กาน
คุณภาพ;khun-ná-phâap;quality;ควอ-ลิ-ที;⭐;คุน|นะ|พาบ
จำนวน;jam-nuuan;amount;อะ-เมาท์;🔢;จำ|นวน
เพิ่ม;phôoem;increase / add;อิน-ครีส;➕
สร้าง;sâang;build;บิลด์;🏗️;ส้าง
ผลิต;phà-lìt;produce;โพร-ดูซ;⚙️;ผะ|หลิด
ตรวจ;dtrùuat;check;เชค;🔍
รับ|ผิด|ชอบ;ráp-phìt-châawp;be responsible for;บี เรส-พอน-ซิ-เบิล ฟอร์;🫡
จด|หมาย;jòt-mǎai;letter (mail);เลท-เทอร์;✉️
โฆษณา;khôot-sà-naa;advertisement;แอด-เวอร์-ไทซ์-เมินท์;📺;โคด|สะ|นา
ลา|ออก;laa-àawk;resign;รี-ไซน์;🚪
พัฒนา;phát-thá-naa;develop;ดี-เวล-ลัพ;🌱;พัด|ทะ|นา`, `
หัวหน้า ยัง ไม่ มา;The supervisor has not come yet
กรุณา ตรวจ เอกสาร ก่อน เซ็น;Please check the document before signing
เรา มี แผน ใหม่;We have a new plan
สินค้า นี้ คุณภาพ ดี;These goods are good quality
โรงงาน ผลิต รถ วัน ละ ร้อย คัน;The factory produces a hundred cars a day
เป้าหมาย ของ เรา คือ เพิ่ม รายได้;Our goal is to increase income
ใคร รับผิดชอบ งาน นี้;Who is responsible for this work?
เขา ลาออก เดือน ที่ แล้ว;He resigned last month
ฉัน ได้รับ จดหมาย จาก ธนาคาร;I received a letter from the bank`, `
m;เอกสาร เสร็จ หรือ ยัง ครับ;Are the documents finished yet?
f;เกือบ เสร็จ แล้ว ค่ะ;They are almost finished
m;หัวหน้า ต้องการ วันนี้ ครับ;The supervisor needs them today
f;ฉัน จะ ส่ง ก่อน เที่ยง ค่ะ;I will send them before noon
m;ให้ ผม ช่วย ตรวจ ไหม ครับ;Should I help check them?
f;ดี มาก ค่ะ ขอบคุณ;That would be great. Thank you`, `
f;ปี นี้ เป้าหมาย ของ เรา คือ อะไร คะ;What is our goal this year?
m;เพิ่ม จำนวน ลูกค้า ครับ;To increase the number of customers
f;เรา ควร ทำ โฆษณา ใหม่ ไหม คะ;Should we make a new advertisement?
m;ควร ครับ และ พัฒนา บริการ ด้วย;We should, and develop our service too
f;ใคร จะ รับผิดชอบ คะ;Who will be responsible?
m;คุณ ครับ ผม ไว้ใจ คุณ;You. I trust you`);

  theme("link2", ["Connecting what you say", "เชื่อมสิ่งที่พูด"], "🔗", ["I can give examples, compare, and explain what caused what.", "ฉันยกตัวอย่าง เปรียบเทียบ และอธิบายสาเหตุได้"], `
อย่าง;yàang;kind / way;ไคนด์
เช่น;chên;for example;ฟอร์ เอ็ก-แซม-เพิล;👉
สำหรับ;sǎm-ràp;for (someone);ฟอร์;🎁;สำ|หรับ
เกี่ยว|กับ;gìiao-gàp;about (a topic);อะ-เบาท์
นอก|จาก;nâawk-jàak;besides;บี-ไซดฺส
แทน;thaaen;instead of;อิน-สเตด ออฟ;🔀
ดัง|นั้น;dang-nán;for that reason;ฟอร์ แดท รี-เซิน
ทำ|ให้;tham-hâi;make (cause);เมค;💥
กลาย|เป็น;glaai-bpen;become;บี-คัม;🦋
ใน|ที่|สุด;nai-thîi-sùt;finally;ไฟ-นัล-ลี;🎉
แตก|ต่าง;dtàaek-dtàang;differ;ดิฟ-เฟอร์;🆚
เหมาะ;màw;suitable;ซู-ทะ-เบิล
คล้าย;khláai;similar;ซิ-มิ-ลาร์;👯
เฉพาะ;chà-pháw;only (these);โอน-ลี;;ฉะ|เพาะ
รวม;ruuam;include / combine;อิน-คลูด;🧮
ที่|จริง;thîi-jing;actually;แอค-ชวล-ลี
บาง|ครั้ง;baang-khráng;sometimes;ซัม-ไทม์ส
ส่วน|ใหญ่;sùuan-yài;mostly;โมสท์-ลี
สิ่ง;sìng;thing;ธิง;📦
สาเหตุ;sǎa-hèet;cause;คอส;🔎;สา|เหด`, `
ผม ชอบ ผลไม้ เช่น มะม่วง และ มังคุด;I like fruit, for example mangoes and mangosteens
นี่ คือ ของขวัญ สำหรับ คุณ;This is a present for you
หนังสือ เล่ม นี้ เกี่ยวกับ อะไร;What is this book about?
ฝน ทำให้ รถติด;The rain causes traffic jams
ฉัน ดื่ม ชา แทน กาแฟ;I drink tea instead of coffee
ในที่สุด เรา ก็ ถึง บ้าน;Finally we got home
พี่ กับ น้อง คล้าย กัน มาก;The siblings are very similar
บางครั้ง ผม ทำอาหาร เอง;Sometimes I cook for myself
ที่จริง ผม ไม่ ชอบ เผ็ด;Actually, I do not like spicy food`, `
f;สอง แบบ นี้ แตกต่าง กัน อย่างไร คะ;How are these two styles different?
m;แบบ นี้ เหมาะ สำหรับ เด็ก ครับ;This one is suitable for children
f;แล้ว แบบ นั้น ล่ะ คะ;And that one?
m;สำหรับ ผู้ใหญ่ ครับ ใหญ่ กว่า;For adults. It is bigger
f;ราคา รวม ภาษี ไหม คะ;Does the price include tax?
m;รวม แล้ว ครับ;Yes, it does`, `
m;ทำไม คุณ เลือก เรียน ภาษา ไทย ครับ;Why did you choose to study Thai?
f;เพราะ เพลง ไทย ทำให้ ฉัน สนใจ ค่ะ;Because Thai songs made me interested
m;คุณ ฟัง เพลง อย่าง เดียว หรือ ครับ;Do you only listen to songs?
f;บางครั้ง ก็ ดู หนัง ค่ะ;Sometimes I watch movies too
m;ยาก ไหม ครับ;Is it hard?
f;ยาก ค่ะ แต่ ในที่สุด ก็ เข้าใจ;It is, but in the end I understand`);

  theme("world2", ["News and the wider world", "ข่าวสารและโลกกว้าง"], "🌏", ["I can follow simple news about places, events and changes in the world.", "ฉันเข้าใจข่าวง่าย ๆ เกี่ยวกับสถานที่และเหตุการณ์ได้"], `
เหตุการณ์;hèet-gaan;event;อี-เวนท์;📌;เหด|กาน
สถานการณ์;sà-thǎa-ná-gaan;situation;ซิท-ทู-เอ-ชัน;🌡️;สะ|ถา|นะ|กาน
หนังสือพิมพ์;nǎng-sǔue-phim;newspaper;นูส-เพ-เพอร์;📰;หนัง|สือ|พิม
สัมภาษณ์;sǎm-phâat;interview;อิน-เทอร์-วิว;🎤;สำ|พาด
เทคโนโลยี;thék-noo-loo-yii;technology;เทค-นอ-โล-จี;🤖;เท้ก|โน|โล|ยี
อุตสาหกรรม;ùt-sǎa-hà-gam;industry;อิน-ดัส-ทรี;🏭;อุด|สา|หะ|กำ
เหนือ;nǔuea;north;นอร์ธ;⬆️
ตะวันออก;dtà-wan-àawk;east;อีสท์;➡️;ตะ|วัน|ออก
ตะวันตก;dtà-wan-dtòk;west;เวสท์;⬅️;ตะ|วัน|ตก
กลาง;glaang;middle;มิด-เดิล;🎯
ยุโรป;yú-ròop;Europe;ยู-โรพ;🇪🇺;ยุ|โหรบ
ต่างประเทศ;dtàang-bprà-thêet;abroad;อะ-บรอด;✈️;ต่าง|ประ|เทด
ป้อง|กัน;bpâwng-gan;prevent;พรี-เวนท์;🛡️
โรค;rôok;disease;ดิ-ซีส;🦠
พลังงาน;phá-lang-ngaan;energy;เอ-เนอร์-จี;⚡;พะ|ลัง|งาน
แสดง;sà-daaeng;show / perform;โชว์;🎬;สะ|แดง
รางวัล;raang-wan;prize;ไพรซ์;🏆;ราง|วัน
พื้น|ที่;phúuen-thîi;area;แอ-เรีย;🗺️
ได้|รับ;dâai-ráp;receive;รี-ซีฟ;📥
ประกาศ;bprà-gàat;announce;อะ-เนานซ์;📢;ประ|กาด
ภาค;phâak;region;รี-เจิน;🗾`, `
ภาค เหนือ อากาศ เย็น กว่า;The north has cooler weather
เขา อยาก ไป เรียน ต่างประเทศ;He wants to go study abroad
พ่อ อ่าน หนังสือพิมพ์ ทุก เช้า;Dad reads the newspaper every morning
รัฐบาล ประกาศ วันหยุด ใหม่;The government announced a new holiday
หนัง เรื่อง นี้ ได้รับ รางวัล;This movie received a prize
ล้าง มือ ป้องกัน โรค ได้;Washing your hands can prevent disease
เทคโนโลยี เปลี่ยน ชีวิต เรา;Technology changes our lives
สถานการณ์ น้ำท่วม ดี ขึ้น แล้ว;The flood situation has gotten better
พระอาทิตย์ ขึ้น ทาง ตะวันออก;The sun rises in the east`, `
f;คุณ อ่าน ข่าว วันนี้ หรือ ยัง คะ;Have you read the news today?
m;ยัง ครับ มี อะไร หรือ;Not yet. What is it?
f;น้ำท่วม ที่ ภาค เหนือ ค่ะ;There is a flood in the north
m;สถานการณ์ เป็น อย่างไร ครับ;What is the situation like?
f;รัฐบาล กำลัง ช่วย ชาวบ้าน ค่ะ;The government is helping the villagers
m;หวัง ว่า ทุกคน จะ ปลอดภัย ครับ;I hope everyone will be safe`, `
m;พรุ่งนี้ ผม มี สัมภาษณ์ ครับ;I have an interview tomorrow
f;งาน ที่ไหน คะ;Where is the job?
m;บริษัท เทคโนโลยี ที่ ยุโรป ครับ;A technology company in Europe
f;คุณ ต้อง ย้าย ไป ต่างประเทศ ไหม คะ;Will you have to move abroad?
m;ต้อง ครับ แต่ ผม ตื่นเต้น;Yes, but I am excited
f;ขอ ให้ ได้ งาน นะ คะ;I hope you get the job`);
})(typeof window !== "undefined" ? window : globalThis);
