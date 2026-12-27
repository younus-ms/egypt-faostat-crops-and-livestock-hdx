/* Part 9: livestock in more depth — added in v2 */
sec("live2", "الثروة الحيوانية: تفكيك أعمق", "Livestock: a deeper split");

/* 89 */
ana({
  sec: "live2",
  t: ["ألبان الأبقار: القطيع كبر ولا البقرة أنتجت أكتر؟", "Cow milk: did the herd grow or did each cow produce more?"],
  s: ["تفكيك نمو ألبان الأبقار 1961–2024 إلى عدد الحيوانات وإنتاجية الرأس", "Splitting cow-milk growth 1961–2024 into animal numbers and output per head"],
  inds: ["P882_5510", "P882_5318", "P882_5417"],
  ex: {
    what: ["الحليب = عدد الحيوانات × إنتاج الرأس. التحليل بيفصل الزيادة لجزء جاي من حيوانات أكتر وجزء جاي من رأس أنتج أكتر.",
           "Milk equals animals times output per animal. The analysis splits the rise into more animals and more milk per animal."],
    ana: ["زي ما تسأل: زيادة إنتاج المخبز جاية من فرن جديد ولا من نفس الفرن بشغل أحسن؟",
          "Like asking whether the bakery's extra output came from a new oven or from the same oven run better."],
    where: ["البند 882 (حليب الأبقار الخام): الإنتاج 5510، عدد الحيوانات المنتجة 5318، إنتاجية الرأس 5417.",
            "Item 882 (raw cow milk): production 5510, milk animals 5318, yield per animal 5417."],
    why: ["لو الزيادة من الحيوانات، يبقى العلف والأرض هما القيد. لو من إنتاجية الرأس، يبقى التحسين في السلالات والتغذية هو المفتاح.",
          "Growth from animals hits feed and land limits; growth from yield per head points to breeding and feeding as the lever."]
  },
  run: function () {
    var p0 = atYear("P882_5510", 1961), p1 = latest("P882_5510"), n0 = atYear("P882_5318", 1961), n1 = latest("P882_5318");
    if (!p0 || !p1 || !n0 || !n1) return miss();
    var y0 = p0.v * 1000 / n0.v, y1 = p1.v * 1000 / n1.v;
    var herdEff = (n1.v - n0.v) * (y0 + y1) / 2, yieldEff = (y1 - y0) * (n0.v + n1.v) / 2;
    var tot = p1.v - p0.v;
    return {
      html: figs([
        [t("الحيوانات " + n0.y, "Animals " + n0.y), fmt(n0.v, 0), t("رأس", "head"), ""],
        [t("الحيوانات " + n1.y, "Animals " + n1.y), fmt(n1.v, 0), t("رأس", "head"), pct((n1.v - n0.v) / n0.v * 100, 0)],
        [t("إنتاج الرأس " + n0.y, "Per head " + n0.y), fmt(y0, 0), t("كجم/سنة", "kg/yr"), ""],
        [t("إنتاج الرأس " + n1.y, "Per head " + n1.y), fmt(y1, 0), t("كجم/سنة", "kg/yr"), pct((y1 - y0) / y0 * 100, 0)],
        [t("أثر الحيوانات", "Animal effect"), pct(ratio(herdEff, tot), 0), "", ""],
        [t("أثر الإنتاجية", "Yield effect"), pct(ratio(yieldEff, tot), 0), "", ""]
      ]),
      f: "milk = animals × yield_per_head\nanimal effect = (N1 − N0) × (Y0 + Y1)/2 = " + fmt(herdEff, 0) + " t\nyield effect = (Y1 − Y0) × (N0 + N1)/2 = " + fmt(yieldEff, 0) + " t\ntotal change = " + fmt(tot, 0) + " t",
      as: t("إنتاجية الرأس محسوبة هنا = الإنتاج × 1000 ÷ عدد الحيوانات، وده بيعيد بناء رقم الفاو (5417) بدل ما يعتمد عليه، عشان نتحقق من الاتساق.",
            "Output per head here is production × 1000 ÷ animals, which rebuilds FAO's own series (5417) rather than trusting it, as a consistency check."),
      cn: t("ألبان الأبقار زادت من " + fmt(p0.v, 0) + " لـ" + fmt(p1.v, 0) + " طن، و" + pct(ratio(yieldEff, tot), 0) + " من الزيادة جاي من إنتاج الرأس و" + pct(ratio(herdEff, tot), 0) + " من زيادة عدد الحيوانات. " + (ratio(yieldEff, tot) > 50 ? "ده معناه إن مكسب الألبان جه من تحسين البقرة نفسها، والقيد الحقيقي بقى العلف والسلالة مش عدد الرؤوس." : "ده معناه إن التوسع كان بزيادة الحيوانات، والقيد بقى في العلف والأرض."),
            "Cow milk rose from " + fmt(p0.v, 0) + " to " + fmt(p1.v, 0) + " tonnes, with " + pct(ratio(yieldEff, tot), 0) + " of the gain from output per head and " + pct(ratio(herdEff, tot), 0) + " from more animals. " + (ratio(yieldEff, tot) > 50 ? "The dairy gain came from improving the cow, so feed and genetics matter more than head count." : "Expansion came through more animals, so feed and land are the binding limits."))
    };
  }
});

