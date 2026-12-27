# -*- coding: utf-8 -*-
"""Independent verification for the Egypt FAOSTAT app.

Nothing here shares code with the app: it reads the two raw HDX CSV files with
the standard library, recomputes figures its own way, and compares them with
what the rendered page actually prints in a real browser (headless Chrome).

Checks
  1. snapshot integrity : every value embedded in the HTML equals the raw CSV row
  2. rendered figures    : 36 recomputed figures must appear in the analysis card
                           the app prints them in
  3. self-test           : both languages, every screen, zero JS errors
Exit code 0 only when every check passes.
"""
import csv, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, "Egypt-FAO.html")
PROD = os.path.join(HERE, "data", "egy_faostat_crops_livestock_products.csv")
TRADE = os.path.join(HERE, "data", "egy_faostat_trade_crops_livestock.csv")
CHROME = "google-chrome"
AGG = {"1717", "1720", "1723", "1726", "1729", "1732", "1735", "1738", "1745", "1746", "1749", "1765",
       "1780", "1783", "1804", "1806", "1807", "1808", "1809", "1811", "1841", "2029", "17530"}

fails, passes = [], []


def ok(name, detail=""):
    passes.append((name, detail))


def bad(name, detail):
    fails.append((name, detail))


def load(path):
    out = {}
    with open(path, encoding="utf-8") as f:
        for r in csv.DictReader(f):
            v = (r["Value"] or "").strip()
            if v == "":
                continue
            out.setdefault((r["Item Code"], r["Element Code"]), {})[int(r["Year"])] = float(v)
    return out


def fmt0(v):
    return "{:,.0f}".format(v)


def pct1(v):
    return "{:.1f}%".format(v)


def dump(url):
    p = subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-sandbox",
                        "--virtual-time-budget=12000", "--dump-dom", url],
                       capture_output=True, text=True)
    return p.stdout


