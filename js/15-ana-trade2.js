/* Part 8: trade and dependence — added in v2 */
sec("dep", "الاعتماد والتجارة", "Dependence and trade");

/* 80 */
ana({
  sec: "dep",
  t: ["نصيب الواردات من إمداد القمح: 1961 و1990 و2024", "The import share of wheat supply: 1961, 1990, 2024"],
  s: ["الواردات ÷ (الإنتاج + الواردات)، بثلاث سنوات على مسار ستين سنة", "Imports ÷ (production + imports), at three points on a sixty-year path"],
  inds: ["P15_5510", "T15_5610"],
  ex: {
    what: ["بيحسب نسبة الواردات من إجمالي القمح المتاح (إنتاج محلي + واردات) في ثلاث سنوات، ويقارن.",
           "It computes imports as a share of total wheat available (domestic output plus imports) in three years and compares."],
    ana: ["زي ما تحسب نسبة الأكل اللي بتشتريه من برة مقابل اللي بتطبخه في البيت.",
          "Like working out the share of your food you buy in versus cook at home."],
    where: ["إنتاج القمح (بند 15، عنصر 5510) وواردات القمح بالكمية (بند 15، عنصر 5610)، من ملفي الإنتاج والتجارة.",
            "Wheat production (item 15, element 5510) and wheat imports by quantity (item 15, element 5610), from the production and trade files."],
    why: ["نسبة الواردات هي مقياس الاعتماد الفعلي: رقم الواردات لوحده مالوش معنى من غير ما تعرف حجم الاستهلاك اللي بيغطيه.",
          "The import share measures real dependence: the import figure alone means nothing without the size of consumption it covers."]
  },
  run: function () {
    function one(y) {
      var p = atYear("P15_5510", y), m = atYear("T15_5610", y);
      if (!p || !m) return null;
      return { y: y, p: p.v, m: m.v, sh: m.v / (p.v + m.v) * 100 };
    }
    var a = one(1961), b = one(1990), c = one(2024);
    if (!a || !c) return miss();
    return {
      html: figs([
        [t("1961", "1961"), pct(a.sh, 1), "", fmt(a.m, 0) + " / " + fmt(a.p + a.m, 0) + " " + t("طن", "t")],
        [t("1990", "1990"), b ? pct(b.sh, 1) : "—", "", b ? fmt(b.m, 0) + " / " + fmt(b.p + b.m, 0) + " " + t("طن", "t") : ""],
        [t("2024", "2024"), pct(c.sh, 1), "", fmt(c.m, 0) + " / " + fmt(c.p + c.m, 0) + " " + t("طن", "t")],
        [t("التغير 1961→2024", "Change 1961→2024"), sgn(c.sh - a.sh, 1) + " " + t("نقطة", "pts"), "", ""]
      ]),
      f: "import share(y) = imports(y) / (production(y) + imports(y))\n1961: " + fmt(a.m, 0) + " / (" + fmt(a.p, 0) + " + " + fmt(a.m, 0) + ") = " + a.sh.toFixed(1) + "%\n" +
         "2024: " + fmt(c.m, 0) + " / (" + fmt(c.p, 0) + " + " + fmt(c.m, 0) + ") = " + c.sh.toFixed(1) + "%",
      as: t("المقام «إمداد ظاهري» = إنتاج + واردات، بدون خصم الصادرات ولا التغير في المخزون، لأن الفاو مش بتنشر استهلاك ولا مخزون كامل لمصر في الملفين دول. النسبة أقل شوية من الاعتماد الحقيقي لو فيه صادرات قمح.",
            "The denominator is apparent supply: production plus imports, without subtracting exports or stock changes, because FAO publishes neither consumption nor full stocks for Egypt in these two files. The share is slightly below true dependence if any wheat is re-exported."),
      cn: t("الاعتماد على الواردات " + (c.sh > a.sh ? "زاد" : "قل") + " من " + pct(a.sh, 1) + " سنة 1961 إلى " + pct(c.sh, 1) + " سنة 2024" + (b ? " (وكان " + pct(b.sh, 1) + " سنة 1990)" : "") + ". يعني " + pct(c.sh, 1) + " من كل طن قمح متاح في مصر جاي من برة، وده رقم بيحدد حساسية السعر المحلي لسعر الاستيراد.",
            "Dependence on imports " + (c.sh > a.sh ? "rose" : "fell") + " from " + pct(a.sh, 1) + " in 1961 to " + pct(c.sh, 1) + " in 2024" + (b ? " (it was " + pct(b.sh, 1) + " in 1990)" : "") + ". That means " + pct(c.sh, 1) + " of every tonne of wheat available in Egypt comes from abroad, a figure that sets how far the local price tracks the import price.")
    };
  }
});

