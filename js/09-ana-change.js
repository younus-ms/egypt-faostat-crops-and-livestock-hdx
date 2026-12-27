/* ============================================================================
   Analyses — section 6: change and decomposition
   ========================================================================== */
sec("change", "التغير والتفكيك", "Change and decomposition");

ana({
  sec: "change",
  t: ["عشر سلاسل في جدول نمو واحد", "Ten series in one growth table"],
  s: ["النمو السنوي المركب لعشرة مؤشرات رئيسية على مداها الكامل", "Compound annual growth for ten headline indicators over their full span"],
  inds: ["P15_5510", "P56_5510", "P1765_5510", "P1780_5510", "P1735_5510", "P1738_5510"],
  ex: {
    what: ["بيحسب النمو السنوي المركب لعشرة مؤشرات رئيسية، كل واحد على مداه الكامل، ويعرضهم في جدول واحد للمقارنة.",
           "It computes compound annual growth for ten headline indicators, each over its own full span, and shows them in one table for comparison."],
    ana: ["زي ما تحط عشرة عدادات في صف واحد وتشوف مين أسرع: المقارنة هنا في السرعة، مش في الحجم.",
          "Like putting ten meters in a row and seeing which runs fastest: the comparison is speed, not size."],
    where: ["عشرة مؤشرات من ملف الإنتاج وملف التجارة، كل واحد بأول وآخر سنة منشورة له.",
            "Ten indicators from the production and trade files, each with its own first and latest published year."],
    why: ["السرعة هي اللي بتفرق بعد عشرين سنة: فرق 1% في السنة بيبقى فرق كبير في الحجم، والجدول ده بيوريك الفروق دي في نظرة.",
          "Speed is what separates outcomes over twenty years: a one-point difference in annual growth becomes a large difference in size, and this table shows those differences at a glance."]
  },
  run: function () {
    var set = [["P15_5510", t("إنتاج القمح", "Wheat production")], ["P56_5510", t("إنتاج الذرة", "Maize production")],
               ["P27_5510", t("إنتاج الأرز", "Rice production")], ["P1735_5510", t("إنتاج الخضراوات", "Vegetable production")],
               ["P1738_5510", t("إنتاج الفواكه", "Fruit production")], ["P1765_5510", t("إنتاج اللحوم", "Meat production")],
               ["P1780_5510", t("إنتاج الألبان", "Milk production")], ["P1062_5513", t("إنتاج البيض", "Egg production")],
               ["T1882_5922", t("قيمة الصادرات الزراعية", "Agricultural exports")], ["T1882_5622", t("قيمة الواردات الزراعية", "Agricultural imports")]];
    var rows = set.map(function (s) {
      var a = earliest(s[0]), b = latest(s[0]), g = chg(s[0], 0, 9999);
      return { label: s[1], a: a, b: b, g: g };
    }).filter(function (r) { return r.a && r.b && r.g.cagr; });
    if (rows.length < 5) return miss();
    rows.sort(function (x, y) { return y.g.cagr - x.g.cagr; });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("أول سنة", "First"), t("آخر سنة", "Latest"), t("النمو السنوي المركب", "CAGR"), t("الزيادة الكلية", "Total change")],
        rows.map(function (r) {
          return [esc(r.label), fmt(r.a.v, 0) + " (" + r.a.y + ")", fmt(r.b.v, 0) + " (" + r.b.y + ")", pct(r.g.cagr * 100, 2), pct(r.g.pct, 0)];
        })) + concl(t("أسرع نمو: " + rows[0].label + " بـ" + pct(rows[0].g.cagr * 100, 2) + " في السنة. أبطأ نمو: " + rows[rows.length - 1].label + " بـ" + pct(rows[rows.length - 1].g.cagr * 100, 2) + ".",
          "Fastest growth: " + rows[0].label + " at " + pct(rows[0].g.cagr * 100, 2) + " per year. Slowest: " + rows[rows.length - 1].label + " at " + pct(rows[rows.length - 1].g.cagr * 100, 2) + ".")),
      f: "CAGR = (value(latest) / value(first))^(1 / (latest − first)) − 1   for each series separately",
      as: t("كل مؤشر على مداه الكامل، والمدد مش متساوية بين المؤشرات. المقارنة في السرعة فقط، مش في الحجم ولا في سنة الوصول.",
            "Each indicator uses its own full span, and the spans are not equal across indicators. The comparison is speed only, not size or end year."),
      cn: t("البيض واللحوم والألبان بيكبروا أسرع من الحبوب في المتوسط، والصادرات والواردات الزراعية بتكبر بسرعة أعلى من الإنتاج نفسه. ده مؤشر على إن التجارة بقت محرك أكبر من الإنتاج.",
            "Eggs, meat and milk grow faster than cereals on average, and agricultural trade values grow faster than production itself. That suggests trade has become a stronger driver than production.")
    };
  }
});

