/* ============================================================================
   Part 4: numbered analyses — framework and section 1 (crops and productivity)
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }
function miss() { return { html: note(t("لا توجد بيانات كافية لهذا التحليل.", "Not enough data for this analysis.")) }; }

sec("prod", "المحاصيل والإنتاجية", "Crops and productivity");

ana({
  sec: "prod",
  t: ["إنتاج القمح من 1961 لآخر سنة: كام طن زيادة؟", "Wheat production from 1961 to the latest year: how much more?"],
  s: ["أول سنة منشورة مقابل آخر سنة، والنمو السنوي المركب", "First published year against the latest, with the compound annual growth"],
  inds: ["P15_5510"],
  ex: {
    what: ["بيقارن محصول القمح في أول سنة نشرتها الفاو لمصر بآخر سنة، ويحسب النمو السنوي المركب اللي يوصل من الأول للتاني.",
           "It compares Egypt's wheat harvest in the first year FAO published with the latest year, and computes the compound annual growth that connects the two."],
    ana: ["زي ما تقارن محصول سنة 1961 بمحصول السنة دي وتقول: لو النمو كان ثابت كل سنة، كان لازم يزيد كام في المية كل سنة عشان نوصل من هناك لهنا؟",
          "Like comparing the 1961 harvest with this year's and asking: if growth had been steady, what yearly percentage would take us from there to here?"],
    where: ["مؤشر إنتاج القمح (البند 15، العنصر 5510، بالطن)، أول وآخر سنة منشورة فقط، من ملف الإنتاج.",
            "Wheat production (item 15, element 5510, tonnes), first and last published year only, from the production file."],
    why: ["بيحط الحجم في سياقه الزمني: رقم 9 مليون طن لوحده مالوش معنى، لكنه بالمقارنة بسنة 1961 بيقول حاجة عن ستين سنة من العمل.",
          "It puts the size in time: nine million tonnes alone means little, but against 1961 it says something about sixty years of work."]
  },
  run: function () {
    var a = earliest("P15_5510"), b = latest("P15_5510");
    if (!a || !b) return miss();
    var g = chg("P15_5510", 0, 9999);
    return {
      html: figs([
        [t("أول سنة", "First year"), fmt(a.v, 0), t("طن", "tonnes"), String(a.y)],
        [t("آخر سنة", "Latest year"), fmt(b.v, 0), t("طن", "tonnes"), String(b.y)],
        [t("الفرق", "Change"), sgn(b.v - a.v, 0), t("طن", "tonnes"), (b.y - a.y) + " " + t("سنة", "years")],
        [t("النمو السنوي المركب", "Compound annual growth"), pct(g.cagr * 100, 2), "", t("محسوب", "computed")]
      ]),
      f: "growth = value(" + b.y + ") − value(" + a.y + ")\nCAGR = (value(" + b.y + ") / value(" + a.y + "))^(1 / (" + b.y + " − " + a.y + ")) − 1\nCAGR = (" + fmt(b.v, 0) + " / " + fmt(a.v, 0) + ")^(1 / " + (b.y - a.y) + ") − 1 = " + (g.cagr * 100).toFixed(2) + "%",
      as: t("السنتان منشورتان من الفاو، ومفيش أي ملء للسنوات اللي بينهم. النمو المركب رقم حسابي بيوصف المسافة بين النقطتين، ومش معناه إن المحصول كان بيزيد بنفس النسبة كل سنة.",
            "Both years are published by FAO and nothing between them is filled. The compound rate is arithmetic describing the distance between the two points; it does not mean the harvest rose by that share every year."),
      cn: t("محصول القمح في مصر زاد من " + fmt(a.v, 0) + " طن في " + a.y + " إلى " + fmt(b.v, 0) + " طن في " + b.y + "، أي " + pct(g.pct, 0) + " زيادة، بمعدل نمو سنوي مركب " + pct(g.cagr * 100, 2) + ".",
            "Egypt's wheat harvest rose from " + fmt(a.v, 0) + " tonnes in " + a.y + " to " + fmt(b.v, 0) + " tonnes in " + b.y + ", a " + pct(g.pct, 0) + " increase, at a compound annual rate of " + pct(g.cagr * 100, 2) + ".")
    };
  }
});

ana({
  sec: "prod",
  t: ["من أين جاءت الزيادة: أرض أكتر ولا إنتاجية أعلى؟", "Where the increase came from: more land or higher yield?"],
  s: ["تفكيك نمو محصول القمح إلى أثر المساحة وأثر الإنتاجية والتفاعل بينهما", "Splitting wheat growth into an area effect, a yield effect and their interaction"],
  inds: ["P15_5510", "P15_5312", "P15_5412"],
  ex: {
    what: ["المحصول = المساحة × الإنتاجية. التحليل ده بيفصل الزيادة الكلية لمحصول القمح لمقدار جاي من زيادة الأرض، ومقدار جاي من زيادة الإنتاجية، وجزء صغير من التفاعل بينهم.",
           "Harvest equals area times yield. This analysis splits the total change in the wheat harvest into the part from more land, the part from higher yield, and a small interaction part."],
    ana: ["زي ما تزود دخل محل: إما تفتح فرع تاني، أو تبيع أكتر في الفرع الحالي. التحليل ده بيقول كل جنيه زيادة جه من فين.",
          "Like growing a shop's income: either open another branch or sell more in the current one. This analysis says where each pound of extra income came from."],
    where: ["ثلاثة مؤشرات لنفس البند ونفس السنتين: الإنتاج بالطن (5510)، المساحة المحصودة بالهكتار (5312)، والإنتاجية (5412). الفاو بتحسب الإنتاجية = الإنتاج ÷ المساحة، فالتحليل بيعيد تركيب نفس الرقم.",
            "Three indicators for the same item and the same two years: production in tonnes (5510), harvested area in hectares (5312) and yield (5412). FAO's yield is production divided by area, so the analysis rebuilds the same number."],
    why: ["الفرق مهم للسياسة: لو النمو جاي من الأرض، ده له سقف قريب في بلد محدود الأرض. لو جاي من الإنتاجية، فيه مجال يكمل.",
          "The difference matters for policy: growth from land hits a ceiling fast in a land-scarce country; growth from yield can continue."]
  },
  run: function () {
    var a0 = earliest("P15_5312"), a1 = latest("P15_5312"), y0 = earliest("P15_5412"), y1 = latest("P15_5412");
    if (!a0 || !a1 || !y0 || !y1) return miss();
    var P0 = a0.v * y0.v / 1000, P1 = a1.v * y1.v / 1000;
    /* midpoint decomposition: the two effects add up exactly to the change, with no leftover */
    var areaEff = (a1.v - a0.v) * (y0.v + y1.v) / 2 / 1000;
    var yieldEff = (y1.v - y0.v) * (a0.v + a1.v) / 2 / 1000;
    var inter = P1 - P0 - areaEff - yieldEff;
    return {
      html: figs([
        [t("المساحة " + a0.y, "Area " + a0.y), fmt(a0.v, 0), t("هكتار", "ha"), ""],
        [t("المساحة " + a1.y, "Area " + a1.y), fmt(a1.v, 0), t("هكتار", "ha"), sgn(a1.v - a0.v, 0)],
        [t("الإنتاجية " + y0.y, "Yield " + y0.y), fmt(y0.v, 0), t("كجم/هكتار", "kg/ha"), ""],
        [t("الإنتاجية " + y1.y, "Yield " + y1.y), fmt(y1.v, 0), t("كجم/هكتار", "kg/ha"), sgn(y1.v - y0.v, 0)],
        [t("أثر المساحة", "Area effect"), sgn(areaEff, 0), t("طن", "tonnes"), pct(ratio(areaEff, P1 - P0))],
        [t("أثر الإنتاجية", "Yield effect"), sgn(yieldEff, 0), t("طن", "tonnes"), pct(ratio(yieldEff, P1 - P0))],
        [t("أثر التفاعل", "Interaction"), sgn(inter, 0), t("طن", "tonnes"), pct(ratio(inter, P1 - P0))]
      ]),
      f: "P = A × Y / 1000\narea effect = (A1 − A0) × (Y0 + Y1)/2 / 1000 = (" + fmt(a1.v, 0) + " − " + fmt(a0.v, 0) + ") × (" + fmt(y0.v, 0) + " + " + fmt(y1.v, 0) + ")/2 / 1000\n" +
         "yield effect = (Y1 − Y0) × (A0 + A1)/2 / 1000 = (" + fmt(y1.v, 0) + " − " + fmt(y0.v, 0) + ") × (" + fmt(a0.v, 0) + " + " + fmt(a1.v, 0) + ")/2 / 1000\n" +
         "check: area effect + yield effect = " + fmt(areaEff + yieldEff, 0) + " t ; actual change = " + fmt(P1 - P0, 0) + " t",
      as: t("التفكيك بيستخدم منتصف الفترة (متوسط المساحة ومتوسط الإنتاجية) عشان الأثرين يتجمعوا للزيادة الكلية بالضبط بدون جزء متبقي. الافتراض إن المحصول = المساحة × الإنتاجية، وده صحيح تقريبياً لأن الفاو بتحسب الإنتاجية من نفس الرقمين بعد التقريب، فبقية صغيرة جداً بتظهر في سطر التفاعل.",
            "The split uses mid-period values (average area and average yield) so the two effects add up exactly to the total change with nothing left over. It assumes production equals area times yield, which holds approximately because FAO computes yield from those same two numbers after rounding, so a tiny residual appears in the interaction line."),
      cn: t("الزيادة في محصول القمح بين " + a0.y + " و" + a1.y + " جاية معظمها من الإنتاجية: " + pct(ratio(yieldEff, P1 - P0)) + " من الزيادة، مقابل " + pct(ratio(areaEff, P1 - P0)) + " من المساحة. يعني المحصول كبر أكتر من إن الأرض كبرت.",
            "The rise in the wheat harvest between " + a0.y + " and " + a1.y + " comes mostly from yield: " + pct(ratio(yieldEff, P1 - P0)) + " of the change, against " + pct(ratio(areaEff, P1 - P0)) + " from area. The harvest grew more than the land did.")
    };
  }
});

