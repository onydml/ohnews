# OhNews ໂອນິວ

ເວັບໄຊ້ສະເໜີຂ່າວ ເສດຖະກິດ ສັງຄົມ ແລະ ໄອທີ ເປັນພາສາລາວ ຕີມສີແດງ ຂຽນດ້ວຍ HTML, CSS ແລະ JavaScript ລ້ວນ (ບໍ່ມີ build step).
ຂ່າວເກັບໃນຖານຂໍ້ມູນ **Supabase** ແລະ ຈັດການ (ເພີ່ມ/ແກ້ໄຂ/ລຶບ) ໄດ້ທີ່ໜ້າ `admin.html`.

ເວັບອອນລາຍ: https://onydml.github.io/ohnews/ · ໜ້າແອດມິນ: https://onydml.github.io/ohnews/admin.html

## ໄຟລ໌

| ໄຟລ໌ | ໜ້າທີ່ |
|---|---|
| `index.html`, `style.css`, `app.js` | ໜ້າເວັບຂ່າວ |
| `admin.html`, `admin.css`, `admin.js` | ໜ້າຈັດການຂ່າວ: ລັອກອິນ, ເພີ່ມ, ແກ້ໄຂ, ລຶບ, ອັບໂຫຼດຮູບ |
| `config.js` | ໃສ່ URL ແລະ key ຂອງ Supabase |
| `db.js` | ຕົວເຊື່ອມຕໍ່ Supabase ທີ່ສອງໜ້າໃຊ້ຮ່ວມກັນ |
| `supabase/schema.sql` | SQL ສ້າງຕາຕະລາງຂ່າວ, ສິດ (RLS) ແລະ ບ່ອນເກັບຮູບ |
| `supabase/videos.sql` | SQL ສ້າງຕາຕະລາງວິດີໂອສັ້ນ ແລະ ບ່ອນເກັບໄຟລ໌ວິດີໂອ |
| `admin-videos.js` | ແທັບຈັດການວິດີໂອສັ້ນໃນໜ້າແອດມິນ |
| `videos/` | ວິດີໂອ Oh News (MP4 720p) ແລະ ຮູບປົກ. ວິດີໂອລົດໄຟລາວ-ຈີນ ໃຊ້ຮູບ CC BY 2.0 ຈາກ Flickr (ເຄຣດິດຢູ່ໃນວິດີໂອ ແລະ `videos/CREDITS.txt`) |
| `img/` | ຮູບພາບ (ພາບ: ລາວໂພສ) |

ຖ້າ `config.js` ຍັງປະວ່າງ ໜ້າເວັບຈະສະແດງຂ່າວຕົວຢ່າງແທນ.

## ຕັ້ງຄ່າ Supabase (ເຮັດຄັ້ງດຽວ ປະມານ 10 ນາທີ)

1. **ສ້າງໂປຣເຈັກ**: ສະໝັກຟຣີທີ່ https://supabase.com → New project → ຕັ້ງຊື່ `ohnews` → ເລືອກ Region ໃກ້ທີ່ສຸດ (ເຊັ່ນ Singapore) → ຕັ້ງ Database password ແລະ ເກັບໄວ້.
2. **ສ້າງຕາຕະລາງ**: ເມນູ **SQL Editor** → New query → ວາງເນື້ອຫາທັງໝົດຈາກ `supabase/schema.sql` → **Run**.
3. **ສ້າງບັນຊີແອດມິນ**: ເມນູ **Authentication → Users → Add user → Create new user** → ໃສ່ອີເມວ ແລະ ລະຫັດຜ່ານ → ໝາຍ *Auto Confirm User*.
4. **ໃຫ້ສິດແອດມິນ**: ກັບໄປ SQL Editor ແລ່ນ (ປ່ຽນເປັນອີເມວຂອງທ່ານ):
   ```sql
   insert into public.admins (email) values ('your-email@example.com');
   ```
5. **ປິດການສະໝັກສາທາລະນະ** (ແນະນຳ): Authentication → Sign In / Providers → ປິດ *Allow new users to sign up*.
6. **ເອົາ key**: ກົດ **Connect** (ຫຼື Project Settings → API) → ສຳເນົາ **Project URL** ແລະ **anon / publishable key** → ໃສ່ໃນ `config.js`.
   ຫ້າມໃສ່ `service_role` ຫຼື secret key ໃນເວັບເດັດຂາດ.
7. Push ຂຶ້ນ GitHub (ທັງ `main` ແລະ `gh-pages`) ແລ້ວເປີດ `admin.html` ເພື່ອລັອກອິນ ແລະ ເພີ່ມຂ່າວ.

## ວິດີໂອສັ້ນ

1. ແລ່ນ `supabase/videos.sql` ໃນ SQL Editor (ຄັ້ງດຽວ). ມັນຈະໃສ່ວິດີໂອ 4 ໂຕທຳອິດໃຫ້.
2. ໜ້າແອດມິນ → ແທັບ **▶ ວິດີໂອສັ້ນ** → **＋ ເພີ່ມວິດີໂອ**. ໃສ່ໄດ້ 2 ແບບ:
   - **ລິ້ງ** TikTok (`.../video/ເລກ`), Facebook (reel/video) ຫຼື YouTube Shorts: ຫຼິ້ນໃນເວັບຜ່ານ embed
   - **ອັບໂຫຼດ MP4** ບໍ່ເກີນ 50 MB (ແນະນຳ 720×1280): ເກັບໃນ Supabase Storage
3. ກົດວິດີໂອໃນໜ້າເວັບ ຈະເປີດໜ້າຕ່າງ 9:16 ພ້ອມປຸ່ມ ກ່ອນໜ້າ/ຕໍ່ໄປ.

## ຄວາມປອດໄພ

- ທຸກຄົນອ່ານໄດ້ສະເພາະຂ່າວທີ່ "ເຜີຍແຜ່".
- ເພີ່ມ/ແກ້ໄຂ/ລຶບຂ່າວ ແລະ ອັບໂຫຼດຮູບ ໄດ້ສະເພາະອີເມວທີ່ຢູ່ໃນຕາຕະລາງ `admins` (ກວດໂດຍ Row Level Security ໃນຖານຂໍ້ມູນ).
- anon key ເປີດເຜີຍໃນເວັບໄດ້ ເພາະສິດທັງໝົດຖືກກວດທີ່ຖານຂໍ້ມູນ.
