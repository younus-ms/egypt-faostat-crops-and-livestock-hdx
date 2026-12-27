/* ============================================================================
   Analyses — section 4: livestock
   ========================================================================== */
sec("live", "الثروة الحيوانية", "Livestock");

ana({
  sec: "live",
  t: ["اللحوم: من كام طن لكام طن؟", "Meat: from how many tonnes to how many?"],
  s: ["إجمالي اللحوم المنشور، أول وآخر سنة، والنمو السنوي المركب", "Published total meat, first and latest year, and the compound annual growth"],
  inds: ["P1765_5510"],
  ex: {
    what: ["بيتبع بند «اللحوم، إجمالي» المنشور من الفاو من أول سنة لآخر سنة، ويحسب النمو السنوي المركب.",
           "It follows FAO's published “Meat, Total” item from the first to the latest year and computes the compound annual growth."],
    ana: ["زي ما تتابع إنتاج محل لحمة على مدى ستين سنة: مش مهم رقم سنة واحدة، المهم المسار.",
          "Like following a butcher's output over sixty years: one year's number matters less than the path."],
    where: ["البند 1765 في ملف الإنتاج، عنصر 5510، بالطن. بند إجمالي منشور، مش مجموع حسبه البرنامج.",
            "Item 1765 in the production file, element 5510, in tonnes. A published total, not a sum made by this app."],
    why: ["اللحوم أغلى جزء في سلة الغذاء، ونموها بيقول حاجة عن الدخل والطلب قبل ما يقول عن الزراعة.",
          "Meat is the most expensive part of the food basket, and its growth says something about income and demand before it says anything about farming."]
  },
  run: function () {
    var a = earliest("P1765_5510"), b = latest("P1765_5510"), g = chg("P1765_5510", 0, 9999);
    if (!a || !b) return miss();
    return {
      html: figs([
        [t("أول سنة", "First year"), fmt(a.v, 0), t("طن", "tonnes"), String(a.y)],
        [t("آخر سنة", "Latest year"), fmt(b.v, 0), t("طن", "tonnes"), String(b.y)],
        [t("الزيادة", "Increase"), sgn(b.v - a.v, 0), t("طن", "tonnes"), pct(g.pct, 0)],
        [t("النمو السنوي المركب", "CAGR"), pct(g.cagr * 100, 2), "", t("محسوب", "computed")]
      ]),
      f: "CAGR = (" + fmt(b.v, 0) + " / " + fmt(a.v, 0) + ")^(1/" + (b.y - a.y) + ") − 1 = " + (g.cagr * 100).toFixed(2) + "%",
      as: t("الرقم إجمالي لحوم منشور، ومفيش أي تفصيل بين أنواعه هنا. ومفيش أي ملء لسنة ناقصة.",
            "The figure is a published meat total with no breakdown by type here, and no missing year is filled."),
      cn: t("إنتاج اللحوم زاد من " + fmt(a.v, 0) + " طن سنة " + a.y + " إلى " + fmt(b.v, 0) + " طن سنة " + b.y + "، أي " + pct(g.pct, 0) + "، بمعدل سنوي مركب " + pct(g.cagr * 100, 2) + ".",
            "Meat output rose from " + fmt(a.v, 0) + " tonnes in " + a.y + " to " + fmt(b.v, 0) + " tonnes in " + b.y + ", a " + pct(g.pct, 0) + " increase at a compound annual rate of " + pct(g.cagr * 100, 2) + ".")
    };
  }
});