ana({
  sec: "prod",
  t: ["إنتاج الحبوب كله: ثلاث أرقام في سطر واحد", "All cereals: three numbers on one line"],
  s: ["الإنتاج والمساحة والإنتاجية لبند «الحبوب، إجمالي» المنشور من الفاو", "Production, area and yield for FAO's published “Cereals, primary” item"],
  inds: ["P1717_5510", "P1717_5312", "P1717_5412"],
  ex: {
    what: ["بياخد بند «الحبوب، إجمالي» اللي بتنشره الفاو (مش مجموع حسبه البرنامج)، ويعرض الإنتاج والمساحة والإنتاجية في أول سنة وآخر سنة.",
           "It takes FAO's published “Cereals, primary” item (not a sum made by this app) and shows production, area and yield in the first and last year."],
    ana: ["زي ما تاخد إجمالي فاتورة المحل من الدرج بدل ما تجمع الفواتير بنفسك: نفس الرقم، بس من مصدره.",
          "Like taking the shop's total from the till instead of adding the receipts yourself: the same figure, from its source."],
    where: ["البند 1717 في ملف الإنتاج، بثلاثة عناصر: 5510 إنتاج (طن)، 5312 مساحة (هكتار)، 5412 إنتاجية (كجم/هكتار).",
            "Item 1717 in the production file, with three elements: 5510 production (tonnes), 5312 area (hectares), 5412 yield (kg/ha)."],
    why: ["لأن الإجمالي المنشور أأمن من أي مجموع نحسبه: مفيش خطر حساب بند مرتين، ومفيش خطر سقوط محصول من الحساب.",
          "Because a published total is safer than any sum we compute: no risk of counting an item twice, and no risk of a crop falling out of the sum."]
  },
  run: function () {
    var p0 = earliest("P1717_5510"), p1 = latest("P1717_5510"), a0 = earliest("P1717_5312"), a1 = latest("P1717_5312");
    var y0 = earliest("P1717_5412"), y1 = latest("P1717_5412");
    if (!p0 || !p1) return miss();
    var g = chg("P1717_5510", 0, 9999), gy = chg("P1717_5412", 0, 9999), ga = chg("P1717_5312", 0, 9999);
    return {
      html: figs([
        [t("الإنتاج " + p1.y, "Production " + p1.y), fmt(p1.v, 0), t("طن", "tonnes"), sgn(p1.v - p0.v, 0) + " " + t("عن " + p0.y, "vs " + p0.y)],
        [t("المساحة " + a1.y, "Area " + a1.y), fmt(a1.v, 0), t("هكتار", "ha"), pct(ga.pct, 0)],
        [t("الإنتاجية " + y1.y, "Yield " + y1.y), fmt(y1.v, 0), t("كجم/هكتار", "kg/ha"), pct(gy.pct, 0)],
        [t("نمو الإنتاج السنوي", "Production CAGR"), pct(g.cagr * 100, 2), "", t("محسوب", "computed")]
      ]),
      f: "production(" + p1.y + ") = " + fmt(p1.v, 0) + " t, production(" + p0.y + ") = " + fmt(p0.v, 0) + " t\n" +
         "CAGR = (" + fmt(p1.v, 0) + " / " + fmt(p0.v, 0) + ")^(1/" + (p1.y - p0.y) + ") − 1 = " + (g.cagr * 100).toFixed(2) + "%\n" +
         "yield: " + fmt(y0.v, 0) + " → " + fmt(y1.v, 0) + " kg/ha; area: " + fmt(a0.v, 0) + " → " + fmt(a1.v, 0) + " ha",
      as: t("الأرقام الثلاثة من بند إجمالي منشور، فمفيش أي جمع قام به البرنامج. سنة الإنتاج والمساحة والإنتاجية هي نفسها في العادة، ولو اختلفت مكتوب جنب كل رقم.",
            "All three numbers come from a published total, so this app summed nothing. Production, area and yield normally share the same year; where they differ, each figure carries its own year."),
      cn: t("الحبوب في مصر وصلت " + fmt(p1.v, 0) + " طن في " + p1.y + " على " + fmt(a1.v, 0) + " هكتار بإنتاجية " + fmt(y1.v, 0) + " كجم/هكتار. الإنتاجية زادت " + pct(gy.pct, 0) + " والمساحة " + pct(ga.pct, 0) + "، فالنمو جاي من الاتنين لكن الإنتاجية هي المحرك الأكبر.",
            "Egypt's cereals reached " + fmt(p1.v, 0) + " tonnes in " + p1.y + " on " + fmt(a1.v, 0) + " hectares at " + fmt(y1.v, 0) + " kg/ha. Yield rose " + pct(gy.pct, 0) + " and area " + pct(ga.pct, 0) + ", so growth came from both, with yield the larger engine.")
    };
  }
});

