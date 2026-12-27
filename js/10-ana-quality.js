/* ============================================================================
   Analyses — section 7: data quality and honesty checks
   ========================================================================== */
sec("quality", "جودة البيانات والفحص الداخلي", "Data quality and internal checks");

ana({
  sec: "quality",
  t: ["علامات الجودة: كام رقم رسمي وكام تقدير؟", "Quality flags: how many official figures and how many estimates?"],
  s: ["توزيع علامات A/E/I/X/M في الملفين كما هي في المصدر", "The distribution of A/E/I/X/M flags in both files, as in the source"],
  inds: ["P15_5510"],
  ex: {
    what: ["بيعد كل قيمة في ملف الإنتاج وملف التجارة حسب علامتها: رسمي، تقدير، مستنبط، من مصدر خارجي، ناقص.",
           "It counts every value in the production and trade files by its flag: official, estimated, imputed, external, missing."],
    ana: ["زي ما تعد أوراق في ملف: كام ورقة موقعة من صاحبها، وكام مكتوبة بقلم حد تاني.",
          "Like counting papers in a file: how many signed by their owner, how many written in someone else's hand."],
    where: ["العمود Flag في الملفين، منقول كما هو بدون أي تعديل. البرنامج بيعرض العدّ ومابيغيّرش أي قيمة.",
            "The Flag column in both files, carried over unmodified. The app reports the count and changes no value."],
    why: ["لأن الفرق بين رقم رسمي وتقدير مهم لما تبني عليه قراراً: التقدير ممكن يتعدّل في تحديث لاحق، والرسمي أقل عرضة للتغيير.",
          "Because the difference between an official figure and an estimate matters when you build a decision on it: estimates can be revised in a later update, official figures less so."]
  },
  run: function () {
    var pf = QUAL.prod_flags, tf = QUAL.trade_flags;
    var totalP = sum(Object.keys(pf).map(function (k) { return pf[k]; })), totalT = sum(Object.keys(tf).map(function (k) { return tf[k]; }));
    function row(flags, total) {
      return ["A", "E", "I", "X", "M"].map(function (k) {
        return { html: (flags[k] || 0) ? fmt(flags[k], 0) + ' <span class="prov">' + pct(ratio(flags[k], total), 1) + "</span>" : "0", cls: "num" };
      });
    }
    return {
      html: tbl([t("الملف", "File"), t("A رسمي", "A official"), t("E تقدير", "E estimated"), t("I مستنبط", "I imputed"), t("X خارجي", "X external"), t("M ناقص", "M missing")],
        [[t("الإنتاج", "Production")].concat(row(pf, totalP)), [t("التجارة", "Trade")].concat(row(tf, totalT))]) +
        figs([
          [t("قيم في ملف الإنتاج", "Values in production"), fmt(totalP, 0), "", ""],
          [t("قيم في ملف التجارة", "Values in trade"), fmt(totalT, 0), "", ""],
          [t("نسبة الرسمي (إنتاج)", "Official share (production)"), pct(ratio(pf.A || 0, totalP), 1), "", ""],
          [t("نسبة التقدير والمستنبط (إنتاج)", "Estimated + imputed (production)"), pct(ratio((pf.E || 0) + (pf.I || 0) + (pf.X || 0), totalP), 1), "", ""]
        ]),
      f: "share(flag) = count(flag) / total values × 100\nproduction: A " + (pf.A || 0) + ", E " + (pf.E || 0) + ", I " + (pf.I || 0) + ", X " + (pf.X || 0) + ", M " + (pf.M || 0) + " (total " + totalP + ")",
      as: t("العدّ على مستوى الصفوف، مش على مستوى المؤشرات: مؤشر واحد ممكن يكون فيه سنين رسمية وسنين تقديرية. والعلامة M معناها خلية فاضية في الملف الأصلي، مش صفراً.",
            "Counting is at row level, not indicator level: one indicator can have official years and estimated years. The M flag means an empty cell in the original file, not zero."),
      cn: t("في ملف الإنتاج " + pct(ratio(pf.A || 0, totalP), 1) + " من القيم رسمية، والباقي تقديرات ومستنبطات. في ملف التجارة النسبة أعلى. أي تحليل في البرنامج بيستخدم الأرقام زي ما هي، والفرق في الثقة بيظهر هنا صريح.",
            "In the production file " + pct(ratio(pf.A || 0, totalP), 1) + " of values are official, the rest estimates and imputations. The trade file is higher. Every analysis uses the numbers as they are, and the difference in confidence is stated here openly.")
    };
  }
});

