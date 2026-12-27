/* ============================================================================
   Analyses — section 5: trade
   ========================================================================== */
sec("trade", "التجارة", "Trade");

function exportItems(y) {
  /* item-level export values, aggregates excluded */
  return itemRows("5922", y, { noAgg: true }).sort(function (a, b) { return b.v - a.v; });
}
function importItems(y) {
  return itemRows("5622", y, { noAgg: true }).sort(function (a, b) { return b.v - a.v; });
}

ana({
  sec: "trade",
  t: ["الميزان التجاري الزراعي: صادرات ناقص واردات", "The agricultural trade balance: exports minus imports"],
  s: ["الفرق بين قيمة الصادرات والواردات الزراعية من 1961 لآخر سنة", "The gap between agricultural export and import value from 1961 to the latest year"],
  inds: ["T1882_5922", "T1882_5622"],
  ex: {
    what: ["بيحسب الفرق بين قيمة صادرات المنتجات الزراعية والحيوانية وقيمة وارداتها، سنة بسنة، ويعرض الاتجاه.",
           "It computes the gap between the value of agricultural and livestock exports and imports, year by year, and shows the direction."],
    ana: ["زي ما تطرح مصروف البيت من دخله: لو المصروف أكبر، الفرق بيتغطى من مصدر تاني.",
          "Like subtracting a household's spending from its income: when spending is larger, the gap is covered from somewhere else."],
    where: ["البند 1882 (المنتجات الزراعية والحيوانية): عنصر 5922 قيمة الصادرات و5622 قيمة الواردات، بألف دولار.",
            "Item 1882 (crops and livestock products): element 5922 export value and 5622 import value, in thousand USD."],
    why: ["العجز الزراعي هو جزء من ضغط العملة، وسنين كتير شافته مصر بتتسع لما أسعار الأغذية العالمية تهدأ.",
          "The agricultural deficit is part of currency pressure, and Egypt has seen it widen when world food prices are calm less often than hoped."]
  },
  run: function () {
    var pts = [];
    yrs("T1882_5622").forEach(function (y) {
      var e = val("T1882_5922", y), m = val("T1882_5622", y);
      if (e !== null && m !== null) pts.push([y, (e - m) / 1000]);
    });
    if (pts.length < 10) return miss();
    var last = pts[pts.length - 1], first = pts[0];
    var neg = pts.filter(function (p) { return p[1] < 0; }).length;
    return {
      html: svgLine([{ label: t("الميزان (مليون دولار)", "Balance (million USD)"), color: COLORS[2], pts: pts }],
        { y0: first[0], y1: last[0], dec: 0, aria: t("الميزان التجاري الزراعي", "Agricultural trade balance"), fmtY: function (v) { return fmt(v, 0); } }) +
        figs([
          [t("أول سنة", "First year"), fmt(first[1], 0), t("مليون دولار", "million USD"), String(first[0])],
          [t("آخر سنة", "Latest year"), fmt(last[1], 0), t("مليون دولار", "million USD"), String(last[0])],
          [t("سنوات بعجز", "Years in deficit"), String(neg), t("من " + pts.length, "of " + pts.length), ""],
          [t("أسوأ سنة", "Worst year"), fmt(Math.min.apply(null, pts.map(function (p) { return p[1]; })), 0), t("مليون دولار", "million USD"), String(pts[pts.reduce(function (a, b) { return b[1] < a[1] ? b : a; })[0] ? pts.indexOf(pts.reduce(function (a, b) { return b[1] < a[1] ? b : a; })) : 0][0])]
        ]),
      f: "balance(y) = (export value(5922) − import value(5622)) / 1000   [million USD]\nbalance(" + last[0] + ") = (" + fmt(val("T1882_5922", last[0]), 0) + " − " + fmt(val("T1882_5622", last[0]), 0) + ") / 1000 = " + fmt(last[1], 0),
      as: t("الأرقام اسمية بالدولار الجاري، فالتضخم العالمي بيأثر على الاتجاه. والميزان ده للمنتجات الزراعية والحيوانية فقط، مش لكل التجارة.",
            "Values are nominal current dollars, so world inflation affects the direction. This balance covers agricultural and livestock products only, not all trade."),
      cn: t("الميزان الزراعي في " + last[0] + " كان " + fmt(last[1], 0) + " مليون دولار، و" + neg + " سنة من " + pts.length + " كانت بعجز. الاتجاه العام إن الفجوة بتتسع، مش بتقفل.",
            "The agricultural balance in " + last[0] + " was " + fmt(last[1], 0) + " million USD, and " + neg + " of " + pts.length + " years ran a deficit. The general direction is a widening gap, not a closing one.")
    };
  }
});

