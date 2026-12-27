/* ============================================================================
   Part 7: concentration and composition of the land — added in v2
   ========================================================================== */
sec("struct", "التركيز وتركيب الأرض", "Concentration and land structure");

/* 72 */
ana({
  sec: "struct",
  t: ["الأرض اتجمعت في محاصيل أقل ولا اتفرقت؟", "Did the land concentrate in fewer crops or spread out?"],
  s: ["مؤشر هيرشمان-هيرفندال لمساحة المحاصيل المحصودة، 1961 مقابل 2024", "The Herfindahl-Hirschman index of harvested area across crops, 1961 against 2024"],
  inds: ["P15_5312", "P27_5312", "P56_5312", "P328_5312"],
  ex: {
    what: ["بياخد مساحة كل محصول في سنة معينة، ويحسب نصيب كل محصول من إجمالي المساحة، ويجمع مربعات الأنصبة. المؤشر بيكبر لما الأرض تتجمع في محاصيل قليلة.",
           "It takes each crop's area in a given year, computes each crop's share of the total, and adds the squared shares. The index rises when land gathers into few crops."],
    ana: ["زي ما تقيس هل مبيعات محل مركزة في صنف واحد ولا موزعة على عشرين صنف: التركيز معناه اعتماد أكبر على حاجة واحدة.",
          "Like measuring whether a shop's sales sit in one product or spread over twenty: concentration means more dependence on one thing."],
    where: ["مساحة كل بند زراعي (عنصر 5312) في 1961 و2024، بدون البنود الإجمالية اللي بتجمع غيرها، عشان مفيش أرض تتحسب مرتين.",
            "Every crop item's area (element 5312) in 1961 and 2024, excluding aggregate items that sum others, so no land is counted twice."],
    why: ["لما الأرض تتجمع، أي صدمة في محصول واحد بتبقى صدمة في المحصول كله؛ ولما تتفرق، الأثر بيتوزع.",
          "When land concentrates, a shock to one crop becomes a shock to the whole harvest; when it spreads, the impact is shared."]
  },
  run: function () {
    function idx(y) {
      var rows = itemRows("5312", y, { noAgg: true }).filter(function (r) { return r.y === y; });
      var tot = sum(rows.map(function (r) { return r.v; }));
      if (!tot || rows.length < 10) return null;
      var sh = rows.map(function (r) { return r.v / tot * 100; });
      return { hhi: hhi(sh), n: rows.length, tot: tot, top: sh.slice().sort(function (a, b) { return b - a; })[0] };
    }
    var a = idx(1961), b = idx(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("المؤشر 1961", "Index 1961"), fmt(a.hhi, 0), "", a.n + " " + t("بند", "items")],
        [t("المؤشر 2024", "Index 2024"), fmt(b.hhi, 0), "", b.n + " " + t("بند", "items")],
        [t("التغير", "Change"), sgn(b.hhi - a.hhi, 0), "", pct((b.hhi - a.hhi) / a.hhi * 100, 0)],
        [t("أكبر نصيب 2024", "Largest share 2024"), pct(b.top, 1), "", t("من المساحة", "of area")]
      ]),
      f: "share_i = area_i / Σ area\nHHI = Σ share_i²\n1961: HHI = " + fmt(a.hhi, 0) + " over " + a.n + " items\n2024: HHI = " + fmt(b.hhi, 0) + " over " + b.n + " items",
      as: t("المؤشر محسوب على المساحة المحصودة، والمساحة المحصودة فيها أرض بتتزرع أكتر من مرة في السنة، فالمجموع مش مساحة الأرض الزراعية. البنود الإجمالية مستبعدة.",
            "The index uses harvested area, which counts land cropped more than once a year, so the total is not the agricultural land area. Aggregate items are excluded."),
      cn: t("مؤشر التركيز " + (b.hhi > a.hhi ? "زاد" : "قل") + " من " + fmt(a.hhi, 0) + " سنة 1961 إلى " + fmt(b.hhi, 0) + " سنة 2024، وعدد البنود اللي ليها مساحة " + (b.n >= a.n ? "زاد" : "قل") + " من " + a.n + " لـ" + b.n + ". يعني التركيز " + (b.hhi > a.hhi ? "اتجه لمحاصيل أقل: الأرض بقت معتمدة على مجموعة أضيق، وده بيقلل تنوع المخاطر." : "قل: الأرض اتوزعت على محاصيل أكتر، وده بيوزع مخاطر الموسم."),
            "The concentration index " + (b.hhi > a.hhi ? "rose" : "fell") + " from " + fmt(a.hhi, 0) + " in 1961 to " + fmt(b.hhi, 0) + " in 2024, while the number of items with an area " + (b.n >= a.n ? "rose" : "fell") + " from " + a.n + " to " + b.n + ". The land is " + (b.hhi > a.hhi ? "leaning on a narrower set of crops, which reduces the diversity of risk." : "spread over more crops, which shares seasonal risk."))
    };
  }
});

