/* OhNews ໂອນິວ — ສະຄຣິບໜ້າເວັບ
   ຖ້າຕັ້ງຄ່າ Supabase ໃນ config.js ແລ້ວ ຂ່າວຈະດຶງຈາກຖານຂໍ້ມູນ.
   ຖ້າບໍ່ດັ່ງນັ້ນ ຈະໃຊ້ "ຂ່າວຕົວຢ່າງ" ໃນ array NEWS ລຸ່ມນີ້. */

const CATS = {
  economy: { name: "ເສດຖະກິດ", icon: "📈" },
  society: { name: "ສັງຄົມ", icon: "🏘️" },
  tech:    { name: "ໄອທີ", icon: "💻" },
  travel:  { name: "ຄົມມະນາຄົມ", icon: "🛣️" },
  knowledge: { name: "ຄວາມຮູ້", icon: "💡" },
  story:   { name: "ເລົ່າເລື່ອງ", icon: "📖" },
};

let NEWS = [
  { id: 1, cat: "travel", featured: true, img: "img/route13-vangvieng-gate.jpg", credit: "ພາບ: ລາວໂພສ",
    title: "ທາງ 13 ເໜືອ ວຽງຈັນ–ວັງວຽງ ກຳລັງປັບປຸງ ຜູ້ໃຊ້ທາງຄວນວາງແຜນການເດີນທາງ",
    excerpt: "ອັບເດດສະພາບເສັ້ນທາງ ຈຸດທີ່ມີຝຸ່ນ ແລະ ຄຳແນະນຳສຳລັບຜູ້ຂັບຂີ່ໃນຊ່ວງການກໍ່ສ້າງ.",
    mins: 25, views: 18400 },
  { id: 2, cat: "economy", featured: true,
    title: "ລາວໂພສ ແນະນຳລະບົບລະຫັດໄປສະນີໃໝ່ ຊ່ວຍໃຫ້ການສົ່ງເຄື່ອງວ່ອງໄວຂຶ້ນ",
    excerpt: "ລະຫັດໄປສະນີຊ່ວຍລະບຸທີ່ຢູ່ໄດ້ຊັດເຈນ ຮອງຮັບການຂະຫຍາຍຕົວຂອງອີຄອມເມີສ.",
    mins: 60, views: 12900 },
  { id: 3, cat: "tech", featured: true,
    title: "ທຸລະກິດຂົນສົ່ງ ໃຊ້ແຜນທີ່ດິຈິຕອນ ຕິດຕາມພັດສະດຸແບບເວລາຈິງ",
    excerpt: "ເຄືອຂ່າຍໂທລະຄົມ ແລະ ໂລຈິສຕິກ ຈັບມືກັນ ພັດທະນາບໍລິການສົ່ງເຄື່ອງທົ່ວປະເທດ.",
    mins: 95, views: 9800 },
  { id: 4, cat: "society", featured: true,
    title: "ບຸນທາດຫຼວງ ປີນີ້ ຄຶກຄື້ນ ປະຊາຊົນ ແລະ ນັກທ່ອງທ່ຽວ ຫຼັ່ງໄຫຼມາຮ່ວມງານ",
    excerpt: "ບັນຍາກາດງານບຸນ ການຈັດຕັ້ງການຈະລາຈອນ ແລະ ຮ້ານຄ້າຊຸມຊົນ.",
    mins: 140, views: 21300 },
  { id: 5, cat: "tech", img: null,
    title: "AI ຊ່ວຍຕັດຕໍ່ວິດີໂອ: ທັກສະໃໝ່ທີ່ຜູ້ສ້າງເນື້ອຫາລາວຄວນຮູ້",
    excerpt: "ເຄື່ອງມື AI ເຮັດໃຫ້ການສ້າງວິດີໂອສັ້ນໄວຂຶ້ນ ແຕ່ຍັງຕ້ອງການແນວຄິດ ແລະ ການເລົ່າເລື່ອງ.",
    mins: 180, views: 15200 },
  { id: 6, cat: "economy",
    title: "ຮ້ານຄ້າອອນລາຍ ເຕີບໂຕຕໍ່ເນື່ອງ ຜູ້ປະກອບການນ້ອຍຫັນມາຂາຍຜ່ານ Facebook ແລະ TikTok",
    excerpt: "ການຊຳລະເງິນຜ່ານ QR ແລະ ບໍລິການສົ່ງເຄື່ອງ ເປັນປັດໄຈສຳຄັນ.",
    mins: 220, views: 11100 },
  { id: 7, cat: "society", img: "img/route13-dusty-traffic.jpg", credit: "ພາບ: ລາວໂພສ",
    title: "ຝຸ່ນຟຸ້ງລຽບທາງ ສົ່ງຜົນຕໍ່ສຸຂະພາບ ຊາວບ້ານຮຽກຮ້ອງໃຫ້ຫົດນ້ຳເປັນປະຈຳ",
    excerpt: "ຮ້ານຄ້າ ແລະ ຄົວເຮືອນລຽບທາງ ແນະນຳວິທີປ້ອງກັນຕົນເອງ.",
    mins: 260, views: 7400 },
  { id: 8, cat: "tech",
    title: "5 ວິທີປ້ອງກັນບັນຊີ Facebook ບໍ່ໃຫ້ຖືກແຮັກ",
    excerpt: "ເປີດການຢືນຢັນສອງຂັ້ນ ລະວັງລິ້ງປອມ ແລະ ກວດສອບອຸປະກອນທີ່ເຂົ້າສູ່ລະບົບ.",
    mins: 310, views: 25600 },
  { id: 9, cat: "economy",
    title: "ລາຄານ້ຳມັນ ແລະ ຄ່າຄອງຊີບ: ຄອບຄົວລາວປັບຕົວແນວໃດ",
    excerpt: "ສະຫຼຸບແນວໂນ້ມລາຄາສິນຄ້າຈຳເປັນ ແລະ ເຄັດລັບວາງແຜນການເງິນໃນຄົວເຮືອນ.",
    mins: 400, views: 13800 },
  { id: 10, cat: "travel",
    title: "ລົດໄຟລາວ–ຈີນ ເພີ່ມຖ້ຽວໂດຍສານ ຮອງຮັບລະດູທ່ອງທ່ຽວ",
    excerpt: "ຄຳແນະນຳການຈອງປີ້ ແລະ ຊ່ວງເວລາທີ່ຄົນໜ້ອຍ.",
    mins: 480, views: 16700 },
  { id: 11, cat: "society",
    title: "ໄວໜຸ່ມລາວ ສົນໃຈຮຽນທັກສະດິຈິຕອນ ເພື່ອເພີ່ມໂອກາດວຽກ",
    excerpt: "ຫຼັກສູດສັ້ນດ້ານ AI ການຕະຫຼາດອອນລາຍ ແລະ ການຕັດຕໍ່ວິດີໂອ ໄດ້ຮັບຄວາມນິຍົມ.",
    mins: 560, views: 8900 },
  { id: 12, cat: "tech",
    title: "ການຊຳລະເງິນຜ່ານ QR Code ແຜ່ຫຼາຍ ຈາກຕະຫຼາດສົດ ເຖິງຮ້ານກາເຟ",
    excerpt: "ສະດວກ ປອດໄພ ແລະ ຊ່ວຍໃຫ້ຮ້ານຄ້ານ້ອຍຕິດຕາມລາຍຮັບໄດ້ງ່າຍຂຶ້ນ.",
    mins: 650, views: 10400 },
  { id: 13, cat: "economy",
    title: "ການທ່ອງທ່ຽວຟື້ນຕົວ ສ້າງລາຍໄດ້ໃຫ້ທຸລະກິດທ້ອງຖິ່ນ",
    excerpt: "ເຮືອນພັກ ຮ້ານອາຫານ ແລະ ບໍລິການລົດເຊົ່າ ມີລູກຄ້າເພີ່ມຂຶ້ນ.",
    mins: 760, views: 6900 },
  { id: 14, cat: "society",
    title: "ໂຮງຮຽນໃນນະຄອນຫຼວງ ນຳໃຊ້ແທັບເລັດ ໃນການຮຽນການສອນ",
    excerpt: "ຄູ ແລະ ນັກຮຽນ ປັບຕົວກັບການຮຽນແບບປະສົມ.",
    mins: 880, views: 5200 },
];

