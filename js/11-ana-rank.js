/* ============================================================================
   Analyses — section 8: ranking, composition, diversification
   ========================================================================== */
sec("rank", "الترتيب والتركيب", "Ranking and composition");

ana({
  sec: "rank",
  t: ["أكبر عشرة محاصيل بالإنتاج سنة 2024", "The ten largest crops by production in 2024"],
  s: ["إنتاج كل محصول بالطن، والبنود الإجمالية مستبعدة", "Production of each crop in tonnes, with aggregate items excluded"],
  inds: ["P15_5510", "P156_5510", "P116_5510"],
  ex: {
    what: ["بيرتب المحاصيل بإنتاجها بالطن في 2024، بدون البنود الإجمالية، عشان الترتيب يبقى بين منتجات فعلية.",
           "It ranks crops by 2024 output in tonnes, without aggregate items, so the ranking compares actual products."],
    ana: ["زي ما ترتب محصول حقل بالميزان: مين أثقل، بغض النظر عن سعره.",
          "Like ranking a field's harvest on a scale: which is heaviest, regardless of price."],
    where: ["ملف الإنتاج، عنصر 5510 لسنة 2024، بنود فرعية فقط.",
            "The production file, element 5510 for 2024, sub-items only."],
    why: ["الوزن بيقول حجم الموارد المستخدمة، ومش القيمة. مقارنته بسعر السوق بتوضح الفرق بين «أكبر محصول» و«أهم محصول».",
          "Weight shows the volume of resources used, not value. Comparing it with market price shows the difference between “largest crop” and “most valuable crop”."]
  },
  run: function () {
    var rows = itemRows("5510", 2024, { noAgg: true }).sort(function (a, b) { return b.v - a.v; });
    if (rows.length < 5) return miss();
    var top = rows.slice(0, 10), total = sum(rows.map(function (r) { return r.v; }));
    return {
      html: svgBars(top.map(function (r, i) { return { label: itemName(r.item.code), v: r.v / 1e6, year: r.y, color: COLORS[i % COLORS.length] }; }), { dec: 2, ml: 210, aria: t("أكبر المحاصيل", "Largest crops") }) +
        figs([
          [t("أكبر محصول", "Largest crop"), itemName(top[0].item.code), "", fmt(top[0].v, 0) + t(" طن", " t")],
          [t("نصيبه من الوزن", "Its share of weight"), pct(ratio(top[0].v, total), 1), "", ""],
          [t("نصيب الخمسة", "Top five share"), pct(ratio(sum(top.slice(0, 5).map(function (r) { return r.v; })), total), 1), "", ""],
          [t("عدد المحاصيل", "Crops with output"), String(rows.length), "", "2024"]
        ]),
      f: "share = production(item) / Σ production(all sub-items) × 100\n" + top.slice(0, 5).map(function (r) { return itemName(r.item.code) + ": " + fmt(r.v, 0) + " t"; }).join("\n"),
      as: t("الجمع هنا بين منتجات مختلفة الوزن والقيمة (قصب وطماطم وقمح)، فالمجموع مش معناه «إنتاج زراعي» بمعنى اقتصادي، لكنه مقياس وزن صالح للترتيب. البنود الإجمالية مستبعدة.",
            "The total here mixes products of very different weight and value (cane, tomatoes, wheat), so it is not “agricultural output” in an economic sense, but it is a valid weight measure for ranking. Aggregates are excluded."),
      cn: t("أكبر محصول بالوزن " + itemName(top[0].item.code) + " بـ" + fmt(top[0].v / 1e6, 2) + " مليون طن، وأكبر خمسة " + pct(ratio(sum(top.slice(0, 5).map(function (r) { return r.v; })), total), 1) + " من وزن المحاصيل. الأوزان الكبيرة بتيجي من محاصيل مائية وسكرية.",
            "The largest crop by weight is " + itemName(top[0].item.code) + " with " + fmt(top[0].v / 1e6, 2) + " million tonnes, and the top five are " + pct(ratio(sum(top.slice(0, 5).map(function (r) { return r.v; })), total), 1) + " of crop weight. The big weights come from water-heavy and sugar crops.")
    };
  }
});

