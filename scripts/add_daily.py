#!/usr/bin/env python3
"""ເພີ່ມໂພສ Oh News ປະຈຳວັນ (5 ໂພສ) ເຂົ້າເວັບ

ແລ່ນ: python3 scripts/add_daily.py <ໂຟນເດີທີ່ມີ posts.md (+ comments.md) ແລະ ຮູບ ohnews-*/poster-*.png> <YYYY-MM-DD>

- ແປງຮູບ PNG ເປັນ JPG 1080 px ໄວ້ທີ່ img/daily/<date>/<key>.jpg (ຕ້ອງມີ ffmpeg)
- ອ່ານ posts.md (## N. ໝວດ (ohnews-<key>.png)) ແລ້ວເພີ່ມເຂົ້າ data/posts.json
- ຖ້າແລ່ນຊ້ຳ ໂພສຂອງວັນດຽວກັນຈະຖືກແທນ (ບໍ່ຊ້ຳ)
"""
import json
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POSTS = ROOT / "data" / "posts.json"
KEEP_DAYS = 30  # ເກັບໂພສໃນໄຟລ໌ຍ້ອນຫຼັງບໍ່ເກີນຈຳນວນມື້ນີ້

# ໝວດໃນ posts.md → ໝວດຂອງເວັບ (economy, society, tech, travel)
CATS = {"story": "story", "tech": "tech", "economy": "economy", "society": "society", "knowledge": "knowledge"}


def parse_v2(md, comments):
    """ຮູບແບບໃໝ່: ## N. ໝວດ: ຫົວຂໍ້ (poster-<key>.png | ohnews-<key>.png) + ### ຂໍ້ຄວາມໂພສ; ເນື້ອຫາເຕັມຈາກ comments.md"""
    # ຮູບແບບ 2027-01-02: "## N. ຫົວຂໍ້ (ໝວດ)" + ແຖວ "ຮູບ: poster-<key>.png" → ແປງເປັນຮູບແບບເກົ່າ
    md = re.sub(r"^(## \d+\. [^\n]*?)\s*\([^()\n]*\)\s*\n((?:[^\n#]*\n)*?)ຮູບ:\s*((?:ohnews|poster)-\w+\.png)[^\n]*\n",
                lambda m: f"{m.group(1)} ({m.group(3)})\n{m.group(2)}", md, flags=re.M)
    heads = list(re.finditer(r"^## (\d+)\. .*?\(((?:ohnews|poster)-(\w+)\.png)\)\s*$", md, flags=re.M))
    cm = {}
    if comments:
        for m in re.finditer(r"^## (\d+)\.[^\n]*\n(.*?)(?=^## |\Z)", comments, flags=re.M | re.S):
            cm[m.group(1)] = re.sub(r"^(?:📰|📖)[^\n]*\n", "", m.group(2).strip()).strip()
    out = []
    for i, h in enumerate(heads):
        body = md[h.end(): heads[i + 1].start() if i + 1 < len(heads) else len(md)]
        m = re.search(r"^### ຂໍ້ຄວາມໂພສ\s*\n(.*?)(?=^### |\Z)", body, flags=re.M | re.S)
        if not m:
            continue
        lines = [l for l in m.group(1).split("\n") if not l.strip().startswith(("#", "🤖"))]
        paras = [p.strip() for p in "\n".join(lines).split("\n\n") if p.strip()]
        if len(paras) < 2:
            continue
        excerpt = " · ".join(l.strip() for l in paras[1].split("\n") if l.strip())
        content = cm.get(h.group(1)) or "\n\n".join(paras[2:])
        out.append((h.group(3), paras[0], excerpt, content, h.group(2)))
    return out


def parse(md):
    parts = re.split(r"^## \d+\. .*?\(ohnews-(\w+)\.png\)\s*$", md, flags=re.M)
    out = []
    for i in range(1, len(parts), 2):
        key, body = parts[i], parts[i + 1].strip()
        lines = [l for l in body.split("\n") if not l.strip().startswith("#")]
        paras = [p.strip() for p in "\n".join(lines).split("\n\n") if p.strip()]
        if len(paras) < 2:
            continue
        out.append((key, paras[0], paras[1], "\n".join(paras[2:]), f"ohnews-{key}.png"))
    return out


def main():
    src, date = Path(sys.argv[1]), sys.argv[2]
    md = (src / "posts.md").read_text(encoding="utf-8")
    cfile = src / "comments.md"
    posts = parse_v2(md, cfile.read_text(encoding="utf-8") if cfile.exists() else "") or parse(md)
    if not posts:
        raise SystemExit("ບໍ່ພົບໂພສໃນ posts.md")
    skip = set(sys.argv[3].split(",")) if len(sys.argv) > 3 else set()  # ເຊັ່ນ knowledge (ຍັງບໍ່ລົງ)
    posts = [p for p in posts if p[0] not in skip]
    img_dir = ROOT / "img" / "daily" / date
    img_dir.mkdir(parents=True, exist_ok=True)
    now = datetime.now(timezone.utc).replace(second=0, microsecond=0)
    new = []
    for i, (key, title, excerpt, content, fname) in enumerate(posts):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src / fname),
                        "-vf", "scale=1080:-2:flags=lanczos", "-q:v", "3", str(img_dir / f"{key}.jpg")], check=True)
        new.append({
            "key": f"{date}-{key}",
            "title": title, "excerpt": excerpt, "content": content,
            "category": CATS.get(key, "society"),
            "image_url": f"img/daily/{date}/{key}.jpg",
            "image_credit": "ພາບ: Oh News",
            "featured": i < 4,
            # ໂພສທຳອິດໃໝ່ສຸດ ເພື່ອໃຫ້ຮຽງຕາມລຳດັບໃນ posts.md
            "created_at": (now - timedelta(minutes=i)).strftime("%Y-%m-%dT%H:%M:00Z"),
        })
    old = json.loads(POSTS.read_text(encoding="utf-8")) if POSTS.exists() else []
    cutoff = (datetime.strptime(date, "%Y-%m-%d") - timedelta(days=KEEP_DAYS)).strftime("%Y-%m-%d")
    keys = {p["key"] for p in new}  # ແທນສະເພາະໂພສຊຸດນີ້ (ຂ່າວພິເສດຂອງວັນດຽວກັນຍັງຢູ່)
    old = [p for p in old if p["key"] not in keys and p["key"][:10] >= cutoff]
    for p in old:
        p["featured"] = False  # ຂ່າວເດັ່ນສະເພາະຊຸດໃໝ່ລ່າສຸດ
    POSTS.write_text(json.dumps(new + old, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for p in new:
        print(p["category"], p["title"][:60])


if __name__ == "__main__":
    main()
