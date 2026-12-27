-- =====================================================================
-- OhNews — ຕາຕະລາງວິດີໂອສັ້ນ (ແລ່ນຫຼັງ schema.sql)
-- SQL Editor → New query → ວາງທັງໝົດ → Run  (ແລ່ນຊ້ຳໄດ້)
-- =====================================================================

create table if not exists public.videos (
  id          bigint generated always as identity primary key,
  title       text        not null check (char_length(title) between 2 and 200),
  video_url   text        not null,   -- MP4 ຫຼື ລິ້ງ TikTok / Facebook / YouTube
  poster_url  text,                   -- ຮູບປົກ (ບໍ່ໃສ່ກໍໄດ້)
  duration    text,                   -- ເຊັ່ນ 0:51
  category    text        not null default 'society'
              check (category in ('economy', 'society', 'tech', 'travel', 'knowledge', 'story')),
  published   boolean     not null default true,
  sort_order  integer     not null default 0,   -- ນ້ອຍ = ສະແດງກ່ອນ
  created_at  timestamptz not null default now()
);

alter table public.videos enable row level security;

drop policy if exists "videos_public_read"  on public.videos;
drop policy if exists "videos_admin_read"   on public.videos;
drop policy if exists "videos_admin_insert" on public.videos;
drop policy if exists "videos_admin_update" on public.videos;
drop policy if exists "videos_admin_delete" on public.videos;

create policy "videos_public_read"  on public.videos for select using (published = true);
create policy "videos_admin_read"   on public.videos for select to authenticated using (public.is_admin());
create policy "videos_admin_insert" on public.videos for insert to authenticated with check (public.is_admin());
create policy "videos_admin_update" on public.videos for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "videos_admin_delete" on public.videos for delete to authenticated using (public.is_admin());

-- ບ່ອນເກັບໄຟລ໌ວິດີໂອ (ແພັກເກັດຟຣີ: ໄຟລ໌ລະ 50 MB ສູງສຸດ)
insert into storage.buckets (id, name, public)
values ('news-videos', 'news-videos', true)
on conflict (id) do nothing;

drop policy if exists "news_videos_admin_insert" on storage.objects;
drop policy if exists "news_videos_admin_update" on storage.objects;
drop policy if exists "news_videos_admin_delete" on storage.objects;
create policy "news_videos_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'news-videos' and public.is_admin());
create policy "news_videos_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'news-videos' and public.is_admin());
create policy "news_videos_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'news-videos' and public.is_admin());

-- ວິດີໂອ Oh News 4 ໂຕທຳອິດ (ໄຟລ໌ຢູ່ໃນເວັບ GitHub Pages ໂຟນເດີ videos/)
insert into public.videos (title, video_url, poster_url, duration, category, sort_order)
select * from (values
  ('ທາງ 13 ເໜືອ ວຽງຈັນ–ວັງວຽງ', 'videos/route13.mp4', 'videos/route13.jpg', '0:51', 'travel', 1),
  ('ລະຫັດໄປສະນີລາວ 7,766 ລະຫັດ', 'videos/laopost-postcode.mp4', 'videos/laopost-postcode.jpg', '0:41', 'society', 2),
  ('Unitel Logistics ລົງທຶນ 600 ລ້ານ $', 'videos/logistics-map.mp4', 'videos/logistics-map.jpg', '1:04', 'economy', 3),
  ('ຮູ້ຫຼືບໍ່? ພະທາດຫຼວງ', 'videos/thatluang.mp4', 'videos/thatluang.jpg', '0:13', 'society', 4)
) as v(title, video_url, poster_url, duration, category, sort_order)
where not exists (select 1 from public.videos);