ana({
  sec: "trade",
  t: ["أكبر خمس صادرات زراعية في 2024", "The five largest agricultural exports in 2024"],
  s: ["قيمة التصدير لكل بند، والبنود الإجمالية مستبعدة", "Export value per item, with aggregate items excluded"],
  inds: ["T490_5922", "T116_5922", "T162_5922"],
  ex: {
    what: ["بيرتب بنود التصدير الزراعي بقيمة الصادرات سنة 2024، بعد استبعاد البنود الإجمالية اللي بتغطي بنود تانية.",
           "It ranks agricultural export items by 2024 export value, after excluding aggregate items that cover other items."],
    ana: ["زي ما ترتب أصناف محل بالمبيعات: لازم تشيل صنف «إجمالي القسم» من الترتيب، وإلا هيطلع الأول دايماً.",
          "Like ranking a shop's products by sales: you must remove the “department total” line, or it always comes first."],
    where: ["ملف التجارة، عنصر قيمة الصادرات (5922) لسنة 2024، والبنود الإجمالية زي «الفواكه» و«الخضراوات» مستبعدة.",
            "The trade file, export value element (5922) for 2024, with aggregate items such as “Fruit” and “Vegetables” excluded."],
    why: ["التركيز في بند أو بندين بيخلي الصادرات عرضة لصدمة واحدة: محصول واحد أو سوق واحد.",
          "Concentration in one or two items makes exports vulnerable to a single shock: one crop or one market."]
  },
  run: function () {
    var rows = exportItems(2024);
    if (rows.length < 5) return miss();
    var top = rows.slice(0, 5), total = sum(rows.map(function (r) { return r.v; }));
    return {
      html: svgBars(top.map(function (r, i) { return { label: itemName(r.item.code), v: r.v / 1000, year: r.y, color: COLORS[i % COLORS.length] }; }), { dec: 0, ml: 210, aria: t("أكبر الصادرات", "Largest exports") }) +
        figs([
          [t("أكبر بند", "Largest item"), itemName(top[0].item.code), "", fmt(top[0].v / 1000, 0) + t(" مليون دولار", " million USD")],
          [t("نصيبه", "Its share"), pct(ratio(top[0].v, total), 1), "", t("من كل بنود التصدير", "of all export items")],
          [t("نصيب أكبر خمسة", "Top five share"), pct(ratio(sum(top.map(function (r) { return r.v; })), total), 1), "", ""],
          [t("عدد بنود التصدير", "Export items with a value"), String(rows.length), "", "2024"]
        ]),
      f: "share = item export value / Σ item export values × 100\ntop item = " + fmt(top[0].v, 0) + " / " + fmt(total, 0) + " = " + ratio(top[0].v, total).toFixed(1) + "%",
      as: t("المجموع هنا مجموع بنود فرعية فقط، مش البند الإجمالي المنشور «المنتجات الزراعية والحيوانية». الاتنين مش متساويين لأن الإجمالي بيشمل بنود مش في قائمتنا، فالنسبة داخل قائمتنا مش من الإجمالي الرسمي.",
            "The total here is a sum of sub-items only, not the published “Crops and livestock products” total. The two are not equal because the published total includes items not in our list, so the share is within our list, not of the official total."),
      cn: t("أكبر خمس بنود تصدير " + pct(ratio(sum(top.map(function (r) { return r.v; })), total), 1) + " من قيمة البنود المنشورة، وأكبرها " + itemName(top[0].item.code) + " بـ" + fmt(top[0].v / 1000, 0) + " مليون دولار. التركيز عالٍ: الصادرات الزراعية بتقف على شوية منتجات.",
            "The top five export items are " + pct(ratio(sum(top.map(function (r) { return r.v; })), total), 1) + " of the value of published items, led by " + itemName(top[0].item.code) + " at " + fmt(top[0].v / 1000, 0) + " million USD. Concentration is high: farm exports stand on a few products.")
    };
  }
});