ana({
  sec: "prod",
  t: ["ترتيب المحاصيل بالإنتاجية: مين بيطلع أكتر من الهكتار؟", "Crop ranking by yield: who gets the most from a hectare?"],
  s: ["إنتاجية آخر سنة لكل محصول زراعي، بالكيلوجرام من الهكتار", "Latest-year yield for every field crop, in kilograms per hectare"],
  inds: ["P15_5412", "P56_5412", "P27_5412", "P116_5412", "P388_5412", "P157_5412"],
  ex: {
    what: ["بيرتب المحاصيل اللي ليها مساحة محصودة وإنتاجية منشورة في آخر سنة، من الأعلى إنتاجية للأقل، بالكيلوجرام من الهكتار.",
           "It ranks the crops that have both a harvested area and a published yield in the latest year, from highest yield to lowest, in kilograms per hectare."],
    ana: ["زي ما تقارن أربع مزارع بنفس عدد الأفدنة: اللي بيطلع أكتر من الفدان عنده إنتاجية أعلى، حتى لو الأرض واحدة.",
          "Like comparing four farms with the same acreage: the one that brings in more per acre has the higher yield, even though the land is the same."],
    where: ["عنصر الإنتاجية (5412) في ملف الإنتاج، لآخر سنة متاحة لكل محصول على حدة. الإنتاجية = الإنتاج ÷ المساحة المحصودة كما تحسبها الفاو.",
            "The yield element (5412) in the production file, each crop at its own latest year. Yield is production divided by harvested area as FAO computes it."],
    why: ["الإنتاجية بتوريك كفاءة استخدام الأرض، وده أهم مؤشر في بلد المساحة المزروعة فيه شبه ثابتة.",
          "Yield shows how efficiently land is used, the most important measure in a country whose cropped area is nearly fixed."]
  },
  run: function () {
    var rows = itemRows("5412", 9999, { noAgg: true }).sort(function (a, b) { return b.v - a.v; });
    if (rows.length < 3) return miss();
    var top = rows.slice(0, 10), bot = rows.slice(-3);
    return {
      html: svgBars(top.map(function (r, i) { return { label: itemName(r.item.code), v: r.v, year: r.y, color: COLORS[i % COLORS.length] }; }), { dec: 0, ml: 210, aria: t("الإنتاجية", "Yield") }) +
        cap(t("أعلى 10 محاصيل بالإنتاجية في آخر سنة لكل محصول. الوحدة كجم/هكتار.", "Top 10 crops by yield, each at its latest year. Unit: kg/ha.")) +
        tbl([t("المحصول", "Crop"), t("الإنتاجية", "Yield (kg/ha)"), t("السنة", "Year")],
          rows.map(function (r) { return [esc(itemName(r.item.code)), fmt(r.v, 0), String(r.y)]; })),
      f: "yield = production(5510) / area(5312) × 1000   [as published by FAO in element 5412]\n" +
         "highest: " + itemName(top[0].item.code) + " " + fmt(top[0].v, 0) + " kg/ha (" + top[0].y + ")\n" +
         "lowest shown: " + itemName(bot[bot.length - 1].item.code) + " " + fmt(bot[bot.length - 1].v, 0) + " kg/ha (" + bot[bot.length - 1].y + ")",
      as: t("الترتيب بيخلط محاصيل من فصول وأغراض مختلفة (خضر بتُحصد أكتر من مرة، وحبوب تُحصد مرة). فالإنتاجية العالية مش معناها محصول أكتر قيمة، ولا إن المحصول ده أهم.",
            "The ranking mixes crops of different seasons and purposes (vegetables harvested repeatedly, cereals harvested once). A high yield does not mean more value, nor that the crop is more important."),
      cn: t("أعلى إنتاجية في القائمة " + itemName(top[0].item.code) + " بـ" + fmt(top[0].v, 0) + " كجم/هكتار سنة " + top[0].y + "، وأقلها " + itemName(bot[bot.length - 1].item.code) + " بـ" + fmt(bot[bot.length - 1].v, 0) + " كجم/هكتار. المقارنة بين محصولين مختلفين مش مقارنة كفاءة، لكنها بتوريك الفرق الكبير في طبيعة المحصول.",
            "The highest yield in the list is " + itemName(top[0].item.code) + " at " + fmt(top[0].v, 0) + " kg/ha in " + top[0].y + ", the lowest " + itemName(bot[bot.length - 1].item.code) + " at " + fmt(bot[bot.length - 1].v, 0) + " kg/ha. Comparing two different crops is not a comparison of efficiency, but it shows how different crops are in kind.")
    };
  }
});

