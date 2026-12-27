/* ============================================================================
   Part 5: analyses frame, sources screen, CSV, shell, self-test
   ========================================================================== */
function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function provInline(inds) {
  if (!inds || !inds.length) return "";
  return inds.map(function (c) {
    var L = latest(c);
    return nd(c) + " (" + esc(iname(c)) + (L ? ", " + t("آخر سنة ", "latest ") + L.y : "") + ")";
  }).join(" · ") + " · " + esc(t(META.publisher_ar, META.publisher_en));
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline(a.inds)) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: قمح، أرض، واردات، 12", "e.g. wheat, land, imports, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:anaq") + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.inds || []).join(" ")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    card.style.display = (!q || (a._q && a._q.indexOf(q) >= 0)) ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- sources and method ---------------- */
function viewSources() {
  var vals = 0;
  CODES.forEach(function (c) { vals += yrs(c).length; });
  var used = {};
  ANA.forEach(function (a) { (a.inds || []).forEach(function (c) { used[c] = 1; }); });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("المنصة", "Platform") + '</span><span class="val">' + esc(t(META.portal_ar, META.portal_en)) + "</span></li>" +
    '<li><span class="k">' + t("المجموعة", "Dataset") + '</span><span class="val">' + esc(t(META.dataset_title_ar, META.dataset_title_en)) + " · HDX id " + esc(META.dataset_id) + "</span></li>" +
    '<li><span class="k">' + t("الرابط", "URL") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("مسار التنزيل المستخدم", "Download path used") + '</span><span class="val">' + t("روابط التنزيل المباشرة لملفَّي CSV على HDX (مكتوبة بالكامل تحت)", "the two direct CSV download URLs on HDX (written out in full below)") + "</span></li>" +
    '<li><span class="k">' + t("الترخيص كما تعلنه HDX", "Licence as HDX states it") + '</span><span class="val">' + esc(META.licence_full) + " (" + esc(META.licence) + ")</span></li>" +
    '<li><span class="k">' + t("آخر تحديث للمجموعة عند HDX", "Dataset last modified at HDX") + '</span><span class="val">' + esc(META.hdx_modified) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + CODES.length + " " + t("سلسلة · ", "series · ") + vals + " " + t("قيمة · ", "values · ") + ITEMS.length + " " + t("بنداً", "items") + "</span></li>" +
    "</ul>" + ex("method:source") + "</div>";

  h += '<div class="card"><h3>' + t("الترخيص والاستخدام التجاري", "Licence and commercial use") + "</h3>" +
    "<p>" + t("HDX بتعلن لهذه المجموعة رخصة <b>CC BY-IGO</b>: المشاع الإبداعي المخصص للمنظمات الحكومية الدولية. الخلاصة اللي تهمك:",
      "HDX declares <b>CC BY-IGO</b> for this dataset: the Creative Commons licence written for intergovernmental organisations. The summary that matters:") + "</p>" +
    '<ul class="plain">' +
    "<li>" + t("<b>مسموح:</b> الاستخدام والتنزيل والنسخ والتعديل وإعادة النشر، للاستخدام التجاري وغير التجاري، مع نسبة العمل للفاو.",
               "<b>Allowed:</b> use, download, copying, adaptation and re-dissemination, commercial and non-commercial, with attribution to FAO.") + "</li>" +
    "<li>" + t("<b>ممنوع:</b> تحريف البيانات أو تمثيلها غلط، أو الإيحاء بأن الفاو أو الأمم المتحدة بتعتمد منتجك أو شركتك.",
               "<b>Not allowed:</b> distorting or misrepresenting the data, or implying that FAO or the UN endorses your product or company.") + "</li>" +
    "<li>" + t("<b>الاقتباس المطلوب:</b> «FAO. [سنة]. [اسم المجموعة]. تم الوصول في [التاريخ] عبر HDX. Licence: CC BY-IGO.»",
               "<b>Required citation:</b> “FAO. [year]. [dataset name]. Accessed on [date] via HDX. Licence: CC BY-IGO.”") + "</li>" +
    "<li>" + t("<b>نسبة العمل هنا:</b> ", "<b>Attribution used here:</b> ") + "FAO. 2026. Egypt — Crops and Livestock (FAOSTAT), via HDX (UN OCHA). " +
      t("تم الوصول في ", "Accessed on ") + esc(META.retrieved_utc.slice(0, 10)) + ". Licence: CC BY-IGO.</li>" +
    "</ul>" +
    note(t("الخلاصة العملية: الأرقام تنفع للاستخدام التجاري بنسبة العمل، لكن ماينفعش تبقى جزءاً من إعلان يوحي بتأييد الفاو أو الأمم المتحدة، وماينفعش تحرّفها.",
           "In practice: the numbers may be used commercially with attribution, but they may not be part of advertising that implies FAO or UN endorsement, and they may not be misrepresented.")) +
    ex("method:licence") + "</div>";

  h += '<div class="card"><h3>' + t("الملفات المسحوبة", "The files downloaded") + "</h3>" +
    tbl([t("الملف", "File"), t("المحتوى", "Content"), t("صفوف", "Rows"), t("حجم", "Size"), t("MD5", "MD5"), t("آخر تعديل", "Last modified")],
      META.files.map(function (f) {
        return ["<b>" + esc(f.name) + "</b>", esc(t(f.ar, f.en)), fmt(f.rows, 0), fmt(f.bytes / 1024 / 1024, 1) + " MB", "<code>" + esc(f.md5) + "</code>", esc(f.modified)];
      })) +
    cap(t("البصمة MD5 منقولة من واجهة HDX يوم السحب، والبرنامج تحقق منها بعد التنزيل: البصمتان متطابقتان. الحجم والصفوف من نفس الواجهة.",
          "The MD5 checksums are taken from HDX's API on the download day and were verified after download: both matched. Size and row counts come from the same API.")) + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("الملفان اتنزلا مباشرة من روابط التنزيل على HDX، واتقرأ منهما صفوف مصر فقط (كود الدولة 59، إيزو EGY). مفيش أي طلب شبكة وقت التشغيل، ومفيش أي تعديل على القيم غير الحالات الثلاث الموثقة للصفر المستحيل.",
      "The two files were downloaded directly from the HDX download links and only Egypt's rows were read (area code 59, ISO EGY). There is no network request at run time and no change to values other than the three documented impossible-zero cases.") + "</p>" +
    formula("GET " + META.files[0].url + "\nGET " + META.files[1].url + "\n# MD5 after download\n" + META.files[0].md5 + "  " + META.files[0].name + "\n" + META.files[1].md5 + "  " + META.files[1].name) +
    cap(t("كل ملف فيه صف لكل بند ولكل عنصر ولكل سنة لمصر. البرنامج بيقرأ كل الصفوف ويحوّلها لسلسلة لكل بند وعنصر، والسنوات الفاضية مش بتتحول لصفر.",
          "Each file has one row per item, element and year for Egypt. The app reads every row and turns it into one series per item and element; empty years are not turned into zeros.")) + "</div>";

  var usedList = Object.keys(used).sort();
  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة في التحليلات", "The indicators the analyses use") + "</h3>" +
    tbl([t("الكود", "Code"), t("البند والعنصر", "Item and element"), t("الوحدة", "Unit"), t("السنوات", "Years"), t("الملف", "File")],
      usedList.map(function (c) {
        var i = IND[c], cv = coverage(c);
        return [nd(c), esc(LANG === "ar" ? i.ar : i.en), esc(LANG === "ar" ? i.unit_ar : i.unit_en),
          (cv.y0 || "—") + "–" + (cv.y1 || "—") + " (" + cv.n + ")", i.dataset === "prod" ? t("الإنتاج", "production") : t("التجارة", "trade")];
      })) +
    cap(t("كل مؤشر هو بند واحد وعنصر واحد. مفيش سلسلة اتجمّعت مع سلسلة تانية إلا لما يكون البند إجمالياً منشوراً من الفاو، ومكتوب في التحليل نفسه.",
          "Each indicator is one item and one element. No series was combined with another unless the item is a total published by FAO, and the analysis says so.")) + "</div>";

  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>تقديرات مش إحصاء:</b> جزء من القيم تقديرية (علامة E) أو مستنبطة (I) أو من مصدر خارجي (X). العدّ الكامل في تحليل علامات الجودة.",
               "<b>Estimates, not counts:</b> part of the values are estimated (E), imputed (I) or from an external source (X). The full count is in the data-quality analysis.") + "</li>" +
    "<li>" + t("<b>مصر وحدها:</b> المجموعة لمصر فقط، فمفيش مقارنة دولية هنا. أي رقم دولي لازم يجي من مصدر تاني ومكتوب معاه.",
               "<b>Egypt only:</b> the dataset covers Egypt alone, so there is no international comparison here. Any international figure must come from another source and be labelled.") + "</li>" +
    "<li>" + t("<b>مفيش سكان ولا أسعار:</b> فمفيش نصيب للفرد ولا قيمة إنتاج ولا أسعار مزرعة. أي سؤال من النوع ده البرنامج بيقول إنه مش قادر يجاوب عليه.",
               "<b>No population, no prices:</b> so there are no per-person figures, no producer value and no farm-gate prices. For such questions the app states that it cannot answer.") + "</li>" +
    "<li>" + t("<b>مساحة محصودة مش مزروعة:</b> عنصر المساحة في الملف هو المساحة المحصودة، فالأرض اللي اتزرعت وفشلت مش محسوبة.",
               "<b>Harvested, not sown:</b> the area element in the file is harvested area, so land that was sown and failed is not counted.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل على السببية.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence of cause.") + "</li>" +
    "<li>" + t("<b>ثلاث خلايا صفر مشالة:</b> صفر بين رقمين موجبين في ملف الإنتاج اتعامل معاه كفراغ، والقيم الأصلية معروضة في تحليل منفصل.",
               "<b>Three zero cells removed:</b> a zero between two positive values in the production file was treated as a gap, and the original values are shown in a separate analysis.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه في دقيقة: نزّل ملف HDX، دوّر على صف البند والعنصر والسنة، وقارن. جدول التغطية في النظرة العامة بيقول أي سنين موجودة.",
      "Any number in the app can be checked in a minute: download the HDX file, find the row for the item, element and year, and compare. The coverage table on the overview screen says which years exist.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button>" +
    '<button type="button" class="dl ghost" data-csv="flags">' + t("تنزيل جدول العلامات CSV", "Download the flags CSV") + "</button></div></div>";
  return h;
}

