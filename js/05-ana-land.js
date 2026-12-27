/* ============================================================================
   Analyses — section 2: land and the crop mix
   ========================================================================== */
sec("land", "الأرض والتركيب المحصولي", "Land and the crop mix");

ana({
  sec: "land",
  t: ["نصيب القمح من مساحة الحبوب", "Wheat's share of the cereal area"],
  s: ["مساحة القمح مقابل مساحة الحبوب الإجمالية في أول وآخر سنة", "Wheat area against total cereal area, first and latest year"],
  inds: ["P15_5312", "P1717_5312"],
  ex: {
    what: ["بيحسب نصيب القمح من إجمالي مساحة الحبوب المحصودة، في أول سنة وآخر سنة.",
           "It computes wheat's share of total harvested cereal area, in the first and the latest year."],
    ana: ["زي ما تقسم أرض الحوش بين الزرع: القمح واخد كام متر من إجمالي المساحة المزروعة؟",
          "Like dividing a walled garden among crops: how many square metres of the whole does wheat take?"],
    where: ["البند 15 (مساحة القمح، 5312) والبند 1717 (الحبوب، إجمالي، 5312)، بالهكتار.",
            "Item 15 (wheat area, 5312) and item 1717 (cereals total, 5312), in hectares."],
    why: ["نصيب القمح من الأرض بيقول حاجة عن أولوية الأمن الغذائي: مصر بتخصص له أرض ثابتة تقريباً كل سنة.",
          "Wheat's share of the land says something about the food-security priority: Egypt gives it a nearly fixed area every year."]
  },
  run: function () {
    var w0 = earliest("P15_5312"), w1 = latest("P15_5312"), c0 = earliest("P1717_5312"), c1 = latest("P1717_5312");
    if (!w1 || !c1) return miss();
    var s0 = w0 && c0 ? ratio(w0.v, c0.v) : null, s1 = ratio(w1.v, c1.v);
    return {
      html: figs([
        [t("القمح " + w1.y, "Wheat " + w1.y), fmt(w1.v, 0), t("هكتار", "ha"), pct(s1, 1)],
        [t("الحبوب " + c1.y, "Cereals " + c1.y), fmt(c1.v, 0), t("هكتار", "ha"), ""],
        [t("النصيب " + (w0 ? w0.y : ""), "Share " + (w0 ? w0.y : "")), pct(s0, 1), "", ""],
        [t("النصيب " + w1.y, "Share " + w1.y), pct(s1, 1), "", sgn(s1 - s0, 1) + " " + t("نقطة", "pts")]
      ]),
      f: "share(" + w1.y + ") = wheat area / cereal area × 100 = " + fmt(w1.v, 0) + " / " + fmt(c1.v, 0) + " = " + s1.toFixed(1) + "%" +
        (s0 !== null ? "\nshare(" + w0.y + ") = " + fmt(w0.v, 0) + " / " + fmt(c0.v, 0) + " = " + s0.toFixed(1) + "%" : ""),
      as: t("الاثنان بند منشور، ومفيش جمع من البرنامج. «مساحة الحبوب» هي المساحة المحصودة، مش المساحة المزروعة، فالأرض اللي اتزرعت وفشلت مش محسوبة.",
            "Both are published items and this app added nothing. “Cereal area” is harvested area, not sown area, so land that was sown and failed is not counted."),
      cn: t("القمح واخد " + pct(s1, 1) + " من مساحة الحبوب سنة " + w1.y + (s0 !== null ? "، مقابل " + pct(s0, 1) + " سنة " + w0.y : "") + ". النصيب شبه ثابت، يعني التوسع في الحبوب جه من محاصيل تانية زي الذرة والأرز.",
            "Wheat holds " + pct(s1, 1) + " of the cereal area in " + w1.y + (s0 !== null ? ", against " + pct(s0, 1) + " in " + w0.y : "") + ". The share is nearly fixed, meaning cereal expansion came from other crops such as maize and rice.")
    };
  }
});