/* 90 */
ana({
  sec: "live2",
  t: ["الجاموس والأبقار: مين بيدّي لبن أكتر؟", "Buffalo and cows: which gives more milk?"],
  s: ["إنتاج الرأس من الجاموس مقابل الأبقار، ونصيب كل نوع من إجمالي الألبان", "Milk per head for buffalo against cows, and each type's share of total milk"],
  inds: ["P951_5510", "P882_5510", "P1780_5510", "P951_5318", "P882_5318"],
  ex: {
    what: ["بيقارن إنتاج الرأس في الجاموس والأبقار في آخر سنة، ويحسب نصيب كل نوع من إجمالي الألبان.",
           "It compares milk per head for buffalo and cows in the latest year and computes each type's share of total milk."],
    ana: ["زي ما تقارن إنتاجية بقرتين من نوعين مختلفين في نفس المزرعة.",
          "Like comparing two cows of different breeds on the same farm."],
    where: ["البند 951 (حليب جاموس خام) و882 (حليب أبقار خام): الإنتاج 5510 وعدد الحيوانات 5318؛ والإجمالي 1780.",
            "Item 951 (raw buffalo milk) and 882 (raw cow milk): production 5510 and animals 5318; total item 1780."],
    why: ["الجاموس هو أساس الألبان التقليدية في مصر، ولو إنتاج رأس الجاموس أقل، فتحسينه أسرع طريق لزيادة الألبان بدون حيوانات إضافية.",
          "Buffalo underpins traditional Egyptian dairy; if its per-head output lags, improving it is the fastest route to more milk without more animals."]
  },
  run: function () {
    var b1 = latest("P951_5510"), b2 = latest("P951_5318"), c1 = latest("P882_5510"), c2 = latest("P882_5318"), T = latest("P1780_5510");
    if (!b1 || !b2 || !c1 || !c2 || !T) return miss();
    var yb = b1.v * 1000 / b2.v, yc = c1.v * 1000 / c2.v;
    return {
      html: figs([
        [t("حليب الجاموس", "Buffalo milk"), fmt(b1.v, 0), t("طن", "tonnes"), pct(b1.v / T.v * 100, 1) + " " + t("من الإجمالي", "of total")],
        [t("حليب الأبقار", "Cow milk"), fmt(c1.v, 0), t("طن", "tonnes"), pct(c1.v / T.v * 100, 1) + " " + t("من الإجمالي", "of total")],
        [t("إنتاج رأس الجاموس", "Buffalo per head"), fmt(yb, 0), t("كجم/سنة", "kg/yr"), ""],
        [t("إنتاج رأس البقرة", "Cow per head"), fmt(yc, 0), t("كجم/سنة", "kg/yr"), ""],
        [t("فرق الرأس", "Head gap"), pct((yc - yb) / yb * 100, 1), "", t("بقرة أعلى", "cow higher")]
      ]),
      f: "per head = production × 1000 / animals\nbuffalo = " + fmt(b1.v, 0) + " × 1000 / " + fmt(b2.v, 0) + " = " + fmt(yb, 0) + " kg\ncow = " + fmt(c1.v, 0) + " × 1000 / " + fmt(c2.v, 0) + " = " + fmt(yc, 0) + " kg",
      as: t("الحساب على الحيوانات المنتجة للحليب فقط، مش على كل القطيع؛ واللبن هنا خام، مش محوّل لمنتجات.",
            "The calculation uses milk-producing animals only, not the whole herd, and the milk is raw rather than processed."),
      cn: t("البقرة بتنتج " + pct((yc - yb) / yb * 100, 1) + " أكتر من الجاموسة في الرأس (" + fmt(yc, 0) + " مقابل " + fmt(yb, 0) + " كجم/سنة)، والجاموس لسه بيدي " + pct(b1.v / T.v * 100, 1) + " من الألبان. " + (yb < yc ? "يعني فيه فجوة إنتاجية في الجاموس، وسدها هو أرخص طريق لزيادة الألبان من غير رؤوس جديدة." : "يعني الجاموس مش أقل كفاءة، والتوسع فيه منطقي."),
            "A cow yields " + pct((yc - yb) / yb * 100, 1) + " more than a buffalo per head (" + fmt(yc, 0) + " against " + fmt(yb, 0) + " kg/yr), yet buffalo still supply " + pct(b1.v / T.v * 100, 1) + " of milk. " + (yb < yc ? "There is a productivity gap in buffalo, and closing it is the cheapest route to more milk without new animals." : "Buffalo are not the less efficient animal, so expanding them is rational."))
    };
  }
});

