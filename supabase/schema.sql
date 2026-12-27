-- =====================================================================
-- OhNews ໂອນິວ — ໂຄງສ້າງຖານຂໍ້ມູນ Supabase
-- ວິທີໃຊ້: Supabase Dashboard → SQL Editor → New query → ວາງທັງໝົດ → Run
-- ແລ່ນຊ້ຳໄດ້ ບໍ່ເສຍຫາຍ (ໃຊ້ if not exists / or replace)
-- =====================================================================

-- 1) ຕາຕະລາງຂ່າວ -------------------------------------------------------
create table if not exists public.news (
  id           bigint generated always as identity primary key,
  title        text        not null check (char_length(title) between 3 and 300),
  excerpt      text        not null default '',
  content      text        not null default '',
  category     text        not null default 'society'
               check (category in ('economy', 'society', 'tech', 'travel', 'knowledge', 'story')),
  image_url    text,
  image_credit text,
  featured     boolean     not null default false,
  published    boolean     not null default true,
  views        integer     not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists news_created_idx on public.news (created_at desc);
create index if not exists news_category_idx on public.news (category);

-- ອັບເດດ updated_at ອັດຕະໂນມັດ ເມື່ອແກ້ໄຂຂ່າວ
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists news_touch on public.news;
create trigger news_touch before update on public.news
  for each row execute function public.touch_updated_at();

-- 2) ລາຍຊື່ແອດມິນ (ອີເມວທີ່ມີສິດເພີ່ມ/ແກ້ໄຂ/ລຶບຂ່າວ) --------------------
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security;
-- ບໍ່ມີ policy = ບໍ່ມີໃຜອ່ານ/ແກ້ຕາຕະລາງນີ້ຜ່ານເວັບໄດ້ (ແກ້ໄດ້ໃນ Dashboard ເທົ່ານັ້ນ)

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 3) ສິດການເຂົ້າເຖິງ (Row Level Security) ----------------------------------
alter table public.news enable row level security;

drop policy if exists "news_public_read"  on public.news;
drop policy if exists "news_admin_read"   on public.news;
drop policy if exists "news_admin_insert" on public.news;
drop policy if exists "news_admin_update" on public.news;
drop policy if exists "news_admin_delete" on public.news;

-- ທຸກຄົນອ່ານຂ່າວທີ່ເຜີຍແຜ່ແລ້ວໄດ້
create policy "news_public_read" on public.news
  for select using (published = true);
-- ແອດມິນເຫັນທຸກຂ່າວ ລວມທັງສະບັບຮ່າງ
create policy "news_admin_read" on public.news
  for select to authenticated using (public.is_admin());
create policy "news_admin_insert" on public.news
  for insert to authenticated with check (public.is_admin());
create policy "news_admin_update" on public.news
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "news_admin_delete" on public.news
  for delete to authenticated using (public.is_admin());

-- 4) ບ່ອນເກັບຮູບຂ່າວ (Storage bucket ສາທາລະນະ) ----------------------------
insert into storage.buckets (id, name, public)
values ('news-images', 'news-images', true)
on conflict (id) do nothing;

drop policy if exists "news_images_admin_insert" on storage.objects;
drop policy if exists "news_images_admin_update" on storage.objects;
drop policy if exists "news_images_admin_delete" on storage.objects;

create policy "news_images_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'news-images' and public.is_admin());
create policy "news_images_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'news-images' and public.is_admin());
create policy "news_images_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'news-images' and public.is_admin());

-- 5) ຂ່າວຕົວຢ່າງ (ລຶບອອກໄດ້ທີ່ໜ້າ admin) -----------------------------------
insert into public.news (title, excerpt, content, category, featured, views)
select * from (values
  ('ຍິນດີຕ້ອນຮັບສູ່ OhNews ໂອນິວ',
   'ນີ້ແມ່ນຂ່າວທຳອິດຈາກຖານຂໍ້ມູນ Supabase.',
   'ຖ້າທ່ານເຫັນຂ່າວນີ້ໃນໜ້າເວັບ ແປວ່າການເຊື່ອມຕໍ່ຖານຂໍ້ມູນສຳເລັດແລ້ວ. ເຂົ້າໜ້າ admin.html ເພື່ອເພີ່ມ ແກ້ໄຂ ຫຼື ລຶບຂ່າວ.',
   'society', true, 0)
) as v(title, excerpt, content, category, featured, views)
where not exists (select 1 from public.news);

-- 6) ເພີ່ມອີເມວແອດມິນ: ປ່ຽນເປັນອີເມວຂອງທ່ານ ແລ້ວແລ່ນແຖວນີ້ ----------------
-- insert into public.admins (email) values ('your-email@example.com') on conflict do nothing;