ana({
  sec: "land",
  t: ["أكبر عشرة محاصيل بالمساحة المحصودة", "The ten largest crops by harvested area"],
  s: ["المساحة المحصودة سنة 2024 لكل محصول على حدة، والبنود الإجمالية مستبعدة", "Harvested area in 2024 for each crop, with aggregate items excluded"],
  inds: ["P15_5312", "P56_5312", "P27_5312"],
  ex: {
    what: ["بيرتب المحاصيل بالمساحة المحصودة في سنة 2024، والبنود الإجمالية مستبعدة عشان ما تتحسبش مع مكوناتها.",
           "It ranks crops by harvested area in 2024, with aggregate items excluded so they are not counted alongside their own components."],
    ana: ["زي ما ترتب أوض زراعة في أرض واحدة: مين واخد أكبر رقعة، ومين رقعة صغيرة لكن متكررة.",
          "Like ranking planting beds in one field: which takes the biggest patch, and which takes a small patch but is replanted."],
    where: ["عنصر المساحة المحصودة (5312) لسنة 2024 من ملف الإنتاج. الهكتار وحدة مساحة، فالجمع بينها مشابه.",
            "The harvested-area element (5312) for 2024 from the production file. The hectare is a unit of area, so adding areas is meaningful."],
    why: ["المساحة بتقول مين بياخد الأرض والمياه، وده اللي بيحدد السياسة أكتر من رقم الإنتاج.",
          "Area says who takes the land and the water, which drives policy more than the production figure does."]
  },
  run: function () {
    var rows = itemRows("5312", 2024, { noAgg: true }).sort(function (a, b) { return b.v - a.v; });
    if (rows.length < 3) return miss();
    var top = rows.slice(0, 10), total = sum(rows.map(function (r) { return r.v; }));
    return {
      html: svgBars(top.map(function (r, i) { return { label: itemName(r.item.code), v: r.v, year: r.y, color: COLORS[i % COLORS.length] }; }), { dec: 0, ml: 220, aria: t("المساحة المحصودة", "Harvested area") }) +
        cap(t("أعلى 10 محاصيل بالمساحة المحصودة سنة 2024، من " + rows.length + " محصول له مساحة منشورة. مجموع مساحات المحاصيل كلها " + fmt(total, 0) + " هكتار.",
              "Top 10 crops by harvested area in 2024, out of " + rows.length + " crops with a published area. All crops together cover " + fmt(total, 0) + " hectares.")),
      f: "area(crop, 2024) from element 5312\ntop crop share of all crop area = " + fmt(top[0].v, 0) + " / " + fmt(total, 0) + " = " + ratio(top[0].v, total).toFixed(1) + "%",
      as: t("المساحة المحصودة بتحسب الأرض اللي عليها محصول في سنة الحصاد، فالمحاصيل اللي بتتزرع مرتين في السنة بتظهر بمساحة أكبر من الأرض الفعلية. ومجموع مساحات المحاصيل مش مساحة الأرض الزراعية في مصر.",
            "Harvested area counts the land that carried a crop in the harvest year, so crops grown twice a year show a larger area than the physical land. The sum of crop areas is not Egypt's agricultural land area."),
      cn: t("أكبر محصول مساحةً هو " + itemName(top[0].item.code) + " بـ" + fmt(top[0].v, 0) + " هكتار سنة " + top[0].y + "، أي " + pct(ratio(top[0].v, total), 1) + " من مساحة كل المحاصيل المنشورة. القمح والذرة والأرز بيكوّنوا قلب خريطة المحاصيل.",
            "The largest crop by area is " + itemName(top[0].item.code) + " with " + fmt(top[0].v, 0) + " hectares in " + top[0].y + ", " + pct(ratio(top[0].v, total), 1) + " of the area of all published crops. Wheat, maize and rice form the core of the crop map.")
    };
  }
});