ana({
  sec: "rank",
  t: ["تركيبة الفواكه: نصيب الموالح", "Fruit composition: the citrus share"],
  s: ["نصيب بند الموالح من إجمالي الفواكه، ومقارنته بأكبر فاكهة منفردة", "Citrus's share of total fruit, against the largest single fruit"],
  inds: ["P1804_5510", "P1738_5510", "P490_5510"],
  ex: {
    what: ["بيحسب نصيب الموالح (بند إجمالي منشور) من إجمالي الفواكه، ونصيب البرتقال (فاكهة منفردة) من نفس الإجمالي.",
           "It computes citrus's share (a published total) of all fruit, and oranges' share (a single fruit) of the same total."],
    ana: ["زي ما تشوف سلة فواكه: كام برتقالة من كل عشر فواكه؟ ده بيقول تركيز المحصول وأيضاً تركيز المخاطر.",
          "Like looking at a fruit basket: how many oranges out of every ten fruits? That shows crop concentration and risk concentration."],
    where: ["البند 1804 (الموالح، إجمالي) والبند 490 (البرتقال) مقابل البند 1738 (الفواكه، إجمالي)، عنصر 5510.",
            "Item 1804 (citrus total) and item 490 (oranges) against item 1738 (fruit total), element 5510."],
    why: ["لو نصيب فاكهة واحدة كبير، فصدمة في سوقها أو في مرض يصيبها بتتحول لصدمة في كل الفواكه.",
          "If one fruit's share is large, a shock in its market or a disease affecting it becomes a shock to all fruit."]
  },
  run: function () {
    var c = latest("P1804_5510"), o = latest("P490_5510"), f = latest("P1738_5510");
    if (!c || !f) return miss();
    return {
      html: figs([
        [t("إجمالي الفواكه " + f.y, "Total fruit " + f.y), fmt(f.v, 0), t("طن", "tonnes"), ""],
        [t("الموالح " + c.y, "Citrus " + c.y), fmt(c.v, 0), t("طن", "tonnes"), pct(ratio(c.v, f.v), 1)],
        [t("البرتقال " + (o ? o.y : ""), "Oranges " + (o ? o.y : "")), o ? fmt(o.v, 0) : "—", t("طن", "tonnes"), o ? pct(ratio(o.v, f.v), 1) : "—"],
        [t("باقي الفواكه", "Other fruit"), fmt(f.v - c.v, 0), t("طن", "tonnes"), pct(ratio(f.v - c.v, f.v), 1)]
      ]),
      f: "citrus share = citrus(1804, " + c.y + ") / fruit(1738, " + f.y + ") × 100 = " + fmt(c.v, 0) + " / " + fmt(f.v, 0) + " = " + ratio(c.v, f.v).toFixed(1) + "%\n" +
         "orange share = " + fmt(o ? o.v : 0, 0) + " / " + fmt(f.v, 0) + " = " + (o ? ratio(o.v, f.v).toFixed(1) : "—") + "%",
      as: t("الموالح بند إجمالي منشور والبرتقال بند فرعي جوّاه، فمينفعش تجمعهم. الباقي محسوب بالطرح من الإجمالي، ومش نوع واحد.",
            "Citrus is a published total and oranges a sub-item inside it, so they cannot be added. The remainder is by subtraction from the total and is not one kind of fruit."),
      cn: t("الموالح " + pct(ratio(c.v, f.v), 1) + " من الفواكه سنة " + f.y + "، والبرتقال لوحده " + (o ? pct(ratio(o.v, f.v), 1) : "—") + ". تركيز عالٍ في محصول واحد، وده اللي بيخلي الموالح قصة تصدير كبيرة وأيضاً نقطة ضعف.",
            "Citrus is " + pct(ratio(c.v, f.v), 1) + " of fruit in " + f.y + ", oranges alone " + (o ? pct(ratio(o.v, f.v), 1) : "—") + ". High concentration in one crop, which makes citrus both a big export story and a point of weakness.")
    };
  }
});

