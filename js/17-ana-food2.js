/* Part 10: land swaps and yield convergence — added in v2 */
sec("swap", "تبادل الأرض وتقارب الإنتاجية", "Land swaps and yield convergence");

/* 98 */
ana({
  sec: "swap",
  t: ["الأرض اللي خرجت من القطن: راحت فين؟", "The land that left cotton: where did it go?"],
  s: ["مساحة القطن المفقودة مقابل المساحة المكتسبة في الخضراوات والفواكه وبنجر السكر، 1961–2024", "Cotton's lost area against the area gained by vegetables, fruit and sugar beet, 1961–2024"],
  inds: ["P328_5312", "P1735_5312", "P1738_5312", "P157_5312"],
  ex: {
    what: ["بيحسب كام هكتار خرج من القطن وكام هكتار دخل في ثلاث مجموعات، ويقارن الحجمين.",
           "It computes how many hectares left cotton and how many entered three groups, then compares the two sizes."],
    ana: ["زي ما تتبع أوضة اتقفلت في بيت وثلاث أوض اتفتحت: نفس المساحة تقريباً، توزيع مختلف.",
          "Like following one room closing in a house while three open: roughly the same space, a different layout."],
    where: ["مساحة البند 328 (قطن) والبند 157 (بنجر السكر) والبنود الإجمالية 1735 (خضراوات) و1738 (فواكه) — عنصر 5312.",
            "Area of item 328 (cotton), item 157 (sugar beet) and the aggregate items 1735 (vegetables) and 1738 (fruit) — element 5312."],
    why: ["لو الأرض اللي خرجت من القطن دخلت في محاصيل بستانية، يبقى التحول كان قرار ربح مش قرار أرض جديدة؛ وده يفسر نمو الصادرات البستانية.",
          "If cotton's land went into horticulture, the shift was a profit decision rather than new land, which explains the growth of horticultural exports."]
  },
  run: function () {
    var c0 = atYear("P328_5312", 1961), c1 = latest("P328_5312");
    var v0 = atYear("P1735_5312", 1961), v1 = latest("P1735_5312");
    var f0 = atYear("P1738_5312", 1961), f1 = latest("P1738_5312");
    var b0 = atYear("P157_5312", 1961), b1 = latest("P157_5312");
    if (!c0 || !c1 || !v0 || !v1) return miss();
    var lost = c0.v - c1.v, gained = (v1.v - v0.v) + (f1.v - f0.v) + (b1.v - b0.v);
    return {
      html: figs([
        [t("مساحة القطن 1961", "Cotton area 1961"), fmt(c0.v, 0), t("هكتار", "ha"), ""],
        [t("مساحة القطن 2024", "Cotton area 2024"), fmt(c1.v, 0), t("هكتار", "ha"), ""],
        [t("الأرض المفقودة", "Area lost"), fmt(lost, 0), t("هكتار", "ha"), ""],
        [t("المكتسبة في الثلاثة", "Gained in the three"), fmt(gained, 0), t("هكتار", "ha"), pct(gained / lost * 100, 0) + " " + t("من المفقود", "of the loss")],
        [t("خضراوات", "Vegetables"), fmt(v1.v - v0.v, 0), t("هكتار", "ha"), ""],
        [t("فواكه", "Fruit"), fmt(f1.v - f0.v, 0), t("هكتار", "ha"), ""],
        [t("بنجر السكر", "Sugar beet"), fmt(b1.v - b0.v, 0), t("هكتار", "ha"), ""]
      ]),
      f: "lost = area(cotton, 1961) − area(cotton, 2024) = " + fmt(c0.v, 0) + " − " + fmt(c1.v, 0) + " = " + fmt(lost, 0) + " ha\n" +
         "gained = Δveg + Δfruit + Δbeet = " + fmt(v1.v - v0.v, 0) + " + " + fmt(f1.v - f0.v, 0) + " + " + fmt(b1.v - b0.v, 0) + " = " + fmt(gained, 0) + " ha",
      as: t("الأرقام مقارنة بين سنتين، ومش تتبع سنة بسنة: ممكن يكون فيه محاصيل تانية خدت الأرض (أعلاف، أرز، زيوت) أو الأرض نفسها خرجت من الزراعة. النسبة بتوضح الحجم مش المصدر الوحيد.",
            "The figures compare two years rather than tracking year by year: other crops (fodder, rice, oils) may have taken the land, or the land itself may have left farming. The ratio shows scale, not the only source."),
      cn: t("الأرض اللي خرجت من القطن (" + fmt(lost, 0) + " هكتار) بتساوي " + pct(gained / lost * 100, 0) + " من اللي دخل في الخضراوات والفواكه والبنجر. " + (gained / lost > 0.8 ? "ده معناه إن التحول كان تبديل محصول بمحصول على نفس الأرض تقريباً، مش توسع زراعي جديد." : "ده معناه إن جزء كبير من أرض القطن ما دخلش في المحاصيل الثلاثة دي، فراح لمحاصيل تانية أو خرج من الزراعة."),
            "The land that left cotton (" + fmt(lost, 0) + " ha) equals " + pct(gained / lost * 100, 0) + " of what entered vegetables, fruit and beet. " + (gained / lost > 0.8 ? "The shift was a crop-for-crop swap on roughly the same land, not new farm expansion." : "A large part of cotton's land did not go into those three groups; it went to other crops or left farming."))
    };
  }
});

