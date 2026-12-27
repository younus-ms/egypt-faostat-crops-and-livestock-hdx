/* ============================================================================
   Part 2: plain-language explanations (شرح مبسط / Plain explanation)
   Every screen, chart, table and control carries one.
   ========================================================================== */
var EX = {
"screen:overview": {
  what: ["الصفحة دي بتعرض آخر رقم نشرته الفاو لكل مؤشر رئيسي في البيانات، لمصر، في كروت واضحة، وتحتها جدول يقول كل مؤشر من أي سنة لأي سنة وكام سنة ناقصة في النص.",
          "This screen shows the latest number FAO published for each headline indicator for Egypt, in clear cards, followed by a table saying which years each indicator covers and how many years are missing in between."],
  ana: ["زي لوحة عدادات في مخبز: كل عداد له اسم ووحدة قياس، وتحت كل عداد ورقة مكتوب فيها مين أصدر الرقم وامتى. مش رقم واحد مبهم في نص الصفحة.",
        "Like the gauge panel of a bakery: every gauge has a name and a unit, and under each one a label saying who issued the reading and when. Not one mysterious number in the middle of the page."],
  where: ["كل الأرقام من ملفَّي فاوستات المنشورين على HDX (الإنتاج والتجارة) لمصر، ومكتوب تحت كل كارت كود المؤشر والسنة والملف اللي جه منه. تاريخ السحب مكتوب في صفحة المصادر والمنهج.",
            "Every number comes from the two FAOSTAT files published on HDX (production and trade) for Egypt, and each card names the indicator code, the year and the file it came from. The download date is on the sources-and-method screen."],
  why: ["عشان تاخد صورة سريعة عن أكل مصر وزراعتها في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك من الملف الأصلي اللي اتنزل من HDX.",
        "So you get a quick picture of Egypt's food and farming in half a minute, while still being able to check any number yourself against the original file downloaded from HDX."]
},
"screen:series": {
  what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة، من أول سنة نشرتها الفاو لآخر سنة. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
          "This screen shows the indicator you pick year by year, from the first year FAO published to the last. The chart shows the shape; the table shows every year with its number."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من السلسلة المخزّنة كما هي في الملف الأصلي. لو السنة مش موجودة، الخلية تبقى «—» والخط يقف عندها ويكمل بعدها، ومفيش أي ملء.",
            "From the stored series exactly as in the original file. If a year is absent, the cell shows a dash and the line stops there and resumes after it; nothing is filled in."],
  why: ["الاتجاه أهم من رقم سنة واحدة. الرسم بيوريك هل المؤشر بيتحسن بسرعة ولا ببطء، والجدول بيديك الرقم اللي تنقله أو تحسب بيه.",
        "The trend matters more than a single year. The chart shows whether things are improving quickly or slowly, and the table gives you the number to quote or compute with."]
},
"screen:compare": {
  what: ["المصدر ده لمصر وحدها، فمفيش دول تانية نقارن بيها. بدل مقارنة الدول، الشاشة دي بتقارن البنود جوه مصر: نفس العنصر (إنتاج، مساحة، إنتاجية، قيمة تصدير…) في كل المحاصيل أو المنتجات، كل بند بآخر سنة عنده.",
          "This source covers Egypt alone, so there are no other countries to compare with. Instead of a country comparison, this screen compares items inside Egypt: the same element (production, area, yield, export value…) across crops or products, each item at its own latest year."],
  ana: ["زي ما تصفّ محاصيل الحقل جنب بعض على ميزان واحد: كل محصول بآخر قراءة عنده، ومكتوب جنب كل قراءة سنتها. مش مقارنة بين مزارع مختلفة، لكن بين منتجات نفس المزرعة.",
        "Like lining up one farm's crops on a single scale: each crop with its most recent reading, and the year written next to it. Not a comparison between farms, but between the products of the same farm."],
  where: ["من ملف الإنتاج وملف التجارة لمصر. البنود الإجمالية (زي «الحبوب، إجمالي») بتظهر بعلامة منفصلة عشان ماتتحسبش مرتين مع مكوناتها، وتقدر تخفيها بزرار.",
            "From Egypt's production and trade files. Aggregate items (such as “Cereals, primary”) are marked separately so they are never counted twice with their components, and you can hide them with one control."],
  why: ["عشان تعرف إيه أكبر محصول عند مصر وإيه اللي بيكسب قيمة تصدير، بدل ما تشوف رقم واحد لوحده من غير ترتيب.",
        "So you can see which crop is largest and which earns export value, instead of reading one number with no ranking."]
},
"screen:simulate": {
  what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت، لسنين جاية. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط» في كل مكان.",
          "This section takes the latest measured value and applies a rate of change you choose, forward in time. It is not data: it is arithmetic with the formula shown, and it is labelled a projection everywhere."],
  ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة الحالية: الرقم مفيد للتخطيط، لكنه مش وعد — لو السرعة اتغيرت، الوصول يتغير.",
        "Like working out your arrival time if you keep your current speed: useful for planning, but not a promise. If the speed changes, the arrival time changes."],
  where: ["نقطة البداية رقم حقيقي من الملف المنشور (مؤشر وسنة مكتوبين). باقي الأرقام حساب البرنامج من المعدل اللي اخترته، ومفيش أي رقم منها منشور من الفاو.",
            "The starting point is a real number from the published file (indicator and year named). Every later number is this app's arithmetic from the rate you chose; none of them is published by FAO."],
  why: ["عشان تشوف أثر معدل معين: لو التحسن استمر بنفس السرعة، فين نكون بعد عشر سنين؟ ولو ابطأ، إيه الفرق؟",
        "So you can see what a given rate does: if improvement continues at the same speed, where do we land in ten years, and what changes if it slows?"]
},
"screen:analyses": {
  what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من البيانات المخزّنة، ويكتب المعادلة والافتراض والخلاصة بالكلام العادي.",
          "This screen holds the numbered analyses: each one computes its figures from the stored data and writes the formula, the assumption and a plain-language conclusion."],
  ana: ["زي تقرير مفتش زراعي: قياس، ثم شرح إزاي اتقاس، ثم جملة واحدة معناها إيه. مش جدول أرقام من غير تفسير.",
        "Like an agronomist's field note: a measurement, then how it was measured, then one sentence on what it means. Not a table of numbers with no reading."],
  where: ["من نفس اللقطة المخزّنة من ملفات فاوستات. كل تحليل بيسمّي المؤشر والسنة جوه أرقامه.",
            "From the same stored FAOSTAT snapshot. Every analysis names the indicator and the year inside its own figures."],
  why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولهوش. التحليل بيقف عند الوصف، ومابيدّعيش سبب.",
        "So you get not just the number but what it does and does not say. The analyses stop at description and do not claim causes."]
},
"screen:sources": {
  what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها، وإيه حدودها.",
          "This screen states the source exactly: who published the data, under which licence, how the app downloaded it, and what its limits are."],
  ana: ["زي الملصق على شيكارة تقاوي: الصنف، المصدر، والتحذيرات. لو مش عارف المصدر، مش تقدر تعتمد على الرقم.",
        "Like the label on a seed sack: the variety, the source, and the warnings. Without the source, you cannot rely on the number."],
  where: ["فيها كود كل مؤشر كما هو في فاوستات، واسم كل ملف اتنزل من HDX وحجمه وبصمته (MD5)، وتاريخ آخر تحديث للمجموعة، وتاريخ السحب.",
            "It lists each indicator's code as FAOSTAT writes it, the name, size and checksum (MD5) of each file downloaded from HDX, the dataset's last update date, and the download date."],
  why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
        "So anyone can reproduce the same numbers, and know what this app does not answer."]
},
"chart:overview-cereal": {
  what: ["خط لكل محصول حبوب (قمح، ذرة، أرز، شعير، سورجم) بالطن، من 1961 لآخر سنة منشورة. مش إجمالي: كل محصول لوحده.",
          "One line per cereal crop (wheat, maize, rice, barley, sorghum) in tonnes, from 1961 to the latest published year. Not a total: each crop on its own."],
  ana: ["زي ما تقيس محصول كل غيط على حدة كل سنة: الأرقام بتقول مين كبر ومين ثبت، ومش بتجمعهم في رقم واحد يضيع الفروق.",
        "Like measuring each field's harvest separately every year: the numbers say which grew and which stood still, without adding them into one figure that hides the differences."],
  where: ["مؤشر الإنتاج (عنصر 5510، طن) لكل بند حبوب في ملف الإنتاج. الأرقام منشورة، ومفيش أي ملء لسنة ناقصة.",
            "The production element (code 5510, tonnes) for each cereal item in the production file. The numbers are published; no missing year is filled."],
  why: ["عشان تشوف إن القمح والذرة والأرز كبروا مع بعض، وإن الشعير والسورجم مش متحركين بنفس السرعة. السياسة الزراعية بتتعامل مع كل محصول لوحده.",
        "So you see that wheat, maize and rice grew together while barley and sorghum did not move at the same speed. Farm policy treats each crop separately."]
},
"chart:overview-livestock": {
  what: ["خطوط الإنتاج الحيواني: اللحوم كلها، لحوم الدواجن، لبن الأبقار والجاموس، والبيض — كل واحد بوحدته المكتوبة في العنوان.",
          "Livestock output lines: total meat, poultry meat, milk and eggs — each in the unit written in the caption."],
  ana: ["زي ما تتابع أربع عدادات في مزرعة: اللحم واللبن والبيض، كل عداد بوحدته. ماتجمعش لتر لبن مع كيلو لحم في رقم واحد.",
        "Like watching four meters on a farm: meat, milk and eggs, each in its own unit. You never add a litre of milk to a kilo of meat in one figure."],
  where: ["من ملف الإنتاج: «اللحوم، إجمالي»، «لحوم الدواجن»، «الألبان، إجمالي»، «البيض، إجمالي». كلها بنود إجمالية منشورة من الفاو، مش مجاميع حسبها البرنامج.",
            "From the production file: “Meat, Total”, “Meat, Poultry”, “Milk, Total”, “Eggs Primary”. All are totals published by FAO, not sums this app made."],
  why: ["الإنتاج الحيواني هو النصف الثاني من صورة الغذاء في مصر، ومعظم نموه جاي من الدواجن والألبان — وده اللي بيحدد الطلب على أعلاف مستوردة.",
        "Livestock is the other half of Egypt's food picture, and most of its growth comes from poultry and milk, which drives the demand for imported feed."]
},
"chart:overview-trade": {
  what: ["قيمة الواردات والصادرات الزراعية (المنتجات الزراعية والحيوانية) بألف دولار، من 1961 لآخر سنة، على خطين. الفرق بينهم هو الميزان التجاري الزراعي.",
          "The value of agricultural imports and exports (crops and livestock products) in thousand USD, from 1961 to the latest year, on two lines. The gap between them is the agricultural trade balance."],
  ana: ["زي ما تتابع دخل ومصروف محل: الخطين بيوروك الاتجاه، والمسافة بينهم بتوريك هل المحل بيكسب ولا بيخسر.",
        "Like tracking a shop's income and spending: the two lines show the direction, and the distance between them shows whether the shop is gaining or losing."],
  where: ["بند «المنتجات الزراعية والحيوانية» من ملف التجارة، عنصري قيمة الواردات وقيمة الصادرات (ألف دولار). بند إجمالي منشور من الفاو، مش مجموع بنود.",
            "The “Crops and livestock products” item from the trade file, import value and export value elements (thousand USD). A total published by FAO, not a sum of items."],
  why: ["لأن الفرق بين الخطين هو اللي بيحدد ضغط العملة: مصر بتستورد أغذية بأكثر مما بتصدر، والفرق بيتغطى من مصادر تانية.",
        "Because the gap between the lines is what pressures the currency: Egypt imports more food value than it exports, and the difference is covered from elsewhere."]
},
"chart:series": {
  what: ["خط واحد للمؤشر المختار، سنة بسنة. لو سنة ناقصة، الخط بيقف عندها ويكمل بعدها من غير ما يوصّل النقطتين.",
          "One line for the chosen indicator, year by year. If a year is missing, the line stops there and resumes after it without joining the two points."],
  ana: ["زي صورة فيها جزء مقطوع: بنشوف الجزء الموجود، وبنسيب الفراغ فاضي بدل ما نلوّن عليه.",
        "Like a photo with a torn strip: you see what exists, and you leave the gap empty instead of painting over it."],
  where: ["البيانات المخزّنة من الملف الأصلي. الفراغ معناه «مفيش رقم في الملف»، ومش معناه صفر.",
            "The stored data from the original file. A gap means “no number in the file”, not zero."],
  why: ["عشان ماتقارنش نقطتين بينهم فراغ كبير كأنهم متصلين، وتعرف بالظبط أي سنين فيها دليل وأي سنين مافيهاش.",
        "So you do not read two points across a big gap as if they were connected, and you know exactly which years have evidence and which do not."]
},
"chart:compare": {
  what: ["أعمدة أفقية: طول العمود هو قيمة العنصر للبند، وكل عمود مكتوب جنبه الرقم وسنته.",
          "Horizontal bars: the bar length is the item's value for that element, and each bar is labelled with its number and year."],
  ana: ["زي ما تصفّ مساطر جنب بعض على حيطة واحدة، كل واحدة بعلامة عند آخر قياس ليها.",
        "Like lining rulers up on one wall, each with a mark at its most recent measurement."],
  where: ["ملف الإنتاج أو ملف التجارة، عنصر واحد لكل البنود، وآخر سنة متاحة لكل بند على حدة.",
            "The production or trade file, one element for all items, each item at its own latest available year."],
  why: ["المقارنة البصرية أسرع من جدول، بشرط إنك تفضل شايف سنة كل عمود وإن البنود الإجمالية مش داخلة مع مكوناتها.",
        "Visual comparison is faster than a table, provided you keep seeing each bar's year and aggregate items are not mixed in with their components."]
},
"chart:sim": {
  what: ["الجزء المتصل هو التاريخ المقاس، والجزء المتقطع هو الإسقاط المحسوب من المعدل اللي اخترته.",
          "The solid part is measured history; the dashed part is the projection computed from the rate you chose."],
  ana: ["زي خط الرسم على الأرض: الجزء اللي اتخط فعلاً بلون، والجزء اللي متوقع تكملة بخط متقطع — لو المشية اتغيرت، التكملة تتغير.",
        "Like a line drawn on the floor: the part already walked is solid, the expected continuation is dashed. If the pace changes, the continuation changes."],
  where: ["نقطة البداية رقم منشور؛ كل ما بعدها حساب البرنامج.",
            "The starting point is a published number; everything after it is this app's arithmetic."],
  why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتوقع، من غير ما تحتاج تقرا الأرقام.",
        "So your eye separates what was measured from what was projected without reading the numbers."]
},
"chart:share": {
  what: ["أعمدة متراكمة بنسبة مئوية: كل عمود سنة، وكل قطعة فيه نصيب منتج أو مجموعة من الإجمالي في نفس السنة. مجموع القطع 100% لكل سنة.",
          "Stacked percentage bars: each column is a year and each segment is one product's or group's share of the total in that year. The segments add to 100% for each year."],
  ana: ["زي فاتورة مشتريات متقسمة بشرائح: الشريحة بتوريك نصيب كل صنف من الفاتورة، مش قيمته بالجنيه.",
        "Like a shopping bill split into slices: the slice shows each item's share of the bill, not its value in money."],
  where: ["محسوب من أرقام منشورة لنفس السنة: نصيب كل بند = قيمته ÷ مجموع البنود المكوّنة × 100. البنود الإجمالية مستبعدة من الحساب.",
            "Computed from published numbers for the same year: each item's share = its value ÷ the sum of its component items × 100. Aggregate items are excluded from the sum."],
  why: ["القيمة المطلقة بتكبر مع الوقت، فمش سهلة تقارن سنة قديمة بسنة جديدة. النسبة بتوريك تغيّر التركيبة نفسها.",
        "Absolute values grow over time, which makes old and new years hard to compare. The share shows the change in composition itself."]
},
"table:coverage": {
  what: ["جدول بيقول لكل مؤشر: أول سنة، آخر سنة، عدد السنوات اللي فيها رقم، وعدد السنوات الناقصة في النص.",
          "A table that says, for each indicator: the first year, the last year, how many years carry a number, and how many years are missing in between."],
  ana: ["زي كشف حضور: مش بس درجات، لكن كام حصة اتسجلت وكام حصة فاضية.",
        "Like an attendance sheet: not only the marks, but how many sessions were recorded and how many are blank."],
  where: ["محسوب من اللقطة المخزّنة نفسها، مؤشر بمؤشر، لمصر.",
            "Computed from the stored snapshot itself, indicator by indicator, for Egypt."],
  why: ["عشان تعرف قبل ما تبني على مؤشر: بياناته كاملة ولا فيها فراغات؟",
        "So you know before relying on an indicator whether its data is complete or has holes."]
},
"table:series": {
  what: ["كل صف سنة، والخلية فيها الرقم أو «—» لو مفيش رقم منشور.",
          "Each row is a year, and the cell holds the number or a dash when none was published."],
  ana: ["زي جدول مباريات: التقاطع بين السنة والعمود بيقول النتيجة، ولو مفيش ماتش بتلاقي شرطة.",
        "Like a fixture table: the crossing of year and column gives the result, and a missing match leaves a dash."],
  where: ["اللقطة المخزّنة بلا تعديل.",
            "The stored snapshot, unmodified."],
  why: ["عشان تنقل رقم محدد بدقته، وتعرف إذا كانت السنة اللي بتتكلم عنها موجودة أصلاً.",
        "So you can quote a specific number precisely, and know whether the year you are talking about exists at all."]
},
"table:compare": {
  what: ["لكل بند: القيمة، السنة، وعدد السنوات المتاحة، والفرق عن أعلى وأقل بند في نفس العنصر.",
          "For each item: the value, the year, how many years are available, and the gap to the highest and lowest item on the same element."],
  ana: ["زي ترتيب في مسابقة مع توضيح إن كل متسابق جاب نتيجته في سنة مختلفة.",
        "Like a race ranking that notes each runner's result came from a different year."],
  where: ["ملف الإنتاج أو التجارة، وكل رقم بسنتنه.",
            "The production or trade file, and every number with its year."],
  why: ["عشان المقارنة تبقى عادلة وواضحة: مين أعلى، بكم، وسنة كام.",
        "So the comparison is fair and clear: who is higher, by how much, and in which year."]
},
"ctl:lang": {
  what: ["زرار بيغيّر لغة العرض بين العربي والإنجليزي، والقائمة اللي جنبه بتحدد اللغة اللي البرنامج يفتح بيها في المرة الجاية.",
          "A button that switches the display language between Arabic and English, and the list beside it sets the language the app opens with next time."],
  ana: ["زي ما تختار لغة القائمة في التلفزيون: التغيير فوري، والاختيار بيفضل محفوظ.",
        "Like choosing the menu language on a TV: the change is instant and the choice is remembered."],
  where: ["إعداد محلي على جهازك، محفوظ في المتصفح، ومش بيتبعت لأي مكان.",
            "A local setting on your device, stored by the browser, not sent anywhere."],
  why: ["عشان تفتح البرنامج باللغة اللي تريحك، وتغيّرها في أي لحظة من غير ما تفقد مكانك.",
        "So you can open the app in the language you prefer and switch at any moment without losing your place."]
},
"ctl:indicator": {
  what: ["قائمة فيها المؤشرات المتاحة، بتسميتها ووحدتها. كل مؤشر هو بند واحد وعنصر واحد من الملف الأصلي.",
          "A list of the available indicators with their names and units. Each indicator is one item and one element from the original file."],
  ana: ["زي اختيار القناة: كل قناة محتوى مختلف، لكن نفس الشاشة.",
        "Like changing the channel: different content, same screen."],
  where: ["أسماء البنود من فاوستات، ومترجمة هنا للعربي. الوحدة هي اللي بيستخدمها الملف بالحرف.",
            "Item names come from FAOSTAT and are translated here into Arabic. The unit is the one the file uses literally."],
  why: ["عشان تتنقل بين المؤشرات بسرعة وتقارن بينهم على نفس الشكل.",
        "So you can move between indicators quickly and compare them in the same layout."]
},
"ctl:group": {
  what: ["أزرار بتحدد مجموعة البنود اللي تظهر في المقارنة: حبوب، خضراوات، فواكه، حيوانات، لحوم، ألبان، تجارة…",
          "Buttons that pick the item group shown in the comparison: cereals, vegetables, fruit, livestock, meat, dairy, trade…"],
  ana: ["زي ما تفتح درج واحد في الدولاب بدل ما تفرغ الدولاب كله على السرير.",
        "Like opening one drawer in a wardrobe instead of emptying the whole wardrobe onto the bed."],
  where: ["التقسيم جزء من البرنامج، مستند على تصنيف فاوستات للبنود. الأرقام نفسها مش متغيرة.",
            "The grouping is part of the app, based on FAOSTAT's own item classification. The numbers themselves are untouched."],
  why: ["عشان ماتقارنش قطن بفراولة، وتشوف المجموعة اللي تهمك لوحدها.",
        "So you are not comparing cotton with strawberries, and you see only the group you care about."]
},
"ctl:agg": {
  what: ["زرار بيخفي أو يظهر البنود الإجمالية اللي الفاو بتنشرها (زي «الحبوب، إجمالي» و«اللحوم، إجمالي»).",
          "A control that hides or shows the aggregate items FAO publishes (such as “Cereals, primary” and “Meat, Total”)."],
  ana: ["زي ما تفصل «الفاتورة كلها» عن سطورها: الاتنين صح، لكن لو جمعتهم مع بعض هتحسب الحاجة مرتين.",
        "Like separating “the whole bill” from its lines: both are correct, but adding them together counts the same thing twice."],
  where: ["قائمة البنود الإجمالية مكتوبة في البرنامج من تصنيف فاوستات، وكل بند إجمالي معلّم بعلامة.",
            "The list of aggregate items is written into the app from FAOSTAT's classification, and every aggregate is flagged."],
  why: ["عشان الترتيب مايبقاش فيه بند إجمالي فوق مكوناته، وده أشهر خطأ في التعامل مع بيانات فاوستات.",
        "So the ranking never puts an aggregate above its own components, which is the most common mistake made with FAOSTAT data."]
},
"ctl:year": {
  what: ["قائمة بتحدد سنة المقارنة، أو «آخر سنة متاحة» لكل بند على حدة.",
          "A list that sets the comparison year, or “each item's latest available year”."],
  ana: ["زي ما تختار يوم واحد تصوّر فيه كل حاجة، بدل ما كل صنف يتصور في يوم مختلف.",
        "Like choosing one day to photograph everything, instead of each item being photographed on a different day."],
  where: ["السنوات المتاحة هي السنوات المنشورة فعلاً في الملف؛ البرنامج مايخترعش سنة.",
            "The available years are the years actually published in the file; the app invents no year."],
  why: ["لما تحتاج مقارنة عادلة في نفس السنة، اختار السنة. ولما تحتاج أحدث رقم لكل بند، سيبها على «آخر سنة متاحة».",
        "When you need a fair same-year comparison, pick the year. When you need each item's newest number, leave it on “latest available”."]
},
"ctl:export": {
  what: ["زرار بيحمّل البيانات اللي على الشاشة كملف CSV يفتح في Excel، بكل رقم وسنته ووحدته.",
          "A button that downloads the data on screen as a CSV file that opens in Excel, with every number, its year and its unit."],
  ana: ["زي ما تصوّر الصفحة، لكن بدل صورة بتاخد الجدول نفسه قابل للتعديل.",
        "Like taking a photo of the page, except you get the table itself, editable."],
  where: ["من نفس اللقطة المخزّنة، بدون أي تعديل. الملف بيتنزل على جهازك.",
            "From the same stored snapshot, unadjusted. The file downloads to your device."],
  why: ["عشان تكمل شغلك في Excel أو تبعت الأرقام لحد يتحقق منها.",
        "So you can continue in Excel or send the numbers to someone to check."]
},
"ctl:anaq": {
  what: ["خانة بحث بتفلتر التحليلات المرقّمة بالكلمة أو بالرقم. الكتابة بالعربي أو الإنجليزي الاتنين بيشتغلوا.",
          "A search box that filters the numbered analyses by word or by number. Arabic and English both work."],
  ana: ["زي فهرس كتاب: بتدوّر على كلمة، بتلاقي الصفحة، من غير ما تقلب الكتاب كله.",
        "Like a book index: you look up a word, you find the page, without flipping through the whole book."],
  where: ["بتدوّر في عناوين التحليلات ووصفها وأكواد مؤشراتها، مش في الأرقام.",
            "It searches the analyses' titles, subtitles and indicator codes, not the numbers."],
  why: ["عشان توصل لتحليل معين في ثانية وسط عشرات التحليلات.",
        "So you reach one specific analysis in a second among dozens."]
},
"method:source": {
  what: ["المصدر هو ملفَّا فاوستات لمصر المنشوران على مركز بيانات الطوارئ الإنسانية (HDX) التابع لمكتب تنسيق الشؤون الإنسانية: ملف الإنتاج وملف التجارة، بصيغة CSV.",
          "The source is the two Egypt FAOSTAT files published on the UN OCHA Humanitarian Data Exchange (HDX): the production file and the trade file, in CSV."],
  ana: ["زي ما تاخد القمح من الصومعة نفسها بدل ما تشتريه من كيس في السوق: نفس الحبة، وأقرب للمصدر.",
        "Like taking wheat from the silo itself instead of buying a bag in the market: same grain, closer to the source."],
  where: ["اسم كل ملف وحجمه وبصمته (MD5) وتاريخ آخر تحديث للمجموعة مكتوبين في صفحة المصادر، وتاريخ السحب محفوظ داخل الملف.",
            "Each file's name, size and checksum (MD5) and the dataset's last-update date are written on the sources screen, and the download date is stored inside the file."],
  why: ["عشان أي حد يعيد نفس الأرقام بنفسه في أي وقت، من نفس الملفات المفتوحة.",
        "So anyone can reproduce the same numbers at any time from the same open files."]
},
"method:limits": {
  what: ["حدود الاستخدام: بعض الأرقام تقديرات، وفيه سنوات ناقصة، وفيه بند إجمالي جانب مكوناته، وفيه خلية صفر مستحيلة اتشالت وبقت فراغ، وفيه سؤال مش ممكن الإجابة عليه من هذا المصدر (زي نصيب الفرد، لأن مفيش بيانات سكان).",
          "The limits: some numbers are estimates, some years are missing, aggregate items sit beside their components, one impossible zero cell was removed and left a gap, and some questions cannot be answered from this source at all (such as per-person figures, because it carries no population data)."],
  ana: ["زي خريطة الطريق: بتوصلك، لكنها مش صورة فضائية لكل حجر. ومكتوب على الخريطة إيه اللي مش مرسوم.",
        "Like a road map: it gets you there, but it is not a satellite photo of every stone. And the map says what is not drawn."],
  where: ["كل مؤشر مكتوب جنبه اسمه الرسمي وكوده والملف اللي جه منه، وعلامات الجودة (A/E/I/X) معروضة في تحليل منفصل.",
            "Each indicator is listed with its official name, code and source file, and the quality flags (A/E/I/X) are shown in a separate analysis."],
  why: ["عشان ماتبنيش قرار كبير على رقم تقديري كأنه إحصاء دقيق، وتعرف الفرق بين «اتقاس» و«اتقدّر».",
        "So you do not build a big decision on an estimate as if it were an exact count, and you know the difference between measured and estimated."]
},
"method:licence": {
  what: ["الترخيص اللي بتعلنه HDX للمجموعة: CC BY-IGO، وهو ترخيص المشاع الإبداعي المخصص للمنظمات الحكومية الدولية، ومعاه شرط نسب العمل للمصدر.",
          "The licence HDX declares for the dataset: CC BY-IGO, the Creative Commons licence written for intergovernmental organisations, with a requirement to attribute the source."],
  ana: ["زي رخصة استخدام أرض: تقدر تزرع فيها وتعطي المحصول لحد تاني، بشرط تسمّي صاحب الأرض وماتقولش إنه وافق على خطتك.",
        "Like a land-use permit: you may farm it and pass the harvest on, provided you name the landowner and do not claim they approved your plan."],
  where: ["نص الترخيص ورابطه منقولة في صفحة المصادر، والاقتباس المطلوب مكتوب بالصيغة اللي تطلبها المنظمات الحكومية الدولية.",
            "The licence text and its link are reproduced on the sources screen, and the required citation is written in the form intergovernmental organisations ask for."],
  why: ["عشان تعرف بالظبط إيه المسموح وإيه الممنوع قبل ما تستخدم الأرقام في شغل أو منتج.",
        "So you know exactly what is allowed and what is not before using the numbers in work or a product."]
},
"method:formula": {
  what: ["كل معادلة مستخدمة مكتوبة نصاً تحت التحليل اللي بيستخدمها، بنفس الرموز والأرقام الحقيقية.",
          "Every formula used is written out under the analysis that uses it, with the same symbols and the real numbers."],
  ana: ["زي وصفة طبخ مكتوبة: تقدر تعيدها بنفسك وتشوف النتيجة.",
        "Like a written recipe: you can repeat it yourself and see the result."],
  where: ["المعادلات مكتوبة في البرنامج، وبتشتغل على الأرقام المخزّنة فقط.",
            "The formulas live in the app and operate only on the stored numbers."],
  why: ["عشان ماتكونش مضطر تثق في رقم من غير ما تعرف إزاي اتولد.",
        "So you never have to trust a number without knowing how it was produced."]
},
"method:flags": {
  what: ["علامة الجودة على كل قيمة: A رقم رسمي أبلغت به الدولة، E تقدير من الفاو، I مستنبط من بيانات جهة مستوردة، X من مصدر دولي خارجي، M ناقص.",
          "The quality flag on every value: A an official figure reported by the country, E an FAO estimate, I imputed from a receiving agency's data, X from an external international source, M missing."],
  ana: ["زي ما تكتب على كل معلومة في دفتر: «سمعتها من صاحبها» ولا «حسبتها بنفسي» ولا «حد قاللي». المصدر بيغير درجة الثقة.",
        "Like noting beside every entry in a notebook: “heard it from the owner”, “worked it out myself”, or “someone told me”. The source changes how much you trust it."],
  where: ["العمود Flag في الملف الأصلي، منقول كما هو. البرنامج بيعرض توزيعه ومش بيعدّل قيمته.",
            "The Flag column in the original file, carried over as it is. The app shows its distribution and never changes its value."],
  why: ["لأن رقم رسمي ورقم مستنبط مش نفس الوزن في القرار، والفرق بينهم بيظهر في التحليلات اللي بتستخدمهم.",
        "Because an official figure and an imputed one do not carry the same weight in a decision, and the difference shows in the analyses that use them."]
}
};