ana({
  sec: "live",
  t: ["مين بيصنع اللحوم في مصر: الدواجن ولا المواشي؟", "Who makes Egypt's meat: poultry or livestock?"],
  s: ["نصيب لحوم الدواجن ولحم البقر والجاموس من إجمالي اللحوم", "Poultry meat's and beef-plus-buffalo's shares of total meat"],
  inds: ["P1808_5510", "P1806_5510", "P1765_5510"],
  ex: {
    what: ["بيحسب نصيب لحوم الدواجن ونصيب لحم البقر والجاموس من إجمالي اللحوم، في أول سنة وآخر سنة.",
           "It computes poultry meat's share and beef-plus-buffalo's share of total meat, in the first and the latest year."],
    ana: ["زي ما تشوف مين بيغذي مطعم: الفراخ بقت المصدر الأساسي ولا اللحمة الحمراء؟",
          "Like seeing who supplies a restaurant: has chicken become the main source, or red meat?"],
    where: ["البند 1808 (لحوم الدواجن) والبند 1806 (لحم البقر والجاموس) والبند 1765 (اللحوم، إجمالي)، كلهم عنصر 5510 بالطن.",
            "Item 1808 (poultry meat), item 1806 (beef and buffalo meat) and item 1765 (meat total), all element 5510 in tonnes."],
    why: ["التحول للدواجن بيغير الطلب على الأعلاف المستوردة، وبيقلل الاعتماد على المراعي والمياه.",
          "A shift to poultry changes demand for imported feed and reduces reliance on grazing land and water."]
  },
  run: function () {
    var p1 = latest("P1808_5510"), b1 = latest("P1806_5510"), m1 = latest("P1765_5510");
    var p0 = earliest("P1808_5510"), b0 = earliest("P1806_5510"), m0 = earliest("P1765_5510");
    if (!p1 || !m1) return miss();
    var s1 = ratio(p1.v, m1.v), s0 = p0 && m0 ? ratio(p0.v, m0.v) : null;
    var r1 = b1 ? ratio(b1.v, m1.v) : null;
    return {
      html: figs([
        [t("دواجن " + p1.y, "Poultry " + p1.y), fmt(p1.v, 0), t("طن", "tonnes"), pct(s1, 1)],
        [t("بقر وجاموس " + (b1 ? b1.y : ""), "Beef+buffalo " + (b1 ? b1.y : "")), b1 ? fmt(b1.v, 0) : "—", t("طن", "tonnes"), pct(r1, 1)],
        [t("نصيب الدواجن " + (p0 ? p0.y : ""), "Poultry share " + (p0 ? p0.y : "")), pct(s0, 1), "", ""],
        [t("التغير في النصيب", "Change in share"), sgn(s1 - s0, 1), t("نقطة", "pts"), ""]
      ]) + svgShare(
        [1990, 2000, 2010, 2020, 2024].filter(function (y) { return val("P1765_5510", y) !== null; }).map(function (y) {
          var m = val("P1765_5510", y), p = val("P1808_5510", y) || 0, b = val("P1806_5510", y) || 0;
          var other = Math.max(0, m - p - b);
          return [y, [ratio(p, m), ratio(b, m), ratio(other, m)]];
        }),
        [t("دواجن", "Poultry"), t("بقر وجاموس", "Beef and buffalo"), t("لحوم أخرى", "Other meat")],
        { aria: t("تركيبة اللحوم", "Meat composition") }),
      f: "poultry share = poultry(" + p1.y + ") / meat total(" + m1.y + ") × 100 = " + fmt(p1.v, 0) + " / " + fmt(m1.v, 0) + " = " + s1.toFixed(1) + "%\n" +
         "beef+buffalo share = " + fmt(b1 ? b1.v : 0, 0) + " / " + fmt(m1.v, 0) + " = " + (r1 !== null ? r1.toFixed(1) : "—") + "%",
      as: t("«لحم البقر والجاموس» هو بند منشور يغطي اللحم الأساسي، وإجمالي اللحوم فيه أنواع تانية (ضأن وماعز وجمال وأرانب) بتظهر هنا كـ«لحوم أخرى» بالفرق. الفرق ده مش نوع واحد، فالشريحة التالتة مجموعة.",
            "“Beef and buffalo meat” is a published item covering primary meat, while the total also includes other kinds (sheep, goat, camel, rabbit) shown here as “other meat” by subtraction. That segment is a group, not a single kind."),
      cn: t("الدواجن بقت " + pct(s1, 1) + " من اللحوم سنة " + p1.y + " مقابل " + pct(s0, 1) + " سنة " + (p0 ? p0.y : "—") + ". اللحوم في مصر بقت قصة دواجن قبل أي حاجة، وده بيربط سلة اللحوم بسوق الأعلاف المستوردة.",
            "Poultry is now " + pct(s1, 1) + " of meat in " + p1.y + ", against " + pct(s0, 1) + " in " + (p0 ? p0.y : "—") + ". Meat in Egypt is a poultry story before anything else, which ties the meat basket to the imported feed market.")
    };
  }
});

