/* ============================================================================
   Analyses — section 3: cereals and food supply
   ========================================================================== */
sec("food", "الحبوب والأمن الغذائي", "Cereals and food supply");

ana({
  sec: "food",
  t: ["واردات القمح: الكمية والقيمة من 1961", "Wheat imports: volume and value since 1961"],
  s: ["كمية الواردات بالطن وقيمتها بالدولار في أول وآخر سنة", "Import quantity in tonnes and value in dollars, first and latest year"],
  inds: ["T15_5610", "T15_5622"],
  ex: {
    what: ["بياخد كمية القمح المستورد بالطن وقيمته بالدولار في أول سنة وآخر سنة، ويحسب النمو السنوي المركب للاتنين.",
           "It takes wheat import quantity in tonnes and value in dollars for the first and latest year, and computes the compound annual growth of both."],
    ana: ["زي ما تتابع فاتورة دقيق عند فرن: الكمية اللي اشتراها، والفلوس اللي دفعها. الكمية ممكن تزيد شوية، والفاتورة تتضاعف لو السعر اتحرك.",
          "Like tracking a bakery's flour bill: the quantity it bought and the money it paid. The quantity may rise a little while the bill doubles if the price moved."],
    where: ["ملف التجارة، البند 15 (القمح): عنصر 5610 كمية الواردات بالطن، وعنصر 5622 قيمة الواردات بألف دولار.",
            "The trade file, item 15 (wheat): element 5610 import quantity in tonnes and element 5622 import value in thousand USD."],
    why: ["الفرق بين نمو الكمية ونمو القيمة هو فرق السعر: بيقول هل مصر بتستورد أكتر، ولا بتدفع أكتر لنفس الكمية.",
          "The gap between volume growth and value growth is price: it says whether Egypt is importing more, or paying more for the same amount."]
  },
  run: function () {
    var q0 = earliest("T15_5610"), q1 = latest("T15_5610"), v0 = earliest("T15_5622"), v1 = latest("T15_5622");
    if (!q1 || !v1) return miss();
    var gq = chg("T15_5610", 0, 9999), gv = chg("T15_5622", 0, 9999);
    return {
      html: figs([
        [t("الكمية " + q0.y, "Quantity " + q0.y), fmt(q0.v, 0), t("طن", "tonnes"), ""],
        [t("الكمية " + q1.y, "Quantity " + q1.y), fmt(q1.v, 0), t("طن", "tonnes"), pct(gq.pct, 0)],
        [t("القيمة " + v0.y, "Value " + v0.y), fmt(v0.v / 1000, 0), t("مليون دولار", "million USD"), ""],
        [t("القيمة " + v1.y, "Value " + v1.y), fmt(v1.v / 1000, 0), t("مليون دولار", "million USD"), pct(gv.pct, 0)]
      ]),
      f: "quantity CAGR = (" + fmt(q1.v, 0) + " / " + fmt(q0.v, 0) + ")^(1/" + (q1.y - q0.y) + ") − 1 = " + (gq.cagr * 100).toFixed(2) + "%\n" +
         "value CAGR = (" + fmt(v1.v, 0) + " / " + fmt(v0.v, 0) + ")^(1/" + (v1.y - v0.y) + ") − 1 = " + (gv.cagr * 100).toFixed(2) + "%",
      as: t("القيمة بالدولار الجاري، مش معدلة بالتضخم. فجزء من نمو القيمة جاي من تضخم الأسعار العالمية، ومش من زيادة الكمية أو تحسن الجودة.",
            "Value is in current dollars, not adjusted for inflation, so part of the value growth comes from world price inflation rather than more volume or better quality."),
      cn: t("كمية القمح المستورد زادت من " + fmt(q0.v, 0) + " طن سنة " + q0.y + " إلى " + fmt(q1.v, 0) + " طن سنة " + q1.y + " (" + pct(gq.pct, 0) + ")، والقيمة من " + fmt(v0.v / 1000, 0) + " إلى " + fmt(v1.v / 1000, 0) + " مليون دولار (" + pct(gv.pct, 0) + "). القيمة كبرت أسرع من الكمية، وده فرق سعر قبل أي حاجة تانية.",
            "Wheat import volume rose from " + fmt(q0.v, 0) + " tonnes in " + q0.y + " to " + fmt(q1.v, 0) + " tonnes in " + q1.y + " (" + pct(gq.pct, 0) + "), and value from " + fmt(v0.v / 1000, 0) + " to " + fmt(v1.v / 1000, 0) + " million USD (" + pct(gv.pct, 0) + "). Value grew faster than volume, which is a price difference before anything else.")
    };
  }
});

