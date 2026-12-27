-- ເພີ່ມໝວດ ຄວາມຮູ້ (knowledge) ແລະ ເລົ່າເລື່ອງ (story) ໃນຖານຂໍ້ມູນ
-- ແລ່ນຄັ້ງດຽວໃນ Supabase → SQL Editor (ແລ່ນຊ້ຳກໍບໍ່ເປັນຫຍັງ)

alter table public.news drop constraint if exists news_category_check;
alter table public.news add constraint news_category_check
  check (category in ('economy', 'society', 'tech', 'travel', 'knowledge', 'story'));

alter table public.videos drop constraint if exists videos_category_check;
alter table public.videos add constraint videos_category_check
  check (category in ('economy', 'society', 'tech', 'travel', 'knowledge', 'story'));