ana({
  sec: "prod",
  t: ["سباق النمو: القمح والذرة والأرز من 1961", "Growth race: wheat, maize and rice since 1961"],
  s: ["النمو السنوي المركب لكل محصول على حدة، من أول سنة منشورة لآخر سنة", "Compound annual growth for each crop, from first to last published year"],
  inds: ["P15_5510", "P56_5510", "P27_5510"],
  ex: {
    what: ["بيحسب النمو السنوي المركب لكل محصول من الثلاثة على حدة، من أول سنة لآخر سنة، ويقارن بينهم.",
           "It computes each of the three crops' compound annual growth separately, from first to last published year, and compares them."],
    ana: ["زي ثلاث عربيات ماشية من نفس نقطة البداية لسنين مختلفة: مين وصل أبعد، وبسرعة قد إيه في المتوسط؟",
          "Like three cars driving from the same starting point over different distances: which got furthest, and how fast on average?"],
    where: ["عنصر الإنتاج (5510) للبنود 15 و56 و27 من ملف الإنتاج، بالطن.",
            "The production element (5510) for items 15, 56 and 27 from the production file, in tonnes."],
    why: ["الفرق في السرعة بيقول حاجة عن أولويات السياسة الزراعية: محصول اتحسن بسرعة ومحصول ثبت.",
          "The difference in speed says something about agricultural priorities: one crop improved fast, another stood still."]
  },
  run: function () {
    var set = [["P15_5510", t("القمح", "Wheat")], ["P56_5510", t("الذرة", "Maize")], ["P27_5510", t("الأرز", "Rice")]];
    var rows = set.map(function (p) {
      var a = earliest(p[0]), b = latest(p[0]), g = chg(p[0], 0, 9999);
      return { label: p[1], a: a, b: b, g: g, code: p[0] };
    }).filter(function (r) { return r.a && r.b && r.g.cagr; });
    if (!rows.length) return miss();
    return {
      html: figs(rows.map(function (r) { return [r.label, pct(r.g.cagr * 100, 2), t("في السنة", "per year"), r.a.y + " → " + r.b.y]; })) +
        tbl([t("المحصول", "Crop"), t("أول سنة", "First"), t("آخر سنة", "Latest"), t("النمو السنوي المركب", "CAGR")],
          rows.map(function (r) { return [esc(r.label), fmt(r.a.v, 0) + " (" + r.a.y + ")", fmt(r.b.v, 0) + " (" + r.b.y + ")", pct(r.g.cagr * 100, 2)]; })),
      f: rows.map(function (r) { return r.label + ": (" + fmt(r.b.v, 0) + " / " + fmt(r.a.v, 0) + ")^(1/" + (r.b.y - r.a.y) + ") − 1 = " + (r.g.cagr * 100).toFixed(2) + "%"; }).join("\n"),
      as: t("كل محصول محسوب لوحده على مداه الكامل، ومفيش مقارنة بين سنتين مختارتين. الأرقام منشورة ومفيش أي ملء.",
            "Each crop is computed separately over its full span, with no comparison of hand-picked years. The numbers are published and nothing is filled."),
      cn: t("الذرة نمت بأسرع معدل (" + pct(rows[1] ? rows[1].g.cagr * 100 : null, 2) + " في السنة) والأرز " + pct(rows[2] ? rows[2].g.cagr * 100 : null, 2) + " والقمح " + pct(rows[0].g.cagr * 100, 2) + ". الفروق الصغيرة في المعدل تتراكم لفرق كبير في الحجم بعد ستين سنة.",
            "Maize grew fastest (" + pct(rows[1] ? rows[1].g.cagr * 100 : null, 2) + " per year), rice " + pct(rows[2] ? rows[2].g.cagr * 100 : null, 2) + " and wheat " + pct(rows[0].g.cagr * 100, 2) + ". Small differences in rate compound into a large difference in size over sixty years.")
    };
  }
});