/* 81 */
ana({
  sec: "dep",
  t: ["فاتورة الحبوب من الواردات الزراعية: 1961 و2024", "The cereal bill inside agricultural imports: 1961 and 2024"],
  s: ["نصيب واردات الحبوب بالقيمة من واردات المحاصيل والمنتجات الحيوانية", "The cereal share by value of crop and livestock imports"],
  inds: ["T1882_5622", "T1888_5622"],
  ex: {
    what: ["بيقسم قيمة واردات الحبوب على قيمة واردات المحاصيل والمنتجات الحيوانية في سنتين.",
           "It divides the value of cereal imports by the value of crop and livestock imports in two years."],
    ana: ["زي ما تشوف نسبة فاتورة العيش من فاتورة السوبرماركت كلها.",
          "Like the bread bill's share of the whole supermarket bill."],
    where: ["البند 1882 (محاصيل ومنتجات حيوانية) و1888 (حبوب ومنتجاتها)، عنصر 5622 قيمة الواردات بألف دولار.",
            "Item 1882 (crops and livestock products) and 1888 (cereals and preparations), element 5622 import value in thousand USD."],
    why: ["النصيب بالقيمة بيقول إن كانت فاتورة الحبوب هي اللي بتضغط على الميزان التجاري ولا فيه بنود تانية بتاخد نفس الحجم.",
          "The value share shows whether cereals are what weighs on the trade balance or whether other lines take a similar bite."]
  },
  run: function () {
    var a61 = atYear("T1888_5622", 1961), b61 = atYear("T1882_5622", 1961), a24 = latest("T1888_5622"), b24 = latest("T1882_5622");
    if (!a61 || !b61 || !a24 || !b24) return miss();
    return {
      html: figs([
        [t("الحبوب 1961", "Cereals 1961"), fmt(a61.v / 1000, 0), t("مليون دولار", "m USD"), pct(a61.v / b61.v * 100, 1) + " " + t("من الواردات الزراعية", "of farm imports")],
        [t("الحبوب 2024", "Cereals 2024"), fmt(a24.v / 1000, 0), t("مليون دولار", "m USD"), pct(a24.v / b24.v * 100, 1) + " " + t("من الواردات الزراعية", "of farm imports")],
        [t("إجمالي الواردات الزراعية 2024", "Farm imports 2024"), fmt(b24.v / 1000, 0), t("مليون دولار", "m USD"), ""],
        [t("التغير في النصيب", "Change in share"), sgn((a24.v / b24.v - a61.v / b61.v) * 100, 1) + " " + t("نقطة", "pts"), "", ""]
      ]),
      f: "share(y) = value(1888, y) / value(1882, y)\n1961: " + fmt(a61.v, 0) + " / " + fmt(b61.v, 0) + " = " + (a61.v / b61.v * 100).toFixed(1) + "%\n" +
         "2024: " + fmt(a24.v, 0) + " / " + fmt(b24.v, 0) + " = " + (a24.v / b24.v * 100).toFixed(1) + "%",
      as: t("القيم بالألف دولار جارية، مش معدلة للتضخم؛ فالمقارنة بين السنتين على النصيب لا على القوة الشرائية. البند 1888 إجمالي بيحتوي الحبوب ومشتقاتها.",
            "Values are current thousand USD, not inflation-adjusted, so the comparison is between shares, not purchasing power. Item 1888 is an aggregate covering cereals and their preparations."),
      cn: t("نصيب الحبوب من فاتورة الواردات الزراعية " + (a24.v / b24.v > a61.v / b61.v ? "كبر" : "قل") + " من " + pct(a61.v / b61.v * 100, 1) + " إلى " + pct(a24.v / b24.v * 100, 1) + ". " + (a24.v / b24.v > a61.v / b61.v ? "ده معناه إن الحبوب بقت تاخد جزء أكبر من كل دولار بيتصرف على الواردات الزراعية، فأي ارتفاع في أسعارها بيضرب الميزان كله." : "ده معناه إن بنود تانية (زي الزيوت والأعلاف) كبرت أسرع من الحبوب في الفاتورة."),
            "The cereal share of the farm import bill " + (a24.v / b24.v > a61.v / b61.v ? "grew" : "shrank") + " from " + pct(a61.v / b61.v * 100, 1) + " to " + pct(a24.v / b24.v * 100, 1) + ". " + (a24.v / b24.v > a61.v / b61.v ? "Cereals now take a larger part of every dollar spent on farm imports, so a price rise there hits the whole balance." : "Other lines, such as oils and feed, grew faster than cereals in the bill."))
    };
  }
});