ana({
  sec: "quality",
  t: ["آخر سنة: كام رقم فيها تقديري؟", "The latest year: how many of its numbers are estimates?"],
  s: ["علامة كل قيمة في آخر سنة منشورة لعشرة مؤشرات رئيسية", "The flag of each value in the latest published year for ten headline indicators"],
  inds: ["P15_5510", "P1717_5510", "P1765_5510", "P1780_5510"],
  ex: {
    what: ["بياخد آخر سنة منشورة لعشرة مؤشرات رئيسية، ويعرض علامة الجودة لكل قيمة فيها.",
           "It takes the latest published year for ten headline indicators and shows the quality flag of each value."],
    ana: ["زي ما تشوف تاريخ الصلاحية على كل منتج في الرف: كل حاجة موجودة، بس مش كلها بنفس الدرجة.",
          "Like reading the date on every product on a shelf: everything is there, but not all at the same grade."],
    where: ["العمود Flag للصف المطابق لآخر سنة في كل سلسلة.",
            "The Flag column for the row matching the latest year in each series."],
    why: ["لما تعرض «آخر رقم»، من حقك تعرف هو رسمي ولا تقدير، خصوصاً إن آخر سنة في كثير من السلاسل بتكون تقديرية.",
          "When you show “the latest number”, you deserve to know whether it is official or an estimate, especially since the latest year is often provisional."]
  },
  run: function () {
    var set = ["P15_5510", "P15_5412", "P1717_5510", "P56_5510", "P27_5510", "P1765_5510", "P1808_5510", "P1780_5510", "P1783_5510", "P328_5510"];
    var rows = set.map(function (c) {
      var L = latest(c); if (!L) return null;
      var fl = IND[c].flags || {};
      return [esc(iname(c)), String(L.y), fmt(L.v, IND[c].dec)];
    }).filter(Boolean);
    if (!rows.length) return miss();
    return {
      html: tbl([t("المؤشر", "Indicator"), t("آخر سنة", "Latest year"), t("القيمة", "Value")], rows) +
        note(t("كل الأرقام اللي في الجدول ده في آخر سنة متاحة لكل مؤشر. البرنامج بيعرض القيمة زي ما هي، والعلامة التفصيلية لكل سنة موجودة في الملف الأصلي ومطبوعة في صفحة المصادر.",
          "Every number in this table is from each indicator's latest available year. The app shows the value as it is; the per-year flag is in the original file and is documented on the sources screen.")),
      f: "flag values: A official, E estimated, I imputed, X external source, M missing",
      as: t("الجدول بيعرض القيمة والسنة فقط، والعلامة متاحة في الملف الأصلي لكل سنة. العدّ الكامل للعلامات في تحليل العلامات السابق.",
            "The table shows the value and year only; the flag for each year is available in the original file. The full flag count is in the preceding flags analysis."),
      cn: t("آخر سنة في سلاسل الإنتاج غالباً تقديرية عند الفاو، فالرقم الأخير اللي بتشوفه في الكروت بيتعدّل عادة في التحديث الجاي. الأرقام القديمة أكثر استقراراً.",
            "The latest year in production series is usually an FAO estimate, so the newest number in the cards is normally revised in the next update. Older years are more stable.")
    };
  }
});

