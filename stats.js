/* OhNews: ໜ້າສະຖິຕິຜູ້ເຂົ້າຊົມ (ດຶງໃໝ່ທຸກ 15 ວິນາທີ) */
{
  const $ = (s) => document.querySelector(s);
  const fmt = (n) => (n == null ? "0" : Number(n).toLocaleString("en-US"));
  const MONTHS = ["ມ.ກ", "ກ.ພ", "ມ.ນ", "ມ.ສ", "ພ.ພ", "ມິ.ຖ", "ກ.ລ", "ສ.ຫ", "ກ.ຍ", "ຕ.ລ", "ພ.ຈ", "ທ.ວ"];
  const dmy = (iso) => { const [y, m, d] = String(iso).split("-").map(Number); return `${d}/${m}/${y}`; };
  const short = (iso) => { const [, m, d] = String(iso).split("-").map(Number); return `${d} ${MONTHS[m - 1]}`; };

  // ນັບຂ່າວ ແລະ ຄລິບຈາກໄຟລ໌ຂອງເວັບ
  fetch("data/posts.json", { cache: "no-store" }).then((r) => r.json()).then((d) => { $("#stPosts").textContent = fmt(d.length); }).catch(() => {});
  fetch("app.js", { cache: "no-store" }).then((r) => r.text()).then((t) => {
    const n = new Set((t.match(/src: "videos\/[^"]+"/g) || [])).size;
    $("#stClips").textContent = fmt(n);
  }).catch(() => {});

  async function paint() {
    const s = await window.OhStats?.stats();
    if (!s) {
      $("#stNotice").hidden = false;
      $("#stUpdated").textContent = "ຍັງບໍ່ໄດ້ເລີ່ມນັບ";
      return;
    }
    $("#stNotice").hidden = true;
    if (s.online < 1) s.online = 1; // ຢ່າງໜ້ອຍກໍມີທ່ານ
    document.querySelectorAll("[data-k]").forEach((el) => {
      el.textContent = fmt(s[el.dataset.k]) + (el.dataset.suffix || "");
    });
    document.querySelectorAll("[data-since]").forEach((el) => { el.textContent = s.since ? `ນັບແຕ່ ${dmy(s.since)}` : ""; });
    $("#stPeakDate").textContent = s.peak_date ? `(${dmy(s.peak_date)})` : "";

    const days = s.last_14 || [];
    const max = Math.max(1, ...days.map((x) => x.n));
    $("#stChart").innerHTML = days.map((x, i) => `
      <div class="st-bar${i === days.length - 1 ? " is-today" : ""}" style="height:${Math.max(2, (x.n / max) * 100)}%" title="${short(x.d)}: ${fmt(x.n)}">
        <i>${fmt(x.n)}</i><small>${i === days.length - 1 ? "ມື້ນີ້" : short(x.d)}</small>
      </div>`).join("");

    const t = new Date();
    $("#stUpdated").textContent = `ອັບເດດ ${t.toLocaleTimeString("en-GB")}`;
  }
  setTimeout(paint, 600); // ລໍໃຫ້ການເຂົ້າຊົມນີ້ຖືກນັບກ່ອນ
  setInterval(paint, 15000);
}