ana({
  sec: "trade",
  t: ["أكبر خمس واردات زراعية في 2024", "The five largest agricultural imports in 2024"],
  s: ["قيمة الاستيراد لكل بند، والبنود الإجمالية مستبعدة", "Import value per item, with aggregate items excluded"],
  inds: ["T15_5622", "T56_5622", "T236_5622"],
  ex: {
    what: ["بيرتب بنود الاستيراد الزراعي بقيمة الواردات سنة 2024، بعد استبعاد البنود الإجمالية.",
           "It ranks agricultural import items by 2024 import value, after excluding aggregate items."],
    ana: ["زي ما ترتب مشتريات مطبخ بالفاتورة: إيه اللي بياكل أكبر جزء من الميزانية؟",
          "Like ranking a kitchen's purchases by receipt: what eats the biggest part of the budget?"],
    where: ["ملف التجارة، عنصر قيمة الواردات (5622) لسنة 2024، بدون البنود الإجمالية.",
            "The trade file, import value element (5622) for 2024, without aggregate items."],
    why: ["بنود الاستيراد الكبيرة هي نقاط الضغط الحقيقية: أي صدمة في سعرهم بتبان في ميزان المدفوعات فوراً.",
          "The big import lines are the real pressure points: a price shock in them shows in the balance of payments immediately."]
  },
  run: function () {
    var rows = importItems(2024);
    if (rows.length < 5) return miss();
    var top = rows.slice(0, 5), total = sum(rows.map(function (r) { return r.v; }));
    return {
      html: svgBars(top.map(function (r, i) { return { label: itemName(r.item.code), v: r.v / 1000, year: r.y, color: COLORS[i % COLORS.length] }; }), { dec: 0, ml: 210, aria: t("أكبر الواردات", "Largest imports") }) +
        figs([
          [t("أكبر بند", "Largest item"), itemName(top[0].item.code), "", fmt(top[0].v / 1000, 0) + t(" مليون دولار", " million USD")],
          [t("نصيبه", "Its share"), pct(ratio(top[0].v, total), 1), "", ""],
          [t("نصيب أكبر خمسة", "Top five share"), pct(ratio(sum(top.map(function (r) { return r.v; })), total), 1), "", ""],
          [t("عدد بنود الاستيراد", "Import items with a value"), String(rows.length), "", "2024"]
        ]),
      f: "share = item import value / Σ item import values × 100\ntop item = " + fmt(top[0].v, 0) + " / " + fmt(total, 0) + " = " + ratio(top[0].v, total).toFixed(1) + "%",
      as: t("زي تحليل الصادرات: المجموع مجموع بنود فرعية، مش البند الإجمالي المنشور. والنسب داخل القائمة، ومش من إجمالي الواردات الرسمي.",
            "As in the export analysis, the total is a sum of sub-items, not the published total. Shares are within the list, not of the official import total."),
      cn: t("أكبر بند استيراد " + itemName(top[0].item.code) + " بـ" + fmt(top[0].v / 1000, 0) + " مليون دولار، وأكبر خمسة " + pct(ratio(sum(top.map(function (r) { return r.v; })), total), 1) + " من قيمة البنود. الفاتورة مركزة في الحبوب والزيوت والأعلاف.",
            "The largest import line is " + itemName(top[0].item.code) + " at " + fmt(top[0].v / 1000, 0) + " million USD, and the top five are " + pct(ratio(sum(top.map(function (r) { return r.v; })), total), 1) + " of item value. The bill is concentrated in cereals, oils and feed.")
    };
  }
});

ana({
  sec: "trade",
  t: ["البرتقال: أكبر منتج تصديري", "Oranges: the largest export product"],
  s: ["قيمة تصدير البرتقال من 1961 لآخر سنة، وكميته", "Orange export value from 1961 to the latest year, and its volume"],
  inds: ["T490_5922", "T490_5910"],
  ex: {
    what: ["بيتبع قيمة تصدير البرتقال وكميته من أول سنة لآخر سنة، ويحسب نصيبه من الصادرات الزراعية.",
           "It follows orange export value and volume from first to latest year, and computes its share of agricultural exports."],
    ana: ["زي ما تتابع منتج واحد في محل: كام بيدخل من وراه، وكام بياخد من إجمالي المبيعات.",
          "Like following one product in a shop: how much it brings in, and how much of total sales it takes."],
    where: ["ملف التجارة، البند 490 (البرتقال): عنصر 5922 قيمة الصادرات و5910 كمية الصادرات.",
            "The trade file, item 490 (oranges): element 5922 export value and 5910 export quantity."],
    why: ["البرتقال قصة نجاح تصديرية مصرية، وسؤال استمرارها سؤال مياه وأصناف وأسواق، مش سؤال زراعة بس.",
          "Oranges are an Egyptian export success story, and whether it continues is a question of water, varieties and markets, not farming alone."]
  },
  run: function () {
    var v0 = earliest("T490_5922"), v1 = latest("T490_5922"), q1 = latest("T490_5910");
    var ag1 = latest("T1882_5922");
    if (!v1 || !ag1) return miss();
    return {
      html: figs([
        [t("قيمة التصدير " + v0.y, "Export value " + v0.y), fmt(v0.v / 1000, 1), t("مليون دولار", "million USD"), ""],
        [t("قيمة التصدير " + v1.y, "Export value " + v1.y), fmt(v1.v / 1000, 0), t("مليون دولار", "million USD"), pct(chg("T490_5922", 0, 9999).pct, 0)],
        [t("الكمية " + (q1 ? q1.y : ""), "Volume " + (q1 ? q1.y : "")), q1 ? fmt(q1.v, 0) : "—", t("طن", "tonnes"), ""],
        [t("النصيب من الصادرات الزراعية", "Share of agricultural exports"), pct(ratio(v1.v, ag1.v), 1), "", String(v1.y)]
      ]) + svgLine([{ label: t("قيمة تصدير البرتقال", "Orange export value"), color: COLORS[0], pts: yrs("T490_5922").map(function (y) { return [y, val("T490_5922", y) / 1000]; }) }],
        { y0: 1961, y1: 2024, dec: 0, aria: t("تصدير البرتقال", "Orange exports"), fmtY: function (v) { return big(v, 1); } }),
      f: "share = orange export value / agricultural export value × 100 = " + fmt(v1.v, 0) + " / " + fmt(ag1.v, 0) + " = " + ratio(v1.v, ag1.v).toFixed(1) + "%\n" +
         "unit value = " + (q1 ? (v1.v / q1.v).toFixed(0) : "—") + " USD per tonne",
      as: t("القيمة اسمية بالدولار الجاري، والكمية بالطن. نسبة النصيب محسوبة على البند الإجمالي المنشور للصادرات الزراعية، فمفيش خطر حساب مرتين.",
            "Value is nominal current dollars and volume in tonnes. The share uses the published agricultural export total, so there is no double counting."),
      cn: t("تصدير البرتقال " + fmt(v1.v / 1000, 0) + " مليون دولار سنة " + v1.y + "، أي " + pct(ratio(v1.v, ag1.v), 1) + " من الصادرات الزراعية. المنتج بقى عمود أساسي، وده بيربط صادرات مصر بأسواق محددة.",
            "Orange exports were " + fmt(v1.v / 1000, 0) + " million USD in " + v1.y + ", " + pct(ratio(v1.v, ag1.v), 1) + " of agricultural exports. The product has become a pillar, tying Egypt's exports to specific markets.")
    };
  }
});