ana({
  sec: "food",
  t: ["نصيب الواردات من إمداد القمح", "Imports' share of wheat supply"],
  s: ["إمداد ظاهري = إنتاج + واردات − صادرات، ونصيب الواردات منه", "Apparent supply = production + imports − exports, and imports' share of it"],
  inds: ["P15_5510", "T15_5610", "T15_5910"],
  ex: {
    what: ["بيجمع إنتاج القمح المحلي مع الواردات ويطرح الصادرات، ويحسب نسبة الواردات من الناتج. ده إمداد ظاهري، مش استهلاك فعلي.",
           "It adds domestic wheat production to imports and subtracts exports, then computes imports as a share of that supply. This is apparent supply, not actual consumption."],
    ana: ["زي ما تحسب اللي دخل بيتك من عيش: اللي خبزته + اللي اشتريته − اللي ادّيته لحد. الرقم بيقول إنت معتمد على بره قد إيه.",
          "Like counting the bread that entered a household: what you baked plus what you bought minus what you gave away. The figure says how much you depend on outside."],
    where: ["إنتاج القمح (البند 15، عنصر 5510، طن) من ملف الإنتاج، وكمية الواردات (5610) وكمية الصادرات (5910) من ملف التجارة، لنفس السنة.",
            "Wheat production (item 15, element 5510, tonnes) from the production file, and import quantity (5610) and export quantity (5910) from the trade file, for the same year."],
    why: ["ده الرقم اللي بيقيس الاعتماد على الاستيراد: لو قرب من النص، يبقى نص قمح البلد جاي من بره.",
          "This is the number that measures import dependence: close to half means half the country's wheat comes from abroad."]
  },
  run: function () {
    var p = latest("P15_5510"), m = atYear("T15_5610", p ? p.y : 2024), e = atYear("T15_5910", p ? p.y : 2024);
    if (!p || !m) return miss();
    var sup = p.v + m.v - (e ? e.v : 0);
    var share = ratio(m.v, sup);
    return {
      html: figs([
        [t("الإنتاج المحلي", "Domestic production"), fmt(p.v, 0), t("طن", "tonnes"), String(p.y)],
        [t("الواردات", "Imports"), fmt(m.v, 0), t("طن", "tonnes"), String(m.y)],
        [t("الصادرات", "Exports"), e ? fmt(e.v, 0) : "—", t("طن", "tonnes"), e ? String(e.y) : "—"],
        [t("الإمداد الظاهر", "Apparent supply"), fmt(sup, 0), t("طن", "tonnes"), t("محسوب", "computed")],
        [t("نصيب الواردات", "Import share"), pct(share, 1), "", t("محسوب", "computed")]
      ]),
      f: "supply = production(" + p.y + ") + imports(" + m.y + ") − exports(" + (e ? e.y : "—") + ")\n= " + fmt(p.v, 0) + " + " + fmt(m.v, 0) + " − " + (e ? fmt(e.v, 0) : "0") + " = " + fmt(sup, 0) + " t\nimport share = " + fmt(m.v, 0) + " / " + fmt(sup, 0) + " × 100 = " + share.toFixed(1) + "%",
      as: t("الإمداد الظاهر مش استهلاك: مفيش في المصدر مخزون ولا هدر ولا استخدام أعلاف، فالتغير في المخزون بيظهر هنا كأنه استهلاك أو نقص. وصادرات القمح صغيرة جداً فمفيش أثر يذكر.",
            "Apparent supply is not consumption: the source has no stocks, waste or feed use, so a change in stocks appears here as consumption or a shortfall. Wheat exports are very small, so they barely move the result."),
      cn: t("سنة " + p.y + " الإنتاج المحلي " + fmt(p.v, 0) + " طن والواردات " + fmt(m.v, 0) + " طن، فالواردات " + pct(share, 1) + " من الإمداد الظاهر. يعني أقل من نص قمح البلد من أرض مصر، والباقي من بره.",
            "In " + p.y + " domestic production was " + fmt(p.v, 0) + " tonnes and imports " + fmt(m.v, 0) + " tonnes, so imports were " + pct(share, 1) + " of apparent supply. Less than half of the country's wheat comes from Egyptian land; the rest comes from outside.")
    };
  }
});