/* 91 */
ana({
  sec: "live2",
  t: ["الدواجن: من محصول صغير لأكبر مصدر لحم", "Poultry: from a small line to the biggest meat source"],
  s: ["نصيب لحم الدواجن من إجمالي اللحوم، 1961 و1990 و2024", "The poultry share of total meat, 1961, 1990 and 2024"],
  inds: ["P1808_5510", "P1765_5510"],
  ex: {
    what: ["بيقسم إنتاج لحم الدواجن على إجمالي اللحوم المنشور في ثلاث سنوات.",
           "It divides poultry meat output by the published meat total in three years."],
    ana: ["زي ما تشوف مين بقى أكبر بند في فاتورة اللحوم عند الأسرة.",
          "Like seeing which line now dominates a household's meat bill."],
    where: ["البند 1808 (لحم دواجن) والبند 1765 (لحوم، إجمالي منشور)، عنصر 5510.",
            "Item 1808 (poultry meat) and item 1765 (meat, published total), element 5510."],
    why: ["تحول مصدر البروتين الحيواني بيغير احتياجات الأعلاف والمياه والاستيراد، لأن الدواجن أسرع دورة وأقل أرضاً من البقر.",
          "A shift in the protein source changes feed, water and import needs, because poultry cycles faster and uses less land than cattle."]
  },
  run: function () {
    function sh(y) { var a = atYear("P1808_5510", y), b = atYear("P1765_5510", y); return a && b ? { s: a.v / b.v * 100, a: a.v, b: b.v } : null; }
    var a = sh(1961), m = sh(1990), b = sh(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("1961", "1961"), pct(a.s, 1), "", fmt(a.a, 0) + " / " + fmt(a.b, 0) + " " + t("طن", "t")],
        [t("1990", "1990"), m ? pct(m.s, 1) : "—", "", m ? fmt(m.a, 0) + " / " + fmt(m.b, 0) + " " + t("طن", "t") : ""],
        [t("2024", "2024"), pct(b.s, 1), "", fmt(b.a, 0) + " / " + fmt(b.b, 0) + " " + t("طن", "t")],
        [t("التغير", "Change"), sgn(b.s - a.s, 1) + " " + t("نقطة", "pts"), "", ""]
      ]),
      f: "share(y) = poultry(y) / meat_total(y)\n1961 = " + (a.a / a.b * 100).toFixed(1) + "% ; 2024 = " + (b.a / b.b * 100).toFixed(1) + "%",
      as: t("إجمالي اللحوم رقم منشور من الفاو، والدواجن بند جواه. الوزن بالطن، مش بالقيمة، فالدواجن أخف وزناً من قيمة اللحم الأحمر النسبية.",
            "The meat total is published by FAO and poultry sits inside it. The measure is weight, not value, so poultry weighs lighter than red meat's relative value."),
      cn: t("نصيب الدواجن من اللحوم " + (b.s > a.s ? "كبر" : "قل") + " من " + pct(a.s, 1) + " سنة 1961 إلى " + pct(b.s, 1) + " سنة 2024. " + (b.s > 50 ? "ده يعني إن البروتين الحيواني المصري بقى معتمد على الدواجن، وده بيربط سعر اللحم بسعر الذرة والصويا المستوردة." : "ده يعني إن اللحوم الحمراء لسه مسيطرة على الإنتاج بالوزن."),
            "Poultry's share of meat " + (b.s > a.s ? "grew" : "shrank") + " from " + pct(a.s, 1) + " in 1961 to " + pct(b.s, 1) + " in 2024. " + (b.s > 50 ? "Egyptian animal protein now rests on poultry, which ties the price of meat to imported maize and soy." : "Red meat still dominates output by weight."))
    };
  }
});