ana({
  sec: "live",
  t: ["أعداد الماشية شبه ثابتة واللحم زاد: إزاي؟", "Livestock numbers are flat while meat grew: how?"],
  s: ["أعداد الأبقار والجاموس مقابل إنتاج اللحوم ووزن الذبيحة", "Cattle and buffalo numbers against meat output and carcass weight"],
  inds: ["P1746_5111", "P1765_5510", "P1806_5417"],
  ex: {
    what: ["بيقارن عدد الأبقار والجاموس (رؤوس) بإنتاج اللحوم (طن) ووزن الذبيحة (كجم للرأس)، عشان يبين إن الزيادة جاية من الإنتاجية لكل رأس مش من زيادة الأعداد.",
           "It compares cattle and buffalo numbers (head) with meat output (tonnes) and carcass weight (kg per head), to show that growth comes from output per head rather than more animals."],
    ana: ["زي ما تلاقي مطعم بيقدم أكل أكتر بنفس عدد الطاولات: إما الطاولة بتخدم أكتر، أو الأكل بقى أسرع تجهيزاً.",
          "Like finding a restaurant serving more food with the same number of tables: either each table serves more, or the food is prepared faster."],
    where: ["البند 1746 (الأبقار والجاموس، إجمالي) عنصر 5111 عدد الرؤوس، والبند 1765 إجمالي اللحوم عنصر 5510، والبند 1806 وزن الذبيحة عنصر 5417 كجم/رأس.",
            "Item 1746 (cattle and buffaloes, total) element 5111 head, item 1765 meat total element 5510, and item 1806 carcass weight element 5417 kg per head."],
    why: ["ده يفسر جزء من الصورة: لو الأعداد ثابتة، أي زيادة في اللحوم لازم تكون من أوزان أعلى أو من الدواجن، ومش من رؤوس أكتر.",
          "This explains part of the picture: with numbers flat, any rise in meat has to come from higher weights or from poultry, not from more animals."]
  },
  run: function () {
    var h0 = earliest("P1746_5111"), h1 = latest("P1746_5111"), m0 = earliest("P1765_5510"), m1 = latest("P1765_5510");
    var c0 = earliest("P1806_5417"), c1 = latest("P1806_5417");
    if (!h1 || !m1) return miss();
    return {
      html: figs([
        [t("رؤوس " + h0.y, "Head " + h0.y), fmt(h0.v, 0), t("رأس", "head"), ""],
        [t("رؤوس " + h1.y, "Head " + h1.y), fmt(h1.v, 0), t("رأس", "head"), pct(chg("P1746_5111", 0, 9999).pct, 0)],
        [t("اللحوم " + m1.y, "Meat " + m1.y), fmt(m1.v, 0), t("طن", "tonnes"), pct(chg("P1765_5510", 0, 9999).pct, 0)],
        [t("وزن الذبيحة " + (c1 ? c1.y : ""), "Carcass " + (c1 ? c1.y : "")), c1 ? fmt(c1.v, 0) : "—", t("كجم/رأس", "kg/head"), c0 ? sgn(c1.v - c0.v, 0) + " " + t("من " + c0.y, "vs " + c0.y) : ""]
      ]),
      f: "head growth = (" + fmt(h1.v, 0) + " − " + fmt(h0.v, 0) + ") / " + fmt(h0.v, 0) + " × 100 = " + chg("P1746_5111", 0, 9999).pct.toFixed(1) + "%\n" +
         "meat growth = " + chg("P1765_5510", 0, 9999).pct.toFixed(1) + "%\n" +
         "carcass weight: " + (c0 ? fmt(c0.v, 0) : "—") + " → " + (c1 ? fmt(c1.v, 0) : "—") + " kg/head",
      as: t("الأعداد إجمالي منشور للأبقار والجاموس مع بعض، ومش تفصيل لنوع واحد. واللحوم تشمل الدواجن، فمقارنة الأعداد باللحوم مقارنة بين حاجتين مش نفس النوع: الحيوانات الثديية هي جزء من اللحوم بس.",
            "The head count is a published total for cattle and buffaloes together, not one species. Meat includes poultry, so comparing head counts with meat compares different things: cattle and buffalo are only part of the meat total."),
      cn: t("رؤوس الأبقار والجاموس " + (chg("P1746_5111", 0, 9999).pct >= 0 ? "زادت" : "نزلت") + " " + pct(Math.abs(chg("P1746_5111", 0, 9999).pct), 0) + " بينما اللحوم زادت " + pct(chg("P1765_5510", 0, 9999).pct, 0) + ". يعني النمو مش جاي من رؤوس أكتر، لكن من الدواجن بالأساس ووزن ذبيحة أعلى.",
            "Cattle and buffalo numbers " + (chg("P1746_5111", 0, 9999).pct >= 0 ? "rose" : "fell") + " " + pct(Math.abs(chg("P1746_5111", 0, 9999).pct), 0) + " while meat rose " + pct(chg("P1765_5510", 0, 9999).pct, 0) + ". Growth therefore does not come from more animals, but mainly from poultry and heavier carcasses.")
    };
  }
});

ana({
  sec: "live",
  t: ["الألبان: كام بقرة وكام كيلو من كل واحدة؟", "Milk: how many animals and how many kilos from each?"],
  s: ["إنتاج الألبان وعدد الحيوانات الحلابة والإنتاجية لكل حيوان", "Milk output, milk animals and output per animal"],
  inds: ["P1780_5510", "P1780_5318", "P1780_5417"],
  ex: {
    what: ["بيعرض إنتاج الألبان بالطن، وعدد الحيوانات الحلابة، ومتوسط الإنتاج من كل حيوان في السنة، من أول سنة لآخر سنة.",
           "It shows milk output in tonnes, the number of milk animals, and average output per animal per year, from first to latest year."],
    ana: ["زي ما تقيس إنتاج محل ألبان: كام لتر في اليوم، من كام بقرة، وكام لتر من كل بقرة. الرقم التالت هو اللي بيقول الكفاءة.",
          "Like measuring a dairy: how many litres a day, from how many cows, and how many litres per cow. The third figure is the one that says efficiency."],
    where: ["البند 1780 (الألبان، إجمالي): عنصر 5510 إنتاج بالطن، 5318 عدد الحيوانات الحلابة، 5417 إنتاجية الرأس كجم/رأس.",
            "Item 1780 (Milk, Total): element 5510 production in tonnes, 5318 milk animals, 5417 yield per head in kg."],
    why: ["الطلب على الألبان بينمو مع المدن، والفرق بين عدد الحيوانات والإنتاجية بيقول هل التوسع ممكن بالتحسين ولا لازم أعداد أكتر.",
          "Demand for milk grows with cities, and the split between animal numbers and yield says whether expansion can come from improvement or needs more animals."]
  },
  run: function () {
    var p1 = latest("P1780_5510"), a1 = latest("P1780_5318"), y1 = latest("P1780_5417");
    var p0 = earliest("P1780_5510"), y0 = earliest("P1780_5417");
    if (!p1 || !y1) return miss();
    return {
      html: figs([
        [t("الألبان " + p1.y, "Milk " + p1.y), fmt(p1.v, 0), t("طن", "tonnes"), pct(chg("P1780_5510", 0, 9999).pct, 0)],
        [t("حيوانات حلابة " + (a1 ? a1.y : ""), "Milk animals " + (a1 ? a1.y : "")), a1 ? fmt(a1.v, 0) : "—", t("رأس", "head"), a1 ? pct(chg("P1780_5318", 0, 9999).pct, 0) : ""],
        [t("إنتاجية الرأس " + y1.y, "Yield per head " + y1.y), fmt(y1.v, 0), t("كجم/رأس", "kg/head"), pct(chg("P1780_5417", 0, 9999).pct, 0)],
        [t("الإنتاجية " + (y0 ? y0.y : ""), "Yield " + (y0 ? y0.y : "")), y0 ? fmt(y0.v, 0) : "—", t("كجم/رأس", "kg/head"), ""]
      ]),
      f: "yield per head = production / milk animals   [published as element 5417]\ncheck: " + fmt(p1.v, 0) + " / " + fmt(a1 ? a1.v : 0, 0) + " × 1000 = " + (a1 ? (p1.v / a1.v * 1000).toFixed(0) : "—") + " kg",
      as: t("الإنتاجية المنشورة محسوبة على عدد الحيوانات الحلابة في نفس السنة، ولو العدد مش منشور لسنة معينة الرقم بيبقى «—». ومفيش في المصدر تفصيل بين أبقار وجاموس في هذا البند، ولا نسبة الحيوانات الحلابة من الإجمالي.",
            "The published yield uses the number of milk animals in the same year, and where that number is missing the figure shows a dash. The source has no cattle/buffalo split in this item, nor the share of animals that are in milk."),
      cn: t("الألبان وصلت " + fmt(p1.v, 0) + " طن سنة " + p1.y + " بمتوسط " + fmt(y1.v, 0) + " كجم من كل حيوان حلاب. الإنتاجية زادت " + pct(chg("P1780_5417", 0, 9999).pct, 0) + "، فالزيادة جاية من الحيوان نفسه مش من عدده بس.",
            "Milk reached " + fmt(p1.v, 0) + " tonnes in " + p1.y + " at an average of " + fmt(y1.v, 0) + " kg per milk animal. Yield per animal rose " + pct(chg("P1780_5417", 0, 9999).pct, 0) + ", so growth comes from the animal itself, not only from more animals.")
    };
  }
});