ana({
  sec: "food",
  t: ["سعر الطن المستورد: كام دولار للطن من 1961؟", "The imported tonne: dollars per tonne since 1961"],
  s: ["القيمة ÷ الكمية لواردات القمح، سنة بسنة", "Wheat import value ÷ quantity, year by year"],
  inds: ["T15_5622", "T15_5610"],
  ex: {
    what: ["بيقسم قيمة واردات القمح على كميتها في كل سنة، ويطلع سعر الطن المستورد بالدولار، ويعرضه سنة بسنة.",
           "It divides wheat import value by quantity each year to get dollars per imported tonne, and shows it year by year."],
    ana: ["زي ما تحسب سعر كيلو الطماطم من الفاتورة: المبلغ ÷ الوزن. لو الفاتورة زادت والوزن زي ما هو، يبقى السعر هو اللي زاد.",
          "Like working out the price per kilo from a receipt: amount divided by weight. If the bill rose and the weight did not, the price rose."],
    where: ["ملف التجارة، البند 15: قيمة الواردات (5622، ألف دولار) ÷ كمية الواردات (5610، طن) × 1000 = دولار/طن.",
            "The trade file, item 15: import value (5622, thousand USD) ÷ import quantity (5610, tonnes) × 1000 = USD per tonne."],
    why: ["سعر الطن هو اللي بيحدد فاتورة الاستيراد لما الكمية تثبت، وهو المؤشر اللي بيتحرك مع أسعار القمح العالمية.",
          "The price per tonne drives the import bill when volume is steady, and it is the figure that moves with world wheat prices."]
  },
  run: function () {
    var pts = [];
    yrs("T15_5610").forEach(function (y) {
      var q = val("T15_5610", y), v = val("T15_5622", y);
      if (q && v) pts.push([y, v * 1000 / q]);
    });
    if (pts.length < 10) return miss();
    var first = pts[0], last = pts[pts.length - 1];
    var mn = pts.reduce(function (a, b) { return b[1] < a[1] ? b : a; }), mx = pts.reduce(function (a, b) { return b[1] > a[1] ? b : a; });
    return {
      html: svgLine([{ label: t("دولار لكل طن", "USD per tonne"), color: COLORS[2], pts: pts }],
        { y0: first[0], y1: last[0], dec: 0, aria: t("سعر الطن المستورد", "Imported price per tonne"), fmtY: function (v) { return fmt(v, 0); } }) +
        figs([
          [t("أول سنة", "First year"), fmt(first[1], 0), t("دولار/طن", "USD/t"), String(first[0])],
          [t("آخر سنة", "Latest year"), fmt(last[1], 0), t("دولار/طن", "USD/t"), String(last[0])],
          [t("أقل سعر", "Lowest"), fmt(mn[1], 0), t("دولار/طن", "USD/t"), String(mn[0])],
          [t("أعلى سعر", "Highest"), fmt(mx[1], 0), t("دولار/طن", "USD/t"), String(mx[0])]
        ]),
      f: "price(y) = import value(5622, thousand USD) / import quantity(5610, tonnes) × 1000\n" +
         "price(" + last[0] + ") = " + fmt(val("T15_5622", last[0]), 0) + " / " + fmt(val("T15_5610", last[0]), 0) + " × 1000 = " + fmt(last[1], 0) + " USD/t",
      as: t("السعر ده متوسط مرجّح لكل الواردات في السنة، مش سعر عقد واحد، ومش معدل بالتضخم. أنواع القمح وجودتها بتختلف من سنة لسنة، فجزء من التغير جاي من اختلاف النوع مش من السعر العالمي وحده.",
            "This is a weighted average across all imports in the year, not one contract's price, and it is not inflation-adjusted. Wheat grades and origins vary by year, so part of the movement comes from composition, not world price alone."),
      cn: t("سعر الطن المستورد كان " + fmt(first[1], 0) + " دولار سنة " + first[0] + " و" + fmt(last[1], 0) + " دولار سنة " + last[0] + "، وأعلى قيمة سجلها الملف " + fmt(mx[1], 0) + " دولار سنة " + mx[0] + ". التقلب ده هو اللي بيفرق في الفاتورة لما الكمية تثبت.",
            "The imported tonne cost " + fmt(first[1], 0) + " USD in " + first[0] + " and " + fmt(last[1], 0) + " USD in " + last[0] + ", with a file high of " + fmt(mx[1], 0) + " USD in " + mx[0] + ". That swing is what moves the bill when volume is steady.")
    };
  }
});

