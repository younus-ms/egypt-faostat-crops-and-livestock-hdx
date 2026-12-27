# محاصيل وثروة حيوانية مصر (فاوستات) — Egypt FAOSTAT crops and livestock (HDX)

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** هل زاد إنتاج الحبوب؟ وأين تراجعت الثروة الحيوانية؟
**Questions it answers:** Did grain output rise, and where did livestock numbers fall?


تطبيق واحد، ملف HTML واحد، يعمل بلا إنترنت: كل البيانات مخزّنة داخله، والرسوم مرسومة بـ SVG مكتوب يدوياً، ومفيش أي مكتبة خارجية ولا أي طلب شبكة وقت التشغيل.

A single-file offline app: every number is stored inside the file, all charts are hand-written SVG, and there is no external library and no network request at run time.

---

## عربي

### إيه ده؟
تطبيق بيقرأ بيانات منظمة الأغذية والزراعة للأمم المتحدة (الفاو) لمصر — المحاصيل والثروة الحيوانية والتجارة — من الملفَّين اللي بتنشرهم على مركز بيانات الطوارئ الإنسانية (HDX)، ويعرضهم في شاشات وأرقام وتحليلات مرقّمة، كل رقم فيها مكتوب معاه مؤشره وسنته.

### إزاي تفتحه
دوس دبل كليك على `Egypt-FAO.html`. يفتح في أي متصفح حديث، وبيشتغل من غير إنترنت. اللغة بتتحول من فوق، والاختيار الافتراضي بيتحفظ في المتصفح.

### الشاشات
1. **نظرة عامة** — آخر رقم لكل مؤشر رئيسي، سبع جمل محسوبة، وثلاث رسوم (الحبوب، الإنتاج الحيواني، التجارة الزراعية)، وجدول تغطية.
2. **السلاسل الزمنية** — أي مؤشر من 751 مؤشراً، سنة بسنة، رسم وجدول، والفراغات بتفضل فراغات.
3. **مقارنة البنود** — المصدر لمصر وحدها، فالمقارنة بين البنود (محاصيل ومنتجات) مش بين الدول: نفس العنصر في كل البنود، مع استبعاد البنود الإجمالية عشان ماتتحسبش مرتين.
4. **محاكاة** — آخر رقم مقاس + معدل تختاره = إسقاط، بالمعادلة والأرقام، ومكتوب صريح إنه حساب مش تنبؤ. وفيها حساب بالعكس: إيه المعدل المطلوب للوصول لهدف؟
5. **التحليلات** — 100 تحليل مرقّم في 13 قسماً، كل واحد فيه أرقامه المحسوبة، والمعادلة بأرقامها الحقيقية، والافتراض، والخلاصة بالكلام العادي.
6. **المصادر والمنهج** — الناشر، الترخيص، مسار التنزيل بالكامل، بصمات الملفات (MD5)، الحدود، وإزاي تتحقق بنفسك.

كل شاشة وكل رسم وكل جدول وكل زر فيه «شرح مبسط» مطوي: ما الذي يقيسه، مثال من الحياة، من أين تأتي الأرقام، ولماذا يهم.

### المصدر والترخيص
- الناشر: منظمة الأغذية والزراعة للأمم المتحدة (FAO) — فاوستات.
- المنصة: HDX (مكتب تنسيق الشؤون الإنسانية) — <https://data.humdata.org/dataset/egy-faostat-crops-livestock-production>
- الملفان: `egy_faostat_crops_livestock_products.csv` (26,032 صفاً) و`egy_faostat_trade_crops_livestock.csv` (79,208 صفاً)، لمصر فقط (كود الدولة 59، ISO EGY).
- الترخيص: **CC BY-IGO** (المشاع الإبداعي للمنظمات الحكومية الدولية). الاستخدام التجاري مسموح بنسبة العمل؛ ممنوع تحريف البيانات أو الإيحاء بتأييد الفاو أو الأمم المتحدة لمنتج أو شركة.
- الاقتباس: FAO. 2026. Egypt — Crops and Livestock (FAOSTAT), via HDX (UN OCHA). Accessed 26 December 2026. Licence: CC BY-IGO.
- تاريخ السحب: 26 ديسمبر 2026. بصمتا MD5 مطابقتان لما تعلنه HDX (مكتوبتان في صفحة المصادر جوه التطبيق).

