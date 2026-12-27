/* ============================================================================
   محاصيل وثروة حيوانية مصر (فاوستات) — Egypt FAOSTAT crops and livestock (HDX)
   Part 1: data, language, numbers, series access, fragments, charts.
   Single-file offline app. No network at run time. No external libraries.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("egy-data").textContent);
var META = D.meta, SER = D.series, IND = D.inds, QUAL = D.quality;
var ITEMS = [], IBY = {}, CODES = [];
Object.keys(D.items).forEach(function (k) { IBY[k] = D.items[k]; });
Object.keys(D.items).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (k) { ITEMS.push(D.items[k]); });
Object.keys(IND).forEach(function (c) { CODES.push(c); });

/* item code + element code -> indicator code */
var EL_CODE = {};
(function () {
  Object.keys(IND).forEach(function (c) {
    var i = IND[c];
    var k = i.item_code + "|" + i.element_code;
    if (!EL_CODE[k]) EL_CODE[k] = c;
  });
})();
function ser(item, el) { return EL_CODE[item + "|" + el] || null; }

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("egyfao.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("egyfao.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function iname(code) { var i = IND[code]; if (!i) return String(code); return LANG === "ar" ? i.ar : i.en; }
function iunit(code) { var i = IND[code]; if (!i) return ""; return LANG === "ar" ? i.unit_ar : i.unit_en; }
function itemName(code) { var it = IBY[code]; return it ? (LANG === "ar" ? it.ar : it.en) : code; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 2 : dec;
  var x = Number(v), a = Math.abs(x);
  if (d > 0 && a >= 100000) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }
function big(v, dec) {
  /* compact readable number for card headlines: 9.4 مليون طن */
  if (v === null || v === undefined || !isFinite(v)) return "—";
  var a = Math.abs(v), s = v < 0 ? "−" : "";
  if (a >= 1e9) return s + fmt(a / 1e9, dec === undefined ? 2 : dec) + t(" مليار", " bn");
  if (a >= 1e6) return s + fmt(a / 1e6, dec === undefined ? 2 : dec) + t(" مليون", " m");
  if (a >= 1e4) return s + fmt(a / 1e3, 0) + t(" ألف", " k");
  return fmt(v, dec === undefined ? 0 : dec);
}

/* ---------- series access: a missing year is absent, never filled ---------- */
function obj(code) { return SER[code] || null; }
function yrs(code) {
  var o = obj(code); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function val(code, y) { var o = obj(code); if (!o) return null; var v = o[y]; return v === undefined ? null : v; }
function latest(code, yMax) {
  var ys = yrs(code);
  if (yMax !== undefined) ys = ys.filter(function (y) { return y <= yMax; });
  if (!ys.length) return null;
  var y = ys[ys.length - 1];
  return { y: y, v: val(code, y) };
}
function earliest(code, yMin) {
  var ys = yrs(code);
  if (yMin !== undefined) ys = ys.filter(function (y) { return y >= yMin; });
  if (!ys.length) return null;
  var y = ys[0];
  return { y: y, v: val(code, y) };
}
function atYear(code, y) { var v = val(code, y); return v === null ? null : { y: y, v: v }; }
function coverage(code) {
  var ys = yrs(code);
  if (!ys.length) return { n: 0, y0: null, y1: null, missing: [], span: 0 };
  var y0 = ys[0], y1 = ys[ys.length - 1], miss = [];
  for (var y = y0; y <= y1; y++) if (val(code, y) === null) miss.push(y);
  return { n: ys.length, y0: y0, y1: y1, missing: miss, span: y1 - y0 + 1 };
}
function chg(code, y0, y1) {
  var a = earliest(code, y0), b = latest(code, y1);
  if (!a || !b || a.y === b.y) return { ok: false };
  var n = b.y - a.y;
  return {
    ok: true, a: a.v, b: b.v, y0: a.y, y1: b.y, n: n, d: b.v - a.v,
    pct: a.v !== 0 ? ((b.v - a.v) / Math.abs(a.v)) * 100 : null,
    cagr: a.v > 0 && b.v > 0 ? Math.pow(b.v / a.v, 1 / n) - 1 : null
  };
}
function cagrOf(v0, v1, n) { return v0 > 0 && v1 > 0 && n > 0 ? Math.pow(v1 / v0, 1 / n) - 1 : null; }
function ratio(a, b) { return b ? (a / b) * 100 : null; }
function sum(arr) { var s = 0; arr.forEach(function (x) { s += x; }); return s; }
function median(arr) {
  var a = arr.slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy, den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}
function cvYoY(code, y0, y1) {
  var ys = yrs(code).filter(function (y) { return y >= y0 && y <= y1; }), ch = [];
  for (var i = 1; i < ys.length; i++) {
    var a = val(code, ys[i - 1]), b = val(code, ys[i]);
    if (a && b && ys[i] - ys[i - 1] === 1) ch.push((b - a) / a * 100);
  }
  if (ch.length < 3) return null;
  var m = sum(ch) / ch.length;
  var varr = sum(ch.map(function (x) { return (x - m) * (x - m); })) / ch.length;
  return { n: ch.length, mean: m, sd: Math.sqrt(varr), cv: m !== 0 ? Math.sqrt(varr) / Math.abs(m) : null };
}
function hhi(shares) { /* shares in percent */
  return sum(shares.map(function (s) { return s * s; }));
}

/* ---------- item level helpers ---------- */
var AGG_ITEMS = ["1717", "1720", "1723", "1726", "1729", "1732", "1735", "1738", "1745", "1746", "1749",
  "1765", "1780", "1783", "1804", "1806", "1807", "1808", "1809", "1811", "1841", "2029", "17530"];
function isAgg(itemCode) { return AGG_ITEMS.indexOf(itemCode) >= 0; }
/* every item that has this element series, with its latest value */
function itemRows(elementCode, yMax, opts) {
  opts = opts || {};
  var out = [];
  ITEMS.forEach(function (it) {
    var c = ser(it.code, elementCode);
    if (!c) return;
    if (opts.noAgg && isAgg(it.code)) return;
    if (opts.group && it.group !== opts.group) return;
    var L = latest(c, yMax);
    if (!L || L.v === null) return;
    out.push({ code: c, item: it, v: L.v, y: L.y, agg: isAgg(it.code) });
  });
  return out;
}
function itemValue(elementCode, itemCode, y) {
  var c = ser(itemCode, elementCode);
  return c ? val(c, y) : null;
}
/* sum of a set of component items for one year; refuses aggregate items */
function sumItems(elementCode, itemCodes, y) {
  var s = 0, any = false;
  itemCodes.forEach(function (ic) {
    if (isAgg(ic)) return;
    var v = itemValue(elementCode, ic, y);
    if (v !== null) { s += v; any = true; }
  });
  return any ? s : null;
}

/* ---------- fragments ---------- */
function prov(code, y, extra) {
  var i = IND[code];
  var s = nd(code) + " · " + (y ? nd(String(y)) : t("كل السنوات", "all years")) +
    " · " + esc(t("مصر", "Egypt")) + " · " + esc(t("فاوستات عبر HDX", "FAOSTAT via HDX"));
  if (extra) s += " · " + extra;
  return '<div class="prov">' + s + "</div>";
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (cell, i) {
      if (cell && typeof cell === "object" && cell.html !== undefined) h += "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.html + "</td>";
      else h += "<td" + (i > 0 ? ' class="num"' : "") + ">" + cell + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

/* ============================================================================
   Charts: inline SVG, no libraries
   ========================================================================== */
function niceTicks(min, max, count) {
  var span = max - min;
  if (span <= 0) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(min / step) * step;
  for (; v <= max + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 330, ml = 66, mr = 16, mt = 14, mb = 34;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 1 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null && p[1] !== undefined) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات للرسم.", "No data to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.08 || Math.abs(hi) * 0.08 || 1;
  lo = Math.max(0, lo - pad); hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + esc(opts.fmtY ? opts.fmtY(v) : fmt(v, Math.abs(hi) < 10 ? 1 : 0)) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 8) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + yy + "</text>";
  }
  lines.forEach(function (L) {
    var d = "", open = false;
    L.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined) { open = false; return; }
      d += (open ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
      open = true;
    });
    s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="' + (L.width || 2.2) + '"' +
      (L.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    L.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + (L.dot === false ? 0 : 2.4) + '" fill="' + L.color + '">' +
        "<title>" + esc(L.label + " · " + p[0] + ": " + fmt(p[1], dec)) + "</title></circle>";
    });
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(lines) {
  var h = '<div class="legend">';
  lines.forEach(function (L) {
    h += '<span><i style="background:' + L.color + (L.dash ? ";background:repeating-linear-gradient(90deg," + L.color + " 0 5px,transparent 5px 9px)" : "") + '"></i>' + esc(L.label) + "</span>";
  });
  return h + "</div>";
}
var COLORS = ["#2f6b3d", "#1f4e79", "#a9551a", "#6b4c9a", "#8c2f39", "#0d6b62", "#8a6d1f", "#3f5a8a", "#7a4b2a", "#4d7a2b"];
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 1 : opts.dec;
  var W = 940, rowH = 32, ml = opts.ml || 230, mr = 130, mt = 8, mb = 26;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; }));
  var span = hi || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 6, w = Math.max(1, (it.v / span) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="3" fill="' + it.color + '"><title>' +
      esc(it.label + " · " + it.year + ": " + fmt(it.v, dec)) + "</title></rect>";
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      ' <tspan fill="#5a6a76" font-size="10.5">' + esc(String(it.year)) + "</tspan></text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
/* stacked share chart: one row per year, segments by share (percent) */
function svgShare(rows, keys, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 300, ml = 66, mr = 16, mt = 14, mb = 34;
  var y0 = rows[0][0], y1 = rows[rows.length - 1][0];
  var barW = Math.max(3, (W - ml - mr) / Math.max(1, rows.length) - 3);
  function X(y) { return ml + ((y - y0) / Math.max(1, y1 - y0)) * (W - ml - mr); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  [0, 25, 50, 75, 100].forEach(function (p) {
    var y = mt + (1 - p / 100) * (H - mt - mb);
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#e4e9ec"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + p + "%</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 8) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + yy + "</text>";
  }
  rows.forEach(function (r) {
    var acc = 0, x = X(r[0]) - barW / 2;
    keys.forEach(function (k, ki) {
      var p = r[1][ki]; if (!p) return;
      var hgt = (p / 100) * (H - mt - mb);
      var yy = mt + (1 - (acc + p) / 100) * (H - mt - mb);
      s += '<rect x="' + x.toFixed(1) + '" y="' + yy.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + hgt.toFixed(1) +
        '" fill="' + COLORS[ki % COLORS.length] + '"><title>' + esc(k + " · " + r[0] + ": " + fmt(p, 1) + "%") + "</title></rect>";
      acc += p;
    });
  });
  return s + "</svg>";
}
function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }
function indEx(code) {
  var i = IND[code];
  if (!i) return "";
  return explainHtml({
    what: [
      "سلسلة «" + i.ar + "» من ملف " + (i.dataset === "prod" ? "الإنتاج" : "التجارة") + " في فاوستات: بند «" + i.item_en + "»، عنصر «" + i.element_en + "»، بوحدة " + i.unit_ar + ".",
      "The series “" + i.en + "” from the " + (i.dataset === "prod" ? "production" : "trade") + " file in FAOSTAT: item “" + i.item_en + "”, element “" + i.element_en + "”, in " + i.unit_en + "."
    ],
    ana: [
      "زي بند واحد في دفتر مخزن: صنف محدد، ووحدة محددة، وسنة. مش رقم عام.",
      "Like a single line in a store ledger: one named item, one named unit, one year. Not a general figure."
    ],
    where: [
      "من صفوف فاوستات لمصر فقط (كود الدولة 59، إيزو EGY). السنوات الناقصة مش موجودة أصلاً في السلسلة، ومفيش أي تقدير أو ملء من البرنامج.",
      "From FAOSTAT rows for Egypt only (area code 59, ISO EGY). Missing years are simply absent from the series; the app fills or estimates nothing."
    ],
    why: [
      "لما تعرف بالظبط اسم البند والعنصر والوحدة، تقدر ترجع للملف الأصلي وتتأكد من الرقم بنفسك.",
      "Once you know the exact item, element and unit, you can go back to the original file and check the number yourself."
    ]
  });
}