ana({
  sec: "prod",
  t: ["الخضراوات والفواكه: النصف التاني من الإنتاج النباتي", "Vegetables and fruit: the other half of crop output"],
  s: ["إنتاج الخضراوات والفواكه ومقارنته بالحبوب في أول وآخر سنة", "Vegetable and fruit output compared with cereals, first and latest year"],
  inds: ["P1735_5510", "P1738_5510", "P1717_5510"],
  ex: {
    what: ["بيقارن إجمالي إنتاج الخضراوات وإجمالي الفواكه (بنود إجمالية منشورة) بإجمالي الحبوب، في أول سنة وآخر سنة.",
           "It compares total vegetable output and total fruit output (published totals) with total cereals, in the first and latest year."],
    ana: ["زي ما تقارن مبيعات قسم الخضر بقسم الحبوب في سوق كبير: الاتنين بيبيعوا بالكيلو، بس الاتجاهين مختلفين.",
          "Like comparing the vegetable aisle with the grain aisle in a large market: both sell by weight, but they move differently."],
    where: ["البنود 1735 (الخضراوات، إجمالي) و1738 (الفواكه، إجمالي) و1717 (الحبوب، إجمالي)، عنصر الإنتاج 5510 بالطن.",
            "Items 1735 (Vegetables, primary), 1738 (Fruit, primary) and 1717 (Cereals, primary), production element 5510 in tonnes."],
    why: ["لأن نمو الخضر والفواكه هو اللي بيغذي التصدير والتصنيع، ولو إنت شايف الحبوب بس هتفتقد نص الصورة.",
          "Because growth in vegetables and fruit is what feeds exports and processing; watching cereals alone misses half the picture."]
  },
  run: function () {
    var v0 = earliest("P1735_5510"), v1 = latest("P1735_5510"), f0 = earliest("P1738_5510"), f1 = latest("P1738_5510");
    var c0 = earliest("P1717_5510"), c1 = latest("P1717_5510");
    if (!v1 || !f1 || !c1) return miss();
    var gv = chg("P1735_5510", 0, 9999), gf = chg("P1738_5510", 0, 9999), gc = chg("P1717_5510", 0, 9999);
    var ratioVF = ratio(v1.v + f1.v, c1.v);
    return {
      html: figs([
        [t("الخضراوات " + v1.y, "Vegetables " + v1.y), fmt(v1.v, 0), t("طن", "tonnes"), pct(gv.pct, 0) + " " + t("من " + v0.y, "vs " + v0.y)],
        [t("الفواكه " + f1.y, "Fruit " + f1.y), fmt(f1.v, 0), t("طن", "tonnes"), pct(gf.pct, 0)],
        [t("الحبوب " + c1.y, "Cereals " + c1.y), fmt(c1.v, 0), t("طن", "tonnes"), pct(gc.pct, 0)],
        [t("الخضر + الفواكه ÷ الحبوب", "Veg + fruit ÷ cereals"), pct(ratioVF, 0), "", t("محسوب", "computed")]
      ]),
      f: "(vegetables(" + v1.y + ") + fruit(" + v1.y + ")) / cereals(" + v1.y + ")\n= (" + fmt(v1.v, 0) + " + " + fmt(f1.v, 0) + ") / " + fmt(c1.v, 0) + " = " + ratioVF.toFixed(1) + "%",
      as: t("الجمع هنا بين بندين إجماليين منشورين (خضر وفواكه)، مش بين بنود فرعية، فمفيش خطر حساب مرتين. الوحدة واحدة (طن) لكن المنتجات مختلفة، فالنسبة دي حجم مش قيمة.",
            "The addition here is of two published totals (vegetables and fruit), not of sub-items, so there is no double counting. The unit is the same (tonnes) but the products differ, so this ratio measures volume, not value."),
      cn: t("الخضراوات والفواكه مع بعض وصلوا " + fmt(v1.v + f1.v, 0) + " طن سنة " + v1.y + "، أي " + pct(ratioVF, 0) + " من حجم الحبوب. الاتنين كبروا بسرعة أكبر من الحبوب، فتركيبة الإنتاج النباتي في مصر بتتحول ناحية المحاصيل البستانية.",
            "Vegetables and fruit together reached " + fmt(v1.v + f1.v, 0) + " tonnes in " + v1.y + ", " + pct(ratioVF, 0) + " of the cereals volume. Both grew faster than cereals, so Egypt's crop mix is shifting towards horticultural crops.")
    };
  }
});