/* 92 */
ana({
  sec: "live2",
  t: ["وزن الذبيحة: اللحم لكل رأس اتغير؟", "Carcass weight: did meat per head change?"],
  s: ["إنتاج اللحم الأحمر ÷ عدد الحيوانات المذبوحة، 1961 و2024", "Red meat output ÷ animals slaughtered, 1961 and 2024"],
  inds: ["P1806_5510", "P1806_5320"],
  ex: {
    what: ["بيقسم إنتاج اللحم الأحمر على عدد الحيوانات المذبوحة في نفس السنة، ويقارن الرقم بين 1961 و2024.",
           "It divides red meat output by the number of animals slaughtered in the same year and compares 1961 with 2024."],
    ana: ["زي ما تقيس كام كيلو لحمة بتطلع من كل خروف بتذبحه.",
          "Like measuring how many kilos of meat come from each animal slaughtered."],
    where: ["البند 1806 (لحم بقر وجاموس) بعنصر الإنتاج 5510 وعدد الحيوانات المذبوحة 5320.",
            "Item 1806 (beef and buffalo meat) with production 5510 and animals slaughtered 5320."],
    why: ["لو الوزن لكل رأس زاد، يبقى نفس عدد الحيوانات بيدي لحمة أكتر — وده مكسب في الكفاءة مش في حجم القطيع.",
          "If meat per head rose, the same herd yields more meat — a gain in efficiency rather than in herd size."]
  },
  run: function () {
    function w(y) { var p = atYear("P1806_5510", y), n = atYear("P1806_5320", y); return p && n && n.v ? { v: p.v * 1000 / n.v, p: p.v, n: n.v, y: y } : null; }
    var a = w(1961), b = w(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("وزن الذبيحة 1961", "Carcass 1961"), fmt(a.v, 1), t("كجم/رأس", "kg/head"), fmt(a.n, 0) + " " + t("رأس", "head")],
        [t("وزن الذبيحة 2024", "Carcass 2024"), fmt(b.v, 1), t("كجم/رأس", "kg/head"), fmt(b.n, 0) + " " + t("رأس", "head")],
        [t("التغير", "Change"), pct((b.v - a.v) / a.v * 100, 1), "", ""],
        [t("عدد المذبوح 2024", "Slaughtered 2024"), fmt(b.n, 0), t("رأس", "head"), pct((b.n - a.n) / a.n * 100, 1) + " " + t("عن 1961", "vs 1961")]
      ]),
      f: "carcass(y) = output(y) × 1000 / animals(y)\n1961 = " + fmt(a.p, 0) + " × 1000 / " + fmt(a.n, 0) + " = " + a.v.toFixed(1) + " kg\n2024 = " + fmt(b.p, 0) + " × 1000 / " + fmt(b.n, 0) + " = " + b.v.toFixed(1) + " kg",
      as: t("العنصر 5320 هو عدد الحيوانات المذبوحة، ومش عدد القطيع كله. الرقم بيغطي لحم البقر والجاموس معاً، فالتغير ممكن يكون بسبب تغير تركيبة النوعين.",
            "Element 5320 counts animals slaughtered, not the whole herd. The figure covers beef and buffalo together, so a shift in the mix of the two can move it."),
      cn: t("وزن الذبيحة " + (b.v > a.v ? "زاد" : "قل") + " من " + fmt(a.v, 1) + " إلى " + fmt(b.v, 1) + " كجم للرأس، بينما عدد المذبوح " + (b.n > a.n ? "زاد" : "قل") + " " + pct(Math.abs((b.n - a.n) / a.n * 100), 0) + ". " + (b.v > a.v ? "يعني جزء من زيادة اللحمة جاي من كفاءة الذبح والتسمين، مش من رؤوس أكتر." : "يعني الزيادة في اللحمة كانت معتمدة على رؤوس أكتر، والكفاءة لكل رأس ما اتحسنتش."),
            "Carcass weight " + (b.v > a.v ? "rose" : "fell") + " from " + fmt(a.v, 1) + " to " + fmt(b.v, 1) + " kg per head, while slaughters " + (b.n > a.n ? "rose" : "fell") + " " + pct(Math.abs((b.n - a.n) / a.n * 100), 0) + ". " + (b.v > a.v ? "Part of the extra meat came from better finishing and slaughter efficiency, not from more animals." : "Extra meat depended on more animals, and efficiency per head did not improve."))
    };
  }
});