/* 73 */
ana({
  sec: "struct",
  t: ["الخمسة الكبار: نصيبهم من الأرض 1961 و2024", "The big five: their share of the land in 1961 and 2024"],
  s: ["أكبر خمس محاصيل بالمساحة المحصودة في كل سنة، ونصيبهم من الإجمالي", "The five largest crops by harvested area in each year and their share of the total"],
  inds: ["P15_5312", "P27_5312", "P56_5312", "P328_5312", "P156_5312"],
  ex: {
    what: ["بيرتب المحاصيل بالمساحة في 1961 و2024، وياخد الخمسة الكبار، ويجمع أنصبتهم، ويشوف مين دخل ومين خرج من القائمة.",
           "It ranks crops by area in 1961 and 2024, takes the top five, adds their shares, and shows who entered and who left the list."],
    ana: ["زي ما تشوف أول خمسة عملاء في محل: لو نفس الأسماء كل سنة، دخلك معتمد عليهم.",
          "Like a shop's top five customers: if the same names keep appearing, the income depends on them."],
    where: ["مساحة كل محصول (5312) في السنتين، بدون البنود الإجمالية، من ملف الإنتاج.",
            "Each crop's area (5312) in both years, excluding aggregate items, from the production file."],
    why: ["تركيز الأرض في خمسة محاصيل بيحدد شكل سياسة الزراعة والمخزون والمياه، لأن أي قرار فيهم بيأثر على أغلب المساحة.",
          "Land sitting in five crops shapes farming, stocking and water policy, because a decision on any of them touches most of the area."]
  },
  run: function () {
    function top(y) {
      var rows = itemRows("5312", y, { noAgg: true }).filter(function (r) { return r.y === y; });
      var tot = sum(rows.map(function (r) { return r.v; }));
      if (!tot) return null;
      rows.sort(function (a, b) { return b.v - a.v; });
      var five = rows.slice(0, 5);
      return { rows: five, tot: tot, share: sum(five.map(function (r) { return r.v; })) / tot * 100, names: five.map(function (r) { return itemName(r.item.code); }) };
    }
    var a = top(1961), b = top(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("نصيب الخمسة 1961", "Top-five share 1961"), pct(a.share, 1), "", t("من المساحة", "of area")],
        [t("نصيب الخمسة 2024", "Top-five share 2024"), pct(b.share, 1), "", t("من المساحة", "of area")],
        [t("التغير", "Change"), sgn(b.share - a.share, 1) + " " + t("نقطة", "pts"), "", ""]
      ]) + tbl([t("1961", "1961"), t("النصيب", "Share"), t("2024", "2024"), t("النصيب", "Share")],
        a.rows.map(function (r, i) {
          return [esc(a.names[i]), pct(r.v / a.tot * 100, 1), esc(b.names[i] || "—"), b.rows[i] ? pct(b.rows[i].v / b.tot * 100, 1) : "—"];
        })),
      f: "share(y) = Σ area(top 5 crops, y) / Σ area(all crops, y)\n1961: " + fmt(a.share, 1) + "%  ·  2024: " + fmt(b.share, 1) + "%",
      as: t("القائمة بترتيب المساحة، مش القيمة؛ وبتحسب كل محصول مرة واحدة بعد استبعاد البنود الإجمالية. الأسماء اللي في العمودين ممكن تكون مختلفة الترتيب.",
            "The list ranks by area, not value, and counts each crop once after excluding aggregate items. The two columns may not be in the same order."),
      cn: t("الخمسة الكبار بياخدوا " + pct(b.share, 1) + " من المساحة سنة 2024 مقابل " + pct(a.share, 1) + " سنة 1961. " + (b.share > a.share ? "التركيز زاد، فقرار في خمس محاصيل بقى بيحدد مصير أغلب الأرض." : "التركيز قل، فالأرض بقت موزعة على محاصيل أكتر من زمان."),
            "The top five hold " + pct(b.share, 1) + " of the area in 2024 against " + pct(a.share, 1) + " in 1961. " + (b.share > a.share ? "Concentration rose, so a decision on five crops now steers most of the land." : "Concentration fell, so the land is spread over more crops than before."))
    };
  }
});