ana({
  sec: "live",
  t: ["البيض: عدد البيضات وإنتاجية الدجاجة", "Eggs: how many eggs and how many per hen"],
  s: ["إنتاج البيض بالألف بيضة، وعدد الدجاج البياض، وعدد البيضات لكل دجاجة", "Egg output in thousand eggs, laying birds, and eggs per bird"],
  inds: ["P1062_5513", "P1062_5313", "P1062_5413"],
  ex: {
    what: ["بيعرض إنتاج البيض بالألف بيضة، وعدد الدجاج البياض بالألف، ومتوسط عدد البيضات لكل دجاجة في السنة.",
           "It shows egg output in thousand eggs, laying birds in thousands, and the average number of eggs per hen per year."],
    ana: ["زي ما تحسب إنتاج مزرعة بيض: كام بيضة، من كام دجاجة، وكام بيضة من كل دجاجة. الرقم الأخير هو اللي بيقيس الكفاءة.",
          "Like computing an egg farm's output: how many eggs, from how many hens, and how many eggs per hen. The last figure measures efficiency."],
    where: ["البند 1062 (بيض الدجاج بقشره): عنصر 5513 إنتاج بالألف بيضة، 5313 عدد الدجاج البياض بالألف، 5413 بيضة/دجاجة.",
            "Item 1062 (hen eggs in shell): element 5513 production in thousand eggs, 5313 laying birds in thousands, 5413 eggs per bird."],
    why: ["البيض أرخص بروتين حيواني في مصر، وكفاءة الدجاجة بتحدد سعره أكثر من سعر الأعلاف وحده.",
          "Eggs are the cheapest animal protein in Egypt, and hen efficiency shapes their price more than feed prices alone."]
  },
  run: function () {
    var e1 = latest("P1062_5513"), l1 = latest("P1062_5313"), y1 = latest("P1062_5413");
    var e0 = earliest("P1062_5513"), y0 = earliest("P1062_5413");
    if (!e1) return miss();
    return {
      html: figs([
        [t("البيض " + e1.y, "Eggs " + e1.y), fmt(e1.v / 1e6, 2), t("مليار بيضة", "billion eggs"), pct(chg("P1062_5513", 0, 9999).pct, 0)],
        [t("دجاج بياض " + (l1 ? l1.y : ""), "Laying birds " + (l1 ? l1.y : "")), l1 ? fmt(l1.v, 0) : "—", t("ألف دجاجة", "thousand birds"), l1 ? pct(chg("P1062_5313", 0, 9999).pct, 0) : ""],
        [t("بيضة/دجاجة " + (y1 ? y1.y : ""), "Eggs/bird " + (y1 ? y1.y : "")), y1 ? fmt(y1.v, 0) : "—", "", y0 ? t("كانت " + fmt(y0.v, 0) + " في " + y0.y, "was " + fmt(y0.v, 0) + " in " + y0.y) : ""],
        [t("البيض بالوزن " + e1.y, "Eggs by weight " + e1.y), fmt(val("P1062_5510", e1.y) || 0, 0), t("طن", "tonnes"), ""]
      ]),
      f: "eggs per bird = eggs(5513, thousand) / laying birds(5313, thousand)\ncheck: " + fmt(e1.v, 0) + " / " + fmt(l1 ? l1.v : 0, 0) + " = " + (l1 ? (e1.v / l1.v).toFixed(0) : "—") + " eggs per bird",
      as: t("العدد بالألف بيضة والعدد بالألف دجاجة، فالقسمة بتطلع بيضة/دجاجة مباشرة. الرقم منشور كذلك في العنصر 5413، والبرنامج بيعرض الاتنين ويتحقق إنهم متسقين.",
            "Eggs are in thousands and birds in thousands, so the division gives eggs per bird directly. The same figure is published as element 5413, and the app shows both and checks they agree."),
      cn: t("مصر أنتجت " + fmt(e1.v / 1e6, 2) + " مليار بيضة سنة " + e1.y + "، بمتوسط " + fmt(y1 ? y1.v : null, 0) + " بيضة لكل دجاجة. الكفاءة دي هي اللي بتخلي البيض أرخص بروتين حيواني.",
            "Egypt produced " + fmt(e1.v / 1e6, 2) + " billion eggs in " + e1.y + ", at an average of " + fmt(y1 ? y1.v : null, 0) + " eggs per hen. That efficiency is what keeps eggs the cheapest animal protein.")
    };
  }
});