### اللي اتعمل في البيانات (وعشان إيه)
- **مفيش ملء فراغات:** السنة اللي مافيهاش رقم بتفضل ناقصة، والخلايا بتظهر «—».
- **ثلاث خلايا صفر مستحيلة اتشالت:** صفر بين رقمين موجبين في ملف الإنتاج مش قياس. أشهرها بنجر السكر 1978 (10 طن 1977 → 0 → 103,000 طن 1979). القيم الأصلية معروضة في تحليل رقم 53.
- **البنود الإجمالية معلّمة ومنفصلة:** زي «الحبوب، إجمالي» و«اللحوم، إجمالي». البرنامج بيستخدمها كإجمالي منشور، ومابيجمعش بنوداً فرعية مع إجماليها. تحليل 55 بيثبت إن الإجمالي = مجموع المكونات، وتحليل 56 بيوضح إن جمع بنود التجارة كلها بيطلع ضعف الإجمالي الحقيقي.
- **مفيش سكان ولا أسعار في المصدر:** فمفيش «نصيب للفرد» ولا قيمة إنتاج ولا أسعار مزرعة. تحليل 23 بيسمّي الأسئلة اللي المصدر مايقدرش يجيب عليها.

### التحقق قبل التسليم
- `verify.py` سكربت مستقل، مابيشاركش أي كود مع التطبيق: بيقرأ ملفَّي CSV الخام بنفسه، بيعيد حساب 36 رقماً بطريقته، ويقارنهم باللي الصفحة بتطبعه فعلاً في متصفح حقيقي (Chrome headless). كمان بيقارن **كل** القيم المخزّنة داخل HTML (45,143 قيمة) بالملف الخام صفاً بصف.
- النتيجة: **41 فحصاً ناجحاً، صفر فشل**. آخر تشغيل: 26 ديسمبر 2026.
- اختبار ذاتي في المتصفح: بيلف على كل الشاشات وكل التحليلات وكل عنصر تحكم في اللغتين — 168 خطوة، صفر أخطاء JavaScript.
- لقطات حقيقية من المتصفح في مجلد `shots/` (12 صورة: ست شاشات × لغتين).

### الملفات
```
Egypt-FAO.html      التطبيق (ملف واحد، افتحه بدبل كليك)
verify.py           سكربت التحقق المستقل
build.py            بيجمّع التطبيق من الأجزاء
prep.py             بيحوّل ملفَّي CSV إلى snapshot.json
names_ar.py         الأسماء العربية للبنود والعناصر
app.css             التنسيق
shell.html          هيكل الصفحة
js/                 كود التطبيق (12 جزءاً)
data/               الملفان الخام كما اتنزلا من HDX
shots/              لقطات الشاشة
README.md  LOG.md  CODE-GUIDE.md
```

### إعادة البناء والتحقق
```
python3 prep.py      # CSV → snapshot.json
python3 build.py     # snapshot + js + css → Egypt-FAO.html
python3 verify.py    # 41 فحصاً: البيانات + الصفحة في متصفح حقيقي
```

---

## English

### What it is
An offline app for Egypt's crop, livestock and agricultural-trade statistics, built from the two FAOSTAT files that FAO publishes on HDX. Every figure names its indicator and its year.

### How to open
Double-click `Egypt-FAO.html`. It opens in any modern browser and needs no internet. Switch language at the top; the default language is remembered by the browser.