/* 74 */
ana({
  sec: "struct",
  t: ["الفواكه: الموالح خدت المساحة ولا سابتها؟", "Fruit: did citrus take the land or give it up?"],
  s: ["نصيب الموالح والبرتقال من إنتاج الفواكه، 1961 مقابل 2024", "The citrus and orange share of fruit output, 1961 against 2024"],
  inds: ["P1804_5510", "P1738_5510", "P490_5510", "P577_5510"],
  ex: {
    what: ["بيقسم إنتاج الموالح (ومنها البرتقال) على إنتاج الفواكه الكلي في سنتين، ويشوف النصيب اتحرك فين.",
           "It divides citrus output (and oranges within it) by total fruit output in two years and sees where the share moved."],
    ana: ["زي ما تحسب نسبة مبيعات نوع واحد من الحلويات من إجمالي المحل: لو النسبة كبرت، المحل بقى معتمد عليه.",
          "Like working out one sweet's share of a shop's sales: if it grows, the shop leans on it."],
    where: ["البند 1738 (فواكه، إجمالي منشور)، 1804 (موالح، إجمالي)، 490 (برتقال)، 577 (بلح) — عنصر الإنتاج 5510.",
            "Item 1738 (fruit, published total), 1804 (citrus total), 490 (oranges), 577 (dates) — production element 5510."],
    why: ["الموالح هي أساس صادرات الفواكه المصرية، فنصيبها بيقول إن كان التوسع في الفواكه موجّه للتصدير ولا للاستهلاك المحلي.",
          "Citrus is the base of Egypt's fruit exports, so its share says whether fruit expansion went to export or to the home market."]
  },
  run: function () {
    var f61 = atYear("P1738_5510", 1961), f24 = latest("P1738_5510"), c61 = atYear("P1804_5510", 1961), c24 = latest("P1804_5510");
    var o61 = atYear("P490_5510", 1961), o24 = latest("P490_5510");
    if (!f61 || !f24 || !c61 || !c24) return miss();
    return {
      html: figs([
        [t("الموالح 1961", "Citrus 1961"), pct(c61.v / f61.v * 100, 1), "", t("من الفواكه", "of fruit")],
        [t("الموالح 2024", "Citrus 2024"), pct(c24.v / f24.v * 100, 1), "", t("من الفواكه", "of fruit")],
        [t("البرتقال 1961", "Oranges 1961"), o61 ? pct(o61.v / f61.v * 100, 1) : "—", "", t("من الفواكه", "of fruit")],
        [t("البرتقال 2024", "Oranges 2024"), o24 ? pct(o24.v / f24.v * 100, 1) : "—", "", t("من الفواكه", "of fruit")],
        [t("إنتاج الفواكه 2024", "Fruit output 2024"), fmt(f24.v, 0), t("طن", "tonnes"), ""]
      ]),
      f: "citrus share(1961) = " + fmt(c61.v, 0) + " / " + fmt(f61.v, 0) + " = " + (c61.v / f61.v * 100).toFixed(1) + "%\n" +
         "citrus share(2024) = " + fmt(c24.v, 0) + " / " + fmt(f24.v, 0) + " = " + (c24.v / f24.v * 100).toFixed(1) + "%",
      as: t("إجمالي الفواكه رقم منشور من الفاو، والموالح بند إجمالي جواه. النسبة مقارنة بين بند وإجمالي بيحتويه، مش جمع بنود مستقلة.",
            "The fruit total is published by FAO and citrus is an aggregate inside it. The ratio compares an item with a total that contains it, not a sum of separate items."),
      cn: t("نصيب الموالح من إنتاج الفواكه " + (c24.v / f24.v > c61.v / f61.v ? "كبر" : "قل") + " من " + pct(c61.v / f61.v * 100, 1) + " سنة 1961 إلى " + pct(c24.v / f24.v * 100, 1) + " سنة 2024" +
            (o24 ? "، والبرتقال لوحده " + pct(o24.v / f24.v * 100, 1) + " من الفواكه" : "") + ". يعني التوسع في الفواكه " + (c24.v / f24.v > c61.v / f61.v ? "كان موجّه للموالح أكتر من غيرها، وده بيربط سلة الفواكه بسوق التصدير." : "ماكانش موجّه للموالح، والفواكه التانية خدت نصيب أكبر."),
            "Citrus's share of fruit output " + (c24.v / f24.v > c61.v / f61.v ? "grew" : "shrank") + " from " + pct(c61.v / f61.v * 100, 1) + " in 1961 to " + pct(c24.v / f24.v * 100, 1) + " in 2024" +
            (o24 ? ", with oranges alone at " + pct(o24.v / f24.v * 100, 1) + " of fruit" : "") + ". Fruit expansion " + (c24.v / f24.v > c61.v / f61.v ? "leaned toward citrus, which ties the fruit basket more tightly to the export market." : "did not lean toward citrus; other fruits took a larger share."))
    };
  }
});