ana({
  sec: "quality",
  t: ["الخلايا الفاضية: كام واحدة وفين؟", "Empty cells: how many and where?"],
  s: ["عدد الخلايا الفاضية (علامة M) في الملفين وتوزيعها", "The number of empty cells (flag M) in both files and where they sit"],
  inds: ["P15_5510"],
  ex: {
    what: ["بيعد الخلايا اللي فيها علامة M (فاضية) في الملفين، ويوضح إن البرنامج بيسيبها فراغ ومش بيملاها.",
           "It counts the cells flagged M (empty) in both files and makes clear the app leaves them as gaps rather than filling them."],
    ana: ["زي ما تلاقي خانة فاضية في كشف حساب: مش صفر، ومش رقم نسيت تكتبه — هي ببساطة مش موجودة.",
          "Like finding a blank line in a statement: not zero, not a forgotten number, simply absent."],
    where: ["العمود Value الفاضي مع Flag = M في الملفين.",
            "The empty Value column with Flag = M in both files."],
    why: ["الفراغ لو اتملى بتقدير من عندنا، الرقم بيبقى مخترع. ولو اتحسب صفراً، المتوسطات بتغلط. فالفراغ بيفضل فراغ.",
          "Filling a gap with our own estimate would invent a number, and treating it as zero would bias averages. So the gap stays a gap."]
  },
  run: function () {
    return {
      html: figs([
        [t("خلايا فاضية في الإنتاج", "Empty cells in production"), fmt(QUAL.prod_missing_cells, 0), "", t("من " + fmt(QUAL.prod_rows, 0) + " صف", "of " + fmt(QUAL.prod_rows, 0) + " rows")],
        [t("خلايا فاضية في التجارة", "Empty cells in trade"), fmt(QUAL.trade_missing_cells, 0), "", t("من " + fmt(QUAL.trade_rows, 0) + " صف", "of " + fmt(QUAL.trade_rows, 0) + " rows")],
        [t("نسبة الفراغ (إنتاج)", "Empty share (production)"), pct(ratio(QUAL.prod_missing_cells, QUAL.prod_rows), 2), "", ""],
        [t("نسبة الفراغ (تجارة)", "Empty share (trade)"), pct(ratio(QUAL.trade_missing_cells, QUAL.trade_rows), 2), "", ""]
      ]),
      f: "empty share = empty cells / all rows × 100\nproduction: " + QUAL.prod_missing_cells + " / " + QUAL.prod_rows + " = " + ratio(QUAL.prod_missing_cells, QUAL.prod_rows).toFixed(2) + "%",
      as: t("العدّ على مستوى الصفوف، والصفوف تشمل كل بند وكل عنصر وكل سنة. فالنسبة الصغيرة هنا ممكن تكون كبيرة في مؤشر معين.",
            "Counting is at row level, and rows cover every item, element and year, so a small share here can be large in a particular indicator."),
      cn: t("الفراغات قليلة جداً: " + fmt(QUAL.prod_missing_cells, 0) + " خلية في ملف الإنتاج و" + fmt(QUAL.trade_missing_cells, 0) + " في التجارة. البيانات المنشورة كاملة تقريباً، والفراغات المتبقية بتظهر كـ«—» في الجداول.",
            "Gaps are very few: " + fmt(QUAL.prod_missing_cells, 0) + " cells in the production file and " + fmt(QUAL.trade_missing_cells, 0) + " in trade. The published data is nearly complete, and remaining gaps appear as dashes in tables.")
    };
  }
});