### Screens
1. **Overview** — the latest number for each headline indicator, seven computed sentences, three charts (cereals, livestock, agricultural trade) and a coverage table.
2. **Time series** — any of 751 series, year by year, as chart and table. Gaps stay gaps.
3. **Item comparison** — the source covers Egypt alone, so the comparison runs across items rather than countries: one element across all crops or products, with aggregate items excluded so nothing is counted twice.
4. **Simulation** — the latest measured value plus a rate you choose gives a projection, with the formula and real numbers, labelled as arithmetic rather than a forecast. It also runs backwards: what rate reaches a target?
5. **Analyses** — 100 numbered analyses in 13 sections, each with its computed figures, the formula with real numbers, the assumption, and a plain conclusion.
6. **Sources and method** — publisher, licence, the exact download path, file checksums, limits, and how to check any number yourself.

Every screen, chart, table and control carries a collapsed plain explanation: what it measures, an everyday analogy, where the numbers come from, and why it matters.

### Source and licence
- Publisher: Food and Agriculture Organization of the United Nations (FAO) — FAOSTAT.
- Platform: HDX (UN OCHA) — <https://data.humdata.org/dataset/egy-faostat-crops-livestock-production>
- Files: `egy_faostat_crops_livestock_products.csv` (26,032 rows) and `egy_faostat_trade_crops_livestock.csv` (79,208 rows), Egypt only (area code 59, ISO EGY).
- Licence: **CC BY-IGO** (Creative Commons Attribution for Intergovernmental Organisations). Commercial use is allowed with attribution; misrepresenting the data, or implying FAO or UN endorsement of a product or company, is not.
- Citation: FAO. 2026. Egypt — Crops and Livestock (FAOSTAT), via HDX (UN OCHA). Accessed 26 December 2026. Licence: CC BY-IGO.
- Snapshot downloaded 26 December 2026. The MD5 checksums match those HDX declares (both are printed on the sources screen inside the app).

### What was done to the data, and why
- **No gap filling.** A year with no published number stays absent and shows a dash.
- **Three impossible zeros removed.** A zero between two positive values in the production file is not a measurement. The clearest case is sugar beet 1978 (10 tonnes in 1977 → zero → 103,000 tonnes in 1979). The original values are shown in analysis 53.
- **Aggregates are flagged and kept apart**, such as “Cereals, primary” and “Meat, Total”. The app uses them as published totals and never adds sub-items to their own total. Analysis 55 proves the total equals the sum of its components; analysis 56 shows that adding all trade items gives a multiple of the real total.
- **No population and no prices in the source**, so there are no per-person figures, no producer value and no farm-gate prices. Analysis 23 names the questions this source cannot answer.

### Verification before delivery
- `verify.py` is an independent script sharing no code with the app: it reads the two raw CSV files itself, recomputes 36 figures its own way, and compares them with what the page actually prints in a real browser (headless Chrome). It also compares **every** value embedded in the HTML (45,143 values) against the raw file, row by row.
- Result: **41 checks passed, 0 failed**. Last run 26 December 2026.
- In-browser self-test: walks every screen, analysis and control in both languages — 168 steps, zero JavaScript errors.
- Real browser screenshots in `shots/` (12 images: six screens × two languages).

### Files
```
Egypt-FAO.html      the app (one file, double-click to open)
verify.py           the independent verification script
build.py            assembles the app from its parts
prep.py             turns the two CSVs into snapshot.json
names_ar.py         Arabic names for items and elements
app.css             styling
shell.html          page shell
js/                 app code (12 parts)
data/               the two raw files as downloaded from HDX
shots/              screenshots
README.md  LOG.md  CODE-GUIDE.md
```

### Rebuild and verify
```
python3 prep.py      # CSV → snapshot.json
python3 build.py     # snapshot + js + css → Egypt-FAO.html
python3 verify.py    # 41 checks: the data and the rendered page in a real browser
```

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/Egypt-FAO.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/Egypt-FAO.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
