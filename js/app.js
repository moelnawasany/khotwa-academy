(function(){
"use strict";
var KEY="khotwa.v1", THEME="khotwa.theme";
var C=window.COURSES;
var ICONS={
 code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
 palette:'<path d="M12 3a9 9 0 100 18c1.3 0 2-.8 2-1.8 0-1.2-1-1.3-1-2.4 0-.9.7-1.5 1.6-1.5H17a4 4 0 004-4c0-4.4-4-8.3-9-8.3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
 book:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z"/><path d="M19 19v2H6"/>',
 check:'<path d="M5 12l5 5 9-10"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 device:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
 arrow:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 arrowL:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
function ic(n,cls){return '<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+ICONS[n]+'</svg>';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function $(s,r){return (r||document).querySelector(s);}
function qs(k){return new URLSearchParams(location.search).get(k);}

/* storage */
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{done:{},quiz:{}};}catch(e){return {done:{},quiz:{}};}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
function doneCount(s,c){return (s.done[c.id]||[]).length;}
function pct(s,c){return Math.round(doneCount(s,c)/c.lessons.length*100);}
function course(id){return C.filter(function(c){return c.id===id;})[0];}

/* theme */
function applyTheme(t){document.documentElement.setAttribute("data-theme",t);}
(function(){var t=null;try{t=localStorage.getItem(THEME);}catch(e){}
 if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";applyTheme(t);})();

/* chrome */
var NAV=[["index.html","الرئيسية","home"],["courses.html","الكورسات","courses"],["about.html","عن الأكاديمية","about"]];
function chrome(page){
 var links=NAV.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page?' aria-current="page"':'')+'>'+n[1]+'</a>';}).join("");
 $("#site-header").innerHTML=
  '<a class="skip" href="#main">تخطّي إلى المحتوى</a>'+
  '<header class="hdr"><div class="wrap hdr__in">'+
  '<a class="brand" href="index.html"><span class="brand__mark">'+ic("book")+'</span>أكاديمية خطوة</a>'+
  '<nav class="nav" id="nav" aria-label="القائمة الرئيسية">'+links+'</nav>'+
  '<div class="hdr__tools"><button class="iconbtn" id="themeBtn" type="button" aria-label="تبديل الوضع الداكن"></button>'+
  '<button class="iconbtn burger" id="burger" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="nav">'+ic("menu")+'</button></div>'+
  '</div></header>';
 $("#site-footer").innerHTML=
  '<footer class="ftr"><div class="wrap ftr__in"><div><strong>أكاديمية خطوة</strong><br>دروس عربية مجانية في أساسيات تطوير الويب.</div>'+
  '<ul><li><a href="courses.html">الكورسات</a></li><li><a href="about.html">عن الأكاديمية</a></li></ul>'+
  '<div>© 2026 أكاديمية خطوة</div></div></footer>';
 var tb=$("#themeBtn");
 function paint(){var d=document.documentElement.getAttribute("data-theme")==="dark";tb.innerHTML=ic(d?"sun":"moon");tb.setAttribute("aria-pressed",d);}
 paint();
 tb.addEventListener("click",function(){var n=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";applyTheme(n);try{localStorage.setItem(THEME,n);}catch(e){}paint();});
 var b=$("#burger"),nav=$("#nav");
 b.addEventListener("click",function(){var o=nav.classList.toggle("open");b.setAttribute("aria-expanded",o);});
}

/* shared pieces */
function courseCard(c,s){
 var p=pct(s,c),n=c.lessons.length,mins=c.lessons.reduce(function(a,l){return a+l.min;},0);
 return '<article class="card"><div class="card__top" style="background:'+c.color+'">'+ic(c.icon)+'</div>'+
  '<div class="card__body"><div class="meta"><span class="chip">'+esc(c.level)+'</span><span>'+ic("book")+' '+n+' دروس</span><span>'+ic("clock")+' '+mins+' دقيقة</span></div>'+
  '<h3><a class="stretch" href="course.html?c='+c.id+'">'+esc(c.title)+'</a></h3><p>'+esc(c.summary)+'</p>'+
  '<div class="bar-p" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100" aria-label="تقدمك في '+esc(c.title)+'"><span style="width:'+p+'%"></span></div>'+
  '<div class="meta"><span>'+(p===0?'لم تبدأ بعد':p===100?'خلّصت الكورس':'أنجزت '+p+'%')+'</span></div>'+
  '<a class="btn btn--sm" href="course.html?c='+c.id+'">'+(p===0?'ابدأ الكورس':p===100?'راجع الكورس':'كمّل التعلم')+'</a></div></article>';
}
function notFound(){
 $("#main").innerHTML='<div class="narrow" style="padding:4rem 0"><h1>الصفحة دي مش موجودة</h1><p>الرابط ممكن يكون ناقص أو قديم.</p><a class="btn" href="courses.html">ارجع للكورسات</a></div>';
 document.title="غير موجود | أكاديمية خطوة";
}
function renderBlocks(blocks){
 return blocks.map(function(b){
  var t=b[0],v=b[1];
  if(t==="p")return '<p>'+v+'</p>';
  if(t==="h")return '<h2>'+esc(v)+'</h2>';
  if(t==="ul")return '<ul>'+v.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>';
  if(t==="note")return '<div class="note">'+v+'</div>';
  if(t==="code")return '<pre class="code" tabindex="0"><button class="copy" type="button" aria-label="نسخ الكود">نسخ</button><code>'+esc(v)+'</code></pre>';
  return "";
 }).join("");
}

/* pages */
var pages={
 home:function(){
  var s=load();
  var total=C.reduce(function(a,c){return a+c.lessons.length;},0);
  var doneAll=C.reduce(function(a,c){return a+doneCount(s,c);},0);
  document.title="أكاديمية خطوة | تعلّم تطوير الويب بالعربي";
  $("#main").innerHTML=
  '<section class="hero"><div class="wrap hero__grid"><div>'+
  '<span class="eyebrow">مجاني بالكامل · بالعربي</span>'+
  '<h1>تعلّم بناء المواقع، خطوة بخطوة</h1>'+
  '<p class="lead">دروس قصيرة ومركّزة في HTML وCSS وJavaScript، بأمثلة كود تقدر تنسخها وتجرّبها، واختبار في آخر كل كورس يوريك مستواك. تقدمك بيتحفظ في متصفحك.</p>'+
  '<div class="hero__cta"><a class="btn" href="courses.html">ابدأ التعلم</a><a class="btn btn--ghost" href="about.html">إزاي بنشتغل</a></div></div>'+
  '<div class="hero__art" aria-hidden="true"><div class="bar"><i></i><i></i><i></i></div><pre><span class="tok-t">&lt;button</span> <span class="tok-a">id</span>=<span class="tok-s">"btn"</span><span class="tok-t">&gt;</span>اضغط<span class="tok-t">&lt;/button&gt;</span>\n<span class="tok-t">&lt;script&gt;</span>\n  btn.addEventListener(<span class="tok-s">"click"</span>, () =&gt; {\n    alert(<span class="tok-s">"أهلاً!"</span>);\n  });\n<span class="tok-t">&lt;/script&gt;</span></pre></div></div></section>'+
  '<section class="block"><div class="wrap"><div class="block__head"><div><h2>الكورسات</h2><p>ابدأ من الأول أو من اللي يناسبك.</p></div><a class="btn btn--ghost btn--sm" href="courses.html">كل الكورسات</a></div>'+
  '<div class="grid">'+C.map(function(c){return courseCard(c,s);}).join("")+'</div></div></section>'+
  '<section class="block" style="background:var(--surface);border-block:1px solid var(--line)"><div class="wrap"><h2>إزاي بنتعلّم هنا</h2><ol class="steps">'+
  '<li><h3>اقرا درس قصير</h3><p>كل درس بياخد من 6 لـ 12 دقيقة، وفيه فكرة واحدة واضحة.</p></li>'+
  '<li><h3>جرّب الكود</h3><p>انسخ المثال بضغطة وافتحه عندك، وغيّر فيه لحد ما تفهمه.</p></li>'+
  '<li><h3>اختبر نفسك</h3><p>5 أسئلة في آخر كل كورس، مع شرح لكل إجابة.</p></li></ol></div></section>'+
  '<section class="block"><div class="wrap"><h2>تقدمك</h2><div class="stats">'+
  '<div class="stat"><b>'+doneAll+' / '+total+'</b><span>درس مكتمل</span></div>'+
  '<div class="stat"><b>'+C.filter(function(c){return s.quiz[c.id];}).length+' / '+C.length+'</b><span>اختبار تم حله</span></div>'+
  '<div class="stat"><b>'+C.length+'</b><span>كورسات متاحة</span></div></div>'+
  '<p style="margin-top:1rem;color:var(--muted)">الأرقام دي محفوظة في متصفحك على الجهاز ده بس.</p></div></section>';
 },
 courses:function(){
  var s=load(),level="all",q="";
  document.title="الكورسات | أكاديمية خطوة";
  $("#main").innerHTML='<div class="pagehead"><div class="wrap"><h1>الكورسات</h1><p>اختار كورس وابدأ. كل كورس فيه دروس واختبار نهائي.</p></div></div>'+
   '<div class="wrap"><div class="toolbar"><label class="sr" for="q">ابحث في الكورسات</label><input class="field" id="q" type="search" placeholder="ابحث عن كورس، مثلاً: Flexbox">'+
   '<div class="pills" role="group" aria-label="تصفية حسب المستوى"></div></div><div class="grid" id="list" aria-live="polite"></div></div>';
  var levels=["all"].concat(C.map(function(c){return c.level;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
  var pills=$(".pills");
  pills.innerHTML=levels.map(function(l){return '<button type="button" class="pill" data-l="'+esc(l)+'" aria-pressed="'+(l==="all")+'">'+(l==="all"?"الكل":esc(l))+'</button>';}).join("");
  function draw(){
   var r=C.filter(function(c){
    var hay=(c.title+" "+c.summary+" "+c.lessons.map(function(l){return l.t;}).join(" ")).toLowerCase();
    return (level==="all"||c.level===level)&&(!q||hay.indexOf(q.toLowerCase())>-1);});
   $("#list").innerHTML=r.length?r.map(function(c){return courseCard(c,s);}).join(""):'<div class="empty" style="grid-column:1/-1">مفيش كورس بيطابق بحثك. جرّب كلمة تانية.</div>';
  }
  pills.addEventListener("click",function(e){var b=e.target.closest(".pill");if(!b)return;level=b.dataset.l;[].forEach.call(pills.children,function(x){x.setAttribute("aria-pressed",x===b);});draw();});
  $("#q").addEventListener("input",function(e){q=e.target.value.trim();draw();});
  draw();
 },
 course:function(){
  var c=course(qs("c"));if(!c)return notFound();
  var s=load(),done=s.done[c.id]||[],qz=s.quiz[c.id];
  document.title=c.title+" | أكاديمية خطوة";
  var next=0;for(var i=0;i<c.lessons.length;i++){if(done.indexOf(i)<0){next=i;break;}if(i===c.lessons.length-1)next=0;}
  var mins=c.lessons.reduce(function(a,l){return a+l.min;},0);
  $("#main").innerHTML='<div class="pagehead"><div class="wrap"><div class="crumbs"><a href="index.html">الرئيسية</a> / <a href="courses.html">الكورسات</a> / '+esc(c.title)+'</div>'+
   '<div class="meta" style="margin-bottom:.75rem"><span class="chip">'+esc(c.level)+'</span><span>'+c.lessons.length+' دروس</span><span>'+mins+' دقيقة</span></div>'+
   '<h1>'+esc(c.title)+'</h1><p>'+esc(c.summary)+'</p></div></div>'+
   '<div class="wrap two"><div><div class="panel"><h2>هتتعلم إيه</h2><ul class="outcomes">'+c.outcomes.map(function(o){return '<li>'+esc(o)+'</li>';}).join("")+'</ul></div>'+
   '<div class="panel"><h2>الدروس</h2><ol class="lessonlist">'+c.lessons.map(function(l,i){
     return '<li><a href="lesson.html?c='+c.id+'&l='+i+'" class="'+(done.indexOf(i)>-1?'done':'')+'"><span class="num">'+(done.indexOf(i)>-1?ic("check"):(i+1))+'</span><span>'+esc(l.t)+'<small>'+l.min+' دقيقة</small></span></a></li>';}).join("")+'</ol></div></div>'+
   '<aside><div class="panel sticky"><h3>تقدمك</h3><div class="bar-p" role="progressbar" aria-valuenow="'+pct(s,c)+'" aria-valuemin="0" aria-valuemax="100" aria-label="التقدم"><span style="width:'+pct(s,c)+'%"></span></div>'+
   '<p class="meta" style="margin:.5rem 0 1rem">'+done.length+' من '+c.lessons.length+' دروس</p>'+
   '<a class="btn" style="width:100%" href="lesson.html?c='+c.id+'&l='+next+'">'+(done.length?'كمّل من حيث وقفت':'ابدأ أول درس')+'</a>'+
   '<hr style="border:0;border-top:1px solid var(--line);margin:1.25rem 0"><h3>الاختبار النهائي</h3><p class="meta" style="margin-bottom:.75rem">'+c.quiz.length+' أسئلة'+(qz?' · أفضل نتيجة: '+qz.best+' من '+qz.total:'')+'</p>'+
   '<a class="btn btn--ghost" style="width:100%" href="quiz.html?c='+c.id+'">'+(qz?'حلّه تاني':'ابدأ الاختبار')+'</a></div></aside></div>';
 },
 lesson:function(){
  var c=course(qs("c")),i=parseInt(qs("l"),10);
  if(!c||isNaN(i)||!c.lessons[i])return notFound();
  var l=c.lessons[i],s=load();
  document.title=l.t+" | "+c.title;
  function isDone(){return (load().done[c.id]||[]).indexOf(i)>-1;}
  $("#main").innerHTML='<div class="pagehead"><div class="wrap"><div class="crumbs"><a href="courses.html">الكورسات</a> / <a href="course.html?c='+c.id+'">'+esc(c.title)+'</a> / درس '+(i+1)+'</div><h1>'+esc(l.t)+'</h1>'+
   '<p>الدرس '+(i+1)+' من '+c.lessons.length+' · '+l.min+' دقيقة</p></div></div>'+
   '<div class="wrap two"><article class="prose">'+renderBlocks(l.body)+
   '<div class="lessonbar"><button class="btn" id="doneBtn" type="button"></button><span id="doneMsg" class="meta" role="status"></span></div>'+
   '<div class="pager">'+(i>0?'<a class="btn btn--ghost" href="lesson.html?c='+c.id+'&l='+(i-1)+'">'+ic("arrowL")+' الدرس السابق</a>':'<span></span>')+
   (i<c.lessons.length-1?'<a class="btn btn--ghost" href="lesson.html?c='+c.id+'&l='+(i+1)+'">الدرس التالي '+ic("arrow")+'</a>':'<a class="btn" href="quiz.html?c='+c.id+'">ابدأ الاختبار النهائي</a>')+'</div></article>'+
   '<aside><div class="panel sticky"><h3>'+esc(c.title)+'</h3><ol class="lessonlist">'+c.lessons.map(function(x,j){
     var d=(s.done[c.id]||[]).indexOf(j)>-1;
     return '<li><a href="lesson.html?c='+c.id+'&l='+j+'" class="'+(d?'done':'')+'"'+(j===i?' aria-current="page"':'')+'><span class="num">'+(d?ic("check"):(j+1))+'</span><span>'+esc(x.t)+'</span></a></li>';}).join("")+'</ol></div></aside></div>';
  var btn=$("#doneBtn"),msg=$("#doneMsg");
  function paint(){btn.innerHTML=isDone()?ic("check")+" تم، إلغاء التحديد":"خلّصت الدرس";btn.className="btn"+(isDone()?" btn--ghost":"");}
  paint();
  btn.addEventListener("click",function(){
   var st=load(),d=st.done[c.id]||[],k=d.indexOf(i);
   if(k>-1){d.splice(k,1);msg.textContent="اتشالت علامة الإنجاز.";}else{d.push(i);msg.textContent="اتحفظ تقدمك.";}
   st.done[c.id]=d;save(st);paint();
   [].forEach.call(document.querySelectorAll(".lessonlist a"),function(a,j){var dd=d.indexOf(j)>-1;a.classList.toggle("done",dd);a.querySelector(".num").innerHTML=dd?ic("check"):(j+1);});
  });
  document.addEventListener("click",function(e){var b=e.target.closest(".copy");if(!b)return;
   var txt=b.parentNode.querySelector("code").textContent;
   function ok(){b.textContent="اتنسخ";setTimeout(function(){b.textContent="نسخ";},1500);}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,ok);}else{ok();}
  });
 },
 quiz:function(){
  var c=course(qs("c"));if(!c)return notFound();
  document.title="اختبار "+c.title+" | أكاديمية خطوة";
  var idx=0,score=0,answered=false,order=[];
  var main=$("#main");
  function shell(inner){main.innerHTML='<div class="pagehead"><div class="wrap"><div class="crumbs"><a href="courses.html">الكورسات</a> / <a href="course.html?c='+c.id+'">'+esc(c.title)+'</a> / اختبار</div><h1>اختبار: '+esc(c.title)+'</h1></div></div><div class="wrap"><div class="qwrap panel">'+inner+'</div></div>';}
  function question(){
   var q=c.quiz[idx];answered=false;
   shell('<div class="qhead"><span>سؤال '+(idx+1)+' من '+c.quiz.length+'</span><span>النقاط: '+score+'</span></div>'+
    '<div class="bar-p" style="margin-bottom:1.25rem" aria-hidden="true"><span style="width:'+(idx/c.quiz.length*100)+'%"></span></div>'+
    '<form id="qf"><fieldset><legend>'+esc(q.q)+'</legend>'+
    q.o.map(function(o,j){return '<label class="opt"><input type="radio" name="a" value="'+j+'"><bdi>'+esc(o)+'</bdi></label>';}).join("")+
    '</fieldset><div id="fb" role="status" aria-live="polite"></div><button class="btn" id="go" type="submit">تأكيد الإجابة</button></form>');
   $("#qf").addEventListener("submit",function(e){
    e.preventDefault();
    if(answered){idx++;if(idx<c.quiz.length)question();else finish();return;}
    var sel=$("input[name=a]:checked");
    if(!sel){$("#fb").innerHTML='<div class="explain">اختار إجابة الأول.</div>';return;}
    answered=true;var v=parseInt(sel.value,10),right=v===q.a;if(right)score++;
    [].forEach.call(document.querySelectorAll(".opt"),function(l,j){var inp=l.querySelector("input");inp.disabled=true;if(j===q.a)l.classList.add("ok");else if(j===v)l.classList.add("bad");});
    $("#fb").innerHTML='<div class="explain"><strong>'+(right?'إجابة صحيحة. ':'إجابة غلط. ')+'</strong>'+esc(q.e)+'</div>';
    $("#go").textContent=idx<c.quiz.length-1?"السؤال التالي":"شوف النتيجة";
    $("#go").focus();
   });
  }
  function finish(){
   var st=load(),prev=st.quiz[c.id],total=c.quiz.length;
   var best=Math.max(score,prev?prev.best:0);
   st.quiz[c.id]={last:score,best:best,total:total,date:new Date().toISOString()};save(st);
   var p=Math.round(score/total*100);
   var msg=p===100?"ممتاز، كل الإجابات صح.":p>=60?"كويس، عندك أساس سليم. راجع الأسئلة اللي غلطت فيها.":"محتاج مراجعة بسيطة. ارجع للدروس وحاول تاني.";
   shell('<div class="result"><div class="ring" style="--p:'+p+'"><span>'+score+'/'+total+'</span></div><h2>'+msg+'</h2><p class="meta" style="justify-content:center">أفضل نتيجة ليك: '+best+' من '+total+'</p>'+
    '<div class="hero__cta" style="justify-content:center"><button class="btn" id="again" type="button">حلّه تاني</button><a class="btn btn--ghost" href="course.html?c='+c.id+'">ارجع للكورس</a><a class="btn btn--ghost" href="courses.html">كورسات تانية</a></div></div>');
   $("#again").addEventListener("click",function(){idx=0;score=0;question();});
   $("#again").focus();
  }
  question();
 },
 about:function(){
  document.title="عن الأكاديمية | أكاديمية خطوة";
  $("#main").innerHTML='<div class="pagehead"><div class="wrap"><h1>عن أكاديمية خطوة</h1><p>موقع تعليمي عربي بسيط وواضح، هدفه إنك تبدأ في تطوير الويب من غير تعقيد.</p></div></div>'+
   '<div class="wrap" style="padding:3rem 0"><div class="features">'+
   '<div class="feature">'+ic("target")+'<h3>تركيز</h3><p>كل درس فيه فكرة واحدة بس، بأمثلة قصيرة تقدر تجرّبها.</p></div>'+
   '<div class="feature">'+ic("check")+'<h3>اختبار بشرح</h3><p>كل كورس بينتهي باختبار، وكل سؤال بعد إجابته بيتشرح ليه الإجابة صح أو غلط.</p></div>'+
   '<div class="feature">'+ic("save")+'<h3>تقدمك محفوظ</h3><p>الدروس المكتملة ونتائج الاختبارات بتتخزن في متصفحك على جهازك. مفيش حساب ولا بيانات بتتبعت لأي حد.</p></div>'+
   '<div class="feature">'+ic("device")+'<h3>على أي جهاز</h3><p>الموقع متصمم للموبايل أولاً، ويدعم الوضع الداكن وقارئات الشاشة والتنقل بالكيبورد.</p></div></div>'+
   '<div class="panel narrow" style="margin-top:3rem"><h2>ملاحظة</h2><p>الأكاديمية مشروع تعليمي. المحتوى مكتوب لأغراض التعلّم، ولمراجع أعمق ينفع تكمل مع <a href="https://developer.mozilla.org/ar/" target="_blank" rel="noopener">MDN بالعربي</a>.</p></div></div>';
 }
};
document.addEventListener("DOMContentLoaded",function(){
 var page=document.body.getAttribute("data-page");
 chrome(page==="lesson"||page==="quiz"||page==="course"?"courses":page);
 if(pages[page])pages[page]();
});
})();