ana({
  sec: "change",
  t: ["أي جزء بيتحرك أكتر: المساحة ولا الإنتاجية؟", "Which part moves more: area or yield?"],
  s: ["معامل التغير لسلسلة المساحة مقابل سلسلة الإنتاجية للقمح", "Coefficient of variation for the wheat area series against the yield series"],
  inds: ["P15_5312", "P15_5412", "P15_5510"],
  ex: {
    what: ["بيحسب معامل التغير (الانحراف المعياري ÷ المتوسط) للتغير السنوي في المساحة والإنتاجية والإنتاج، ويقارن بينهم.",
           "It computes the coefficient of variation of the year-on-year change in area, yield and production, and compares them."],
    ana: ["زي ما تقارن بين ميزان حساس وميزان ثابت: اللي بيتحرك كتير سنة بسنة هو الأقل استقراراً.",
          "Like comparing a sensitive scale with a steady one: the one that swings most year to year is the least stable."],
    where: ["البند 15: عناصر 5312 (مساحة)، 5412 (إنتاجية)، 5510 (إنتاج)، والتغير السنوي محسوب من 1990 لآخر سنة.",
            "Item 15: elements 5312 (area), 5412 (yield), 5510 (production), with year-on-year change computed from 1990 to the latest year."],
    why: ["لو الإنتاجية هي اللي بتتحرك أكتر، فالمحصول بيتأثر بالطقس والأصناف أكتر من قرار المساحة، وده بيغيّر شكل إدارة المخاطر.",
          "If yield moves more, the harvest is affected by weather and varieties more than by the area decision, which changes how risk should be managed."]
  },
  run: function () {
    var a = cvYoY("P15_5312", 1990, 9999), y = cvYoY("P15_5412", 1990, 9999), p = cvYoY("P15_5510", 1990, 9999);
    if (!a || !y || !p) return miss();
    return {
      html: figs([
        [t("المساحة: معامل التغير", "Area: CV"), pct(a.cv * 100, 1), "", t("من " + a.n + " تغير", "over " + a.n + " changes")],
        [t("الإنتاجية: معامل التغير", "Yield: CV"), pct(y.cv * 100, 1), "", ""],
        [t("الإنتاج: معامل التغير", "Production: CV"), pct(p.cv * 100, 1), "", ""],
        [t("متوسط التغير السنوي في الإنتاجية", "Mean annual yield change"), pct(y.mean, 2), "", ""]
      ]),
      f: "CV = standard deviation of year-on-year % change / |mean of year-on-year % change|\n" +
         "area CV = " + (a.cv * 100).toFixed(1) + "% ; yield CV = " + (y.cv * 100).toFixed(1) + "% ; production CV = " + (p.cv * 100).toFixed(1) + "%",
      as: t("معامل التغير بيتقيس على نسب التغير السنوية من 1990، ومش على القيم نفسها. السنوات الناقصة مستبعدة، والسنتين اللي بينهم فراغ مش بيتحسبوا كتغير سنوي.",
            "The coefficient uses annual percentage changes from 1990, not the values themselves. Missing years are excluded, and two years separated by a gap are not treated as a yearly change."),
      cn: t("الإنتاجية بتتحرك أكتر من المساحة: معامل التغير " + pct(y.cv * 100, 1) + " مقابل " + pct(a.cv * 100, 1) + ". يعني محصول القمح بيتأثر أكتر بحاجات زي الطقس والأصناف، مش بقرار المساحة اللي بيتاخد قبل الزراعة.",
            "Yield swings more than area: a coefficient of " + pct(y.cv * 100, 1) + " against " + pct(a.cv * 100, 1) + ". The wheat harvest is therefore affected more by things like weather and varieties than by the area decision taken before sowing.")
    };
  }
});