/* 93 */
ana({
  sec: "live2",
  t: ["البيض: دجاج أكتر ولا بيضة أكتر لكل دجاجة؟", "Eggs: more hens or more eggs per hen?"],
  s: ["تفكيك نمو إنتاج البيض إلى عدد الدجاج البياض وإنتاجية الدجاجة", "Splitting egg output growth into laying hens and output per hen"],
  inds: ["P1783_5510", "P1062_5513", "P1783_5313"],
  ex: {
    what: ["بياخد عدد الدجاج البياض وإنتاج البيض لكل دجاجة، ويفصل الزيادة لجزئين.",
           "It takes the number of laying hens and eggs per hen and splits the increase into the two parts."],
    ana: ["زي ما تسأل: زيادة بيض المزرعة من فراخ أكتر ولا من نفس الفراخ بتبيض أكتر؟",
          "Like asking whether a farm's extra eggs came from more hens or from the same hens laying more."],
    where: ["البند 1783 (بيض أساسي) بعنصر الإنتاج 5510 وعدد الدجاج البياض 5313، والبند 1062 (بيض بالقشرة) بعدد البيض 5513.",
            "Item 1783 (eggs, primary) with production 5510 and laying hens 5313; item 1062 (hen eggs in shell) with egg count 5513."],
    why: ["إنتاجية الدجاجة سقف بيولوجي معروف؛ لو النمو جاي من العدد، يبقى العلف والمساحة هما القيد، مش التحسين الوراثي.",
          "Eggs per hen has a biological ceiling; growth from hen numbers means feed and space are the limits, not genetics."]
  },
  run: function () {
    var e0 = atYear("P1062_5513", 1990), e1 = latest("P1062_5513"), n0 = atYear("P1783_5313", 1990), n1 = latest("P1783_5313");
    if (!e0 || !e1 || !n0 || !n1) return miss();
    var y0 = e0.v / n0.v, y1 = e1.v / n1.v;
    var henEff = (n1.v - n0.v) * (y0 + y1) / 2, yieldEff = (y1 - y0) * (n0.v + n1.v) / 2;
    var tot = e1.v - e0.v;
    return {
      html: figs([
        [t("الدجاج البياض " + n1.y, "Laying hens " + n1.y), fmt(n1.v, 0), t("رأس", "head"), pct((n1.v - n0.v) / n0.v * 100, 0) + " " + t("عن 1990", "vs 1990")],
        [t("بيضة/دجاجة " + y0.y, "Eggs/hen " + y0.y), fmt(y0, 0), "", ""],
        [t("بيضة/دجاجة " + y1.y, "Eggs/hen " + y1.y), fmt(y1, 0), "", pct((y1 - y0) / y0 * 100, 1)],
        [t("أثر العدد", "Hen effect"), pct(ratio(henEff, tot), 0), "", ""],
        [t("أثر الإنتاجية", "Yield effect"), pct(ratio(yieldEff, tot), 0), "", ""]
      ]),
      f: "eggs = hens × eggs_per_hen\nhen effect = (N1 − N0) × (Y0 + Y1)/2 = " + fmt(henEff, 0) + "\nyield effect = (Y1 − Y0) × (N0 + N1)/2 = " + fmt(yieldEff, 0) + "\ntotal = " + fmt(tot, 0),
      as: t("العدد 5313 هو الدجاج البياض، مش كل الدواجن؛ والبيض بالعدد (5513) من بند 1062. لو الفاو مش ناشرة العدد لسنة معينة، الحساب بيقف عند آخر سنة مشتركة.",
            "Element 5313 counts laying hens, not all poultry, and the egg count (5513) comes from item 1062. If FAO has not published hens for a year, the calculation stops at the last year both exist."),
      cn: t("إنتاج البيض زاد " + pct((tot / e0.v) * 100, 0) + " من 1990 لـ" + e1.y + "، و" + pct(ratio(yieldEff, tot), 0) + " من الزيادة جاي من إنتاجية الدجاجة و" + pct(ratio(henEff, tot), 0) + " من عدد الدجاج. " + (ratio(yieldEff, tot) > 50 ? "ده معناه إن التحسين جوه المزرعة هو اللي حرك القطاع، والسقف الجاي هيكون بيولوجي مش علفي." : "ده معناه إن النمو جاي من توسع في الأعداد، والعلف والمساحة هما القيد القادم."),
            "Egg output rose " + pct((tot / e0.v) * 100, 0) + " from 1990 to " + e1.y + ", with " + pct(ratio(yieldEff, tot), 0) + " from eggs per hen and " + pct(ratio(henEff, tot), 0) + " from hen numbers. " + (ratio(yieldEff, tot) > 50 ? "Improvement inside the farm drove the sector, and the next ceiling is biological rather than feed." : "Growth came from expanding numbers, and feed and space are the next limit."))
    };
  }
});