ana({
  sec: "land",
  t: ["نصيب الخمسة الكبار من المساحة: مؤشر تركيز", "The big five's share of the area: a concentration measure"],
  s: ["مؤشر هيرفندال-هيرشمان لتركيز المساحة بين المحاصيل في 2024", "A Herfindahl-Hirschman measure of area concentration across crops in 2024"],
  inds: ["P15_5312", "P56_5312", "P27_5312"],
  ex: {
    what: ["بيحسب نصيب أكبر خمس محاصيل من إجمالي مساحة المحاصيل، ومؤشر تركيز (HHI) بيقيس هل المساحة موزعة على محاصيل كتير ولا مكدسة في شوية.",
           "It computes the top five crops' share of total crop area, plus a concentration index (HHI) measuring whether the area is spread over many crops or piled into a few."],
    ana: ["زي ما تقيس هل مبيعات محل موزعة على عشرين صنف ولا 80% منها في صنفين: التركيز بيقول هشاشة المحل.",
          "Like asking whether a shop's sales are spread over twenty products or 80% sit in two: concentration says how fragile the shop is."],
    where: ["عنصر المساحة المحصودة (5312) لسنة 2024، والبنود الإجمالية مستبعدة. النصيب = مساحة المحصول ÷ مجموع مساحات المحاصيل × 100.",
            "The harvested-area element (5312) for 2024 with aggregate items excluded. Share = crop area ÷ total crop area × 100."],
    why: ["التركيز العالي معناه إن صدمة في محصول واحد بتتحول لصدمة في المحصول كله، والعكس في التوزيع الواسع.",
          "High concentration means a shock to one crop becomes a shock to the whole harvest; a wide spread softens it."]
  },
  run: function () {
    var rows = itemRows("5312", 2024, { noAgg: true });
    if (rows.length < 6) return miss();
    var total = sum(rows.map(function (r) { return r.v; }));
    var shares = rows.map(function (r) { return ratio(r.v, total); }).sort(function (a, b) { return b - a; });
    var top5 = sum(shares.slice(0, 5)), h = hhi(shares);
    return {
      html: figs([
        [t("عدد المحاصيل", "Crops"), String(rows.length), "", "2024"],
        [t("نصيب أكبر خمسة", "Top five share"), pct(top5, 1), "", t("محسوب", "computed")],
        [t("مؤشر التركيز HHI", "Concentration HHI"), fmt(h, 0), "", t("من 10000", "out of 10000")],
        [t("مكافئ عدد المحاصيل", "Equivalent number of crops"), fmt(10000 / h, 1), "", t("1 ÷ HHI", "1 ÷ HHI")]
      ]) + tbl([t("المحصول", "Crop"), t("المساحة (هكتار)", "Area (ha)"), t("النصيب", "Share")],
        rows.sort(function (a, b) { return b.v - a.v; }).slice(0, 8).map(function (r) { return [esc(itemName(r.item.code)), fmt(r.v, 0), pct(ratio(r.v, total), 1)]; })),
      f: "share_i = area_i / Σ area × 100\nHHI = Σ share_i² = " + fmt(h, 0) + "\nequivalent crops = 10000 / HHI = " + (10000 / h).toFixed(1),
      as: t("المؤشر محسوب على المساحة المنشورة لكل محصول، والبنود الإجمالية مستبعدة. لو محصول مش له مساحة منشورة في 2024 مش داخل الحساب، والحساب على سنة واحدة.",
            "The index uses each crop's published area with aggregates excluded. A crop without a published area in 2024 is outside the calculation, and the calculation covers one year only."),
      cn: t("أكبر خمسة محاصيل بياخدوا " + pct(top5, 1) + " من المساحة، ومؤشر التركيز " + fmt(h, 0) + " يعني السوق مكافئ عملياً لـ" + fmt(10000 / h, 1) + " محصول متساوي. تركيز عالٍ: أي تغير في محصول أساسي بيبان في الصورة كلها.",
            "The five largest crops take " + pct(top5, 1) + " of the area, and an HHI of " + fmt(h, 0) + " means the mix behaves like " + fmt(10000 / h, 1) + " equally sized crops. That is high concentration: a change in one staple shows across the whole picture.")
    };
  }
});