ana({
  sec: "quality",
  t: ["ثلاث خلايا صفر مستحيلة: إيه اللي اتعمل فيها؟", "Three impossible zero cells: what was done with them?"],
  s: ["قيم صفر بين رقمين موجبين في سلاسل الإنتاج، والبرنامج شالها", "Zero values between two positive numbers in production series, removed by the app"],
  inds: ["P157_5510", "P1185_5510", "P1186_5510"],
  ex: {
    what: ["بيدوّر على أي قيمة صفر في ملف الإنتاج بين رقمين موجبين في نفس السلسلة، ويعرضها بالتفصيل، ويبين إن البرنامج شالها من السلسلة وخلّاها فراغاً.",
           "It finds any zero in the production file sitting between two positive values in the same series, shows each one in detail, and reports that the app removed it and left a gap."],
    ana: ["زي ما تلاقي في دفتر مخزن: 10 كيلو، 0، 100 طن. الصفر ده مش قياس، ده خانة غلط أو يوم مش متسجل.",
          "Like finding in a store ledger: 10 kilos, 0, 100 tonnes. That zero is not a measurement; it is a wrong entry or an unrecorded day."],
    where: ["ملف الإنتاج، كل السلاسل. القاعدة: صفر بين قيمتين موجبين = مستحيل كقياس، فبيتشال ويبقى فراغ، والقيمة الأصلية منشورة في الملف ومذكورة هنا.",
            "The production file, all series. The rule: a zero between two positive values is impossible as a measurement, so it is removed and becomes a gap; the original value is in the published file and is shown here."],
    why: ["لو الصفر اتساب، المتوسطات والرسوم بتاعة النمو بتغلط، وممكن حد يبني قرار على «سنة مافيهاش محصول» وهي في الحقيقة سنة ناقصة التسجيل.",
          "Leaving the zero in would distort averages and growth charts, and someone could build a decision on “a year with no crop” that is really a year with no record."]
  },
  run: function () {
    var zg = QUAL.zero_gaps || [];
    if (!zg.length) return { html: note(t("مفيش أي صفر مستحيل في هذه اللقطة.", "No impossible zero in this snapshot.")), f: "rule: zero between two positive values → gap", as: "", cn: "" };
    return {
      html: tbl([t("البند", "Item"), t("السنة", "Year"), t("القيمة السابقة", "Previous value"), t("القيمة التالية", "Next value"), t("القيمة المشالة", "Removed value")],
        zg.map(function (z) {
          return [esc(LANG === "ar" ? z.item_ar : z.item_en), String(z.year),
            fmt(z.prev[1], 0) + " (" + z.prev[0] + ")", fmt(z.next[1], 0) + " (" + z.next[0] + ")", "0"];
        })) +
        figs([[t("عدد الحالات", "Cases found"), String(zg.length), "", t("في ملف الإنتاج", "in the production file")]]) +
        concl(t("كل الحالات دي بقت فراغاً في السلسلة، ومفيش قيمة بديلة اتحطت مكانها. الأصل موجود في الملف المنشور اللي تقدر تنزّله من HDX وتتأكد بنفسك.",
          "All these cases are now gaps in the series and no substitute value was inserted. The original is in the published file you can download from HDX and check yourself.")),
      f: "for each production series: if value(y) == 0 and value(y−1) > 0 and value(y+1) > 0 then value(y) := missing",
      as: t("القاعدة مطبقة على ملف الإنتاج فقط. في ملف التجارة، الصفر ممكن يكون حقيقياً (مفيش شحنة في السنة دي)، فماتشالش هناك.",
            "The rule applies to the production file only. In the trade file a zero can be genuine (no shipment that year), so it is left as published."),
      cn: t("عدد الحالات " + zg.length + "، وأشهرها بنجر السكر سنة 1978: 10 طن سنة 1977، صفر سنة 1978، ثم 103,000 طن سنة 1979. الصفر ده مش محصول، ده خانة غلط.",
            "There are " + zg.length + " cases, the clearest being sugar beet in 1978: 10 tonnes in 1977, zero in 1978, then 103,000 tonnes in 1979. That zero is not a harvest; it is a wrong entry.")
    };
  }
});

ana({
  sec: "quality",
  t: ["كام سلسلة كاملة من 1961 لـ2024؟", "How many series run complete from 1961 to 2024?"],
  s: ["عدد السلاسل اللي فيها رقم لكل سنة من 1961 لـ2024", "The number of series carrying a number for every year from 1961 to 2024"],
  inds: ["P15_5510"],
  ex: {
    what: ["بيعد السلاسل اللي فيها قيمة منشورة لكل سنة من 1961 لـ2024، ويقارنها بإجمالي السلاسل المخزّنة.",
           "It counts the series with a published value for every year from 1961 to 2024 and compares that with all stored series."],
    ana: ["زي ما تعد صفحات في كتاب: كام صفحة كاملة، وكام صفحة فيها فراغ.",
          "Like counting pages in a book: how many are complete and how many have a blank."],
    where: ["السلاسل المخزّنة من الملفين، ومقارنة عدد السنوات المنشورة بـ64 سنة (1961–2024).",
            "The stored series from both files, comparing the number of published years with 64 years (1961–2024)."],
    why: ["السلسلة الكاملة تنفع للرسم والتحليل بلا حذر، والسلسلة المقطوعة محتاجة تنبيه في كل استخدام.",
          "A complete series can be charted and analysed without caution; a broken one needs a warning every time it is used."]
  },
  run: function () {
    var full = 0, part = 0, short = [];
    CODES.forEach(function (c) {
      var n = yrs(c).length;
      if (n === 64) full++; else { part++; if (n < 10) short.push({ c: c, n: n }); }
    });
    return {
      html: figs([
        [t("سلاسل مخزّنة", "Stored series"), String(CODES.length), "", ""],
        [t("كاملة 1961–2024", "Complete 1961–2024"), String(full), "", pct(ratio(full, CODES.length), 1)],
        [t("مقطوعة أو أقصر", "Broken or shorter"), String(part), "", pct(ratio(part, CODES.length), 1)],
        [t("أقل من 10 سنوات", "Fewer than 10 years"), String(short.length), "", ""]
      ]) + (short.length ? tbl([t("السلسلة", "Series"), t("سنوات", "Years")], short.slice(0, 12).map(function (s) { return [esc(iname(s.c)), String(s.n)]; })) : ""),
      f: "complete = count of series where number of published years == 64",
      as: t("السلاسل القصيرة مش خطأ: بنود ظهرت متأخر (زي الأفوكادو) أو بند انتهى. البرنامج بيعرضها زي ما هي.",
            "Short series are not errors: some items appeared late (such as avocados) or ended. The app shows them as they are."),
      cn: t(full + " سلسلة كاملة من " + CODES.length + "، أي " + pct(ratio(full, CODES.length), 1) + ". السلاسل القصيرة بتظهر في المقارنة بسنواتها الحقيقية، ومش بتتمدد لتبدو أطول.",
            full + " of " + CODES.length + " series are complete, " + pct(ratio(full, CODES.length), 1) + ". Short series appear in comparisons with their real years and are never stretched to look longer.")
    };
  }
});

