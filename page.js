/* OhNews — ສະຄຣິບສຳລັບໜ້າຂໍ້ມູນ: ວັນທີ, ໂໝດມືດ, ເມນູມືຖື, ປຸ່ມກັບຂຶ້ນເທິງ */
{
  const $ = (s) => document.querySelector(s);
  const DAYS = ["ວັນອາທິດ", "ວັນຈັນ", "ວັນອັງຄານ", "ວັນພຸດ", "ວັນພະຫັດ", "ວັນສຸກ", "ວັນເສົາ"];
  const MONTHS = ["ມັງກອນ", "ກຸມພາ", "ມີນາ", "ເມສາ", "ພຶດສະພາ", "ມິຖຸນາ", "ກໍລະກົດ", "ສິງຫາ", "ກັນຍາ", "ຕຸລາ", "ພະຈິກ", "ທັນວາ"];
  const d = new Date();
  $("#today").textContent = `${DAYS[d.getDay()]} ທີ ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  $("#year").textContent = d.getFullYear();

  // ໂໝດມືດ (ໃຊ້ຄ່າດຽວກັບໜ້າຫຼັກ)
  const tbtn = $("#themeToggle");
  try { const t = localStorage.getItem("ohnews-theme"); if (t) document.documentElement.dataset.theme = t; } catch {}
  const sync = () => (tbtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙");
  sync();
  tbtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ohnews-theme", next); } catch {}
    sync();
  });

  // ເມນູມືຖື
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = !burger.classList.contains("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    $("#nav").classList.toggle("is-open", open);
  });

  // ປຸ່ມກັບຂຶ້ນເທິງ
  const top = $("#toTop");
  addEventListener("scroll", () => top.classList.toggle("is-show", scrollY > 500), { passive: true });
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}
