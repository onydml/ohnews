/* OhNews — ໜ້າຈັດການຂ່າວ: ລັອກອິນ, ເພີ່ມ, ແກ້ໄຂ, ລຶບ */
{
  const $ = (s) => document.querySelector(s);
  const CAT_NAMES = { economy: "ເສດຖະກິດ", society: "ສັງຄົມ", tech: "ໄອທີ", travel: "ຄົມມະນາຄົມ", knowledge: "ຄວາມຮູ້", story: "ເລົ່າເລື່ອງ" };
  const CAT_ICONS = { economy: "📈", society: "🏘️", tech: "💻", travel: "🛣️", knowledge: "💡", story: "📖" };
  const BUCKET = "news-images";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (iso) => {
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };

  const db = window.OhDB;
  let rows = [];
  let isAdmin = false;
  let deletingId = null;

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-show"), 2600);
  }

  function show(panel) {
    ["#setupPanel", "#loginPanel", "#appPanel"].forEach((p) => ($(p).hidden = p !== panel));
  }

  // ---------- ລັອກອິນ ----------
  async function onSession(session) {
    if (!session) {
      $("#userBox").hidden = true;
      show("#loginPanel");
      return;
    }
    $("#userEmail").textContent = session.user.email;
    $("#userBox").hidden = false;
    show("#appPanel");
    const { data } = await db.client.rpc("is_admin");
    isAdmin = data === true;
    $("#notAdmin").hidden = isAdmin;
    $("#newBtn").disabled = !isAdmin;
    $("#importBtn").disabled = !isAdmin;
    document.dispatchEvent(new CustomEvent("ohadmin:ready", { detail: { isAdmin } }));
    await loadRows();
  }

  $("#loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("#loginBtn");
    btn.disabled = true;
    $("#loginMsg").textContent = "";
    const { error } = await db.client.auth.signInWithPassword({
      email: $("#loginEmail").value.trim(),
      password: $("#loginPass").value,
    });
    btn.disabled = false;
    if (error) $("#loginMsg").textContent = "ເຂົ້າສູ່ລະບົບບໍ່ສຳເລັດ: ກວດອີເມວ ແລະ ລະຫັດຜ່ານອີກຄັ້ງ";
    else $("#loginPass").value = "";
  });

  $("#logoutBtn").addEventListener("click", () => db.client.auth.signOut());

  // ---------- ລາຍການຂ່າວ ----------
  async function loadRows() {
    const { data, error } = await db.client.from("news").select("*").order("created_at", { ascending: false });
    if (error) { toast("⚠️ ໂຫຼດຂ່າວບໍ່ໄດ້: " + error.message); return; }
    rows = data;
    renderRows();
  }

  function renderRows() {
    const q = $("#filterInput").value.trim().toLowerCase();
    const cat = $("#filterCat").value;
    const list = rows.filter((r) => (!cat || r.category === cat) && (!q || r.title.toLowerCase().includes(q)));
    const pub = rows.filter((r) => r.published).length;
    $("#countLine").textContent = `ທັງໝົດ ${rows.length} ຂ່າວ · ເຜີຍແຜ່ ${pub} · ສະບັບຮ່າງ ${rows.length - pub}`;
    $("#rows").innerHTML = list.length ? list.map((r) => `
      <tr>
        <td><div class="mini">${r.image_url ? `<img src="${esc(r.image_url)}" alt="" loading="lazy">` : CAT_ICONS[r.category] || "📰"}</div></td>
        <td class="t">${esc(r.title)}<small>${esc(r.excerpt)}</small></td>
        <td>${esc(CAT_NAMES[r.category] || r.category)}</td>
        <td>
          <span class="pill ${r.published ? "pill--on" : "pill--off"}">${r.published ? "ເຜີຍແຜ່" : "ສະບັບຮ່າງ"}</span>
          ${r.featured ? `<br><span class="pill pill--star">★ ຂ່າວເດັ່ນ</span>` : ""}
        </td>
        <td class="meta">${fmtDate(r.created_at)}</td>
        <td class="acts">
          <button class="icon-btn" data-edit="${r.id}" ${isAdmin ? "" : "disabled"}>✎ ແກ້ໄຂ</button>
          <button class="icon-btn" data-del="${r.id}" ${isAdmin ? "" : "disabled"}>🗑 ລຶບ</button>
        </td>
      </tr>`).join("")
      : `<tr class="empty-row"><td colspan="6">ຍັງບໍ່ມີຂ່າວ ກົດ "＋ ເພີ່ມຂ່າວ" ເພື່ອເລີ່ມ</td></tr>`;
  }

  $("#filterInput").addEventListener("input", renderRows);
  $("#filterCat").addEventListener("change", renderRows);

  // ---------- ຟອມເພີ່ມ / ແກ້ໄຂ ----------
  const F = (id) => $("#f_" + id);

  function openEditor(row) {
    $("#editForm").reset();
    $("#editMsg").textContent = "";
    $("#editTitle").textContent = row ? "ແກ້ໄຂຂ່າວ" : "ເພີ່ມຂ່າວ";
    F("id").value = row?.id ?? "";
    F("title").value = row?.title ?? "";
    F("excerpt").value = row?.excerpt ?? "";
    F("content").value = row?.content ?? "";
    F("category").value = row?.category ?? "economy";
    F("credit").value = row?.image_credit ?? "";
    F("image").value = row?.image_url ?? "";
    F("published").checked = row ? row.published : true;
    F("featured").checked = row ? row.featured : false;
    updatePreview(row?.image_url);
    $("#editModal").hidden = false;
    F("title").focus();
  }

  function updatePreview(src) {
    const box = $("#imgPreview");
    box.hidden = !src;
    if (src) box.querySelector("img").src = src;
  }

  F("image").addEventListener("input", (e) => updatePreview(e.target.value));
  F("file").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (f) updatePreview(URL.createObjectURL(f));
  });

  async function uploadImage(file) {
    if (file.size > 5 * 1024 * 1024) throw new Error("ຮູບໃຫຍ່ເກີນ 5 MB");
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const { error } = await db.client.storage.from(BUCKET).upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return db.client.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  $("#editForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("#saveBtn");
    btn.disabled = true;
    btn.textContent = "ກຳລັງບັນທຶກ...";
    $("#editMsg").textContent = "";
    try {
      let image_url = F("image").value.trim() || null;
      const file = F("file").files[0];
      if (file) image_url = await uploadImage(file);

      const record = {
        title: F("title").value.trim(),
        excerpt: F("excerpt").value.trim(),
        content: F("content").value.trim(),
        category: F("category").value,
        image_url,
        image_credit: F("credit").value.trim() || null,
        published: F("published").checked,
        featured: F("featured").checked,
      };
      const id = F("id").value;
      const { error } = id
        ? await db.client.from("news").update(record).eq("id", id)
        : await db.client.from("news").insert(record);
      if (error) throw error;

      $("#editModal").hidden = true;
      toast(id ? "✅ ແກ້ໄຂຂ່າວແລ້ວ" : "✅ ເພີ່ມຂ່າວແລ້ວ");
      await loadRows();
    } catch (err) {
      $("#editMsg").textContent = "ບັນທຶກບໍ່ສຳເລັດ: " + (err.message || err);
    } finally {
      btn.disabled = false;
      btn.textContent = "ບັນທຶກ";
    }
  });

  // ---------- ລຶບ ----------
  async function confirmDelete() {
    const btn = $("#confirmDelete");
    btn.disabled = true;
    const { error } = await db.client.from("news").delete().eq("id", deletingId);
    btn.disabled = false;
    $("#deleteModal").hidden = true;
    if (error) { toast("⚠️ ລຶບບໍ່ສຳເລັດ: " + error.message); return; }
    toast("🗑 ລຶບຂ່າວແລ້ວ");
    await loadRows();
  }
  window.ohAdmin = { toast, setDeleteHandler: (fn) => (deleteHandler = fn) };
  let deleteHandler = null;
  $("#confirmDelete").addEventListener("click", () => {
    if (deleteHandler) { const fn = deleteHandler; deleteHandler = null; fn(); }
    else confirmDelete();
  });

  // ---------- ປຸ່ມທົ່ວໄປ ----------
  $("#newBtn").addEventListener("click", () => openEditor(null));

  // ນຳເຂົ້າໂພສປະຈຳວັນ (data/posts.json) ເຂົ້າຖານຂໍ້ມູນ ເພື່ອໃຫ້ແກ້ໄຂ/ລຶບໄດ້
  $("#importBtn").addEventListener("click", async () => {
    const btn = $("#importBtn");
    btn.disabled = true;
    try {
      const r = await fetch("data/posts.json", { cache: "no-cache" });
      if (!r.ok) throw new Error("ບໍ່ພົບໄຟລ໌ data/posts.json");
      const have = new Set(rows.map((x) => x.title.trim()));
      const fresh = (await r.json()).filter((x) => !have.has(x.title.trim()));
      if (!fresh.length) { toast("ໂພສທັງໝົດຢູ່ໃນຖານຂໍ້ມູນແລ້ວ"); return; }
      const records = fresh.map(({ title, excerpt, content, category, image_url, image_credit, featured, created_at }) =>
        ({ title, excerpt, content, category, image_url, image_credit, featured, created_at, published: true }));
      const { error } = await db.client.from("news").insert(records);
      if (error) throw error;
      toast(`✅ ນຳເຂົ້າ ${records.length} ໂພສແລ້ວ`);
      await loadRows();
    } catch (err) {
      toast("⚠️ ນຳເຂົ້າບໍ່ສຳເລັດ: " + (err.message || err));
    } finally {
      btn.disabled = !isAdmin;
    }
  });
  document.addEventListener("click", (e) => {
    const ed = e.target.closest("[data-edit]");
    if (ed) openEditor(rows.find((r) => String(r.id) === ed.dataset.edit));
    const del = e.target.closest("[data-del]");
    if (del) {
      deletingId = del.dataset.del;
      deleteHandler = null;
      $("#delTitle").textContent = "ລຶບຂ່າວນີ້ບໍ?";
      const r = rows.find((x) => String(x.id) === deletingId);
      $("#delText").textContent = r ? `“${r.title}”` : "";
      $("#deleteModal").hidden = false;
    }
    if (e.target.closest("[data-close]")) e.target.closest(".modal").hidden = true;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".modal").forEach((m) => (m.hidden = true));
  });

  // ແທັບ ຂ່າວ / ວິດີໂອ
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => {
      const on = x === t;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-selected", on);
      $("#" + x.dataset.tab).hidden = !on;
    });
  }));

  // ໂໝດມືດ ຕາມທີ່ເລືອກໄວ້ໃນໜ້າເວັບ
  try { const t = localStorage.getItem("ohnews-theme"); if (t) document.documentElement.dataset.theme = t; } catch {}

  // ---------- ເລີ່ມ ----------
  if (!db?.ready) {
    show("#setupPanel");
  } else {
    db.client.auth.getSession().then(({ data }) => onSession(data.session));
    db.client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT") onSession(session);
    });
  }
}
