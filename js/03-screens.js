/* ============================================================================
   Part 3: screens — overview, series, item comparison, simulation
   ========================================================================== */

/* ---------- overview ---------- */
var KPI = ["P15_5510", "P15_5412", "P1717_5510", "P1735_5510", "P1738_5510",
           "P1765_5510", "P1780_5510", "T15_5610", "T1882_5922", "T1882_5622"];

function kpiCard(code) {
  var i = IND[code], L = latest(code);
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + '</div><div class="v">—</div></div>';
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + big(L.v, i.dec) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, L.y, esc(t("بند ", "item ") + i.item_code + " · " + (i.dataset === "prod" ? t("إنتاج", "production") : t("تجارة", "trade")))) +
    indEx(code) + "</div>";
}

function overviewFacts() {
  var out = [];
  var w = latest("P15_5510"), w0 = earliest("P15_5510"), wy = latest("P15_5412"), wy0 = earliest("P15_5412");
  if (w && w0 && wy && wy0) out.push(t(
    "مصر حصدت " + big(w.v) + " طن قمح في " + w.y + "، مقابل " + big(w0.v) + " طن في " + w0.y + "، بينما ارتفعت الإنتاجية من " +
      fmt(wy0.v, 0) + " إلى " + fmt(wy.v, 0) + " كجم للهكتار.",
    "Egypt harvested " + big(w.v) + " tonnes of wheat in " + w.y + ", against " + big(w0.v) + " tonnes in " + w0.y + ", while yield rose from " +
      fmt(wy0.v, 0) + " to " + fmt(wy.v, 0) + " kg per hectare."));
  var c = latest("P1717_5510"), wl = latest("P15_5510");
  if (c && wl && c.y === wl.y) out.push(t(
    "إجمالي الحبوب " + big(c.v) + " طن في " + c.y + "، والقمح لوحده " + pct(ratio(wl.v, c.v)) + " منه، والذرة " + pct(ratio(latest("P56_5510").v, c.v)) + ".",
    "Total cereals were " + big(c.v) + " tonnes in " + c.y + ", of which wheat alone was " + pct(ratio(wl.v, c.v)) + " and maize " + pct(ratio(latest("P56_5510").v, c.v)) + "."));
  var wi = latest("T15_5610");
  if (wi && wl) out.push(t(
    "واردات القمح في " + wi.y + " كانت " + big(wi.v) + " طن، أي " + pct(ratio(wi.v, wl.v)) + " من المحصول المحلي في نفس السنة.",
    "Wheat imports in " + wi.y + " were " + big(wi.v) + " tonnes, " + pct(ratio(wi.v, wl.v)) + " of the domestic harvest in the same year."));
  var ex = latest("T1882_5922"), im = latest("T1882_5622");
  if (ex && im) out.push(t(
    "صادرات المنتجات الزراعية والحيوانية " + fmt(ex.v / 1e6, 1) + " مليار دولار في " + ex.y + "، مقابل واردات " + fmt(im.v / 1e6, 1) + " مليار دولار، أي عجز " + fmt((im.v - ex.v) / 1e6, 1) + " مليار دولار.",
    "Agricultural and livestock exports were " + fmt(ex.v / 1e6, 1) + " billion USD in " + ex.y + ", against imports of " + fmt(im.v / 1e6, 1) + " billion USD, a deficit of " + fmt((im.v - ex.v) / 1e6, 1) + " billion USD."));
  var mt = latest("P1765_5510"), pt = latest("P1808_5510");
  if (mt && pt) out.push(t(
    "اللحوم " + big(mt.v) + " طن في " + mt.y + "، والدواجن لوحدها " + pct(ratio(pt.v, mt.v)) + " منها.",
    "Meat output was " + big(mt.v) + " tonnes in " + mt.y + ", of which poultry alone was " + pct(ratio(pt.v, mt.v)) + "."));
  var mk = latest("P1780_5510"), mky = latest("P1780_5417");
  if (mk && mky) out.push(t(
    "الألبان " + big(mk.v) + " طن في " + mk.y + "، بمتوسط " + fmt(mky.v, 0) + " كجم من كل حيوان حلاب في السنة.",
    "Milk output was " + big(mk.v) + " tonnes in " + mk.y + ", averaging " + fmt(mky.v, 0) + " kg per milk animal per year."));
  var co = latest("P328_5510"), co0 = earliest("P328_5510");
  if (co && co0) out.push(t(
    "القطن المحبب تراجع من " + big(co0.v) + " طن في " + co0.y + " إلى " + big(co.v) + " طن في " + co.y + "، أي " + pct(ratio(co.v, co0.v)) + " من مستواه الأول.",
    "Seed cotton fell from " + big(co0.v) + " tonnes in " + co0.y + " to " + big(co.v) + " tonnes in " + co.y + ", " + pct(ratio(co.v, co0.v)) + " of its first level."));
  return out;
}