def text_of(html):
    t = re.sub(r"<script.*?</script>", " ", html, flags=re.S)
    t = re.sub(r"<style.*?</style>", " ", t, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", t)
    t = t.replace("&nbsp;", " ").replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
    return re.sub(r"\s+", " ", t)


def card(dom, n):
    m = re.search(r'<section class="ana" id="a%d".*?(?=<section class="ana" id="a%d"|\Z)' % (n, n + 1), dom, re.S)
    return m.group(0) if m else ""


def main():
    prod, trade = load(PROD), load(TRADE)

    def P(item, el, year):
        return prod[(item, el)][year]

    def T(item, el, year):
        return trade[(item, el)][year]

    # ---------- 1. snapshot integrity ----------
    html = open(APP, encoding="utf-8").read()
    m = re.search(r'<script id="egy-data" type="application/json">(.*?)</script>', html, re.S)
    if not m:
        bad("snapshot present", "embedded data block not found")
        report()
        return
    snap = json.loads(m.group(1).replace("<\\/", "</"))
    mism, compared = 0, 0
    for code, series in snap["series"].items():
        ind = snap["inds"][code]
        src = (prod if ind["dataset"] == "prod" else trade).get((ind["item_code"], ind["element_code"]), {})
        for y, v in series.items():
            compared += 1
            if abs(src.get(int(y), float("nan")) - v) > 1e-6:
                mism += 1
    if mism:
        bad("snapshot == raw CSV", "%d of %d stored values differ from the raw file" % (mism, compared))
    else:
        ok("snapshot == raw CSV", "%d values compared one by one, all identical" % compared)
    zg = snap["quality"]["zero_gaps"]
    absent = all(str(z["year"]) not in snap["series"][z["code"]] for z in zg)
    if absent and len(zg) == 3:
        ok("impossible zeros removed", "%d documented cases, all absent from the stored series" % len(zg))
    else:
        bad("impossible zeros removed", "%d documented cases; absent=%s" % (len(zg), absent))

    # ---------- 2. rendered figures ----------
    dom_ar = dump("file://" + APP + "?lang=ar#analyses")
    dom_over = dump("file://" + APP + "?lang=ar#overview")
    if len(dom_ar) < 100000:
        bad("analyses page renders", "DOM is only %d bytes" % len(dom_ar))
    else:
        ok("analyses page renders", "DOM %d bytes with all analysis cards" % len(dom_ar))

    sup = P("15", "5510", 2024) + T("15", "5610", 2024) - T("15", "5910", 2024)
    best = max((P(i, "5412", 2024), i) for i in ["15", "27", "44", "56", "71", "83", "116", "388", "403", "156", "157"]
               if (i, "5412") in prod and 2024 in prod[(i, "5412")])
    checks = [
        (1, fmt0(P("15", "5510", 2024)), "wheat production 2024"),
        (1, fmt0(P("15", "5510", 1961)), "wheat production 1961"),
        (1, "{:.2f}%".format(((P("15", "5510", 2024) / P("15", "5510", 1961)) ** (1 / 63) - 1) * 100), "wheat CAGR 1961-2024"),
        (2, fmt0(P("15", "5312", 2024)), "wheat area 2024"),
        (2, fmt0(P("15", "5412", 2024)), "wheat yield 2024"),
        (3, fmt0(P("1717", "5510", 2024)), "cereals total 2024"),
        (4, fmt0(best[0]), "highest crop yield 2024"),
        (8, fmt0(P("157", "5510", 2024)), "sugar beet 2024"),
        (8, fmt0(P("156", "5510", 2024)), "sugar cane 2024"),
        (9, fmt0(P("328", "5510", 2024)), "seed cotton 2024"),
        (11, pct1(P("15", "5312", 2024) / P("1717", "5312", 2024) * 100), "wheat share of cereal area"),
        (17, fmt0(T("15", "5610", 2024)), "wheat imports 2024 (t)"),
        (17, fmt0(T("15", "5622", 2024) / 1000), "wheat import value 2024 (m USD)"),
        (18, pct1(T("15", "5610", 2024) / sup * 100), "import share of wheat supply"),
        (18, fmt0(sup), "apparent wheat supply 2024"),
        (19, fmt0(T("15", "5622", 2024) * 1000 / T("15", "5610", 2024)), "wheat import unit value 2024"),
        (20, pct1(T("1888", "5622", 2024) / T("1882", "5622", 2024) * 100), "cereals share of agricultural imports"),
        (24, fmt0(P("1765", "5510", 2024)), "total meat 2024"),
        (25, pct1(P("1808", "5510", 2024) / P("1765", "5510", 2024) * 100), "poultry share of meat 2024"),
        (26, fmt0(P("1746", "5111", 2024)), "cattle and buffalo 2024"),
        (27, fmt0(P("1780", "5510", 2024)), "milk 2024"),
        (27, fmt0(P("1780", "5417", 2024)), "milk per animal 2024"),
        (28, fmt0(P("1783", "5510", 2024)), "eggs by weight 2024"),
        (28, "{:.2f}".format(P("1062", "5513", 2024) / 1e6), "eggs in billion 2024"),
        (31, fmt0(P("1126", "5111", 2024)), "camel herd 2024"),
        (37, fmt0(T("490", "5922", 2024) / 1000), "orange export value 2024 (m USD)"),
        (38, pct1(T("767", "5922", 1961) / T("1882", "5922", 1961) * 100), "cotton share of agri exports 1961"),
        (40, "{:.2f}".format((T("490", "5922", 2024) / T("490", "5910", 2024)) / (T("15", "5622", 2024) / T("15", "5610", 2024))), "tonnes of wheat per tonne of oranges"),
        (41, fmt0(T("1882", "5922", 2024) / 1000), "agricultural exports 2024 (m USD)"),
        (53, fmt0(P("157", "5510", 1979)), "sugar beet 1979 (next to the removed zero)"),
        (55, fmt0(P("15", "5510", 2024) + P("27", "5510", 2024) + P("44", "5510", 2024) + P("56", "5510", 2024) + P("71", "5510", 2024) + P("83", "5510", 2024)), "sum of cereal components 2024"),
        (56, fmt0(T("10", "5922", 2024) / 1000), "total merchandise exports 2024 (m USD)"),
        (61, str(sum(1 for (i, e), s in prod.items() if e == "5510" and i not in AGG and s.get(1961, 0) > 0)), "crops with output in 1961"),
        (62, "{:,.2f}".format(P("1780", "5510", 2024) / P("1765", "5510", 2024)), "milk to meat ratio 2024"),
    ]

    # ---------- 2b. figures from the analyses added in v2 ----------
    def g(d, item, el, year, default=None):
        return d.get((item, el), {}).get(year, default)

    def last(d, item, el):
        ser = d.get((item, el), {})
        return (max(ser), ser[max(ser)]) if ser else (None, None)

    # wheat: largest one-year yield fall (analysis 64)
    wy = prod[("15", "5412")]
    worst = None
    for y in sorted(wy):
        if y - 1 in wy and wy[y - 1] > 0:
            d = (wy[y] - wy[y - 1]) / wy[y - 1] * 100
            if worst is None or d < worst[0]:
                worst = (d, y)
    # wheat mean yield 2005-2013 vs 2014-2024 (analysis 65)
    mA = sum(wy[y] for y in wy if 2005 <= y <= 2013) / len([y for y in wy if 2005 <= y <= 2013])
    mB = sum(wy[y] for y in wy if 2014 <= y <= 2024) / len([y for y in wy if 2014 <= y <= 2024])
    # rice area/yield split 1990-2024 (analysis 66)
    ra0, ry0 = g(prod, "27", "5312", 1990), g(prod, "27", "5412", 1990)
    ra1, ry1 = last(prod, "27", "5312")[1], last(prod, "27", "5412")[1]
    rice_area_eff = (ra1 - ra0) * (ry0 + ry1) / 2 / 1000
    # maize/wheat yield ratio 2024 (analysis 67)
    ratio67 = g(prod, "56", "5412", 2024) / g(prod, "15", "5412", 2024)
    # cotton (analysis 68)
    cot_area_61 = g(prod, "328", "5312", 1961)
    cot_yield_24 = g(prod, "328", "5412", 2024)
    # beet yield 1985-89 mean (analysis 69)
    by = [prod[("157", "5412")][y] for y in prod[("157", "5412")] if 1985 <= y <= 1989]
    beet_mid = sum(by) / len(by)
    # area HHI 1961 and 2024 (analysis 72)
    def area_hhi(year):
        rows = [s[year] for (i, e), s in prod.items() if e == "5312" and i not in AGG and year in s]
        tot = sum(rows)
        return sum((v / tot * 100) ** 2 for v in rows)
    hhi61, hhi24 = area_hhi(1961), area_hhi(2024)
    # top-5 area share 2024 (analysis 73)
    rows24 = sorted([s[2024] for (i, e), s in prod.items() if e == "5312" and i not in AGG and 2024 in s], reverse=True)
    top5 = sum(rows24[:5]) / sum(rows24) * 100
    # citrus share of fruit 2024 (analysis 74)
    citrus24 = g(prod, "1804", "5510", 2024) / g(prod, "1738", "5510", 2024) * 100
    # tomato share 2024 (analysis 75)
    tomato24 = g(prod, "388", "5510", 2024) / g(prod, "1735", "5510", 2024) * 100
    # wheat share of cereal area 2024 (analysis 76)
    wheat_area_share = g(prod, "15", "5312", 2024) / g(prod, "1717", "5312", 2024) * 100
    # vegetables share of the five groups 2024 (analysis 77)
    grp = [g(prod, i, "5312", 2024) for i in ["1717", "1735", "1738", "1723", "1720"]]
    veg_share24 = grp[1] / sum(grp) * 100
    # crops above 10k ha 2024 (analysis 78)
    n10k24 = len([1 for (i, e), s in prod.items() if e == "5312" and i not in AGG and s.get(2024, 0) >= 10000])
    # median crop area 2024 (analysis 79)
    a24 = sorted([s[2024] for (i, e), s in prod.items() if e == "5312" and i not in AGG and s.get(2024, 0) >= 1000])
    med_area24 = a24[len(a24) // 2] if len(a24) % 2 else (a24[len(a24) // 2 - 1] + a24[len(a24) // 2]) / 2
    # wheat import share of supply 2024 (analysis 80)
    imp_share24 = g(trade, "15", "5610", 2024) / (g(prod, "15", "5510", 2024) + g(trade, "15", "5610", 2024)) * 100
    # cereals share of farm imports 2024 (analysis 81)
    cereal_imp_share = g(trade, "1888", "5622", 2024) / g(trade, "1882", "5622", 2024) * 100
    # export HHI 2024 (analysis 82)
    def exp_hhi(year):
        rows = [s[year] for (i, e), s in trade.items() if e == "5922" and i not in AGG and year in s]
        tot = sum(rows)
        return sum((v / tot * 100) ** 2 for v in rows)
    xhhi24 = exp_hhi(2024)
    # fruit+veg export share 2024 (analysis 83)
    fv_share24 = g(trade, "1899", "5922", 2024) / g(trade, "1882", "5922", 2024) * 100
    # farm balance ratio 2024 (analysis 84)
    bal24 = (g(trade, "1882", "5922", 2024) - g(trade, "1882", "5622", 2024)) / g(trade, "1882", "5922", 2024) * 100
    # wheat unit value 2024 (analysis 86)
    wuv24 = g(trade, "15", "5622", 2024) * 1000 / g(trade, "15", "5610", 2024)
    ouv24 = g(trade, "490", "5922", 2024) * 1000 / g(trade, "490", "5910", 2024)
    # rice export share 2024 (analysis 87)
    rice_exp_share = g(trade, "31", "5910", 2024) / g(prod, "27", "5510", 2024) * 100
    # sugar domestic share 2024 (analysis 88)
    sug_y = max(prod[("162", "5510")])
    sugar_share = g(prod, "162", "5510", sug_y) / (g(prod, "162", "5510", sug_y) + g(trade, "162", "5610", sug_y)) * 100
    # cow milk per head 2024 (analysis 89)
    cow_per_head = g(prod, "882", "5510", 2024) * 1000 / g(prod, "882", "5318", 2024)
    # buffalo milk per head 2024 (analysis 90)
    buf_per_head = g(prod, "951", "5510", 2024) * 1000 / g(prod, "951", "5318", 2024)
    # poultry share of meat 2024 (analysis 91)
    poultry_share = g(prod, "1808", "5510", 2024) / g(prod, "1765", "5510", 2024) * 100
    # carcass weight 2024 (analysis 92)
    carcass24 = g(prod, "1806", "5510", 2024) * 1000 / g(prod, "1806", "5320", 2024)
    # animal to crop weight ratio 2024 (analysis 95)
    animal24 = g(prod, "1765", "5510", 2024) + g(prod, "1780", "5510", 2024)
    plant24 = g(prod, "1717", "5510", 2024) + g(prod, "1735", "5510", 2024) + g(prod, "1738", "5510", 2024)
    # hectares to replace wheat imports at 2024 yield (analysis 96)
    ha96 = g(trade, "15", "5610", 2024) * 1000 / g(prod, "15", "5412", 2024)
    # yield needed to replace imports (analysis 97)
    need97 = (g(prod, "15", "5510", 2024) + g(trade, "15", "5610", 2024)) * 1000 / g(prod, "15", "5312", 2024)
    # maize domestic share 2024 (analysis 99)
    maize_share = g(prod, "56", "5510", 2024) / (g(prod, "56", "5510", 2024) + g(trade, "56", "5610", 2024)) * 100
    # cotton land lost vs gained (analysis 98)
    lost98 = cot_area_61 - g(prod, "328", "5312", 2024)
    gained98 = (g(prod, "1735", "5312", 2024) - g(prod, "1735", "5312", 1961)) + (g(prod, "1738", "5312", 2024) - g(prod, "1738", "5312", 1961)) + (g(prod, "157", "5312", 2024) - g(prod, "157", "5312", 1961))
    # highest and median crop yield 2024 (analysis 100)
    y24 = sorted([s[2024] for (i, e), s in prod.items() if e == "5412" and i not in AGG and s.get(2024, 0) > 0], reverse=True)
    med_yield24 = y24[len(y24) // 2] if len(y24) % 2 else (y24[len(y24) // 2 - 1] + y24[len(y24) // 2]) / 2

    checks += [
        (64, fmt0(wy[worst[1]]), "largest wheat yield fall year value"),
        (64, pct1(worst[0]), "largest wheat yield fall percentage"),
        (65, fmt0(mB), "wheat mean yield 2014-2024"),
        (66, fmt0(rice_area_eff), "rice area effect 1990-2024"),
        (67, "{:,.2f}".format(ratio67), "maize to wheat yield ratio 2024"),
        (68, fmt0(cot_yield_24), "cotton yield 2024"),
        (69, fmt0(beet_mid), "beet mean yield 1985-1989"),
        (72, fmt0(hhi24), "harvested-area HHI 2024"),
        (73, pct1(top5), "top-5 area share 2024"),
        (74, pct1(citrus24), "citrus share of fruit 2024"),
        (75, pct1(tomato24), "tomato share of vegetables 2024"),
        (76, pct1(wheat_area_share), "wheat share of cereal area 2024"),
        (77, pct1(veg_share24), "vegetables share of the five groups 2024"),
        (78, str(n10k24), "crops above 10,000 ha in 2024"),
        (79, fmt0(med_area24), "median crop area 2024"),
        (80, pct1(imp_share24), "wheat import share of supply 2024"),
        (81, pct1(cereal_imp_share), "cereals share of farm imports 2024"),
        (72, fmt0(hhi61), "harvested-area HHI 1961"),
        (83, pct1(fv_share24), "fruit and vegetable export share 2024"),
        (84, pct1(bal24), "farm trade balance ratio 2024"),
        (86, fmt0(wuv24), "wheat import unit value 2024"),
        (86, "{:,.2f}".format(wuv24 / ouv24), "tonnes of oranges per tonne of wheat 2024"),
        (87, pct1(rice_exp_share), "rice export share of output 2024"),
        (88, pct1(sugar_share), "domestic sugar share 2024"),
        (89, fmt0(cow_per_head), "cow milk per head 2024"),
        (90, fmt0(buf_per_head), "buffalo milk per head 2024"),
        (91, pct1(poultry_share), "poultry share of meat 2024"),
        (92, "{:,.1f}".format(carcass24), "beef and buffalo carcass weight 2024"),
        (95, pct1(animal24 / plant24 * 100), "animal to crop weight ratio 2024"),
        (96, fmt0(ha96), "hectares to replace wheat imports"),
        (97, fmt0(need97), "yield needed to replace wheat imports"),
        (98, "{:,.0f}%".format(gained98 / lost98 * 100), "cotton land lost vs gained ratio"),
        (99, pct1(maize_share), "domestic maize share 2024"),
        (100, "{:,.2f}".format(y24[0] / med_yield24), "best to median crop yield 2024"),
    ]

    for n, needle, label in checks:
        c = card(dom_ar, n)
        if not c:
            bad(label, "analysis card a%d not found in the rendered page" % n)
        elif needle in text_of(c):
            ok(label, "analysis %d prints %s" % (n, needle))
        else:
            bad(label, "expected %s inside analysis %d, not found" % (needle, n))

    ov = text_of(dom_over)
    for needle, label in [(fmt0(P("15", "5510", 2024)), "overview: wheat production"),
                          (fmt0(P("1780", "5510", 2024)), "overview: milk")]:
        if needle in ov:
            ok(label, "overview prints %s" % needle)
        else:
            bad(label, "missing %s on the overview page" % needle)

    # ---------- 3. self-test in a real browser ----------
    for lang in ("ar", "en"):
        dom = dump("file://" + APP + "?lang=%s&selftest=1" % lang)
        mm = re.search(r"SELFTEST (\{.*?\})</pre>", dom, re.S)
        if not mm:
            bad("self-test " + lang, "self-test block not produced")
            continue
        rep = json.loads(mm.group(1))
        errs = rep.get("errors", [])
        if errs:
            bad("self-test " + lang, "JS errors: %r" % errs[:3])
        else:
            ok("self-test " + lang, "%d steps, %d analyses with figures, 0 JS errors" %
               (rep.get("steps", 0), rep["langs"][lang]["analyses"]))
    report()


def report():
    for name, detail in passes:
        print("PASS  %-44s %s" % (name, detail))
    for name, detail in fails:
        print("FAIL  %-44s %s" % (name, detail))
    print("\n%d passed, %d failed" % (len(passes), len(fails)))
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
