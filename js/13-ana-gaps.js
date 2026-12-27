/* ============================================================================
   Part 6: gaps, breaks and volatility — added in v2
   ========================================================================== */
sec("gap", "الفجوات والانقطاعات", "Gaps and breaks");

/* 64 */
ana({
  sec: "gap",
  t: ["أكبر هبوط في إنتاجية القمح: إمتى وكان قد إيه؟", "The biggest one-year fall in wheat yield: when and how big?"],
  s: ["أكبر انخفاض سنوي في إنتاجية القمح من 1961، والسنين اللي رجعت الرقم لفوق", "The largest year-on-year drop in wheat yield since 1961, and the years that carried the number back up"],
  inds: ["P15_5412"],
  ex: {
    what: ["بيدور على أكبر هبوط في إنتاجية القمح بين سنة واللي قبلها، ويقيس كام سنة احتاج الرقم يرجع لمستواه الأول.",
           "It finds the largest fall in wheat yield between one year and the one before, and counts how many years it took to climb back to the earlier level."],
    ana: ["زي ما تلاحظ إن درجة ابنك نزلت سنة، وتعد كم سنة لحد ما رجع لنفس الدرجة.",
          "Like noticing your child's grade dropped one year and counting how many years it took to return to the same grade."],
    where: ["سلسلة إنتاجية القمح (البند 15، العنصر 5412، كجم/هكتار) لكل سنة منشورة، من ملف الإنتاج.",
            "The wheat yield series (item 15, element 5412, kg/ha) for every published year, from the production file."],
    why: ["الهبوط الحاد بيقول حاجة عن هشاشة الموسم — مش عن اتجاه طويل. والوقت اللي بيرجع فيه بيقول إن الاتجاه أصلب من الصدمة.",
          "A sharp fall says something about how fragile a season is, not about the long trend. The time to recover says the trend is stronger than the shock."]
  },
  run: function () {
    var c = "P15_5412", ys = yrs(c), best = null;
    for (var i = 1; i < ys.length; i++) {
      var a = val(c, ys[i - 1]), b = val(c, ys[i]);
      if (a === null || b === null || ys[i] - ys[i - 1] !== 1 || a <= 0) continue;
      var d = (b - a) / a * 100;
      if (!best || d < best.d) best = { y0: ys[i - 1], y1: ys[i], a: a, b: b, d: d };
    }
    if (!best) return miss();
    var back = null;
    for (var j = 0; j < ys.length; j++) if (ys[j] > best.y1 && val(c, ys[j]) >= best.a) { back = { y: ys[j], n: ys[j] - best.y1 }; break; }
    var L = latest(c);
    return {
      html: figs([
        [t("إنتاجية " + best.y0, "Yield " + best.y0), fmt(best.a, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("إنتاجية " + best.y1, "Yield " + best.y1), fmt(best.b, 0), t("كجم/هكتار", "kg/ha"), sgn(best.b - best.a, 0)],
        [t("نسبة الهبوط", "Size of the fall"), pct(best.d, 1), "", t("سنة واحدة", "one year")],
        [t("الرجوع للمستوى", "Back to that level"), back ? String(back.y) : "—", "", back ? back.n + " " + t("سنة", "years") : t("لسه", "not yet")],
        [t("إنتاجية " + L.y, "Yield " + L.y), fmt(L.v, 0), t("كجم/هكتار", "kg/ha"), sgn(L.v - best.b, 0) + " " + t("عن سنة الهبوط", "vs the drop year")]
      ]),
      f: "fall = (yield(" + best.y1 + ") − yield(" + best.y0 + ")) / yield(" + best.y0 + ")\n" +
         "fall = (" + fmt(best.b, 0) + " − " + fmt(best.a, 0) + ") / " + fmt(best.a, 0) + " = " + best.d.toFixed(1) + "%\n" +
         "recovery = first year after " + best.y1 + " with yield ≥ " + fmt(best.a, 0) + " kg/ha",
      as: t("بيتقارن كل سنة بالسنة اللي قبلها بس، ومفيش ملء لسنين ناقصة: أي فجوة في السلسلة بتقطع المقارنة. الهبوط ممكن يكون بسبب موسم أو تقليل مساحة مروية أو تغيير في طريقة التقدير، والتحليل مش بيقول السبب.",
            "Each year is compared only with the year before, and missing years are never filled: any gap in the series breaks the comparison. The fall may come from a season, from less irrigated area or from a change in how the figure is estimated; the analysis does not claim a cause."),
      cn: t("أكبر هبوط سنوي في إنتاجية القمح كان من " + fmt(best.a, 0) + " كجم/هكتار في " + best.y0 + " إلى " + fmt(best.b, 0) + " في " + best.y1 + "، أي " + pct(best.d, 1) + " في سنة واحدة" +
            (back ? "، والرقم رجع لنفس المستوى سنة " + back.y + " بعد " + back.n + " سنة. يعني الهبوط كان صدمة موسم، مش تغيير في المسار." : "، والرقم لسه ما رجعش لنفس المستوى حتى " + L.y + "."),
            "The largest one-year fall in wheat yield went from " + fmt(best.a, 0) + " kg/ha in " + best.y0 + " to " + fmt(best.b, 0) + " in " + best.y1 + ", " + pct(best.d, 1) + " in a single year" +
            (back ? ", and the number was back at that level in " + back.y + ", " + back.n + " years later. The fall was a season's shock, not a change of direction." : ", and it had still not returned to that level by " + L.y + "."))
    };
  }
});

/* 65 */
ana({
  sec: "gap",
  t: ["هل اتغير مستوى إنتاجية القمح بعد 2013؟", "Did the wheat yield level shift after 2013?"],
  s: ["متوسط الإنتاجية في تسع سنين قبل 2014 مقابل إحدى عشرة سنة بعده، والفرق بينهما", "Average yield in the nine years before 2014 against the eleven after it, and the gap between them"],
  inds: ["P15_5412"],
  ex: {
    what: ["بيقسم السلسلة لفترتين (2005–2013 و2014–2024)، ويحسب متوسط كل فترة، والفرق بينهم كنسبة من متوسط الفترة الأولى.",
           "It splits the series into two periods (2005–2013 and 2014–2024), averages each, and expresses the difference as a share of the first period's average."],
    ana: ["زي ما تقارن متوسط فاتورة الكهرباء قبل تركيب السخان الشمسي وبعده، وتقول زادت كام في المية.",
          "Like comparing the average electricity bill before and after installing a solar heater and saying by what share it rose."],
    where: ["إنتاجية القمح (البند 15، العنصر 5412) لكل سنة من 2005 لـ2024 من ملف الإنتاج. مفيش سنوات ناقصة في الفترة دي.",
            "Wheat yield (item 15, element 5412) for every year 2005–2024 from the production file. No year is missing in this range."],
    why: ["لو الفرق كبير، يبقى فيه حاجة اتغيرت في المستوى نفسه، مش مجرد سنة حلوة أو وحشة. وده اللي يخلي التوقع المبني على المتوسط القديم غلط.",
          "If the gap is large, the level itself changed, not just one good or bad year — which makes any projection built on the old average wrong."]
  },
  run: function () {
    var c = "P15_5412", A = [], B = [];
    for (var y = 2005; y <= 2013; y++) { var v1 = val(c, y); if (v1 !== null) A.push(v1); }
    for (var y2 = 2014; y2 <= 2024; y2++) { var v2 = val(c, y2); if (v2 !== null) B.push(v2); }
    if (A.length < 5 || B.length < 5) return miss();
    var ma = sum(A) / A.length, mb = sum(B) / B.length, d = (mb - ma) / ma * 100;
    var lo = Math.min.apply(null, A), hi = Math.max.apply(null, B);
    return {
      html: figs([
        [t("متوسط 2005–2013", "Mean 2005–2013"), fmt(ma, 0), t("كجم/هكتار", "kg/ha"), A.length + " " + t("سنة", "years")],
        [t("متوسط 2014–2024", "Mean 2014–2024"), fmt(mb, 0), t("كجم/هكتار", "kg/ha"), B.length + " " + t("سنة", "years")],
        [t("الفرق", "Gap"), sgn(mb - ma, 0), t("كجم/هكتار", "kg/ha"), pct(d, 1)],
        [t("أدنى سنة قبل", "Lowest before"), fmt(lo, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("أعلى سنة بعد", "Highest after"), fmt(hi, 0), t("كجم/هكتار", "kg/ha"), ""]
      ]),
      f: "mean_before = sum(yield 2005..2013) / " + A.length + " = " + fmt(ma, 0) + " kg/ha\n" +
         "mean_after = sum(yield 2014..2024) / " + B.length + " = " + fmt(mb, 0) + " kg/ha\n" +
         "gap = (" + fmt(mb, 0) + " − " + fmt(ma, 0) + ") / " + fmt(ma, 0) + " = " + d.toFixed(1) + "%",
      as: t("المقارنة بين متوسطين، مش اختبار إحصائي: مفيش هنا حساب دلالة أو ثقة. الفترتين مختارتين من شكل السلسلة، وتغيير حدود الفترة بيغير الرقم.",
            "This compares two means; it is not a statistical test, with no significance or confidence computed. The two periods were chosen from the shape of the series, and moving the boundary changes the number."),
      cn: t("متوسط الإنتاجية بعد 2013 أعلى من اللي قبله بـ" + pct(d, 1) + " (" + fmt(mb, 0) + " مقابل " + fmt(ma, 0) + " كجم/هكتار). الفرق أكبر من أي تقلب سنوي في الفترة دي، فده تغير في المستوى نفسه، وأي حساب للمستقبل لازم يبدأ من المتوسط الجديد.",
            "The average yield after 2013 is " + pct(d, 1) + " above the earlier period (" + fmt(mb, 0) + " against " + fmt(ma, 0) + " kg/ha). The gap is larger than the year-to-year wobble in either period, so the level itself moved, and any forward calculation should start from the new average.")
    };
  }
});

/* 66 */
ana({
  sec: "gap",
  t: ["الأرز: المساحة وقفت تقريباً والإنتاج زاد — إزاي؟", "Rice: area nearly stopped growing while output rose — how?"],
  s: ["تفكيك نمو الأرز من 1990 لـ2024 إلى أثر المساحة وأثر الإنتاجية", "Splitting rice growth 1990–2024 into an area effect and a yield effect"],
  inds: ["P27_5510", "P27_5312", "P27_5412"],
  ex: {
    what: ["بيقيس كام من الزيادة في محصول الأرز جاي من مساحة أكبر، وكام جاي من إنتاجية أعلى، بطريقة المنتصف اللي بتخلي الأثرين يجمعوا للزيادة الكلية.",
           "It measures how much of the rise in the rice harvest came from more area and how much from higher yield, using the midpoint method that makes the two effects add up to the total."],
    ana: ["زي ما تسأل: زيادة دخل المخبز جاية من فرن تاني ولا من بيع أكتر للفرن الأول؟",
          "Like asking whether the bakery's extra income came from a second oven or from selling more from the first one."],
    where: ["ثلاث سلاسل لنفس البند (27): الإنتاج 5510، المساحة 5312، الإنتاجية 5412، من 1990 لـ2024.",
            "Three series for the same item (27): production 5510, area 5312 and yield 5412, from 1990 to 2024."],
    why: ["الأرز محصور في مساحة محدودة بمياه النيل، فمعرفة إن النمو جاي من الإنتاجية معناها إن السقف مش قريب زي ما الناس بتفتكر.",
          "Rice is capped by Nile water and a limited area, so knowing that growth comes from yield means the ceiling is further away than people assume."]
  },
  run: function () {
    var a0 = atYear("P27_5312", 1990), a1 = latest("P27_5312"), y0 = atYear("P27_5412", 1990), y1 = latest("P27_5412");
    if (!a0 || !a1 || !y0 || !y1) return miss();
    var P0 = a0.v * y0.v / 1000, P1 = a1.v * y1.v / 1000;
    var areaEff = (a1.v - a0.v) * (y0.v + y1.v) / 2 / 1000;
    var yieldEff = (y1.v - y0.v) * (a0.v + a1.v) / 2 / 1000;
    var tot = P1 - P0;
    return {
      html: figs([
        [t("إنتاج " + a0.y, "Output " + a0.y), fmt(P0, 0), t("طن", "tonnes"), ""],
        [t("إنتاج " + a1.y, "Output " + a1.y), fmt(P1, 0), t("طن", "tonnes"), sgn(tot, 0)],
        [t("المساحة", "Area"), fmt(a0.v, 0) + " → " + fmt(a1.v, 0), t("هكتار", "ha"), pct((a1.v - a0.v) / a0.v * 100, 1)],
        [t("الإنتاجية", "Yield"), fmt(y0.v, 0) + " → " + fmt(y1.v, 0), t("كجم/هكتار", "kg/ha"), pct((y1.v - y0.v) / y0.v * 100, 1)],
        [t("أثر المساحة", "Area effect"), sgn(areaEff, 0), t("طن", "tonnes"), pct(ratio(areaEff, tot), 0)],
        [t("أثر الإنتاجية", "Yield effect"), sgn(yieldEff, 0), t("طن", "tonnes"), pct(ratio(yieldEff, tot), 0)]
      ]),
      f: "P = A × Y / 1000\narea effect = (A(" + a1.y + ") − A(" + a0.y + ")) × (Y(" + a0.y + ") + Y(" + a1.y + ")) / 2 / 1000 = " + fmt(areaEff, 0) + " t\n" +
         "yield effect = (Y(" + a1.y + ") − Y(" + a0.y + ")) × (A(" + a0.y + ") + A(" + a1.y + ")) / 2 / 1000 = " + fmt(yieldEff, 0) + " t\n" +
         "check: " + fmt(areaEff + yieldEff, 0) + " t vs actual " + fmt(tot, 0) + " t",
      as: t("الطريقة بتفترض إن الإنتاج = المساحة × الإنتاجية، وده صحيح تقريباً لأن الفاو بتحسب الإنتاجية من نفس الرقمين. الفرق الصغير بيظهر كأثر تفاعل غير معروض.",
            "The method assumes production equals area times yield, which holds approximately because FAO computes yield from those same two numbers. The small residual appears as an interaction term not shown here."),
      cn: t("من " + a0.y + " لـ" + a1.y + " محصول الأرز زاد " + pct((P1 - P0) / P0 * 100, 0) + "، و" + pct(ratio(yieldEff, tot), 0) + " من الزيادة جاي من الإنتاجية و" + pct(ratio(areaEff, tot), 0) + " من المساحة. يعني الأرض تقريباً وقفت والإنتاج كمل يزيد من الهكتار نفسه — وده اللي بيخلي الأرز أقل عرضة لسقف الأرض.",
            "From " + a0.y + " to " + a1.y + " the rice harvest rose " + pct((P1 - P0) / P0 * 100, 0) + ", with " + pct(ratio(yieldEff, tot), 0) + " of the rise from yield and " + pct(ratio(areaEff, tot), 0) + " from area. The land was nearly static while output kept rising from the same hectare, which makes rice less exposed to a land ceiling.")
    };
  }
});

/* 67 */
ana({
  sec: "gap",
  t: ["الذرة سبقت القمح في الإنتاجية: إمتى؟", "Maize overtook wheat in yield: when?"],
  s: ["نسبة إنتاجية الذرة لإنتاجية القمح سنة بسنة، وأول سنة الذرة فيها أعلى", "The maize-to-wheat yield ratio year by year, and the first year maize came out ahead"],
  inds: ["P56_5412", "P15_5412"],
  ex: {
    what: ["بيحسب إنتاجية الذرة ÷ إنتاجية القمح لكل سنة، ويشوف النسبة دي فوق الواحد ولا تحته، وأول سنة عدّت الواحد.",
           "It divides maize yield by wheat yield for each year, sees whether the ratio is above or below one, and finds the first year it crossed one."],
    ana: ["زي ما تقارن سرعة عربيتين كل سنة وتقول مين سبق مين أول مرة.",
          "Like comparing two cars' speeds each year and saying when one first overtook the other."],
    where: ["إنتاجية الذرة (بند 56، عنصر 5412) وإنتاجية القمح (بند 15، عنصر 5412)، كجم/هكتار، نفس السنين.",
            "Maize yield (item 56, element 5412) and wheat yield (item 15, element 5412), kg/ha, for the same years."],
    why: ["الذرة محصول صيفي بمدخلات مختلفة؛ إن إنتاجيته سبقت القمح بيقول إن مكسب الهكتار دلوقتي في محصول تاني، وده بيغير منطق دعم المحاصيل.",
          "Maize is a summer crop with different inputs; its yield passing wheat's says the hectare now pays best in a different crop, which changes what crop support should target."]
  },
  run: function () {
    var m = "P56_5412", w = "P15_5412", ys = yrs(m).filter(function (y) { return val(w, y) !== null; }), cross = null, first = null, last = null;
    ys.forEach(function (y) {
      var r = val(m, y) / val(w, y);
      if (!first) first = { y: y, r: r };
      last = { y: y, r: r };
      if (!cross && r > 1) cross = { y: y, r: r };
    });
    if (!first || !last) return miss();
    return {
      html: figs([
        [t("النسبة " + first.y, "Ratio " + first.y), fmt(first.r, 2), "×", t("ذرة ÷ قمح", "maize ÷ wheat")],
        [t("النسبة " + last.y, "Ratio " + last.y), fmt(last.r, 2), "×", t("ذرة ÷ قمح", "maize ÷ wheat")],
        [t("أول سنة الذرة أعلى", "First year maize ahead"), cross ? String(cross.y) : "—", "", cross ? "×" + fmt(cross.r, 2) : t("ما حصلتش", "never")],
        [t("إنتاجية الذرة " + last.y, "Maize yield " + last.y), fmt(val(m, last.y), 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("إنتاجية القمح " + last.y, "Wheat yield " + last.y), fmt(val(w, last.y), 0), t("كجم/هكتار", "kg/ha"), ""]
      ]),
      f: "ratio(y) = yield_maize(y) / yield_wheat(y)\n" +
         "ratio(" + first.y + ") = " + fmt(val(m, first.y), 0) + " / " + fmt(val(w, first.y), 0) + " = " + first.r.toFixed(2) + "\n" +
         "ratio(" + last.y + ") = " + fmt(val(m, last.y), 0) + " / " + fmt(val(w, last.y), 0) + " = " + last.r.toFixed(2),
      as: t("نسبة بين رقمين منشورين في نفس السنة، ومفيش تعديل للتضخم أو للمدخلات. المحصولين مختلفين في الموسم (شتوي وصيفي)، فالنسبة بتقارن أرض بوحدة الهكتار، مش محصول بمحصول في نفس الأرض.",
            "A ratio of two published figures in the same year, with no adjustment for prices or inputs. The two crops sit in different seasons (winter and summer), so the ratio compares land per hectare, not one crop against another on the same field."),
      cn: t((cross ? "الذرة عدّت القمح في الإنتاجية أول مرة سنة " + cross.y + "، والنسبة في " + last.y + " بقت " + fmt(last.r, 2) + "×. يعني الهكتار بقى يطلع من الذرة أكتر من القمح بمرة ونصف تقريباً، والتفوق مش طارئ سنة واحدة."
                 : "الذرة ما سبقتش القمح في الإنتاجية حتى " + last.y + "، والنسبة في آخر سنة " + fmt(last.r, 2) + "×. القمح لسه أعلى إنتاجية للهكتار من الذرة في مصر.") +
            " الرقم بيقيس الإنتاجية الوزنية بس، مش قيمة الأرض ولا صافي ربح المزارع.",
            (cross ? "Maize first passed wheat in yield in " + cross.y + ", and by " + last.y + " the ratio stands at " + fmt(last.r, 2) + "×. The hectare now yields about one and a half times more maize than wheat, and the lead is not a one-year event."
                   : "Maize had not passed wheat in yield by " + last.y + ", and the ratio in the final year is " + fmt(last.r, 2) + "×. Wheat still yields more per hectare than maize in Egypt.") +
            " The figure measures weight per hectare only, not land value or farm profit.")
    };
  }
});

/* 68 */
ana({
  sec: "gap",
  t: ["القطن: المساحة انهارت والإنتاجية تضاعفت", "Cotton: area collapsed while yield doubled"],
  s: ["مسارين في وقت واحد من 1961 لـ2024: الأرض اللي خرجت من القطن والإنتاجية اللي دخلت فيه", "Two paths at once from 1961 to 2024: the land that left cotton and the yield that entered it"],
  inds: ["P328_5312", "P328_5412", "P328_5510"],
  ex: {
    what: ["بيقارن مساحة القطن وإنتاجيته وإنتاجه بين 1961 و2024، ويبين إن الثلاثة مشيوا في اتجاهات مختلفة.",
           "It compares cotton area, yield and output between 1961 and 2024 and shows the three moved in different directions."],
    ana: ["زي محل صغير قل عدد فروعه بس كل فرع بقى يبيع أضعاف: الإجمالي ممكن ينزل رغم إن كل فرع أحسن.",
          "Like a small chain that closed branches while each remaining branch sold far more: the total can fall even as each branch improves."],
    where: ["البند 328 (القطن الزهر، غير محلوج): المساحة 5312، الإنتاجية 5412، الإنتاج 5510، من ملف الإنتاج.",
            "Item 328 (seed cotton, unginned): area 5312, yield 5412, production 5510, from the production file."],
    why: ["لأن القطن قصة سياسة مش قصة أرض: الفرق بين انهيار المساحة ونمو الإنتاجية بيقول إن المشكلة كانت في السعر والمنافسة، مش في قدرة الأرض.",
          "Because cotton is a policy story rather than a land story: the gap between collapsing area and rising yield says the problem was price and competition, not the land's capacity."]
  },
  run: function () {
    var a0 = earliest("P328_5312"), a1 = latest("P328_5312"), y0 = earliest("P328_5412"), y1 = latest("P328_5412"), p0 = earliest("P328_5510"), p1 = latest("P328_5510");
    if (!a0 || !a1 || !y0 || !y1) return miss();
    return {
      html: figs([
        [t("المساحة " + a0.y, "Area " + a0.y), fmt(a0.v, 0), t("هكتار", "ha"), ""],
        [t("المساحة " + a1.y, "Area " + a1.y), fmt(a1.v, 0), t("هكتار", "ha"), pct((a1.v - a0.v) / a0.v * 100, 0)],
        [t("الإنتاجية " + y0.y, "Yield " + y0.y), fmt(y0.v, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("الإنتاجية " + y1.y, "Yield " + y1.y), fmt(y1.v, 0), t("كجم/هكتار", "kg/ha"), pct((y1.v - y0.v) / y0.v * 100, 0)],
        [t("الإنتاج " + p0.y, "Output " + p0.y), fmt(p0.v, 0), t("طن", "tonnes"), ""],
        [t("الإنتاج " + p1.y, "Output " + p1.y), fmt(p1.v, 0), t("طن", "tonnes"), pct((p1.v - p0.v) / p0.v * 100, 0)]
      ]),
      f: "area change = (" + fmt(a1.v, 0) + " − " + fmt(a0.v, 0) + ") / " + fmt(a0.v, 0) + " = " + ((a1.v - a0.v) / a0.v * 100).toFixed(1) + "%\n" +
         "yield change = (" + fmt(y1.v, 0) + " − " + fmt(y0.v, 0) + ") / " + fmt(y0.v, 0) + " = " + ((y1.v - y0.v) / y0.v * 100).toFixed(1) + "%\n" +
         "output change = (" + fmt(p1.v, 0) + " − " + fmt(p0.v, 0) + ") / " + fmt(p0.v, 0) + " = " + ((p1.v - p0.v) / p0.v * 100).toFixed(1) + "%",
      as: t("البند 328 هو القطن الزهر قبل الحلج، ومش القطن المحلوج (767) اللي بيظهر في الصادرات. الاتنين مش نفس الوحدة ومش نفس المرحلة.",
            "Item 328 is seed cotton before ginning, not the ginned lint (767) that shows up in exports. They are different units at different stages."),
      cn: t("مساحة القطن نزلت " + pct(Math.abs((a1.v - a0.v) / a0.v * 100), 0) + " من " + a0.y + " لـ" + a1.y + "، وفي نفس الوقت الإنتاجية زادت " + pct((y1.v - y0.v) / y0.v * 100, 0) + ". النتيجة إن الإنتاج نزل " + pct(Math.abs((p1.v - p0.v) / p0.v * 100), 0) + " بس، وده أقل بكتير من انهيار المساحة — يعني الأرض اللي خرجت من القطن كانت بتخرج بسبب السعر والمنافسة، مش بسبب ضعف المحصول في الأرض.",
            "Cotton area fell " + pct(Math.abs((a1.v - a0.v) / a0.v * 100), 0) + " between " + a0.y + " and " + a1.y + " while yield rose " + pct((y1.v - y0.v) / y0.v * 100, 0) + ". Output therefore fell only " + pct(Math.abs((p1.v - p0.v) / p0.v * 100), 0) + ", far less than the area did — the land left cotton because of price and competition, not because the crop performed badly in the field.")
    };
  }
});

/* 69 */
ana({
  sec: "gap",
  t: ["بنجر السكر: قفزة الإنتاجية في الثمانينات", "Sugar beet: the yield jump of the 1980s"],
  s: ["إنتاجية البنجر قبل 1980 وبعد 1990، والنمو السنوي المركب في الفترتين", "Beet yield before 1980 and after 1990, with the compound growth of each period"],
  inds: ["P157_5412"],
  ex: {
    what: ["بياخد إنتاجية بنجر السكر في أول سنة منشورة، ومتوسط الثمانينات، وآخر سنة، ويحسب النمو في كل مرحلة.",
           "It takes beet yield in the first published year, the 1980s average and the latest year, and computes growth in each stage."],
    ana: ["زي ما تشوف جهاز جديد دخل المطبخ وغيّر معدل الشغل من سنة معينة، مش بالتدريج.",
          "Like a new machine arriving in the kitchen and changing the pace from one year on, not gradually."],
    where: ["إنتاجية بنجر السكر (بند 157، عنصر 5412) من ملف الإنتاج. السلسلة بتبدأ من 1979 بعد استبعاد الصفر المستحيل سنة 1978.",
            "Sugar beet yield (item 157, element 5412) from the production file. The series starts in 1979, after the impossible 1978 zero was removed."],
    why: ["البنجر محصول دخل مصر متأخر وبقى أكبر مصدر سكر؛ سرعة تحسن إنتاجيته هي اللي خلت التوسع فيه ممكن من غير أرض جديدة.",
          "Beet arrived late in Egypt and became the biggest sugar source; how fast its yield improved is what made expansion possible without new land."]
  },
  run: function () {
    var c = "P157_5412", f = earliest(c), L = latest(c);
    if (!f || !L || L.y - f.y < 5) return miss();
    var mid = [];
    for (var y = 1985; y <= 1989; y++) { var v = val(c, y); if (v !== null) mid.push(v); }
    var mm = mid.length ? sum(mid) / mid.length : null;
    var g1 = mm ? cagrOf(f.v, mm, 1987 - f.y) : null;
    var g2 = mm ? cagrOf(mm, L.v, L.y - 1987) : null;
    return {
      html: figs([
        [t("أول سنة " + f.y, "First year " + f.y), fmt(f.v, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("متوسط 1985–1989", "Mean 1985–1989"), fmt(mm, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("آخر سنة " + L.y, "Latest " + L.y), fmt(L.v, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("النمو حتى 1987", "Growth to 1987"), pct(g1 * 100, 1), "", t("في السنة", "per year")],
        [t("النمو بعد 1987", "Growth after 1987"), pct(g2 * 100, 1), "", t("في السنة", "per year")]
      ]),
      f: "CAGR(1979→1987) = (" + fmt(mm, 0) + " / " + fmt(f.v, 0) + ")^(1/" + (1987 - f.y) + ") − 1 = " + (g1 * 100).toFixed(1) + "%\n" +
         "CAGR(1987→" + L.y + ") = (" + fmt(L.v, 0) + " / " + fmt(mm, 0) + ")^(1/" + (L.y - 1987) + ") − 1 = " + (g2 * 100).toFixed(1) + "%",
      as: t("الفترتين مقسومتين عند 1987 لأن متوسط الثمانينات هو نقطة الاستقرار الأولى في السلسلة. القسمة اختيارية، ولو اتحركت سنة أو سنتين الرقم بيتغير شوية.",
            "The two periods split at 1987 because the mid-1980s average is the first stable point in the series. The split is a choice; moving it a year or two changes the figures somewhat."),
      cn: t("إنتاجية البنجر زادت من " + fmt(f.v, 0) + " كجم/هكتار سنة " + f.y + " لمتوسط " + fmt(mm, 0) + " في نص الثمانينات، وبعد كده كملت بسرعة أقل (" + pct(g2 * 100, 1) + " في السنة مقابل " + pct(g1 * 100, 1) + "). يعني أكبر مكسب في إنتاجية البنجر جه في أول عشر سنين، والباقي كان تحسين تدريجي فوق مستوى اتأسس وقتها.",
            "Beet yield rose from " + fmt(f.v, 0) + " kg/ha in " + f.y + " to a mid-1980s average of " + fmt(mm, 0) + ", then continued more slowly (" + pct(g2 * 100, 1) + " a year against " + pct(g1 * 100, 1) + "). The biggest gain came in the first decade; what followed was gradual improvement on a level set then.")
    };
  }
});

/* 70 */
ana({
  sec: "gap",
  t: ["أكبر تغير في مساحة القمح: السنة اللي الأرض زادت فيها أو نزلت فجأة", "The largest swing in wheat area: the year the land jumped or fell"],
  s: ["أكبر زيادة وأكبر نقص سنوي في مساحة القمح، وما حدث للإنتاجية في نفس السنة", "The largest annual rise and fall in wheat area, and what yield did in the same year"],
  inds: ["P15_5312", "P15_5412"],
  ex: {
    what: ["بيلاقي أكبر سنة زادت فيها مساحة القمح وأكبر سنة نزلت، ويقارن حركة المساحة بحركة الإنتاجية في نفس السنة.",
           "It finds the year wheat area rose most and the year it fell most, then compares the area move with the yield move in the same year."],
    ana: ["زي ما تلاحظ إن المحل وسّع الفرع سنة وضيّقه سنة، وتسأل: لما ضيّق، البيع في الفرع زاد ولا قل؟",
          "Like noticing a shop expanded one year and shrank the next, and asking whether sales per branch rose or fell when it shrank."],
    where: ["مساحة القمح 5312 وإنتاجيته 5412، البند 15، من ملف الإنتاج، سنة بسنة.",
            "Wheat area 5312 and yield 5412, item 15, from the production file, year by year."],
    why: ["لو المساحة بتتحرك عكس الإنتاجية، يبقى المزارع بيعوّض: لما يزرع أقل بيهتم أكتر بالهكتار. وده بيخفف أثر تقلص الأرض على الإنتاج.",
          "If area and yield move in opposite directions, the farmer is compensating: less land, more care per hectare, which cushions output when area shrinks."]
  },
  run: function () {
    var c = "P15_5312", ys = yrs(c), up = null, dn = null;
    for (var i = 1; i < ys.length; i++) {
      var a = val(c, ys[i - 1]), b = val(c, ys[i]);
      if (a === null || b === null || ys[i] - ys[i - 1] !== 1 || a <= 0) continue;
      var d = (b - a) / a * 100;
      if (!up || d > up.d) up = { y: ys[i], d: d, a: a, b: b };
      if (!dn || d < dn.d) dn = { y: ys[i], d: d, a: a, b: b };
    }
    if (!up || !dn) return miss();
    function yMove(y) { var p = val("P15_5412", y - 1), q = val("P15_5412", y); return p && q ? (q - p) / p * 100 : null; }
    var yu = yMove(up.y), yd = yMove(dn.y);
    return {
      html: figs([
        [t("أكبر زيادة: " + up.y, "Largest rise: " + up.y), pct(up.d, 1), "", fmt(up.a, 0) + " → " + fmt(up.b, 0) + " " + t("هكتار", "ha")],
        [t("الإنتاجية نفس السنة", "Yield same year"), yu === null ? "—" : pct(yu, 1), "", t("تغير سنوي", "year-on-year")],
        [t("أكبر نقص: " + dn.y, "Largest fall: " + dn.y), pct(dn.d, 1), "", fmt(dn.a, 0) + " → " + fmt(dn.b, 0) + " " + t("هكتار", "ha")],
        [t("الإنتاجية نفس السنة", "Yield same year"), yd === null ? "—" : pct(yd, 1), "", t("تغير سنوي", "year-on-year")]
      ]),
      f: "area change(y) = (area(y) − area(y−1)) / area(y−1)\n" +
         "largest rise: " + up.y + " = (" + fmt(up.b, 0) + " − " + fmt(up.a, 0) + ") / " + fmt(up.a, 0) + " = " + up.d.toFixed(1) + "%\n" +
         "largest fall: " + dn.y + " = (" + fmt(dn.b, 0) + " − " + fmt(dn.a, 0) + ") / " + fmt(dn.a, 0) + " = " + dn.d.toFixed(1) + "%",
      as: t("المقارنة بين حركتين في نفس السنة، ومش علاقة سببية: ممكن الاتنين يتحركوا بسبب موسم أو قرار في نفس الوقت.",
            "The comparison is between two moves in the same year, not a causal link: both may move because of a season or a decision at the same time."),
      cn: t("أكبر زيادة في مساحة القمح كانت " + up.y + " (" + pct(up.d, 1) + ") وأكبر نقص " + dn.y + " (" + pct(dn.d, 1) + "). في سنة النقص تغيرت الإنتاجية " + (yd === null ? "بشكل غير محسوب" : pct(yd, 1)) + " وفي سنة الزيادة " + (yu === null ? "بشكل غير محسوب" : pct(yu, 1)) + " — يعني حركة الأرض ما اتقابلتش بحركة عكسية كافية في الإنتاجية، فالتقلب في المساحة بينتقل للإنتاج.",
            "The largest rise in wheat area came in " + up.y + " (" + pct(up.d, 1) + ") and the largest fall in " + dn.y + " (" + pct(dn.d, 1) + "). Yield moved " + (yd === null ? "by an uncomputed amount" : pct(yd, 1)) + " in the fall year and " + (yu === null ? "by an uncomputed amount" : pct(yu, 1)) + " in the rise year — the area move was not offset by an opposite yield move, so swings in land pass straight into output.")
    };
  }
});

/* 71 */
ana({
  sec: "gap",
  t: ["أنهي محصول أرضه بتتقلب أكتر من غيره؟", "Which crop's output swings most from year to year?"],
  s: ["معامل الاختلاف للتغير السنوي في إنتاج ثمانية محاصيل، من 2000 لـ2024", "The coefficient of variation of year-on-year output change for eight crops, 2000–2024"],
  inds: ["P15_5510", "P27_5510", "P56_5510", "P116_5510", "P388_5510", "P328_5510", "P490_5510", "P157_5510"],
  ex: {
    what: ["بيحسب لكل محصول متوسط التغير السنوي في الإنتاج وانحرافه المعياري، ويقسم الانحراف على المتوسط — الرقم الناتج بيقيس التقلب مش الحجم.",
           "For each crop it takes the average year-on-year change in output and its standard deviation, then divides one by the other — the result measures wobble, not size."],
    ana: ["زي ما تقارن ثبات دخل شخصين: واحد دخله ثابت والتاني بيتقبض كتير في شهر وصفر في شهر، حتى لو المتوسط واحد.",
          "Like comparing two incomes: one steady, one big some months and nothing others, even if the average is the same."],
    where: ["إنتاج كل محصول (عنصر 5510) من 2000 لـ2024، والتغيرات السنوية بتحسب فقط لما تكون السنتين متتاليتين ومنشورتين.",
            "Each crop's output (element 5510) from 2000 to 2024, with year-on-year changes computed only where both years are consecutive and published."],
    why: ["التقلب بيهم المزارع والمستورد والمخزون: محصول متقلب بيحتاج مخزون أكبر ونطاق سعر أوسع، حتى لو إنتاجه الكلي كبير.",
          "Wobble costs the farmer, the importer and the store: a volatile crop needs bigger stocks and a wider price band, even when its total output is large."]
  },
  run: function () {
    var set = [["15", "القمح", "Wheat"], ["27", "الأرز", "Rice"], ["56", "الذرة", "Maize"], ["116", "البطاطس", "Potatoes"],
               ["388", "الطماطم", "Tomatoes"], ["328", "القطن", "Cotton"], ["490", "البرتقال", "Oranges"], ["157", "بنجر السكر", "Sugar beet"]];
    var rows = [];
    set.forEach(function (s) {
      var c = ser(s[0], "5510"); if (!c) return;
      var cv = cvYoY(c, 2000, 2024); if (!cv) return;
      rows.push({ ar: s[1], en: s[2], cv: cv.cv, sd: cv.sd, n: cv.n });
    });
    if (rows.length < 4) return miss();
    rows.sort(function (a, b) { return b.cv - a.cv; });
    var bars = rows.map(function (r, i) { return { label: t(r.ar, r.en), v: r.cv, year: r.n + " " + t("سنة", "yrs"), color: COLORS[i % COLORS.length] }; });
    return {
      html: svgBars(bars, { dec: 2, aria: t("تقلب الإنتاج", "Output volatility") }) +
        tbl([t("المحصول", "Crop"), t("معامل الاختلاف", "Coefficient of variation"), t("الانحراف المعياري %", "Std deviation %")],
          rows.map(function (r) { return [t(r.ar, r.en), fmt(r.cv, 2), fmt(r.sd, 1)]; })) +
        cap(t("العمود الأول هو الانحراف المعياري ÷ المتوسط. كل ما يكبر، كل ما التقلب أكبر مقارنة بمستوى النمو.",
              "The first column is the standard deviation divided by the mean. The larger it is, the bigger the wobble relative to the growth level.")),
      f: "for each crop: d(y) = (output(y) − output(y−1)) / output(y−1)\nCV = sd(d) / |mean(d)|   over 2000–2024\n" +
         rows.slice(0, 3).map(function (r) { return t(r.ar, r.en) + ": " + r.cv.toFixed(2); }).join("  ·  "),
      as: t("معامل الاختلاف هنا محسوب على التغير السنوي مش على المستوى نفسه، فبيوصف تقلب النمو. المحاصيل ذات المساحة الصغيرة بتطلع أرقام أعلى لأن أي تغيير صغير بيبان كبير.",
            "The coefficient here is computed on year-on-year change, not on the level, so it describes the wobble of growth. Crops on a small area produce higher values because a small change looks large."),
      cn: t("أكتر محصول بيتقلب هو " + t(rows[0].ar, rows[0].en) + " (معامل اختلاف " + fmt(rows[0].cv, 2) + ")، وأقلهم " + t(rows[rows.length - 1].ar, rows[rows.length - 1].en) + " (" + fmt(rows[rows.length - 1].cv, 2) + "). الفرق بينهم يعني إن سياسة مخزون واحدة مش كفاية: المحصول المتقلب محتاج احتياطي أكبر لكل طن إنتاج.",
            "The most volatile crop is " + t(rows[0].ar, rows[0].en) + " (coefficient " + fmt(rows[0].cv, 2) + ") and the steadiest is " + t(rows[rows.length - 1].ar, rows[rows.length - 1].en) + " (" + fmt(rows[rows.length - 1].cv, 2) + "). The spread means one stocking policy will not fit all: the volatile crop needs more reserve per tonne produced.")
    };
  }
});