/* 94 */
ana({
  sec: "live2",
  t: ["الجمال مقابل الأبقار: مين نما أسرع؟", "Camels against cattle: which herd grew faster?"],
  s: ["النمو السنوي المركب لأعداد الجمال والأبقار والجاموس، 1961–2024", "Compound growth of camel, cattle and buffalo herds, 1961–2024"],
  inds: ["P1126_5111", "P866_5111", "P946_5111"],
  ex: {
    what: ["بيحسب النمو السنوي المركب لعدد كل نوع من 1961 لآخر سنة متاحة.",
           "It computes compound growth in head count for each species from 1961 to the latest available year."],
    ana: ["زي ما تقارن سرعة زيادة عدد سيارات نوعين في مدينة على مدى ستين سنة.",
          "Like comparing how fast two car models multiplied in a city over sixty years."],
    where: ["أعداد القطيع (عنصر 5111) للبند 1126 (جمال)، 866 (أبقار)، 946 (جاموس).",
            "Herd counts (element 5111) for item 1126 (camels), 866 (cattle) and 946 (buffalo)."],
    why: ["الجمال أقل احتياجاً للمياه وأقدر على الأراضي الهامشية، فسرعة نموها بتقول إن كان التوسع الحيواني بيدور على أراضٍ جديدة ولا على نفس الأرض.",
          "Camels need less water and handle marginal land, so their growth rate shows whether livestock expansion is moving to new land or staying put."]
  },
  run: function () {
    var set = [["1126", "الجمال", "Camels"], ["866", "الأبقار", "Cattle"], ["946", "الجاموس", "Buffalo"]], rows = [];
    set.forEach(function (s) {
      var c = ser(s[0], "5111"); if (!c) return;
      var a = earliest(c), b = latest(c);
      if (a && b && b.y > a.y) rows.push([t(s[1], s[2]), fmt(a.v, 0), fmt(b.v, 0), pct((Math.pow(b.v / a.v, 1 / (b.y - a.y)) - 1) * 100, 2)]);
    });
    if (rows.length < 2) return miss();
    return {
      html: tbl([t("النوع", "Species"), t("1961", "1961"), t("آخر سنة", "Latest"), t("النمو السنوي", "Annual growth")], rows),
      f: "CAGR = (head(latest) / head(1961))^(1 / (latest − 1961)) − 1",
      as: t("العنصر 5111 هو عدد الحيوانات في نهاية السنة، مش عدد المذبوح. السلاسل ممكن تبدأ في سنوات مختلفة، والجدول بيوضح أول وآخر قيمة منشورة لكل نوع.",
            "Element 5111 is the year-end head count, not slaughters. Series may start in different years, and the table shows the first and last published value for each species."),
      cn: t("النمو السنوي المركب: " + rows.map(function (r) { return r[0] + " " + r[3]; }).join("، ") + ". " + (parseFloat(String(rows[0][3])) > parseFloat(String(rows[1][3])) ? "الجمال بتنمو أسرع من الأبقار، وده بيقول إن التوسع الحيواني بيدور على أراضٍ هامشية وأقل مياهاً." : "الأبقار بتنمو أسرع من الجمال، فالتوسع فضل على الأرض التقليدية."),
            "Compound annual growth: " + rows.map(function (r) { return r[0] + " " + r[3]; }).join(", ") + ". " + (parseFloat(String(rows[0][3])) > parseFloat(String(rows[1][3])) ? "Camels are growing faster than cattle, which points to expansion onto marginal, low-water land." : "Cattle are growing faster than camels, so expansion stayed on traditional land."))
    };
  }
});

/* 95 */
ana({
  sec: "live2",
  t: ["الحيواني مقابل النباتي: مين كبر أسرع بالوزن؟", "Livestock against crops: which grew faster by weight?"],
  s: ["نسبة وزن الإنتاج الحيواني إلى النباتي، 1961 و2024", "The weight of animal output against crop output, 1961 and 2024"],
  inds: ["P1765_5510", "P1780_5510", "P1735_5510", "P1738_5510", "P1717_5510"],
  ex: {
    what: ["بيجمع اللحوم والألبان كمقياس للحيواني، ويقسمه على مجموع الحبوب والخضراوات والفواكه كمقياس للنباتي، في سنتين.",
           "It adds meat and milk as a livestock measure and divides by cereals plus vegetables plus fruit as a crop measure, in two years."],
    ana: ["زي ما تقارن نصيب الأكل الحيواني من نصيب الأكل النباتي في سلة واحدة.",
          "Like comparing the animal share of a basket with the plant share."],
    where: ["البند 1765 (لحوم) و1780 (ألبان) مقابل 1717 (حبوب) و1735 (خضراوات) و1738 (فواكه) — عنصر 5510.",
            "Item 1765 (meat) and 1780 (milk) against 1717 (cereals), 1735 (vegetables) and 1738 (fruit) — element 5510."],
    why: ["كل كيلو لحمة بيستهلك مياه وأعلاف أضعاف الكيلو نباتي، فتحول النسبة بيقول حاجة عن ضغط الموارد.",
          "Every kilo of meat takes several times the water and feed of a kilo of crops, so the ratio speaks to resource pressure."]
  },
  run: function () {
    function one(y) {
      var m = atYear("P1765_5510", y), k = atYear("P1780_5510", y), c = atYear("P1717_5510", y), v = atYear("P1735_5510", y), f = atYear("P1738_5510", y);
      if (!m || !k || !c || !v || !f) return null;
      var an = m.v + k.v, pl = c.v + v.v + f.v;
      return { y: y, an: an, pl: pl, r: an / pl * 100 };
    }
    var a = one(1961), b = one(2024);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("حيواني 1961", "Animal 1961"), fmt(a.an, 0), t("طن", "t"), pct(a.r, 1) + " " + t("من النباتي", "of crops")],
        [t("حيواني 2024", "Animal 2024"), fmt(b.an, 0), t("طن", "t"), pct(b.r, 1) + " " + t("من النباتي", "of crops")],
        [t("نباتي 2024", "Crops 2024"), fmt(b.pl, 0), t("طن", "t"), ""],
        [t("التغير", "Change"), sgn(b.r - a.r, 1) + " " + t("نقطة", "pts"), "", ""]
      ]),
      f: "ratio(y) = (meat(y) + milk(y)) / (cereals(y) + vegetables(y) + fruit(y)) × 100\n1961 = (" + fmt(a.an, 0) + ") / (" + fmt(a.pl, 0) + ") = " + a.r.toFixed(1) + "%\n2024 = (" + fmt(b.an, 0) + ") / (" + fmt(b.pl, 0) + ") = " + b.r.toFixed(1) + "%",
      as: t("المقارنة بالوزن فقط، واللبن فيه مياه أكتر من اللحم، فالنسبة مش مقياس بروتين ولا سعرات. المجموعات النباتية هي البنود الإجمالية المنشورة.",
            "The comparison is by weight only, and milk carries more water than meat, so the ratio is not a protein or calorie measure. The crop groups are the published aggregates."),
      cn: t("نسبة الوزن الحيواني للنباتي " + (b.r > a.r ? "زادت" : "قلت") + " من " + pct(a.r, 1) + " إلى " + pct(b.r, 1) + ". " + (b.r > a.r ? "ده معناه إن كل طن نباتي بقى بيتحول لكمية حيواني أكبر، وده بيرفع الطلب على العلف والمياه لكل وحدة إنتاج." : "ده معناه إن الإنتاج النباتي كبر أسرع من الحيواني، فالضغط على العلف قل نسبياً."),
            "The animal-to-crop weight ratio " + (b.r > a.r ? "rose" : "fell") + " from " + pct(a.r, 1) + " to " + pct(b.r, 1) + ". " + (b.r > a.r ? "Each tonne of crops now turns into more animal output, raising feed and water demand per unit of production." : "Crop output grew faster than livestock, easing feed pressure relative to total output."))
    };
  }
});

