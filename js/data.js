/* محتوى أكاديمية خطوة: كل الدروس والأسئلة مكتوبة هنا */
window.COURSES = [
{
 id:"html", title:"أساسيات HTML", level:"مبتدئ", color:"#e4572e", icon:"code",
 summary:"تتعلم تبني هيكل صفحة ويب صح من الصفر: العناوين والنصوص والروابط والصور والقوائم والجداول والنماذج.",
 outcomes:["تكتب صفحة HTML كاملة بهيكل سليم","تستخدم العناصر الدلالية بدل div في كل حتة","تبني نموذج تسجيل بسيط وسهل الاستخدام"],
 lessons:[
 {t:"إيه هو HTML وإزاي الصفحة بتتكوّن؟", min:6, body:[
  ["p","HTML هي لغة وصف الصفحة. مش لغة برمجة، هي بتقول للمتصفح إيه المحتوى: ده عنوان، ده فقرة، ده رابط، ده صورة. الشكل بييجي بعد كده من CSS، والتفاعل من JavaScript."],
  ["h","هيكل أي صفحة"],
  ["code","<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>صفحتي الأولى</title>\n</head>\n<body>\n  <h1>أهلاً بيك</h1>\n  <p>دي أول صفحة أعملها.</p>\n</body>\n</html>"],
  ["ul",["<code>lang=\"ar\"</code> و <code>dir=\"rtl\"</code> بيخلّوا الصفحة تتقرأ من اليمين لليسار.","<code>head</code> فيه معلومات عن الصفحة (العنوان والترميز)، ومبتتعرضش.","<code>body</code> هو كل اللي بيظهر للمستخدم."]],
  ["note","احفظ الملف بامتداد .html وافتحه في المتصفح. مش محتاج أي برنامج غير محرر نصوص بسيط."]
 ]},
 {t:"النصوص والروابط والصور", min:8, body:[
  ["p","أغلب المحتوى نص. HTML بيدّيك عناوين من <code>h1</code> لحد <code>h6</code>، وفقرات بـ <code>p</code>. استخدم h1 مرة واحدة بس في الصفحة، وبعدها رتّب العناوين بالتدريج."],
  ["code","<h1>رحلة تعلم الويب</h1>\n<h2>ليه الويب؟</h2>\n<p>الويب بيخليك تنشر شغلك لأي حد في العالم <strong>بمجرد رابط</strong>.</p>"],
  ["h","الروابط"],
  ["code","<a href=\"courses.html\">كل الكورسات</a>\n<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\">MDN</a>"],
  ["p","لما تفتح الرابط في تبويب جديد بـ <code>target=\"_blank\"</code> ضيف <code>rel=\"noopener\"</code> للأمان."],
  ["h","الصور"],
  ["code","<img src=\"cafe.jpg\" alt=\"طاولات خشب في كافيه\" width=\"600\" height=\"400\">"],
  ["note","خاصية <code>alt</code> مش اختيارية: بتوصف الصورة لقارئ الشاشة، وبتظهر لو الصورة ماتحمّلتش."]
 ]},
 {t:"القوائم والجداول", min:8, body:[
  ["p","القوائم بتنظّم المعلومات. عندنا قائمة مرتبة <code>ol</code> وغير مرتبة <code>ul</code>، وكل عنصر جواها <code>li</code>."],
  ["code","<ol>\n  <li>افتح المحرر</li>\n  <li>اكتب الكود</li>\n  <li>افتح الملف في المتصفح</li>\n</ol>"],
  ["h","الجداول"],
  ["p","استخدم الجدول للبيانات فعلاً، مش لتظبيط شكل الصفحة. ضيف <code>thead</code> و <code>tbody</code> وخلايا العناوين بـ <code>th</code>."],
  ["code","<table>\n  <thead>\n    <tr><th>المشروب</th><th>السعر</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>قهوة تركي</td><td>40</td></tr>\n    <tr><td>كابتشينو</td><td>65</td></tr>\n  </tbody>\n</table>"]
 ]},
 {t:"النماذج (Forms)", min:10, body:[
  ["p","النموذج هو الطريقة اللي المستخدم بيبعتلك بيها بيانات. كل حقل لازم يكون ليه <code>label</code> مربوط بيه، عشان الضغط على النص يفعّل الحقل وعشان قارئ الشاشة."],
  ["code","<form>\n  <label for=\"name\">الاسم</label>\n  <input id=\"name\" name=\"name\" required>\n\n  <label for=\"email\">الإيميل</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n\n  <label for=\"level\">مستواك</label>\n  <select id=\"level\" name=\"level\">\n    <option>مبتدئ</option>\n    <option>متوسط</option>\n  </select>\n\n  <button type=\"submit\">إرسال</button>\n</form>"],
  ["ul",["<code>type=\"email\"</code> بيتأكد إن الشكل صحيح من غير JavaScript.","<code>required</code> بيمنع إرسال حقل فاضي.","<code>name</code> هو اسم البيانات اللي بتوصل للسيرفر."]],
  ["note","لو خلصت الدرس ده، جاوب على اختبار الكورس تثبّت المعلومة."]
 ]}
 ],
 quiz:[
  {q:"أي عنصر فيه المحتوى اللي بيظهر للمستخدم في الصفحة؟", o:["head","body","title","meta"], a:1, e:"body فيه كل المحتوى المرئي. head فيه معلومات الصفحة."},
  {q:"إيه فايدة خاصية alt في الصورة؟", o:["تغيّر حجم الصورة","تخلّي الصورة أسرع","توصف الصورة لقارئ الشاشة وتظهر لو ماتحمّلتش","تحط إطار حوالين الصورة"], a:2, e:"alt نص بديل مهم لإمكانية الوصول وللحالات اللي الصورة بتفشل فيها."},
  {q:"أنسب عنصر لعنوان الصفحة الرئيسي؟", o:["<h1>","<p>","<h6>","<title> جوه body"], a:0, e:"h1 هو العنوان الأهم، ويُستخدم مرة واحدة في الصفحة."},
  {q:"إزاي تربط label بحقل input؟", o:["بنفس اللون","بخاصية for في label تساوي id الحقل","بوضعهم جنب بعض بس","بخاصية name"], a:1, e:"for في label لازم تساوي id الحقل."},
  {q:"إيه نوع الحقل المناسب لإدخال إيميل مع تحقق تلقائي؟", o:["type=\"text\"","type=\"mail\"","type=\"email\"","type=\"address\""], a:2, e:"type=\"email\" بيتحقق من شكل الإيميل ويفتح كيبورد مناسب في الموبايل."}
 ]
},
{
 id:"css", title:"CSS: تصميم الصفحات", level:"مبتدئ إلى متوسط", color:"#0f8b8d", icon:"palette",
 summary:"تخلّي صفحتك حلوة ومنظمة: الألوان والخطوط وصندوق العنصر وFlexbox والتجاوب مع الموبايل.",
 outcomes:["تكتب قواعد CSS وتفهم الأولوية بين الاختيارات","تتحكم في المسافات بنموذج الصندوق","تعمل تخطيط مرن يشتغل على الموبايل والشاشات الكبيرة"],
 lessons:[
 {t:"الاختيارات والألوان", min:8, body:[
  ["p","قاعدة CSS بتتكون من <strong>اختيار</strong> (مين العنصر) و<strong>خصائص</strong> (عايزينه يبقى شكله إيه)."],
  ["code","h1 {\n  color: #0f8b8d;\n  font-size: 2rem;\n}\n\n.card {\n  background: #ffffff;\n  border-radius: 12px;\n}\n\n#hero p {\n  line-height: 1.8;\n}"],
  ["ul",["الاختيار بالنوع: <code>h1</code>","الاختيار بالكلاس: <code>.card</code> (الأشهر والأفضل)","الاختيار بالمعرّف: <code>#hero</code> (للحالات الخاصة)"]],
  ["h","متغيرات CSS"],
  ["p","بدل ما تكرر نفس اللون في 20 مكان، عرّفه مرة واحدة:"],
  ["code",":root {\n  --brand: #0f8b8d;\n}\na { color: var(--brand); }"],
  ["note","لو قاعدتين اتعارضوا، الأكثر تخصيصاً بيكسب، ولو تساووا فالأحدث في الملف."]
 ]},
 {t:"نموذج الصندوق (Box Model)", min:9, body:[
  ["p","كل عنصر في الصفحة صندوق، وله أربع طبقات من جوه لبرة: المحتوى، ثم <code>padding</code> (حشو)، ثم <code>border</code> (حد)، ثم <code>margin</code> (مسافة خارجية)."],
  ["code","* { box-sizing: border-box; }\n\n.card {\n  width: 300px;\n  padding: 20px;\n  border: 1px solid #ddd;\n  margin: 16px;\n}"],
  ["p","مع <code>box-sizing: border-box</code> العرض 300px بيشمل الحشو والحد، فحساباتك بتبقى أسهل بكتير. ابدأ بيها في أي مشروع."],
  ["note","استخدم وحدة <code>rem</code> للمسافات والخطوط عشان تتكبّر وتصغر مع إعدادات المستخدم."]
 ]},
 {t:"Flexbox: ترتيب العناصر", min:10, body:[
  ["p","Flexbox بيرتب العناصر في صف أو عمود ويوزّع المسافات بينهم. بتطبق <code>display:flex</code> على الأب."],
  ["code",".nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}"],
  ["ul",["<code>justify-content</code> بيوزّع العناصر على المحور الرئيسي.","<code>align-items</code> بيظبطهم على المحور العمودي.","<code>gap</code> مسافة ثابتة بين العناصر من غير margin.","<code>flex-wrap: wrap</code> بينزّل العناصر لسطر جديد لما المكان يضيق."]],
  ["code",".cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.cards > * { flex: 1 1 240px; }"],
  ["note","في صفحة RTL الاتجاه بيتعكس تلقائياً: أول عنصر بيبقى على اليمين."]
 ]},
 {t:"التجاوب مع الموبايل", min:9, body:[
  ["p","أغلب زوّارك على الموبايل. اكتب التصميم للموبايل الأول، وبعدين وسّعه للشاشات الكبيرة بـ media queries."],
  ["code","<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"],
  ["code",".grid { display: grid; gap: 16px; }\n\n@media (min-width: 720px) {\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}\n@media (min-width: 1024px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}"],
  ["ul",["من غير وسم viewport الموبايل بيعرض الصفحة كأنها شاشة كمبيوتر مصغرة.","الصور: <code>max-width:100%; height:auto</code>.","جرّب الموقع بتصغير نافذة المتصفح قبل ما تنشره."]]
 ]}
 ],
 quiz:[
  {q:"أي اختيار هو الأفضل عادةً لتنسيق مكوّن قابل لإعادة الاستخدام؟", o:["الاختيار بالمعرّف #id","الاختيار بالكلاس .class","الاختيار بالنوع فقط","الاختيار بـ !important"], a:1, e:"الكلاس مرن وقابل لإعادة الاستخدام ومش بيعمل تعارض أولوية كبير."},
  {q:"إيه ترتيب طبقات الصندوق من الداخل للخارج؟", o:["margin ثم border ثم padding ثم المحتوى","المحتوى ثم padding ثم border ثم margin","المحتوى ثم margin ثم padding ثم border","border ثم المحتوى ثم margin ثم padding"], a:1, e:"المحتوى، ثم الحشو، ثم الحد، ثم المسافة الخارجية."},
  {q:"إيه اللي بيعمله box-sizing: border-box؟", o:["يشيل الحدود","يخلّي العرض يشمل الحشو والحد","يخفي العنصر","يعمل ظل للعنصر"], a:1, e:"العرض المحدد بيشمل padding و border، فالحساب أسهل."},
  {q:"أنهي خاصية بتحط مسافة ثابتة بين عناصر Flexbox؟", o:["gap","spacing","flex-space","margin-all"], a:0, e:"gap بتحط مسافة بين العناصر من غير الحاجة لـ margin."},
  {q:"ليه نضيف وسم viewport في head؟", o:["لتحسين ترتيب الصفحة في جوجل","عشان الصفحة تتعرض بعرض الجهاز الحقيقي على الموبايل","لتغيير اللون","لتفعيل JavaScript"], a:1, e:"من غيره الموبايل بيعرض الصفحة بعرض افتراضي كبير ويصغّرها."}
 ]
},
{
 id:"js", title:"JavaScript من الصفر", level:"متوسط", color:"#c9a227", icon:"bolt",
 summary:"تضيف تفاعل حقيقي لصفحتك: المتغيرات والدوال والمصفوفات والحلقات، وتتعامل مع عناصر الصفحة والأحداث.",
 outcomes:["تكتب منطق برمجي بالمتغيرات والشروط والدوال","تتعامل مع المصفوفات والحلقات","تغيّر محتوى الصفحة وتستجيب لضغطات المستخدم"],
 lessons:[
 {t:"المتغيرات وأنواع البيانات", min:8, body:[
  ["p","المتغير صندوق بيحفظ قيمة باسم. في JavaScript الحديثة بنستخدم <code>const</code> للقيم اللي مبتتغيرش، و<code>let</code> للقيم اللي هتتغير. ابعد عن <code>var</code>."],
  ["code","const name = \"منى\";\nlet score = 0;\nscore = score + 10;\n\nconsole.log(`${name} جابت ${score} نقطة`);"],
  ["ul",["نص: <code>\"أهلاً\"</code>","رقم: <code>42</code> أو <code>3.14</code>","منطقي: <code>true</code> و <code>false</code>","لا شيء: <code>null</code> و <code>undefined</code>"]],
  ["note","علامة ` (backtick) بتسمحلك تدمج متغيرات جوه النص بـ ${ }."]
 ]},
 {t:"الشروط والدوال", min:9, body:[
  ["p","الشرط بيخلّي الكود ياخد قرار. والدالة بتجمّع كود تقدر تستدعيه أكتر من مرة."],
  ["code","function grade(score) {\n  if (score >= 90) return \"ممتاز\";\n  if (score >= 70) return \"جيد\";\n  return \"محتاج مراجعة\";\n}\n\nconsole.log(grade(85)); // جيد"],
  ["p","وفي صيغة أقصر اسمها الدالة السهمية:"],
  ["code","const double = (n) => n * 2;\nconsole.log(double(4)); // 8"],
  ["ul",["استخدم <code>===</code> للمقارنة بدل <code>==</code>.","خلّي الدالة تعمل حاجة واحدة وتسمّيها باسم يوضحها."]]
 ]},
 {t:"المصفوفات والحلقات", min:10, body:[
  ["p","المصفوفة قائمة مرتبة من القيم، والعد فيها بيبدأ من صفر."],
  ["code","const drinks = [\"قهوة\", \"شاي\", \"كابتشينو\"];\nconsole.log(drinks[0]);      // قهوة\nconsole.log(drinks.length);  // 3\ndrinks.push(\"لاتيه\");"],
  ["h","التكرار على القيم"],
  ["code","for (const d of drinks) {\n  console.log(d);\n}\n\nconst prices = [40, 65, 75];\nconst withTax = prices.map(p => p * 1.14);\nconst cheap = prices.filter(p => p < 70);"],
  ["note","<code>map</code> بترجّع مصفوفة جديدة بعد تحويل كل عنصر، و<code>filter</code> بترجّع العناصر اللي حققت الشرط."]
 ]},
 {t:"التعامل مع الصفحة (DOM) والأحداث", min:12, body:[
  ["p","DOM هو تمثيل الصفحة اللي JavaScript بتقدر تقرأه وتغيّره. بتختار عنصر، وبتسمع لحدث زي الضغط، وبتعدّل."],
  ["code","<button id=\"btn\">اضغط</button>\n<p id=\"out\"></p>\n\n<script>\n  const btn = document.getElementById(\"btn\");\n  const out = document.getElementById(\"out\");\n  let count = 0;\n\n  btn.addEventListener(\"click\", () => {\n    count++;\n    out.textContent = `ضغطت ${count} مرة`;\n  });\n</script>"],
  ["ul",["<code>querySelector</code> بيختار أول عنصر بيطابق اختيار CSS.","<code>textContent</code> لتغيير النص بأمان.","<code>classList.toggle</code> لإضافة وإزالة كلاس (مفيد للوضع الداكن مثلاً).","<code>localStorage</code> بيحفظ بيانات صغيرة في المتصفح حتى بعد غلق الصفحة."]],
  ["note","كده عندك كل الأساسيات لتبني مشروع حقيقي. جرّب تعمل قائمة مهام صغيرة تحفظ في localStorage."]
 ]}
 ],
 quiz:[
  {q:"إيه الكلمة المناسبة لتعريف قيمة مش هتتغير؟", o:["let","var","const","static"], a:2, e:"const للقيم اللي مبتتغيرش، let للي بتتغير."},
  {q:"إيه ناتج [10,20,30][1] ؟", o:["10","20","30","undefined"], a:1, e:"العد في المصفوفات بيبدأ من صفر، فالعنصر رقم 1 هو 20."},
  {q:"أي دالة بترجّع مصفوفة جديدة بالعناصر اللي حققت شرط؟", o:["map","push","filter","find"], a:2, e:"filter بترجّع مصفوفة بالعناصر اللي حققت الشرط."},
  {q:"إزاي تسمع لضغطة على زر؟", o:["btn.onclick = true","btn.addEventListener(\"click\", fn)","btn.listen(fn)","click(btn)"], a:1, e:"addEventListener هي الطريقة القياسية للاستماع للأحداث."},
  {q:"فين نحفظ بيانات صغيرة تفضل بعد غلق الصفحة؟", o:["console","localStorage","alert","document.title"], a:1, e:"localStorage بيحفظ بيانات نصية في المتصفح."}
 ]
}
];
