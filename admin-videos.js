/* OhNews — ຈັດການວິດີໂອສັ້ນ (ເພີ່ມ, ແກ້ໄຂ, ລຶບ, ອັບໂຫຼດ MP4) */
{
  const $ = (s) => document.querySelector(s);
  const db = window.OhDB;
  const BUCKET = "news-videos";
  const IMG_BUCKET = "news-images";
  const MAX_VIDEO = 50 * 1024 * 1024;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toast = (m) => window.ohAdmin?.toast(m);

  let vids = [];
  let isAdmin = false;

  const sourceName = (u) =>
    /tiktok\.com/.test(u) ? "TikTok" :
    /(facebook\.com|fb\.watch)/.test(u) ? "Facebook" :
    /(youtube\.com|youtu\.be)/.test(u) ? "YouTube" :
    /\/storage\/v1\//.test(u) ? "MP4 (Supabase)" : "MP4";

  // ລິ້ງແບບ videos/x.mp4 ຢູ່ໃນເວັບດຽວກັນ: ສະແດງຮູບປົກໃນໜ້າແອດມິນໄດ້ເລີຍ
  async function load() {
    const { data, error } = await db.client.from("videos").select("*")
      .order("sort_order", { ascending: true }).order("created_at", { ascending: false });
    $("#vSetup").hidden = !error;
    $("#vNewBtn").disabled = !!error || !isAdmin;
    $("#vImportBtn").disabled = !!error || !isAdmin;
    if (error) { vids = []; render(); return; }
    vids = data;
    render();
  }

  function render() {
    const pub = vids.filter((v) => v.published).length;
    $("#vCountLine").textContent = `ທັງໝົດ ${vids.length} ວິດີໂອ · ເຜີຍແຜ່ ${pub}`;
    $("#vRows").innerHTML = vids.length ? vids.map((v) => `
      <tr>
        <td><div class="mini mini--tall">${v.poster_url ? `<img src="${esc(v.poster_url)}" alt="" loading="lazy">` : "▶"}</div></td>
        <td class="t">${esc(v.title)}<small>${v.duration ? "⏱ " + esc(v.duration) : ""}</small></td>
        <td><b>${sourceName(v.video_url)}</b><div class="src">${esc(v.video_url)}</div></td>
        <td><span class="pill ${v.published ? "pill--on" : "pill--off"}">${v.published ? "ເຜີຍແຜ່" : "ເຊື່ອງໄວ້"}</span></td>
        <td>${v.sort_order}</td>
        <td class="acts">
          <a class="icon-btn" href="${esc(v.video_url)}" target="_blank" rel="noopener">▶ ເບິ່ງ</a>
          <button class="icon-btn" data-vedit="${v.id}" ${isAdmin ? "" : "disabled"}>✎ ແກ້ໄຂ</button>
          <button class="icon-btn" data-vdel="${v.id}" ${isAdmin ? "" : "disabled"}>🗑 ລຶບ</button>
        </td>
      </tr>`).join("")
      : `<tr class="empty-row"><td colspan="6">ຍັງບໍ່ມີວິດີໂອ ກົດ "＋ ເພີ່ມວິດີໂອ" ເພື່ອເລີ່ມ</td></tr>`;
  }

  // ---------- ຟອມ ----------
  const F = (id) => $("#v_" + id);
  function openEditor(v) {
    $("#vEditForm").reset();
    $("#vEditMsg").textContent = "";
    $("#vEditTitle").textContent = v ? "ແກ້ໄຂວິດີໂອ" : "ເພີ່ມວິດີໂອ";
    F("id").value = v?.id ?? "";
    F("title").value = v?.title ?? "";
    F("url").value = v?.video_url ?? "";
    F("poster").value = v?.poster_url ?? "";
    F("duration").value = v?.duration ?? "";
    F("category").value = v?.category ?? "society";
    F("sort").value = v?.sort_order ?? (vids.length ? Math.max(...vids.map((x) => x.sort_order)) + 1 : 1);
    F("published").checked = v ? v.published : true;
    $("#vEditModal").hidden = false;
    F("title").focus();
  }

  // ອ່ານຄວາມຍາວຈາກໄຟລ໌ວິດີໂອ ໃສ່ໃຫ້ອັດຕະໂນມັດ
  F("file").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > MAX_VIDEO) { $("#vEditMsg").textContent = "ໄຟລ໌ໃຫຍ່ເກີນ 50 MB: ກະລຸນາບີບອັດກ່ອນ ຫຼື ໃຊ້ລິ້ງ TikTok/Facebook ແທນ"; return; }
    $("#vEditMsg").textContent = "";
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => {
      const s = Math.round(probe.duration || 0);
      if (s && !F("duration").value) F("duration").value = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      URL.revokeObjectURL(probe.src);
    };
    probe.src = URL.createObjectURL(f);
  });

  async function upload(bucket, file) {
    const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const { error } = await db.client.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return db.client.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  }

  $("#vEditForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("#vSaveBtn");
    const file = F("file").files[0];
    const posterFile = F("posterFile").files[0];
    if (!file && !F("url").value.trim()) { $("#vEditMsg").textContent = "ກະລຸນາໃສ່ລິ້ງວິດີໂອ ຫຼື ເລືອກໄຟລ໌ MP4"; return; }
    if (file && file.size > MAX_VIDEO) { $("#vEditMsg").textContent = "ໄຟລ໌ໃຫຍ່ເກີນ 50 MB"; return; }
    btn.disabled = true;
    btn.textContent = "ກຳລັງບັນທຶກ...";
    $("#vProgress").hidden = !(file || posterFile);
    $("#vEditMsg").textContent = "";
    try {
      const video_url = file ? await upload(BUCKET, file) : F("url").value.trim();
      const poster_url = posterFile ? await upload(IMG_BUCKET, posterFile) : (F("poster").value.trim() || null);
      const record = {
        title: F("title").value.trim(),
        video_url,
        poster_url,
        duration: F("duration").value.trim() || null,
        category: F("category").value,
        sort_order: parseInt(F("sort").value, 10) || 0,
        published: F("published").checked,
      };
      const id = F("id").value;
      const { error } = id
        ? await db.client.from("videos").update(record).eq("id", id)
        : await db.client.from("videos").insert(record);
      if (error) throw error;
      $("#vEditModal").hidden = true;
      toast(id ? "✅ ແກ້ໄຂວິດີໂອແລ້ວ" : "✅ ເພີ່ມວິດີໂອແລ້ວ");
      await load();
    } catch (err) {
      $("#vEditMsg").textContent = "ບັນທຶກບໍ່ສຳເລັດ: " + (err.message || err);
    } finally {
      btn.disabled = false;
      btn.textContent = "ບັນທຶກ";
      $("#vProgress").hidden = true;
    }
  });

  // ---------- ປຸ່ມ ----------
  $("#vNewBtn").addEventListener("click", () => openEditor(null));

  // ນຳເຂົ້າວິດີໂອໃໝ່ຈາກ data/videos.json (ຂ້າມໂຕທີ່ມີລິ້ງດຽວກັນຢູ່ແລ້ວ)
  $("#vImportBtn").addEventListener("click", async () => {
    const btn = $("#vImportBtn");
    btn.disabled = true;
    try {
      const r = await fetch("data/videos.json", { cache: "no-cache" });
      if (!r.ok) throw new Error("ບໍ່ພົບໄຟລ໌ data/videos.json");
      const have = new Set(vids.map((v) => v.video_url));
      const fresh = (await r.json()).filter((v) => !have.has(v.video_url))
        .map(({ title, video_url, poster_url, duration, category, sort_order }) =>
          ({ title, video_url, poster_url, duration, category, sort_order: sort_order ?? 0, published: true }));
      if (!fresh.length) { toast("ວິດີໂອທັງໝົດຢູ່ໃນຖານຂໍ້ມູນແລ້ວ"); return; }
      const { error } = await db.client.from("videos").insert(fresh);
      if (error) throw error;
      toast(`✅ ນຳເຂົ້າ ${fresh.length} ວິດີໂອແລ້ວ`);
      await load();
    } catch (err) {
      toast("⚠️ ນຳເຂົ້າບໍ່ສຳເລັດ: " + (err.message || err));
    } finally {
      btn.disabled = !isAdmin;
    }
  });
  document.addEventListener("click", (e) => {
    const ed = e.target.closest("[data-vedit]");
    if (ed) openEditor(vids.find((v) => String(v.id) === ed.dataset.vedit));
    const del = e.target.closest("[data-vdel]");
    if (del) {
      const v = vids.find((x) => String(x.id) === del.dataset.vdel);
      $("#delTitle").textContent = "ລຶບວິດີໂອນີ້ບໍ?";
      $("#delText").textContent = v ? `“${v.title}”` : "";
      window.ohAdmin.setDeleteHandler(async () => {
        const btn = $("#confirmDelete");
        btn.disabled = true;
        const { error } = await db.client.from("videos").delete().eq("id", v.id);
        btn.disabled = false;
        $("#deleteModal").hidden = true;
        $("#delTitle").textContent = "ລຶບຂ່າວນີ້ບໍ?";
        if (error) { toast("⚠️ ລຶບບໍ່ສຳເລັດ: " + error.message); return; }
        toast("🗑 ລຶບວິດີໂອແລ້ວ");
        await load();
      });
      $("#deleteModal").hidden = false;
    }
  });

  document.addEventListener("ohadmin:ready", (e) => {
    isAdmin = e.detail.isAdmin;
    load();
  });
}