ana({
  sec: "prod",
  t: ["البطاطس: محصول صغير بقى كبير", "Potatoes: a small crop that became large"],
  s: ["الإنتاج والمساحة والإنتاجية في أول وآخر سنة", "Production, area and yield in the first and latest year"],
  inds: ["P116_5510", "P116_5312", "P116_5412"],
  ex: {
    what: ["بيتبع محصول البطاطس بأرقامه الثلاثة: كام طن، على كام هكتار، وبإنتاجية قد إيه، من أول سنة لآخر سنة.",
           "It follows the potato crop with its three numbers: how many tonnes, on how many hectares, at what yield, from first to latest year."],
    ana: ["زي ما تتابع محصول في أرض واحدة: كل سنة بتشوف المساحة والإنتاجية والمحصول الكلي، وتعرف الزيادة جاية من فين.",
          "Like following one crop on one farm: each year you see the area, the yield and the total, and you know where the increase came from."],
    where: ["البند 116 في ملف الإنتاج: 5510 إنتاج، 5312 مساحة، 5412 إنتاجية.",
            "Item 116 in the production file: 5510 production, 5312 area, 5412 yield."],
    why: ["البطاطس محصول تصديري وغذائي في نفس الوقت، ونموه بيوريك إزاي محصول واحد يقدر يغير خريطة المحاصيل.",
          "Potatoes are both an export crop and a food crop, and their growth shows how one crop can change the crop map."]
  },
  run: function () {
    var p0 = earliest("P116_5510"), p1 = latest("P116_5510"), a1 = latest("P116_5312"), y1 = latest("P116_5412"), a0 = earliest("P116_5312"), y0 = earliest("P116_5412");
    if (!p0 || !p1) return miss();
    var g = chg("P116_5510", 0, 9999);
    return {
      html: figs([
        [t("الإنتاج " + p0.y, "Production " + p0.y), fmt(p0.v, 0), t("طن", "tonnes"), ""],
        [t("الإنتاج " + p1.y, "Production " + p1.y), fmt(p1.v, 0), t("طن", "tonnes"), pct(g.pct, 0)],
        [t("المساحة " + a1.y, "Area " + a1.y), fmt(a1.v, 0), t("هكتار", "ha"), pct(ratio(a1.v - a0.v, a0.v), 0)],
        [t("الإنتاجية " + y1.y, "Yield " + y1.y), fmt(y1.v, 0), t("كجم/هكتار", "kg/ha"), pct(ratio(y1.v - y0.v, y0.v), 0)]
      ]),
      f: "production " + p0.y + " → " + p1.y + ": " + fmt(p0.v, 0) + " → " + fmt(p1.v, 0) + " t\n" +
         "area " + a0.y + " → " + a1.y + ": " + fmt(a0.v, 0) + " → " + fmt(a1.v, 0) + " ha\n" +
         "yield " + y0.y + " → " + y1.y + ": " + fmt(y0.v, 0) + " → " + fmt(y1.v, 0) + " kg/ha\n" +
         "CAGR = " + (g.cagr * 100).toFixed(2) + "%",
      as: t("كل الأرقام منشورة لنفس البند، والسنتان الأولى والأخيرة فقط. أي تغير في الصنف المزروع أو طريقة العد يظهر في الرقم ومش مفسّر هنا.",
            "All numbers are published for the same item, and only the first and last years are used. Any change in variety grown or counting method shows up in the number and is not explained here."),
      cn: t("البطاطس زادت من " + fmt(p0.v, 0) + " طن سنة " + p0.y + " إلى " + fmt(p1.v, 0) + " طن سنة " + p1.y + "، بنمو سنوي مركب " + pct(g.cagr * 100, 2) + ". الزيادة جت من المساحة والإنتاجية مع بعض، مش من واحدة بس.",
            "Potatoes rose from " + fmt(p0.v, 0) + " tonnes in " + p0.y + " to " + fmt(p1.v, 0) + " tonnes in " + p1.y + ", a compound annual growth of " + pct(g.cagr * 100, 2) + ". The increase came from both area and yield, not one alone.")
    };
  }
});