ana({
  sec: "rank",
  t: ["تركيبة الخضراوات: الطماطم والبصل والبطاطس", "Vegetable composition: tomatoes, onions and potatoes"],
  s: ["نصيب أكبر ثلاثة محاصيل من إجمالي الخضراوات", "The three largest crops' share of total vegetables"],
  inds: ["P388_5510", "P403_5510", "P116_5510", "P1735_5510"],
  ex: {
    what: ["بيحسب نصيب الطماطم والبصل والبطاطس من إجمالي إنتاج الخضراوات في آخر سنة.",
           "It computes the shares of tomatoes, onions and potatoes in total vegetable output in the latest year."],
    ana: ["زي ما تقسم ثلاجة الخضر: كام كيلو طماطم من كل عشرة كيلو خضر؟",
          "Like dividing a vegetable fridge: how many kilos of tomatoes out of every ten kilos of vegetables?"],
    where: ["البند 1735 (الخضراوات، إجمالي) والبنود 388 و403 و116، عنصر 5510. ملاحظة: البطاطس في المصدر من فئة الجذور والدرنات، ومش داخلة في بند الخضراوات الإجمالي.",
            "Item 1735 (vegetables total) and items 388, 403 and 116, element 5510. Note: in the source, potatoes belong to roots and tubers and are not inside the vegetables total."],
    why: ["التركيز في خضر قليلة معناه إن سلة الخضر المصرية بسيطة، وده بيفيد التصدير وبيزود خطر السوق في نفس الوقت.",
          "Concentration in a few vegetables means Egypt's vegetable basket is simple, which helps exports and raises market risk at the same time."]
  },
  run: function () {
    var v = latest("P1735_5510"), t1 = latest("P388_5510"), o1 = latest("P403_5510"), p1 = latest("P116_5510");
    if (!v) return miss();
    return {
      html: figs([
        [t("إجمالي الخضراوات " + v.y, "Total vegetables " + v.y), fmt(v.v, 0), t("طن", "tonnes"), ""],
        [t("الطماطم", "Tomatoes"), t1 ? fmt(t1.v, 0) : "—", t("طن", "tonnes"), t1 ? pct(ratio(t1.v, v.v), 1) : "—"],
        [t("البصل الجاف", "Dry onions"), o1 ? fmt(o1.v, 0) : "—", t("طن", "tonnes"), o1 ? pct(ratio(o1.v, v.v), 1) : "—"],
        [t("البطاطس (خارج الإجمالي)", "Potatoes (outside the total)"), p1 ? fmt(p1.v, 0) : "—", t("طن", "tonnes"), p1 ? pct(ratio(p1.v, v.v), 1) + t(" من الخضر", " of vegetables") : "—"]
      ]),
      f: "share = crop(5510) / vegetables total(1735, " + v.y + ") × 100\n" +
         "tomatoes = " + fmt(t1 ? t1.v : 0, 0) + " / " + fmt(v.v, 0) + " = " + (t1 ? ratio(t1.v, v.v).toFixed(1) : "—") + "%\n" +
         "onions = " + fmt(o1 ? o1.v : 0, 0) + " / " + fmt(v.v, 0) + " = " + (o1 ? ratio(o1.v, v.v).toFixed(1) : "—") + "%",
      as: t("البطاطس معروضة للمقارنة لكنها مش جزء من بند الخضراوات الإجمالي في تصنيف فاوستات، فالنسبة بتاعتها للمقارنة فقط ومش بتتجمع مع التانيين.",
            "Potatoes are shown for comparison but are not part of the vegetables total in FAO's classification, so their ratio is for comparison only and is not added to the others."),
      cn: t("الطماطم " + (t1 ? pct(ratio(t1.v, v.v), 1) : "—") + " والبصل " + (o1 ? pct(ratio(o1.v, v.v), 1) : "—") + " من الخضراوات. الطماطم هي أكبر محصول خضر في مصر، والبصل هو أهم خضر تصديري، والاتنين مع بعض بيشكلوا قلب سلة الخضر.",
            "Tomatoes are " + (t1 ? pct(ratio(t1.v, v.v), 1) : "—") + " and onions " + (o1 ? pct(ratio(o1.v, v.v), 1) : "—") + " of vegetables. Tomatoes are Egypt's largest vegetable and onions its most important vegetable export, and together they form the core of the basket.")
    };
  }
});

