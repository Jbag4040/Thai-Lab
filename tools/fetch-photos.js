/* Downloads openly licensed photos of Thailand from Wikimedia Commons, with their credits.
 *   node tools/fetch-photos.js               get photos until there are 240
 *   node tools/fetch-photos.js --drop 17 42  remove photos 17 and 42 and get others instead
 * Needs Node 18 or newer. Only public domain, CC0, CC BY and CC BY-SA pictures are kept. */
"use strict";
const fs = require("fs"), path = require("path");
const API = "https://commons.wikimedia.org/w/api.php";
const AGENT = "ThaiLab/1.0 (https://github.com/Jbag4040/Thai-Lab; language learning app)";
const TARGET = 240, WIDTH = 960;

/* search words ; caption in English ; caption in Thai */
const SUBJECTS = `
Wat Arun temple;Wat Arun, Bangkok;วัดอรุณ
Wat Phra Kaew temple;Temple of the Emerald Buddha;วัดพระแก้ว
Wat Pho Bangkok;Wat Pho;วัดโพธิ์
Wat Benchamabophit;The Marble Temple;วัดเบญจมบพิตร
Wat Saket Golden Mount;The Golden Mount;ภูเขาทอง
Ayutthaya historical park;Ayutthaya;อยุธยา
Sukhothai historical park;Sukhothai;สุโขทัย
Phanom Rung;Phanom Rung;พนมรุ้ง
Phimai historical park;Phimai;พิมาย
Wat Rong Khun;The White Temple, Chiang Rai;วัดร่องขุ่น
Wat Phra That Doi Suthep;Doi Suthep;ดอยสุเทพ
Wat Chedi Luang Chiang Mai;Wat Chedi Luang;วัดเจดีย์หลวง
Wat Phra That Lampang Luang;Lampang;ลำปาง
Phra Pathom Chedi;Phra Pathom Chedi;พระปฐมเจดีย์
Phi Phi islands;Phi Phi Islands;หมู่เกาะพีพี
Phang Nga Bay;Phang Nga Bay;อ่าวพังงา
Railay beach Krabi;Railay, Krabi;หาดไร่เลย์
Similan islands;Similan Islands;หมู่เกาะสิมิลัน
Ko Tao beach;Ko Tao;เกาะเต่า
Ko Samui beach;Ko Samui;เกาะสมุย
Ko Lipe;Ko Lipe;เกาะหลีเป๊ะ
Ang Thong Marine Park;Ang Thong Islands;หมู่เกาะอ่างทอง
Doi Inthanon;Doi Inthanon;ดอยอินทนนท์
Khao Yai National Park;Khao Yai;เขาใหญ่
Khao Sok lake;Khao Sok;เขาสก
Erawan waterfall;Erawan Falls;น้ำตกเอราวัณ
Thi Lo Su waterfall;Thi Lo Su Falls;น้ำตกทีลอซู
Phu Kradueng;Phu Kradueng;ภูกระดึง
Sam Roi Yot;Khao Sam Roi Yot;เขาสามร้อยยอด
Mae Hong Son landscape;Mae Hong Son;แม่ฮ่องสอน
Pai Thailand landscape;Pai;ปาย
rice terraces Chiang Mai;Rice terraces;นาขั้นบันได
rice field Thailand;Rice fields;ทุ่งนา
floating market Thailand;Floating market;ตลาดน้ำ
night market Thailand food;Night market;ตลาดกลางคืน
Thai food dish;Thai food;อาหารไทย
Pad Thai;Pad thai;ผัดไทย
Tom yum;Tom yam;ต้มยำ
mango sticky rice;Mango sticky rice;ข้าวเหนียวมะม่วง
Thai fruit market;Fruit market;ตลาดผลไม้
tuk-tuk Thailand;Tuk-tuk;ตุ๊กตุ๊ก
longtail boat Thailand;Long-tail boat;เรือหางยาว
Chao Phraya river Bangkok;Chao Phraya River;แม่น้ำเจ้าพระยา
Bangkok skyline night;Bangkok at night;กรุงเทพฯ ยามค่ำ
Yaowarat Chinatown Bangkok;Yaowarat;เยาวราช
State Railway of Thailand train;Thai railway;รถไฟไทย
Loi Krathong;Loy Krathong;ลอยกระทง
Yi Peng lanterns Chiang Mai;Lantern festival;ยี่เป็ง
Songkran festival;Songkran;สงกรานต์
Phi Ta Khon;Phi Ta Khon festival;ผีตาโขน
Khon masked dance;Khon dance;โขน
Thai classical dance;Thai dance;รำไทย
Muay Thai ring;Muay Thai;มวยไทย
Thai silk weaving;Silk weaving;ทอผ้าไหม
Benjarong;Benjarong porcelain;เบญจรงค์
Thai umbrella Bo Sang;Bo Sang umbrellas;ร่มบ่อสร้าง
spirit house Thailand;Spirit house;ศาลพระภูมิ
Thai stilt house;Traditional house;บ้านเรือนไทย
elephants Thailand nature;Elephants;ช้างไทย
Thai orchid flower;Orchids;กล้วยไม้
lotus pond Thailand;Lotus;ดอกบัว
monks alms round Thailand;Alms round;ตักบาตร
`.trim().split("\n").map((l) => { const [q, en, th] = l.split(";"); return { q, en, th }; });