// ວິດີໂອສັ້ນ (ໃຊ້ເມື່ອຍັງບໍ່ມີຂໍ້ມູນໃນຕາຕະລາງ videos ຂອງ Supabase)
let REELS = [
  { title: "ເຈົ້າກິນເຄັມເກີນບໍ? ມື້ລະ 5 ກຣາມ ກໍພໍ", src: "videos/2027-01-02-salt-5g.mp4", poster: "videos/2027-01-02-salt-5g.jpg", len: "0:51", cat: "knowledge" },
  { title: "ໂລກໃກ້ຕາເວັນທີ່ສຸດ ແຕ່ເປັນຫຍັງຍັງໜາວ?", src: "videos/2027-01-01-perihelion.mp4", poster: "videos/2027-01-01-perihelion.jpg", len: "0:41", cat: "knowledge" },
  { title: "ລາວ VS ໂລກ EP 4: ລາວ ທຽບ ນໍເວ", src: "videos/laos-vs-world-ep04.mp4", poster: "videos/laos-vs-world-ep04.jpg", len: "1:08", cat: "knowledge" },
  { title: "ເງິນເດືອນເຈົ້າ ຮອດ 3,4 ລ້ານແລ້ວບໍ?", src: "videos/2026-12-31-minimum-wage.mp4", poster: "videos/2026-12-31-minimum-wage.jpg", len: "0:47", cat: "economy" },
  { title: "ລາວ VS ໂລກ EP 3: ລາວ ທຽບ ຈີນ", src: "videos/laos-vs-world-ep03.mp4", poster: "videos/laos-vs-world-ep03.jpg", len: "1:10", cat: "knowledge" },
  { title: "ໄປຕະຫຼາດປີໃໝ່ ເບິ່ງລາຄານີ້ກ່ອນ", src: "videos/2026-12-30-price-caps.mp4", poster: "videos/2026-12-30-price-caps.jpg", len: "0:46", cat: "economy" },
  { title: "ຫຼວງພະບາງ ບໍ່ໄດ້ຊື່ນີ້ມາແຕ່ທຳອິດ", tag: "ປະຫວັດສາດ 3 ມິຕິ", src: "videos/2026-12-29-luang-prabang-3d.mp4", poster: "videos/2026-12-29-luang-prabang-3d.jpg", len: "1:26", cat: "story" },
  { title: "ລູກຫຼານເຈົ້າຈະໄດ້ຮຽນ ປ.6 ບໍ?", src: "videos/2026-12-29-school-6-3-3.mp4", poster: "videos/2026-12-29-school-6-3-3.jpg", len: "0:52", cat: "society" },
  { title: "ລາວ VS ໂລກ EP 2: ລາວ ທຽບ ຫວຽດນາມ", src: "videos/laos-vs-world-ep02.mp4", poster: "videos/laos-vs-world-ep02.jpg", len: "1:09", cat: "economy" },
  { title: "ຂຸນລູ ນາງອົ້ວ: ນິທານຮັກ ແຫ່ງເມືອງກາສີ", tag: "ນິທານ 3 ມິຕິ", src: "videos/2026-12-29-khun-lu-nang-ua-3d.mp4", poster: "videos/2026-12-29-khun-lu-nang-ua-3d.jpg", len: "1:12", cat: "story" },
  { title: "WhatsApp ຈະໃຊ້ບໍ່ໄດ້ໃນມືຖືເກົ່າ ແທ້ບໍ?", src: "videos/2026-12-28-whatsapp.mp4", poster: "videos/2026-12-28-whatsapp.jpg", len: "0:49", cat: "tech" },
  { title: "ພະຍາຄັນຄາກ ກັບ ບັ້ງໄຟຂໍຝົນ", tag: "ນິທານ 3 ມິຕິ", src: "videos/2026-12-27-toad-king-3d.mp4", poster: "videos/2026-12-27-toad-king-3d.jpg", len: "1:09", cat: "story" },
  { title: "ໃຜເຮັດໄຫຫີນໄວ້ກາງທົ່ງຊຽງຂວາງ?", src: "videos/2026-12-27-plain-of-jars.mp4", poster: "videos/2026-12-27-plain-of-jars.jpg", len: "0:50", cat: "story" },
  { title: "ລາວ VS ໂລກ EP 1: ລາວ ທຽບ ອັງກິດ", src: "videos/laos-vs-world-ep01.mp4", poster: "videos/laos-vs-world-ep01.jpg", len: "1:04", cat: "knowledge" },
  { title: "ປີໃໝ່ນີ້ ກັບບ້ານໃຫ້ຄົບທຸກຄົນ", src: "videos/2026-12-26-road-safety.mp4", poster: "videos/2026-12-26-road-safety.jpg", len: "0:57", cat: "society" },
  { title: "10 ປີ ທາງລົດໄຟ ລາວ-ຈີນ", src: "videos/laos-china-railway.mp4", poster: "videos/laos-china-railway.jpg", len: "1:03", cat: "travel" },
  { title: "ແມ່ໂທມາ ຂໍເງິນດ່ວນ ເຈົ້າຈະໂອນເລີຍບໍ?", src: "videos/2026-12-25-tech.mp4", poster: "videos/2026-12-25-tech.jpg", len: "0:48", cat: "tech" },
  { title: "ລາວອອກຈາກບັນຊີດ້ອຍພັດທະນາແລ້ວ", src: "videos/2026-12-25-economy.mp4", poster: "videos/2026-12-25-economy.jpg", len: "0:54", cat: "economy" },
  { title: "ພະນັນອອນລາຍ: ຕອນຕົ້ນໃຫ້ໄດ້ ຕອນທ້າຍໃຫ້ໝົດ", src: "videos/2026-12-25-society.mp4", poster: "videos/2026-12-25-society.jpg", len: "0:45", cat: "society" },
  { title: "ເອນນີໂຍ ແມ່ນຫຍັງ? ປີໜ້າລາວອາດຮ້ອນກວ່າເກົ່າ", src: "videos/2026-12-25-knowledge.mp4", poster: "videos/2026-12-25-knowledge.jpg", len: "0:48", cat: "knowledge" },
  { title: "ທາງ 13 ເໜືອ ວຽງຈັນ–ວັງວຽງ", src: "videos/route13.mp4", poster: "videos/route13.jpg", len: "0:51", cat: "travel" },
  { title: "ລະຫັດໄປສະນີລາວ 7,766 ລະຫັດ", src: "videos/laopost-postcode.mp4", poster: "videos/laopost-postcode.jpg", len: "0:41", cat: "society" },
  { title: "Unitel Logistics ລົງທຶນ 600 ລ້ານ $", src: "videos/logistics-map.mp4", poster: "videos/logistics-map.jpg", len: "1:04", cat: "economy" },
  { title: "ຮູ້ຫຼືບໍ່? ພະທາດຫຼວງ", src: "videos/thatluang.mp4", poster: "videos/thatluang.jpg", len: "0:13", cat: "story" },
];


