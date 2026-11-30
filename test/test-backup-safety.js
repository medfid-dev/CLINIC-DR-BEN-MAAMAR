'use strict';
/* اختبار سلامة النسخ الاحتياطي والاستعادة: node test/test-backup-safety.js */
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
let pass = 0; const ok = (c, m) => { assert.ok(c, m); pass++; console.log('  ✓', m); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const JPEG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(200, 1), Buffer.from([0xff, 0xd9])]);
const usedPorts = new Set();
function start(dir, extraEnv = {}) {
  let port; do { port = 20000 + Math.floor(Math.random() * 30000); } while (usedPorts.has(port)); usedPorts.add(port);
  const base = `http://127.0.0.1:${port}`;
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT: port, DATA_DIR: dir, REQUIRE_APPROVAL: 'false', ...extraEnv }, stdio: ['ignore', 'pipe', 'pipe'] });
  let err = ''; srv.stderr.on('data', d => err += d); srv.stdout.on('data', () => {});
  const J = async (m, p, tok, body, raw) => { const r = await fetch(base + p, { method: m, headers: { ...(tok ? { Authorization: 'Bearer ' + tok } : {}), ...(raw ? { 'Content-Type': 'image/jpeg' } : body ? { 'Content-Type': 'application/json' } : {}) }, body: raw || (body ? JSON.stringify(body) : undefined) }); let j = null; try { j = await r.json(); } catch (e) {} return { s: r.status, j }; };
  const ready = async () => { for (let i = 0; i < 60; i++) { try { await fetch(base + '/healthz'); return; } catch (e) { await wait(100); } } throw new Error('server did not start'); };
  const stop = () => new Promise(r => { srv.once('exit', r); srv.kill('SIGTERM'); });
  return { J, ready, stop, err: () => err, base };
}
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ccb-'));
const reg = (S, u) => S.J('POST', '/api/register', null, { clinicName: 'عيادة', doctorName: 'د. ' + u, username: u, password: 'password1' });
const pat = (n, o) => ({ name: n, birthYear: 1990, gender: 'ذكر', reason: 'قلع أسنان', tooth: '16', phone: '0550000000', ...o });

