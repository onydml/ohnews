#!/usr/bin/env python3
"""ດຶງອັດຕາແລກປ່ຽນຈາກໜ້າເວັບ BCEL ແລ້ວບັນທຶກເປັນ data/rates.json

ແລ່ນ: python3 scripts/update_rates.py            (ດຶງຈາກເວັບ BCEL)
      python3 scripts/update_rates.py page.html  (ອ່ານຈາກໄຟລ໌ HTML ທີ່ບັນທຶກໄວ້)

GitHub Actions (.github/workflows/rates.yml) ແລ່ນສະຄຣິບນີ້ທຸກມື້.
ຖ້າດຶງ ຫຼື ອ່ານຕາຕະລາງບໍ່ໄດ້ ຈະອອກດ້ວຍ error ແລະ ບໍ່ແຕະໄຟລ໌ເກົ່າ.
"""
import html
import json
import re
import sys
import urllib.request
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path

URL = "https://www.bcel.com.la/bcel/exchange-rate.html?lang=en"
OUT = Path(__file__).resolve().parent.parent / "data" / "rates.json"
VIENTIANE = timezone(timedelta(hours=7))

# ສະກຸນເງິນທີ່ສະແດງໃນເວັບ: (ລະຫັດໃນໜ້າ BCEL, ລະຫັດສະແດງ, ຊື່ລາວ)
WANTED = [
    ("USD 50-100", "USD", "ໂດລາສະຫະລັດ"),
    ("THB", "THB", "ບາດໄທ"),
    ("CNY", "CNY", "ຢວນຈີນ"),
    ("EUR 50-500", "EUR", "ເອີໂຣ"),
    ("VND", "VND", "ດົ່ງຫວຽດນາມ"),
]


class Rows(HTMLParser):
    """ເກັບຂໍ້ຄວາມໃນແຕ່ລະເຊວ ຂອງທຸກແຖວ <tr>."""

    def __init__(self):
        super().__init__()
        self.rows, self.row, self.cell = [], None, None

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = []

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None and self.row is not None:
            self.row.append(" ".join("".join(self.cell).split()))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            if self.row:
                self.rows.append(self.row)
            self.row = None

    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)


def num(text):
    t = text.replace(",", "").strip()
    return float(t) if re.fullmatch(r"\d+(\.\d+)?", t) else None


def parse(page):
    p = Rows()
    p.feed(page)
    found = {}
    for row in p.rows:
        norm = [re.sub(r"\s+", " ", html.unescape(c)).strip().upper() for c in row]
        for bcel_code, code, name in WANTED:
            if code in found or bcel_code not in norm:
                continue
            # ເອົາສະເພາະເຊວທີ່ເປັນຕົວເລກ ຫຼື "-" ຫຼັງລະຫັດສະກຸນ: [NOTE, BILL, EFT, SELL]
            after = row[norm.index(bcel_code) + 1:]
            vals = [num(c) for c in after if c.strip() == "-" or num(c) is not None]
            if len(vals) < 4:
                continue
            note, _bill, eft, sell = vals[:4]
            buy = note if note is not None else eft
            if buy is None or sell is None:
                continue
            found[code] = {"code": code, "name": name, "buy": buy, "sell": sell}
    missing = [c for _, c, _ in WANTED if c not in found]
    if len(found) < 3:
        raise SystemExit(f"ອ່ານຕາຕະລາງ BCEL ບໍ່ໄດ້ (ພົບ {list(found)}; ຂາດ {missing})")
    m = re.search(r"(20\d\d-\d\d-\d\d)", page)
    return {
        "source": "BCEL",
        "source_url": URL,
        "date": m.group(1) if m else datetime.now(VIENTIANE).strftime("%Y-%m-%d"),
        "updated_at": datetime.now(VIENTIANE).isoformat(timespec="minutes"),
        "rates": [found[c] for _, c, _ in WANTED if c in found],
    }


def main():
    if len(sys.argv) > 1:
        page = Path(sys.argv[1]).read_text(encoding="utf-8", errors="replace")
    else:
        req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (OhNews rates bot)"})
        with urllib.request.urlopen(req, timeout=30) as r:
            page = r.read().decode("utf-8", errors="replace")
    data = parse(page)
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(data, ensure_ascii=False))


if __name__ == "__main__":
    main()