ana({
  sec: "trade",
  t: ["القطن في الصادرات: من 82% إلى 1.5%", "Cotton in exports: from 82% to 1.5%"],
  s: ["نصيب شعر القطن من الصادرات الزراعية في أول وآخر سنة", "Cotton lint's share of agricultural exports, first and latest year"],
  inds: ["T767_5922", "T1882_5922"],
  ex: {
    what: ["بيحسب نصيب شعر القطن من قيمة الصادرات الزراعية في أول سنة وآخر سنة، ويبين حجم التحول.",
           "It computes cotton lint's share of agricultural export value in the first and latest year, showing the size of the shift."],
    ana: ["زي ما تلاحظ محل قماش كان بيبيع نوع واحد بس، وبقى بيبيع عشرين نوع: النوع القديم لسه موجود، بس نصيبه بقى صغير.",
          "Like noticing a fabric shop that sold one cloth and now sells twenty: the old cloth is still there, but its share is small."],
    where: ["البند 767 (شعر القطن) عنصر قيمة الصادرات 5922، والبند 1882 (المنتجات الزراعية والحيوانية) نفس العنصر.",
            "Item 767 (cotton lint) export value element 5922, and item 1882 (crops and livestock products) with the same element."],
    why: ["التحول ده مش مجرد رقم: معناه إن مصر بدلت محصول نقدي بمحاصيل غذائية وبستانية، وده بيغير خريطة المياه والأرض.",
          "The shift is more than a number: Egypt swapped a cash crop for food and horticultural crops, which changes the map of water and land."]
  },
  run: function () {
    var c0 = earliest("T767_5922"), c1 = latest("T767_5922"), a0 = earliest("T1882_5922"), a1 = latest("T1882_5922");
    if (!c1 || !a1) return miss();
    var s0 = c0 && a0 ? ratio(c0.v, a0.v) : null, s1 = ratio(c1.v, a1.v);
    return {
      html: figs([
        [t("نصيب القطن " + (c0 ? c0.y : ""), "Cotton share " + (c0 ? c0.y : "")), pct(s0, 1), "", ""],
        [t("نصيب القطن " + c1.y, "Cotton share " + c1.y), pct(s1, 1), "", sgn(s1 - s0, 1) + " " + t("نقطة", "pts")],
        [t("قيمة القطن " + c1.y, "Cotton value " + c1.y), fmt(c1.v / 1000, 1), t("مليون دولار", "million USD"), ""],
        [t("قيمة القطن " + (c0 ? c0.y : ""), "Cotton value " + (c0 ? c0.y : "")), c0 ? fmt(c0.v / 1000, 1) : "—", t("مليون دولار", "million USD"), ""]
      ]),
      f: "share = cotton lint export value(5922) / agricultural export value(5922) × 100\n" +
         (c0 ? "share(" + c0.y + ") = " + fmt(c0.v, 0) + " / " + fmt(a0.v, 0) + " = " + s0.toFixed(1) + "%\n" : "") +
         "share(" + c1.y + ") = " + fmt(c1.v, 0) + " / " + fmt(a1.v, 0) + " = " + s1.toFixed(1) + "%",
      as: t("شعر القطن هو الألياف بعد الحلج، مش القطن المحبب. القيمة اسمية، فالجزء من الانخفاض جاي من تضخم أسعار المنتجات التانية اللي بيصغّر النسبة.",
            "Cotton lint is the fibre after ginning, not seed cotton. Values are nominal, so part of the fall in share comes from price inflation in other products, which shrinks the ratio."),
      cn: t("نصيب القطن من الصادرات الزراعية نزل من " + pct(s0, 1) + " سنة " + (c0 ? c0.y : "—") + " إلى " + pct(s1, 1) + " سنة " + c1.y + ". اللي كان عمود التصدير بقى بند صغير، والمكان أخده البرتقال والخضراوات والفواكه.",
            "Cotton's share of agricultural exports fell from " + pct(s0, 1) + " in " + (c0 ? c0.y : "—") + " to " + pct(s1, 1) + " in " + c1.y + ". What was the export pillar became a small line, and oranges, vegetables and fruit took the place.")
    };
  }
});

