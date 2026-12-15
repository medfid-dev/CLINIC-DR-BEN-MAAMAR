'use strict';
/* اختبار منطق ملاءمة الأدوية: node test/test-rx-pages.js */
const fs = require('fs'), assert = require('assert');
const src = fs.readFileSync(require('path').join(__dirname, '..', 'public', 'rxlayout.js'), 'utf8');
const m = /\/\*PLAN-START\*\/([\s\S]*?)\/\*PLAN-END\*\//.exec(src); assert.ok(m, 'PLAN markers');
const rxlPlanPages = new Function(m[1] + '; return rxlPlanPages;')();
let pass = 0; const ok = (c, msg) => { assert.ok(c, msg); pass++; console.log('  ✓', msg); };
const GAP = 15, H = 60;   // ارتفاع الدواء (مع الفراغ) بالبكسل عند الخط الكامل
const mk = n => k => { const it = Array.from({ length: n }, () => H * k); return { items: it, total: it.reduce((a, x) => a + x, 0) - GAP }; };
const steps = [1, .95, .9, .85];

let r = rxlPlanPages(3, mk(3), 400, steps, GAP);
ok(r.length === 1 && r[0].fk === 1 && r[0].e === 3, 'يتّسع بالخط الكامل: صفحة واحدة بلا تصغير');

r = rxlPlanPages(7, mk(7), 405, steps, GAP);   // 7*60-15=405 يتّسع تماماً
ok(r.length === 1 && r[0].fk === 1, 'يتّسع تماماً عند الحد');

r = rxlPlanPages(8, mk(8), 440, steps, GAP);   // 465 بالكامل، 0.95→442.5، 0.9→417 يتّسع
ok(r.length === 1 && r[0].fk === 0.9, 'يزيد قليلاً: صفحة واحدة بتصغير محدود (90%)');

r = rxlPlanPages(10, mk(10), 440, steps, GAP);   // حتى 85% = 495 لا يتّسع
ok(r.length === 2 && r.every(p => p.fk === 1), 'كثير: صفحتان بالخط الكامل دون تصغير');
ok(r[0].s === 0 && r[0].e === r[1].s && r[1].e === 10, 'كل دواء في صفحة واحدة بالضبط وبلا تكرار أو فقدان');
ok(!r[0].last && r[1].last, 'العلامة last على الصفحة الأخيرة فقط (الخط المائل)');

r = rxlPlanPages(30, mk(30), 440, steps, GAP);
ok(r.length >= 4 && r.reduce((a, p) => a + (p.e - p.s), 0) === 30 && r.every((p, i) => i === 0 || p.s === r[i - 1].e), 'عدد كبير جداً: تقسيم متصل يغطي كل الأدوية');

r = rxlPlanPages(2, k => ({ items: [900 * k, 900 * k], total: 1800 * k - GAP }), 400, steps, GAP);
ok(r.length === 2 && r.every(p => p.e - p.s === 1), 'دواء أطول من الصفحة: دواء على الأقل في كل صفحة ولا حلقة لا نهائية');

r = rxlPlanPages(0, mk(0), 400, steps, GAP);
ok(r.length === 1 && r[0].e === 0, 'قائمة فارغة: صفحة واحدة');

ok(/CACHE = 'cc-shell-v2\d+'/.test(fs.readFileSync(require('path').join(__dirname, '..', 'public', 'sw.js'), 'utf8')), 'sw.js فيه اسم كاش');

const app = fs.readFileSync(require('path').join(__dirname, '..', 'public', 'app.js'), 'utf8');
ok(/rxlInjectSettings\(\);\s*\n\s*translate\(\);/.test(app), 'الإعدادات تستدعي بطاقة مصمّم الوصفة قبل الترجمة');
ok(/async rxlOpenSet\(\)[^\n]*rxlOpen\('rx'\);/.test(src) && src.includes('data-act="rxlOpenSet"'), 'زر الإعدادات مربوط بفتح المصمّم');
ok(src.includes("set_rxl:") && src.includes("set_rxl_btn:"), 'نصوص عربية وإنجليزية للبطاقة');