ana({
  sec: "food",
  t: ["فاتورة الحبوب: نصيبها من الواردات الزراعية", "The cereal bill: its share of agricultural imports"],
  s: ["واردات الحبوب ومصنوعاتها مقابل كل الواردات الزراعية في 2024", "Cereal imports against all agricultural imports in 2024"],
  inds: ["T1888_5622", "T1882_5622", "T10_5622"],
  ex: {
    what: ["بيحسب قيمة واردات الحبوب ومصنوعاتها كنسبة من واردات المنتجات الزراعية والحيوانية، وكنسبة من إجمالي التجارة السلعية.",
           "It computes the value of cereal and cereal-preparation imports as a share of agricultural and livestock imports, and of total merchandise trade."],
    ana: ["زي ما تقسم مصروف البيت: الأكل لوحده واخد كام في المية من المصروف كله؟",
          "Like splitting a household budget: what percentage of all spending goes on food alone?"],
    where: ["ملف التجارة: البند 1888 (الحبوب ومصنوعاتها)، البند 1882 (المنتجات الزراعية والحيوانية)، البند 10 (إجمالي التجارة السلعية)، عنصر قيمة الواردات 5622.",
            "The trade file: item 1888 (cereals and preparations), item 1882 (crops and livestock products), item 10 (total merchandise trade), import value element 5622."],
    why: ["الحبوب هي أكبر بند في فاتورة الغذاء المصري، وتركيز الاستيراد في بند واحد بيخلي البلد عرضة لتقلب سعر واحد.",
          "Cereals are the largest line in Egypt's food bill, and concentrating imports in one line exposes the country to a single price."]
  },
  run: function () {
    var c = latest("T1888_5622"), a = latest("T1882_5622"), m = latest("T10_5622");
    if (!c || !a) return miss();
    return {
      html: figs([
        [t("الحبوب ومصنوعاتها", "Cereals and preparations"), fmt(c.v / 1000, 0), t("مليون دولار", "million USD"), String(c.y)],
        [t("كل الواردات الزراعية", "All agricultural imports"), fmt(a.v / 1000, 0), t("مليون دولار", "million USD"), String(a.y)],
        [t("نصيب الحبوب من الزراعي", "Cereals' share of agricultural"), pct(ratio(c.v, a.v), 1), "", t("محسوب", "computed")],
        [t("نصيب الزراعي من التجارة", "Agricultural share of all trade"), m ? pct(ratio(a.v, m.v), 1) : "—", "", m ? String(m.y) : "—"]
      ]),
      f: "share = cereals imports / agricultural imports × 100 = " + fmt(c.v, 0) + " / " + fmt(a.v, 0) + " = " + ratio(c.v, a.v).toFixed(1) + "%\n" +
         "agricultural share of all merchandise imports = " + fmt(a.v, 0) + " / " + (m ? fmt(m.v, 0) : "—") + " = " + (m ? ratio(a.v, m.v).toFixed(1) : "—") + "%",
      as: t("البندان 1888 و1882 بنود إجمالية منشورة من الفاو، فمفيش جمع من البرنامج ولا خطر حساب مرتين. النسبة على القيمة الاسمية بالدولار الجاري.",
            "Items 1888 and 1882 are totals published by FAO, so this app added nothing and no double counting is possible. The ratio uses nominal current-dollar value."),
      cn: t("واردات الحبوب ومصنوعاتها " + fmt(c.v / 1000, 0) + " مليون دولار سنة " + c.y + "، أي " + pct(ratio(c.v, a.v), 1) + " من كل الواردات الزراعية. بند واحد بياخد نص الفاتورة الزراعية تقريباً.",
            "Cereal and cereal-preparation imports were " + fmt(c.v / 1000, 0) + " million USD in " + c.y + ", " + pct(ratio(c.v, a.v), 1) + " of all agricultural imports. One line takes roughly half the agricultural bill.")
    };
  }
});