/* 75 */
ana({
  sec: "struct",
  t: ["الطماطم: نصيبها من الخضراوات قل ولا كبر؟", "Tomatoes: did their share of vegetables shrink or grow?"],
  s: ["نصيب الطماطم والبصل والبطاطس من إنتاج الخضراوات الكلي، 1961 و2024", "The tomato, onion and potato share of total vegetable output, 1961 and 2024"],
  inds: ["P1735_5510", "P388_5510", "P403_5510", "P116_5510"],
  ex: {
    what: ["بيقسم إنتاج الطماطم والبصل على إنتاج الخضراوات الكلي في سنتين، ويقارن.",
           "It divides tomato and onion output by total vegetable output in two years and compares."],
    ana: ["زي ما تشوف نصيب صنف واحد من فاتورة البقالة: لو قل، يبقى السلة اتنوعت.",
          "Like one item's share of the grocery bill: if it falls, the basket diversified."],
    where: ["البند 1735 (خضراوات، إجمالي منشور)، 388 طماطم، 403 بصل جاف، 116 بطاطس — عنصر 5510.",
            "Item 1735 (vegetables, published total), 388 tomatoes, 403 dry onions, 116 potatoes — element 5510."],
    why: ["الطماطم كانت أهم محصول خضار في مصر؛ لو نصيبها قل، يبقى فيه محاصيل تانية كبرت وأخذت مكانها في السوق والتصدير.",
          "Tomatoes were Egypt's leading vegetable; if their share fell, other crops grew and took their place in the market and in exports."]
  },
  run: function () {
    var v61 = atYear("P1735_5510", 1961), v24 = latest("P1735_5510"), t61 = atYear("P388_5510", 1961), t24 = latest("P388_5510");
    if (!v61 || !v24 || !t61 || !t24) return miss();
    function sh(c, base) { var a = atYear(c, 1961), b = latest(c); return a && b ? { a: a.v / v61.v * 100, b: b.v / v24.v * 100 } : null; }
    var on = sh("P403_5510"), po = sh("P116_5510");
    return {
      html: figs([
        [t("الطماطم 1961", "Tomatoes 1961"), pct(t61.v / v61.v * 100, 1), "", t("من الخضراوات", "of vegetables")],
        [t("الطماطم 2024", "Tomatoes 2024"), pct(t24.v / v24.v * 100, 1), "", t("من الخضراوات", "of vegetables")],
        [t("البصل 2024", "Onions 2024"), on ? pct(on.b, 1) : "—", "", on ? t("كان " + pct(on.a, 1), "was " + pct(on.a, 1)) : ""],
        [t("البطاطس 2024", "Potatoes 2024"), po ? pct(po.b, 1) : "—", "", po ? t("كان " + pct(po.a, 1), "was " + pct(po.a, 1)) : ""]
      ]),
      f: "share = output(item) / output(1735)\ntomato: " + fmt(t61.v, 0) + " / " + fmt(v61.v, 0) + " = " + (t61.v / v61.v * 100).toFixed(1) + "%  →  " +
         fmt(t24.v, 0) + " / " + fmt(v24.v, 0) + " = " + (t24.v / v24.v * 100).toFixed(1) + "%",
      as: t("إجمالي الخضراوات منشور من الفاو، والبنود المذكورة جواه. الأوزان بالطن، مش بالقيمة، فمحصول ثقيل بياخد نصيب أكبر من قيمته السوقية.",
            "The vegetable total is published by FAO and the named items sit inside it. Weights are in tonnes, not value, so a heavy crop takes a larger share than its market worth."),
      cn: t("نصيب الطماطم من إنتاج الخضراوات " + (t24.v / v24.v > t61.v / v61.v ? "كبر" : "قل") + " من " + pct(t61.v / v61.v * 100, 1) + " إلى " + pct(t24.v / v24.v * 100, 1) + ". " + (t24.v / v24.v < t61.v / v61.v ? "معناها إن الخضراوات ما بقتش تعتمد على محصول واحد، وإن التوسع راح لمحاصيل تانية زي البطاطس والبصل." : "معناها إن الطماطم لسه هي مركز ثقل الخضراوات المصري."),
            "The tomato share of vegetable output " + (t24.v / v24.v > t61.v / v61.v ? "grew" : "fell") + " from " + pct(t61.v / v61.v * 100, 1) + " to " + pct(t24.v / v24.v * 100, 1) + ". " + (t24.v / v24.v < t61.v / v61.v ? "Vegetables no longer rest on one crop, and the expansion went to others such as potatoes and onions." : "Tomatoes remain the centre of gravity of Egyptian vegetables."))
    };
  }
});