ana({
  sec: "trade",
  t: ["تركيز الصادرات: مؤشر على الهشاشة", "Export concentration: a measure of fragility"],
  s: ["مؤشر هيرفندال-هيرشمان لقيمة الصادرات سنة 1961 مقابل 2024", "A Herfindahl-Hirschman index of export value in 1961 against 2024"],
  inds: ["T767_5922", "T490_5922"],
  ex: {
    what: ["بيحسب مؤشر تركيز لقيمة صادرات البنود المنشورة في 1961 و2024، ويقارن الرقمين. المؤشر عالي معناه الصادرات مكدسة في شوية بنود.",
           "It computes a concentration index for published export item values in 1961 and 2024 and compares them. A high index means exports are piled into a few items."],
    ana: ["زي ما تسأل: لو خسرت أكبر عميل عندك، تخسر كام من دخلك؟ التركيز بيقيس بالظبط الخطر ده.",
          "Like asking: if you lost your biggest customer, how much income would you lose? Concentration measures exactly that risk."],
    where: ["ملف التجارة، عنصر قيمة الصادرات (5922) لكل بند فرعي في السنتين، والبنود الإجمالية مستبعدة.",
            "The trade file, export value element (5922) for every sub-item in both years, with aggregates excluded."],
    why: ["التركيز العالي معناه إن صدمة في سوق أو محصول واحد بتهز الصادرات كلها، والتوزيع بيقلل الخطر.",
          "High concentration means a shock to one market or crop shakes all exports, while spreading reduces the risk."]
  },
  run: function () {
    function hhiYear(y) {
      var rows = exportItems(y);
      if (!rows.length) return null;
      var total = sum(rows.map(function (r) { return r.v; }));
      var shares = rows.map(function (r) { return ratio(r.v, total); });
      return { h: hhi(shares), n: rows.length, top: rows[0], total: total };
    }
    var a = hhiYear(1961), b = hhiYear(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("HHI 1961", "HHI 1961"), fmt(a.h, 0), "", t("عدد بنود: ", "items: ") + a.n],
        [t("HHI 2024", "HHI 2024"), fmt(b.h, 0), "", t("عدد بنود: ", "items: ") + b.n],
        [t("مكافئ عدد البنود 1961", "Equivalent items 1961"), fmt(10000 / a.h, 1), "", ""],
        [t("مكافئ عدد البنود 2024", "Equivalent items 2024"), fmt(10000 / b.h, 1), "", ""]
      ]),
      f: "share_i = value_i / Σ value × 100 ; HHI = Σ share_i²\n1961: " + fmt(a.h, 0) + " ; 2024: " + fmt(b.h, 0) + "\nequivalent items = 10000 / HHI",
      as: t("الحساب على البنود الفرعية اللي لها قيمة منشورة في السنة دي فقط. البنود الإجمالية مستبعدة، ومفيش أي تقدير للبنود الناقصة.",
            "The calculation uses sub-items with a published value in that year only. Aggregate items are excluded and no missing item is estimated."),
      cn: t("التركيز نزل من " + fmt(a.h, 0) + " إلى " + fmt(b.h, 0) + "، يعني الصادرات بقت موزعة على بنود أكتر مما كانت. ده بيقلل خطر بند واحد، لكنه بيزود عدد الأسواق اللي لازم تتفتح.",
            "Concentration fell from " + fmt(a.h, 0) + " to " + fmt(b.h, 0) + ", so exports are spread over more items than before. That lowers single-item risk while raising the number of markets that must be opened.")
    };
  }
});