// ອັດຕາແລກປ່ຽນ BCEL: GitHub Actions ອັບເດດ data/rates.json ທຸກມື້ (.github/workflows/rates.yml)
const RATES_URLS = [
  "https://raw.githubusercontent.com/onydml/ohnews/main/data/rates.json", // ອັບເດດທັນທີຫຼັງ bot commit
  "data/rates.json",
];

/* ---------- ເຄື່ອງມື ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const DAYS = ["ວັນອາທິດ", "ວັນຈັນ", "ວັນອັງຄານ", "ວັນພຸດ", "ວັນພະຫັດ", "ວັນສຸກ", "ວັນເສົາ"];
const MONTHS = ["ມັງກອນ", "ກຸມພາ", "ມີນາ", "ເມສາ", "ພຶດສະພາ", "ມິຖຸນາ", "ກໍລະກົດ", "ສິງຫາ", "ກັນຍາ", "ຕຸລາ", "ພະຈິກ", "ທັນວາ"];

const timeAgo = (m) => m < 60 ? `${m} ນາທີກ່ອນ` : m < 1440 ? `${Math.floor(m / 60)} ຊົ່ວໂມງກ່ອນ` : `${Math.floor(m / 1440)} ມື້ກ່ອນ`;
const fmtViews = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)}K` : `${n}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function thumb(item) {
  if (item.img) return `<div class="thumb"><img src="${esc(item.img)}" alt="${esc(item.title)}" loading="lazy"></div>`;
  return `<div class="thumb"><div class="art art--${item.cat}" aria-hidden="true">${CATS[item.cat].icon}</div></div>`;
}

/* ---------- ສ້າງເນື້ອຫາ ---------- */
function renderDate() {
  const d = new Date();
  $("#today").textContent = `${DAYS[d.getDay()]} ທີ ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  $("#year").textContent = d.getFullYear();
}

function renderTicker() {
  const items = NEWS.slice(0, 6).map((n) => `<a href="#" data-id="${n.id}">${esc(n.title)}</a>`).join("");
  $("#ticker").innerHTML = items + items; // ຊ້ຳສອງເທື່ອ ເພື່ອໃຫ້ເລື່ອນຕໍ່ເນື່ອງ
}

let heroIds = new Set();
function renderHero() {
  let picks = NEWS.filter((n) => n.featured).slice(0, 4);
  if (!picks.length) picks = NEWS.slice(0, Math.min(4, NEWS.length));
  heroIds = new Set(picks.map((n) => n.id));
  const [main, ...side] = picks;
  $(".hero").hidden = !main;
  if (!main) return;
  const hm = $("#heroMain");
  hm.dataset.id = main.id;
  hm.innerHTML = `${thumb(main)}
    <div class="hero__overlay">
      <span class="badge">${CATS[main.cat].name}</span>
      <h1>${esc(main.title)}</h1>
      <p>${esc(main.excerpt)}</p>
      <div class="meta">🕒 ${timeAgo(main.mins)} · 👁 ${fmtViews(main.views)}${main.credit ? ` · ${esc(main.credit)}` : ""}</div>
    </div>`;
  $("#heroSide").innerHTML = side.map((n) => `
    <article class="side-item" data-id="${n.id}">
      ${thumb(n)}
      <div class="side-item__body">
        <span class="badge badge--soft">${CATS[n.cat].name}</span>
        <h3>${esc(n.title)}</h3>
        <span class="meta">🕒 ${timeAgo(n.mins)}</span>
      </div>
    </article>`).join("");
}

const state = { cat: "all", query: "", shown: 6 };

function filtered() {
  const q = state.query.trim().toLowerCase();
  return NEWS.filter((n) => !heroIds.has(n.id) || state.cat !== "all" || q)
    .filter((n) => state.cat === "all" || n.cat === state.cat)
    .filter((n) => !q || (n.title + n.excerpt).toLowerCase().includes(q));
}

function renderGrid() {
  const list = filtered();
  const grid = $("#newsGrid");
  grid.innerHTML = list.length
    ? list.slice(0, state.shown).map((n, i) => `
      <article class="card${n.video ? " card--clip" : ""}" data-id="${n.id}" style="animation-delay:${(i % 6) * 60}ms">
        ${thumb(n)}${n.video ? `<span class="clip-badge">▶ ມີຄລິບ</span>` : ""}
        <div class="card__body">
          <span><span class="badge badge--soft">${CATS[n.cat].name}</span></span>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
          <span class="meta">🕒 ${timeAgo(n.mins)} · 👁 ${fmtViews(n.views)}</span>
        </div>
      </article>`).join("")
    : `<div class="empty">${state.query ? "ບໍ່ພົບຂ່າວທີ່ກົງກັບການຄົ້ນຫາ" : "ຍັງບໍ່ມີຂ່າວເພີ່ມເຕີມໃນໝວດນີ້"}</div>`;
  $("#loadMore").hidden = list.length <= state.shown;

  const note = $("#searchNote");
  note.hidden = !state.query;
  note.textContent = state.query ? `ຜົນການຄົ້ນຫາ “${state.query}”: ພົບ ${list.length} ຂ່າວ` : "";
}

// ສີຂອງແຕ່ລະໝວດ ສຳລັບວິດີໂອສັ້ນ
const REEL_COLORS = { economy: "#0f7b4a", society: "#1f5fbf", tech: "#6b3fd1", travel: "#d4661b", knowledge: "#0b8585", story: "#a3326e" };

function reelCard(r, i) {
  const cat = r.cat in CATS ? r.cat : "society";
  return `
    <a class="reel" href="#" data-reel="${i}" style="--c:${seriesOf(r)?.sr.color || REEL_COLORS[cat] || "#c8102e"}" aria-label="ເບິ່ງວິດີໂອ ${esc(r.title)}">
      <div class="reel__cover">
        ${r.poster ? `<img src="${esc(r.poster)}" alt="" loading="lazy">` : `<div class="art art--${cat}" aria-hidden="true">${CATS[cat].icon}</div>`}
        <span class="reel__play" aria-hidden="true">▶</span>
        ${r.len ? `<span class="reel__len">${esc(r.len)}</span>` : ""}
      </div>
      <div class="reel__cap">${seriesOf(r) ? `<span class="reel__tag">${seriesOf(r).sr.icon} ${esc(seriesOf(r).sr.name)} · EP ${seriesOf(r).ep}</span>` : r.tag ? `<span class="reel__tag">🎬 ${esc(r.tag)}</span>` : ""}<span class="reel__cat">${CATS[cat].icon} ${CATS[cat].name}</span>${esc(r.title)}</div>
    </a>`;
}

// ຊີຣີ: ລວມທຸກ EP ໄວ້ແຖວດຽວ ລຽງຕາມລຳດັບ (ຮູ້ຈາກຊື່ວິດີໂອ)
const SERIES = [
  { id: "lvw", name: "ລາວ VS ໂລກ", icon: "🌏", color: "#b3121f", re: /^ລາວ\s*VS\s*ໂລກ\s*(?:\|\s*)?EP\s*(\d+)/i },
];
const seriesOf = (r) => {
  for (const sr of SERIES) { const m = String(r.title || "").match(sr.re); if (m) return { sr, ep: +m[1] }; }
  return null;
};

let reelTab = "all"; // ແທັບໝວດ ໃນແຖວວິດີໂອ (ແບບຫຍໍ້)

function renderReels() {
  $$("[data-reel-count]").forEach((el) => { el.textContent = `${REELS.length} ຄລິບ`; });
  const catOf = (r) => (r.cat in CATS ? r.cat : "society");
  const all = REELS.map((r, i) => [r, i]);
  // ຈັດກຸ່ມຕາມໝວດ (ຕາມລຳດັບໃນເມນູ); ເລືອກໝວດໃນໜ້າເວັບແລ້ວ ສະແດງສະເພາະໝວດນັ້ນ
  // ກຸ່ມຊີຣີ ມາກ່ອນ; ໃນມຸມມອງລວມ EP ຂອງຊີຣີ ບໍ່ຊ້ຳໃນກຸ່ມໝວດ
  const inAll = state.cat === "all";
  const seriesGroups = inAll ? SERIES
    .map((sr) => [sr.id, all.filter(([r]) => seriesOf(r)?.sr === sr).sort((a, b) => seriesOf(a[0]).ep - seriesOf(b[0]).ep)])
    .filter(([, list]) => list.length) : [];
  const catGroups = Object.keys(CATS)
    .filter((c) => inAll || c === state.cat)
    .map((c) => [c, all.filter(([r]) => catOf(r) === c && !(inAll && seriesOf(r)))])
    .filter(([, list]) => list.length);
  const groups = [...seriesGroups, ...catGroups];
  $("#videos").hidden = !groups.length;
  const wrap = $("#reels");
  const SR = Object.fromEntries(SERIES.map((sr) => [sr.id, sr]));
  const color = (c) => SR[c]?.color || REEL_COLORS[c] || "#c8102e";
  const label = (c) => SR[c] ? `${SR[c].icon} ${SR[c].name}` : `${CATS[c].icon} ${CATS[c].name}`;

  if (wrap.classList.contains("is-all") || state.cat !== "all") {
    // ເບິ່ງທັງໝົດ: ແຍກເປັນກຸ່ມ ມີຫົວຂໍ້ນ້ອຍ ແລະ ສີຂອງແຕ່ລະໝວດ
    wrap.innerHTML = groups.map(([c, list]) => `
      <div class="rgroup" style="--c:${color(c)}">
        <h3 class="rgroup__title"><span class="rgroup__icon">${SR[c] ? SR[c].icon : CATS[c].icon}</span>${SR[c] ? SR[c].name : CATS[c].name}${SR[c] ? `<em class="rgroup__badge">ຊີຣີ</em>` : ""}<small>${list.length} ຄລິບ</small></h3>
        <div class="reels">${list.map(([r, i]) => reelCard(r, i)).join("")}</div>
      </div>`).join("");
    return;
  }
  // ແບບຫຍໍ້: ແທັບໝວດ + ແຖວດຽວ
  if (reelTab !== "all" && !groups.some(([c]) => c === reelTab)) reelTab = "all";
  const shown = reelTab === "all" ? all : groups.find(([c]) => c === reelTab)[1];
  wrap.innerHTML = `
    <div class="rtabs" role="tablist">
      <button class="rtab${reelTab === "all" ? " is-active" : ""}" data-rtab="all" style="--c:#c8102e">ທັງໝົດ<small>${all.length}</small></button>
      ${groups.map(([c, list]) => `<button class="rtab${reelTab === c ? " is-active" : ""}" data-rtab="${c}" style="--c:${color(c)}">${label(c)}<small>${list.length}</small></button>`).join("")}
    </div>
    <div class="reels">${shown.map(([r, i]) => reelCard(r, i)).join("")}</div>`;
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-rtab]");
  if (!t) return;
  reelTab = t.dataset.rtab;
  const x = $(".rtabs")?.scrollLeft || 0;
  renderReels();
  const tabs = $(".rtabs"), on = $(".rtab.is-active");
  if (tabs && on) { tabs.scrollLeft = x; tabs.scrollTo({ left: on.offsetLeft - 16, behavior: "smooth" }); }
});

/* ---------- ຫຼິ້ນວິດີໂອ ---------- */
// ແປງລິ້ງເປັນ embed: MP4 ຫຼິ້ນໂດຍກົງ, TikTok / YouTube / Facebook ໃຊ້ iframe
function embedFor(url) {
  const u = String(url || "").trim();
  if (!u) return null;
  let m;
  if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u) || /\/storage\/v1\/object\/public\//.test(u)) return { type: "video", src: u };
  if ((m = u.match(/tiktok\.com\/.*\/video\/(\d+)/))) return { type: "iframe", src: `https://www.tiktok.com/embed/v2/${m[1]}` };
  if ((m = u.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/))) return { type: "iframe", src: `https://www.youtube.com/embed/${m[1]}?autoplay=1&playsinline=1` };
  if (/(facebook\.com|fb\.watch)\//.test(u)) return { type: "iframe", src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false&autoplay=true` };
  if (/^https?:\/\//.test(u)) return { type: "link", src: u };
  return { type: "video", src: u };
}

let vIndex = 0;
let vLastFocus = null;
function openVideo(i) {
  if (!REELS.length) return;
  vIndex = (i + REELS.length) % REELS.length;
  const r = REELS[vIndex];
  const e = embedFor(r.src);
  const frame = $("#vFrame");
  frame.replaceChildren();
  const msg = (text) => {
    const box = document.createElement("div");
    box.className = "vbox__msg";
    box.textContent = text;
    return box;
  };
  if (!e) {
    frame.append(msg("ວິດີໂອນີ້ຍັງບໍ່ມີລິ້ງ"));
  } else if (e.type === "video") {
    const v = document.createElement("video");
    Object.assign(v, { src: e.src, controls: true, autoplay: true, playsInline: true, preload: "metadata" });
    if (r.poster) v.poster = r.poster;
    v.addEventListener("error", () => frame.replaceChildren(msg("ໂຫຼດວິດີໂອບໍ່ໄດ້ ກະລຸນາລອງໃໝ່")));
    v.addEventListener("ended", () => { if (REELS.length > 1) openVideo(vIndex + 1); });
    frame.append(v);
  } else if (e.type === "iframe") {
    const f = document.createElement("iframe");
    Object.assign(f, { src: e.src, title: r.title, allowFullscreen: true });
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.append(f);
  } else {
    const box = msg("ວິດີໂອນີ້ເປີດໄດ້ໃນເວັບຕົ້ນທາງ");
    const a = document.createElement("a");
    Object.assign(a, { href: e.src, target: "_blank", rel: "noopener", className: "btn", textContent: "ເປີດວິດີໂອ ↗" });
    box.append(a);
    frame.append(box);
  }
  $("#vTitle").textContent = r.title;
  $("#vPrev").hidden = $("#vNext").hidden = REELS.length < 2;
  const m = $("#videoModal");
  if (m.hidden) {
    vLastFocus = document.activeElement;
    m.hidden = false;
    document.body.style.overflow = "hidden";
  }
}
function closeVideo() {
  $("#vFrame").replaceChildren(); // ຢຸດວິດີໂອ
  $("#videoModal").hidden = true;
  document.body.style.overflow = "";
  vLastFocus?.focus();
}

function renderSidebar() {
  $("#popular").innerHTML = [...NEWS].sort((a, b) => b.views - a.views).slice(0, 5)
    .map((n) => `<li data-id="${n.id}"><span>${esc(n.title)}</span></li>`).join("");

}

/* ---------- ໜ້າຕ່າງອ່ານຂ່າວ ---------- */
// ເຮັດໃຫ້ລິ້ງທີ່ມາ (https://...) ກົດໄດ້ ຫຼັງ escape ແລ້ວ
const linkify = (t) => esc(t).replace(/https?:\/\/[^\s<]+[^\s<.,)]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
let lastFocus = null;
function openArticle(id) {
  const n = NEWS.find((x) => String(x.id) === String(id));
  if (!n) return;
  lastFocus = document.activeElement;
  const clip = n.video
    ? `<video class="modal__video" src="${esc(n.video)}" poster="${esc(n.video.replace(/\.mp4$/, ".jpg"))}" controls playsinline preload="metadata"></video>`
    : "";
  $("#modalImg").innerHTML = clip + (n.img
    ? [n.img, ...(n.images || [])].map((src, i) => `<img class="modal__full" src="${esc(src)}" alt="${esc(n.title)}${i ? " (" + (i + 1) + ")" : ""}" loading="lazy">`).join("")
    : thumb(n));
  $("#modalCat").textContent = CATS[n.cat].name;
  $("#modalTitle").textContent = n.title;
  $("#modalMeta").textContent = `ໂດຍ ກອງບັນນາທິການ OhNews · ${timeAgo(n.mins)} · ອ່ານ ${fmtViews(n.views)} ຄັ້ງ${n.credit ? " · " + n.credit : ""}`;
  const paras = (n.content || "").split(/\n+/).map((t) => t.trim()).filter(Boolean);
  $("#modalText").innerHTML = `<p><strong>${esc(n.excerpt)}</strong></p>` + (paras.length
    ? paras.map((t) => `<p>${linkify(t)}</p>`).join("")
    : `
    <p>ນີ້ແມ່ນເນື້ອຫາຕົວຢ່າງ ສຳລັບສະແດງໂຄງສ້າງໜ້າອ່ານຂ່າວຂອງ OhNews. ເມື່ອນຳໃຊ້ແທ້ ໃຫ້ໃສ່ເນື້ອຂ່າວເຕັມ ແຫຼ່ງຂ່າວ ແລະ ຮູບພາບທີ່ກ່ຽວຂ້ອງ.</p>
    <p>ແຕ່ລະຂ່າວສາມາດແນບວິດີໂອສັ້ນແນວຕັ້ງ 9:16 ຈາກ Facebook ຫຼື TikTok ຂອງ Oh News ເພື່ອໃຫ້ຜູ້ອ່ານເບິ່ງສະຫຼຸບໄດ້ພາຍໃນ 1 ນາທີ.</p>`);
  const m = $("#modal");
  m.hidden = false;
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#news-${n.id}`);
  $(".modal__close").focus();
}
function closeArticle() {
  $$("#modalImg video").forEach((v) => v.pause());
  $("#modal").hidden = true;
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
  lastFocus?.focus();
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("is-show"), 2200);
}