/* 76 */
ana({
  sec: "struct",
  t: ["خريطة الحبوب: مين خد أرض مين؟", "The cereal map: who took whose land?"],
  s: ["نصيب القمح والأرز والذرة من مساحة الحبوب، 1961 و2024، بجدول كامل", "The wheat, rice and maize share of cereal area in 1961 and 2024, in one table"],
  inds: ["P15_5312", "P27_5312", "P56_5312", "P83_5312", "P44_5312"],
  ex: {
    what: ["بيحسب نصيب كل محصول حبوب من إجمالي مساحة الحبوب المنشور في سنتين، ويعرض الفرق لكل محصول في جدول.",
           "It computes each cereal's share of the published cereal area in two years and shows the difference per crop in a table."],
    ana: ["زي ما تقسم أرض البيت بين أوض: لو أوضة كبرت، فيه أوضة تانية صغرت.",
          "Like dividing a flat between rooms: if one grows, another shrinks."],
    where: ["مساحة البند 1717 (الحبوب، إجمالي منشور) ومكوناته: 15 قمح، 27 أرز، 56 ذرة، 83 ذرة رفيعة، 44 شعير — عنصر 5312.",
            "Area of item 1717 (cereals, published total) and its components: 15 wheat, 27 rice, 56 maize, 83 sorghum, 44 barley — element 5312."],
    why: ["الحبوب بتاخد أغلب الأرض المزروعة؛ إعادة توزيع المساحة بينهم هي أهم قرار في الأمن الغذائي المصري.",
          "Cereals take most cropped land; how the area is redistributed among them is the biggest single decision in Egypt's food security."]
  },
  run: function () {
    var c61 = atYear("P1717_5312", 1961), c24 = latest("P1717_5312");
    if (!c61 || !c24) return miss();
    var set = [["15", "القمح", "Wheat"], ["27", "الأرز", "Rice"], ["56", "الذرة", "Maize"], ["83", "الذرة الرفيعة", "Sorghum"], ["44", "الشعير", "Barley"]];
    var rows = [], rest61 = c61.v, rest24 = c24.v;
    set.forEach(function (s) {
      var c = ser(s[0], "5312"); if (!c) return;
      var a = atYear(c, 1961), b = latest(c);
      if (a) rest61 -= a.v;
      if (b) rest24 -= b.v;
      rows.push([t(s[1], s[2]), a ? pct(a.v / c61.v * 100, 1) : "—", b ? pct(b.v / c24.v * 100, 1) : "—",
        a && b ? sgn((b.v / c24.v - a.v / c61.v) * 100, 1) + " " + t("نقطة", "pts") : "—"]);
    });
    rows.push([t("الباقي", "Rest"), pct(rest61 / c61.v * 100, 1), pct(rest24 / c24.v * 100, 1),
      sgn((rest24 / c24.v - rest61 / c61.v) * 100, 1) + " " + t("نقطة", "pts")]);
    return {
      html: tbl([t("المحصول", "Crop"), "1961", "2024", t("الفرق", "Change")], rows) +
        cap(t("الفرق بالنقاط المئوية: 3 نقاط معناها إن المحصول خد 3% زيادة من مساحة الحبوب، مش 3% زيادة في مساحته هو.",
              "The change is in percentage points: three points means the crop took three more percent of cereal area, not three percent more land of its own.")),
      f: "share(crop, y) = area(crop, y) / area(1717, y)\nΣ shares ≈ 100% each year (the “rest” row closes the table)",
      as: t("الحساب على المساحة المحصودة لكل محصول مقابل إجمالي الحبوب المنشور. الفروق الصغيرة ممكن تكون ناتجة عن التقريب في المنشور نفسه.",
            "The calculation compares each crop's harvested area with the published cereal total. Small differences may come from rounding in the published figures."),
      cn: t("أكبر تحرك في خريطة الحبوب هو " + (function () {
        var best = null;
        rows.forEach(function (r) { var d = parseFloat(String(r[3]).replace("+", "")); if (!isNaN(d) && (!best || Math.abs(d) > Math.abs(best.d))) best = { n: r[0], d: d }; });
        return best ? best.n : "—";
      })() + "، والجدول بيوضح إن المساحة بتتبادل بين المحاصيل أكتر من إنها بتزيد لحبوب بشكل عام. يعني أي توسع في محصول حبوب لازم ياخد أرض من محصول حبوب تاني، مش من أرض فاضية.",
            "The largest move on the cereal map is " + (function () {
        var best = null;
        rows.forEach(function (r) { var d = parseFloat(String(r[3]).replace("+", "")); if (!isNaN(d) && (!best || Math.abs(d) > Math.abs(best.d))) best = { n: r[0], d: d }; });
        return best ? best.n : "—";
      })() + ", and the table shows the area trading between crops rather than growing for cereals as a whole. Any expansion in one cereal must take land from another, not from empty land.")
    };
  }
});