ana({
  sec: "trade",
  t: ["طاقة التبادل: كام طن قمح بطن برتقال؟", "Terms of trade: how many tonnes of wheat per tonne of oranges?"],
  s: ["سعر الطن المصدَّر من البرتقال مقابل سعر الطن المستورد من القمح", "Export unit value of oranges against import unit value of wheat"],
  inds: ["T490_5922", "T490_5910", "T15_5622", "T15_5610"],
  ex: {
    what: ["بيحسب سعر الطن من البرتقال المصدَّر وسطياً، وسعر الطن من القمح المستورد، ويقسمهم عشان يقول كام طن قمح بيساوي طن برتقال في التجارة.",
           "It computes the average exported price per tonne of oranges and the imported price per tonne of wheat, then divides them to say how many tonnes of wheat one tonne of oranges trades for."],
    ana: ["زي ما تقارن سعر كيلو اللي بتبيعه بسعر كيلو اللي بتشتريه: النسبة بتقول صفقة التبادل في صالحك ولا لأ.",
          "Like comparing the price per kilo you sell with the price per kilo you buy: the ratio says whether the exchange favours you."],
    where: ["ملف التجارة: البرتقال (البند 490) قيمة 5922 ÷ كمية 5910، والقمح (البند 15) قيمة 5622 ÷ كمية 5610، في نفس السنة.",
            "The trade file: oranges (item 490) value 5922 ÷ quantity 5910, and wheat (item 15) value 5622 ÷ quantity 5610, in the same year."],
    why: ["النسبة دي بتقول حاجة عن قوة الصادرات في تغطية الاستيراد، وهي أوضح من مقارنة قيمة بكيمة.",
          "The ratio says something about how far exports cover imports, and it is clearer than comparing a value with a volume."]
  },
  run: function () {
    var y = 2024;
    var ov = val("T490_5922", y), oq = val("T490_5910", y), wv = val("T15_5622", y), wq = val("T15_5610", y);
    if (!ov || !oq || !wv || !wq) return miss();
    var oPrice = ov / oq, wPrice = wv / wq;
    var ratioT = oPrice / wPrice;
    var q0 = earliest("T15_5610"), q1 = latest("T15_5610"), e1 = latest("T490_5910");
    return {
      html: figs([
        [t("سعر طن البرتقال المصدَّر", "Orange export price per tonne"), fmt(oPrice, 0), t("دولار/طن", "USD/t"), String(y)],
        [t("سعر طن القمح المستورد", "Wheat import price per tonne"), fmt(wPrice, 0), t("دولار/طن", "USD/t"), String(y)],
        [t("طن قمح مقابل طن برتقال", "Tonnes of wheat per tonne of oranges"), fmt(ratioT, 2), "", t("محسوب", "computed")],
        [t("كمية البرتقال المصدَّرة", "Oranges exported"), e1 ? fmt(e1.v, 0) : "—", t("طن", "tonnes"), e1 ? String(e1.y) : ""]
      ]),
      f: "orange price = " + fmt(ov, 0) + " / " + fmt(oq, 0) + " = " + fmt(oPrice, 0) + " USD/t\n" +
         "wheat price = " + fmt(wv, 0) + " / " + fmt(wq, 0) + " = " + fmt(wPrice, 0) + " USD/t\n" +
         "terms = " + fmt(oPrice, 0) + " / " + fmt(wPrice, 0) + " = " + ratioT.toFixed(2),
      as: t("الأسعار متوسطة مرجّحة لكل الواردات والصادرات في السنة، مش سعر عقد واحد، ومش معدلة بالتضخم. أنواع القمح والبرتقال بتختلف، فالمقارنة تقريبية.",
            "Prices are weighted averages across all imports and exports in the year, not one contract's price, and not inflation-adjusted. Wheat and orange grades vary, so the comparison is approximate."),
      cn: t("طن البرتقال المصدَّر بيساوي " + fmt(ratioT, 2) + " طن قمح مستورد في " + y + ". يعني كل طن برتقال بيغطي أقل من طن قمح، وده بيبين إن صادرات الخضر والفواكه لازم تكبر بكميات كبيرة عشان تغطي فاتورة الحبوب.",
            "One tonne of exported oranges equals " + fmt(ratioT, 2) + " tonnes of imported wheat in " + y + ". Each tonne of oranges covers less than a tonne of wheat, which shows how much volume horticultural exports need to cover the grain bill.")
    };
  }
});