ana({
  sec: "land",
  t: ["المساحة بقت أكبر ولا الإنتاجية هي اللي كبرت؟ (الحبوب)", "Did the area grow or did yield? (cereals)"],
  s: ["مقارنة نسبة نمو مساحة الحبوب بنسبة نمو إنتاجيتها على المدى الكامل", "Growth in cereal area against growth in cereal yield over the full span"],
  inds: ["P1717_5312", "P1717_5412"],
  ex: {
    what: ["بيحسب نسبة زيادة مساحة الحبوب ونسبة زيادة إنتاجيتها من أول سنة لآخر سنة، ويقارن الرقمين.",
           "It computes the percentage rise in cereal area and in cereal yield from the first to the latest year, and compares the two."],
    ana: ["زي ما تسأل: المحصول زاد عشان زرعت أرض أكتر، ولا عشان بقيت تجيب أكتر من نفس الأرض؟",
          "Like asking: did the harvest grow because you planted more land, or because you now get more from the same land?"],
    where: ["البند 1717: عنصر 5312 (مساحة) وعنصر 5412 (إنتاجية).",
            "Item 1717: element 5312 (area) and element 5412 (yield)."],
    why: ["في بلد محدود الأرض والمياه، النمو من الإنتاجية هو اللي ممكن يستمر. النمو من المساحة بيقف عند حد الموارد.",
          "In a country short of land and water, growth from yield is what can continue. Growth from area stops at the resource limit."]
  },
  run: function () {
    var a = chg("P1717_5312", 0, 9999), y = chg("P1717_5412", 0, 9999);
    if (!a.ok || !y.ok) return miss();
    return {
      html: figs([
        [t("نمو المساحة", "Area growth"), pct(a.pct, 0), "", a.y0 + " → " + a.y1],
        [t("نمو الإنتاجية", "Yield growth"), pct(y.pct, 0), "", y.y0 + " → " + y.y1],
        [t("الفرق", "Difference"), pct(y.pct - a.pct, 0), t("نقطة مئوية", "points"), t("لصالح الإنتاجية", "in yield's favour")]
      ]),
      f: "area growth = (" + fmt(a.b, 0) + " − " + fmt(a.a, 0) + ") / " + fmt(a.a, 0) + " × 100 = " + a.pct.toFixed(1) + "%\n" +
         "yield growth = (" + fmt(y.b, 0) + " − " + fmt(y.a, 0) + ") / " + fmt(y.a, 0) + " × 100 = " + y.pct.toFixed(1) + "%",
      as: t("المقارنة بين أول وآخر سنة فقط، ومش مسار سنوي. النسبتين مش جمعهم هو نمو الإنتاج بالضبط، لأن الإنتاج = مساحة × إنتاجية والتفاعل بينهم بيضيف جزءاً.",
            "The comparison uses only the first and latest years, not the annual path. Adding the two percentages is not exactly production growth, because production equals area times yield and their interaction adds a part."),
      cn: t("الإنتاجية زادت " + pct(y.pct, 0) + " والمساحة " + pct(a.pct, 0) + "، فالنمو في الحبوب جاي أساساً من الأرض اللي بتدي أكتر، مش من أرض جديدة.",
            "Yield rose " + pct(y.pct, 0) + " and area " + pct(a.pct, 0) + ", so cereal growth comes mainly from land that gives more, not from new land.")
    };
  }
});