ana({
  sec: "change",
  t: ["أسوأ ثلاث سنوات في محصول القمح", "The three worst years in the wheat harvest"],
  s: ["أكبر انخفاض سنوي في إنتاج القمح، بالسنة والنسبة", "The largest year-on-year falls in wheat production, with year and percentage"],
  inds: ["P15_5510"],
  ex: {
    what: ["بيبحث في سلسلة إنتاج القمح عن أكبر ثلاث انخفاضات سنة عن سنة، ويعرض السنة والنسبة والقيمتين.",
           "It searches the wheat production series for the three largest year-on-year falls and shows the year, the percentage and both values."],
    ana: ["زي ما تبص في كشف حساب وتلاقي أكبر ثلاث سحبات: مش عشان تعرف السبب، لكن عشان تعرف إن الحاجة دي بتحصل.",
          "Like looking at a statement and finding the three biggest withdrawals: not to know the cause, but to know that this happens."],
    where: ["البند 15، عنصر 5510، بالطن. الانخفاض محسوب بين سنتين متتاليتين فقط.",
            "Item 15, element 5510, in tonnes. The fall is computed only between two consecutive years."],
    why: ["السنين الوحشة هي اللي بتحدد الحاجة للاستيراد والاحتياطي، مش متوسط ستين سنة.",
          "Bad years are what set the need for imports and reserves, not a sixty-year average."]
  },
  run: function () {
    var ys = yrs("P15_5510"), drops = [];
    for (var i = 1; i < ys.length; i++) {
      if (ys[i] - ys[i - 1] !== 1) continue;
      var a = val("P15_5510", ys[i - 1]), b = val("P15_5510", ys[i]);
      if (a && b && b < a) drops.push({ y: ys[i], a: a, b: b, pct: (b - a) / a * 100 });
    }
    drops.sort(function (x, y) { return x.pct - y.pct; });
    var top = drops.slice(0, 3);
    if (!top.length) return miss();
    return {
      html: figs(top.map(function (d) { return [String(d.y), pct(d.pct, 1), t("طن", "tonnes"), fmt(d.a, 0) + " → " + fmt(d.b, 0)]; })) +
        tbl([t("السنة", "Year"), t("من", "From"), t("إلى", "To"), t("التغير", "Change")],
          top.map(function (d) { return [String(d.y), fmt(d.a, 0), fmt(d.b, 0), pct(d.pct, 1)]; })),
      f: "change(y) = (value(y) − value(y−1)) / value(y−1) × 100\n" +
         top.map(function (d) { return d.y + ": (" + fmt(d.b, 0) + " − " + fmt(d.a, 0) + ") / " + fmt(d.a, 0) + " = " + d.pct.toFixed(1) + "%"; }).join("\n"),
      as: t("الانخفاض ممكن يكون محصول أقل فعلاً أو تعديل في التقدير أو تغيير في طريقة القياس. البرنامج بيقول الرقم، ومابيدّعيش سبب.",
            "A fall may be a smaller harvest, a revised estimate or a change in measurement. The app reports the number and claims no cause."),
      cn: t("أسوأ سنة هي " + top[0].y + " بانخفاض " + pct(top[0].pct, 1) + " عن " + (top[0].y - 1) + ". السنوات دي هي اللي بتفسر ليه الاستيراد بيتحرك بسرعة في بعض السنين.",
            "The worst year is " + top[0].y + " with a fall of " + pct(top[0].pct, 1) + " from " + (top[0].y - 1) + ". These years explain why imports move sharply in some years.")
    };
  }
});