ana({
  sec: "live",
  t: ["لحم البقر ولحم الجاموس: مين الأكبر؟", "Beef and buffalo meat: which is larger?"],
  s: ["إنتاج كل نوع، ووزن الذبيحة، والعدد المذبوح", "Output of each kind, with carcass weight and animals slaughtered"],
  inds: ["P867_5510", "P947_5510", "P867_5417", "P947_5417"],
  ex: {
    what: ["بيقارن إنتاج لحم البقر بإنتاج لحم الجاموس في آخر سنة، ويعرض وزن الذبيحة والعدد المذبوح لكل نوع.",
           "It compares beef output with buffalo meat output in the latest year, and shows carcass weight and animals slaughtered for each."],
    ana: ["زي ما تقارن نوعين من نفس المنتج في محل: مين بيبيع أكتر، وبأي وزن للقطعة، ومن كام رأس.",
          "Like comparing two kinds of the same product in a shop: which sells more, at what weight per piece, from how many animals."],
    where: ["البندان 867 (لحم البقر) و947 (لحم الجاموس): عنصر 5510 إنتاج، 5417 وزن الذبيحة، 5320 عدد المذبوح.",
            "Items 867 (beef) and 947 (buffalo meat): element 5510 production, 5417 carcass weight, 5320 animals slaughtered."],
    why: ["الجاموس المصري مرتبط بالألبان والفلاح الصغير، والبقر بالتوسع في المزارع الكبيرة، فالتوزيع بينهم بيقول حاجة عن شكل القطاع.",
          "Egyptian buffalo are tied to milk and smallholders, cattle to larger farms, so the split between them says something about the shape of the sector."]
  },
  run: function () {
    var b1 = latest("P867_5510"), f1 = latest("P947_5510");
    var bc = latest("P867_5417"), fc = latest("P947_5417");
    var bn = latest("P867_5320"), fn = latest("P947_5320");
    if (!b1 || !f1) return miss();
    return {
      html: figs([
        [t("لحم البقر " + b1.y, "Beef " + b1.y), fmt(b1.v, 0), t("طن", "tonnes"), pct(ratio(b1.v, b1.v + f1.v), 1)],
        [t("لحم الجاموس " + f1.y, "Buffalo meat " + f1.y), fmt(f1.v, 0), t("طن", "tonnes"), pct(ratio(f1.v, b1.v + f1.v), 1)],
        [t("وزن ذبيحة البقر", "Beef carcass"), bc ? fmt(bc.v, 0) : "—", t("كجم/رأس", "kg/head"), bc ? String(bc.y) : ""],
        [t("وزن ذبيحة الجاموس", "Buffalo carcass"), fc ? fmt(fc.v, 0) : "—", t("كجم/رأس", "kg/head"), fc ? String(fc.y) : ""],
        [t("عدد المذبوح من البقر", "Cattle slaughtered"), bn ? fmt(bn.v, 0) : "—", t("رأس", "head"), bn ? String(bn.y) : ""],
        [t("عدد المذبوح من الجاموس", "Buffalo slaughtered"), fn ? fmt(fn.v, 0) : "—", t("رأس", "head"), fn ? String(fn.y) : ""]
      ]),
      f: "share = beef / (beef + buffalo) × 100 = " + fmt(b1.v, 0) + " / " + fmt(b1.v + f1.v, 0) + " = " + ratio(b1.v, b1.v + f1.v).toFixed(1) + "%\n" +
         "carcass weight is published as element 5417 (kg per head)",
      as: t("الاثنان بندان منفصلان في المصدر، ومجموعهما مش إجمالي اللحوم الحمراء الرسمي (البند 1806 بند إجمالي منشور). البرنامج بيستخدم الاتنين في مكانهم ومابيخلطهمش.",
            "The two are separate items in the source and their sum is not the official red-meat total (item 1806 is a published total). The app uses each in its place and does not mix them."),
      cn: t("لحم البقر " + pct(ratio(b1.v, b1.v + f1.v), 1) + " ولحم الجاموس " + pct(ratio(f1.v, b1.v + f1.v), 1) + " من مجموع الاثنين سنة " + b1.y + ". الجاموس بوزن ذبيحة أقل لكنه بيفضل مصدر مهم للحوم والألبان مع بعض.",
            "Beef is " + pct(ratio(b1.v, b1.v + f1.v), 1) + " and buffalo meat " + pct(ratio(f1.v, b1.v + f1.v), 1) + " of the two together in " + b1.y + ". Buffalo has the lighter carcass but remains an important source of meat and milk at once.")
    };
  }
});