/* 82 */
ana({
  sec: "dep",
  t: ["تركيز الصادرات: مؤشر واحد بيقيس الهشاشة", "Export concentration: one index that measures fragility"],
  s: ["مؤشر هيرشمان-هيرفندال لقيمة الصادرات حسب البند، 1961 مقابل 2024", "The Herfindahl-Hirschman index of export value by item, 1961 against 2024"],
  inds: ["T1882_5922", "T490_5922", "T767_5922"],
  ex: {
    what: ["بيحسب نصيب كل بند تصديري من إجمالي الصادرات الزراعية، ويجمع مربعات الأنصبة.",
           "It computes each export item's share of total farm exports and adds the squared shares."],
    ana: ["زي ما تعرف إن دخلك معتمد على عميل واحد ولا على عشرة: التركيز بيبان في الرقم مش في الحكاية.",
          "Like knowing whether your income depends on one client or ten: the index shows it in a number."],
    where: ["قيمة التصدير (عنصر 5922) لكل بند في 1961 و2024، بدون البنود الإجمالية اللي بتجمع بنود تانية.",
            "Export value (element 5922) for each item in 1961 and 2024, excluding aggregate items that sum others."],
    why: ["لما الصادرات تتجمع في بند واحد، سعر السوق العالمي بقى هو اللي بيحدد دخل المزارع المصري.",
          "When exports concentrate in one item, the world price of that item sets the Egyptian farmer's income."]
  },
  run: function () {
    function idx(y) {
      var rows = itemRows("5922", y, { noAgg: true }).filter(function (r) { return r.y === y; });
      var tot = sum(rows.map(function (r) { return r.v; }));
      if (!tot || rows.length < 5) return null;
      var sh = rows.map(function (r) { return r.v / tot * 100; }).sort(function (a, b) { return b - a; });
      return { hhi: hhi(sh), n: rows.length, top: sh[0], top3: sum(sh.slice(0, 3)) };
    }
    var a = idx(1961), b = idx(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("المؤشر 1961", "Index 1961"), fmt(a.hhi, 0), "", a.n + " " + t("بند", "items")],
        [t("المؤشر 2024", "Index 2024"), fmt(b.hhi, 0), "", b.n + " " + t("بند", "items")],
        [t("أكبر بند 1961", "Largest item 1961"), pct(a.top, 1), "", ""],
        [t("أكبر بند 2024", "Largest item 2024"), pct(b.top, 1), "", ""],
        [t("أعلى 3 بنود 2024", "Top 3 items 2024"), pct(b.top3, 1), "", ""]
      ]),
      f: "share_i = value_i / Σ value\nHHI = Σ share_i²\n1961 = " + fmt(a.hhi, 0) + " ; 2024 = " + fmt(b.hhi, 0),
      as: t("الحساب على قيمة الصادرات الزراعية فقط، مش صادرات مصر كلها، ومحسوب على مجموعة البنود المسجّلة في التطبيق (83 بنداً) مش كل بند في الملف الخام (341 بنداً)، فالمؤشر بيقيس تركيز البنود الكبيرة. البنود الإجمالية مستبعدة.",
            "The index uses farm export value only, not all Egyptian exports, and it runs over the items registered in the app (83) rather than every item in the raw file (341), so it measures concentration among the larger lines. Aggregate items are excluded."),
      cn: t("تركيز الصادرات الزراعية " + (b.hhi > a.hhi ? "زاد" : "قل") + " من " + fmt(a.hhi, 0) + " إلى " + fmt(b.hhi, 0) + "، وأكبر بند بياخد " + pct(b.top, 1) + " من القيمة سنة 2024. " + (b.hhi > a.hhi ? "ده معناه إن سلة الصادرات بقت أضيق، وصدمة في بند واحد بتوصل بسرعة لدخل المزارع والميزان التجاري." : "ده معناه إن سلة الصادرات اتوزعت أكتر، وده بيقلل حساسية الدخل لسعر بند واحد."),
            "Farm export concentration " + (b.hhi > a.hhi ? "rose" : "fell") + " from " + fmt(a.hhi, 0) + " to " + fmt(b.hhi, 0) + ", and the largest item takes " + pct(b.top, 1) + " of value in 2024. " + (b.hhi > a.hhi ? "The export basket is narrower, so a shock in one item reaches farm income and the trade balance quickly." : "The export basket spread out, which makes income less sensitive to any single item's price."))
    };
  }
});