/* ---------- ເຫດການ ---------- */
function showAllReels(all) {
  if (all && state.cat !== "all") setCategory("all");
  $("#reels").classList.toggle("is-all", all);
  renderReels();
  const b = $("#reelsAll");
  b.textContent = all ? "← ຫຍໍ້ລົງ" : "ເບິ່ງທັງໝົດ →";
  b.setAttribute("aria-expanded", String(all));
  $("#videos").scrollIntoView({ behavior: "smooth", block: "start" });
}

function setCategory(cat) {
  state.cat = cat;
  state.shown = 6;
  $$(".chip").forEach((c) => c.classList.toggle("is-active", c.dataset.cat === cat));
  $$(".nav__link[data-cat]").forEach((c) => c.classList.toggle("is-active", c.dataset.cat === cat));
  renderGrid();
  renderReels();
}

function bindEvents() {
  // ເປີດຂ່າວ ເມື່ອກົດການ໌ດໃດໜຶ່ງ
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-id]");
    if (el) { e.preventDefault(); openArticle(el.dataset.id); }
    if (e.target.closest("[data-close]")) closeArticle();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#modal").hidden) closeArticle();
  });

  $("#chips").addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (c) setCategory(c.dataset.cat);
  });
  $$(".nav__link[data-cat]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    setCategory(a.dataset.cat);
    closeMenu();
    if (a.dataset.cat !== "all") $("#latestTitle").scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  $("#loadMore").addEventListener("click", () => { state.shown += 6; renderGrid(); });

  // "ເບິ່ງທັງໝົດ": ສະແດງວິດີໂອສັ້ນທຸກໂຕ (ທຸກໝວດ) ເປັນຕາຕະລາງ; ກົດອີກເທື່ອເພື່ອຫຍໍ້
  $("#reelsAll").addEventListener("click", (e) => {
    e.preventDefault();
    showAllReels(!$("#reels").classList.contains("is-all"));
  });
  // ປຸ່ມ "ວິດີໂອສັ້ນ" ໃນເມນູ: ເປີດວິດີໂອທັງໝົດ
  $$(".nav__link--video").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    closeMenu();
    showAllReels(true);
  }));

  const input = $("#searchInput");
  let tmr;
  input.addEventListener("input", () => {
    clearTimeout(tmr);
    tmr = setTimeout(() => { state.query = input.value; state.shown = 6; renderGrid(); }, 200);
  });
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.query = input.value; renderGrid();
    $("#latestTitle").scrollIntoView({ behavior: "smooth" });
  });

  // ເມນູມືຖື
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = !burger.classList.contains("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    $("#nav").classList.toggle("is-open", open);
    $(".header").classList.toggle("search-open", open);
  });

  // ໂໝດມືດ
  const saved = localStorage.getItem("ohnews-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const tbtn = $("#themeToggle");
  const syncIcon = () => (tbtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙");
  syncIcon();
  tbtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("ohnews-theme", next);
    syncIcon();
  });

  // ປຸ່ມກັບຂຶ້ນເທິງ
  const top = $("#toTop");
  addEventListener("scroll", () => top.classList.toggle("is-show", scrollY > 600), { passive: true });
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  $("#newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("✅ ຂອບໃຈ! ທ່ານຈະໄດ້ຮັບຂ່າວທຸກເຊົ້າ");
  });

  $("#copyLink").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); toast("📋 ສຳເນົາລິ້ງແລ້ວ"); }
    catch { toast("ບໍ່ສາມາດສຳເນົາລິ້ງໄດ້"); }
  });

  // ວິດີໂອສັ້ນ
  $("#reels").addEventListener("click", (e) => {
    const r = e.target.closest("[data-reel]");
    if (r) { e.preventDefault(); openVideo(Number(r.dataset.reel)); }
  });
  $("#videoModal").addEventListener("click", (e) => { if (e.target.closest("[data-vclose]")) closeVideo(); });
  $("#vPrev").addEventListener("click", () => openVideo(vIndex - 1));
  $("#vNext").addEventListener("click", () => openVideo(vIndex + 1));
  document.addEventListener("keydown", (e) => {
    if ($("#videoModal").hidden) return;
    if (e.key === "Escape") closeVideo();
    if (e.key === "ArrowRight") openVideo(vIndex + 1);
    if (e.key === "ArrowLeft") openVideo(vIndex - 1);
  });
}