/* 77 */
ana({
  sec: "struct",
  t: ["ميزانية الأرض: الحبوب والخضراوات والفواكه والسكر", "The land budget: cereals, vegetables, fruit and sugar"],
  s: ["نصيب كل مجموعة من المساحة المحصودة الكلية، 1961 و2024", "Each group's share of total harvested area, 1961 and 2024"],
  inds: ["P1717_5312", "P1735_5312", "P1738_5312", "P1723_5312", "P1720_5312"],
  ex: {
    what: ["بيقسم المساحة المحصودة الكلية على خمس مجموعات منشورة (حبوب، خضراوات، فواكه، محاصيل سكرية، جذور ودرنات) في سنتين.",
           "It splits total harvested area across five published groups (cereals, vegetables, fruit, sugar crops, roots and tubers) in two years."],
    ana: ["زي ما تقسم راتبك على بنود ثابتة: كل جنيه رايح لمجموعة معناها إن مجموعة تانية خدت أقل.",
          "Like splitting a salary across fixed headings: every pound to one heading is a pound not going to another."],
    where: ["مساحة البنود الإجمالية المنشورة: 1717 حبوب، 1735 خضراوات، 1738 فواكه، 1723 محاصيل سكرية، 1720 جذور ودرنات — عنصر 5312.",
            "Area of the published aggregate items: 1717 cereals, 1735 vegetables, 1738 fruit, 1723 sugar crops, 1720 roots and tubers — element 5312."],
    why: ["لأن الأرض ثابتة تقريباً، فأي زيادة في مجموعة بتيجي من مجموعة تانية؛ ومعرفة الاتجاه بتقول إيه اللي الدولة والمزارع بيدفعوا نحوه.",
          "Because land is nearly fixed, a gain for one group comes from another; the direction shows what farmers and policy are pushing toward."]
  },
  run: function () {
    var groups = [["1717", "الحبوب", "Cereals"], ["1735", "الخضراوات", "Vegetables"], ["1738", "الفواكه", "Fruit"],
                  ["1723", "المحاصيل السكرية", "Sugar crops"], ["1720", "الجذور والدرنات", "Roots and tubers"]];
    var rows = [], tot61 = 0, tot24 = 0;
    groups.forEach(function (g) {
      var c = ser(g[0], "5312"); if (!c) return;
      var a = atYear(c, 1961), b = latest(c);
      if (a) tot61 += a.v; if (b) tot24 += b.v;
      rows.push({ ar: g[1], en: g[2], a: a ? a.v : null, b: b ? b.v : null });
    });
    if (!tot61 || !tot24) return miss();
    var tb = rows.map(function (r) {
      return [t(r.ar, r.en), r.a === null ? "—" : pct(r.a / tot61 * 100, 1), r.b === null ? "—" : pct(r.b / tot24 * 100, 1),
        r.a !== null && r.b !== null ? sgn((r.b / tot24 - r.a / tot61) * 100, 1) + " " + t("نقطة", "pts") : "—"];
    });
    var veg = rows.filter(function (r) { return r.ar === "الخضراوات"; })[0];
    return {
      html: tbl([t("المجموعة", "Group"), "1961", "2024", t("الفرق", "Change")], tb) +
        figs([[t("إجمالي المجموعات 2024", "Group total 2024"), fmt(tot24, 0), t("هكتار", "ha"), t("مجموع البنود الخمسة", "sum of the five")]]),
      f: "share(g, y) = area(g, y) / Σ area(the five groups, y)\nΣ 1961 = " + fmt(tot61, 0) + " ha ; Σ 2024 = " + fmt(tot24, 0) + " ha",
      as: t("المقام هو مجموع المجموعات الخمسة المنشورة، مش كل المساحة المحصودة في مصر؛ فيه محاصيل تانية (قطن، أعلاف، زيوت) خارج الجدول. الأنصبة هنا نسبية للخمسة، مش للأرض كلها.",
            "The denominator is the sum of the five published groups, not all harvested area in Egypt; other crops (cotton, fodder, oils) sit outside the table. These shares are relative to the five, not to all land."),
      cn: t("في 2024 الخضراوات خدت " + pct(veg.b / tot24 * 100, 1) + " من أرض المجموعات الخمسة مقابل " + pct(veg.a / tot61 * 100, 1) + " في 1961. " + (veg.b / tot24 > veg.a / tot61 ? "ده معناه إن التوسع الزراعي المصري في العقود الأخيرة كان بيتجه للخضراوات، وده اللي بيغذي التصدير والاستهلاك الحضري." : "ده معناه إن الخضراوات ما خدتش نصيب أكبر، والتوسع راح لمجموعات تانية."),
            "In 2024 vegetables took " + pct(veg.b / tot24 * 100, 1) + " of the five groups' land against " + pct(veg.a / tot61 * 100, 1) + " in 1961. " + (veg.b / tot24 > veg.a / tot61 ? "Egypt's farm expansion in recent decades has been moving toward vegetables, which feed exports and urban demand." : "Vegetables did not gain share; the expansion went to other groups."))
    };
  }
});

