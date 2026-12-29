-- OhNews: ນັບຜູ້ເຂົ້າຊົມເວັບ (ແລ່ນຄັ້ງດຽວ ໃນ Supabase → SQL Editor)
-- ເກັບພຽງ: ລະຫັດສຸ່ມຂອງບຣາວເຊີ, ໜ້າທີ່ເປີດ, ມືຖື/ຄອມ, ເວລາ. ບໍ່ເກັບ IP, ຊື່ ຫຼື ຂໍ້ມູນສ່ວນຕົວ.

create table if not exists public.page_views (
  id bigserial primary key,
  visitor text not null,
  path text not null,
  device text not null default 'desktop',
  created_at timestamptz not null default now()
);
create index if not exists page_views_created_idx on public.page_views (created_at);
create index if not exists page_views_visitor_idx on public.page_views (visitor);

create table if not exists public.presence (
  visitor text primary key,
  path text,
  last_seen timestamptz not null default now()
);
create index if not exists presence_seen_idx on public.presence (last_seen);

-- ບໍ່ໃຫ້ອ່ານ ຫຼື ຂຽນໂດຍກົງ: ທຸກຢ່າງຜ່ານ 2 ຟັງຊັນລຸ່ມນີ້ເທົ່ານັ້ນ
alter table public.page_views enable row level security;
alter table public.presence enable row level security;

-- ບັນທຶກການເຂົ້າຊົມ (is_view = true) ຫຼື ແຈ້ງວ່າຍັງອອນລາຍຢູ່ (false)
create or replace function public.ohnews_ping(p_visitor text, p_path text, p_device text, p_is_view boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v text := left(coalesce(p_visitor, ''), 40);
  pth text := left(coalesce(p_path, '/'), 200);
  dev text := case when p_device = 'mobile' then 'mobile' else 'desktop' end;
begin
  if length(v) < 8 then return; end if;
  -- ກັນການກົດຊ້ຳ: ຄົນດຽວກັນ ໜ້າດຽວກັນ ນັບບໍ່ເກີນ 1 ເທື່ອ ໃນ 30 ວິນາທີ
  if p_is_view and not exists (
    select 1 from page_views where visitor = v and path = pth and created_at > now() - interval '30 seconds'
  ) then
    insert into page_views (visitor, path, device) values (v, pth, dev);
  end if;
  insert into presence (visitor, path, last_seen) values (v, pth, now())
  on conflict (visitor) do update set path = excluded.path, last_seen = now();
  delete from presence where last_seen < now() - interval '1 day';
end;
$$;

-- ສະຖິຕິລວມ (ນັບຕາມເວລາວຽງຈັນ)
create or replace function public.ohnews_stats()
returns json
language sql
stable
security definer
set search_path = public
as $$
  with t as (select (now() at time zone 'Asia/Vientiane')::date as today),
  v as (select *, (created_at at time zone 'Asia/Vientiane')::date as d from page_views),
  daily as (select d, count(*) n from v group by d)
  select json_build_object(
    'since',          (select min(d) from v),
    'online',         (select count(*) from presence where last_seen > now() - interval '2 minutes'),
    'views_total',    (select count(*) from v),
    'visitors_total', (select count(distinct visitor) from v),
    'views_today',    (select count(*) from v, t where v.d = t.today),
    'visitors_today', (select count(distinct visitor) from v, t where v.d = t.today),
    'views_yesterday',(select count(*) from v, t where v.d = t.today - 1),
    'views_7d',       (select count(*) from v, t where v.d > t.today - 7),
    'views_30d',      (select count(*) from v, t where v.d > t.today - 30),
    'peak_day',       (select n from daily order by n desc, d desc limit 1),
    'peak_date',      (select d from daily order by n desc, d desc limit 1),
    'mobile_pct',     (select round(100.0 * count(*) filter (where device = 'mobile') / nullif(count(*), 0)) from v),
    'last_14',        (select coalesce(json_agg(json_build_object('d', g::date, 'n', coalesce(daily.n, 0)) order by g), '[]')
                         from t, generate_series(t.today - 13, t.today, interval '1 day') g
                         left join daily on daily.d = g::date)
  );
$$;

grant execute on function public.ohnews_ping(text, text, text, boolean) to anon, authenticated;
grant execute on function public.ohnews_stats() to anon, authenticated;