function closeMenu() {
  $("#burger").classList.remove("is-open");
  $("#nav").classList.remove("is-open");
  $(".header").classList.remove("search-open");
}

/* ---------- ເລີ່ມ ---------- */
function renderAll() {
  renderTicker();
  renderHero();
  renderGrid();
  renderSidebar();
}

// ໂພສປະຈຳວັນ ຈາກໄຟລ໌ data/posts.json (ສະແດງໄດ້ທັນທີ ບໍ່ຕ້ອງລັອກອິນ)
async function loadStaticPosts() {
  try {
    const r = await fetch("data/posts.json", { cache: "no-cache" });
    if (!r.ok) return [];
    const rows = await r.json();
    return rows.map((x) => ({ ...OhDB.toItem(x), id: x.key, images: x.images || [], video: x.video || null }));
  } catch { return []; }
}

async function loadDBNews() {
  if (!window.OhDB?.ready) return null;
  const { data, error } = await OhDB.client
    .from("news").select("*").eq("published", true)
    .order("created_at", { ascending: false }).limit(100);
  if (error) { console.error("OhNews: ໂຫຼດຂ່າວບໍ່ສຳເລັດ", error); return null; }
  return data.map(OhDB.toItem);
}

// ລວມຂ່າວຈາກຖານຂໍ້ມູນ + ໄຟລ໌; ຖ້າຫົວຂໍ້ຊ້ຳ ໃຊ້ສະບັບໃນຖານຂໍ້ມູນ
async function loadNews() {
  const [stat, db] = await Promise.all([loadStaticPosts(), loadDBNews()]);
  const base = db ?? NEWS;
  const fileByTitle = new Map(stat.map((n) => [n.title.trim(), n]));
  for (const n of base) {
    const f = fileByTitle.get(n.title.trim());
    if (!f) continue;
    if (f.content.length > n.content.length) n.content = f.content; // ເນື້ອຫາເຕັມຈາກໄຟລ໌
    // ຮູບຈາກໄຟລ໌ໃໝ່ກວ່າ (ເຊັ່ນ ອິນໂຟກຣາຟິກທີ່ອອກແບບໃໝ່) ແທນຮູບໃນເວັບເກົ່າ
    if (f.img && (!n.img || n.img.startsWith("img/"))) { n.img = f.img; if (f.credit) n.credit = f.credit; }
    if (f.images?.length) n.images = f.images;
    if (f.video) n.video = f.video;
    if (f.cat && f.cat !== n.cat) n.cat = f.cat; // ໝວດໃໝ່ (ຄວາມຮູ້ / ເລົ່າເລື່ອງ) ຈາກໄຟລ໌
  }
  const titles = new Set(base.map((n) => n.title.trim()));
  NEWS = [...base, ...stat.filter((n) => !titles.has(n.title.trim()))].sort((a, b) => a.mins - b.mins);
  renderAll();
}