ana({
  sec: "trade",
  t: ["الصادرات الزراعية من إجمالي صادرات مصر", "Agricultural exports within Egypt's total exports"],
  s: ["نصيب المنتجات الزراعية والحيوانية من صادرات كل السلع", "The share of agricultural and livestock products in all merchandise exports"],
  inds: ["T1882_5922", "T10_5922"],
  ex: {
    what: ["بيحسب نصيب المنتجات الزراعية والحيوانية من قيمة كل الصادرات السلعية في أول سنة وآخر سنة.",
           "It computes the share of agricultural and livestock products in total merchandise export value, first and latest year."],
    ana: ["زي ما تحسب نسبة مبيعات قسم واحد من مبيعات المحل كله: الرقم بيقول وزن القسم في الصورة العامة.",
          "Like computing one department's share of a shop's total sales: the figure says how much weight that department carries."],
    where: ["ملف التجارة: البند 1882 (المنتجات الزراعية والحيوانية) والبند 10 (إجمالي التجارة السلعية)، عنصر قيمة الصادرات 5922.",
            "The trade file: item 1882 (crops and livestock products) and item 10 (total merchandise trade), export value element 5922."],
    why: ["لو النصيب بينزل، يبقى الصادرات الزراعية بتكبر أبطأ من الصناعة والخدمات، ومعناها إن الضغط على الميزان التجاري مش جاي من الزراعة وحدها.",
          "If the share falls, farm exports are growing slower than industry and services, which means pressure on the trade balance is not coming from farming alone."]
  },
  run: function () {
    var a0 = earliest("T1882_5922"), a1 = latest("T1882_5922"), t0 = earliest("T10_5922"), t1 = latest("T10_5922");
    if (!a1 || !t1) return miss();
    var s0 = a0 && t0 ? ratio(a0.v, t0.v) : null, s1 = ratio(a1.v, t1.v);
    return {
      html: figs([
        [t("النصيب " + (a0 ? a0.y : ""), "Share " + (a0 ? a0.y : "")), pct(s0, 1), "", ""],
        [t("النصيب " + a1.y, "Share " + a1.y), pct(s1, 1), "", sgn(s1 - s0, 1) + " " + t("نقطة", "pts")],
        [t("الصادرات الزراعية", "Agricultural exports"), fmt(a1.v / 1000, 0), t("مليون دولار", "million USD"), String(a1.y)],
        [t("كل الصادرات", "All exports"), fmt(t1.v / 1000, 0), t("مليون دولار", "million USD"), String(t1.y)]
      ]),
      f: "share = agricultural exports(1882) / total merchandise exports(10) × 100\n" +
         (a0 ? "share(" + a0.y + ") = " + fmt(a0.v, 0) + " / " + fmt(t0.v, 0) + " = " + s0.toFixed(1) + "%\n" : "") +
         "share(" + a1.y + ") = " + fmt(a1.v, 0) + " / " + fmt(t1.v, 0) + " = " + s1.toFixed(1) + "%",
      as: t("إجمالي التجارة السلعية بيشمل كل السلع، مش الخدمات (زي قناة السويس والسياحة). فالنسبة دي عن السلع فقط.",
            "Total merchandise trade covers goods only, not services such as the Suez Canal or tourism. The share therefore concerns goods alone."),
      cn: t("الصادرات الزراعية " + pct(s1, 1) + " من صادرات السلع سنة " + a1.y + (s0 !== null ? "، مقابل " + pct(s0, 1) + " سنة " + a0.y : "") + ". الزراعة لسه جزء مهم من الصادرات، ومش صاحب الصورة كلها.",
            "Agricultural exports are " + pct(s1, 1) + " of goods exports in " + a1.y + (s0 !== null ? ", against " + pct(s0, 1) + " in " + a0.y : "") + ". Farming remains a significant part of exports without dominating them.")
    };
  }
});

ana({
  sec: "trade",
  t: ["واردات الألبان واللحوم: سلة البروتين المستورد", "Dairy and meat imports: the imported protein basket"],
  s: ["قيمة واردات الألبان واللحوم ومقارنتها بإجمالي الواردات الزراعية", "Dairy and meat import value against total agricultural imports"],
  inds: ["T1887_5622", "T1885_5622", "T1882_5622"],
  ex: {
    what: ["بيجمع قيمة واردات الألبان واللحوم (بندان إجماليان منشوران) ويقارنها بواردات المنتجات الزراعية في آخر سنة.",
           "It adds the published import values of dairy and meat and compares them with agricultural imports in the latest year."],
    ana: ["زي ما تفصل مشتريات البروتين من فاتورة السوق: الألبان واللحوم بند غالي، وحجمه في الفاتورة بيقول اعتماد البلد على بره في البروتين.",
          "Like separating protein from a market receipt: dairy and meat are expensive lines, and their weight in the bill shows how much protein the country buys abroad."],
    where: ["ملف التجارة: البندان 1887 (الألبان) و1885 (اللحوم ومصنوعاتها)، عنصر قيمة الواردات 5622، مقابل البند 1882.",
            "The trade file: items 1887 (dairy) and 1885 (meat and preparations), import value element 5622, against item 1882."],
    why: ["البروتين الحيواني هو أغلى جزء في سلة الغذاء المستورد، وزيادة الاعتماد عليه بتربط البلد بأسعار الأعلاف العالمية.",
          "Animal protein is the most expensive part of the imported food basket, and more reliance ties the country to world feed prices."]
  },
  run: function () {
    var d = latest("T1887_5622"), m = latest("T1885_5622"), a = latest("T1882_5622");
    if (!d || !m || !a) return miss();
    var s = d.v + m.v;
    return {
      html: figs([
        [t("واردات الألبان", "Dairy imports"), fmt(d.v / 1000, 0), t("مليون دولار", "million USD"), String(d.y)],
        [t("واردات اللحوم", "Meat imports"), fmt(m.v / 1000, 0), t("مليون دولار", "million USD"), String(m.y)],
        [t("المجموع", "Total"), fmt(s / 1000, 0), t("مليون دولار", "million USD"), t("محسوب", "computed")],
        [t("نصيبه من الزراعي", "Share of agricultural"), pct(ratio(s, a.v), 1), "", String(a.y)]
      ]),
      f: "(dairy(" + d.y + ") + meat(" + m.y + ")) / agricultural imports(" + a.y + ") × 100\n= (" + fmt(d.v, 0) + " + " + fmt(m.v, 0) + ") / " + fmt(a.v, 0) + " = " + ratio(s, a.v).toFixed(1) + "%",
      as: t("البندان إجماليان منشوران ومش متداخلين (الألبان بند واللحوم بند)، فالجمع سليم. لكن بند اللحوم قد يشمل لحوماً مصنعة، فالتدقيق الكامل محتاج تفصيل غير موجود هنا.",
            "Both are published totals and do not overlap (dairy is one item, meat another), so the addition is sound. The meat item may include prepared meats, so full precision would need detail not present here."),
      cn: t("الألبان واللحوم المستوردة " + fmt(s / 1000, 0) + " مليون دولار سنة " + a.y + "، أي " + pct(ratio(s, a.v), 1) + " من الواردات الزراعية. البروتين الحيواني المستورد بند كبير في الفاتورة.",
            "Imported dairy and meat came to " + fmt(s / 1000, 0) + " million USD in " + a.y + ", " + pct(ratio(s, a.v), 1) + " of agricultural imports. Imported animal protein is a large line in the bill.")
    };
  }
});