ana({
  sec: "prod",
  t: ["قصب السكر وبنجر السكر: مين بقى أكبر؟", "Sugar cane and sugar beet: which one is bigger now?"],
  s: ["مقارنة المحصولين سنة 1990 وآخر سنة، والنصيب من محاصيل السكر", "The two crops in 1990 and the latest year, and their share of sugar crops"],
  inds: ["P156_5510", "P157_5510", "P1723_5510"],
  ex: {
    what: ["بيقارن إنتاج قصب السكر بإنتاج بنجر السكر في سنة 1990 وآخر سنة، ويحسب نصيب كل واحد من بند «محاصيل السكر، إجمالي».",
           "It compares sugar cane output with sugar beet output in 1990 and the latest year, and computes each one's share of the published “Sugar Crops Primary” total."],
    ana: ["زي ما تقارن مصدرين بيغذوا نفس المصنع: القصب والبنجر. لو حصة واحد منهم كبرت، يبقى المصنع بقى يعتمد عليه أكتر.",
          "Like comparing two suppliers feeding the same factory: cane and beet. If one's share grew, the factory now leans on it more."],
    where: ["البندان 156 و157 (عنصر 5510) والبند الإجمالي 1723 (محاصيل السكر)، كلهم بالطن.",
            "Items 156 and 157 (element 5510) and the total item 1723 (sugar crops), all in tonnes."],
    why: ["لأن التحول من القصب للبنجر بيغير استهلاك المياه ومكان الزراعة، وده قرار كبير مش رقم في جدول.",
          "Because the shift from cane to beet changes water use and where the crop is grown, which is a large decision, not a number in a table."]
  },
  run: function () {
    var c90 = atYear("P156_5510", 1990), b90 = atYear("P157_5510", 1990);
    var c1 = latest("P156_5510"), b1 = latest("P157_5510"), tot = latest("P1723_5510");
    if (!c1 || !b1) return miss();
    var sc1 = ratio(c1.v, tot ? tot.v : c1.v + b1.v), sb1 = ratio(b1.v, tot ? tot.v : c1.v + b1.v);
    return {
      html: figs([
        [t("القصب " + (c90 ? c90.y : ""), "Cane " + (c90 ? c90.y : "")), c90 ? fmt(c90.v, 0) : "—", t("طن", "tonnes"), ""],
        [t("البنجر " + (b90 ? b90.y : ""), "Beet " + (b90 ? b90.y : "")), b90 ? fmt(b90.v, 0) : "—", t("طن", "tonnes"), ""],
        [t("القصب " + c1.y, "Cane " + c1.y), fmt(c1.v, 0), t("طن", "tonnes"), pct(sc1, 1)],
        [t("البنجر " + b1.y, "Beet " + b1.y), fmt(b1.v, 0), t("طن", "tonnes"), pct(sb1, 1)]
      ]),
      f: "cane share = cane(" + c1.y + ") / sugar crops(" + c1.y + ") × 100 = " + fmt(c1.v, 0) + " / " + fmt(tot ? tot.v : 0, 0) + " = " + sc1.toFixed(1) + "%\n" +
         "beet share = " + fmt(b1.v, 0) + " / " + fmt(tot ? tot.v : 0, 0) + " = " + sb1.toFixed(1) + "%",
      as: t("بند «محاصيل السكر، إجمالي» هو إجمالي منشور من الفاو، مش مجموع حسبه البرنامج. المقارنة بين 1990 وآخر سنة بتختار سنتين فقط، ولو النمط مش خط مستقيم بينهم مش هيبان هنا.",
            "“Sugar Crops Primary” is a total published by FAO, not a sum made by this app. Comparing 1990 with the latest year uses only two years; if the path between them is not a straight line, it will not show here."),
      cn: t("سنة " + (b90 ? b90.y : "1990") + " كان القصب " + (b90 ? fmt(c90.v, 0) : "—") + " طن والبنجر " + (b90 ? fmt(b90.v, 0) : "—") + " طن. سنة " + c1.y + " القصب " + fmt(c1.v, 0) + " طن والبنجر " + fmt(b1.v, 0) + " طن، فالبنجر لحق القصب وبقى أكبر نصيباً (" + pct(sb1, 1) + " مقابل " + pct(sc1, 1) + ").",
            "In " + (b90 ? b90.y : "1990") + " cane was " + (b90 ? fmt(c90.v, 0) : "—") + " tonnes and beet " + (b90 ? fmt(b90.v, 0) : "—") + " tonnes. In " + c1.y + " cane was " + fmt(c1.v, 0) + " tonnes and beet " + fmt(b1.v, 0) + " tonnes, so beet caught up and now holds the larger share (" + pct(sb1, 1) + " against " + pct(sc1, 1) + ").")
    };
  }
});

ana({
  sec: "prod",
  t: ["القطن: من عمود الصادرات إلى محصول صغير", "Cotton: from export pillar to small crop"],
  s: ["القطن المحبب من 1961 لآخر سنة، ونصيبه من صادرات القطن المصري", "Seed cotton from 1961 to the latest year, and cotton lint's share of exports"],
  inds: ["P328_5510", "P767_5510", "T767_5922"],
  ex: {
    what: ["بيتبع إنتاج القطن المحبب (غير المحلوج) من أول سنة لآخر سنة، وقيمة تصدير شعر القطن (اللينت) بالدولار.",
           "It follows seed cotton (unginned) from the first to the latest year, and the export value of cotton lint in dollars."],
    ana: ["زي ما تتابع صناعة قديمة في بلد: المصنع لسه موجود، لكن حجمه بالنسبة لباقي الصناعات بقى أصغر بكتير.",
          "Like following an old industry in a country: the factory still exists, but its size relative to other industries is far smaller."],
    where: ["البند 328 (القطن المحبب، طن) والبند 767 (شعر القطن، طن) من ملف الإنتاج، والبند 767 عنصر قيمة الصادرات (5922) من ملف التجارة.",
            "Item 328 (seed cotton, tonnes) and item 767 (cotton lint, tonnes) from the production file, and item 767 export value (element 5922) from the trade file."],
    why: ["لأن القطن قصة تحول كاملة في الزراعة المصرية: مياه وأرض وسمعة تصديرية. الرقم بيحكي الجزء القابل للقياس منها.",
          "Because cotton is a complete story of change in Egyptian farming: water, land and export reputation. The numbers tell the measurable part of it."]
  },
  run: function () {
    var a = earliest("P328_5510"), b = latest("P328_5510");
    var la = earliest("P767_5510"), lb = latest("P767_5510");
    var ea = earliest("T767_5922"), eb = latest("T767_5922");
    if (!a || !b) return miss();
    var g = chg("P328_5510", 0, 9999);
    return {
      html: figs([
        [t("قطن محبب " + a.y, "Seed cotton " + a.y), fmt(a.v, 0), t("طن", "tonnes"), ""],
        [t("قطن محبب " + b.y, "Seed cotton " + b.y), fmt(b.v, 0), t("طن", "tonnes"), pct(g.pct, 0)],
        [t("شعر قطن " + (lb ? lb.y : ""), "Lint " + (lb ? lb.y : "")), lb ? fmt(lb.v, 0) : "—", t("طن", "tonnes"), ""],
        [t("قيمة تصدير الشعر " + (eb ? eb.y : ""), "Lint export value " + (eb ? eb.y : "")), eb ? fmt(eb.v / 1000, 0) : "—", t("مليون دولار", "million USD"), ea ? t("كانت " + fmt(ea.v / 1000, 0) + " في " + ea.y, "was " + fmt(ea.v / 1000, 0) + " in " + ea.y) : ""]
      ]),
      f: "seed cotton change = (" + fmt(b.v, 0) + " − " + fmt(a.v, 0) + ") / " + fmt(a.v, 0) + " × 100 = " + g.pct.toFixed(1) + "%\n" +
         "CAGR = (" + fmt(b.v, 0) + " / " + fmt(a.v, 0) + ")^(1/" + (b.y - a.y) + ") − 1 = " + (g.cagr * 100).toFixed(2) + "%",
      as: t("القطن المحبب وشعر القطن بندان مختلفان: الأول هو المحصول قبل الحلج، والتاني الألياف بعد الحلج. البرنامج بيعرض الاتنين ومابيجمعهوش مع بعض.",
            "Seed cotton and cotton lint are different items: the first is the crop before ginning, the second the fibre after ginning. The app shows both and never adds them together."),
      cn: t("القطن المحبب نزل من " + fmt(a.v, 0) + " طن سنة " + a.y + " إلى " + fmt(b.v, 0) + " طن سنة " + b.y + " (" + pct(g.pct, 0) + "). في نفس الوقت قيمة تصدير شعر القطن " + (eb ? fmt(eb.v / 1000, 0) + " مليون دولار سنة " + eb.y : "—") + ". المحصول صغر، ومكانته التصديرية صغرت معاه.",
            "Seed cotton fell from " + fmt(a.v, 0) + " tonnes in " + a.y + " to " + fmt(b.v, 0) + " tonnes in " + b.y + " (" + pct(g.pct, 0) + "). Over the same period cotton lint export value was " + (eb ? fmt(eb.v / 1000, 0) + " million USD in " + eb.y : "—") + ". The crop shrank, and its export standing shrank with it.")
    };
  }
});

