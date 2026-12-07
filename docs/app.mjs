import {strip,normalize,tokenize,frequency,csv} from './core.mjs';
const $=id=>document.getElementById(id);
const ar={theme:'المظهر',eyebrow:'مفتوح المصدر · أدوات اللغة العربية',heading:'أدوات ذكية للنص العربي',lead:'نظّف النص العربي ووحّده وحلّله في مساحة عمل خاصة داخل متصفحك.',privacy:'معالجة محلية · دون تسجيل',input:'٠١ / النص الأصلي',output:'٠٢ / النص المعالج',sample:'جرّب مثالاً',clear:'مسح',operation:'العملية',strip:'إزالة التشكيل',normalize:'توحيد النص',tokens:'استخراج الكلمات',frequency:'تكرار الكلمات',fold:'توحيد صور الألف (عند توحيد النص فقط)',copy:'نسخ النتيجة',export:'تصدير TXT',csv:'تصدير CSV',words:'الكلمات',unique:'الكلمات الفريدة',chars:'الحروف والرموز',guide:'دليل الاستخدام / التوثيق',guideTitle:'تعرّف على الأدوات',stripHelp:'إزالة علامات التشكيل المحددة بعد التوحيد المعياري NFC.',normHelp:'إزالة التشكيل والتطويل وتوحيد صور الألف اختيارياً لأغراض البحث.',tokenHelp:'استخراج الحروف العربية المتتابعة دون تحليل صرفي.',freqHelp:'حساب تكرار الكلمات حسب ترتيب ظهورها وتصديرها بصيغة CSV.',warning:'نسخة تجريبية: قد يؤدي التوحيد إلى فقد معلومات. احتفظ بالنص الأصلي، وخاصة النصوص الدينية والعلمية. لم تُعتمد الأداة للنص القرآني أو لجميع لغات الخط العربي.',docs:'توثيق بايثون ↗',feedback:'الإبلاغ عن مشكلة ↗'};
const en=Object.fromEntries([...document.querySelectorAll('[data-i]')].map(e=>[e.dataset.i,e.textContent]));
let lang='en';
const message=(a,b)=>lang==='ar'?b:a;
function render(){
 const text=$('source').value, words=tokenize(text), mode=$('mode').value;
 $('result').textContent=mode==='strip'?strip(text):mode==='normalize'?normalize(text,$('fold').checked):mode==='tokens'?words.join('\n'):frequency(text).map(([w,n])=>w+' — '+n).join('\n');
 $('words').textContent=words.length;$('unique').textContent=new Set(words).size;$('chars').textContent=[...text].length;
 $('length').textContent=message('Characters: ','الرموز: ')+[...text].length;
 $('fold').disabled=mode!=='normalize';$('status').textContent='';
}
$('language').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-i]').forEach(e=>e.textContent=(lang==='ar'?ar:en)[e.dataset.i]);$('language').textContent=lang==='ar'?'English':'العربية';$('language').setAttribute('aria-label',message('Switch to Arabic','التبديل إلى الإنجليزية'));render();});
let theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
try{theme=localStorage.getItem('lisankit-theme')||theme;}catch{}
document.documentElement.dataset.theme=theme;
$('theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('lisankit-theme',theme);}catch{}});
$('sample').addEventListener('click',()=>{$('source').value='اللُّغَةُ العَرَبِيَّةُ لُغَةٌ جَمِيلَةٌ. كِتَابٌ وَقَلَمٌ، كِتَابٌ.';render();});
$('clear').addEventListener('click',()=>{$('source').value='';render();$('source').focus();});
for(const id of ['source','mode','fold'])$(id).addEventListener(id==='source'?'input':'change',render);
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('result').textContent);$('status').textContent=message('Copied.','تم النسخ.');}catch{$('status').textContent=message('Select the output and copy manually.','حدّد النتيجة وانسخها يدوياً.');}});
function save(name,data,type){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export').addEventListener('click',()=>save('lisankit.txt',$('result').textContent,'text/plain;charset=utf-8'));
$('csv').addEventListener('click',()=>save('lisankit-frequency.csv',csv($('source').value),'text/csv;charset=utf-8'));
render();