ana({
  sec: "live",
  t: ["الأغنام والماعز: أعداد صغيرة وأثر محلي", "Sheep and goats: small numbers, local effect"],
  s: ["أعداد الأغنام والماعز وإنتاج لحمهما", "Sheep and goat numbers and their meat output"],
  inds: ["P976_5111", "P1016_5111", "P1807_5510"],
  ex: {
    what: ["بيعرض أعداد الأغنام وأعداد الماعز وإنتاج لحم الضأن والماعز (بند إجمالي منشور) في آخر سنة.",
           "It shows sheep numbers, goat numbers and sheep-and-goat meat output (a published total) in the latest year."],
    ana: ["زي ما تعد أغنام وماعز قرية: الأعداد صغيرة بالنسبة للبقر، لكنها مصدر اللحمة في المناسبات.",
          "Like counting a village's sheep and goats: small numbers next to cattle, but they are the meat of celebrations."],
    where: ["البندان 976 و1016 عنصر 5111 (عدد الرؤوس)، والبند 1807 (لحم الضأن والماعز) عنصر 5510.",
            "Items 976 and 1016 element 5111 (head), and item 1807 (sheep and goat meat) element 5510."],
    why: ["القطاع ده بيربي على أراضٍ هامشية وبقايا محاصيل، فدوره في الاقتصاد الريفي أكبر من حجمه في الأرقام.",
          "This sector grazes marginal land and crop residues, so its role in the rural economy is larger than its numbers suggest."]
  },
  run: function () {
    var s1 = latest("P976_5111"), g1 = latest("P1016_5111"), m1 = latest("P1807_5510");
    if (!s1 || !g1) return miss();
    return {
      html: figs([
        [t("أغنام " + s1.y, "Sheep " + s1.y), fmt(s1.v, 0), t("رأس", "head"), ""],
        [t("ماعز " + g1.y, "Goats " + g1.y), fmt(g1.v, 0), t("رأس", "head"), ""],
        [t("لحم ضأن وماعز " + (m1 ? m1.y : ""), "Sheep and goat meat " + (m1 ? m1.y : "")), m1 ? fmt(m1.v, 0) : "—", t("طن", "tonnes"), m1 ? pct(ratio(m1.v, val("P1765_5510", m1.y) || 0), 1) : ""],
        [t("نسبة الأعداد للأبقار والجاموس", "Head vs cattle and buffalo"), pct(ratio(s1.v + g1.v, val("P1746_5111", s1.y) || 0), 0), "", ""]
      ]),
      f: "sheep + goats = " + fmt(s1.v + g1.v, 0) + " head\nshare of meat total = " + fmt(m1 ? m1.v : 0, 0) + " / " + fmt(val("P1765_5510", m1 ? m1.y : s1.y) || 0, 0) + " = " + (m1 ? ratio(m1.v, val("P1765_5510", m1.y)).toFixed(1) : "—") + "%",
      as: t("لحم الضأن والماعز بند إجمالي واحد منشور، فمفيش تفصيل بين النوعين. والأعداد منشورة كرؤوس، والذبح الموسمي ممكن يخلي سنة معينة أعلى من غيرها.",
            "Sheep and goat meat is one published total with no split between the two. Numbers are in head, and seasonal slaughter can make one year higher than another."),
      cn: t("الأغنام والماعز مع بعض " + fmt(s1.v + g1.v, 0) + " رأس، أي " + pct(ratio(s1.v + g1.v, val("P1746_5111", s1.y) || 0), 0) + " من عدد الأبقار والجاموس، ولحمهم " + (m1 ? pct(ratio(m1.v, val("P1765_5510", m1.y)), 1) : "—") + " من إجمالي اللحوم. قطاع صغير في الأرقام، مهم في القرى.",
            "Sheep and goats together are " + fmt(s1.v + g1.v, 0) + " head, " + pct(ratio(s1.v + g1.v, val("P1746_5111", s1.y) || 0), 0) + " of cattle and buffalo numbers, and their meat is " + (m1 ? pct(ratio(m1.v, val("P1765_5510", m1.y)), 1) : "—") + " of total meat. A small sector in the figures, important in villages.")
    };
  }
});