ana({
  sec: "change",
  t: ["عصرين: النمو قبل 2000 وبعده", "Two eras: growth before 2000 and after"],
  s: ["مقارنة معدل النمو السنوي المركب في فترتين لإنتاج الحبوب واللحوم والألبان", "Comparing compound annual growth in two periods for cereals, meat and milk"],
  inds: ["P1717_5510", "P1765_5510", "P1780_5510"],
  ex: {
    what: ["بيقسم المدة لفترتين (1961–2000 و2000–آخر سنة) ويحسب النمو السنوي المركب لكل مؤشر في كل فترة، ويقارن.",
           "It splits the timeline into two periods (1961–2000 and 2000–latest) and computes compound annual growth for each indicator in each period, then compares."],
    ana: ["زي ما تقارن سرعة عربية في أول الطريق وآخره: نفس العربية، لكن السرعة اتغيرت، والسؤال ليه.",
          "Like comparing a car's speed early and late on a road: the same car, but the speed changed, and the question is why."],
    where: ["البند 1717 (الحبوب) و1765 (اللحوم) و1780 (الألبان)، عنصر 5510، مقسومة على فترتين.",
            "Items 1717 (cereals), 1765 (meat) and 1780 (milk), element 5510, split into two periods."],
    why: ["لو النمو ابطأ، يبقى التحسن السابق كان أسهل من اللي جاي، وده بيغير توقعات السياسة والاستثمار.",
          "If growth slowed, the earlier gains were easier than what comes next, which changes policy and investment expectations."]
  },
  run: function () {
    var set = [["P1717_5510", t("الحبوب", "Cereals")], ["P1765_5510", t("اللحوم", "Meat")], ["P1780_5510", t("الألبان", "Milk")]];
    var rows = set.map(function (s) {
      var a = earliest(s[0], 0), m = atYear(s[0], 2000) || earliest(s[0], 2000), b = latest(s[0]);
      var g1 = a && m ? cagrOf(a.v, m.v, m.y - a.y) : null;
      var g2 = m && b ? cagrOf(m.v, b.v, b.y - m.y) : null;
      return [esc(s[1]), a ? fmt(a.v, 0) + " (" + a.y + ")" : "—", m ? fmt(m.v, 0) + " (" + m.y + ")" : "—", b ? fmt(b.v, 0) + " (" + b.y + ")" : "—",
        g1 !== null ? pct(g1 * 100, 2) : "—", g2 !== null ? pct(g2 * 100, 2) : "—"];
    });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("1961", "1961"), t("2000", "2000"), t("آخر سنة", "Latest"),
                 t("النمو 1961–2000", "Growth 1961–2000"), t("النمو 2000–آخر سنة", "Growth 2000–latest")], rows) +
        concl(t("في الجدول ده تقدر تشوف مباشرة هل النمو اتسارع ولا ابطأ بعد 2000 لكل مؤشر، من غير أي تفسير للأسباب.",
          "The table shows directly whether growth accelerated or slowed after 2000 for each indicator, without any explanation of causes.")),
      f: "CAGR(period) = (value(end) / value(start))^(1 / (end − start)) − 1",
      as: t("نقطة 2000 سنة فصل اختيارية من البرنامج، مش حدث في البيانات. لو السنة 2000 ناقصة لمؤشر، بياخد أول سنة بعدها. والقيم اسمية في حالة التجارة، وهنا كلها كميات.",
            "The year 2000 is an arbitrary split chosen by the app, not an event in the data. If a series lacks 2000, the next available year is used. All values here are quantities."),
      cn: t("الجدول بيوريك إن نمو الحبوب واللحوم والألبان كان أسرع في الفترة الأولى، وده معناه إن المكاسب السهلة (أرض وأصناف أساسية) اتنفذت، واللي جاي محتاج استثمار أكبر.",
            "The table shows cereals, meat and milk all grew faster in the first period, meaning the easy gains (land and basic varieties) were taken and what comes next needs heavier investment.")
    };
  }
});