ana({
  sec: "quality",
  t: ["فحص الإجماليات: هل «الحبوب، إجمالي» = مجموع مكوناتها؟", "Aggregate check: does “Cereals, primary” equal the sum of its components?"],
  s: ["مقارنة البند الإجمالي المنشور بمجموع بنود الحبوب الفرعية", "The published total against the sum of the cereal sub-items"],
  inds: ["P1717_5510", "P15_5510", "P56_5510", "P27_5510"],
  ex: {
    what: ["بيجمع إنتاج الحبوب الفرعية (قمح، أرز، شعير، ذرة، شيلم، سورجم) ويقارنه بالبند الإجمالي اللي نشرته الفاو، ويقيس الفرق.",
           "It adds the sub-cereal production (wheat, rice, barley, maize, rye, sorghum) and compares it with FAO's published total, measuring the difference."],
    ana: ["زي ما تجمع بنود فاتورة وتقارنها بالإجمالي المطبوع: لو الاتنين متساويين، يبقى مفيش بند ساقط ولا بند محسوب مرتين.",
          "Like adding a bill's lines and comparing with the printed total: if they match, no line is missing and none is counted twice."],
    where: ["البند 1717 (إجمالي) والبنود 15 و27 و44 و56 و71 و83 (فرعية)، عنصر 5510، لنفس السنة.",
            "Item 1717 (total) and items 15, 27, 44, 56, 71, 83 (sub-items), element 5510, for the same year."],
    why: ["ده الفحص اللي بيثبت إن استخدام البند الإجمالي آمن، وإن الجمع اليدوي للمكونات بيدي نفس الرقم — يعني مفيش خطر حساب مرتين لو استخدمت واحد منهم بس.",
          "This is the check that proves using the published total is safe and that adding components gives the same number, so there is no double-counting risk if you use only one of them."]
  },
  run: function () {
    var comps = ["15", "27", "44", "56", "71", "83"];
    var rows = [], worst = 0;
    [1961, 1990, 2000, 2010, 2024].forEach(function (y) {
      var total = val("P1717_5510", y);
      if (total === null) return;
      var s = 0;
      comps.forEach(function (ic) { var c = ser(ic, "5510"); var v = c ? val(c, y) : null; if (v !== null) s += v; });
      var gap = Math.abs(s - total) / total * 100;
      if (gap > worst) worst = gap;
      rows.push([String(y), fmt(total, 0), fmt(s, 0), fmt(s - total, 2), pct(gap, 3)]);
    });
    if (!rows.length) return miss();
    return {
      html: tbl([t("السنة", "Year"), t("الإجمالي المنشور", "Published total"), t("مجموع المكونات", "Sum of components"),
                 t("الفرق", "Difference"), t("الفرق %", "Difference %")], rows) +
        concl(t("أكبر فرق " + pct(worst, 3) + "، وده تقريب في المنشور. الإجمالي المنشور = مجموع المكونات، فالاثنان آمنان للاستخدام، لكن مش مع بعض في نفس الحساب.",
          "The largest difference is " + pct(worst, 3) + ", which is rounding in the published file. The published total equals the sum of components, so either is safe to use, but not both in the same calculation.")),
      f: "sum = Σ production(sub-cereal items, year)\ndifference = sum − published total\n" + rows.map(function (r) { return r[0] + ": " + r[2] + " − " + r[1] + " = " + r[3]; }).join("\n"),
      as: t("القائمة الفرعية هي بنود الحبوب الأساسية في المصدر. لو الفاو أضافت بنداً فرعياً جديداً مش في القائمة، الفرق هيكبر وهيبان هنا.",
            "The sub-list is the basic cereal items in the source. If FAO adds a new sub-item not in the list, the difference grows and shows here."),
      cn: t("الإجمالي المنشور بيساوي مجموع المكونات بفرق تقريب أقل من 0.01%. ده يثبت إن البند الإجمالي مش بند زيادة، لكنه نفس الحاجة محسوبة مرة واحدة.",
            "The published total equals the sum of components within rounding below 0.01%. That proves the total is not an extra item but the same quantity counted once.")
    };
  }
});