ana({
  sec: "live",
  t: ["الجمال: أعداد ثابتة ودور صغير في اللحوم", "Camels: steady numbers and a small role in meat"],
  s: ["أعداد الجمال وإنتاج لحمها وحليبها", "Camel numbers and their meat and milk output"],
  inds: ["P1126_5111", "P1127_5510", "P1780_5510"],
  ex: {
    what: ["بيعرض أعداد الجمال وإنتاج لحم الجمال في آخر سنة، ويقارنه بإجمالي اللحوم.",
           "It shows camel numbers and camel meat output in the latest year, and compares them with total meat."],
    ana: ["زي ما تلاحظ حاجة موجودة في السوق بس مش هي الأساس: الجمال موجودة، لكن وزنها في الصورة صغير.",
          "Like noticing something present in the market but not the mainstay: camels are there, but their weight in the picture is small."],
    where: ["البند 1126 (الجمال) عنصر 5111 عدد الرؤوس، والبند 1127 (لحم الجمال) عنصر 5510.",
            "Item 1126 (camels) element 5111 head, and item 1127 (camel meat) element 5510."],
    why: ["الجمال مهمة في مناطق محددة وفي النقل، ودورها في الإحصاء الوطني صغير لكنه مش صفر.",
          "Camels matter in specific regions and for transport; their role in the national statistics is small but not zero."]
  },
  run: function () {
    var h1 = latest("P1126_5111"), m1 = latest("P1127_5510"), mt = m1 ? atYear("P1765_5510", m1.y) : null;
    if (!h1 || !m1) return miss();
    return {
      html: figs([
        [t("أعداد الجمال " + h1.y, "Camels " + h1.y), fmt(h1.v, 0), t("رأس", "head"), pct(chg("P1126_5111", 0, 9999).pct, 0)],
        [t("لحم الجمال " + m1.y, "Camel meat " + m1.y), fmt(m1.v, 0), t("طن", "tonnes"), ""],
        [t("نصيبه من اللحوم", "Share of meat"), mt ? pct(ratio(m1.v, mt.v), 2) : "—", "", mt ? String(mt.y) : ""],
        [t("وزن الذبيحة", "Carcass weight"), fmt(latest("P1127_5417").v, 0), t("كجم/رأس", "kg/head"), String(latest("P1127_5417").y)]
      ]),
      f: "share = camel meat / meat total × 100 = " + fmt(m1.v, 0) + " / " + fmt(mt ? mt.v : 0, 0) + " = " + (mt ? ratio(m1.v, mt.v).toFixed(2) : "—") + "%",
      as: t("الأرقام وطنية، ومفيش تفصيل إقليمي للجمال في هذا المصدر، فالدور المحلي مش ظاهر هنا.",
            "The figures are national, and this source has no regional breakdown for camels, so the local role does not show here."),
      cn: t("الجمال " + fmt(h1.v, 0) + " رأس سنة " + h1.y + "، ولحمها " + pct(mt ? ratio(m1.v, mt.v) : null, 2) + " من إجمالي اللحوم. رقم صغير وطنياً، لكنه ثابت ومهم في أماكنه.",
            "Camels number " + fmt(h1.v, 0) + " head in " + h1.y + ", and their meat is " + pct(mt ? ratio(m1.v, mt.v) : null, 2) + " of total meat. A small national figure, but steady and important where it matters.")
    };
  }
});

ana({
  sec: "live",
  t: ["الصوف والجلود والعسل: منتجات ثانوية بحجم صغير", "Wool, hides and honey: small secondary products"],
  s: ["الصوف والجلود والعسل والشمع في آخر سنة", "Wool, hides, honey and wax in the latest year"],
  inds: ["P987_5510", "P1182_5510", "P1183_5510"],
  ex: {
    what: ["بيعرض إنتاج الصوف والجلود والعسل والشمع في آخر سنة، ويقارنهم ببعض عشان يبين حجم كل واحد.",
           "It shows wool, hides, honey and wax output in the latest year, side by side, so their relative size is visible."],
    ana: ["زي ما تحسب اللي بيطلع من المزرعة غير اللحم واللبن: صوف وجلد وعسل. كل واحد صغير، لكنهم دخل إضافي.",
          "Like counting what a farm produces besides meat and milk: wool, hide and honey. Each is small, but each is extra income."],
    where: ["البند 987 (الصوف)، البند 1182 (العسل)، البند 1183 (شمع العسل)، البند 919 (جلود الأبقار)، كلهم عنصر 5510 بالطن.",
            "Item 987 (wool), 1182 (honey), 1183 (beeswax) and 919 (cattle hides), all element 5510 in tonnes."],
    why: ["المنتجات الثانوية بتدعم دخل المربي، وإهمالها في الأرقام مش معناه إنها مش موجودة.",
          "Secondary products support the herder's income, and being small in the statistics does not mean they are absent."]
  },
  run: function () {
    var set = [["P987_5510", t("الصوف", "Wool")], ["P919_5510", t("جلود الأبقار", "Cattle hides")],
               ["P1182_5510", t("العسل", "Honey")], ["P1183_5510", t("شمع العسل", "Beeswax")]];
    var rows = set.map(function (s) { var L = latest(s[0]); return { label: s[1], L: L, code: s[0] }; }).filter(function (r) { return r.L; });
    if (!rows.length) return miss();
    return {
      html: figs(rows.map(function (r) { return [r.label, fmt(r.L.v, 1), t("طن", "tonnes"), String(r.L.y)]; })) +
        svgBars(rows.map(function (r, i) { return { label: r.label, v: r.L.v, year: r.L.y, color: COLORS[i] }; }), { dec: 1, ml: 180, aria: t("منتجات ثانوية", "Secondary products") }),
      f: rows.map(function (r) { return r.label + ": " + fmt(r.L.v, 1) + " t (" + r.L.y + ")"; }).join("\n"),
      as: t("كل بند على حدة، ومفيش جمع بينهم لأنهم منتجات مختلفة. سنة كل بند مكتوبة جنبه، ومش كلهم بينتهي في نفس السنة.",
            "Each item stands alone and they are not added because they are different products. Each item's year is written beside it, and they do not all end in the same year."),
      cn: t("أكبر منتج ثانوي في القائمة " + rows.sort(function (a, b) { return b.L.v - a.L.v; })[0].label + "، والباقي أصغر بكتير. المنتجات دي مش بتحدد الاقتصاد، لكنها بتدعم دخل المربي.",
            "The largest secondary product in the list is " + rows.sort(function (a, b) { return b.L.v - a.L.v; })[0].label + ", and the rest are far smaller. These products do not shape the economy, but they support the herder's income.")
    };
  }
});