ana({
  sec: "rank",
  t: ["تنوع المحاصيل: 1961 مقابل 2024", "Crop diversity: 1961 against 2024"],
  s: ["عدد المحاصيل اللي لها إنتاج موجب في السنتين", "The number of crops with positive output in both years"],
  inds: ["P328_5510", "P572_5510"],
  ex: {
    what: ["بيعد المحاصيل اللي لها إنتاج موجب في 1961 و2024، ويقارن العددين.",
           "It counts the crops with positive output in 1961 and in 2024, and compares the two counts."],
    ana: ["زي ما تقارن عدد الأصناف في سوق قديم بسوق النهاردة: التنوع نفسه بيتغير، مش بس الكميات.",
          "Like comparing the number of products in an old market with today's: diversity itself changes, not just volumes."],
    where: ["ملف الإنتاج، عنصر 5510، البنود الفرعية فقط، في 1961 و2024.",
            "The production file, element 5510, sub-items only, in 1961 and 2024."],
    why: ["التنوع بيدعم الأمن الغذائي والدخل، لكنه بيصعّب الإدارة والإحصاء. الرقم بيقول الاتجاه مش الحكم.",
          "Diversity supports food security and income but complicates management and statistics. The number shows direction, not a verdict."]
  },
  run: function () {
    function cnt(y) {
      var n = 0;
      ITEMS.forEach(function (it) {
        if (isAgg(it.code)) return;
        var c = ser(it.code, "5510");
        if (c && (val(c, y) || 0) > 0) n++;
      });
      return n;
    }
    var a = cnt(1961), b = cnt(2024);
    return {
      html: figs([
        [t("محاصيل لها إنتاج 1961", "Crops with output 1961"), String(a), "", ""],
        [t("محاصيل لها إنتاج 2024", "Crops with output 2024"), String(b), "", ""],
        [t("الفرق", "Change"), sgn(b - a, 0), t("محصول", "crops"), ""],
        [t("إجمالي بنود الإنتاج", "All production items"), String(ITEMS.filter(function (it) { return ser(it.code, "5510"); }).length), "", ""]
      ]),
      f: "count = number of sub-items with production(5510, year) > 0\n1961: " + a + " ; 2024: " + b,
      as: t("العدّ على البنود الفرعية فقط. بند ممكن يختفي من الجدول لأنه اتدمج في بند تاني، فالنقص مش بالضرورة نقص في التنوع الحقيقي.",
            "Only sub-items are counted. An item can disappear from the table because it was merged into another, so a fall is not necessarily a fall in real diversity."),
      cn: t("عدد المحاصيل اللي لها إنتاج موجب " + (b >= a ? "زاد" : "قل") + " من " + a + " إلى " + b + " بين 1961 و2024. التنوع في الأصناف شبه ثابت، واللي اتغير هو أحجام كل محصول.",
            "The number of crops with positive output " + (b >= a ? "rose" : "fell") + " from " + a + " to " + b + " between 1961 and 2024. Diversity in kinds is nearly unchanged; what changed is each crop's size.")
    };
  }
});

