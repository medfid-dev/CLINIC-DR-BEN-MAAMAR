'use strict';
/* حراسة إعدادات طباعة فاتورة التسعير على A5: node test/test-quote-a5.js
   (الفحص البصري الفعلي للطباعة يتم في متصفح؛ هنا نمنع تراجع الثوابت والارتباط بين JS وCSS) */
const fs = require('fs'), path = require('path'), assert = require('assert');
const q = fs.readFileSync(path.join(__dirname, '..', 'public', 'quote.js'), 'utf8'), css = fs.readFileSync(path.join(__dirname, '..', 'public', 'style.css'), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; console.log('  ✓', m); };
const m = q.match(/const Q_A5 = \{ w: (\d+), h: (\d+), m: (\d+) \}/); ok(!!m, 'ثوابت الورقة Q_A5 موجودة');
const [w, h, mg] = m.slice(1).map(Number);
ok(w === 148 && h === 210, 'المقاس A5 عمودي 148×210 مم');
ok(/const Q_PG = \(\) => .*\{ w: Q_A5\.w, h: Q_A5\.h, m: Q_A5\.m, n: 'A5' \}/.test(q), 'مقاس الصفحة الافتراضي Q_PG هو A5 (A4 فقط للفاتورة النهائية إن اختيرت)');
ok(/@page qinv\{size:\$\{pg\.w\}mm \$\{pg\.h\}mm;margin:\$\{pg\.m\}mm\}/.test(q) && /#quotePrint\{page:qinv\}/.test(css), 'مقاس الفاتورة صفحة مسمّاة (qinv) خاصة بالفاتورة فلا يتسرب إلى الوصفة');
ok(/\$\('#qPageSt'\)/.test(q) && !/s2\.remove\(\)/.test(q), 'تنسيق الصفحة لا يُمسّ غيره (مسمّى) فلا حاجة لإزالته');
const cw = css.match(/#quotePrint\{box-sizing:border-box;width:(\d+)mm/); ok(!!cw, 'عرض الفاتورة في CSS محدد بالمليمتر');
ok(+cw[1] === w - 2 * mg, `عرض الفاتورة (${cw[1]}مم) = عرض A5 − الهوامش (${w - 2 * mg}مم): JS وCSS متطابقان`);
ok(/f >= 0\.30/.test(q) && !/classList\.add\('brk'\)/.test(q) && !/style\.zoom *= *f/.test(q), 'التصغير التلقائي عبر --f (خط وهوامش فقط) وتبقى الفاتورة في صفحة واحدة (حتى 30%) دون كسر صفحة، بدون zoom الذي كان يضيّق العرض');
ok(/--b:min\(calc\(100vw \/ 132\), calc\(100vh \/ 194\)\)/.test(css), 'وحدة الطباعة تُحسب من مقاس الصفحة الفعلي فتملأ أي ورق (عمودي/أفقي)');
ok(/body\.print-quote #quotePrint\{display:block!important;padding:0\}/.test(css), 'لا هامش مزدوج (padding صفر لأن @page يتولى الهامش)');
ok(/#quotePrint \.qtable tr\{break-inside:avoid\}/.test(css) && /table-header-group/.test(css), 'صفوف الجدول لا تنقطع بين صفحتين وترويسته تتكرر');
console.log(`\nنجحت كل الاختبارات: ${n}`);