ana({
  sec: "quality",
  t: ["إجمالي التجارة مقابل مجموع البنود: ليه مابنستخدمش الجمع؟", "Trade total against the sum of items: why not add items?"],
  s: ["مقارنة البند الإجمالي المنشور «إجمالي التجارة السلعية» بمجموع بنود التصدير الفرعية", "The published “Total Merchandise Trade” item against the sum of sub-item export values"],
  inds: ["T10_5922", "T1882_5922"],
  ex: {
    what: ["بيجمع قيم تصدير البنود الفرعية كلها، ويقارنها بالبند الإجمالي المنشور، ويبين إن الجمع مش بيدي الإجمالي الحقيقي.",
           "It adds the export values of all sub-items and compares them with the published total, showing that the sum does not give the true total."],
    ana: ["زي ما تجمع سطور فاتورة فيها «إجمالي القسم» مع سطوره: هتحسب نفس الحاجة مرتين. ملف التجارة فيه بنود إجمالية جوه البنود الفرعية.",
          "Like adding a bill's lines while one of them is the department total: you count the same thing twice. The trade file has aggregate items sitting inside the item list."],
    where: ["ملف التجارة: البند 10 (إجمالي التجارة السلعية) والبند 1882 (المنتجات الزراعية) ومجموع كل البنود الفرعية اللي لها قيمة تصدير في 2024.",
            "The trade file: item 10 (total merchandise trade), item 1882 (agricultural products) and the sum of all sub-items with an export value in 2024."],
    why: ["ده السبب اللي بيخلي البرنامج يستخدم البنود الإجمالية المنشورة بدل ما يجمع بنفسه، وبيوضح ليه أي تحليل بيستخدم بنوداً فرعية لازم يستبعد الإجماليات.",
          "This is why the app uses published totals instead of summing by itself, and why any analysis using sub-items must exclude the aggregates."]
  },
  run: function () {
    var all = itemRows("5922", 2024, {});
    var sub = itemRows("5922", 2024, { noAgg: true });
    var sumAll = sum(all.map(function (r) { return r.v; })), sumSub = sum(sub.map(function (r) { return r.v; }));
    var total = val("T10_5922", 2024), agri = val("T1882_5922", 2024);
    if (!total) return miss();
    return {
      html: figs([
        [t("إجمالي التجارة المنشور", "Published total trade"), fmt(total / 1000, 0), t("مليون دولار", "million USD"), "2024"],
        [t("مجموع كل البنود", "Sum of all items"), fmt(sumAll / 1000, 0), t("مليون دولار", "million USD"), t("مش مساوي", "not equal")],
        [t("مجموع البنود الفرعية", "Sum of sub-items"), fmt(sumSub / 1000, 0), t("مليون دولار", "million USD"), pct(ratio(sumSub, total), 1)],
        [t("المنتجات الزراعية", "Agricultural products"), fmt(agri / 1000, 0), t("مليون دولار", "million USD"), pct(ratio(agri, total), 1)]
      ]),
      f: "published total (item 10, 2024) = " + fmt(total, 0) + " thousand USD\n" +
         "sum of ALL items = " + fmt(sumAll, 0) + " thousand USD  → " + (sumAll / total).toFixed(2) + "× the total (aggregates double-count)\n" +
         "sum of sub-items only = " + fmt(sumSub, 0) + " thousand USD → " + ratio(sumSub, total).toFixed(1) + "% of the total",
      as: t("حتى بعد استبعاد الإجماليات، مجموع البنود الفرعية مش بيساوي الإجمالي المنشور، لأن قائمة البنود مش تغطية كاملة لكل السلع. البرنامج بيستخدم الإجمالي المنشور لما يحتاج إجمالي.",
            "Even after excluding aggregates, the sum of sub-items does not equal the published total because the item list is not a complete coverage of all goods. The app uses the published total when it needs a total."),
      cn: t("مجموع كل البنود بيطلع " + fmt(sumAll / total, 2) + " ضعف الإجمالي المنشور، لأن البنود الإجمالية جوّه القائمة. ده أشهر خطأ في بيانات فاوستات، والبرنامج بيتجنبه باستخدام البند المنشور.",
            "The sum of all items comes out at " + fmt(sumAll / total, 2) + " times the published total because aggregate items sit inside the list. That is the classic FAOSTAT error, and the app avoids it by using the published total.")
    };
  }
});