/* ---------------- CSV builders ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "sources") {
    rows.push(["series_code", "name_ar", "name_en", "item_code", "item_en", "element_code", "element_en", "unit_ar", "unit_en", "dataset", "year", "value"]);
    CODES.forEach(function (c) {
      var i = IND[c];
      yrs(c).forEach(function (y) {
        rows.push([c, i.ar, i.en, i.item_code, i.item_en, i.element_code, i.element_en, i.unit_ar, i.unit_en, i.dataset, y, val(c, y)]);
      });
    });
    return rows;
  }
  if (which === "flags") {
    rows.push(["series_code", "item_en", "element_en", "A", "E", "I", "X", "M"]);
    CODES.forEach(function (c) {
      var f = IND[c].flags || {};
      rows.push([c, IND[c].item_en, IND[c].element_en, f.A || 0, f.E || 0, f.I || 0, f.X || 0, f.M || 0]);
    });
    return rows;
  }
  if (which === "overview") {
    rows.push(["series_code", "name_en", "unit", "latest_year", "latest_value", "first_year", "years_with_value", "missing_years"]);
    CODES.filter(function (c) { return KPI.indexOf(c) >= 0 || /_5510$/.test(c) || /_5312$/.test(c) || /_5412$/.test(c); }).forEach(function (c) {
      var L = latest(c), cv = coverage(c);
      rows.push([c, IND[c].en, IND[c].unit_en, L ? L.y : "", L ? L.v : "", cv.y0 === null ? "" : cv.y0, cv.n, cv.missing.length]);
    });
    return rows;
  }
  if (which === "series") {
    rows.push(["series_code", "name_en", "unit", "year", "value"]);
    yrs(state.ind).forEach(function (y) { rows.push([state.ind, IND[state.ind].en, IND[state.ind].unit_en, y, val(state.ind, y)]); });
    return rows;
  }
  if (which === "compare") {
    rows.push(["item_code", "item_en", "series_code", "value", "year", "unit", "aggregate"]);
    cmpRows().forEach(function (r) { rows.push([r.item.code, r.item.en, r.code, r.v, r.y, IND[r.code].unit_en, r.agg ? "yes" : "no"]); });
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, L = latest(code), hr = histRate(code);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
    var pr = project(code, state.sim.horizon, rate);
    rows.push(["series_code", "name_en", "year", "measured", "projection", "rate_per_year_percent"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, p[0], val(code, p[0]) === null ? "" : val(code, p[0]), p[0] === L.y ? "" : p[1], (rate * 100).toFixed(4)]);
    });
    return rows;
  }
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}

/* ---------------- shell ---------------- */
var TABS = [
  { id: "overview", ar: "نظرة عامة", en: "Overview" },
  { id: "series", ar: "السلاسل الزمنية", en: "Series" },
  { id: "compare", ar: "مقارنة البنود", en: "Item comparison" },
  { id: "simulate", ar: "محاكاة", en: "Simulation" },
  { id: "analyses", ar: "التحليلات", en: "Analyses" },
  { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
  screen: "overview",
  ind: "P15_5510",
  cmp: { el: "5510", group: "", year: 0, noAgg: true },
  sim: { ind: "P15_5510", horizon: 2040, rate: null, target: null },
  anaQ: ""
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  var s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("محاصيل وثروة حيوانية مصر (فاوستات) — تطبيق بلا إنترنت", "Egypt FAOSTAT crops and livestock — offline app");
  var ti = el("appTitle");
  if (ti) ti.textContent = t("محاصيل وثروة حيوانية مصر", "Egypt: crops and livestock");
  var sub = el("appSub");
  if (sub) sub.textContent = t("فاوستات عبر HDX · لقطة " + META.retrieved_utc.slice(0, 10) + " · بلا إنترنت",
                              "FAOSTAT via HDX · snapshot " + META.retrieved_utc.slice(0, 10) + " · offline");
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) {
  LANG = l === "en" ? "en" : "ar";
  lsSet("egyfao.lang", LANG);
  render();
}
function setDefLang(l) {
  DEFLANG = l === "en" ? "en" : "ar";
  lsSet("egyfao.deflang", DEFLANG);
  setLang(DEFLANG);
}
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: منظمة الأغذية والزراعة للأمم المتحدة (الفاو) — فاوستات، منشور على HDX، ترخيص CC BY-IGO. اللقطة: " + META.retrieved_utc.slice(0, 10) +
    ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته.",
    "Source: Food and Agriculture Organization of the United Nations (FAO) — FAOSTAT, published on HDX, licence CC BY-IGO. Snapshot: " + META.retrieved_utc.slice(0, 10) +
    ". The app runs fully offline from data stored inside it, and every figure names its indicator and year.") + "</div>";
}