/* 83 */
ana({
  sec: "dep",
  t: ["الفواكه والخضراوات: نصيبهم من الصادرات الزراعية", "Fruit and vegetables: their share of farm exports"],
  s: ["نصيب الفواكه والخضراوات من قيمة الصادرات الزراعية، 1961 مقابل 2024", "The fruit and vegetable share of farm export value, 1961 against 2024"],
  inds: ["T1882_5922", "T1899_5922"],
  ex: {
    what: ["بيقسم قيمة صادرات الفواكه والخضراوات على قيمة الصادرات الزراعية كلها في سنتين.",
           "It divides fruit-and-vegetable export value by total farm export value in two years."],
    ana: ["زي ما تشوف نسبة بيع الخضار والفاكهة من إجمالي دخل المزرعة.",
          "Like the share of the farm's income that comes from produce rather than field crops."],
    where: ["البند 1882 (محاصيل ومنتجات حيوانية) و1899 (فواكه وخضراوات)، عنصر 5922.",
            "Item 1882 (crops and livestock products) and 1899 (fruit and vegetables), element 5922."],
    why: ["التحول من القطن للحاصلات البستانية هو أهم تغير في تركيب الصادرات المصرية، والرقم بيقيسه بدقة.",
          "The shift from cotton to horticulture is the biggest change in Egypt's export mix, and this figure measures it."]
  },
  run: function () {
    var a61 = atYear("T1899_5922", 1961), b61 = atYear("T1882_5922", 1961), a24 = latest("T1899_5922"), b24 = latest("T1882_5922");
    if (!a61 || !b61 || !a24 || !b24) return miss();
    return {
      html: figs([
        [t("1961", "1961"), pct(a61.v / b61.v * 100, 1), "", fmt(a61.v / 1000, 0) + " / " + fmt(b61.v / 1000, 0) + " " + t("مليون دولار", "m USD")],
        [t("2024", "2024"), pct(a24.v / b24.v * 100, 1), "", fmt(a24.v / 1000, 0) + " / " + fmt(b24.v / 1000, 0) + " " + t("مليون دولار", "m USD")],
        [t("التغير", "Change"), sgn((a24.v / b24.v - a61.v / b61.v) * 100, 1) + " " + t("نقطة", "pts"), "", ""]
      ]),
      f: "share(y) = value(1899, y) / value(1882, y)\n1961 = " + (a61.v / b61.v * 100).toFixed(1) + "% ; 2024 = " + (a24.v / b24.v * 100).toFixed(1) + "%",
      as: t("القيم جارية، مش معدلة للتضخم؛ والمقارنة على النصيب. البند 1899 إجمالي بيضم الفواكه والخضراوات ومشتقاتها.",
            "Values are current, not inflation-adjusted, and the comparison is on shares. Item 1899 is an aggregate covering fruit, vegetables and their preparations."),
      cn: t("نصيب الفواكه والخضراوات من الصادرات الزراعية " + (a24.v / b24.v > a61.v / b61.v ? "كبر" : "قل") + " من " + pct(a61.v / b61.v * 100, 1) + " إلى " + pct(a24.v / b24.v * 100, 1) + ". " + (a24.v / b24.v > a61.v / b61.v ? "يعني مصر بدلت محصول تصديري حقلي بمحاصيل بستانية، وده بيغير احتياجاتها من المياه والعمالة والتخزين المبرد." : "يعني الحاصلات البستانية ما خدتش نصيب أكبر، والتصدير فضل معتمد على بنود تانية."),
            "The fruit and vegetable share of farm exports " + (a24.v / b24.v > a61.v / b61.v ? "grew" : "shrank") + " from " + pct(a61.v / b61.v * 100, 1) + " to " + pct(a24.v / b24.v * 100, 1) + ". " + (a24.v / b24.v > a61.v / b61.v ? "Egypt swapped a field export crop for horticultural crops, which changes its needs for water, labour and cold storage." : "Horticulture did not gain share; exports stayed on other lines."))
    };
  }
});