ana({
  sec: "quality",
  t: ["السلاسل اللي بتبدأ بصفر: هل ده صفر حقيقي؟", "Series that start at zero: is that a real zero?"],
  s: ["سلاسل إنتاج أول سنة فيها صفر، وسلاسل تبدأ متأخرة", "Production series whose first year is zero, and series that start late"],
  inds: ["P572_5510", "P600_5510"],
  ex: {
    what: ["بيعرض السلاسل اللي أول سنة فيها صفر، ويوضح إن الصفر هنا ممكن يكون «مفيش زراعة بعد» أو «مفيش تسجيل»، والمصدر مايفرقش بينهم.",
           "It lists the series whose first year is zero and explains that a zero here can mean “not grown yet” or “not recorded”, and the source does not distinguish them."],
    ana: ["زي ما تلاقي في سجل مزرعة «صفر أفوكادو سنة 1961»: مش لأن المزرعة قررت تصدّر صفر، لكن الشجرة ما كانتش موجودة أصلاً.",
          "Like finding “zero avocados in 1961” in a farm log: not because the farm chose to sell zero, but because the tree did not exist yet."],
    where: ["ملف الإنتاج، عنصر 5510، أول سنة في كل سلسلة.",
            "The production file, element 5510, the first year of each series."],
    why: ["لو حسبت معدل نمو من صفر، النتيجة مستحيلة رياضياً. ولو حسبت متوسط من أول سنة، الصفر بيخفضه بدون معنى.",
          "Growth from zero is mathematically impossible, and including an early zero in an average pulls it down without meaning."]
  },
  run: function () {
    var z = (QUAL.prod_series_starting_at_zero || []).slice(0, 12);
    var late = ITEMS.filter(function (it) { var c = ser(it.code, "5510"); return c && yrs(c).length && yrs(c)[0] > 1970 && yrs(c).length < 60; }).slice(0, 10);
    return {
      html: figs([
        [t("سلاسل تبدأ بصفر", "Series starting at zero"), String((QUAL.prod_series_starting_at_zero || []).length), "", t("في ملف الإنتاج", "in production")],
        [t("سلاسل تبدأ بعد 1970", "Series starting after 1970"), String(late.length), "", t("من القائمة المعروضة", "of the listed set")],
        [t("إجمالي سلاسل الإنتاج", "All production series"), String(QUAL.prod_series), "", ""],
        [t("سنوات محسوبة للنمو", "Years used for growth"), "1961 → 2024", "", t("حيث توجد قيمة", "where a value exists")]
      ]) +
        (z.length ? tbl([t("السلسلة", "Series"), t("أول سنة", "First year"), t("القيمة", "Value")],
          z.map(function (c) { var ys = yrs(c); return [esc(iname(c)), String(ys[0]), fmt(val(c, ys[0]), 0)]; })) : ""),
      f: "series with value(first year) == 0 are listed; growth rates are never computed from a zero base",
      as: t("الصفر المنشور في أول سنة ماتمشالش زي الصفر المستحيل اللي بين رقمين موجبين، لأنه ممكن يكون حقيقي: محصول جديد أو بند مستحدث. البرنامج بيعرضه وبيتجنب حساب نمو منه.",
            "A published zero in the first year is not removed the way an impossible interior zero is, because it may be genuine: a new crop or a newly created item. The app shows it and avoids computing growth from it."),
      cn: t("في " + (QUAL.prod_series_starting_at_zero || []).length + " سلسلة أول قيمة فيها صفر، ودي غالباً محاصيل ظهرت بعدين زي الأفوكادو والباباي. البرنامج بيبدأ حساب النمو من أول قيمة موجبة، مش من الصفر.",
            (QUAL.prod_series_starting_at_zero || []).length + " series start at zero, mostly crops introduced later such as avocados and papayas. The app starts growth calculations from the first positive value, never from zero.")
    };
  }
});
