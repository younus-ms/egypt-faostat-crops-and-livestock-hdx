/* Part 11: named scenarios on the simulation screen — added in v2 */
function simCard(o) {
  var h = '<div class="card"><h3>' + esc(o.title) + "</h3>" + '<p class="lede">' + o.lede + "</p>" +
    figs(o.figs) + formula(o.f) + cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + o.as) + concl(o.cn) + "</div>";
  return h;
}
function simScenarios() {
  var h = "<h2>" + t("سيناريوهات جاهزة", "Ready-made scenarios") + "</h2>" +
    '<p class="lede">' + t("كل سيناريو بيبدأ من آخر رقم مقاس، ويحسب مسار بمعدل معلن، ويعرض الحساب العكسي. الأرقام المقاسة والمحسوبة مفصولة في كل سطر.",
      "Each scenario starts from the last measured value, runs a path at a stated rate, and shows the reverse calculation. Measured and computed figures are separated in every line.") + "</p>";

  /* S1: wheat self-sufficiency in 2030 */
  (function () {
    var p = latest("P15_5510"), a = latest("P15_5312"), y = latest("P15_5412"), m = latest("T15_5610");
    var gy = chg("P15_5412", 2000, 9999), gm = chg("T15_5610", 2000, 9999);
    if (!p || !a || !y || !m) return;
    var hz = 2030, n = hz - y.y;
    var projYield = y.v * Math.pow(1 + gy.cagr, n);
    var projProd = a.v * projYield / 1000;
    var projImp = m.v * Math.pow(1 + (gm.ok ? gm.cagr : 0), n);
    var needYield = (p.v + m.v) * 1000 / a.v;
    var gap = needYield - y.v;
    h += simCard({
      title: t("القمح سنة 2030: إنتاج متوقع وفجوة الاكتفاء", "Wheat in 2030: projected output and the self-sufficiency gap"),
      lede: t("المقاس: إنتاج " + y.y + " وإنتاجيته ووارداته. المحسوب: مسار الإنتاج لو الإنتاجية كملت بنفس وتيرة 2000–" + y.y + ".",
              "Measured: " + y.y + " output, yield and imports. Computed: the output path if yield keeps the 2000–" + y.y + " pace."),
      figs: [
        [t("إنتاج مقاس " + y.y, "Measured output " + y.y), fmt(p.v, 0), t("طن", "t"), ""],
        [t("إنتاج محسوب " + hz, "Projected output " + hz), fmt(projProd, 0), t("طن", "t"), pct(gy.cagr * 100, 2) + " " + t("إنتاجية/سنة", "yield/yr")],
        [t("واردات محسوبة " + hz, "Projected imports " + hz), fmt(projImp, 0), t("طن", "t"), pct((gm.ok ? gm.cagr : 0) * 100, 2) + " " + t("واردات/سنة", "imports/yr")],
        [t("إنتاجية مطلوبة للاكتفاء", "Yield needed for self-sufficiency"), fmt(needYield, 0), t("كجم/هكتار", "kg/ha"), sgn(gap, 0) + " " + t("فوق المقاس", "above measured")]
      ],
      f: "yield(" + hz + ") = " + fmt(y.v, 0) + " × (1 + " + gy.cagr.toFixed(4) + ")^" + n + " = " + fmt(projYield, 0) + " kg/ha\n" +
         "output(" + hz + ") = " + fmt(a.v, 0) + " ha × " + fmt(projYield, 0) + " / 1000 = " + fmt(projProd, 0) + " t\n" +
         "imports(" + hz + ") = " + fmt(m.v, 0) + " × (1 + " + (gm.ok ? gm.cagr : 0).toFixed(4) + ")^" + n + " = " + fmt(projImp, 0) + " t\n" +
         "reverse: yield to replace imports = (" + fmt(p.v, 0) + " + " + fmt(m.v, 0) + ") × 1000 / " + fmt(a.v, 0) + " = " + fmt(needYield, 0) + " kg/ha",
      as: t("الإنتاجية بمسار 2000–" + y.y + " والواردات بمسار 2000–" + y.y + "، والمساحة ثابتة عند " + fmt(a.v, 0) + " هكتار. مفيش هنا أي افتراض عن أسعار أو مياه أو سياسة.",
            "Yield follows its 2000–" + y.y + " path, imports follow theirs, and area is held at " + fmt(a.v, 0) + " ha. Nothing is assumed about prices, water or policy."),
      cn: t("لو الإنتاجية كملت بنفس الوتيرة، إنتاج " + hz + " يوصل " + fmt(projProd, 0) + " طن، والواردات في نفس الوقت تبقى " + fmt(projImp, 0) + " طن. الاكتفاء الذاتي في " + hz + " محتاج إنتاجية " + fmt(needYield, 0) + " كجم/هكتار، أي " + fmt(gap, 0) + " فوق مستوى " + y.y + " — وده أكبر من المسار المحسوب نفسه، يعني الاستيراد بيكمل.",
            "At that pace output reaches " + fmt(projProd, 0) + " t in " + hz + " while imports reach " + fmt(projImp, 0) + " t. Self-sufficiency in " + hz + " needs " + fmt(needYield, 0) + " kg/ha, " + fmt(gap, 0) + " above the " + y.y + " level, more than the projected path delivers, so imports continue.")
    });
  })();

  /* S2: milk in 2030 — two routes */
  (function () {
    var p = latest("P1780_5510"), n0 = latest("P1780_5318"), y0 = latest("P1780_5417");
    if (!p || !n0 || !y0) return;
    var hz = 2030, k = hz - p.y, target = p.v * 1.25;
    var rate = Math.pow(target / p.v, 1 / k) - 1;
    var yieldOnly = Math.pow(target * 1000 / n0.v / y0.v, 1 / k) - 1;
    h += simCard({
      title: t("الألبان سنة 2030: حيوانات أكتر ولا إنتاجية أعلى؟", "Milk in 2030: more animals or higher yield?"),
      lede: t("الهدف +25% على إنتاج " + p.y + ". المسارين محسوبين: كل النمو من إنتاج الرأس، أو كل النمو من عدد الحيوانات.",
              "Target: +25% on " + p.y + " output. Two computed routes: all growth from yield per animal, or all from animal numbers."),
      figs: [
        [t("إنتاج مقاس " + p.y, "Measured output " + p.y), fmt(p.v, 0), t("طن", "t"), ""],
        [t("الهدف " + hz, "Target " + hz), fmt(target, 0), t("طن", "t"), "+25%"],
        [t("معدل مطلوب عموماً", "Required general rate"), pct(rate * 100, 2), "", t("في السنة", "per year")],
        [t("لو كله من إنتاج الرأس", "If all from yield per head"), pct(yieldOnly * 100, 2), "", t("في السنة", "per year")],
        [t("لو كله من الحيوانات", "If all from animals"), pct(rate * 100, 2), "", t("في السنة", "per year")]
      ],
      f: "target = " + fmt(p.v, 0) + " × 1.25 = " + fmt(target, 0) + " t\nrate = (target / " + fmt(p.v, 0) + ")^(1/" + k + ") − 1 = " + (rate * 100).toFixed(2) + "%\n" +
         "yield-only rate = (target × 1000 / " + fmt(n0.v, 0) + " / " + fmt(y0.v, 0) + ")^(1/" + k + ") − 1 = " + (yieldOnly * 100).toFixed(2) + "%",
      as: t("إنتاج الرأس الحالي محسوب من الإنتاج ÷ عدد الحيوانات. الهدف افتراضي (+25%) وليس تنبؤاً، ومفيش افتراض عن العلف أو السلالات.",
            "Current output per animal is production ÷ animals. The target (+25%) is a choice, not a forecast, and nothing is assumed about feed or breeds."),
      cn: t("الوصول لـ" + fmt(target, 0) + " طن سنة " + hz + " محتاج نمو " + pct(rate * 100, 2) + " سنوياً. لو النمو كله من إنتاج الرأس، فالمطلوب " + pct(yieldOnly * 100, 2) + " سنوياً — وده بيفضل أرخص من مضاعفة القطيع لأن العلف والأرض هما القيد.",
            "Reaching " + fmt(target, 0) + " t in " + hz + " needs " + pct(rate * 100, 2) + " a year. If all of it comes from yield per animal, the requirement is " + pct(yieldOnly * 100, 2) + " a year, which stays cheaper than doubling the herd because feed and land are the limits.")
    });
  })();

  /* S3: maize and poultry feed in 2030 */
  (function () {
    var mp = latest("P56_5510"), mm = latest("T56_5610"), pm = latest("P1808_5510");
    if (!mp || !mm || !pm) return;
    var gp = chg("P1808_5510", 2000, 9999), hz = 2030, k = hz - pm.y;
    var projPoultry = pm.v * Math.pow(1 + gp.cagr, k);
    var feedPerT = mm.v / pm.v;
    var feedNeed = projPoultry * feedPerT;
    h += simCard({
      title: t("الدواجن سنة 2030: كام ذرة محتاجة؟", "Poultry in 2030: how much maize does it need?"),
      lede: t("المقاس: إنتاج لحم الدواجن وواردات الذرة في " + pm.y + ". المحسوب: مسار الدواجن بنفس وتيرته، والذرة المطلوبة بنفس نسبة العلف الحالية.",
              "Measured: poultry output and maize imports in " + pm.y + ". Computed: the poultry path at its own pace, and the maize that implies at today's feed ratio."),
      figs: [
        [t("لحم دواجن مقاس " + pm.y, "Measured poultry " + pm.y), fmt(pm.v, 0), t("طن", "t"), ""],
        [t("لحم دواجن محسوب " + hz, "Projected poultry " + hz), fmt(projPoultry, 0), t("طن", "t"), pct(gp.cagr * 100, 2) + " " + t("في السنة", "per year")],
        [t("ذرة مستوردة لكل طن دواجن", "Imported maize per tonne"), fmt(feedPerT, 2), t("طن/طن", "t/t"), t("نسبة مقاسة", "measured ratio")],
        [t("ذرة مطلوبة " + hz, "Maize implied " + hz), fmt(feedNeed, 0), t("طن", "t"), sgn(feedNeed - mm.v, 0) + " " + t("عن " + mm.y, "vs " + mm.y)]
      ],
      f: "poultry(" + hz + ") = " + fmt(pm.v, 0) + " × (1 + " + gp.cagr.toFixed(4) + ")^" + k + " = " + fmt(projPoultry, 0) + " t\n" +
         "feed ratio = " + fmt(mm.v, 0) + " / " + fmt(pm.v, 0) + " = " + feedPerT.toFixed(2) + " t maize per t poultry\n" +
         "maize(" + hz + ") = " + fmt(projPoultry, 0) + " × " + feedPerT.toFixed(2) + " = " + fmt(feedNeed, 0) + " t",
      as: t("نسبة الذرة المستوردة لكل طن دواجن هي نسبة حسابية بين رقمين منشورين، وليست معامل تحويل علف حقيقي: جزء من الذرة بيروح للدواجن وجزء للألبان وجزء للتصنيع. الرقم بيوضح الحجم لا التوزيع.",
            "The maize-per-tonne ratio is arithmetic between two published figures, not a real feed conversion: part of the maize goes to poultry, part to dairy, part to processing. The figure shows scale, not allocation."),
      cn: t("لو الدواجن كملت بنفس الوتيرة، إنتاج " + hz + " يوصل " + fmt(projPoultry, 0) + " طن، والذرة المطلوبة بنفس النسبة تبقى " + fmt(feedNeed, 0) + " طن مقابل " + fmt(mm.v, 0) + " مستوردة في " + mm.y + ". يعني كل توسع في الدواجن بيوسّع فاتورة الذرة قبل ما يوسّع الإنتاج المحلي.",
            "If poultry keeps its pace, output reaches " + fmt(projPoultry, 0) + " t in " + hz + ", and the maize implied at today's ratio is " + fmt(feedNeed, 0) + " t against " + fmt(mm.v, 0) + " imported in " + mm.y + ". Every poultry expansion widens the maize bill before it widens local output.")
    });
  })();
  return h;
}