/* 84 */
ana({
  sec: "dep",
  t: ["الميزان الزراعي كنسبة من الصادرات", "The farm trade balance as a share of exports"],
  s: ["(صادرات − واردات) ÷ صادرات، 1961 و1990 و2024", "(exports − imports) ÷ exports, 1961, 1990 and 2024"],
  inds: ["T1882_5922", "T1882_5622"],
  ex: {
    what: ["بيحسب الفرق بين قيمة الصادرات والواردات الزراعية، ويقسمه على الصادرات، عشان الرقم يبقى قابل للمقارنة عبر الزمن.",
           "It takes the gap between farm export and import value and divides it by exports, so the figure is comparable over time."],
    ana: ["زي ما تقول: بصرف 100 جنيه وأبيع بـ60، يعني العجز نص المبيعات تقريباً.",
          "Like saying: I spend 100 and sell 60, so the gap is about half of sales."],
    where: ["البند 1882 (محاصيل ومنتجات حيوانية) بعنصري 5922 للصادرات و5622 للواردات، ألف دولار.",
            "Item 1882 (crops and livestock products) with element 5922 for exports and 5622 for imports, thousand USD."],
    why: ["النسبة بتوضح إن كان العجز كبر بسبب الاستيراد نفسه ولا بسبب ضعف التصدير — وده فرق في السياسة.",
          "The ratio shows whether the gap widened because imports grew or because exports weakened — a policy difference."]
  },
  run: function () {
    function one(y) {
      var x = atYear("T1882_5922", y), m = atYear("T1882_5622", y);
      return x && m ? { y: y, x: x.v, m: m.v, r: (x.v - m.v) / x.v * 100 } : null;
    }
    var a = one(1961), b = one(1990), c = one(2024);
    if (!a || !c) return miss();
    return {
      html: figs([
        [t("1961", "1961"), pct(a.r, 1), "", fmt(a.x / 1000, 0) + " / " + fmt(a.m / 1000, 0) + " " + t("مليون دولار", "m USD")],
        [t("1990", "1990"), b ? pct(b.r, 1) : "—", "", b ? fmt(b.x / 1000, 0) + " / " + fmt(b.m / 1000, 0) + " " + t("مليون دولار", "m USD") : ""],
        [t("2024", "2024"), pct(c.r, 1), "", fmt(c.x / 1000, 0) + " / " + fmt(c.m / 1000, 0) + " " + t("مليون دولار", "m USD")],
        [t("العجز 2024", "Gap 2024"), fmt((c.m - c.x) / 1000, 0), t("مليون دولار", "m USD"), ""]
      ]),
      f: "ratio(y) = (exports(y) − imports(y)) / exports(y)\n1961 = (" + fmt(a.x, 0) + " − " + fmt(a.m, 0) + ") / " + fmt(a.x, 0) + " = " + a.r.toFixed(1) + "%\n" +
         "2024 = (" + fmt(c.x, 0) + " − " + fmt(c.m, 0) + ") / " + fmt(c.x, 0) + " = " + c.r.toFixed(1) + "%",
      as: t("القسمة على الصادرات اختيار: كان ممكن نقسم على الواردات أو على الإنتاج. الرقم بيوصف حجم الفجوة مقارنة بقدرة التصدير، ومش بيقول حاجة عن سببها.",
            "Dividing by exports is a choice; dividing by imports or output would give another ratio. The figure sizes the gap against export capacity and says nothing about its cause."),
      cn: t("الميزان الزراعي " + (c.r > a.r ? "تحسن" : "اتدهور") + " من " + pct(a.r, 1) + " سنة 1961 إلى " + pct(c.r, 1) + " سنة 2024، والفجوة سنة 2024 بقت " + fmt((c.m - c.x) / 1000, 0) + " مليون دولار. " + (c.r < a.r ? "ده معناه إن الواردات كبرت أسرع من الصادرات، فكل توسع تصديري إضافي بيغطي جزء من فاتورة مش بيقفلها." : "ده معناه إن الصادرات كبرت أسرع من الواردات، والفجوة بتضيق."),
            "The farm balance " + (c.r > a.r ? "improved" : "deteriorated") + " from " + pct(a.r, 1) + " in 1961 to " + pct(c.r, 1) + " in 2024, with the 2024 gap at " + fmt((c.m - c.x) / 1000, 0) + " million USD. " + (c.r < a.r ? "Imports grew faster than exports, so each extra export covers part of a bill rather than closing it." : "Exports grew faster than imports and the gap is narrowing."))
    };
  }
});

/* 85 */
ana({
  sec: "dep",
  t: ["الذرة المستوردة ولحم الدواجن: مين بيجر مين؟", "Imported maize and poultry meat: which one pulls the other?"],
  s: ["ارتباط التغير السنوي في واردات الذرة بإنتاج لحم الدواجن، 1990–2024", "The correlation between annual change in maize imports and poultry meat output, 1990–2024"],
  inds: ["T56_5610", "P1808_5510"],
  ex: {
    what: ["بيحسب معامل ارتباط بين نسبة التغير السنوي في كميات الذرة المستوردة ونسبة التغير في إنتاج لحم الدواجن.",
           "It computes a correlation between the annual percentage change in imported maize and the annual change in poultry meat output."],
    ana: ["زي ما تلاحظ إن كل مرة تشتري علف أكتر، البيض بيزيد بعد شهور؛ الرقم بيقيس قوة الربط مش السبب.",
          "Like noticing that more feed purchases line up with more eggs months later: the number measures the link, not the cause."],
    where: ["كمية واردات الذرة (بند 56، عنصر 5610) وإنتاج لحم الدواجن (بند 1808، عنصر 5510)، من 1990 لـ2024.",
            "Maize import quantity (item 56, element 5610) and poultry meat output (item 1808, element 5510), 1990–2024."],
    why: ["الدواجن بتتغذى على ذرة مستوردة في الأساس؛ لو الربط قوي، يبقى سعر الدواجن المحلي بيتحدد في سوق الحبوب العالمي.",
          "Poultry feed is mostly imported maize; if the link is strong, the local chicken price is set in the world grain market."]
  },
  run: function () {
    var A = "T56_5610", B = "P1808_5510", pairs = [], ys = yrs(A);
    for (var i = 1; i < ys.length; i++) {
      var y = ys[i];
      if (y < 1990 || ys[i] - ys[i - 1] !== 1) continue;
      var a0 = val(A, ys[i - 1]), a1 = val(A, y), b0 = val(B, ys[i - 1]), b1 = val(B, y);
      if (a0 && a1 && b0 && b1) pairs.push([(a1 - a0) / a0 * 100, (b1 - b0) / b0 * 100]);
    }
    if (pairs.length < 8) return miss();
    var r = pearson(pairs);
    var r2 = r * r;
    return {
      html: figs([
        [t("عدد السنين", "Years used"), String(pairs.length), "", "1990–2024"],
        [t("معامل الارتباط", "Correlation"), fmt(r, 2), "", t("بين التغيرين", "between the two changes")],
        [t("نسبة التفسير r²", "Explained r²"), pct(r2 * 100, 1), "", t("من التباين", "of variance")]
      ]),
      f: "r = cov(Δimports, Δoutput) / (sd(Δimports) × sd(Δoutput)) over " + pairs.length + " years\nr = " + r.toFixed(2) + " ; r² = " + r2.toFixed(2),
      as: t("الارتباط محسوب على التغيرات السنوية، مش على المستويات، عشان نتجنب ارتباط الاتجاه العام. الارتباط مش سببية: ممكن الاتنين يتحركوا مع الدخل أو مع سعر الصرف.",
            "The correlation uses annual changes rather than levels, to avoid a spurious trend link. Correlation is not causation: both may move with income or with the exchange rate."),
      cn: t("الارتباط بين التغير في واردات الذرة وإنتاج لحم الدواجن " + (r > 0 ? "موجب" : "سالب") + " (" + fmt(r, 2) + ")، وبيفسر " + pct(r2 * 100, 1) + " من تباين التغير السنوي. " + (r2 > 0.25 ? "ده ربط قوي كفاية عشان سعر العلف المستورد يبان في سعر الدواجن المحلي، فمتابعة سوق الذرة العالمية جزء من متابعة سوق الدواجن." : "ده ربط ضعيف، فالتغير في إنتاج الدواجن بيتحدد بعوامل تانية أكتر من كميات الذرة المستوردة."),
            "The link between changes in maize imports and poultry meat output is " + (r > 0 ? "positive" : "negative") + " (" + fmt(r, 2) + "), explaining " + pct(r2 * 100, 1) + " of the variance in annual change. " + (r2 > 0.25 ? "That is strong enough for imported feed prices to show up in local chicken prices, so watching the world maize market is part of watching the poultry market." : "That is weak, so poultry output is driven by factors other than imported maize volumes."))
    };
  }
});