ana({
  sec: "land",
  t: ["المحاصيل اللي اختفت من خريطة الأرض", "Crops that disappeared from the land map"],
  s: ["محاصيل لها مساحة منشورة في 1961 ومفيش لها مساحة في 2024", "Crops with a published area in 1961 and none in 2024"],
  inds: ["P328_5312", "P780_5312", "P771_5312"],
  ex: {
    what: ["بيعدد المحاصيل اللي كانت لها مساحة محصودة في 1961 ومابقاش لها مساحة في 2024، ويسميها.",
           "It counts the crops that had a harvested area in 1961 and no longer have one in 2024, and names them."],
    ana: ["زي ما تقارن دفاتر مزرعة قديمة بدفاتر السنة دي: فيه أصناف اتزرعت زمان ومش موجودة دلوقتي.",
          "Like comparing an old farm ledger with this year's: some varieties were grown then and are gone now."],
    where: ["عنصر المساحة المحصودة (5312) في 1961 و2024 لكل بند، والبنود الإجمالية مستبعدة.",
            "The harvested-area element (5312) in 1961 and 2024 for every item, with aggregates excluded."],
    why: ["الاختفاء مش تفصيلة: معناه أرض ومياه وطلب اتحولوا لمحاصيل تانية، وساعات مهارات ومعرفة ضاعت.",
          "Disappearance is not a detail: it means land, water and demand moved to other crops, and sometimes skills and knowledge were lost."]
  },
  run: function () {
    var gone = [], added = [];
    ITEMS.forEach(function (it) {
      if (isAgg(it.code)) return;
      var c = ser(it.code, "5312"); if (!c) return;
      var a = val(c, 1961), b = val(c, 2024);
      if (a > 0 && (b === null || b === 0)) gone.push({ it: it, v: a });
      if ((a === null || a === 0) && b > 0) added.push({ it: it, v: b });
    });
    gone.sort(function (x, y) { return y.v - x.v; });
    if (!gone.length && !added.length) return miss();
    return {
      html: figs([
        [t("اختفت من 1961 لـ2024", "Gone since 1961"), String(gone.length), t("محصول", "crops"), ""],
        [t("ظهرت في نفس المدة", "Appeared in the same span"), String(added.length), t("محصول", "crops"), ""],
        [t("أكبر مساحة اختفت", "Largest lost area"), gone.length ? fmt(gone[0].v, 0) : "—", t("هكتار", "ha"), gone.length ? itemName(gone[0].it.code) + " " + 1961 : ""]
      ]) + tbl([t("المحصول", "Crop"), t("المساحة 1961 (هكتار)", "Area 1961 (ha)")],
        gone.slice(0, 12).map(function (g) { return [esc(itemName(g.it.code)), fmt(g.v, 0)]; })) +
        (added.length ? tbl([t("المحصول الجديد", "New crop"), t("المساحة 2024 (هكتار)", "Area 2024 (ha)")],
          added.slice(0, 8).map(function (g) { return [esc(itemName(g.it.code)), fmt(g.v, 0)]; })) : ""),
      f: "gone = { item : area(1961) > 0 and (area(2024) is missing or 0) }\nadded = { item : (area(1961) is missing or 0) and area(2024) > 0 }",
      as: t("«مفيش مساحة» مش معناه بالضرورة «مفيش زراعة»: ممكن المحصول بقى مدمج في بند تاني، أو بقى تحت الحد اللي الفاو بتنشر عنده. البرنامج بيقول الاختفاء من الجدول، مش من الأرض.",
            "“No area” does not necessarily mean “no crop”: the item may have been merged into another or fallen below the threshold at which FAO publishes. The app reports disappearance from the table, not from the land."),
      cn: t(gone.length + " محصول كان له مساحة سنة 1961 ومابقاش له مساحة سنة 2024، و" + added.length + " محصول ظهر في نفس المدة. خريطة المحاصيل المصرية اتغيرت مش بس في الأحجام، لكن في الأصناف نفسها.",
            gone.length + " crops had a published area in 1961 and none in 2024, while " + added.length + " appeared over the same span. Egypt's crop map changed not only in size but in the crops themselves.")
    };
  }
});