ana({
  sec: "rank",
  t: ["اللحوم ولا الألبان: مين نما أسرع؟", "Meat or milk: which grew faster?"],
  s: ["مقارنة النمو السنوي المركب للاثنين على المدى الكامل", "Comparing the compound annual growth of both over the full span"],
  inds: ["P1765_5510", "P1780_5510"],
  ex: {
    what: ["بيحسب النمو السنوي المركب لإجمالي اللحوم وإجمالي الألبان، ويقارن الرقمين والحجم النهائي.",
           "It computes compound annual growth for total meat and total milk, and compares both the rates and the final sizes."],
    ana: ["زي ما تقارن فرعين في مصنع: مين كبر أسرع، ومين بقى أكبر في الآخر.",
          "Like comparing two branches of a factory: which grew faster, and which ended up larger."],
    where: ["البندان 1765 و1780، عنصر 5510، بالطن.",
            "Items 1765 and 1780, element 5510, in tonnes."],
    why: ["اللبن واللحم بيتنافسوا على نفس الموارد (أرض، مياه، أعلاف)، والفرق في النمو بيقول حاجة عن اختيار المربين.",
          "Milk and meat compete for the same resources (land, water, feed), and the difference in growth says something about herders' choices."]
  },
  run: function () {
    var m = chg("P1765_5510", 0, 9999), k = chg("P1780_5510", 0, 9999);
    if (!m.ok || !k.ok) return miss();
    var lines = [
      { label: t("اللحوم", "Meat"), color: COLORS[2], pts: yrs("P1765_5510").map(function (y) { return [y, val("P1765_5510", y)]; }) },
      { label: t("الألبان", "Milk"), color: COLORS[1], pts: yrs("P1780_5510").map(function (y) { return [y, val("P1780_5510", y)]; }) }
    ];
    return {
      html: legend(lines) + svgLine(lines, { y0: 1961, y1: 2024, dec: 0, aria: t("اللحوم والألبان", "Meat and milk"), fmtY: function (v) { return big(v, 1); } }) +
        figs([
          [t("اللحوم " + m.y1, "Meat " + m.y1), fmt(m.b, 0), t("طن", "tonnes"), pct(m.cagr * 100, 2)],
          [t("الألبان " + k.y1, "Milk " + k.y1), fmt(k.b, 0), t("طن", "tonnes"), pct(k.cagr * 100, 2)],
          [t("الفرق في المعدل", "Rate difference"), pct((k.cagr - m.cagr) * 100, 2), t("نقطة", "points"), t("لصالح الألبان", "in milk's favour")],
          [t("نسبة الألبان لللحوم", "Milk to meat ratio"), fmt(k.b / m.b, 2), "", t("آخر سنة", "latest year")]
        ]),
      f: "CAGR(meat) = (" + fmt(m.b, 0) + " / " + fmt(m.a, 0) + ")^(1/" + (m.y1 - m.y0) + ") − 1 = " + (m.cagr * 100).toFixed(2) + "%\n" +
         "CAGR(milk) = (" + fmt(k.b, 0) + " / " + fmt(k.a, 0) + ")^(1/" + (k.y1 - k.y0) + ") − 1 = " + (k.cagr * 100).toFixed(2) + "%",
      as: t("الاثنان بالطن، لكن اللحم واللبن منتجان مختلفان في القيمة والسعر، فالمقارنة في الحجم مش في القيمة.",
            "Both are in tonnes, but meat and milk differ in value and price, so the comparison is volume, not value."),
      cn: t("الألبان " + fmt(k.b, 0) + " طن واللحوم " + fmt(m.b, 0) + " طن سنة " + k.y1 + ". الألبان أكبر حجماً وأسرع نمواً، وده بيقول إن المربي بيفضّل اللبن لأنه دخل يومي.",
            "Milk is " + fmt(k.b, 0) + " tonnes and meat " + fmt(m.b, 0) + " tonnes in " + k.y1 + ". Milk is both larger and faster growing, suggesting herders prefer it because it gives daily income.")
    };
  }
});