/* 86 */
ana({
  sec: "dep",
  t: ["طاقة التبادل: كام طن برتقال بطن قمح مستورد؟", "Terms of trade: how many tonnes of oranges per tonne of imported wheat?"],
  s: ["سعر الطن المستورد من القمح مقابل سعر الطن المصدَّر من البرتقال، 1961 و2024", "The unit value of imported wheat against exported oranges, 1961 and 2024"],
  inds: ["T15_5622", "T15_5610", "T490_5922", "T490_5910"],
  ex: {
    what: ["بيحسب سعر الطن من قيمة وكمية الواردات للقمح، وسعر الطن من قيمة وكمية صادرات البرتقال، ويقسم الاتنين.",
           "It computes the unit value of imported wheat and of exported oranges from value and quantity, then divides one by the other."],
    ana: ["زي ما تقول: ببيع كيلو الطماطم بجنيه وبشتري كيلو اللحمة بـ20، يعني الكيلو بيكفي 5% من التاني.",
          "Like saying a kilo of tomatoes sells for one pound while a kilo of meat costs twenty: one kilo covers a twentieth."],
    where: ["البند 15 بعنصر 5622 (قيمة الواردات) و5610 (كميتها)، والبند 490 بعنصر 5922 (قيمة الصادرات) و5910 (كميتها).",
            "Item 15 with element 5622 (import value) and 5610 (quantity); item 490 with 5922 (export value) and 5910 (quantity)."],
    why: ["الرقم بيقول كام طن تصدير لازم تدفع مقابل طن استيراد — وده مقياس عملي لقوة الصادرات في مواجهة فاتورة القمح.",
          "The figure says how many tonnes of exports pay for one tonne of imports, a practical measure of export power against the wheat bill."]
  },
  run: function () {
    function uv(vc, qc, y) { var v = atYear(vc, y), q = atYear(qc, y); return v && q && q.v ? v.v * 1000 / q.v : null; }
    var w61 = uv("T15_5622", "T15_5610", 1961), o61 = uv("T490_5922", "T490_5910", 1961);
    var w24 = uv("T15_5622", "T15_5610", 2024), o24 = uv("T490_5922", "T490_5910", 2024);
    if (!w61 || !o61 || !w24 || !o24) return miss();
    return {
      html: figs([
        [t("قمح مستورد 1961", "Imported wheat 1961"), fmt(w61, 0), t("دولار/طن", "USD/t"), ""],
        [t("قمح مستورد 2024", "Imported wheat 2024"), fmt(w24, 0), t("دولار/طن", "USD/t"), ""],
        [t("برتقال مصدَّر 1961", "Exported oranges 1961"), fmt(o61, 0), t("دولار/طن", "USD/t"), ""],
        [t("برتقال مصدَّر 2024", "Exported oranges 2024"), fmt(o24, 0), t("دولار/طن", "USD/t"), ""],
        [t("أطنان برتقال لكل طن قمح 2024", "Oranges per tonne of wheat 2024"), fmt(w24 / o24, 2), t("طن", "t"), t("كان " + fmt(w61 / o61, 2) + " في 1961", "was " + fmt(w61 / o61, 2) + " in 1961")]
      ]),
      f: "unit value = value × 1000 / quantity\nwheat 2024 = " + fmt(atYear("T15_5622", 2024).v * 1000, 0) + " / " + fmt(atYear("T15_5610", 2024).v, 0) + " = " + fmt(w24, 0) + " USD/t\n" +
         "oranges 2024 = " + fmt(atYear("T490_5922", 2024).v * 1000, 0) + " / " + fmt(atYear("T490_5910", 2024).v, 0) + " = " + fmt(o24, 0) + " USD/t\n" +
         "tonnes of oranges per tonne of wheat = " + fmt(w24, 0) + " / " + fmt(o24, 0) + " = " + (w24 / o24).toFixed(2),
      as: t("سعر الطن محسوب من القيمة ÷ الكمية، فهو متوسط وليس سعر عقد. القيم جارية بأسعار السوق في كل سنة، فالمقارنة بين السنتين بتعكس الأسعار الاسمية مش الحقيقية.",
            "The unit value is value divided by quantity, an average rather than a contract price. Values are current market prices in each year, so the comparison reflects nominal, not real, prices."),
      cn: t("سنة 2024 كان لازم تصدّر " + fmt(w24 / o24, 2) + " طن برتقال لكل طن قمح مستورد، مقابل " + fmt(w61 / o61, 2) + " طن سنة 1961. " + (w24 / o24 < w61 / o61 ? "يعني قوة التبادل تحسنت: كل طن تصدير بقى بيشتري قمح أكتر من زمان." : "يعني قوة التبادل اتدهورت: كل طن تصدير بقى بيشتري قمح أقل من زمان."),
            "In 2024 Egypt had to export " + fmt(w24 / o24, 2) + " tonnes of oranges for each tonne of imported wheat, against " + fmt(w61 / o61, 2) + " tonnes in 1961. " + (w24 / o24 < w61 / o61 ? "The terms of trade improved: each exported tonne now buys more wheat than it used to." : "The terms of trade worsened: each exported tonne now buys less wheat than it used to."))
    };
  }
});