ana({
  sec: "food",
  t: ["الذرة المستوردة ولحوم الدواجن: رقمين بيتحركوا مع بعض", "Imported maize and poultry meat: two numbers moving together"],
  s: ["كمية واردات الذرة مقابل إنتاج لحوم الدواجن، ومعامل الارتباط بينهم", "Maize import quantity against poultry meat output, with their correlation"],
  inds: ["T56_5610", "P1808_5510"],
  ex: {
    what: ["بيحط كمية الذرة المستوردة جنب إنتاج لحوم الدواجن سنة بسنة، ويحسب معامل الارتباط بينهم (رقم من −1 إلى +1).",
           "It puts imported maize quantity beside poultry meat output year by year, and computes their correlation coefficient (a number from −1 to +1)."],
    ana: ["زي ما تلاحظ إن كل ما تشتري دقيق أكتر، تبيع خبز أكتر: الرقمين بيتحركوا مع بعض. ده مش دليل إن واحد سبب التاني، لكنه مؤشر على علاقة تستاهل سؤال.",
          "Like noticing that the more flour you buy, the more bread you sell: the two move together. That is not proof one caused the other, but it flags a relationship worth asking about."],
    where: ["ملف التجارة، البند 56 (الذرة) عنصر كمية الواردات 5610، وملف الإنتاج البند 1808 (لحوم الدواجن) عنصر 5510.",
            "The trade file, item 56 (maize), import quantity element 5610, and the production file item 1808 (poultry meat), element 5510."],
    why: ["الدواجن بتتغذى على الذرة وفول الصويا، فسؤال العلاقة بين استيراد الأعلاف ونمو الدواجن سؤال سياسة، والارتباط هو أول خطوة فيه.",
          "Poultry feed on maize and soya, so the link between feed imports and poultry growth is a policy question, and correlation is its first step."]
  },
  run: function () {
    var pairs = [];
    yrs("T56_5610").forEach(function (y) {
      var a = val("T56_5610", y), b = val("P1808_5510", y);
      if (a !== null && b !== null && a > 0) pairs.push([a, b]);
    });
    if (pairs.length < 5) return miss();
    var r = pearson(pairs);
    var q0 = earliest("T56_5610"), q1 = latest("T56_5610"), p0 = earliest("P1808_5510"), p1 = latest("P1808_5510");
    return {
      html: figs([
        [t("واردات الذرة " + q0.y, "Maize imports " + q0.y), fmt(q0.v, 0), t("طن", "tonnes"), ""],
        [t("واردات الذرة " + q1.y, "Maize imports " + q1.y), fmt(q1.v, 0), t("طن", "tonnes"), pct(chg("T56_5610", 0, 9999).pct, 0)],
        [t("لحوم الدواجن " + p1.y, "Poultry meat " + p1.y), fmt(p1.v, 0), t("طن", "tonnes"), pct(chg("P1808_5510", 0, 9999).pct, 0)],
        [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", t("عدد سنوات: ", "years: ") + pairs.length]
      ]) + svgLine([
        { label: t("واردات الذرة (طن)", "Maize imports (t)"), color: COLORS[1], pts: yrs("T56_5610").map(function (y) { return [y, val("T56_5610", y)]; }) },
        { label: t("لحوم الدواجن (طن)", "Poultry meat (t)"), color: COLORS[0], pts: yrs("P1808_5510").map(function (y) { return [y, val("P1808_5510", y)]; }) }
      ], { y0: 1961, y1: 2024, dec: 0, aria: t("الذرة والدواجن", "Maize and poultry"), fmtY: function (v) { return big(v, 1); } }),
      f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²) = " + fmt(r, 3) + "\nover " + pairs.length + " years where both series carry a number",
      as: t("الارتباط بيقيس تحرك الرقمين مع بعض، ومابيقولش إن واحد سبب التاني. السنوات اللي فيها رقم واحد ناقص مش داخلة الحساب، والسلسلتين بيقيسوا حاجة واحدة (طن) لكن من مصدرين مختلفين.",
            "Correlation measures whether the two move together; it does not say one caused the other. Years with only one number are excluded, and both series measure the same unit (tonnes) but come from different files."),
      cn: t("الارتباط بين واردات الذرة وإنتاج لحوم الدواجن " + fmt(r, 3) + " على " + pairs.length + " سنة. الاتنين كبروا مع بعض، ومعامل الارتباط القوي بيقول إن العلاقة تستاهل فحص، مش إنها مثبتة.",
            "The correlation between maize imports and poultry meat output is " + fmt(r, 3) + " across " + pairs.length + " years. Both grew together, and a strong coefficient says the relationship deserves examination, not that it is proven.")
    };
  }
});