/* 96 */
ana({
  sec: "dep",
  t: ["بالعكس: كام هكتار قمح يشيل الواردات؟", "In reverse: how many wheat hectares would replace the imports?"],
  s: ["المساحة المطلوبة عند إنتاجية 2024 لتغطية كمية القمح المستوردة", "The area needed at 2024 yield to cover the imported wheat quantity"],
  inds: ["T15_5610", "P15_5412"],
  ex: {
    what: ["بياخد كمية القمح المستوردة سنة 2024 ويقسمها على إنتاجية الهكتار في نفس السنة، ويطلع المساحة المكافئة.",
           "It takes the wheat imported in 2024, divides by that year's yield per hectare, and gets the equivalent area."],
    ana: ["زي ما تحسب كام دونم لازم تزرعهم عشان تنتج نفس كمية القمح اللي بتشتريها.",
          "Like working out how much land you would have to farm to grow the wheat you buy."],
    where: ["كمية واردات القمح (بند 15، عنصر 5610) وإنتاجية القمح (بند 15، عنصر 5412) لسنة 2024.",
            "Wheat import quantity (item 15, element 5610) and wheat yield (item 15, element 5412) for 2024."],
    why: ["الرقم بيحول فاتورة الاستيراد لطلب على الأرض، وده اللي بيبين إن الاستيراد مش بديل مجاني: هو أرض ومياه مش موجودة محلياً.",
          "The figure turns the import bill into a demand for land, showing imports are not free: they are land and water Egypt does not have at home."]
  },
  run: function () {
    var m = latest("T15_5610"), y = latest("P15_5412");
    if (!m || !y) return miss();
    var ha = m.v * 1000 / y.v;
    var arable = latest("P15_5312");
    return {
      html: figs([
        [t("كمية الواردات " + m.y, "Imports " + m.y), fmt(m.v, 0), t("طن", "tonnes"), ""],
        [t("إنتاجية " + y.y, "Yield " + y.y), fmt(y.v, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("المساحة المكافئة", "Equivalent area"), fmt(ha, 0), t("هكتار", "ha"), pct(ha / arable.v * 100, 0) + " " + t("من مساحة القمح", "of wheat area")],
        [t("مساحة القمح " + arable.y, "Wheat area " + arable.y), fmt(arable.v, 0), t("هكتار", "ha"), ""]
      ]),
      f: "area = imports × 1000 / yield\narea = " + fmt(m.v, 0) + " × 1000 / " + fmt(y.v, 0) + " = " + fmt(ha, 0) + " ha\n" +
         "share of wheat area = " + fmt(ha, 0) + " / " + fmt(arable.v, 0) + " = " + (ha / arable.v * 100).toFixed(1) + "%",
      as: t("الحساب بيفترض إن الإنتاجية في الأرض الجديدة زي متوسط 2024، وإن الأرض والمياه متاحين — وده مش واقعي، فهو حد أدنى نظري مش هدف ممكن.",
            "The calculation assumes new land yields the 2024 average and that land and water are available — which is unrealistic, so it is a theoretical floor, not an achievable target."),
      cn: t("تغطية القمح المستورد محلياً كانت محتاجة " + fmt(ha, 0) + " هكتار بإنتاجية 2024، أي " + pct(ha / arable.v * 100, 0) + " من مساحة القمح الحالية. " + "ده بيبين إن الاستيراد بيعوّض نقص أرض ومياه مش نقص جهد زراعي، وأي حديث عن الاكتفاء الذاتي لازم يبدأ من الرقم ده.",
            "Replacing imported wheat locally would need " + fmt(ha, 0) + " hectares at 2024 yields, " + pct(ha / arable.v * 100, 0) + " of the current wheat area. Imports are covering a shortage of land and water, not of farming effort, and any self-sufficiency plan has to start from this number.")
    };
  }
});

/* 97 */
ana({
  sec: "dep",
  t: ["بالعكس: إيه الإنتاجية اللي تلغي الواردات؟", "In reverse: what yield would end the imports?"],
  s: ["الإنتاجية المطلوبة على نفس مساحة القمح لتغطية الاستيراد، والفرق عن الإنتاجية الحالية", "The yield needed on the same wheat area to cover imports, and the gap to today's yield"],
  inds: ["P15_5510", "P15_5312", "P15_5412", "T15_5610"],
  ex: {
    what: ["بيجمع الإنتاج المحلي مع الواردات، ويقسم المجموع على مساحة القمح، ويطلع الإنتاجية المطلوبة.",
           "It adds domestic output to imports, divides by the wheat area, and gets the yield required."],
    ana: ["زي ما تحسب كام كيلو لازم تطلع من كل دونم لو عايز تقفل باب الاستيراد بنفس الأرض.",
          "Like working out how many kilos each hectare must yield to shut the import door on the same land."],
    where: ["الإنتاج 5510، المساحة 5312، الإنتاجية 5412، وواردات القمح 5610 — كلها لسنة 2024.",
            "Production 5510, area 5312, yield 5412 and wheat imports 5610 — all for 2024."],
    why: ["الرقم بيحول النقاش من «عايزين اكتفاء» لسؤال رقمي: كام في المية زيادة في الإنتاجية، وكام سنة بالوتيرة الحالية.",
          "The figure turns “we want self-sufficiency” into a number: what percentage yield gain, and how many years at the current pace."]
  },
  run: function () {
    var p = latest("P15_5510"), a = latest("P15_5312"), y = latest("P15_5412"), m = latest("T15_5610");
    if (!p || !a || !y || !m) return miss();
    var need = (p.v + m.v) * 1000 / a.v;
    var g = chg("P15_5412", 2000, 9999);
    var years = g.ok && g.cagr > 0 ? Math.log(need / y.v) / Math.log(1 + g.cagr) : null;
    return {
      html: figs([
        [t("الإنتاجية الحالية", "Current yield"), fmt(y.v, 0), t("كجم/هكتار", "kg/ha"), String(y.y)],
        [t("الإنتاجية المطلوبة", "Required yield"), fmt(need, 0), t("كجم/هكتار", "kg/ha"), pct((need - y.v) / y.v * 100, 1) + " " + t("زيادة", "higher")],
        [t("نمو الإنتاجية 2000→2024", "Yield growth 2000→2024"), pct(g.cagr * 100, 2), "", t("في السنة", "per year")],
        [t("سنين بالوتيرة الحالية", "Years at that pace"), years && isFinite(years) ? fmt(years, 0) : "—", t("سنة", "years"), ""]
      ]),
      f: "required yield = (production + imports) × 1000 / area\nrequired = (" + fmt(p.v, 0) + " + " + fmt(m.v, 0) + ") × 1000 / " + fmt(a.v, 0) + " = " + fmt(need, 0) + " kg/ha\n" +
         "years = ln(required / current) / ln(1 + g) = ln(" + fmt(need, 0) + " / " + fmt(y.v, 0) + ") / ln(1 + " + g.cagr.toFixed(4) + ")",
      as: t("الحساب بيفترض إن المساحة والواردات ثابتة، وإن الاستهلاك مش هيزيد. لو الاستهلاك بيكبر، الرقم المطلوب أكبر. مفيش هنا أي افتراض عن التكنولوجيا أو المياه.",
            "The calculation holds area and imports fixed and assumes demand does not grow. If demand rises, the required figure is higher. It assumes nothing about technology or water."),
      cn: t("إلغاء الواردات على نفس المساحة محتاج إنتاجية " + fmt(need, 0) + " كجم/هكتار، أي " + pct((need - y.v) / y.v * 100, 1) + " فوق مستوى " + y.y + ". بالوتيرة الحالية (" + pct(g.cagr * 100, 2) + " في السنة) ده يحتاج " + (years && isFinite(years) ? fmt(years, 0) + " سنة" : "وقت أطول من أي أفق معقول") + " — وده بيبين إن الاكتفاء الكامل بالقمح مش مسألة إنتاجية بس.",
            "Ending imports on the same land would need " + fmt(need, 0) + " kg/ha, " + pct((need - y.v) / y.v * 100, 1) + " above the " + y.y + " level. At the current pace (" + pct(g.cagr * 100, 2) + " a year) that takes " + (years && isFinite(years) ? fmt(years, 0) + " years" : "longer than any plausible horizon") + ", which shows full wheat self-sufficiency is not a yield question alone.")
    };
  }
});