/* 78 */
ana({
  sec: "struct",
  t: ["كام محصول ليه أرض معتبرة؟ التنوع بالأرقام", "How many crops hold real land? Diversity in numbers"],
  s: ["عدد المحاصيل اللي مساحتها 10 آلاف هكتار أو أكتر، 1961 و2024", "The number of crops with 10,000 hectares or more, 1961 and 2024"],
  inds: ["P15_5312", "P27_5312", "P56_5312"],
  ex: {
    what: ["بيعد المحاصيل اللي مساحتها فوق حد معين (10 آلاف هكتار) في سنتين، ويقارن العدد والمساحة اللي بيغطوها.",
           "It counts crops above a set threshold (10,000 hectares) in two years and compares both the count and the area they cover."],
    ana: ["زي ما تعد كام منتج في المحل بيبيع بجد، مش كام صنف على الرف.",
          "Like counting how many products a shop actually sells, not how many sit on the shelf."],
    where: ["مساحة كل بند (5312) في 1961 و2024، بدون البنود الإجمالية، والعتبة 10,000 هكتار.",
            "Every item's area (5312) in 1961 and 2024, excluding aggregates, with a 10,000-hectare threshold."],
    why: ["عدد المحاصيل الكبيرة بيقول إن كان فيه بدائل للمزارع ولا لأ؛ لما العدد يقل، المزارع بيفقد خيارات وبيبقى محصور في محصولين أو تلاتة.",
          "The number of sizeable crops says whether farmers have alternatives; when it falls, growers lose options and end up boxed into two or three crops."]
  },
  run: function () {
    function count(y, th) {
      var rows = itemRows("5312", y, { noAgg: true }).filter(function (r) { return r.y === y && r.v >= th; });
      return { n: rows.length, area: sum(rows.map(function (r) { return r.v; })) };
    }
    var a = count(1961, 10000), b = count(2024, 10000);
    var all61 = itemRows("5312", 1961, { noAgg: true }), all24 = itemRows("5312", 2024, { noAgg: true });
    if (!a.n || !b.n) return miss();
    return {
      html: figs([
        [t("محاصيل فوق 10 آلاف هكتار 1961", "Crops above 10,000 ha 1961"), String(a.n), "", t("من " + all61.length + " بند", "of " + all61.length + " items")],
        [t("محاصيل فوق 10 آلاف هكتار 2024", "Crops above 10,000 ha 2024"), String(b.n), "", t("من " + all24.length + " بند", "of " + all24.length + " items")],
        [t("مساحتهم 1961", "Their area 1961"), fmt(a.area, 0), t("هكتار", "ha"), ""],
        [t("مساحتهم 2024", "Their area 2024"), fmt(b.area, 0), t("هكتار", "ha"), ""]
      ]),
      f: "count(y) = #{items : area(item, y) ≥ 10,000 ha}\n1961: " + a.n + " items covering " + fmt(a.area, 0) + " ha\n2024: " + b.n + " items covering " + fmt(b.area, 0) + " ha",
      as: t("العتبة اختيارية: 10 آلاف هكتار حد صناعي بيفصل المحاصيل اللي ليها وزن في الأرض عن اللي بتزرع في مساحات صغيرة. تغيير العتبة بيغير العدد لكن مش الاتجاه.",
            "The threshold is a choice: 10,000 hectares is an arbitrary line separating crops with real weight on the land from those grown in small plots. Moving it changes the count, not the direction."),
      cn: t("عدد المحاصيل اللي مساحتها فوق 10 آلاف هكتار " + (b.n >= a.n ? "زاد" : "قل") + " من " + a.n + " سنة 1961 لـ" + b.n + " سنة 2024، والمساحة اللي بيغطوها " + (b.area >= a.area ? "زادت" : "قلت") + " من " + fmt(a.area, 0) + " لـ" + fmt(b.area, 0) + " هكتار. " + (b.n < a.n ? "يعني المزارع بقى عنده اختيارات أقل، والقرار الزراعي اتضيق في محاصيل أقل." : "يعني قائمة المحاصيل الكبيرة اتوسعت، وفيه بدائل أكتر للمزارع."),
            "The number of crops above 10,000 hectares " + (b.n >= a.n ? "rose" : "fell") + " from " + a.n + " in 1961 to " + b.n + " in 2024, and the area they cover " + (b.area >= a.area ? "grew" : "shrank") + " from " + fmt(a.area, 0) + " to " + fmt(b.area, 0) + " ha. " + (b.n < a.n ? "Farmers have fewer real options, and cropping decisions are squeezed into fewer crops." : "The list of sizeable crops widened, giving farmers more alternatives."))
    };
  }
});