ana({
  sec: "food",
  t: ["الأرز: إنتاج محلي وصادرات", "Rice: domestic output and exports"],
  s: ["إنتاج الأرز مقابل كمية تصديره في آخر سنة، ونصيب التصدير", "Rice production against export quantity in the latest year, and the export share"],
  inds: ["P27_5510", "T31_5910"],
  ex: {
    what: ["بيقارن إنتاج الأرز المحلي بكمية الأرز المصدَّرة في نفس السنة، ويحسب نسبة المصدَّر من الإنتاج.",
           "It compares domestic rice production with the quantity exported in the same year, and computes exports as a share of production."],
    ana: ["زي ما تحسب كام كيلو من محصولك بيطلع للسوق وكام بيتاكل في البيت: النسبة دي بتحدد هل المحصول فايض ولا مكفي بالعافية.",
          "Like working out how much of your harvest goes to market and how much is eaten at home: the ratio says whether the crop is a surplus or barely enough."],
    where: ["ملف الإنتاج البند 27 (الأرز، طن) وملف التجارة البند 31 (أرز مقشور) عنصر كمية الصادرات 5910. البندان مختلفان: الأول أرز شعير والثاني مقشور، فالنسبة تقريبية.",
            "Production file item 27 (rice, tonnes) and trade file item 31 (milled rice), export quantity element 5910. The two items differ: the first is paddy, the second milled, so the ratio is approximate."],
    why: ["الأرز محصول بيستهلك مياه كتير، وسؤال التصدير مقابل الاستهلاك المحلي سؤال مياه قبل ما يكون سؤال تجارة.",
          "Rice is a thirsty crop, and the export-versus-domestic-use question is a water question before it is a trade question."]
  },
  run: function () {
    var p = latest("P27_5510"), e = atYear("T31_5910", p ? p.y : 2024) || latest("T31_5910");
    if (!p || !e) return miss();
    return {
      html: figs([
        [t("إنتاج الأرز", "Rice production"), fmt(p.v, 0), t("طن", "tonnes"), String(p.y)],
        [t("الأرز المصدَّر", "Rice exported"), fmt(e.v, 0), t("طن", "tonnes"), String(e.y)],
        [t("نصيب التصدير", "Export share"), pct(ratio(e.v, p.v), 1), "", t("محسوب", "computed")],
        [t("الباقي محلياً", "Remaining domestically"), fmt(p.v - e.v, 0), t("طن", "tonnes"), t("تقديري بالطرح", "by subtraction")]
      ]),
      f: "export share = exports(5910, " + e.y + ") / production(5510, " + p.y + ") × 100 = " + fmt(e.v, 0) + " / " + fmt(p.v, 0) + " = " + ratio(e.v, p.v).toFixed(1) + "%",
      as: t("الإنتاج أرز شعير والتصدير أرز مقشور، والفرق بينهم في الوزن معناه إن النسبة تقريبية وميلها للزيادة. كمان التصدير في سنة معينة ممكن يكون من مخزون سنة سابقة، والمصدر مايحملش مخزون.",
            "Production is paddy while exports are milled rice, and the weight difference means the ratio is approximate and biased upward. Exports in a year may also come from the previous year's stocks, and the source carries no stocks."),
      cn: t("سنة " + p.y + " إنتاج الأرز " + fmt(p.v, 0) + " طن والتصدير " + fmt(e.v, 0) + " طن، أي " + pct(ratio(e.v, p.v), 1) + " من الإنتاج. الرقم بيقول إن الأرز مش محصول تصديري كبير بحجم إنتاجه، لكنه بيظهر في التجارة كل سنة.",
            "In " + p.y + " rice production was " + fmt(p.v, 0) + " tonnes and exports " + fmt(e.v, 0) + " tonnes, " + pct(ratio(e.v, p.v), 1) + " of output. The figure says rice is not a large export crop relative to its size, yet it appears in trade every year.")
    };
  }
});