var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("egypt-faostat-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto"), card = el("a" + n);
    if (card) card.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "cmpEl") { state.cmp.el = x.value; render(); return; }
  if (x.id === "cmpYear") { state.cmp.year = Number(x.value); render(); return; }
  if (x.id === "cmpGrp") { state.cmp.group = x.value; render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("#cmpAgg,#simHist") : null;
  if (!b) return;
  if (b.id === "cmpAgg") { state.cmp.noAgg = !state.cmp.noAgg; render(); return; }
  if (b.id === "simHist") { var hr = histRate(state.sim.ind); if (hr) state.sim.rate = hr.r; render(); return; }
});

/* ---------------- boot ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("egyfao.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {}, screens: {}, analyses: 0, analysesWithoutFigures: 0, explanations: 0 };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg;
    var r = { screens: {}, analyses: 0, noFigures: 0, expl: 0, charts: 0, tables: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view"), txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length, tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (card && !card.querySelector(".figs, .chart, table")) r.noFigures++;
      r.expl += card ? card.querySelectorAll("details.explain").length : 0;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ");
    if (q) { q.value = lg === "ar" ? "قمح" : "wheat"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    state.screen = "series"; state.ind = "P15_5510"; render();
    var s = el("indSel"); if (s) { s.value = "T1882_5922"; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var fs = el("fromSel"); if (fs && fs.options.length > 1) { fs.value = fs.options[1].value; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "compare"; render();
    ["cmpEl", "cmpYear", "cmpGrp"].forEach(function (id) {
      var x = el(id);
      if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var ag = el("cmpAgg"); if (ag) { ag.click(); rep.steps++; }
    state.screen = "simulate"; render();
    ["simInd", "simHz"].forEach(function (id) {
      var x = el(id);
      if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var rr = el("simRate"); if (rr) { rr.value = "1.5"; rr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var hb = el("simHist"); if (hb) { hb.click(); rep.steps++; }
    var tg = el("simTarget"); if (tg) { tg.value = "120"; tg.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    rep.langs[lg] = r;
    rep.analyses = r.analyses;
    rep.analysesWithoutFigures = r.noFigures;
    rep.explanations += r.expl;
  });
  LANG = lsGet("egyfao.lang", DEFLANG);
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, indicators: CODES.length, items: ITEMS.length, values: QUAL.values_stored };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
