/* ຕົວເຊື່ອມຕໍ່ Supabase ທີ່ໃຊ້ຮ່ວມກັນລະຫວ່າງໜ້າເວັບ ແລະ ໜ້າ admin */
window.OhDB = (() => {
  const cfg = window.OHNEWS_CONFIG || {};
  const ready = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
  const client = ready ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  const CATEGORIES = ["economy", "society", "tech", "travel", "knowledge", "story"];

  // ແປງແຖວຈາກຖານຂໍ້ມູນ ເປັນຮູບແບບທີ່ໜ້າເວັບໃຊ້
  const toItem = (r) => ({
    id: r.id,
    cat: CATEGORIES.includes(r.category) ? r.category : "society",
    title: r.title,
    excerpt: r.excerpt || "",
    content: r.content || "",
    img: r.image_url || null,
    credit: r.image_credit || "",
    featured: !!r.featured,
    published: r.published !== false,
    views: r.views || 0,
    mins: Math.max(1, Math.round((Date.now() - new Date(r.created_at)) / 60000)),
    created_at: r.created_at,
  });

  return { ready, client, toItem, CATEGORIES };
})();