/* 99 */
ana({
  sec: "swap",
  t: ["الذرة: الإنتاج المحلي مقابل المستورد", "Maize: domestic output against imports"],
  s: ["نصيب الإنتاج المحلي من الذرة المتاحة، 1990 و2024", "The domestic share of available maize, 1990 and 2024"],
  inds: ["P56_5510", "T56_5610"],
  ex: {
    what: ["بيقسم إنتاج الذرة المحلي على مجموع الإنتاج والواردات في سنتين.",
           "It divides domestic maize output by output plus imports in two years."],
    ana: ["زي ما تحسب نسبة العلف اللي بتصنعه في مزرعتك مقابل اللي بتشتريه.",
          "Like the share of feed you grow on the farm versus what you buy."],
    where: ["إنتاج الذرة (بند 56، عنصر 5510) ووارداتها بالكمية (عنصر 5610).",
            "Maize output (item 56, element 5510) and maize imports by quantity (element 5610)."],
    why: ["الذرة هي علف الدواجن والألبان؛ نصيب الاستيراد فيها بيقول إن كان التوسع في الثروة الحيوانية مبني على إنتاج محلي ولا على استيراد.",
          "Maize is poultry and dairy feed; its import share shows whether livestock growth rests on local output or on imports."]
  },
  run: function () {
    function one(y) {
      var p = atYear("P56_5510", y), m = atYear("T56_5610", y);
      if (!p || !m) return null;
      return { y: y, p: p.v, m: m.v, s: p.v / (p.v + m.v) * 100 };
    }
    var a = one(1990), b = one(2024);
    if (!b) return miss();
    return {
      html: figs([
        [t("إنتاج 2024", "Output 2024"), fmt(b.p, 0), t("طن", "tonnes"), ""],
        [t("واردات 2024", "Imports 2024"), fmt(b.m, 0), t("طن", "tonnes"), ""],
        [t("نصيب المحلي 2024", "Domestic share 2024"), pct(b.s, 1), "", ""],
        [t("نصيب المحلي 1990", "Domestic share 1990"), a ? pct(a.s, 1) : "—", "", ""]
      ]),
      f: "share(y) = production(y) / (production(y) + imports(y))\n2024 = " + fmt(b.p, 0) + " / (" + fmt(b.p, 0) + " + " + fmt(b.m, 0) + ") = " + b.s.toFixed(1) + "%",
      as: t("المقام إمداد ظاهري بدون خصم الصادرات ولا المخزون؛ والذرة المستوردة قد تُستخدم في العلف أو في التصنيع، والملف مش بيفصل.",
            "The denominator is apparent supply without deducting exports or stocks; imported maize may go to feed or processing, and the file does not separate them."),
      cn: t("الإنتاج المحلي بيغطي " + pct(b.s, 1) + " من الذرة المتاحة سنة 2024" + (a ? "، مقابل " + pct(a.s, 1) + " سنة 1990" : "") + ". " + (b.s < 60 ? "ده معناه إن قطاع الدواجن والألبان بقى معتمد على الذرة المستوردة، وسعره المحلي مربوط بالسوق العالمي." : "ده معناه إن الذرة المحلية هي الأساس، والاستيراد مكمّل."),
            "Domestic output covers " + pct(b.s, 1) + " of available maize in 2024" + (a ? ", against " + pct(a.s, 1) + " in 1990" : "") + ". " + (b.s < 60 ? "Poultry and dairy now lean on imported maize, tying local prices to the world market." : "Local maize is the base and imports top it up."))
    };
  }
});

