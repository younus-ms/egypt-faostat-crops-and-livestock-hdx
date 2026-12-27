# -*- coding: utf-8 -*-
"""Build the data snapshot for the Egypt FAOSTAT (HDX) app.

Reads the two CSV resources downloaded from HDX and writes snapshot.json:
  meta      - publisher, licence, download path, files, flags legend
  items     - item catalogue (code, ar, en, group)
  inds      - indicator registry (code, names, unit, decimals, dataset, item, element)
  series    - {code: {year: value}}   (missing years are absent, never filled)
  quality   - data-quality facts found in the raw files (zeros, gaps, flags)
"""
import csv, json, os, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from names_ar import PROD_AR, TRADE_AR, ELEMENT_AR, ELEMENT_EN

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")

TRADE_CODES = [
    "10", "1882", "1982", "1888", "1944", "1889", "15", "1848", "1802", "56", "1844", "1788",
    "1899", "236", "1885", "2071", "1847", "1806", "870", "1734", "1849", "257", "1892", "268",
    "162", "490", "1886", "1887", "1941", "1719", "1845", "1901", "767", "1881", "1756", "238",
    "1896", "1954", "237", "623", "866", "1232", "1745", "16", "30", "868", "31", "1902", "164",
    "116", "515", "176", "667", "901", "181", "560", "473", "656", "403", "898", "907", "1811",
    "867", "2074", "1808", "1058", "495", "169", "886", "201", "1975", "122", "267", "897",
    "1773", "544", "118", "262", "471", "666", "603", "619", "331", "846", "840", "1293", "1890",
    "17530", "2071", "1882", "1954", "1899", "1788", "1885", "1886",
]

TRADE_ELEMS = ["5610", "5622", "5910", "5922", "5608", "5609", "5607", "5908", "5909", "5907"]


def num(s):
    s = (s or "").strip()
    if s == "":
        return None
    return float(s)


def dec_for(unit):
    if unit in ("t", "ha", "An", "1000 An", "No", "1000 No", "hives"):
        return 0
    if unit in ("kg/ha", "kg/An", "No/An"):
        return 0 if unit == "kg/ha" else 1
    if unit == "g/An":
        return 1
    if unit == "1000 USD":
        return 0
    return 2