/* Not wanted as backgrounds: diagrams, and portraits of particular people. */
const SKIP = /\b(map|flag|logo|emblem|seal|diagram|chart|coat of arms|stamp|banknote|coin|portrait|king|queen|prince|princess|royal family|minister|president|miss)\b/i;
const LICENCE = /^(cc0|public domain|cc by(-sa)? \d\.\d)/i;
const strip = (html) => String(html || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim().slice(0, 60);

function pick(pages, used) {
  return Object.values(pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0)).map((p) => {
    const i = p.imageinfo && p.imageinfo[0];
    if (!i || i.mime !== "image/jpeg" || i.width < 900 || used.has(p.title) || SKIP.test(p.title)) return null;
    const m = i.extmetadata || {}, license = strip(m.LicenseShortName && m.LicenseShortName.value);
    if (!LICENCE.test(license)) return null;
    return { title: p.title, src: i.thumburl || i.url, license, artist: strip(m.Artist && m.Artist.value) || "Unknown author", page: i.descriptionurl };
  }).filter(Boolean);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url) {
  for (let tries = 0; ; tries++) {
    const res = await fetch(url, { headers: { "User-Agent": AGENT } });
    if (res.ok) return res;
    if (tries >= 4 || (res.status !== 429 && res.status < 500)) throw new Error("HTTP " + res.status);
    await sleep(3000 * (tries + 1));
  }
}
const search = async (q) => (await (await get(API + "?" + new URLSearchParams({ action: "query", format: "json", generator: "search", gsrsearch: q, gsrnamespace: "6", gsrlimit: "30", prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: String(WIDTH) }))).json()).query?.pages;

async function main(root, args, target = TARGET, pause = 400) {
  const dir = path.join(root, "img", "photos"), list = path.join(root, "js", "data", "photos.js"), state = path.join(dir, "dropped.json");
  fs.mkdirSync(dir, { recursive: true });
  const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } };
  let photos = [];
  try { photos = JSON.parse(fs.readFileSync(list, "utf8").match(/window\.PHOTOS = (\[[\s\S]*\]);/)[1]); } catch (e) { /* none yet */ }
  photos = photos.filter((p) => fs.existsSync(path.join(dir, p.file)));
  const dropped = new Set(readJson(state, []));
  if (args[0] === "--drop") {
    for (const n of args.slice(1).map(Number)) { const p = photos[n - 1]; if (p) { dropped.add(p.title); fs.rmSync(path.join(dir, p.file), { force: true }); } }
    photos = photos.filter((p) => !dropped.has(p.title));
    fs.writeFileSync(state, JSON.stringify([...dropped], null, 1));
  }
  const used = new Set([...dropped, ...photos.map((p) => p.title)]);
  let next = photos.reduce((m, p) => Math.max(m, parseInt(p.file, 10) || 0), 0);
  const write = () => fs.writeFileSync(list, "/* Written by tools/fetch-photos.js. */\nwindow.PHOTOS = " + JSON.stringify(photos, null, 1) + ";\n");

  const found = [];
  for (const s of SUBJECTS) {
    if (photos.length >= target) break;
    try {
      /* Pictures Commons reviewers rated as good come first. */
      let hits = pick(await search(`${s.q} filetype:bitmap incategory:"Quality images"`), used);
      if (hits.length < 8) hits = hits.concat(pick(await search(`${s.q} filetype:bitmap`), new Set([...used, ...hits.map((h) => h.title)])));
      found.push({ s, hits });
      console.log(`${s.en}: ${hits.length} usable`);
    } catch (e) { console.log(`${s.en}: search failed (${e.message})`); }
    await sleep(pause);
  }
  /* One from each subject in turn, so neighbouring lessons differ. */
  for (let round = 0; photos.length < target && found.some((x) => x.hits[round]); round++) {
    for (const { s, hits } of found) {
      const h = hits[round];
      if (!h || photos.length >= target || used.has(h.title)) continue;
      try {
        const file = String(++next).padStart(3, "0") + ".jpg";
        fs.writeFileSync(path.join(dir, file), Buffer.from(await (await get(h.src)).arrayBuffer()));
        photos.push({ file, title: h.title, en: s.en, th: s.th, artist: h.artist, license: h.license, page: h.page });
        used.add(h.title);
        if (photos.length % 10 === 0) { write(); console.log(`${photos.length} of ${target} downloaded`); }
      } catch (e) { console.log(`skipped one of ${s.en}: ${e.message}`); }
      await sleep(pause);
    }
  }
  write();
  console.log(`Done: ${photos.length} photos in img/photos.` + (photos.length < target ? " Run it again to try for more." : ""));
  return photos;
}
module.exports = { main, pick };
if (require.main === module) main(path.resolve(__dirname, ".."), process.argv.slice(2)).catch((e) => { console.error(e.message); process.exit(1); });