/* 87 */
ana({
  sec: "dep",
  t: ["الأرز: كام من إنتاجه بيتصدر؟", "Rice: how much of the crop is exported?"],
  s: ["نصيب صادرات الأرز من الإنتاج المحلي، 1990 و2024", "The export share of domestic rice output, 1990 and 2024"],
  inds: ["P27_5510", "T31_5910"],
  ex: {
    what: ["بيقسم كمية صادرات الأرز على إنتاج الأرز في نفس السنة، في سنتين.",
           "It divides rice export quantity by rice output in the same year, in two years."],
    ana: ["زي ما تحسب نسبة محصول الطماطم اللي بيتباع للسوق برة البلد.",
          "Like the share of the tomato crop sold outside the country."],
    where: ["إنتاج الأرز (بند 27، عنصر 5510) وصادراته (بند 31 أرز مقشور/مطحون، عنصر 5910).",
            "Rice output (item 27, element 5510) and rice exports (item 31 milled rice, element 5910)."],
    why: ["الأرز محصول مائي، فكل طن بيتصدر معناه مياه خرجت في صورة حبوب — النسبة بتحدد حجم القرار المائي.",
          "Rice is a water-intensive crop, so every exported tonne is water leaving as grain; the share sizes that water decision."]
  },
  run: function () {
    function one(y) {
      var p = atYear("P27_5510", y), x = atYear("T31_5910", y);
      return p && x ? { y: y, p: p.v, x: x.v, s: x.v / p.v * 100 } : null;
    }
    var a = one(1990), b = one(2024);
    if (!b) return miss();
    return {
      html: figs([
        [t("إنتاج 2024", "Output 2024"), fmt(b.p, 0), t("طن", "tonnes"), ""],
        [t("صادرات 2024", "Exports 2024"), fmt(b.x, 0), t("طن", "tonnes"), ""],
        [t("النصيب 2024", "Share 2024"), pct(b.s, 1), "", ""],
        [t("النصيب 1990", "Share 1990"), a ? pct(a.s, 1) : "—", "", a ? fmt(a.x, 0) + " / " + fmt(a.p, 0) : ""]
      ]),
      f: "share(y) = exports(y) / production(y)\n2024 = " + fmt(b.x, 0) + " / " + fmt(b.p, 0) + " = " + b.s.toFixed(1) + "%" + (a ? "\n1990 = " + fmt(a.x, 0) + " / " + fmt(a.p, 0) + " = " + a.s.toFixed(1) + "%" : ""),
      as: t("الصادرات هنا أرز بمكافئ الأرز المقشور كما تنشره الفاو في بند 27؛ الكمية المنشورة للتصدير ممكن تكون بعد التصنيع. مفيش خصم للمخزون.",
            "Exports here are rice in paddy-equivalent terms as FAO publishes them under item 27; the traded quantity may be milled. No stock change is deducted."),
      cn: t("مصر بتصدر " + pct(b.s, 1) + " من محصول الأرز سنة 2024" + (a ? "، مقابل " + pct(a.s, 1) + " سنة 1990" : "") + ". " + (b.s > 15 ? "النسبة دي معناها إن الأرز مش محصول أمن غذائي بس، لكنه أيضاً قرار مائي وتصديري بحجم كبير." : "النسبة صغيرة، فالأرز أساساً للاستهلاك المحلي والخروج للتصدير محدود."),
            "Egypt exports " + pct(b.s, 1) + " of its rice crop in 2024" + (a ? ", against " + pct(a.s, 1) + " in 1990" : "") + ". " + (b.s > 15 ? "That share makes rice not just a food-security crop but a large water and export decision." : "The share is small, so rice is mainly for domestic use and exports are limited."))
    };
  }
});