/* 79 */
ana({
  sec: "struct",
  t: ["متوسط حجم المحصول الواحد: الأرض اتفتتت ولا اتجمعت؟", "Average crop size: did the land fragment or consolidate?"],
  s: ["وسيط مساحة المحصول بين المحاصيل اللي فوق 1000 هكتار، 1961 و2024", "Median crop area among crops above 1,000 hectares, 1961 and 2024"],
  inds: ["P15_5312", "P116_5312", "P403_5312"],
  ex: {
    what: ["بياخد المحاصيل اللي مساحتها فوق 1000 هكتار، ويحسب وسيط مساحتهم في سنتين — الوسيط مش المتوسط، عشان محصول ضخم واحد ما يسيطرش على الرقم.",
           "It takes crops above 1,000 hectares and computes the median area in two years — the median, not the mean, so one huge crop cannot dominate."],
    ana: ["زي ما تقيس حجم الفصول في مدرسة بالوسيط: لو فصل فيه 200 طالب، المتوسط بيبقى مضلل.",
          "Like measuring class sizes by the median: with one class of 200 pupils, the mean misleads."],
    where: ["مساحة كل بند (5312) في 1961 و2024 فوق 1000 هكتار، بدون البنود الإجمالية.",
            "Every item's area (5312) in 1961 and 2024 above 1,000 hectares, excluding aggregates."],
    why: ["لو الوسيط صغير والعدد كبير، يبقى فيه محاصيل كتير صغيرة — وده بيصعّب التخطيط والميكنة والتسويق.",
          "If the median is small while the count is large, many crops are tiny, which complicates planning, mechanisation and marketing."]
  },
  run: function () {
    function med(y) {
      var rows = itemRows("5312", y, { noAgg: true }).filter(function (r) { return r.y === y && r.v >= 1000; });
      return rows.length ? { m: median(rows.map(function (r) { return r.v; })), n: rows.length } : null;
    }
    var a = med(1961), b = med(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("وسيط المساحة 1961", "Median area 1961"), fmt(a.m, 0), t("هكتار", "ha"), a.n + " " + t("محصول", "crops")],
        [t("وسيط المساحة 2024", "Median area 2024"), fmt(b.m, 0), t("هكتار", "ha"), b.n + " " + t("محصول", "crops")],
        [t("التغير", "Change"), pct((b.m - a.m) / a.m * 100, 1), "", ""]
      ]),
      f: "median over items with area ≥ 1,000 ha\n1961: " + fmt(a.m, 0) + " ha (" + a.n + " items)\n2024: " + fmt(b.m, 0) + " ha (" + b.n + " items)",
      as: t("الوسيط بيتأثرش بالقيم الشاذة، لكنه بيتأثر بعدد المحاصيل: لو دخلت محاصيل صغيرة كتير، الوسيط بينزل حتى لو المحاصيل الكبيرة كبرت.",
            "The median is robust to outliers but sensitive to the number of crops: many small crops entering pulls it down even if the big crops grew."),
      cn: t("وسيط مساحة المحصول " + (b.m >= a.m ? "كبر" : "قل") + " من " + fmt(a.m, 0) + " هكتار سنة 1961 إلى " + fmt(b.m, 0) + " سنة 2024، وعدد المحاصيل فوق 1000 هكتار " + (b.n >= a.n ? "زاد" : "قل") + " من " + a.n + " لـ" + b.n + ". " + (b.m < a.m ? "يعني الأرض بقت موزعة على محاصيل أكتر وأصغر، والتركيز في محصول واحد قل." : "يعني المحاصيل نفسها بقت أكبر، والقرار الزراعي اتجمع في مساحات أوسع."),
            "The median crop area " + (b.m >= a.m ? "rose" : "fell") + " from " + fmt(a.m, 0) + " ha in 1961 to " + fmt(b.m, 0) + " in 2024, and the number of crops above 1,000 hectares " + (b.n >= a.n ? "grew" : "fell") + " from " + a.n + " to " + b.n + ". " + (b.m < a.m ? "Land is spread across more, smaller crops, and the grip of any single crop weakened." : "Individual crops became larger, concentrating cropping decisions on bigger blocks."))
    };
  }
});