function viewOverview() {
  var h = "<h2>" + t("مصر: المحاصيل والثروة الحيوانية في أرقام", "Egypt: crops and livestock in numbers") + "</h2>" +
    '<p class="lede">' + t("آخر رقم نشرته الفاو لكل مؤشر رئيسي، مع اسم المؤشر وسنته تحت كل رقم. اضغط «شرح مبسط» تحت أي رقم لو عايز تعرف هو بيقيس إيه.",
      "The latest number FAO published for each headline indicator, with the indicator name and year under every figure. Open “Plain explanation” under any figure to see what it measures.") + "</p>" +
    ex("screen:overview");
  h += '<div class="grid g4">' + KPI.map(kpiCard).join("") + "</div>";

  var facts = overviewFacts();
  if (facts.length) {
    h += '<div class="card"><h3>' + t("سبع جمل محسوبة من الأرقام فوق", "Seven sentences computed from the numbers above") + "</h3>" +
      '<ul class="plain">' + facts.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، ومفيش جمع بين وحدات مختلفة.",
            "Each sentence is computed from the stored snapshot; none of them infers a cause, and none adds values in different units.")) + "</div>";
  }

  /* cereals */
  var cer = [["P15_5510", t("القمح", "Wheat")], ["P56_5510", t("الذرة", "Maize")], ["P27_5510", t("الأرز", "Rice")],
             ["P83_5510", t("السورجم", "Sorghum")], ["P44_5510", t("الشعير", "Barley")]];
  var lines = cer.map(function (p, i) {
    var pts = [];
    for (var y = 1961; y <= 2024; y++) pts.push([y, val(p[0], y)]);
    return { label: p[1], color: COLORS[i], pts: pts };
  });
  h += '<div class="card"><h3>' + t("إنتاج الحبوب: كل محصول لوحده", "Cereal production: each crop on its own") + "</h3>" +
    legend(lines) + svgLine(lines, { y0: 1961, y1: 2024, dec: 0, aria: t("إنتاج الحبوب بالطن", "Cereal production in tonnes"),
      fmtY: function (v) { return big(v, 1); } }) +
    cap(t("عنصر «الإنتاج» (5510)، بالطن، 1961–2024. النقط هي السنوات المنشورة فقط. البنود الإجمالية زي «الحبوب، إجمالي» مش مرسومة هنا عشان ماتتحسبش مرتين مع مكوناتها.",
          "The production element (5510), in tonnes, 1961–2024. Dots are published years only. Aggregate items such as “Cereals, primary” are not drawn here so they are never read twice with their components.")) +
    ex("chart:overview-cereal") + "</div>";

  /* livestock */
  var live = [["P1765_5510", t("اللحوم، إجمالي", "Meat, total")], ["P1808_5510", t("لحوم الدواجن", "Poultry meat")],
              ["P1780_5510", t("الألبان، إجمالي", "Milk, total")], ["P1783_5510", t("البيض", "Eggs")]];
  var l2 = live.map(function (p, i) {
    var pts = [];
    for (var y = 1961; y <= 2024; y++) pts.push([y, val(p[0], y)]);
    return { label: p[1], color: COLORS[i], pts: pts };
  });
  h += '<div class="card"><h3>' + t("الإنتاج الحيواني: اللحوم والألبان والبيض", "Livestock output: meat, milk and eggs") + "</h3>" +
    legend(l2) + svgLine(l2, { y0: 1961, y1: 2024, dec: 0, aria: t("الإنتاج الحيواني بالطن", "Livestock output in tonnes"),
      fmtY: function (v) { return big(v, 1); } }) +
    cap(t("كل الخطوط بالطن، وكلها بنود إجمالية منشورة من الفاو (1765، 1808، 1780، 1783)، 1961–2024.",
          "All lines are in tonnes, and all are totals published by FAO (items 1765, 1808, 1780, 1783), 1961–2024.")) +
    ex("chart:overview-livestock") + "</div>";

  /* trade */
  var tr = [["T1882_5622", t("واردات", "Imports")], ["T1882_5922", t("صادرات", "Exports")]];
  var l3 = tr.map(function (p, i) {
    var pts = [];
    for (var y = 1961; y <= 2024; y++) pts.push([y, val(p[0], y) === null ? null : val(p[0], y) / 1000]);
    return { label: p[1], color: COLORS[i], pts: pts };
  });
  h += '<div class="card"><h3>' + t("التجارة الزراعية: قيمة الواردات والصادرات", "Agricultural trade: import and export value") + "</h3>" +
    legend(l3) + svgLine(l3, { y0: 1961, y1: 2024, dec: 0, aria: t("قيمة التجارة الزراعية", "Agricultural trade value"),
      fmtY: function (v) { return big(v, 1); } }) +
    cap(t("بند «المنتجات الزراعية والحيوانية» (1882)، بمليون دولار (الأصل ألف دولار، مقسوم على 1000 هنا للعرض)، 1961–2024.",
          "The “Crops and livestock products” item (1882), in million USD (the source is thousand USD, divided by 1000 for display), 1961–2024.")) +
    ex("chart:overview-trade") + "</div>";

  /* coverage table for the headline set */
  var rows = CODES.filter(function (c) { return KPI.indexOf(c) >= 0 || /_5510$/.test(c) || /_5312$/.test(c) || /_5412$/.test(c); })
    .map(function (code) {
      var cv = coverage(code);
      return [esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>", cv.y0 === null ? "—" : String(cv.y0),
        cv.y1 === null ? "—" : String(cv.y1), String(cv.n),
        cv.missing.length ? '<span class="badge missing">' + cv.missing.length + "</span>" : '<span class="badge">0</span>',
        cv.missing.length ? cv.missing.join(", ") : t("لا يوجد", "none")];
    });
  h += '<div class="card"><h3>' + t("تغطية البيانات: المؤشرات الرئيسية", "Data coverage: the headline indicators") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات فيها رقم", "Years with a number"),
         t("سنوات ناقصة", "Missing years"), t("السنوات الناقصة", "The missing years")], rows) +
    cap(t("محسوب من اللقطة المخزّنة. «سنوات ناقصة» هي السنوات بين أول وآخر سنة منشورة وليس فيها رقم.",
          "Computed from the stored snapshot. “Missing years” are years between the first and last published year that carry no number.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download coverage CSV") + "</button></div></div>";
  return h;
}