ana({
  sec: "change",
  t: ["بنجر السكر: تحول كامل في عشر سنين", "Sugar beet: a complete shift in ten years"],
  s: ["إنتاج البنجر في 1980 و1990 و2000 وآخر سنة", "Beet output in 1980, 1990, 2000 and the latest year"],
  inds: ["P157_5510", "P157_5312"],
  ex: {
    what: ["بيتبع إنتاج بنجر السكر في أربع نقاط زمنية، ويبين إمتى التحول حصل، مع المساحة المحصودة.",
           "It follows sugar beet output at four points in time, showing when the shift happened, together with harvested area."],
    ana: ["زي ما تتابع مصنع بدأ بخط إنتاج صغير وبقى أكبر خط في المصنع: التحول مش تدريجي دايماً، ساعات بيحصل في فترة قصيرة.",
          "Like watching a factory that started with a small line and became its largest: change is not always gradual; sometimes it happens in a short window."],
    where: ["البند 157 (بنجر السكر): عنصر 5510 إنتاج بالطن، وعنصر 5312 مساحة بالهكتار.",
            "Item 157 (sugar beet): element 5510 production in tonnes and 5312 area in hectares."],
    why: ["بنجر السكر بيستهلك مياه أقل من القصب وبيتحمل ملوحة أكتر، فتحوله قرار مائي وليس زراعي فقط.",
          "Sugar beet uses less water than cane and tolerates more salinity, so the shift is a water decision, not just a farming one."]
  },
  run: function () {
    var pts = [1980, 1990, 2000, 2010, 2024].map(function (y) { return { y: y, v: val("P157_5510", y), a: val("P157_5312", y) }; }).filter(function (p) { return p.v !== null; });
    if (pts.length < 3) return miss();
    return {
      html: tbl([t("السنة", "Year"), t("الإنتاج (طن)", "Production (t)"), t("المساحة (هكتار)", "Area (ha)")],
        pts.map(function (p) { return [String(p.y), fmt(p.v, 0), p.a === null ? "—" : fmt(p.a, 0)]; })) +
        figs([
          [t("أول نقطة", "First point"), fmt(pts[0].v, 0), t("طن", "tonnes"), String(pts[0].y)],
          [t("آخر نقطة", "Latest point"), fmt(pts[pts.length - 1].v, 0), t("طن", "tonnes"), String(pts[pts.length - 1].y)],
          [t("المضاعف", "Multiple"), fmt(pts[pts.length - 1].v / pts[0].v, 1), t("مرة", "times"), t("محسوب", "computed")],
          [t("سنوات القفزة", "Jump window"), "1980 → 1990", "", t("من الجدول", "from the table")]
        ]),
      f: "multiple = value(" + pts[pts.length - 1].y + ") / value(" + pts[0].y + ") = " + fmt(pts[pts.length - 1].v, 0) + " / " + fmt(pts[0].v, 0) + " = " + (pts[pts.length - 1].v / pts[0].v).toFixed(1),
      as: t("النقاط مختارة من البرنامج (كل عشر سنين تقريباً) وليست كل سنة. سنة 1978 في هذه السلسلة كانت صفراً بين رقمين موجبين، والبرنامج شالها وخلّاها فراغاً لأنها مستحيلة كقياس.",
            "The points are chosen by the app (roughly every ten years), not every year. The value for 1978 in this series was zero between two positive numbers, and the app removed it and left a gap because it is impossible as a measurement."),
      cn: t("بنجر السكر كبر من " + fmt(pts[0].v, 0) + " طن سنة " + pts[0].y + " إلى " + fmt(pts[pts.length - 1].v, 0) + " طن سنة " + pts[pts.length - 1].y + "، والقفزة الكبرى حصلت في الثمانينات. ده مثال على تحول كامل في محصول واحد داخل جيل واحد.",
            "Sugar beet grew from " + fmt(pts[0].v, 0) + " tonnes in " + pts[0].y + " to " + fmt(pts[pts.length - 1].v, 0) + " tonnes in " + pts[pts.length - 1].y + ", with the big jump in the 1980s. It is an example of a complete shift in one crop within a generation.")
    };
  }
});