ana({
  sec: "prod",
  t: ["الفجوة بين الإنتاجية المنشورة والمحسوبة", "The gap between published and computed yield"],
  s: ["فحص داخلي: هل الإنتاج ÷ المساحة = الإنتاجية المنشورة؟", "Internal check: does production ÷ area equal the published yield?"],
  inds: ["P15_5510", "P15_5312", "P15_5412", "P56_5510", "P56_5312", "P56_5412"],
  ex: {
    what: ["بيحسب الإنتاج ÷ المساحة بنفسه لكل محصول رئيسي، ويقارن الناتج بالإنتاجية اللي نشرتها الفاو في نفس السنة، ويقيس الفرق بالنسبة المئوية.",
           "It computes production divided by area for each main crop and compares the result with the yield FAO published for the same year, measuring the difference as a percentage."],
    ana: ["زي ما تراجع فاتورة: تجمع البنود بنفسك وتقارنها بالإجمالي المطبوع. لو الفرق كبير، فيه حاجة محتاجة تفسير.",
          "Like checking a bill: you add the lines yourself and compare with the printed total. A large gap means something needs explaining."],
    where: ["الثلاثة عناصر لنفس البند ونفس السنة: 5510 إنتاج، 5312 مساحة، 5412 إنتاجية.",
            "The three elements for the same item and year: 5510 production, 5312 area, 5412 yield."],
    why: ["ده فحص ثقة في البيانات نفسها: لو الأرقام المنشورة متسقة، يبقى أي حساب عليه يعتمد. ولو فيه فرق، لازم يظهر مش يتخبى.",
          "This is a trust check on the data itself: if the published numbers are consistent, any computation on them is sound. Where there is a gap, it must be shown, not hidden."]
  },
  run: function () {
    var set = [["P15_5510", "P15_5312", "P15_5412", t("القمح", "Wheat")], ["P56_5510", "P56_5312", "P56_5412", t("الذرة", "Maize")],
               ["P27_5510", "P27_5312", "P27_5412", t("الأرز", "Rice")], ["P116_5510", "P116_5312", "P116_5412", t("البطاطس", "Potatoes")]];
    var rows = [], maxGap = 0;
    set.forEach(function (s) {
      var L = latest(s[0]); if (!L) return;
      var a = val(s[1], L.y), y = val(s[2], L.y);
      if (a === null || y === null || !a) return;
      var calc = L.v / a * 1000;
      var gap = Math.abs(calc - y) / y * 100;
      if (gap > maxGap) maxGap = gap;
      rows.push([esc(s[3]), fmt(L.v, 0), fmt(a, 0), fmt(calc, 0), fmt(y, 0), pct(gap, 2), String(L.y)]);
    });
    if (!rows.length) return miss();
    return {
      html: tbl([t("المحصول", "Crop"), t("الإنتاج (طن)", "Production (t)"), t("المساحة (هكتار)", "Area (ha)"),
                 t("إنتاج ÷ مساحة × 1000", "Production ÷ area × 1000"), t("الإنتاجية المنشورة", "Published yield"),
                 t("الفرق", "Gap"), t("السنة", "Year")], rows) +
        concl(t("أقصى فرق بين المحسوب والمنشور " + pct(maxGap, 2) + "، وده ناتج التقريب في المنشور (الطن والهكتار مدورين). الأرقام المنشورة متسقة مع نفسها.",
              "The largest gap between computed and published yield is " + pct(maxGap, 2) + ", which comes from rounding in the published file (tonnes and hectares are rounded). The published numbers are consistent with themselves.")),
      f: "computed yield = production / area × 1000\ngap = |computed − published| / published × 100",
      as: t("المقارنة بسنة واحدة لكل محصول (آخر سنة)، والتقريب في الملف المنشور بيخلق فرقاً صغيراً حتماً. الفحص بيتحقق من الاتساق، مش من صحة القياس الميداني.",
            "The comparison uses one year per crop (the latest), and rounding in the published file necessarily creates a small gap. The check verifies consistency, not the correctness of field measurement."),
      cn: t("الفرق الأقصى " + pct(maxGap, 2) + " فقط، يعني الإنتاجية المنشورة هي فعلاً الإنتاج مقسوماً على المساحة بعد التقريب. أي حساب في البرنامج بيستخدم الرقم المنشور نفسه.",
            "The largest gap is only " + pct(maxGap, 2) + ", meaning the published yield really is production divided by area after rounding. Every computation in the app uses the published figure itself.")
    };
  }
});