/* ---------- series ---------- */
function viewSeries() {
  var code = state.ind, i = IND[code];
  var R = { y0: i.y0 || 1961, y1: i.y1 || 2024 };
  var startOpts = [R.y0].concat([1970, 1980, 1990, 2000, 2010, 2015, 2020].filter(function (y) { return y > R.y0 && y < R.y1; }));
  var from = state.from !== undefined && state.from >= R.y0 ? state.from : R.y0;
  var pts = [];
  for (var y = from; y <= R.y1; y++) pts.push([y, val(code, y)]);
  var lines = [{ label: iname(code), color: COLORS[0], pts: pts }];
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مؤشراً، وشوف كل سنة برقمها. الفراغات بتفضل فراغات.",
      "Pick an indicator, and see every year with its number. Gaps stay gaps.") + "</p>" + ex("screen:series");
  var groups = [{ id: "prod", ar: "ملف الإنتاج", en: "Production file" }, { id: "trade", ar: "ملف التجارة", en: "Trade file" }];
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld" style="flex:1 1 380px"><label for="indSel">' + t("المؤشر", "Indicator") + '</label><select id="indSel" style="max-width:100%">' +
    groups.map(function (g) {
      return '<optgroup label="' + esc(t(g.ar, g.en)) + '">' + CODES.filter(function (c) { return IND[c].dataset === g.id; })
        .map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</optgroup>";
    }).join("") + "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    startOpts.map(function (yy) { return '<option value="' + yy + '"' + (yy === from ? " selected" : "") + ">" + yy + "</option>"; }).join("") + "</select></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.item_en) + " · " + esc(i.element_en) + " · " + esc(iunit(code)) +
    " · " + esc(t("ملف ", "file ") + (i.dataset === "prod" ? t("الإنتاج", "production") : t("التجارة", "trade"))) + "</span></div>" +
    svgLine(lines, { y0: from, y1: R.y1, dec: i.dec, aria: iname(code), fmtY: function (v) { return big(v, 1); } }) +
    cap(t("مؤشر <code>" + code + "</code>، " + from + "–" + R.y1 + "، فاوستات عبر HDX. النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Indicator <code>" + code + "</code>, " + from + "–" + R.y1 + ", FAOSTAT via HDX. Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";

  var rows = [];
  for (var yy = from; yy <= R.y1; yy++) {
    var v = val(code, yy);
    rows.push([String(yy), v === null ? { html: "—", cls: "miss" } : { html: fmt(v, i.dec), cls: "num" }]);
  }
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" +
    tbl([t("السنة", "Year"), esc(iname(code)) + " (" + esc(iunit(code)) + ")"], rows) + ex("table:series");
  var cv = coverage(code);
  if (cv.missing.length) h += note(t("سنوات بلا رقم منشور في هذه السلسلة (لم تُملأ ولم تُقدَّر هنا): ",
    "Years with no published number in this series (not filled, not estimated here): ") + cv.missing.join(", "));
  h += '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}

/* ---------- item comparison (this source is Egypt-only) ---------- */
var CMP_ELEMS = ["5510", "5312", "5412", "5111", "5112", "5114", "5318", "5320", "5321", "5313", "5417", "5424", "5513",
                 "5622", "5922", "5610", "5910"];
var CMP_GROUPS = [
  { id: "", ar: "كل البنود", en: "All items" },
  { id: "cereal", ar: "الحبوب", en: "Cereals" },
  { id: "veg", ar: "الخضراوات", en: "Vegetables" },
  { id: "fruit", ar: "الفواكه", en: "Fruit" },
  { id: "citrus_total", ar: "الموالح (إجمالي)", en: "Citrus (total)" },
  { id: "pulse", ar: "البقوليات", en: "Pulses" },
  { id: "root", ar: "الجذور والدرنات", en: "Roots and tubers" },
  { id: "oil", ar: "المحاصيل الزيتية", en: "Oil crops" },
  { id: "sugar", ar: "محاصيل السكر", en: "Sugar crops" },
  { id: "fibre", ar: "الألياف والقطن", en: "Fibre and cotton" },
  { id: "livestock_stock", ar: "الثروة الحيوانية (أعداد)", en: "Livestock (numbers)" },
  { id: "meat", ar: "اللحوم", en: "Meat" },
  { id: "milk", ar: "الألبان", en: "Milk" },
  { id: "egg", ar: "البيض", en: "Eggs" },
  { id: "processed", ar: "منتجات مصنعة", en: "Processed products" }
];

function cmpRows() {
  var elc = state.cmp.el, grp = state.cmp.group, noAgg = state.cmp.noAgg;
  var rows = itemRows(elc, state.cmp.year === 0 ? undefined : state.cmp.year, { group: grp || undefined, noAgg: noAgg });
  rows.sort(function (a, b) { return b.v - a.v; });
  return rows;
}
function viewCompare() {
  var elc = state.cmp.el, rows = cmpRows(), unit = IND[ser("15", elc)] ? null : null;
  var anyCode = rows.length ? rows[0].code : null;
  var h = "<h2>" + t("مقارنة البنود داخل مصر", "Item comparison inside Egypt") + "</h2>" +
    '<p class="lede">' + t("المصدر ده لمصر وحدها، فالمقارنة هنا بين البنود مش بين الدول: نفس العنصر في كل المحاصيل أو المنتجات، وكل بند بآخر سنة عنده أو في سنة واحدة تختارها.",
      "This source covers Egypt alone, so the comparison is between items rather than countries: the same element across crops or products, each item at its own latest year or in one year you pick.") + "</p>" +
    ex("screen:compare");
  var elemOpts = CMP_ELEMS.filter(function (e) { return ser("15", e) || ser("1717", e) || ser("10", e); });
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المقارنة", "Comparison settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="cmpEl">' + t("العنصر", "Element") + '</label><select id="cmpEl">' +
    elemOpts.map(function (e) {
      var code = ser("15", e) || ser("1717", e) || ser("10", e);
      return '<option value="' + e + '"' + (e === elc ? " selected" : "") + ">" + esc(t(IND[code].element_ar + " (" + IND[code].unit_ar + ")", IND[code].element_en + " (" + IND[code].unit_en + ")")) + "</option>";
    }).join("") + "</select></div>" +
    '<div class="fld"><label for="cmpYear">' + t("السنة", "Year") + '</label><select id="cmpYear">' +
    '<option value="0"' + (state.cmp.year === 0 ? " selected" : "") + ">" + t("آخر سنة متاحة لكل بند", "each item's latest year") + "</option>" +
    [2024, 2020, 2015, 2010, 2000, 1990].map(function (yy) { return '<option value="' + yy + '"' + (state.cmp.year === yy ? " selected" : "") + ">" + yy + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="cmpGrp">' + t("المجموعة", "Group") + '</label><select id="cmpGrp">' +
    CMP_GROUPS.map(function (g) { return '<option value="' + g.id + '"' + (g.id === state.cmp.group ? " selected" : "") + ">" + esc(t(g.ar, g.en)) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="cmpAgg" aria-pressed="' + (state.cmp.noAgg ? "true" : "false") + '">' +
    t("إخفاء البنود الإجمالية", "Hide aggregate items") + "</button></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:group") + ex("ctl:agg") + ex("ctl:year") + ex("ctl:export") + "</div></div>";

  if (!rows.length) return h + note(t("مفيش بنود في المجموعة دي بالعنصر المختار.", "No items in this group carry the chosen element.")) + "</div>";

  var top = rows.slice(0, 22);
  h += '<div class="metric-pick"><span class="prov">' + esc(t("العنصر: ", "Element: ") + (isAr() ? IND[anyCode].element_ar : IND[anyCode].element_en)) +
    " · " + esc(t("الوحدة: ", "Unit: ") + iunit(anyCode)) + " · " + esc(t("عدد البنود: ", "items: ") + rows.length) + "</span></div>" +
    svgBars(top.map(function (r, i) { return { label: itemName(r.item.code), v: r.v, year: r.y, color: COLORS[i % COLORS.length] }; }),
      { dec: IND[anyCode].dec, aria: iname(anyCode), ml: 210 }) +
    cap(t("أعلى " + top.length + " بند من " + rows.length + " بالعنصر المختار. طول العمود هو القيمة، والرقم والسنة مكتوبين جنبه. المحور بيبدأ من صفر.",
          "The top " + top.length + " of " + rows.length + " items on the chosen element. The bar length is the value, with its number and year written beside it. The axis starts at zero.")) +
    ex("chart:compare") + "</div>";

  var trows = rows.map(function (r) {
    var cv = coverage(r.code);
    return ["<b>" + esc(itemName(r.item.code)) + "</b>" + (r.agg ? ' <span class="badge agg">' + t("إجمالي", "aggregate") + "</span>" : ""),
      fmt(r.v, IND[r.code].dec) + ' <span class="prov">' + esc(iunit(r.code)) + "</span>", String(r.y), String(cv.n),
      fmt(r.v - rows[rows.length - 1].v, IND[r.code].dec), fmt(rows[0].v - r.v, IND[r.code].dec)];
  });
  h += '<div class="card"><h3>' + t("الأرقام والفرق", "The numbers and the gaps") + "</h3>" +
    tbl([t("البند", "Item"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available"),
         t("الفرق عن الأقل", "Gap to lowest"), t("الفرق عن الأعلى", "Gap to highest")], trows) +
    cap(t("الفرق محسوب من القيم المعروضة في نفس الجدول. لو السنة متحددة، كل الصفوف من نفس السنة؛ ولو «آخر سنة متاحة»، كل صف بسنتنه المكتوبة جنبه.",
          "Gaps are computed from the values shown in this same table. With a fixed year, every row is from that year; with “latest year”, each row carries its own year beside it.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download comparison CSV") + "</button></div></div>";
  return h;
}

/* ---------- simulation ---------- */
var SIM_INDS = ["P15_5510", "P15_5412", "P1717_5510", "P1717_5412", "P56_5510", "P27_5510", "P1735_5510", "P1738_5510",
                "P1765_5510", "P1808_5510", "P1780_5510", "P1783_5510", "P328_5510", "P767_5510", "P157_5510",
                "T15_5610", "T15_5622", "T1882_5622", "T1882_5922", "T490_5922", "T767_5922", "P1780_5417", "P1806_5417"];
function histRate(code) {
  var c = chg(code, 1990, 9999);
  if (!c.ok || !c.cagr) return null;
  return { r: c.cagr, c: c };
}
function project(code, horizon, rate) {
  var L = latest(code);
  if (!L) return null;
  var base = L.v, t0 = L.y, out = [];
  for (var y = t0; y <= horizon; y++) {
    var v = base * Math.pow(1 + rate, y - t0);
    if (v < 0) v = 0;
    out.push([y, Math.round(v * 1000) / 1000]);
  }
  return { base: base, t0: t0, pts: out };
}
function viewSimulate() {
  var code = state.sim.ind, horizon = state.sim.horizon;
  var i = IND[code], L = latest(code);
  var hr = histRate(code);
  if (state.sim.rate === null) state.sim.rate = hr ? hr.r : 0;
  var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: آخر رقم مقاس، ومعدل تغيير تختاره أنت، والنتيجة معادلة ظاهرة — مش رقم منشور من الفاو.",
      "Not a forecast. It is arithmetic: the latest measured value, a rate of change you choose, and the result is a visible formula — not a number FAO published.") + "</p>" + ex("screen:simulate");
  if (!L) return h + note(t("لا توجد بيانات لهذا المؤشر.", "No data for this indicator."));

  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المحاكاة", "Simulation settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld" style="flex:1 1 320px"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
    SIM_INDS.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + t("المعدل السنوي", "Annual rate") + " (% " + t("في السنة", "per year") + ')</label><input id="simRate" type="number" step="0.1" value="' + (rate * 100).toFixed(2) + '" style="width:120px"></div>' +
    '<div class="fld"><label for="simHz">' + t("لسنة", "Until") + '</label><select id="simHz">' +
    [2030, 2035, 2040, 2045, 2050].filter(function (y) { return y > L.y; }).map(function (y) { return '<option value="' + y + '"' + (y === horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    (hr ? '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="simHist">' + t("استخدم المعدل التاريخي (" + (hr.r * 100).toFixed(2) + "%)", "Use the historical rate (" + (hr.r * 100).toFixed(2) + "%)") + "</button></div>" : "") +
    "</div><div class=\"ctl-notes\">" + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.item_en) + " · " + esc(i.element_en) + " · " + esc(iunit(code)) +
    " · " + esc(t("أساس الإسقاط: ", "projection base: ")) + nd(String(L.y)) + "</span></div>";

  var hist = [];
  for (var y = i.y0; y <= L.y; y++) hist.push([y, val(code, y)]);
  var pr = project(code, horizon, rate);
  var proj = pr.pts.filter(function (p) { return p[0] >= L.y; });
  var lines = [
    { label: t("مقاس", "Measured") + " · " + t("مصر", "Egypt"), color: COLORS[0], pts: hist },
    { label: t("إسقاط", "Projection") + " · " + t("مصر", "Egypt"), color: COLORS[2], pts: proj, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: i.y0, y1: horizon, dec: i.dec, aria: t("إسقاط", "Projection"), fmtY: function (v) { return big(v, 1); } }) +
    cap(t("الخط المتصل بيانات منشورة؛ المتقطع حساب من المعدل اللي في الخانة. سنة الأساس " + L.y + " هي آخر رقم مقاس.",
          "The solid line is published data; the dashed line is arithmetic from the rate in the box. The base year " + L.y + " is the last measured value.")) +
    ex("chart:sim") + "</div>";

  var end = pr.pts[pr.pts.length - 1];
  var formulaTxt = "value(t) = value(" + L.y + ") × (1 + r)^(t − " + L.y + ")\n" +
    "value(" + L.y + ") = " + fmt(L.v, i.dec) + "   r = " + (rate * 100).toFixed(2) + "% per year\n" +
    "value(" + horizon + ") = " + fmt(end[1], i.dec);
  h += '<div class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>" + formula(formulaTxt) +
    '<ul class="assump">' +
    '<li><span class="k">' + t("نقطة البداية", "Starting point") + '</span><span class="val">' + fmt(L.v, i.dec) + " " + esc(iunit(code)) + " · " + esc(t("مؤشر ", "indicator ") + code) + " · " + L.y + "</span></li>" +
    '<li><span class="k">' + t("المعدل المستخدم", "Rate used") + '</span><span class="val">' + (rate * 100).toFixed(2) + " % " + t("في السنة", "per year") + "</span></li>" +
    '<li><span class="k">' + t("الأفق", "Horizon") + '</span><span class="val">' + horizon + " (" + (horizon - L.y) + " " + t("سنة", "years") + ")</span></li>" +
    '<li><span class="k">' + t("القيمة عند الأفق", "Value at the horizon") + '</span><span class="val">' + fmt(end[1], i.dec) + " " + esc(iunit(code)) + "</span></li>" +
    '<li><span class="k">' + t("الفرق عن الأساس", "Change from the base") + '</span><span class="val">' + sgn(end[1] - L.v, i.dec) + "</span></li>" +
    "</ul>" +
    note(t("<b>افتراضات صريحة:</b> المعدل ثابت طول المدة، ومفيش أوبئة أو حروب أو أزمات مائية أو اقتصادية، ومفيش تغيير في تعريف المؤشر أو طريقة تقديره. أي واحد من دول يتغير، الرقم يتغير. ده مش إسقاط من الفاو ومش تنبؤ إحصائي.",
           "<b>Explicit assumptions:</b> the rate stays constant for the whole period; there are no epidemics, wars, water crises or economic shocks; and the indicator's definition and estimation method do not change. If any of those change, the number changes. This is not an FAO projection and not a statistical forecast."), "proj") +
    ex("method:formula") + "</div>";

  var trows = pr.pts.filter(function (p) { return (p[0] - L.y) % 5 === 0 || p[0] === L.y; }).map(function (p) {
    var measured = val(code, p[0]);
    return [String(p[0]), measured === null ? { html: "—", cls: "miss" } : { html: fmt(measured, i.dec), cls: "num" },
      p[0] === L.y ? { html: "—", cls: "miss" } : { html: fmt(p[1], i.dec), cls: "num" },
      p[0] === L.y ? "—" : sgn(p[1] - L.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("القيم سنة بخمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط", "Projection"), t("الفرق عن الأساس", "Change from base")], trows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط. عمود «إسقاط» حساب البرنامج، ومكتوب «—» عند سنة الأساس لأنها مش إسقاط.",
          "The “measured” column holds published numbers only. The “projection” column is the app's arithmetic, and shows a dash at the base year because that year is not a projection.")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الإسقاط CSV", "Download projection CSV") + "</button></div></div>";

  var target = state.sim.target;
  if (target === null || target === undefined) target = Math.round(L.v * 1.1 * 100) / 100;
  var need = L.v > 0 && target > 0 ? Math.pow(target / L.v, 1 / (horizon - L.y)) - 1 : null;
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' +
    t("الهدف سنة " + horizon, "Target in " + horizon) + " (" + esc(iunit(code)) + ')</label><input id="simTarget" type="number" step="0.1" value="' + target + '" style="width:130px"></div></div></div>' +
    (need === null ? note(t("الهدف لازم يكون أكبر من صفر لهذا المؤشر.", "The target must be above zero for this indicator.")) :
      figs([[t("الهدف", "Target"), fmt(target, i.dec), iunit(code), String(horizon)],
            [t("المعدل المطلوب", "Required rate"), (need * 100).toFixed(2), "% " + t("في السنة", "per year"), t("محسوب", "computed")],
            [t("المعدل الحالي في الخانة", "Rate in the box"), (rate * 100).toFixed(2), "% " + t("في السنة", "per year"), t("اختيارك", "your choice")]]) +
      concl(t("لو الهدف " + fmt(target, i.dec) + " " + iunit(code) + " سنة " + horizon + "، فالمعدل المطلوب " + (need * 100).toFixed(2) +
        "% في السنة، مقابل " + (rate * 100).toFixed(2) + "% في الخانة. الرقم محسوب من نفس المعادلة بالعكس، ومش معناه إن المعدل ده ممكن أو مستدام — ده حساب رياضي فقط.",
        "If the target is " + fmt(target, i.dec) + " " + iunit(code) + " in " + horizon + ", the required rate is " + (need * 100).toFixed(2) +
        "% per year, against " + (rate * 100).toFixed(2) + "% in the box. The number comes from the same formula run backwards; it does not mean that rate is achievable or sustainable — it is arithmetic only.")));
  h += simScenarios();
  return h;
}