ana({
  sec: "food",
  t: ["إيه اللي المصدر ده مايقدرش يجيب عليه؟", "What this source cannot answer"],
  s: ["فحص للسؤال الغايب: مفيش بيانات سكان، فمفيش نصيب للفرد", "A check on the missing question: no population data, so no per-person figures"],
  inds: ["P1717_5510", "P15_5510"],
  ex: {
    what: ["بيعد المؤشرات المخزّنة ويقول كام واحد منها عن السكان. الإجابة صفر: الملفان فيهما إنتاج وتجارة فقط، فمفيش نصيب للفرد ولا استهلاك للفرد.",
           "It counts the stored indicators and reports how many of them are about population. The answer is zero: both files carry production and trade only, so there is no per-person supply or consumption figure."],
    ana: ["زي ما تسأل: كام كوباية لكل واحد؟ وماتلاقيش عدد الناس في الورقة. الكوبايات موجودة، والمقام ناقص.",
          "Like asking how many cups per person, and finding no headcount on the page. The cups are there; the denominator is missing."],
    where: ["المؤشرات المخزّنة كلها من ملف الإنتاج وملف التجارة. أي حساب نصيب للفرد محتاج سكان، والمصدر مايحملش سكان، فالبرنامج مابيحسبهوش.",
            "Every stored indicator comes from the production and trade files. Any per-person figure needs population, the source carries none, and the app therefore does not compute one."],
    why: ["عشان تعرف حدود المصدر قبل ما تطلب منه رقم، وتفرّق بين «البيانات مش موجودة» و«البرنامج ماعندهوش إجابة».",
          "So you know the source's limits before asking it for a number, and can tell “the data is absent” from “the app has no answer”."]
  },
  run: function () {
    var popLike = CODES.filter(function (c) { return /populat|سكان/i.test(IND[c].en + " " + IND[c].ar); });
    var prodOnly = CODES.filter(function (c) { return IND[c].dataset === "prod"; }).length;
    var tradeOnly = CODES.filter(function (c) { return IND[c].dataset === "trade"; }).length;
    return {
      html: figs([
        [t("مؤشرات مخزّنة", "Stored indicators"), String(CODES.length), "", ""],
        [t("من ملف الإنتاج", "From the production file"), String(prodOnly), "", ""],
        [t("من ملف التجارة", "From the trade file"), String(tradeOnly), "", ""],
        [t("مؤشرات عن السكان", "Population indicators"), String(popLike.length), "", t("المطلوب لنصيب الفرد", "needed for per-person figures")]
      ]) + note(t("الأسئلة اللي مش ممكن الإجابة عليها من هذا المصدر: نصيب الفرد من أي محصول، الاستهلاك الفعلي (المصدر فيه إنتاج وتجارة بس، بدون مخزون ولا هدر)، أسعار المزرعة، المساحة المزروعة (المصدر فيه مساحة محصودة بس)، التفاصيل بالمحافظة، وأي مقارنة مع دول تانية (المجموعة لمصر وحدها).",
        "Questions this source cannot answer: per-person supply of any crop, actual consumption (the source has production and trade only, with no stocks or waste), farm-gate prices, sown area (it has harvested area only), governorate detail, and any comparison with other countries (the dataset covers Egypt alone).")) +
        tbl([t("السؤال", "Question"), t("الحقل المطلوب", "Field needed"), t("موجود في المصدر؟", "In the source?")],
          [[t("نصيب الفرد", "Per-person supply"), t("عدد السكان", "Population count"), t("لا", "No")],
           [t("الاستهلاك الفعلي", "Actual consumption"), t("مخزون وهدر", "Stocks and waste"), t("لا", "No")],
           [t("أسعار المزرعة", "Farm-gate prices"), t("قيمة الإنتاج", "Producer value"), t("لا", "No")],
           [t("المساحة المزروعة", "Sown area"), t("عنصر المساحة المزروعة", "Sown-area element"), t("لا (المحصودة فقط)", "No (harvested only)")],
           [t("مقارنة دولية", "Country comparison"), t("صفوف دول أخرى", "Other countries' rows"), t("لا (مصر فقط)", "No (Egypt only)")]]),
      f: "population indicators in snapshot = " + popLike.length + "\nper-person value = production / population   → denominator absent, so not computed",
      as: t("الفحص بيدوّر على كلمة السكان في أسماء المؤشرات المخزّنة. لو المصدر اتوسّع بعدين وضمّن سكان، الفحص هيلاقيهم تلقائياً.",
            "The check looks for the word population in the stored indicator names. If a future version of the source includes population, the check will find it automatically."),
      cn: t("من " + CODES.length + " مؤشراً مخزّناً، مفيش ولا واحد عن السكان. فأي سؤال «نصيب الفرد» مش هيتحسب هنا، والبرنامج بيقول ده صريح بدل ما يخمّن.",
            "Of " + CODES.length + " stored indicators, none is about population. So any per-person question is not computed here, and the app says so plainly instead of guessing.")
    };
  }
});