const fmtRate = (n) => Number(n).toLocaleString("en-US",
  n >= 1000 ? { maximumFractionDigits: 0 } : n >= 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { minimumFractionDigits: 4, maximumFractionDigits: 4 });

async function loadRates() {
  for (const url of RATES_URLS) {
    try {
      const r = await fetch(url, { cache: "no-cache" });
      if (!r.ok) continue;
      const d = await r.json();
      if (!Array.isArray(d.rates) || !d.rates.length) continue;
      $("#rates").innerHTML = d.rates.map((x) =>
        `<tr><td title="${esc(x.name)}">${esc(x.code)}</td><td>${fmtRate(x.buy)}</td><td>${fmtRate(x.sell)}</td></tr>`).join("");
      const [y, m, day] = String(d.date).split("-");
      const note = $("#ratesNote");
      note.textContent = `ອັບເດດ ${day}/${m}/${y} · ທີ່ມາ: `;
      const a = document.createElement("a");
      Object.assign(a, { href: d.source_url, target: "_blank", rel: "noopener", textContent: "ທະນາຄານການຄ້າຕ່າງປະເທດລາວ (BCEL)" });
      note.append(a);
      return;
    } catch { /* ລອງແຫຼ່ງຖັດໄປ */ }
  }
  $("#ratesNote").textContent = "ໂຫຼດອັດຕາແລກປ່ຽນບໍ່ໄດ້ ກະລຸນາລອງໃໝ່ພາຍຫຼັງ";
}