ana({
  sec: "rank",
  t: ["أي محصول حسّن إنتاجيته أكتر من 1961؟", "Which crop improved its yield most since 1961?"],
  s: ["ترتيب المحاصيل بنسبة تحسن إنتاجيتها بين أول وآخر سنة", "Crops ranked by the percentage improvement in yield from first to last year"],
  inds: ["P15_5412", "P56_5412", "P27_5412"],
  ex: {
    what: ["بيحسب نسبة تحسن الإنتاجية لكل محصول بين أول سنة وآخر سنة، ويرتب المحاصيل على أساس النسبة.",
           "It computes the percentage improvement in yield for each crop between its first and latest year, and ranks crops by that percentage."],
    ana: ["زي ما تقارن طالبين بدأوا من نفس الدرجة: مين كسب درجات أكتر في نفس المدة؟",
          "Like comparing two students who started at the same mark: who gained more over the same period?"],
    where: ["عنصر 5412 (كجم/هكتار) لكل محصول له أول وآخر سنة.",
            "Element 5412 (kg/ha) for every crop with a first and a latest year."],
    why: ["التحسن في الإنتاجية هو الطريق الوحيد اللي ممكن يستمر في بلد محدود الأرض، فمعرفة مين نجح فيه بتفيد التوسع في غيره.",
          "Yield improvement is the only path that can continue in a land-scarce country, so knowing which crops succeeded informs extending it to others."]
  },
  run: function () {
    var rows = [];
    ITEMS.forEach(function (it) {
      if (isAgg(it.code)) return;
      var c = ser(it.code, "5412"); if (!c) return;
      var a = earliest(c), b = latest(c);
      if (!a || !b || a.y === b.y || !a.v || !b.v || yrs(c).length < 20) return;
      rows.push({ it: it, a: a, b: b, g: (b.v - a.v) / a.v * 100 });
    });
    rows.sort(function (x, y) { return y.g - x.g; });
    if (rows.length < 5) return miss();
    var top = rows.slice(0, 10);
    return {
      html: svgBars(top.map(function (r, i) { return { label: itemName(r.it.code), v: r.g, year: r.b.y, color: COLORS[i % COLORS.length] }; }), { dec: 0, ml: 210, aria: t("تحسن الإنتاجية", "Yield improvement") }) +
        tbl([t("المحصول", "Crop"), t("أول سنة", "First"), t("آخر سنة", "Latest"), t("التحسن", "Improvement")],
          top.map(function (r) { return [esc(itemName(r.it.code)), fmt(r.a.v, 0) + " (" + r.a.y + ")", fmt(r.b.v, 0) + " (" + r.b.y + ")", pct(r.g, 0)]; })),
      f: "improvement = (yield(latest) − yield(first)) / yield(first) × 100\n" + top.slice(0, 5).map(function (r) { return itemName(r.it.code) + ": " + fmt(r.a.v, 0) + " → " + fmt(r.b.v, 0) + " = " + r.g.toFixed(0) + "%"; }).join("\n"),
      as: t("الترتيب بين محاصيل بدأت من نقاط مختلفة: محصول بدأ بإنتاجية منخفضة أسهل إنه يضاعفها. فالنسبة للعرض، مش للمقارنة بين محصول وآخر على إنهم نفس الحاجة.",
            "The ranking compares crops that started from different levels: a crop that began with low yield finds doubling easier. The percentage is for display, not for comparing one crop against another as if they were the same."),
      cn: t("أكبر تحسن في الإنتاجية " + itemName(top[0].it.code) + " بنسبة " + pct(top[0].g, 0) + "، من " + fmt(top[0].a.v, 0) + " إلى " + fmt(top[0].b.v, 0) + " كجم/هكتار. التحسن الكبير في محصول واحد بيوريك إن الإمكانية موجودة، مش إنها سهلة.",
            "The largest yield improvement is " + itemName(top[0].it.code) + " at " + pct(top[0].g, 0) + ", from " + fmt(top[0].a.v, 0) + " to " + fmt(top[0].b.v, 0) + " kg/ha. A large gain in one crop shows the possibility exists, not that it is easy.")
    };
  }
});