def main():
    prod = list(csv.DictReader(open(os.path.join(DATA, "egy_faostat_crops_livestock_products.csv"), encoding="utf-8")))
    trade = list(csv.DictReader(open(os.path.join(DATA, "egy_faostat_trade_crops_livestock.csv"), encoding="utf-8")))

    meta = {
        "publisher_ar": "منظمة الأغذية والزراعة للأمم المتحدة (الفاو)",
        "publisher_en": "Food and Agriculture Organization of the United Nations (FAO)",
        "portal": "https://data.humdata.org/dataset/egy-faostat-crops-livestock-production",
        "portal_ar": "مركز بيانات الطوارئ الإنسانية (HDX) — مكتب تنسيق الشؤون الإنسانية (OCHA)",
        "portal_en": "Humanitarian Data Exchange (HDX) — UN OCHA",
        "dataset_title_ar": "مصر — المحاصيل والثروة الحيوانية (فاوستات)",
        "dataset_title_en": "Egypt — Crops and Livestock (FAOSTAT)",
        "dataset_id": "bcc4a723-76f3-485e-b00e-163c96389afa",
        "licence": "CC BY-IGO",
        "licence_full": "Creative Commons Attribution for Intergovernmental Organisations (CC BY-IGO)",
        "licence_url": "http://creativecommons.org/licenses/by/3.0/igo/legalcode",
        "hdx_modified": "2026-07-27",
        "hdx_created": "2026-06-10",
        "retrieved_utc": "2026-12-26 15:37 UTC",
        "dataset_date": "1961-01-01 to 2024-12-31",
        "files": [
            {"name": "egy_faostat_crops_livestock_products.csv", "rows": 26032, "bytes": 3216945,
             "md5": "c33af16aeed1eb6e491ad65bea8da6b1", "modified": "2026-06-11",
             "url": "https://data.humdata.org/dataset/bcc4a723-76f3-485e-b00e-163c96389afa/resource/7cf0ca4b-b0a5-4b7f-86b7-e7f94944b29b/download/egy_faostat_crops_livestock_products.csv",
             "ar": "ملف الإنتاج: المحاصيل والمنتجات الحيوانية", "en": "Production: crops and livestock products"},
            {"name": "egy_faostat_trade_crops_livestock.csv", "rows": 79208, "bytes": 10517587,
             "md5": "956437ddfd85149eb4fe14e3de8dd963", "modified": "2026-07-27",
             "url": "https://data.humdata.org/dataset/bcc4a723-76f3-485e-b00e-163c96389afa/resource/fc86af27-1f90-4bf5-bab5-06c09ac9ca18/download/egy_faostat_trade_crops_livestock.csv",
             "ar": "ملف التجارة: واردات وصادرات المحاصيل والمنتجات الحيوانية", "en": "Trade: crops and livestock products"},
        ],
        "flags": {
            "A": ["رسمي — رقم أبلغت به الدولة أو سجلته", "Official figure"],
            "E": ["تقدير — قدّرته الفاو", "Estimated value"],
            "I": ["مستنبط — من بيانات جهة مستوردة", "Imputed value"],
            "X": ["من مصدر دولي خارجي", "Value from an external/international source"],
            "M": ["ناقص — الخلية فاضية في الملف الأصلي", "Missing value (empty cell in the source file)"],
        },
    }

    items = {}
    inds = {}
    series = {}
    zero_gaps = []
    flags_by_ind = {}

    def add(dataset, item_code, item_en, element_code, unit, rows_for_series):
        el = ELEMENT_AR[element_code]
        code = ("P" if dataset == "prod" else "T") + item_code + "_" + element_code
        item_ar = PROD_AR.get(item_code) or TRADE_AR.get(item_code) or item_en
        inds[code] = {
            "code": code, "dataset": dataset, "item_code": item_code,
            "item_ar": item_ar, "item_en": item_en,
            "element_code": element_code, "element_ar": el[0], "element_en": ELEMENT_EN[element_code],
            "unit_ar": el[1], "unit_en": el[2], "unit_raw": unit,
            "ar": item_ar + " — " + el[0] + " (" + el[1] + ")",
            "en": item_en + " — " + ELEMENT_EN[element_code] + " (" + el[2] + ")",
            "dec": dec_for(unit),
        }
        d = {}
        fl = collections.Counter()
        for y, v, f in rows_for_series:
            if v is None:
                fl["M"] += 1
                continue
            d[y] = v
            fl[f or "?"] += 1
        ys = sorted(d)
        # A published zero between two real harvests is not a measurement: keep it a gap.
        # Only for production series: a zero in a trade flow is a real possibility (no shipment that year).
        for i in range(1, len(ys) - 1 if dataset == "prod" else 1):
            y = ys[i]
            if d[y] == 0 and d[ys[i - 1]] > 0 and d[ys[i + 1]] > 0:
                prev_v, next_v = d[ys[i - 1]], d[ys[i + 1]]
                del d[y]
                zero_gaps.append({"code": code, "item_ar": item_ar, "item_en": item_en,
                                  "element": ELEMENT_EN[element_code], "year": y,
                                  "prev": [ys[i - 1], prev_v], "next": [ys[i + 1], next_v], "unit": el[1] + " / " + el[2]})
        series[code] = {str(y): d[y] for y in sorted(d)}
        flags_by_ind[code] = dict(fl)
        inds[code]["y0"] = min(d) if d else None
        inds[code]["y1"] = max(d) if d else None
        inds[code]["n"] = len(d)
        inds[code]["flags"] = dict(fl)

    # ---- production file: every item x element series that exists
    bucket = collections.defaultdict(list)
    for r in prod:
        bucket[(r["Item Code"], r["Item"], r["Element Code"], r["Unit"])].append(
            (int(r["Year"]), num(r["Value"]), r["Flag"]))
    for (icode, iname, ecode, unit), rows in sorted(bucket.items(), key=lambda kv: (int(kv[0][0]), kv[0][2])):
        add("prod", icode, iname, ecode, unit, rows)
        items.setdefault(icode, {"code": icode, "ar": PROD_AR.get(icode, iname), "en": iname})

    # ---- trade file: curated items only (the file carries 520 items and a hierarchy of totals)
    tb = collections.defaultdict(list)
    for r in trade:
        if r["Item Code"] in TRADE_CODES and r["Element Code"] in TRADE_ELEMS:
            tb[(r["Item Code"], r["Item"], r["Element Code"], r["Unit"])].append(
                (int(r["Year"]), num(r["Value"]), r["Flag"]))
    for (icode, iname, ecode, unit), rows in sorted(tb.items(), key=lambda kv: (int(kv[0][0]), kv[0][2])):
        add("trade", icode, iname, ecode, unit, rows)
        items.setdefault(icode, {"code": icode, "ar": TRADE_AR.get(icode, iname), "en": iname})

    # ---- item groups for the comparison screen
    groups = {
        "cereal": ["15", "27", "44", "56", "71", "83"],
        "cereal_total": ["1717"],
        "veg": ["358", "366", "372", "373", "388", "393", "394", "397", "399", "401", "403", "406", "414", "417", "420", "423", "426", "430", "463", "689"],
        "veg_total": ["1735"],
        "fruit": ["486", "490", "495", "497", "507", "512", "515", "521", "523", "526", "534", "536", "541", "544", "560", "567", "568", "569", "571", "572", "577", "600", "603", "619"],
        "fruit_total": ["1738"],
        "citrus_total": ["1804"],
        "pulse": ["176", "181", "187", "191", "195", "201", "205", "210", "211"],
        "pulse_total": ["1726"],
        "root": ["116", "122", "136", "149"],
        "root_total": ["1720"],
        "oil": ["236", "242", "260", "267", "289", "333"],
        "sugar": ["156", "157"],
        "fibre": ["328", "767", "771", "780"],
        "nuts": ["222", "234"],
        "spice": ["711", "675"],
        "livestock_stock": ["866", "946", "976", "1016", "1126", "1057", "2029", "1034", "1096", "1107", "1110", "1140", "1181"],
        "meat": ["867", "947", "977", "1017", "1035", "1058", "1069", "1073", "1080", "1089", "1127", "1141", "1166"],
        "milk": ["882", "951", "982", "1020", "1780"],
        "egg": ["1062", "1783"],
        "processed": ["162", "165", "237", "244", "261", "268", "331", "334", "51", "564", "891", "899", "901", "904", "955", "886", "952", "1242"],
    }
    for it in items.values():
        it["group"] = "other"
        for g, codes in groups.items():
            if it["code"] in codes:
                it["group"] = g
                break

    # ---- data quality facts
    quality = {
        "prod_rows": len(prod), "trade_rows": len(trade),
        "prod_missing_cells": sum(1 for r in prod if num(r["Value"]) is None),
        "trade_missing_cells": sum(1 for r in trade if num(r["Value"]) is None),
        "prod_flags": dict(collections.Counter(r["Flag"] or "M" for r in prod)),
        "trade_flags": dict(collections.Counter(r["Flag"] or "M" for r in trade)),
        "prod_notes": dict(collections.Counter(r["Note"] for r in prod if r["Note"])),
        "trade_notes": dict(collections.Counter(r["Note"] for r in trade if r["Note"])),
        "prod_items": len(set(r["Item"] for r in prod)),
        "trade_items": len(set(r["Item"] for r in trade)),
        "zero_gaps": zero_gaps,
        "trade_zero_years": sum(1 for c in series if c.startswith("T") for v in series[c].values() if v == 0),
        "prod_zero_years": sum(1 for c in series if c.startswith("P") for v in series[c].values() if v == 0),
        "prod_series_starting_at_zero": sorted([c for c in series if c.startswith("P") and series[c] and list(series[c].values())[0] == 0])[:40],
        "prod_series": len([c for c in inds if inds[c]["dataset"] == "prod"]),
        "trade_series": len([c for c in inds if inds[c]["dataset"] == "trade"]),
        "values_stored": sum(len(v) for v in series.values()),
    }

    out = {"meta": meta, "items": items, "inds": inds, "series": series, "quality": quality}
    path = os.path.join(HERE, "snapshot.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("wrote", path, os.path.getsize(path), "bytes")
    print("indicators", len(inds), "items", len(items), "values", quality["values_stored"])
    print("zero gaps", len(zero_gaps))
    for z in zero_gaps:
        print("  ", z)
    print("prod flags", quality["prod_flags"], "trade flags", quality["trade_flags"])


if __name__ == "__main__":
    main()