/* 88 */
ana({
  sec: "dep",
  t: ["السكر: الإنتاج المحلي مقابل الواردات", "Sugar: domestic output against imports"],
  s: ["نصيب الإنتاج المحلي من السكر المتاح، 1990 وآخر سنة منشورة للإنتاج", "The domestic share of available sugar, 1990 and the latest published output year"],
  inds: ["P162_5510", "T162_5610"],
  ex: {
    what: ["بياخد إنتاج السكر المصنّع ووارداته بالكمية، ويحسب نصيب الإنتاج من الإجمالي المتاح.",
           "It takes processed sugar output and sugar import quantity and computes the domestic share of what is available."],
    ana: ["زي ما تحسب كام كيلو سكر في بيتك من صنع البلد وكام جاي من السوق العالمي.",
          "Like counting how much sugar at home is locally made and how much came from the world market."],
    where: ["البند 162 (سكر قصب أو بنجر، centrifugal) بعنصر الإنتاج 5510 وواردات 5610.",
            "Item 162 (cane or beet sugar, centrifugal) with production element 5510 and imports 5610."],
    why: ["السكر بند استراتيجي تاني بعد القمح؛ نصيب الإنتاج المحلي بيقول إن كان التوسع في البنجر والقصب غطى الزيادة في الاستهلاك ولا لأ.",
          "Sugar is the next strategic item after wheat; the domestic share shows whether beet and cane expansion kept up with consumption."]
  },
  run: function () {
    function one(y) {
      var p = atYear("P162_5510", y), m = atYear("T162_5610", y);
      if (!p) return null;
      var mm = m ? m.v : 0;
      return { y: y, p: p.v, m: mm, s: p.v / (p.v + mm) * 100 };
    }
    var b = one(latest("P162_5510").y), a = one(1990);
    if (!b) return miss();
    return {
      html: figs([
        [t("إنتاج السكر 2024", "Sugar output 2024"), fmt(b.p, 0), t("طن", "tonnes"), ""],
        [t("واردات السكر 2024", "Sugar imports 2024"), fmt(b.m, 0), t("طن", "tonnes"), ""],
        [t("نصيب الإنتاج 2024", "Domestic share 2024"), pct(b.s, 1), "", ""],
        [t("نصيب الإنتاج 1990", "Domestic share 1990"), a ? pct(a.s, 1) : "—", "", ""]
      ]),
      f: "share(y) = production(y) / (production(y) + imports(y))\n2024 = " + fmt(b.p, 0) + " / (" + fmt(b.p, 0) + " + " + fmt(b.m, 0) + ") = " + b.s.toFixed(1) + "%",
      as: t("البند 162 هو السكر المكرر/السنترال، مش قصب وبنجر. الفاقد والمخزون مش محسوبين، فالنسبة تقديرية للإمداد.",
            "Item 162 is centrifugal sugar, not cane or beet. Losses and stocks are not counted, so the share is an estimate of supply."),
      cn: t("الإنتاج المحلي بيغطي " + pct(b.s, 1) + " من السكر المتاح سنة 2024" + (a ? "، مقابل " + pct(a.s, 1) + " سنة 1990" : "") + ". " + (b.s > 80 ? "ده يعني إن السكر شبه مكتفي ذاتياً، والواردات بتغطي الفجوة الموسمية بس." : "ده يعني إن فيه فجوة مزمنة بتتغطى من السوق العالمي، وزراعة البنجر لسه ما قفلتهاش."),
            "Domestic output covers " + pct(b.s, 1) + " of available sugar in 2024" + (a ? ", against " + pct(a.s, 1) + " in 1990" : "") + ". " + (b.s > 80 ? "Sugar is close to self-sufficient, with imports filling only a seasonal gap." : "There is a persistent gap covered from the world market that beet expansion has not closed."))
    };
  }
});