const pv = /\/\*PV-START\*\/([\s\S]*?)\/\*PV-END\*\//.exec(src); assert.ok(pv, 'PV markers');
const PV = new Function(pv[1] + '; return { rxpvParseBirth, rxpvBirthYear, rxpvDateTs, rxpvDay };')();
assert.deepStrictEqual(PV.rxpvParseBirth('1990'), { y: 1990 }); ok(true, 'تاريخ الميلاد: سنة فقط');
assert.deepStrictEqual(PV.rxpvParseBirth('14/05/1990'), { y: 1990, m: 5, d: 14 }); ok(true, 'تاريخ الميلاد: يوم/شهر/سنة');
assert.deepStrictEqual(PV.rxpvParseBirth('١٤/٠٥/١٩٩٠'), { y: 1990, m: 5, d: 14 }); ok(true, 'الأرقام العربية الهندية مقبولة');
ok(PV.rxpvParseBirth('31/02/1990') === null && PV.rxpvParseBirth('abc') === null && PV.rxpvParseBirth('').empty, 'رفض التواريخ الخاطئة وقبول الفارغ');
const t0 = new Date(2026, 11, 14, 12).getTime();
ok(PV.rxpvBirthYear({ y: 1990, m: 5, d: 14 }, t0) === 1990 && PV.rxpvBirthYear({ y: 1990, m: 12, d: 20 }, t0) === 1991 && PV.rxpvBirthYear({ y: 1990, m: 12, d: 14 }, t0) === 1990, 'العمر صحيح قبل/بعد عيد الميلاد');
ok(PV.rxpvDay(PV.rxpvDateTs('2026-03-09', 0)) === '2026-03-09', 'تحويل تاريخ الوصفة');
ok(/rxPvGo/.test(src) && /rxpvAsk\(pat, ts\)/.test(src) && /docPrint = function/.test(src), 'النافذة معترضة لطباعة الوصفة والمستندات');
console.log(`\n${pass} اختبارات نجحت`);
{ const css = fs.readFileSync(require('path').join(__dirname, '..', 'server.js'), 'utf8');
  ok(/'sign', 'qr', \.\.\.Array/.test(css) && /rxlKind = id => id === 'logo' \? 'img' : id === 'qr'/.test(src) && /bookLink\(\)/.test(src), 'رمز QR لحجز الموعد: كتلة مسموحة في الخادم والمصمم ويُحسب من رابط الحجز الحالي'); }
{ const qs = fs.readFileSync(require('path').join(__dirname, '..', 'public', 'quote.js'), 'utf8'), sv = fs.readFileSync(require('path').join(__dirname, '..', 'server.js'), 'utf8');
  ok(/rxlOpen\('inv'\)/.test(src) && /invLay/.test(sv) && /qPrintCustom\(cl, false\)/.test(qs) && /\.qp-in \.qtable/.test(fs.readFileSync(require('path').join(__dirname, '..', 'public', 'style.css'), 'utf8')), 'تصميم الفاتورة الحر: مصمم بوضع inv + تخطيط invLay مستقل في الخادم + طباعة بالتصميم المحفوظ + أنماط الجدول'); }
{ const sv = fs.readFileSync(require('path').join(__dirname, '..', 'server.js'), 'utf8');
  ok(/rxTplSet\(\{ layOff: true \}\)/.test(src) && /layOff/.test(sv) && /tp\.layOff \? null/.test(src), '«تصميم 2» لا يحذف التصميم المخصّص (layOff) بل يوقفه فقط'); 
  ok(/layHist/.test(sv) && /hist\.unshift\(\{ t: Date\.now\(\), lay: oldL \}\)/.test(src) && /id="rxlHist"/.test(src), 'كل حفظ يحتفظ بالنسخة السابقة (حتى 5) مع قائمة استرجاع في المصمّم'); }
