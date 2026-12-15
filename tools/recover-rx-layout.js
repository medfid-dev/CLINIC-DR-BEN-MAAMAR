'use strict';
/* استرجاع تصميم الوصفة/الفاتورة من لقطة يومية أو ملف نسخة احتياطية دون المساس ببقية البيانات.
   أوقف الخادم أولاً ثم:
     node tools/recover-rx-layout.js                         ← يعرض اللقطات وما فيها من تصاميم
     node tools/recover-rx-layout.js 2026-12-15 --yes        ← ينسخ تصميم الوصفة (lay) والفاتورة (invLay) من لقطة اليوم إلى db.json الحالي
     node tools/recover-rx-layout.js backup.json --yes       ← من ملف نسخة احتياطية (rxTpl)
   قبل التغيير يُحفظ db.json الحالي باسم db.json.before-layout-<وقت>. المتغيّر: DATA_DIR (افتراضي ./data) */
const fs = require('fs'), path = require('path');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data'), dir = path.join(DATA_DIR, 'backups'), args = process.argv.slice(2), yes = args.includes('--yes'), src = args.find(a => !a.startsWith('--'));
const die = m => { console.error('✗ ' + m); process.exit(1); };
const snaps = () => { try { return fs.readdirSync(dir).filter(n => /^db-\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort().reverse(); } catch (e) { return []; } };
const tplsOf = d => d && d.clinics ? Object.entries(d.clinics).map(([k, c]) => [k, c.rxTpl]) : d && d.rxTpl ? [['_', d.rxTpl]] : [];
const desc = t => t ? `${t.lay ? 'وصفة ✓' : 'وصفة ✗'} ${t.invLay ? 'فاتورة ✓' : ''}` : 'لا قالب';
if (!src) { const l = snaps(); if (!l.length) die('لا توجد لقطات في ' + dir); for (const n of l) { try { const d = JSON.parse(fs.readFileSync(path.join(dir, n), 'utf8')); console.log(n.slice(3, 13), tplsOf(d).map(([k, t]) => desc(t)).join(' | ')); } catch (e) { console.log(n, '(تالفة)'); } } process.exit(0); }
const file = /^\d{4}-\d{2}-\d{2}$/.test(src) ? path.join(dir, 'db-' + src + '.json') : src;
let from; try { from = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { die('تعذّرت قراءة ' + file); }
const cur = path.join(DATA_DIR, 'db.json'); let db; try { db = JSON.parse(fs.readFileSync(cur, 'utf8')); } catch (e) { die('تعذّرت قراءة ' + cur); }
let n = 0;
for (const [k, t] of tplsOf(from)) {
  if (!t || (!t.lay && !t.invLay)) continue;
  const tgt = db.clinics && (db.clinics[k] || (k === '_' && Object.values(db.clinics)[0])); if (!tgt) continue;
  console.log(`العيادة ${k}: سيُسترجع ${desc(t)}`);
  if (yes) { tgt.rxTpl = Object.assign({}, tgt.rxTpl || {}); if (t.lay) { tgt.rxTpl.lay = t.lay; delete tgt.rxTpl.layOff; } if (t.invLay) tgt.rxTpl.invLay = t.invLay; }
  n++;
}
if (!n) die('لا يوجد تصميم في هذه اللقطة/الملف');
if (!yes) { console.log('\n(معاينة فقط) أضف --yes للتنفيذ.'); process.exit(0); }
fs.copyFileSync(cur, cur + '.before-layout-' + Date.now()); fs.writeFileSync(cur, JSON.stringify(db)); console.log('✓ تم. شغّل الخادم من جديد.');