ana({
  sec: "land",
  t: ["المساحة المحصودة الكلية سنة 2024: كام هكتار بيتزرع؟", "Total harvested area in 2024: how many hectares carry a crop?"],
  s: ["مجموع مساحات المحاصيل المنشورة، مع تنبيه إنه مش مساحة الأرض الزراعية", "The sum of published crop areas, with the warning that it is not agricultural land"],
  inds: ["P15_5312", "P116_5312"],
  ex: {
    what: ["بيجمع مساحات كل المحاصيل اللي لها مساحة منشورة سنة 2024، ويوضح الفرق بين الرقم ده ومساحة الأرض الزراعية في مصر.",
           "It adds up the areas of every crop with a published area in 2024, and explains the difference between that number and Egypt's agricultural land area."],
    ana: ["زي ما تجمع مساحات كل الأوض في الحوش: لو نفس الأرض اتزرعت مرتين في السنة، مجموع الأوض أكبر من مساحة الحوش.",
          "Like adding up all the beds in a garden: if the same ground is planted twice a year, the sum of the beds exceeds the garden."],
    where: ["عنصر 5312 لسنة 2024 لكل البنود الفرعية (البنود الإجمالية مستبعدة). المصدر مايحملش رقم مساحة الأرض الزراعية، فالبرنامج مايخترعوش.",
            "Element 5312 for 2024 across sub-items (aggregates excluded). The source carries no figure for agricultural land area, so the app does not invent one."],
    why: ["عشان ماتقارنش «مساحة المحاصيل» بـ«مساحة مصر الزراعية» على إنهم نفس الحاجة، وده خطأ شائع.",
          "So you never treat “crop area” and “Egypt's farmed land” as the same thing, a common mistake."]
  },
  run: function () {
    var rows = itemRows("5312", 2024, { noAgg: true });
    if (!rows.length) return miss();
    var total = sum(rows.map(function (r) { return r.v; }));
    var cereals = val("P1717_5312", 2024), veg = val("P1735_5312", 2024), fruit = val("P1738_5312", 2024);
    return {
      html: figs([
        [t("مجموع مساحات المحاصيل", "Sum of crop areas"), fmt(total, 0), t("هكتار", "ha"), "2024"],
        [t("منها حبوب", "of which cereals"), fmt(cereals, 0), t("هكتار", "ha"), pct(ratio(cereals, total), 1)],
        [t("منها خضراوات", "of which vegetables"), fmt(veg, 0), t("هكتار", "ha"), pct(ratio(veg, total), 1)],
        [t("منها فواكه", "of which fruit"), fmt(fruit, 0), t("هكتار", "ha"), pct(ratio(fruit, total), 1)]
      ]),
      f: "total = Σ area(crop, 2024) over sub-items = " + fmt(total, 0) + " ha\ncereals + vegetables + fruit = " + fmt(cereals + veg + fruit, 0) + " ha = " + ratio(cereals + veg + fruit, total).toFixed(1) + "% of the total",
      as: t("المجموع بيجمع محاصيل، مش أرض: محصول بيتزرع مرتين في السنة بيحسب مرتين. والمصدر مايحملش مساحة الأرض الزراعية، فمفيش مقارنة معاها هنا.",
            "The sum adds crops, not land: a crop grown twice a year is counted twice. The source carries no farmed-land figure, so no comparison with it is made here."),
      cn: t("مجموع مساحات المحاصيل سنة 2024 هو " + fmt(total, 0) + " هكتار، منها الحبوب والخضراوات والفواكه " + pct(ratio(cereals + veg + fruit, total), 1) + ". الرقم ده أكبر من الأرض الفعلية لأن جزء من الأرض بيتزرع أكتر من مرة.",
            "The sum of crop areas in 2024 is " + fmt(total, 0) + " hectares, of which cereals, vegetables and fruit are " + pct(ratio(cereals + veg + fruit, total), 1) + ". That is larger than the physical land because part of it is planted more than once.")
    };
  }
});
