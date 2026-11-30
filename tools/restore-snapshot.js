'use strict';
/* استعادة لقطة يومية من DATA_DIR/backups (قاعدة البيانات + الصور).
   الاستخدام (أوقف الخادم أولاً):
     node tools/restore-snapshot.js              ← يعرض اللقطات المتاحة
     node tools/restore-snapshot.js 2026-11-27   ← يعرض ما سيحدث دون تغيير
     node tools/restore-snapshot.js 2026-11-27 --yes   ← ينفّذ
   المتغيّرات: DATA_DIR (افتراضي ./data) و PORT (لفحص أن الخادم متوقف). */
const fs = require('fs'), path = require('path'), http = require('http');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data'), PORT = +process.env.PORT || 3000;
const dir = path.join(DATA_DIR, 'backups'), args = process.argv.slice(2), day = args.find(a => /^\d{4}-\d{2}-\d{2}$/.test(a)), yes = args.includes('--yes');
const recCount = d => Object.values(d.clinics || {}).reduce((n, c) => n + (c.patients || []).length + (c.archive || []).length, 0);
const die = m => { console.error('✗ ' + m); process.exit(1); };
const snaps = () => { try { return fs.readdirSync(dir).filter(n => /^db-\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort().reverse().map(n => n.slice(3, 13)); } catch (e) { return []; } };
function serverUp() { return new Promise(r => { const q = http.get({ host: '127.0.0.1', port: PORT, path: '/healthz', timeout: 1200 }, res => { res.resume(); r(true); }); q.on('error', () => r(false)); q.on('timeout', () => { q.destroy(); r(false); }); }); }
(async () => {
  const list = snaps(); if (!list.length) die('لا توجد لقطات في ' + dir);
  if (!day) { console.log('اللقطات المتاحة في ' + dir + ':'); for (const d of list) { let n = '؟'; try { n = recCount(JSON.parse(fs.readFileSync(path.join(dir, 'db-' + d + '.json'), 'utf8'))); } catch (e) { n = 'تالفة!'; } console.log(`  ${d}  — ${n} سجل` + (fs.existsSync(path.join(dir, 'img-' + d)) ? '  + صور' : '')); } console.log('\nثم: node tools/restore-snapshot.js <التاريخ> [--yes]'); return; }
  if (!list.includes(day)) die('لا توجد لقطة بتاريخ ' + day);
  const file = path.join(dir, 'db-' + day + '.json'); let snap; try { snap = JSON.parse(fs.readFileSync(file, 'utf8')); if (!snap || typeof snap !== 'object' || !snap.clinics) throw new Error('بنية غير صالحة'); } catch (e) { die('اللقطة تالفة: ' + e.message); }
  const imgSrc = path.join(dir, 'img-' + day), hasImgs = fs.existsSync(imgSrc);
  console.log(`اللقطة ${day}: ${Object.keys(snap.clinics).length} عيادة، ${recCount(snap)} سجل، الصور: ${hasImgs ? 'متوفرة' : 'غير متوفرة (لقطة قديمة)'}`);
  if (await serverUp()) die(`الخادم يعمل على المنفذ ${PORT}. أوقفه أولاً ثم أعد المحاولة.`);
  if (!yes) { console.log('\n(معاينة فقط) أضف --yes للتنفيذ. سيحدث:\n  • نقل db.json الحالي إلى db.json.before-restore-<وقت>\n  • نسخ اللقطة إلى db.json (يُسجَّل خروج الجميع)\n  • إعادة الصور المفقودة فقط (لا يُحذف شيء)'); return; }
  const ts = Date.now(), cur = path.join(DATA_DIR, 'db.json');
  if (fs.existsSync(cur)) fs.renameSync(cur, cur + '.before-restore-' + ts);
  try { fs.unlinkSync(cur + '.bak'); } catch (e) {}   // لئلا يُحمَّل .bak القديم بدل اللقطة
  fs.copyFileSync(file, cur); let n = 0;
  if (hasImgs) for (const cid of fs.readdirSync(imgSrc)) {
    const sd = path.join(imgSrc, cid), dd = path.join(DATA_DIR, 'img', cid); fs.mkdirSync(dd, { recursive: true });
    for (const f of fs.readdirSync(sd)) { const to = path.join(dd, f); if (!fs.existsSync(to)) { fs.copyFileSync(path.join(sd, f), to); n++; } }
  }
  console.log(`✅ تمت الاستعادة. أُعيدت ${n} صورة. الحالة السابقة محفوظة في db.json.before-restore-${ts}\nشغّل الخادم الآن؛ على الجميع تسجيل الدخول من جديد.`);
})();