/* 100 */
ana({
  sec: "swap",
  t: ["فجوة الإنتاجية بين أفضل محصول والمتوسط", "The yield gap between the best crop and the median"],
  s: ["أعلى إنتاجية محصول مقابل وسيط إنتاجية المحاصيل في 2024", "The highest crop yield against the median crop yield in 2024"],
  inds: ["P15_5412", "P388_5412", "P156_5412"],
  ex: {
    what: ["بيرتب إنتاجية كل المحاصيل في 2024، ويقارن أعلى رقم بالوسيط، ويطلع الفجوة كنسبة.",
           "It ranks every crop's yield in 2024, compares the highest with the median, and expresses the gap as a share."],
    ana: ["زي ما تقارن أفضل طالب في الفصل بمتوسط الفصل: الفرق بيقول إن كان فيه مجال للباقي يتحسن.",
          "Like comparing the best pupil with the class average: the gap shows how much room the rest has."],
    where: ["إنتاجية كل بند (عنصر 5412) في 2024، بدون البنود الإجمالية، من ملف الإنتاج.",
            "Every item's yield (element 5412) in 2024, excluding aggregates, from the production file."],
    why: ["لو الفجوة كبيرة، يبقى جزء من الأرض بيطلع أقل بكتير من قدرته، ونقل أفضل ممارسة بيبقى أرخص من توسيع الأرض.",
          "A wide gap means part of the land produces far below its potential, and moving best practice is cheaper than expanding land."]
  },
  run: function () {
    var rows = itemRows("5412", 2024, { noAgg: true }).filter(function (r) { return r.y === 2024 && r.v > 0; });
    if (rows.length < 10) return miss();
    rows.sort(function (a, b) { return b.v - a.v; });
    var top = rows[0], med = median(rows.map(function (r) { return r.v; }));
    return {
      html: figs([
        [t("أعلى إنتاجية", "Highest yield"), fmt(top.v, 0), t("كجم/هكتار", "kg/ha"), esc(itemName(top.item.code))],
        [t("وسيط الإنتاجية", "Median yield"), fmt(med, 0), t("كجم/هكتار", "kg/ha"), rows.length + " " + t("محصول", "crops")],
        [t("الفجوة", "Gap"), fmt(top.v / med, 2), "×", pct((top.v - med) / med * 100, 0) + " " + t("أعلى", "higher")],
        [t("أدنى إنتاجية", "Lowest yield"), fmt(rows[rows.length - 1].v, 0), t("كجم/هكتار", "kg/ha"), esc(itemName(rows[rows.length - 1].item.code))]
      ]),
      f: "gap = max(yield) / median(yield)\ngap = " + fmt(top.v, 0) + " / " + fmt(med, 0) + " = " + (top.v / med).toFixed(2) + "×",
      as: t("المقارنة بين محاصيل مختلفة في الطبيعة والدورة والموسم، فالفجوة مش كلها قابلة للإغلاق: محصول زي قصب السكر أو البنجر بيرجع وزن كبير لكل هكتار بطبيعته.",
            "The comparison spans crops with different biology, cycles and seasons, so not all of the gap can be closed: sugar cane or beet return a large weight per hectare by nature."),
      cn: t("أعلى محصول إنتاجية في 2024 هو " + itemName(top.item.code) + " بـ" + fmt(top.v, 0) + " كجم/هكتار، وهو " + fmt(top.v / med, 2) + "× وسيط المحاصيل (" + fmt(med, 0) + "). " + "الفجوة دي بتقول إن فيه أرض بتطلع جزء صغير من قدرتها، ونقل التقنية للمحاصيل المتوسطة بيبقى أرخص من إضافة هكتارات جديدة.",
            "The highest-yielding crop in 2024 is " + itemName(top.item.code) + " at " + fmt(top.v, 0) + " kg/ha, " + fmt(top.v / med, 2) + "× the median crop (" + fmt(med, 0) + "). The gap shows some land returns only a fraction of its potential, and moving technology to the middle of the pack is cheaper than adding hectares.")
    };
  }
});
