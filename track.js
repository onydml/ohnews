/* OhNews: ນັບການເຂົ້າຊົມ + ຄົນອອນລາຍ (ບໍ່ເກັບຂໍ້ມູນສ່ວນຕົວ, ບໍ່ໃຊ້ cookie ຕິດຕາມ) */
window.OhStats = (() => {
  const cfg = window.OHNEWS_CONFIG || {};
  const ok = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.fetch);
  const rpc = (name, body) => fetch(`${cfg.SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: cfg.SUPABASE_ANON_KEY, Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
    keepalive: true,
  });

  let visitor = "";
  try {
    visitor = localStorage.getItem("ohnews_vid") || "";
    if (!visitor) {
      visitor = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2)).replace(/-/g, "");
      localStorage.setItem("ohnews_vid", visitor);
    }
  } catch { visitor = "anon" + Math.random().toString(36).slice(2, 12); }
  const device = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "desktop";
  const isAdmin = /admin\.html$/.test(location.pathname);

  const ping = (isView) => {
    if (!ok || isAdmin) return Promise.resolve();
    const path = location.pathname.replace(/^.*\/ohnews/, "") || "/";
    return rpc("ohnews_ping", { p_visitor: visitor, p_path: path, p_device: device, p_is_view: isView }).catch(() => {});
  };
  const stats = async () => {
    if (!ok) return null;
    try {
      const r = await rpc("ohnews_stats");
      return r.ok ? await r.json() : null;
    } catch { return null; }
  };

  // ເປີດໜ້າ = 1 ການເຂົ້າຊົມ; ຢູ່ໃນໜ້າ = ແຈ້ງອອນລາຍທຸກ 60 ວິ (ສະເພາະຕອນເບິ່ງແທັບນີ້ຢູ່)
  ping(true);
  setInterval(() => { if (document.visibilityState === "visible") ping(false); }, 60000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") ping(false); });

  // ກ່ອງນ້ອຍ "ອອນລາຍ / ມື້ນີ້" (ຖ້າໜ້ານັ້ນມີ [data-live-stats])
  const fmt = (n) => Number(n || 0).toLocaleString("en-US");
  async function paintLive() {
    const els = document.querySelectorAll("[data-live-stats]");
    const side = document.querySelector("[data-side-stats]");
    if (!els.length && !side) return;
    const s = await stats();
    if (side) {
      side.hidden = !s;
      if (s) {
        side.querySelectorAll("[data-s]").forEach((el) => { el.textContent = fmt(el.dataset.s === "online" ? Math.max(1, s.online) : s[el.dataset.s]); });
        const since = side.querySelector("[data-s-since]");
        if (since && s.since) { const [y, m, d] = s.since.split("-").map(Number); since.textContent = `ນັບແຕ່ ${d}/${m}/${y}`; }
      }
    }
    els.forEach((el) => {
      if (!s) { el.hidden = true; return; }
      el.hidden = false;
      el.innerHTML = `<span class="live-dot" aria-hidden="true"></span>ອອນລາຍ <b>${fmt(Math.max(1, s.online))}</b> · ມື້ນີ້ <b>${fmt(s.views_today)}</b> ເທື່ອ`;
    });
  }
  setTimeout(paintLive, 1200);
  setInterval(paintLive, 20000);

  return { stats, ping, fmt };
})();