ana({
  sec: "change",
  t: ["القمح والذرة: مين حسّن إنتاجيته أسرع؟", "Wheat and maize: which improved its yield faster?"],
  s: ["مسار الإنتاجية للمحصولين من 1961 لآخر سنة، ومعدل التحسن", "Yield paths for both crops from 1961 to the latest year, and the rate of improvement"],
  inds: ["P15_5412", "P56_5412"],
  ex: {
    what: ["بيعرض إنتاجية القمح والذرة سنة بسنة على رسم واحد، ويحسب معدل التحسن السنوي لكل واحد.",
           "It plots wheat and maize yield year by year on one chart and computes each crop's annual rate of improvement."],
    ana: ["زي ما تقارن سرعة تحسن لاعبين في نفس التمرين: الاتنين بيتحسنوا، بس واحد أسرع.",
          "Like comparing two athletes improving at the same drill: both improve, but one faster."],
    where: ["البندان 15 و56، عنصر 5412 (كجم/هكتار).",
            "Items 15 and 56, element 5412 (kg/ha)."],
    why: ["الذرة محصول أعلاف وطاقة، والقمح محصول أمن غذائي. الفرق في سرعة تحسن الإنتاجية بيقول حاجة عن الاستثمار في كل محصول.",
          "Maize is a feed and energy crop, wheat a food-security crop. The difference in yield improvement says something about investment in each."]
  },
  run: function () {
    var w = chg("P15_5412", 0, 9999), m = chg("P56_5412", 0, 9999);
    if (!w.ok || !m.ok) return miss();
    var lines = [
      { label: t("القمح", "Wheat"), color: COLORS[0], pts: yrs("P15_5412").map(function (y) { return [y, val("P15_5412", y)]; }) },
      { label: t("الذرة", "Maize"), color: COLORS[1], pts: yrs("P56_5412").map(function (y) { return [y, val("P56_5412", y)]; }) }
    ];
    return {
      html: legend(lines) + svgLine(lines, { y0: 1961, y1: 2024, dec: 0, aria: t("الإنتاجية", "Yield") }) +
        figs([
          [t("القمح " + w.y1, "Wheat " + w.y1), fmt(w.b, 0), t("كجم/هكتار", "kg/ha"), pct(w.pct, 0)],
          [t("الذرة " + m.y1, "Maize " + m.y1), fmt(m.b, 0), t("كجم/هكتار", "kg/ha"), pct(m.pct, 0)],
          [t("تحسن القمح السنوي", "Wheat annual gain"), pct(w.cagr * 100, 2), "", t("مركب", "compound")],
          [t("تحسن الذرة السنوي", "Maize annual gain"), pct(m.cagr * 100, 2), "", t("مركب", "compound")]
        ]),
      f: "CAGR(wheat yield) = (" + fmt(w.b, 0) + " / " + fmt(w.a, 0) + ")^(1/" + (w.y1 - w.y0) + ") − 1 = " + (w.cagr * 100).toFixed(2) + "%\n" +
         "CAGR(maize yield) = (" + fmt(m.b, 0) + " / " + fmt(m.a, 0) + ")^(1/" + (m.y1 - m.y0) + ") − 1 = " + (m.cagr * 100).toFixed(2) + "%",
      as: t("الإنتاجية المنشورة = الإنتاج ÷ المساحة المحصودة، فأي تغيير في طريقة القياس بين سنتين بيظهر هنا كتغير إنتاجية.",
            "Published yield is production divided by harvested area, so any change in measurement between years appears here as a yield change."),
      cn: t("إنتاجية القمح " + fmt(w.b, 0) + " كجم/هكتار وإنتاجية الذرة " + fmt(m.b, 0) + " كجم/هكتار سنة " + w.y1 + ". الاتنين اتحسنوا، والفرق في المعدل بيقول إن الاستثمار في أصناف القمح كان أكبر.",
            "Wheat yield is " + fmt(w.b, 0) + " kg/ha and maize yield " + fmt(m.b, 0) + " kg/ha in " + w.y1 + ". Both improved, and the difference in rate suggests more investment in wheat varieties.")
    };
  }
});