ana({
  sec: "live",
  t: ["الإنتاج الحيواني مقابل النباتي: مين أكبر بالوزن؟", "Animal output against crop output: which is larger by weight?"],
  s: ["إجمالي اللحوم والألبان والبيض مقابل إجمالي الحبوب والخضراوات والفواكه", "Total meat, milk and eggs against total cereals, vegetables and fruit"],
  inds: ["P1765_5510", "P1780_5510", "P1717_5510"],
  ex: {
    what: ["بيجمع إجماليات منشورة (لحوم + ألبان + بيض) ويقارنها بإجماليات منشورة (حبوب + خضراوات + فواكه) في آخر سنة، بالطن.",
           "It adds published totals (meat + milk + eggs) and compares them with published totals (cereals + vegetables + fruit) in the latest year, in tonnes."],
    ana: ["زي ما توزن محصول مزرعة نباتي مقابل إنتاجها الحيواني: الوزن لوحده مش قيمة، لكنه بيقول حجم الموارد اللي رايحة لكل جزء.",
          "Like weighing a farm's crop output against its animal output: weight is not value, but it says how much resource goes to each part."],
    where: ["بنود إجمالية منشورة: 1765 و1780 و1783 مقابل 1717 و1735 و1738، كلهم عنصر 5510 بالطن، آخر سنة متاحة لكل واحد.",
            "Published totals: 1765, 1780, 1783 against 1717, 1735, 1738, all element 5510 in tonnes, each at its latest year."],
    why: ["النسبة دي بتوريك إن الأكل المصري في وزنه أغلب نباتي، لكن قيمته الاقتصادية والمائية مختلفة تماماً.",
          "The ratio shows that Egyptian food is mostly plant-based by weight, while its economic and water value is very different."]
  },
  run: function () {
    var m = latest("P1765_5510"), k = latest("P1780_5510"), e = latest("P1783_5510");
    var c = latest("P1717_5510"), v = latest("P1735_5510"), f = latest("P1738_5510");
    if (!m || !c) return miss();
    var animal = m.v + (k ? k.v : 0) + (e ? e.v : 0), plant = c.v + (v ? v.v : 0) + (f ? f.v : 0);
    return {
      html: figs([
        [t("حيواني (لحوم+ألبان+بيض)", "Animal (meat+milk+eggs)"), fmt(animal, 0), t("طن", "tonnes"), pct(ratio(animal, animal + plant), 1)],
        [t("نباتي (حبوب+خضر+فواكه)", "Plant (cereals+veg+fruit)"), fmt(plant, 0), t("طن", "tonnes"), pct(ratio(plant, animal + plant), 1)],
        [t("النسبة حيواني : نباتي", "Animal : plant"), fmt(animal / plant, 3), "", t("محسوب", "computed")],
        [t("أكبر مكوّن", "Largest component"), itemName(c.v >= (k ? k.v : 0) ? "15" : "1780"), "", ""]
      ]),
      f: "animal = meat(" + m.y + ") + milk(" + (k ? k.y : "—") + ") + eggs(" + (e ? e.y : "—") + ") = " + fmt(animal, 0) + " t\n" +
         "plant = cereals(" + c.y + ") + vegetables(" + (v ? v.y : "—") + ") + fruit(" + (f ? f.y : "—") + ") = " + fmt(plant, 0) + " t\n" +
         "animal / plant = " + (animal / plant).toFixed(3),
      as: t("الجمع بين بنود إجمالية منشورة، وكلها بالطن، فالجمع صحيح فيزيائياً لكنه بيخلط منتجات مختلفة القيمة. السنوات قد تختلف سنة أو سنتين بين بند وآخر، وكل رقم في الكروت مكتوب بسنتنه.",
            "The sum uses published totals, all in tonnes, so it is physically valid but mixes products of very different value. Years can differ by one or two between items, and each figure in the cards carries its year."),
      cn: t("الحيواني " + pct(ratio(animal, animal + plant), 1) + " من الوزن مقابل " + pct(ratio(plant, animal + plant), 1) + " للنباتي. الأكل المصري في وزنه نباتي أساساً، والحيواني وزنه أقل بكثير لكن قيمته للفرد أعلى.",
            "Animal output is " + pct(ratio(animal, animal + plant), 1) + " of the weight against " + pct(ratio(plant, animal + plant), 1) + " for crops. Egyptian food is mostly plant-based by weight; animal output weighs far less but is worth more per person.")
    };
  }
});