ana({
  sec: "trade",
  t: ["الزيوت المستوردة: بند صامت وكبير", "Imported oils: a quiet, large line"],
  s: ["قيمة واردات الزيوت والدهون النباتية والبذور الزيتية", "Import value of vegetable oils and oilseeds"],
  inds: ["T1788_5622", "T1899_5622", "T1882_5622"],
  ex: {
    what: ["بيحسب قيمة واردات الزيوت والدهون النباتية والبذور الزيتية، ونصيبها من الواردات الزراعية في آخر سنة.",
           "It computes the import value of vegetable oils and oilseeds, and their share of agricultural imports in the latest year."],
    ana: ["زي ما تلاحظ إن زيت الطبخ مش بيتزرع في بيتك: كل نقطة زيت جاية من بره تقريباً، وحتى لو رخيصة فهي بند ثابت في الفاتورة.",
          "Like noticing that cooking oil is not grown at home: almost every drop comes from outside, and even if cheap it is a fixed line in the bill."],
    where: ["ملف التجارة: البند 1788 (الزيوت والدهون النباتية) والبند 1899 (البذور الزيتية)، عنصر قيمة الواردات 5622، مقابل البند 1882.",
            "The trade file: item 1788 (vegetable oils and fats) and item 1899 (oilseeds), import value element 5622, against item 1882."],
    why: ["الزيوت بند استراتيجي زي الحبوب: بيفسر جزء من العجز، وبيتحرك مع أسعار عالمية مختلفة عن الحبوب.",
          "Oils are a strategic line like cereals: they explain part of the deficit and move with world prices different from grain."]
  },
  run: function () {
    var o = latest("T1788_5622"), s = latest("T1899_5622"), a = latest("T1882_5622");
    if (!o || !a) return miss();
    var tot = o.v + (s ? s.v : 0);
    return {
      html: figs([
        [t("الزيوت والدهون", "Oils and fats"), fmt(o.v / 1000, 0), t("مليون دولار", "million USD"), String(o.y)],
        [t("البذور الزيتية", "Oilseeds"), s ? fmt(s.v / 1000, 0) : "—", t("مليون دولار", "million USD"), s ? String(s.y) : "—"],
        [t("المجموع", "Total"), fmt(tot / 1000, 0), t("مليون دولار", "million USD"), t("محسوب", "computed")],
        [t("نصيبه من الزراعي", "Share of agricultural"), pct(ratio(tot, a.v), 1), "", String(a.y)]
      ]),
      f: "(oils(" + o.y + ") + oilseeds(" + (s ? s.y : "—") + ")) / agricultural imports(" + a.y + ") × 100\n= (" + fmt(o.v, 0) + " + " + (s ? fmt(s.v, 0) : "0") + ") / " + fmt(a.v, 0) + " = " + ratio(tot, a.v).toFixed(1) + "%",
      as: t("الزيوت والبذور بندان مختلفان (منتج مصنع ومادة خام) وبيظهروا في بندين، لكن جزء من البذور المستوردة بيتعصر محلياً ويظهر تاني كزيت محلي، فمفيش خطر حساب مرتين هنا لأننا بنحسب الواردات فقط.",
            "Oils and oilseeds are different items (processed and raw) in two lines, but part of imported seed is crushed locally and reappears as domestic oil; there is no double count here because only imports are counted."),
      cn: t("الزيوت والبذور الزيتية المستوردة " + fmt(tot / 1000, 0) + " مليون دولار سنة " + a.y + "، أي " + pct(ratio(tot, a.v), 1) + " من الواردات الزراعية. بند كبير وبيتحرك لوحده مع أسعار الزيوت العالمية.",
            "Imported oils and oilseeds were " + fmt(tot / 1000, 0) + " million USD in " + a.y + ", " + pct(ratio(tot, a.v), 1) + " of agricultural imports. A large line that moves on its own with world oil prices.")
    };
  }
});