(async () => {
  try {
    console.log('١) ملف قاعدة البيانات التالف لا يُمحى');
    { const d = tmp(); let S = start(d); await S.ready();
      let r = await reg(S, 'ahmed'); ok(r.s === 201, 'تسجيل طبيب'); await S.stop();
      fs.copyFileSync(path.join(d, 'db.json'), path.join(d, 'db.json.bak'));
      fs.writeFileSync(path.join(d, 'db.json'), '{"clinics": {corrupt');
      S = start(d); await S.ready();
      r = await S.J('POST', '/api/login/doctor', null, { username: 'ahmed', password: 'password1' }); ok(r.s === 200, 'البيانات استُرجعت من .bak عند تلف db.json');
      ok(fs.readdirSync(d).some(n => /^db\.json\.corrupt-\d+$/.test(n)), 'الملف التالف حُفظ جانباً ولم يُكتب فوقه');
      ok(/تعذّر قراءة/.test(S.err()), 'تحذير واضح في السجل');
      await S.stop();
      const d2 = tmp(); fs.writeFileSync(path.join(d2, 'db.json'), 'garbage');   // تالف ولا نسخة سليمة
      S = start(d2); await S.ready(); await reg(S, 'sara'); await wait(400);
      ok(fs.readdirSync(d2).some(n => /^db\.json\.corrupt-/.test(n)) && fs.readFileSync(path.join(d2, fs.readdirSync(d2).find(n => /^db\.json\.corrupt-/.test(n))), 'utf8') === 'garbage', 'الملف التالف الأصلي محفوظ كما هو حتى مع بدء قاعدة جديدة');
      await S.stop(); }

    console.log('٢) الاستعادة: ما سقط يُبلَّغ عنه');
    const d = tmp(); const S = start(d); await S.ready();
    let r = await reg(S, 'ahmed'); const A = r.j.token;
    r = await S.J('POST', '/api/patients', A, pat('مريض صورة')); ok(r.s === 201 || r.s === 200, 'إضافة مريض'); const pid = r.j.id || (r.j.patient && r.j.patient.id);
    let st = (await S.J('GET', '/api/state', A)).j; const p0 = (st.patients || []).find(z => z.name === 'مريض صورة'); ok(!!p0, 'المريض في الحالة');
    r = await S.J('POST', `/api/patients/${p0.id}/enter`, A); ok(r.s === 200, 'دخول المعاينة'); r = await S.J('POST', `/api/patients/${p0.id}/finish`, A, { price: 1000, paid: 500, treatment: 'قلع', notes: 'ملاحظة' });
    let bk = (await S.J('GET', '/api/backup', A)).j; ok(bk && bk.app === 'calm-clinic', 'تصدير نسخة'); ok(bk.archive.length >= 1, 'الأرشيف يحوي السجل');
    const good = bk.archive.length;
    const bad = { ...bk, archive: bk.archive.concat([{ junk: true }, { name: 5 }]) };
    bad.archive[0] = { ...bad.archive[0], images: [{ id: 'a'.repeat(10) }] };
    r = await S.J('POST', '/api/restore', A, bad);
    ok(r.s === 200 && r.j.archive === good, 'الاستعادة تنجح بالسجلات الصالحة');
    ok(r.j.skipped && r.j.skipped.archive === 2, 'يُبلَّغ عن السجلات المرفوضة (2)');
    ok(r.j.skipped.images >= 1, 'يُبلَّغ عن الصور المفقودة');
    r = await S.J('POST', '/api/restore', A, bk); ok(r.s === 200 && r.j.skipped.patients === 0 && r.j.skipped.archive === 0 && r.j.skipped.images === 0, 'نسخة سليمة: لا شيء مُسقَط');

    console.log('٣) نسخة أمان قبل الاستعادة');
    const pre = path.join(d, 'backups', 'pre-restore'); ok(fs.existsSync(pre) && fs.readdirSync(pre).length >= 1, 'مجلد pre-restore أُنشئ');
    const first = fs.readdirSync(pre).sort()[0], snap = JSON.parse(fs.readFileSync(path.join(pre, first, 'clinic.json'), 'utf8'));
    ok(Array.isArray(snap.archive) && snap.archive.length === good, 'نسخة الأمان تحوي الحالة السابقة كاملة');
    for (let i = 0; i < 3; i++) { await S.J('POST', '/api/restore', A, bk); await wait(5); }
    ok(fs.readdirSync(pre).length <= 2, 'يُحتفظ بآخر نسختين فقط');
    await S.stop();

    console.log('٤) فشل الاستعادة يعيد كل شيء كما كان');
    { const d3 = tmp(); const S3 = start(d3, { CC_TEST_RESTORE_FAIL: '1' }); await S3.ready();
      let r = await reg(S3, 'omar'); const T = r.j.token;
      await S3.J('POST', '/api/patients', T, pat('مريض قبل'));
      const stt = (await S3.J('GET', '/api/state', T)).j, w = stt.patients.find(z => z.name === 'مريض قبل');
      const jpg = await fetch(S3.base + `/api/patients/${w.id}/images`, { method: 'POST', headers: { Authorization: 'Bearer ' + T, 'Content-Type': 'image/jpeg' }, body: JPEG });
      const imgOk = jpg.status === 201; ok(imgOk, 'رفع صورة للمريض');
      const before = (await S3.J('GET', '/api/backup', T)).j;
      const nImgBefore = Object.keys(before.images).length;
      r = await S3.J('POST', '/api/restore', T, { ...before, patients: [], archive: [], clinicName: 'اسم مُغيَّر', doctorName: 'طبيب مُغيَّر', tasks: [{ text: 'مهمة دخيلة' }], wallets: { zz: { bal: 999, log: [] } } });
      ok(r.s === 500 && r.j.error === 'restore_failed', 'الاستعادة الفاشلة تُرجع خطأ واضحاً');
      const after = (await S3.J('GET', '/api/backup', T)).j;
      ok(after.patients.length === before.patients.length && after.patients.some(z => z.name === 'مريض قبل'), 'المرضى كما كانوا بعد الفشل');
      ok(nImgBefore >= 1 && Object.keys(after.images).length === nImgBefore, 'الصور كما كانت بعد الفشل (' + nImgBefore + ')');
      ok(after.clinicName === before.clinicName && after.doctorName === before.doctorName, 'اسم العيادة والطبيب لم يتغيّرا (تراجع كامل بعد تطبيق جزئي)');
      ok(!(after.tasks || []).some(k => k.text === 'مهمة دخيلة') && !(after.wallets || {}).zz, 'المهام والأوعية لم تتغيّر');
      r = await S3.J('GET', '/api/state', T); ok(r.s === 200, 'الخادم سليم ويخدم بعد الفشل');
      await S3.stop(); }

    const DAY = new Date().toISOString().slice(0, 10);
    const upload = async (S, T, pid) => (await fetch(S.base + `/api/patients/${pid}/images`, { method: 'POST', headers: { Authorization: 'Bearer ' + T, 'Content-Type': 'image/jpeg' }, body: JPEG })).status;
    const addPat = async (S, T, name) => { await S.J('POST', '/api/patients', T, pat(name)); return (await S.J('GET', '/api/state', T)).j.patients.find(z => z.name === name); };

    console.log('٥) نسخة متدفقة: صالحة، وتُبلِّغ عن الصور المفقودة وحدّ الاستعادة');
    { const d5 = tmp(), S5 = start(d5, { MAX_RESTORE_MB: '60' }); await S5.ready();
      const T = (await reg(S5, 'nora')).j.token; const w = await addPat(S5, T, 'مريض ص'); ok(await upload(S5, T, w.id) === 201, 'رفع صورة');
      let res = await fetch(S5.base + '/api/backup', { headers: { Authorization: 'Bearer ' + T } }); const raw = await res.text(); let bk; try { bk = JSON.parse(raw); } catch (e) {}
      ok(res.status === 200 && bk && bk.app === 'calm-clinic', 'النسخة المتدفقة JSON صالح');
      ok(Object.keys(bk.images).length === 1 && bk.missingImages === 0, 'الصورة مضمّنة ولا مفقود');
      ok(bk.restoreLimit === 60e6, 'حدّ الاستعادة المضبوط (MAX_RESTORE_MB) مكتوب في النسخة');
      const cid = fs.readdirSync(path.join(d5, 'img'))[0], f = path.join(d5, 'img', cid, fs.readdirSync(path.join(d5, 'img', cid))[0]); fs.unlinkSync(f);
      bk = (await S5.J('GET', '/api/backup', T)).j; ok(bk && bk.missingImages === 1 && Object.keys(bk.images).length === 0, 'صورة تعذّرت قراءتها تُحصى في missingImages ولا تُسقَط بصمت');
      await wait(200); ok(/تعذّرت قراءة صورة/.test(S5.err()), 'وتُسجَّل في سجل الخادم');
      await S5.stop(); }

    console.log('٦) استعادة نسخة قديمة لا تمسح ما غاب منها');
    { const d6 = tmp(), S6 = start(d6); await S6.ready(); const T = (await reg(S6, 'hana')).j.token;
      const bk = (await S6.J('GET', '/api/backup', T)).j;
      const bkg = { id: 'a1b2c3d4e5', name: 'حجز', phone: '0550000001', date: '2031-01-01', time: '10:00', note: '', status: 'ok' };
      let r = await S6.J('POST', '/api/restore', T, { ...bk, wallets: { k1: { bal: 700, log: [] } }, bookings: [bkg] }); ok(r.s === 200, 'تهيئة أوعية وحجز');
      let b2 = (await S6.J('GET', '/api/backup', T)).j; ok(b2.wallets.k1 && b2.wallets.k1.bal === 700 && b2.bookings.length === 1, 'الأوعية والحجز موجودان');
      const old = { ...bk }; delete old.wallets; delete old.bookings; delete old.appts; delete old.lab;
      r = await S6.J('POST', '/api/restore', T, old); ok(r.s === 200, 'استعادة نسخة بلا هذه المفاتيح');
      b2 = (await S6.J('GET', '/api/backup', T)).j; ok(b2.wallets.k1 && b2.wallets.k1.bal === 700, 'الأوعية لم تُمسح');
      ok(b2.bookings.length === 1, 'الحجوزات لم تُمسح');
      r = await S6.J('POST', '/api/restore', T, { ...bk, wallets: {}, bookings: [] }); b2 = (await S6.J('GET', '/api/backup', T)).j;
      ok(!b2.wallets.k1 && b2.bookings.length === 0, 'كائن/مصفوفة فارغة صريحة = مسح (السلوك المقصود)');
      await S6.stop(); }

    console.log('٧) اللقطة اليومية');
    { const d7 = tmp(), S7 = start(d7, { SNAPSHOT_FIRST_MS: '300', SNAPSHOT_EVERY_MS: '700' }); await S7.ready();
      const T = (await reg(S7, 'sami')).j.token; const w = await addPat(S7, T, 'مريض أ'); await upload(S7, T, w.id); await wait(1300);
      const sf = path.join(d7, 'backups', `db-${DAY}.json`); ok(fs.existsSync(sf), 'لقطة اليوم موجودة');
      let snap = JSON.parse(fs.readFileSync(sf, 'utf8')); ok(Object.keys(snap.sessions).length === 0, 'اللقطة بلا جلسات دخول');
      ok((fs.statSync(sf).mode & 0o777) === 0o600, 'صلاحيات اللقطة 600');
      const cid = fs.readdirSync(path.join(d7, 'img'))[0], iname = fs.readdirSync(path.join(d7, 'img', cid))[0];
      const lnk = path.join(d7, 'backups', 'img-' + DAY, cid, iname); ok(fs.existsSync(lnk) && fs.statSync(lnk).ino === fs.statSync(path.join(d7, 'img', cid, iname)).ino, 'صورة اللقطة رابط صلب (بلا مضاعفة مساحة)');
      await addPat(S7, T, 'مريض ب'); await wait(1300); snap = JSON.parse(fs.readFileSync(sf, 'utf8'));
      ok(Object.values(snap.clinics)[0].patients.length === 2, 'اللقطة تُحدَّث لآخر حالة في اليوم');
      let r = await S7.J('POST', '/api/clinic/wipe', T, { password: 'password1' }); ok(r.s === 200, 'مسح بيانات العيادة'); await wait(1300);
      snap = JSON.parse(fs.readFileSync(sf, 'utf8')); ok(Object.values(snap.clinics)[0].patients.length === 2, 'لقطة اليوم لا تُستبدل بحالة أقل بكثير (حماية)');
      ok(/لم تُحدَّث لقطة اليوم/.test(S7.err()), 'تحذير في السجل');
      ok(!fs.existsSync(path.join(d7, 'backups', 'img-' + DAY, cid)), 'مسح بيانات العيادة يحذف صور لقطاتها أيضاً');
      await S7.stop(); }

    console.log('٨) أداة استعادة اللقطة');
    { const d8 = tmp(), S8 = start(d8, { SNAPSHOT_FIRST_MS: '300', SNAPSHOT_EVERY_MS: '60000' }); await S8.ready();
      const T = (await reg(S8, 'laila')).j.token; const w = await addPat(S8, T, 'مريض مهم'); await upload(S8, T, w.id); await wait(1000); await S8.stop();
      for (const n of ['db.json', 'db.json.bak']) fs.rmSync(path.join(d8, n), { force: true }); fs.rmSync(path.join(d8, 'img'), { recursive: true, force: true });   // محاكاة ضياع البيانات
      const run = args => require('child_process').spawnSync(process.execPath, [path.join(__dirname, '..', 'tools', 'restore-snapshot.js'), ...args], { env: { ...process.env, DATA_DIR: d8, PORT: '1' }, encoding: 'utf8' });
      let o = run([]); ok(o.status === 0 && o.stdout.includes(DAY), 'الأداة تسرد اللقطات');
      o = run([DAY]); ok(o.status === 0 && !fs.existsSync(path.join(d8, 'db.json')), 'المعاينة لا تغيّر شيئاً');
      o = run([DAY, '--yes']); ok(o.status === 0 && fs.existsSync(path.join(d8, 'db.json')), 'الاستعادة تعيد db.json');
      const S9 = start(d8); await S9.ready(); const lg = await S9.J('POST', '/api/login/doctor', null, { username: 'laila', password: 'password1' }); ok(lg.s === 200, 'الدخول ينجح بعد الاستعادة');
      const bk = (await S9.J('GET', '/api/backup', lg.j.token)).j; ok(bk.patients.some(z => z.name === 'مريض مهم') && Object.keys(bk.images).length === 1 && bk.missingImages === 0, 'المريض وصورته عادا بالكامل');
      await S9.stop();
      o = run(['1999-01-01']); ok(o.status !== 0, 'تاريخ غير موجود يُرفض'); }

    console.log(`\nنجحت كل الاختبارات: ${pass}`);
  } catch (e) { console.error('✗ فشل:', e.message); process.exitCode = 1; }
})();
