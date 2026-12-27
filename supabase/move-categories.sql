-- ຍ້າຍຂ່າວ ແລະ ວິດີໂອເກົ່າໃນຖານຂໍ້ມູນ ໄປໝວດ ຄວາມຮູ້ / ເລົ່າເລື່ອງ
-- ແລ່ນຄັ້ງດຽວໃນ Supabase → SQL Editor (ແລ່ນຊ້ຳກໍບໍ່ເປັນຫຍັງ)

update public.news set category = 'story' where trim(title) in ('ໃຜເຮັດໄຫຫີນ ສອງພັນກວ່າໜ່ວຍ ໄວ້ກາງທົ່ງຊຽງຂວາງ? 🏺', 'ຮູ້ບໍ່ວ່າ "ອີງຮັງ" ມາຈາກໃສ? 🌳', 'ມື້ນີ້ເມື່ອ 10 ປີກ່ອນ 25 ທັນວາ 2016 ພິທີເລີ່ມກໍ່ສ້າງທາງລົດໄຟລາວ-ຈີນ ຈັດຂຶ້ນທີ່ຫຼວງພະບາງ 🚄');
update public.news set category = 'knowledge' where trim(title) in ('ລາວ VS ໂລກ EP 1: ລາວ ທຽບ ອັງກິດ 🇱🇦🇬🇧', 'ໜາວນີ້ ຢ່າເອົາເຕົາຖ່ານເຂົ້າຫ້ອງນອນ! ⚠️', 'ປີໃໝ່ 2027 ປະເທດໃດສະຫຼອງກ່ອນໝູ່? 🎆', 'ເອນນີໂຍ ແມ່ນຫຍັງ? 🌡️');

update public.videos set category = 'story' where video_url like '%thatluang%' or video_url like '%plain-of-jars%';
update public.videos set category = 'knowledge' where video_url like '%2026-12-25-knowledge%' or video_url like '%laos-vs-world%';

-- ກວດຜົນ: ຈຳນວນຂ່າວໃນແຕ່ລະໝວດ
select category, count(*) from public.news group by category order by category;