async function loadVideosFromDB() {
  if (!window.OhDB?.ready) return;
  const { data, error } = await OhDB.client
    .from("videos").select("*").eq("published", true)
    .order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  if (error || !data?.length) return; // ຍັງບໍ່ມີຕາຕະລາງ ຫຼື ບໍ່ມີວິດີໂອ: ໃຊ້ລາຍການໃນໄຟລ໌
  const fileBySrc = Object.fromEntries(REELS.map((v) => [v.src, v]));
  const fromDB = data.map((v) => ({ ...(fileBySrc[v.video_url] || {}), title: v.title, src: v.video_url, poster: v.poster_url, len: v.duration, cat: v.category }));
  // ວິດີໂອໃໝ່ໃນໄຟລ໌ທີ່ຍັງບໍ່ຢູ່ໃນຖານຂໍ້ມູນ ສະແດງກ່ອນ
  const have = new Set(fromDB.map((v) => v.src));
  REELS = [...REELS.filter((v) => !have.has(v.src)), ...fromDB];
  renderReels();
}

renderDate();
renderAll();
loadVideosFromDB();
renderReels();
bindEvents();
loadRates();

// ລິ້ງໝວດຈາກໜ້າອື່ນ ເຊັ່ນ index.html#cat-economy
function routeCategory() {
  if (location.hash === "#videos") { showAllReels(true); return; }
  const c = location.hash.match(/^#cat-(economy|society|tech|travel|knowledge|story)$/);
  if (!c) return;
  setCategory(c[1]);
  $("#latestTitle").scrollIntoView({ behavior: "smooth", block: "start" });
}
addEventListener("hashchange", routeCategory);

loadNews().finally(() => {
  const m = location.hash.match(/^#news-([\w-]+)$/);
  if (m) openArticle(m[1]);
  routeCategory();
});
