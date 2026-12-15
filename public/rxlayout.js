'use strict';
/* عيادتي الذكية — مصمّم تخطيط الوصفة الطبية.
   كل عنصر (شعار، اسم العيادة، الطبيب، المريض، الأدوية، التوقيع، خطوط، نصوص حرة) يوضع بالمليمتر على الورقة
   مع التحكم في الحجم والخط والمحاذاة واللون. يُحفظ في قالب العيادة على الخادم (rxTpl.lay).
   إن لم يُحفظ تخطيط يبقى التخطيط الكلاسيكي كما هو. يعتمد على rx.js وapp.js. */

Object.assign(L.ar, {
  rxl_sk: 'خط مائل بعد آخر دواء (يمنع إضافة أدوية بعد الطباعة)', rxl_skb: 'نهاية الخط المائل — Y (مم)', rxl_skt: 'سماكة الخط المائل (مم)', rxl_skd: 'اتجاه الخط المائل', rxl_skd_a: '↗ من أسفل اليسار', rxl_skd_b: '↖ من أسفل اليمين',
  rxl_u: 'تسطير', rxl_bg: 'خلفية بيضاء (يغطي الخط خلفه)', rxl_dir: 'اتجاه النص', rxl_dir_auto: 'تلقائي', rxl_ffb: 'الخط', rxl_stl: 'نوع الخط', rxl_st_solid: 'متصل', rxl_st_dashed: 'متقطّع', rxl_st_dotted: 'منقّط', rxl_st_double: 'مزدوج',
  rxl_tokens: 'يمكن كتابة {patient} {age} {date} {clinic} {doctor} {spec} {phone} {address} داخل النص فتُستبدل ببيانات الوصفة.',
  rxl_preset: '📄 تصميم 1', rxl_preset_c: 'استبدال التخطيط الحالي بقالب «ترويسة عيادة أسنان» (شعار في الوسط، كتلتان نصيّتان، خطوط، تذييل)؟ يمكنك تعديل كل شيء بعده.',
  rxl_prev: 'معاينة الوصفة بالتخطيط المحفوظ', rxl_print_go: 'متابعة الطباعة', rxl_print_tip: '🖨️ حجم الصفحة {s}. في نافذة الطباعة اختر «حجم الورق» = {n} (وإن لم يظهر فاضبطه في خصائص الطابعة)', rxl_btn: 'تعديل التخطيط', rxl_title: '🎨 مصمّم تخطيط الوصفة', rxl_paper: 'الورقة', rxl_w: 'العرض (مم)', rxl_h: 'الارتفاع (مم)', rxl_swap: 'تبديل الاتجاه ↔',
  rxl_grid: 'خطوة التحريك', rxl_nogrid: 'حرّة', rxl_zoom: 'التكبير', rxl_font: 'نوع الخط', rxl_ff_def: 'الافتراضي', rxl_ff_serif: 'مزخرف (Serif)', rxl_ff_sans: 'بسيط', rxl_ff_mono: 'ثابت العرض',
  rxl_blocks: 'العناصر', rxl_show: 'إظهار العنصر', rxl_x: 'X — من اليسار (مم)', rxl_y: 'Y — من الأعلى (مم)', rxl_bw: 'العرض (مم)', rxl_bh: 'الارتفاع (مم)', rxl_fs: 'حجم الخط (pt)',
  rxl_bold: 'عريض', rxl_it: 'مائل', rxl_col: 'اللون', rxl_th: 'السماكة (مم)', rxl_ds: 'متقطّع', rxl_txt: 'النص', rxl_lh: 'تباعد الأسطر', rxl_gap: 'المسافة بين الأدوية (مم)', rxl_num: 'ترقيم الأدوية',
  rxl_addt: '＋ نص حر', rxl_addr: '＋ خط', rxl_remove: 'إزالة هذا العنصر', rxl_reset: 'استعادة التخطيط الافتراضي', rxl_classic: 'تصميم 2 (كلاسيكي)', rxl_classic_c: 'اعتماد «تصميم 2» (الكلاسيكي) للطباعة؟ تصميمك المخصّص لا يُحذف: يبقى محفوظاً ويعود حين تفتح المصمّم وتحفظه.',
  rxl_save: 'حفظ التخطيط', rxl_cancel: 'إغلاق بلا حفظ', rxl_test: '🖨️ طباعة تجريبية', rxl_saved: 'حُفظ تخطيط الوصفة', rxl_reset_c: 'استعادة المواضع والأحجام الافتراضية؟',
  rxl_hint: 'اسحب أي عنصر لتحريكه، واسحب المربع الصغير في زاويته لتغيير عرضه. الأسهم تحرّك بدقة (Shift = ×5).', rxl_sample: 'اسم المريض', rxl_cust: 'نص جديد', rxl_close_c: 'إغلاق بدون حفظ التغييرات؟',
  rxl_al_l: 'يسار', rxl_al_c: 'وسط', rxl_al_r: 'يمين', rxl_al: 'المحاذاة', rxl_none: 'اختر عنصراً من الورقة أو من القائمة', rxl_content: 'محتوى النص', rxl_logo_pick: 'اختيار شعار', rxl_logo_rm: 'إزالة الشعار', rxl_logo_bad: 'تعذّر قراءة الصورة',
  rxlb_logo: 'الشعار', rxlb_clinic: 'اسم العيادة', rxlb_doctor: 'اسم الطبيب', rxlb_spec: 'التخصص', rxlb_contact: 'الهاتف والعنوان', rxlb_date: 'التاريخ', rxlb_patient: 'اسم المريض', rxlb_age: 'العمر',
  rxlb_qr: 'رمز QR لحجز موعد', rxl_qr_hint: 'يوجّه المريض إلى صفحة حجز الموعد، ويتغير تلقائياً إذا تغيّر رمز صفحة الحجز. اسحبه لتغيير مكانه وغيّر العرض لتكبيره أو تصغيره. يظهر على الورقة الأولى فقط.', rxlb_title: 'عنوان الوصفة ℞', rxlb_list: 'قائمة الأدوية', rxlb_sign: 'التوقيع والختم', rxlb_rule1: 'خط 1', rxlb_rule2: 'خط 2', rxlb_rule3: 'خط 3',
  rxlb_t1: 'نص حر 1', rxlb_t2: 'نص حر 2', rxlb_t3: 'نص حر 3', rxlb_t4: 'نص حر 4', rxlb_t5: 'نص حر 5', rxlb_t6: 'نص حر 6'
});
Object.assign(L.en, {
  rxl_sk: 'Diagonal line after the last drug (prevents adding drugs after printing)', rxl_skb: 'Diagonal line end — Y (mm)', rxl_skt: 'Diagonal line thickness (mm)', rxl_skd: 'Diagonal direction', rxl_skd_a: '↗ from bottom-left', rxl_skd_b: '↖ from bottom-right',
  rxl_u: 'Underline', rxl_bg: 'White background (covers the line behind)', rxl_dir: 'Text direction', rxl_dir_auto: 'Auto', rxl_ffb: 'Font', rxl_stl: 'Line style', rxl_st_solid: 'Solid', rxl_st_dashed: 'Dashed', rxl_st_dotted: 'Dotted', rxl_st_double: 'Double',
  rxl_tokens: 'You can type {patient} {age} {date} {clinic} {doctor} {spec} {phone} {address} in the text; they are replaced with the prescription data.',
  rxl_preset: '📄 Design 1', rxl_preset_c: 'Replace the current layout with the “dental clinic letterhead” template (centered logo, two text blocks, lines, footer)? You can edit everything afterwards.',
  rxl_prev: 'Preview with your saved layout', rxl_print_go: 'Continue to print', rxl_print_tip: '🖨️ Page size {s}. In the print dialog set "Paper size" = {n} (or set it in the printer preferences)', rxl_btn: 'Customize prescription layout', rxl_title: '🎨 Prescription layout designer', rxl_paper: 'Paper', rxl_w: 'Width (mm)', rxl_h: 'Height (mm)', rxl_swap: 'Swap orientation ↔',
  rxl_grid: 'Move step', rxl_nogrid: 'Free', rxl_zoom: 'Zoom', rxl_font: 'Font family', rxl_ff_def: 'Default', rxl_ff_serif: 'Serif', rxl_ff_sans: 'Sans', rxl_ff_mono: 'Monospace',
  rxl_blocks: 'Elements', rxl_show: 'Show element', rxl_x: 'X — from left (mm)', rxl_y: 'Y — from top (mm)', rxl_bw: 'Width (mm)', rxl_bh: 'Height (mm)', rxl_fs: 'Font size (pt)',
  rxl_bold: 'Bold', rxl_it: 'Italic', rxl_col: 'Color', rxl_th: 'Thickness (mm)', rxl_ds: 'Dashed', rxl_txt: 'Text', rxl_lh: 'Line spacing', rxl_gap: 'Gap between drugs (mm)', rxl_num: 'Number the drugs',
  rxl_addt: '＋ Free text', rxl_addr: '＋ Line', rxl_remove: 'Remove this element', rxl_reset: 'Restore default layout', rxl_classic: 'Design 2 (classic)', rxl_classic_c: 'Switch to “Design 2” (classic) for printing? Your custom design is NOT deleted: it stays saved and comes back when you open the designer and save it.',
  rxl_save: 'Save layout', rxl_cancel: 'Close without saving', rxl_test: '🖨️ Test print', rxl_saved: 'Prescription layout saved', rxl_reset_c: 'Restore default positions and sizes?',
  rxl_hint: 'Drag any element to move it; drag the small square at its corner to resize its width. Arrow keys nudge precisely (Shift = ×5).', rxl_sample: 'Patient name', rxl_cust: 'New text', rxl_close_c: 'Close without saving changes?',
  rxl_al_l: 'Left', rxl_al_c: 'Center', rxl_al_r: 'Right', rxl_al: 'Alignment', rxl_none: 'Pick an element on the page or in the list', rxl_content: 'Text content', rxl_logo_pick: 'Choose logo', rxl_logo_rm: 'Remove logo', rxl_logo_bad: 'Could not read the image',
  rxlb_logo: 'Logo', rxlb_clinic: 'Clinic name', rxlb_doctor: 'Doctor name', rxlb_spec: 'Specialty', rxlb_contact: 'Phone & address', rxlb_date: 'Date', rxlb_patient: 'Patient name', rxlb_age: 'Age',
  rxlb_qr: 'Booking QR code', rxl_qr_hint: 'Sends the patient to the appointment booking page and updates automatically if the booking page code changes. Drag it to move; change the width to resize. Shown on the first sheet only.', rxlb_title: 'Prescription title ℞', rxlb_list: 'Drug list', rxlb_sign: 'Signature & stamp', rxlb_rule1: 'Line 1', rxlb_rule2: 'Line 2', rxlb_rule3: 'Line 3',
  rxlb_t1: 'Free text 1', rxlb_t2: 'Free text 2', rxlb_t3: 'Free text 3', rxlb_t4: 'Free text 4', rxlb_t5: 'Free text 5', rxlb_t6: 'Free text 6'
});

Object.assign(L.ar, { set_rxl: 'تخطيط الوصفة الطبية', set_rxl_sub: 'صمّم الترويسة والشعار ومواضع الأدوية والتوقيع وحجم الورق', set_rxl_btn: 'فتح المصمّم', rxpv_set: 'نافذة تعديل البيانات قبل الطباعة', rxpv_set_sub: 'الاسم واللقب وتاريخ الوصفة وتاريخ الميلاد', rxpv_title: '🖨️ بيانات الوصفة قبل الطباعة', rxpv_hint: 'التعديل هنا للطباعة فقط ولا يغيّر ملف المريض.', rxpv_name: 'الاسم واللقب', rxpv_date: 'تاريخ الوصفة', rxpv_birth: 'تاريخ الميلاد (السنة أو التاريخ الكامل)', rxpv_birth_ph: '1990 أو 14/05/1990', rxpv_print: 'طباعة', rxpv_cancel: 'إلغاء', rxpv_bad: 'تاريخ الميلاد غير صحيح — اكتب السنة أو التاريخ كاملاً مثل 14/05/1990' });
Object.assign(L.en, { set_rxl: 'Prescription layout', set_rxl_sub: 'Design the header, logo, drug list, signature and paper size', set_rxl_btn: 'Open designer', rxpv_set: 'Edit details before printing', rxpv_set_sub: 'Full name, prescription date and date of birth', rxpv_title: '🖨️ Prescription details before printing', rxpv_hint: 'Changes here apply to this print only and do not alter the patient file.', rxpv_name: 'Full name', rxpv_date: 'Prescription date', rxpv_birth: 'Date of birth (year or full date)', rxpv_birth_ph: '1990 or 14/05/1990', rxpv_print: 'Print', rxpv_cancel: 'Cancel', rxpv_bad: 'Invalid date of birth — enter the year or a full date like 14/05/1990' });
/* بطاقة في الإعدادات (للطبيب) تفتح المصمّم مباشرة دون المرور بنافذة الوصفة */
function rxlInjectSettings() {
  if (!S.me || S.me.role !== 'doctor') return;
  $$('#doctorScreen .settings-container-box').forEach(box => {
    if ($('[data-act="rxlOpenSet"]', box)) return;
    const el = document.createElement('div'); el.className = 'settings-card doc-only';
    el.innerHTML = `<div class="settings-item"><div><strong data-i18n="set_rxl"></strong><div class="hint" data-i18n="set_rxl_sub"></div></div><button type="button" class="btn-action btn-green" data-act="rxlOpenSet">🎨 <span data-i18n="set_rxl_btn"></span></button></div><div class="settings-item"><div><strong data-i18n="rxpv_set"></strong><div class="hint" data-i18n="rxpv_set_sub"></div></div><label class="toggle-switch"><input type="checkbox" class="rxPvToggle"><span class="slider"></span></label></div>`;
    const ap = $('[data-m="set_apptModal"]', box), host = ap && ap.closest('.settings-card');
    if (host) host.insertAdjacentElement('afterend', el); else box.appendChild(el);
  });
  $$('.rxPvToggle').forEach(i => { i.checked = rxpvOn(); });
}

const RXL_BASE = ['logo', 'clinic', 'doctor', 'spec', 'contact', 'date', 'patient', 'age', 'title', 'list', 'sign', 'qr'];
const RXL_RULES = Array.from({ length: 12 }, (_, i) => 'rule' + (i + 1)), RXL_FREE = Array.from({ length: 30 }, (_, i) => 't' + (i + 1));
const RXL_IDS = [...RXL_BASE, ...RXL_RULES, ...RXL_FREE];
const RXL_REND = ['logo', ...RXL_RULES, ...RXL_BASE.slice(1), ...RXL_FREE];   // الخطوط تُرسم أولاً لتغطيها النصوص ذات الخلفية البيضاء
const RXL_EXTRA = /^(t\d+|rule([3-9]|1[0-2]))$/;
const RXL_PAPERS = { A4: [210, 297], A5: [148, 210], A6: [105, 148], LETTER: [216, 279] };
const RXL_FF = { serif: "Georgia,'Times New Roman',serif", sans: "'Segoe UI',Tahoma,Arial,sans-serif", mono: "'Courier New',monospace" };
const RXL_PXMM = 96 / 25.4;
const RXL = { lay: null, sel: 'clinic', k: 1, drag: null, dir: 'rtl' };
const rxlKind = id => id === 'logo' ? 'img' : id === 'qr' ? 'qr' : /^rule/.test(id) ? 'rule' : id === 'list' ? 'list' : /^t\d+$/.test(id) ? 'free' : 'text';
const rxlName = id => { if (RXL.mode === 'inv' && (id === 'list' || id === 'title')) return t(id === 'list' ? 'rxl_inv_list' : 'rxl_inv_ttl'); const m = /^(t|rule)(\d+)$/.exec(id); return m ? t('rxlb_' + m[1] + '1').replace(/\d+\s*$/, '').trim() + ' ' + m[2] : t('rxlb_' + id); };
const rxlNum = v => Math.round(v * 100) / 100;

function rxlDefault(w, h, dir) {
  const rtl = dir === 'rtl', m = Math.round(w * 0.07), cw = w - 2 * m, side = Math.round(cw * 0.2), dw = Math.round(cw * 0.25), tx = m + side + 4, tw = cw - 2 * (side + 4);
  const startAl = rtl ? 'right' : 'left', endAl = rtl ? 'left' : 'right', pw = rxlNum(cw * 0.62), aw = rxlNum(cw - pw);
  const extra = (y) => ({ x: m, y, w: rxlNum(cw * 0.5), fs: 12, vis: 0, al: startAl, txt: '' });
  return {
    logo: { x: rtl ? w - m - side : m, y: 10, w: side, h: 24, vis: 1 },
    date: { x: rtl ? m : w - m - dw, y: 12, w: dw, fs: 10.5, al: endAl, vis: 1 },
    clinic: { x: tx, y: 11, w: tw, fs: 18, b: 1, al: 'center', vis: 1 },
    doctor: { x: tx, y: 21, w: tw, fs: 13, al: 'center', vis: 1 },
    spec: { x: tx, y: 28, w: tw, fs: 11, al: 'center', vis: 1 },
    contact: { x: tx, y: 34, w: tw, fs: 10.5, al: 'center', col: '#333333', vis: 1 },
    rule1: { x: m, y: 42, w: cw, th: 0.6, vis: 1 },
    patient: { x: rtl ? m + aw : m, y: 47, w: pw, fs: 12, al: startAl, vis: 1 },
    age: { x: rtl ? m : m + pw, y: 47, w: aw, fs: 12, al: endAl, vis: 1 },
    rule2: { x: m, y: 55, w: cw, th: 0.3, ds: 1, vis: 1 },
    title: { x: m, y: 59, w: cw, fs: 26, b: 1, al: startAl, vis: 1 },
    list: { x: m, y: 79, w: cw, fs: 14, lh: 1.5, gap: 4, num: 1, al: startAl, vis: 1 },
    sign: { x: rtl ? m : w - m - 55, y: rxlNum(h - 45), w: 55, fs: 11, al: 'center', vis: 1 },
    qr: { x: rtl ? w - m - 20 : m, y: rxlNum(h - 48), w: 20, vis: 0 },
    rule3: { x: m, y: 100, w: cw, th: 0.3, vis: 0 },
    ...Object.fromEntries(RXL_RULES.slice(3).map(id => [id, { x: m, y: 100, w: cw, th: 0.3, vis: 0 }])),
    ...Object.fromEntries(RXL_FREE.map((id, i) => [id, extra(100 + (i % 6) * 10)]))
  };
}
/* تخطيط الفاتورة الافتراضي (A5): نفس كتل الوصفة؛ «قائمة الأدوية» تصبح جدول الفاتورة والمجاميع */
function rxlInvDefault(dir) {
  const lay = rxlNew(148, 210, dir), B = lay.blocks;
  Object.assign(B.title, { fs: 16, al: 'center', y: 46 }); Object.assign(B.list, { y: 68, fs: 11, w: B.list.w }); Object.assign(B.sign, { vis: 0 }); B.rule2.y = 44;
  Object.assign(B.patient, { y: 55 }); B.date.fs = 9; Object.assign(B.age, { vis: 0 }); B.patient.w = rxlNum(lay.w * 0.86 * 0.62);
  return lay;
}
Object.assign(L.ar, { rxl_hist: 'استرجاع نسخة سابقة من التصميم', rxl_inv_list: 'جدول الفاتورة والمجاميع', rxl_inv_ttl: 'عنوان الفاتورة', rxl_inv_title: 'تصميم الفاتورة', rxl_inv_default: 'العودة للتصميم الافتراضي', rxl_inv_default_c: 'حذف تصميم الفاتورة المخصّص والعودة إلى التصميم الافتراضي؟', rxl_tokens_inv: 'يمكن كتابة {patient} {date} {no} {birth} {pn} {insured} {payer} {total} {net} {paid} {rem} {count} {clinic} {doctor} {spec} {phone} {address} داخل النص فتُستبدل ببيانات الفاتورة. «قائمة الأدوية» هنا هي جدول الفاتورة والمجاميع: حرّكها وغيّر عرضها وحجم خطها.' });
Object.assign(L.en, { rxl_hist: 'Restore a previous design version', rxl_inv_list: 'Invoice table & totals', rxl_inv_ttl: 'Invoice title', rxl_inv_title: 'Invoice design', rxl_inv_default: 'Back to default design', rxl_inv_default_c: 'Delete the custom invoice design and go back to the default one?', rxl_tokens_inv: 'You can type {patient} {date} {no} {birth} {pn} {insured} {payer} {total} {net} {paid} {rem} {count} {clinic} {doctor} {spec} {phone} {address} in the text; they are replaced with the invoice data. “Drug list” here is the invoice table and totals: move it and change its width and font size.' });
const rxlNew = (w, h, dir) => ({ w, h, grid: 1, ff: '', blocks: rxlDefault(w, h, dir) });
function rxlMerge(lay, dir) {
  const d = rxlDefault(lay.w, lay.h, dir), o = {};
  for (const id of RXL_IDS) o[id] = Object.assign({}, d[id], (lay.blocks || {})[id] || {});
  return o;
}

/* ---------- الرسم (للطباعة وللمعاينة وللمصمّم) ---------- */
function rxlRender(lay, T, lines, pat, ts, o) {
  o = o || {};
  const L = T.L, dir = L.dir, B = rxlMerge(lay, dir), d = new Date(ts).toLocaleDateString(L.loc, { dateStyle: 'long' });
  const age = pat && pat.birthYear ? new Date(ts).getFullYear() - pat.birthYear : (o.design ? 30 : null);
  const contact = [T.phone ? `${L.phone}: ${T.phone}` : '', T.address].filter(Boolean).join(' · ');
  const content = {
    clinic: T.clinic, doctor: T.doctor, spec: T.spec, contact, date: `${L.date}: ${d}`,
    patient: `${L.patient}: <b>${esc(pat && pat.name || (o.design ? t('rxl_sample') : ''))}</b>`, age: age == null ? '' : `${L.age}: <b>${age} ${L.years}</b>`
  };
  const parts = [];
  const tok = { patient: esc(pat && pat.name || (o.design ? t('rxl_sample') : '')), age: age == null ? '' : `${age} ${L.years}`, date: d, clinic: esc(T.clinic), doctor: esc(T.doctor), spec: esc(T.spec), phone: esc(T.phone), address: esc(T.address) };
  if (o.doc && o.doc.tok) Object.assign(tok, o.doc.tok);
  for (const id of RXL_REND) {
    let b = B[id]; if (!b.vis) continue; const kind = rxlKind(id);
    if (o.back) {   // ورقة الظهر: بلا ترويسة ولا بيانات المريض؛ الأدوية من أعلى الورقة ثم التذييل (الخطوط والكتابة الأخيرة)
      if (id !== 'list' && B.list.vis && b.y <= B.list.y + 6) continue;
      if (id === 'list') b = Object.assign({}, b, { y: rxlBackY(B.list.y) });
    }
    let st = `left:${b.x}mm;top:${b.y}mm;width:${b.w}mm;`, inner = '';
    if (kind === 'rule') {
      const th = b.th || 0.5; st += `height:${o.design ? Math.max(th, 2.5) : th}mm;`;
      inner = `<div style="position:absolute;left:0;right:0;top:0;border-top:${th}mm ${['solid', 'dashed', 'dotted', 'double'].includes(b.st) ? b.st : (b.ds ? 'dashed' : 'solid')} ${b.col || '#000'}"></div>`;
    } else if (kind === 'qr') {   // رمز QR صغير يوجّه إلى صفحة الحجز؛ يُحسب عند كل طباعة من رمز العيادة الحالي فيتغير برمز صفحة الحجز
      if (o.back) continue;
      const lk = typeof bookLink === 'function' ? bookLink() : '';
      st += `height:${b.w}mm;`; inner = (S.me && S.me.code) || o.design ? `<div style="width:100%;height:100%" class="rxl-qr">${QR.svg(lk, { margin: 1 })}</div>` : '';
    } else if (kind === 'img') {
      st += `height:${b.h || 24}mm;`;
      inner = T.logo ? `<img src="${esc(T.logo)}" alt="" style="width:100%;height:100%;object-fit:contain;display:block">` : (o.design ? `<div class="rxl-logoph">LOGO</div>` : '');
    } else {
      st += `font-size:${rxlNum((b.fs || 12) * (kind === 'list' && o.fk ? o.fk : 1))}pt;font-weight:${b.b ? 700 : 400};font-style:${b.i ? 'italic' : 'normal'};text-align:${b.al || ((b.dr || dir) === 'rtl' ? 'right' : 'left')};color:${b.col || '#000'};direction:${b.dr || dir};${b.u ? 'text-decoration:underline;' : ''}${b.bg ? 'background:#fff;padding:0 1.5mm;' : ''}${RXL_FF[b.bf] ? 'font-family:' + RXL_FF[b.bf] + ';' : ''}${b.lh && kind !== 'list' ? 'line-height:' + b.lh + ';' : ''}`;
      if (kind === 'list' && o.doc) {   // مستند طبي: نص المستند يحلّ محل قائمة الأدوية بنفس الموضع والخط
        st += `line-height:${b.lh || 1.5};`;
        if (o.doc.html) inner = `<div class="qp-in" style="--b:${rxlNum((b.fs || 12) * (o.fk || 1) * 0.3528 / 3.6)}mm">${o.doc.html}</div>`;   // فاتورة: HTML يبنيه quote.js (مُهرَّب هناك)
        else inner = `<div style="white-space:pre-wrap">${esc(o.doc.body || '')}</div>`;
      } else if (kind === 'list') {
        const ls = lines && lines.length ? lines : (o.design ? [{ name: 'Amoxicilline 1g', form: 'cp', dose: '1 cp', freq: '3x/j', dur: '7 j', note: '' }, { name: 'Paracétamol 500mg', form: '', dose: '1 cp', freq: 'si douleur', dur: '3 j', note: '' }] : []);
        st += `line-height:${b.lh || 1.5};`;
        const s0 = o.slice ? o.slice[0] : 0, ls2 = o.slice ? ls.slice(o.slice[0], o.slice[1]) : ls;
        inner = ls2.map((l, i) => `<div style="margin-bottom:${b.gap == null ? 4 : b.gap}mm;break-inside:avoid${o.del ? ';position:relative' : ''}">${o.del ? `<button type="button" class="rxl-del" data-act="rxDel" data-i="${s0 + i}" title="${esc(t('rx_del'))}" aria-label="${esc(t('rx_del'))}">✕</button>` : ''}${b.num === 0 ? '' : (s0 + i + 1) + '. '}<b>${esc(l.name)}</b>${l.form ? ` <span style="font-size:.85em">${esc(l.form)}</span>` : ''}${rxPoso(l) ? `<div style="font-size:.88em;margin-inline-start:${b.num === 0 ? 0 : 1.4}em">${esc(rxPoso(l))}</div>` : ''}${l.note ? `<div style="font-size:.8em;font-style:italic;margin-inline-start:${b.num === 0 ? 0 : 1.4}em">${esc(l.note)}</div>` : ''}</div>`).join('');
      } else if (kind === 'free') {
        st += 'white-space:pre-wrap;'; inner = esc(b.txt || (o.design ? t('rxl_cust') : '')).replace(/\{(\w+)\}/g, (x, k) => Object.prototype.hasOwnProperty.call(tok, k) ? tok[k] : x);
      } else if (id === 'title' && o.doc) {
        inner = esc(o.doc.title || '');
      } else if (id === 'title') {
        inner = `℞ <span style="font-size:.5em;font-weight:400;margin-inline-start:2mm">${esc(L.title)}</span>`;
      } else if (id === 'sign') {
        st += 'border-top:.3mm solid #000;padding-top:1mm;'; inner = esc(L.sign);
      } else if (id === 'patient' || id === 'age' || id === 'date') {
        inner = content[id];
      } else {
        inner = content[id] ? esc(content[id]) : (o.design ? `<span class="rxl-ph">${esc(rxlName(id))}</span>` : '');
      }
    }
    if (kind === 'list' && b.sk && !o.doc && !o.noSk && !o.measure && inner) {   // خط مائل يملأ المساحة الفارغة بعد آخر دواء حتى y = b.skb فلا يمكن إضافة دواء بخط اليد بعد الطباعة
      const bot = Math.min(lay.h, b.skb || (lay.h - 20)), H = Math.max(8, rxlNum(bot - b.y)), sw = rxlNum((b.skt || 0.35) * RXL_PXMM);
      st += `height:${H}mm;display:flex;flex-direction:column;`;
      inner = `<div style="flex:none">${inner}</div><div style="flex:1 1 0;min-height:0;position:relative"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible"><line x1="${b.skd === 'b' ? 100 : 0}" y1="100" x2="${b.skd === 'b' ? 0 : 100}" y2="0" stroke="${b.col || '#000'}" stroke-width="${sw}" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg></div>`;
    }
    if (!inner && !o.design && kind !== 'rule') continue;
    parts.push(`<div class="rb${o.design && RXL.sel === id ? ' sel' : ''}" data-b="${id}" style="${st}">${inner}${o.design ? '<i class="rs"></i>' : ''}</div>`);
  }
  const ff = RXL_FF[lay.ff] ? `font-family:${RXL_FF[lay.ff]};` : '';
  const z = o.zoom ? `zoom:${Math.min(1, (o.zw || (window.innerWidth - 70)) / (lay.w * RXL_PXMM)).toFixed(3)};` : '';
  return `<div class="rxl${o.design ? ' rxl-dz' : ''}" style="width:${lay.w}mm;height:${lay.h - (o.design ? 0 : 1)}mm;${ff}${z}">${parts.join('')}</div>`;
}


/* ---------- ملاءمة الأدوية: صفحة واحدة بتصغير محدود، وإلا صفحة ثانية بالخط الكامل ---------- */
/*PLAN-START*/
function rxlPlanPages(n, measure, avail, steps, gapPx, avail2) {
  if (avail2 == null) avail2 = avail;
  if (!n) return [{ s: 0, e: 0, fk: 1, last: true }];
  for (const k of steps) { if (measure(k).total <= avail) return [{ s: 0, e: n, fk: k, last: true }]; }
  const items = measure(1).items, pages = []; let s = 0, acc = 0;
  for (let i = 0; i < n; i++) {
    const h = items[i];
    if (i > s && acc + h - (gapPx || 0) > (pages.length ? avail2 : avail)) { pages.push({ s, e: i, fk: 1, last: false }); s = i; acc = 0; }
    acc += h;
  }
  pages.push({ s, e: n, fk: 1, last: true }); return pages;
}
/*PLAN-END*/
const rxlBackY = y => Math.min(y, 12);   // بداية قائمة الأدوية على ظهر الوصفة (مم)
function rxlListBottom(lay, dir) {
  const B = rxlMerge(lay, dir), l = B.list; let bot = lay.h - 8;
  if (l.sk && l.skb) bot = Math.min(bot, l.skb);
  for (const id of RXL_IDS) { if (id === 'list') continue; const b = B[id]; if (b.vis && b.y > l.y + 6) bot = Math.min(bot, b.y - 1.5); }
  return bot;
}
function rxlPages(lay, T, lines, pat, ts) {
  const n = lines ? lines.length : 0, one = [{ s: 0, e: n, fk: 1, last: true }];
  if (n < 2 || typeof document === 'undefined' || !document.body) return one;
  const l = rxlMerge(lay, T.L.dir).list; if (!l.vis) return one;
  const avail = (rxlListBottom(lay, T.L.dir) - l.y) * RXL_PXMM; if (avail < 60) return one;
  const gapPx = (l.gap == null ? 4 : l.gap) * RXL_PXMM, fs = l.fs || 12;
  const steps = [1, 0.95, 0.9, 0.85].filter(k => k === 1 || fs * k >= 10);   // لا يُصغَّر الخط تحت 10pt فيبقى مقروءاً
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none'; document.body.appendChild(host);
  const measure = k => {
    host.innerHTML = rxlRender(lay, T, lines, pat, ts, { fk: k, measure: true });
    const rb = host.querySelector('.rb[data-b="list"]'), items = rb ? Array.from(rb.children).map(c => c.offsetHeight + gapPx) : [];
    return { items, total: items.reduce((a, x) => a + x, 0) - gapPx };
  };
  try { const r = rxlPlanPages(n, measure, avail, steps, gapPx, (rxlListBottom(lay, T.L.dir) - rxlBackY(l.y)) * RXL_PXMM); return r.length ? r : one; } catch (e) { return one; } finally { host.remove(); }
}
function rxlPagesHTML(lay, T, lines, pat, ts, o, sep) {
  const pg = rxlPages(lay, T, lines, pat, ts);
  return { n: pg.length, html: pg.map((p, i) => rxlRender(lay, T, lines, pat, ts, Object.assign({}, o, { slice: [p.s, p.e], fk: p.fk, noSk: !p.last, back: i > 0 }))).join(sep || '') };
}

/* ---------- ربط مع rx.js: القالب، العرض، الطباعة ---------- */
const _rxTpl = rxTpl, _rxDocHTML = rxDocHTML, _rxModalHTML = rxModalHTML, _rxPrintDoc = rxPrintDoc;
rxTpl = function (h) { const r = _rxTpl(h), tp = RX.tpl || {}; r.lay = tp.layOff ? null : (tp.lay || null); return r; };
rxDocHTML = function (lines, pat, ts, head) {
  const T = rxTpl(head); if (!T.lay) return _rxDocHTML(lines, pat, ts, head);
  return rxlPagesHTML(T.lay, T, lines, pat, ts, { zoom: true }, '<div style="height:10px"></div>').html;
};
rxPrintDoc = function (lines, pat, ts, head, layOverride, doc) {
  const T = rxTpl(head), lay = layOverride || T.lay;
  if (!lay) return _rxPrintDoc(lines, pat, ts, head);
  if (!doc && (!lines || !lines.length)) return toast(t('rx_empty'), 'info');
  let box = $('#rxPrint'); if (!box) { box = document.createElement('div'); box.id = 'rxPrint'; document.body.appendChild(box); }
  const pgs = doc ? null : rxlPagesHTML(lay, T, lines, pat, ts, {}), multi = !!pgs && pgs.n > 1;
  box.innerHTML = doc ? rxlRender(lay, T, lines, pat, ts, { doc, fk: doc.fk }) : pgs.html;
  let st = $('#rxPageSt'); if (st) st.remove(); st = document.createElement('style'); st.id = 'rxPageSt'; st.textContent = `@page{size:${lay.w}mm ${lay.h}mm;margin:0}@media print{html,body{width:${lay.w}mm!important;margin:0!important;padding:0!important;${multi ? 'height:auto!important;overflow:visible!important;' : 'height:auto!important;overflow:hidden!important;'}}${multi ? '' : `@media print{body.print-rx #rxPrint{position:fixed!important;left:0!important;top:0!important;width:${lay.w}mm!important;height:${lay.h - 1}mm!important;overflow:hidden!important}}`}#rxPrint .rxl{break-after:page;page-break-after:always}#rxPrint .rxl:last-child{break-after:auto;page-break-after:auto}}`; document.head.appendChild(st);
  document.body.classList.add('print-rx', 'print-rxl');
  const done = () => { document.body.classList.remove('print-rx', 'print-rxl'); const s = $('#rxPageSt'); if (s) s.remove(); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  /* تنبيه حجم الورق قبل الطباعة (مرة لكل حجم): المتصفح يطلب الحجم من الطابعة لكن اختيار الورق الفعلي يتم في نافذة الطباعة/تعريف الطابعة */
  const nm = Object.keys(RXL_PAPERS).find(k => Math.abs(RXL_PAPERS[k][0] - lay.w) < 1 && Math.abs(RXL_PAPERS[k][1] - lay.h) < 1) || '', sz = `${lay.w}×${lay.h} mm`, key = 'cc_rx_tip_' + sz;
  let seen = false; try { seen = !!localStorage.getItem(key); } catch (e) {}
  const go = () => setTimeout(() => window.print(), 60);
  if (seen || (nm === 'A4')) return go();
  appDialog({ msg: t('rxl_print_tip', { s: sz, n: nm === 'LETTER' ? 'Letter' : (nm || sz) }), okL: t('rxl_print_go') }).then(v => { if (!v) return done(); try { localStorage.setItem(key, '1'); } catch (e) {} go(); });
};
rxModalHTML = function () {
  const big = `<button type="button" class="btn-action btn-green rxl-open-big" data-act="rxlOpen">🎨 ${esc(t('rxl_btn'))}</button>`;
  return _rxModalHTML().replace(/<button[^>]*data-act="rxTplReset">[^<]*<\/button>/g, '').replace('<div class="rx-actions">', '<div class="rx-actions">' + big).replace('<button type="button" class="btn-action" data-act="rxTplReset">', `<button type="button" class="btn-action btn-green" data-act="rxlOpen">🎨 ${esc(t('rxl_btn'))}</button><button type="button" class="btn-action" data-act="rxTplReset">`);
};


/* ---------- معاينة الوصفة الأولية تعكس التخطيط المحفوظ (بدل الترويسة الثابتة) ---------- */
const _rxPaperTopHTML = rxPaperTopHTML, _rxRenderPaperTop = rxRenderPaperTop, _rxRenderList = rxRenderList;
/* بيانات المريض تُعدَّل داخل الوصفة نفسها (اسم/تاريخ الميلاد/التاريخ) فلا تُفتح نافذة أخرى عند الطباعة */
function rxPvState() {
  const a = RX.pat || {};
  if (!RX.pv || RX.pv.pid !== RX.pid) RX.pv = { pid: RX.pid, name: a.name || '', birth: a.birthYear ? String(a.birthYear) : '', day: rxpvDay(Date.now()) };
  return RX.pv;
}
function rxPvResolve(quiet) {   // → { pat, ts } أو null عند خطأ في تاريخ الميلاد
  const v = rxPvState(), ts = rxpvDateTs(v.day, Date.now()), b = rxpvParseBirth(v.birth), by = b ? rxpvBirthYear(b, ts) : null;
  if (!b || (by != null && by > new Date(ts).getFullYear())) { if (!quiet) toast(t('rxpv_bad'), 'error'); return null; }
  return { ts, pat: Object.assign({}, RX.pat || {}, { name: (v.name || '').trim(), birthYear: by }) };
}
function rxPvRowHTML() {
  const v = rxPvState();
  return `<div class="rx-pv"><label><span>${esc(t('rxpv_name'))}</span><input id="rxPvN" maxlength="120" autocomplete="off" value="${esc(v.name)}"></label><label><span>${esc(t('rxpv_birth'))}</span><input id="rxPvB" maxlength="12" inputmode="numeric" autocomplete="off" placeholder="${esc(t('rxpv_birth_ph'))}" value="${esc(v.birth)}"></label><label><span>${esc(t('rxpv_date'))}</span><input id="rxPvD" type="date" value="${esc(v.day)}"></label></div>`;
}
function rxlPrevInner(T) { const r = rxPvResolve(true) || { pat: { name: rxPvState().name }, ts: Date.now() }; return rxlPagesHTML(T.lay, T, typeof rxLines === 'function' ? rxLines() : [], r.pat, r.ts, { del: true }, '<div style="height:8px"></div>').html; }
function rxlPrevFit() {
  const box = $('#rxLayPrev .rxl-prev-box'), r = box && box.firstElementChild, T = rxTpl(); if (!r || !T.lay) return;
  const w = box.clientWidth; if (!w) { requestAnimationFrame(rxlPrevFit); return; }
  const z = Math.min(1, (w - 2) / (T.lay.w * RXL_PXMM)).toFixed(3); box.querySelectorAll('.rxl').forEach(x => { x.style.zoom = z; });
}
function rxlPrevUpdate() { const box = $('#rxLayPrev .rxl-prev-box'), T = rxTpl(); if (!box || !T.lay) return; box.innerHTML = rxlPrevInner(T); rxlPrevFit(); }
rxPaperTopHTML = function () {
  const T = rxTpl(); if (!T.lay) return _rxPaperTopHTML().replace(/<div class="rx-pp">[\s\S]*?<\/div>(?=\s*<div class="rx-pt">)/, rxPvRowHTML());
  return rxPvRowHTML() + `<details class="rxl-prev" id="rxLayPrev" open><summary>👁 ${esc(t('rxl_prev'))}</summary><div class="rxl-prev-box">${rxlPrevInner(T)}</div></details>`;
};
rxRenderPaperTop = function () { _rxRenderPaperTop(); const T = rxTpl(), p = $('#rxPaper'); if (p) p.classList.toggle('has-lay', !!T.lay); rxlPrevFit(); };
rxRenderList = function () { const r = _rxRenderList.apply(this, arguments); rxlPrevUpdate(); return r; };

/* ---------- المصمّم ---------- */
const rxlSnap = v => { const g = RXL.lay.grid; return g ? Math.round(v / g) * g : rxlNum(v); };
const rxlFit = () => Math.max(0.3, Math.min(1.5, ((window.innerWidth > 900 ? window.innerWidth - 420 : window.innerWidth - 40)) / (RXL.lay.w * RXL_PXMM)));
function rxlSampleLines() { const l = typeof rxLines === 'function' ? rxLines() : []; return l && l.length ? l : [{ name: 'Amoxicilline 1g', form: 'cp', dose: '1 cp', freq: '3 fois/jour', dur: '7 jours', note: '' }, { name: 'Paracétamol 500mg', form: '', dose: '1 cp', freq: 'si douleur', dur: '3 jours', note: '' }]; }
function rxlT() { const h = RXL.head || {}, T = rxTpl(Object.assign(rxHeadSnap(), h)); if ('logo' in h) T.logo = h.logo; return T; }
function rxlStageHTML() {
  const lay = RXL.lay, k = RXL.k, u = RXL_PXMM * k;
  return `<div class="rxl-wrap" style="width:${Math.ceil(lay.w * u)}px;height:${Math.ceil(lay.h * u)}px"><div class="rxl-scale" style="transform:scale(${k});--k:${k}">${RXL.mode === 'inv' ? rxlRender(lay, rxlT(), [], null, Date.now(), { design: true, doc: qInvDoc(!qLines().length) }) : rxlRender(lay, rxlT(), RX.lines && RX.lines.length ? RX.lines : [], RX.pat, Date.now(), { design: true })}</div></div>`;
}
function rxlDraw() { const s = $('#rxlStage'); if (!s) return; const sx = s.scrollLeft, sy = s.scrollTop; s.innerHTML = rxlStageHTML(); s.scrollLeft = sx; s.scrollTop = sy; }
function rxlBlk() { return RXL.lay.blocks[RXL.sel]; }
function rxlPanel() {
  const p = $('#rxlPanel'); if (!p) return; const lay = RXL.lay, id = RXL.sel, kind = rxlKind(id), b = Object.assign({}, rxlMerge(lay, RXL.dir)[id]);
  const num = (key, label, v, step, min) => `<label class="rxl-f"><span>${esc(label)}</span><input type="number" data-rl="${key}" value="${v}" step="${step || 0.5}"${min != null ? ` min="${min}"` : ''}></label>`;
  const chk = (key, label, on) => `<label class="rxl-chk"><input type="checkbox" data-rl="${key}"${on ? ' checked' : ''}> ${esc(label)}</label>`;
  const paperSel = Object.keys(RXL_PAPERS).find(n => (RXL_PAPERS[n][0] === lay.w && RXL_PAPERS[n][1] === lay.h) || (RXL_PAPERS[n][0] === lay.h && RXL_PAPERS[n][1] === lay.w)) || 'custom';
  let h = `<div class="rxl-sec"><b>${esc(t('rxl_paper'))}</b><div class="rxl-row"><select data-rl="paper">${Object.keys(RXL_PAPERS).map(n => `<option value="${n}"${paperSel === n ? ' selected' : ''}>${n}</option>`).join('')}<option value="custom"${paperSel === 'custom' ? ' selected' : ''}>…</option></select><button type="button" class="btn-action" data-act="rxlSwap">${esc(t('rxl_swap'))}</button></div>
    <div class="rxl-row">${num('pw', t('rxl_w'), lay.w, 1, 50)}${num('ph', t('rxl_h'), lay.h, 1, 50)}</div>
    <div class="rxl-row"><label class="rxl-f"><span>${esc(t('rxl_grid'))}</span><select data-rl="grid">${[[0, t('rxl_nogrid')], [1, '1 mm'], [2, '2 mm'], [5, '5 mm']].map(g => `<option value="${g[0]}"${lay.grid === g[0] ? ' selected' : ''}>${g[1]}</option>`).join('')}</select></label>
    <label class="rxl-f"><span>${esc(t('rxl_font'))}</span><select data-rl="ff">${[['', t('rxl_ff_def')], ['serif', t('rxl_ff_serif')], ['sans', t('rxl_ff_sans')], ['mono', t('rxl_ff_mono')]].map(g => `<option value="${g[0]}"${lay.ff === g[0] ? ' selected' : ''}>${g[1]}</option>`).join('')}</select></label></div>
    <label class="rxl-f"><span>🌐 ${esc(t('rxt_lang'))}</span><select data-rh="lang">${Object.keys(RXP_NAMES).map(k => `<option value="${k}"${rxlT().lang === k ? ' selected' : ''}>${RXP_NAMES[k]}</option>`).join('')}</select></label>
    <label class="rxl-f"><span>${esc(t('rxl_zoom'))}</span><input type="range" data-rl="zoom" min="0.3" max="1.5" step="0.05" value="${RXL.k}"></label></div>
    <div class="rxl-sec"><b>${esc(t('rxl_blocks'))}</b><div class="rxl-chips">${RXL_IDS.filter(x => !RXL_EXTRA.test(x) || rxlMerge(lay, RXL.dir)[x].vis || x === id).map(x => `<button type="button" class="rxl-chip${x === id ? ' on' : ''}${rxlMerge(lay, RXL.dir)[x].vis ? '' : ' off'}" data-act="rxlSel" data-id="${x}">${esc(rxlName(x))}</button>`).join('')}</div>
    <div class="rxl-row"><button type="button" class="btn-action" data-act="rxlAdd" data-k="t">${esc(t('rxl_addt'))}</button><button type="button" class="btn-action" data-act="rxlAdd" data-k="r">${esc(t('rxl_addr'))}</button></div></div>`;
  const T = rxlT(), tin = (k, label) => `<label class="rxl-f"><span>${esc(label)}</span><input type="text" data-rh="${k}" maxlength="${k === 'address' ? 160 : k === 'phone' ? 60 : 120}" value="${esc(T[k])}"></label>`;
  let ct = '';
  if (id === 'clinic') ct = tin('clinic', t('rxt_clinic')); else if (id === 'doctor') ct = tin('doctor', t('rxt_doctor')); else if (id === 'spec') ct = tin('spec', t('rxt_spec'));
  else if (id === 'contact') ct = tin('phone', t('rxt_phone')) + tin('address', t('rxt_addr'));
  else if (id === 'logo') ct = `<div class="rxl-row"><button type="button" class="btn-action btn-green" data-act="rxlLogoPick">＋ ${esc(t('rxl_logo_pick'))}</button>${T.logo ? `<button type="button" class="btn-action btn-red" data-act="rxlLogoDel">${esc(t('rxl_logo_rm'))}</button>` : ''}</div><input type="file" id="rxlLogoFile" accept="image/*" hidden>`;
  h += `<div class="rxl-sec rxl-selsec"><b>${esc(rxlName(id))}</b>${ct ? `<div class="rxl-sec rxl-ct"><b>${esc(t('rxl_content'))}</b>${ct}</div>` : ''}${chk('vis', t('rxl_show'), b.vis)}
    <div class="rxl-row">${num('x', t('rxl_x'), rxlNum(b.x), 0.5)}${num('y', t('rxl_y'), rxlNum(b.y), 0.5)}</div><div class="rxl-row">${num('w', t('rxl_bw'), rxlNum(b.w), 0.5, 3)}${kind === 'img' ? num('h', t('rxl_bh'), rxlNum(b.h || 24), 0.5, 3) : ''}</div>`;
  if (kind === 'rule') h += `<div class="rxl-row">${num('th', t('rxl_th'), b.th || 0.5, 0.1, 0.1)}<label class="rxl-f"><span>${esc(t('rxl_stl'))}</span><select data-rl="st">${[['solid', 'rxl_st_solid'], ['dashed', 'rxl_st_dashed'], ['dotted', 'rxl_st_dotted'], ['double', 'rxl_st_double']].map(o2 => `<option value="${o2[0]}"${(b.st || (b.ds ? 'dashed' : 'solid')) === o2[0] ? ' selected' : ''}>${esc(t(o2[1]))}</option>`).join('')}</select></label></div><label class="rxl-f"><span>${esc(t('rxl_col'))}</span><input type="color" data-rl="col" value="${b.col || '#000000'}"></label>`;
  else if (kind === 'qr') h += `<div class="hint">${esc(t('rxl_qr_hint'))}</div>`;
  else if (kind !== 'img') {
    h += `<div class="rxl-row rxl-fsrow"><button type="button" class="btn-action" data-act="rxlFs" data-d="-1">A−</button>${num('fs', t('rxl_fs'), b.fs || 12, 0.5, 5)}<button type="button" class="btn-action" data-act="rxlFs" data-d="1">A＋</button></div>
    <div class="rxl-row"><button type="button" class="btn-action rxl-tg${b.b ? ' on' : ''}" data-act="rxlTog" data-p="b"><b>B</b> ${esc(t('rxl_bold'))}</button><button type="button" class="btn-action rxl-tg${b.i ? ' on' : ''}" data-act="rxlTog" data-p="i"><i>I</i> ${esc(t('rxl_it'))}</button><button type="button" class="btn-action rxl-tg${b.u ? ' on' : ''}" data-act="rxlTog" data-p="u"><u>U</u> ${esc(t('rxl_u'))}</button></div>
    <div class="rxl-row"><label class="rxl-f"><span>${esc(t('rxl_dir'))}</span><select data-rl="dr">${[['', t('rxl_dir_auto')], ['rtl', 'RTL ←'], ['ltr', 'LTR →']].map(o2 => `<option value="${o2[0]}"${(b.dr || '') === o2[0] ? ' selected' : ''}>${esc(o2[1])}</option>`).join('')}</select></label><label class="rxl-f"><span>${esc(t('rxl_ffb'))}</span><select data-rl="bf">${[['', t('rxl_ff_def')], ['serif', t('rxl_ff_serif')], ['sans', t('rxl_ff_sans')], ['mono', t('rxl_ff_mono')]].map(o2 => `<option value="${o2[0]}"${(b.bf || '') === o2[0] ? ' selected' : ''}>${esc(o2[1])}</option>`).join('')}</select></label></div>
    ${chk('bg', t('rxl_bg'), b.bg)}
    <div class="rxl-row">${[['left', 'rxl_al_l'], ['center', 'rxl_al_c'], ['right', 'rxl_al_r']].map(a => `<button type="button" class="btn-action rxl-tg${b.al === a[0] ? ' on' : ''}" data-act="rxlAl" data-v="${a[0]}">${esc(t(a[1]))}</button>`).join('')}</div>
    <div class="rxl-row"><label class="rxl-f"><span>${esc(t('rxl_col'))}</span><input type="color" data-rl="col" value="${b.col || '#000000'}"></label></div>`;
    if (kind === 'free') h += `<label class="rxl-f"><span>${esc(t('rxl_txt'))}</span><textarea data-rl="txt" rows="4" maxlength="1200">${esc(b.txt || '')}</textarea></label><div class="hint">${esc(t(RXL.mode === 'inv' ? 'rxl_tokens_inv' : 'rxl_tokens'))}</div><div class="rxl-row">${num('lh', t('rxl_lh'), b.lh || 1.2, 0.1, 1)}</div>`;
    if (kind === 'list') h += `<div class="rxl-row">${num('lh', t('rxl_lh'), b.lh || 1.5, 0.1, 1)}${num('gap', t('rxl_gap'), b.gap == null ? 4 : b.gap, 0.5, 0)}</div>${RXL.mode === 'inv' ? '' : chk('num', t('rxl_num'), b.num !== 0) + chk('sk', t('rxl_sk'), b.sk)}${RXL.mode !== 'inv' && b.sk ? `<div class="rxl-row">${num('skb', t('rxl_skb'), rxlNum(b.skb || (lay.h - 20)), 1, 20)}${num('skt', t('rxl_skt'), b.skt || 0.35, 0.05, 0.1)}</div><label class="rxl-f"><span>${esc(t('rxl_skd'))}</span><select data-rl="skd"><option value="a"${b.skd !== 'b' ? ' selected' : ''}>${esc(t('rxl_skd_a'))}</option><option value="b"${b.skd === 'b' ? ' selected' : ''}>${esc(t('rxl_skd_b'))}</option></select></label>` : ''}`;
  }
  if (RXL_EXTRA.test(id)) h += `<button type="button" class="btn-action btn-red" data-act="rxlRemove">${esc(t('rxl_remove'))}</button>`;
  h += `</div><div class="hint">${esc(t('rxl_hint'))}</div>`;
  p.innerHTML = h;
}
function rxlHistSel() {
  const hs = (RX.tpl || {})[RXL.mode === 'inv' ? 'invHist' : 'layHist'] || []; if (!hs.length) return '';
  return `<select id="rxlHist" data-rl="hist" class="btn-action btn-ghost" aria-label="${esc(t('rxl_hist'))}"><option value="">↩ ${esc(t('rxl_hist'))}</option>${hs.map((e, i) => `<option value="${i}">${esc(new Date(e.t).toLocaleString(RXL.dir === 'rtl' ? 'ar-DZ-u-nu-latn' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' }))}</option>`).join('')}</select>`;
}
function rxlOpen(mode) {
  RXL.mode = mode === 'inv' ? 'inv' : 'rx'; const inv = RXL.mode === 'inv';
  const T = rxTpl(), cur = inv ? (RX.tpl || {}).invLay : (RX.tpl || {}).lay;
  RXL.head = {}; RXL.dir = T.L.dir; RXL.lay = cur ? JSON.parse(JSON.stringify(cur)) : (inv ? rxlInvDefault(RXL.dir) : rxlNew(210, 297, RXL.dir)); RXL.sel = 'clinic'; RXL.k = Math.round(rxlFit() * 20) / 20; RXL.dirty = false;
  let m = $('#rxlModal'); if (m) m.remove();
  m = document.createElement('div'); m.id = 'rxlModal'; m.className = 'modal-overlay active';
  m.innerHTML = `<div class="modal-card rxl-card"><div class="modal-head rxl-head"><h4>${esc(t(inv ? 'rxl_inv_title' : 'rxl_title'))}</h4><span class="rxl-hb"><button type="button" class="btn-action btn-ghost" data-act="rxlTest">${esc(t('rxl_test'))}</button><button type="button" class="btn-action" data-act="rxlSave">${esc(t('rxl_save'))}</button><button type="button" class="btn-action btn-ghost modal-x" data-act="rxlClose" aria-label="${esc(t('rxl_cancel'))}" title="${esc(t('rxl_cancel'))}">✕</button></span></div>
    <div class="rxl-body"><div class="rxl-stage" id="rxlStage">${rxlStageHTML()}</div><div class="rxl-panel" id="rxlPanel"></div></div>
    <div class="rxl-foot">${rxlHistSel()}<button type="button" class="btn-action btn-ghost" data-act="rxlHeadReset">${esc(t('rxt_reset'))}</button>${inv ? '' : `<button type="button" class="btn-action btn-green" data-act="rxlPreset">${esc(t('rxl_preset'))}</button>`}<button type="button" class="btn-action btn-ghost" data-act="rxlClassic">${esc(t(inv ? 'rxl_inv_default' : 'rxl_classic'))}</button></div></div>`;
  document.body.appendChild(m); rxlPanel();
}
function rxlSelect(id) { RXL.sel = id; document.querySelectorAll('#rxlStage .rb').forEach(e => e.classList.toggle('sel', e.dataset.b === id)); rxlPanel(); }
function rxlRaw() { const id = RXL.sel; if (!RXL.lay.blocks[id]) RXL.lay.blocks[id] = Object.assign({}, rxlMerge(RXL.lay, RXL.dir)[id]); return RXL.lay.blocks[id]; }
function rxlSyncXY() { const b = rxlRaw(); for (const k of ['x', 'y', 'w', 'h']) { const i = document.querySelector(`#rxlPanel [data-rl="${k}"]`); if (i && b[k] != null) i.value = rxlNum(b[k]); } }
function rxlInput(el) {
  const k = el.dataset.rl, lay = RXL.lay, n = parseFloat(el.value);
  RXL.dirty = true;
  if (k === 'paper') { const s = RXL_PAPERS[el.value]; if (s) rxlResize(lay.w > lay.h && s[0] < s[1] ? s[1] : s[0], lay.w > lay.h && s[0] < s[1] ? s[0] : s[1]); rxlPanel(); return; }
  if (k === 'pw' || k === 'ph') { if (!(n >= 50)) return; rxlResize(k === 'pw' ? n : lay.w, k === 'ph' ? n : lay.h); return; }
  if (k === 'grid') { lay.grid = parseInt(el.value, 10) || 0; return; }
  if (k === 'ff') { lay.ff = el.value; rxlDraw(); return; }
  if (k === 'zoom') { RXL.k = Math.max(0.3, Math.min(1.5, n || 1)); rxlDraw(); return; }
  if (k === 'hist') { const hs = (RX.tpl || {})[RXL.mode === 'inv' ? 'invHist' : 'layHist'] || [], e = hs[parseInt(el.value, 10)]; if (e) { RXL.lay = JSON.parse(JSON.stringify(e.lay)); RXL.dirty = true; rxlDraw(); rxlPanel(); const s = $('#rxlHist'); if (s) s.value = ''; } return; }
  const b = rxlRaw();
  if (k === 'vis' || k === 'ds' || k === 'num' || k === 'bg' || k === 'sk') { b[k] = el.checked ? 1 : 0; if (k === 'num' && el.checked) b.num = 1; if (k === 'vis' || k === 'sk') rxlPanel(); }
  else if (k === 'dr' || k === 'bf' || k === 'st' || k === 'skd') b[k] = el.value;
  else if (k === 'txt') b.txt = el.value;
  else if (k === 'col') b.col = el.value;
  else if (Number.isFinite(n)) b[k] = n;
  rxlDraw();
}
function rxlResize(w, h) {
  const lay = RXL.lay, fx = w / lay.w, fy = h / lay.h;
  for (const id of RXL_IDS) { const b = rxlMerge(lay, RXL.dir)[id]; lay.blocks[id] = Object.assign({}, lay.blocks[id] || b, { x: rxlNum((lay.blocks[id] || b).x * fx), w: rxlNum((lay.blocks[id] || b).w * fx), y: rxlNum((lay.blocks[id] || b).y * fy) }); }
  lay.w = w; lay.h = h; RXL.k = Math.round(rxlFit() * 20) / 20; rxlDraw(); const z = $('#rxlPanel [data-rl="zoom"]'); if (z) z.value = RXL.k;
}
document.addEventListener('input', e => { const el = e.target; if (el && el.dataset && el.dataset.rl && $('#rxlModal') && el.type !== 'checkbox' && el.tagName !== 'SELECT') rxlInput(el); });
document.addEventListener('change', e => { const el = e.target; if (el && el.dataset && el.dataset.rl && $('#rxlModal') && (el.type === 'checkbox' || el.tagName === 'SELECT')) rxlInput(el); });

document.addEventListener('input', e => { const el = e.target; if (el && el.dataset && el.dataset.rh && el.type === 'text' && $('#rxlModal')) { RXL.head[el.dataset.rh] = el.value; RXL.dirty = true; rxlDraw(); } });
document.addEventListener('change', async e => {
  const el = e.target; if (!el || !$('#rxlModal')) return;
  if (el.dataset && el.dataset.rh === 'lang') { RXL.head.lang = el.value; RXL.dir = RXP_L[el.value].dir; RXL.dirty = true; rxlDraw(); rxlPanel(); }
  else if (el.id === 'rxlLogoFile' && el.files && el.files[0]) { try { RXL.head.logo = await rxLogoFromFile(el.files[0]); RXL.dirty = true; rxlDraw(); rxlPanel(); } catch (x) { toast(t('rxl_logo_bad'), 'error'); } el.value = ''; }
});

/* السحب وتغيير العرض */
document.addEventListener('pointerdown', e => {
  const m = $('#rxlModal'); if (!m || !e.target.closest) return; const el = e.target.closest('.rb'); if (!el || !m.contains(el)) return;
  e.preventDefault(); const id = el.dataset.b; if (RXL.sel !== id) rxlSelect(id);
  const b = rxlRaw(), mg = rxlMerge(RXL.lay, RXL.dir)[id];
  RXL.drag = { el, id, rs: e.target.classList.contains('rs'), sx: e.clientX, sy: e.clientY, x: mg.x, y: mg.y, w: mg.w, h: mg.h || 24 };
  try { el.setPointerCapture(e.pointerId); } catch (x) {}
});
document.addEventListener('pointermove', e => {
  const d = RXL.drag; if (!d) return; const u = RXL_PXMM * RXL.k, dx = (e.clientX - d.sx) / u, dy = (e.clientY - d.sy) / u, b = rxlRaw(); RXL.dirty = true;
  if (d.rs) { b.w = Math.max(3, rxlSnap(d.w + dx)); d.el.style.width = b.w + 'mm'; if (rxlKind(d.id) === 'qr') d.el.style.height = b.w + 'mm'; if (rxlKind(d.id) === 'img') { b.h = Math.max(3, rxlSnap(d.h + dy)); d.el.style.height = b.h + 'mm'; } }
  else { b.x = rxlSnap(d.x + dx); b.y = rxlSnap(d.y + dy); d.el.style.left = b.x + 'mm'; d.el.style.top = b.y + 'mm'; }
  rxlSyncXY();
});
const rxlUp = () => { if (RXL.drag) { RXL.drag = null; rxlPanel(); } };
document.addEventListener('pointerup', rxlUp); document.addEventListener('pointercancel', rxlUp);
document.addEventListener('keydown', e => {
  if (!$('#rxlModal')) return; const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
  const st = (RXL.lay.grid || 0.5) * (e.shiftKey ? 5 : 1), mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key]; if (!mv) return;
  e.preventDefault(); const b = rxlRaw(), mg = rxlMerge(RXL.lay, RXL.dir)[RXL.sel]; b.x = rxlNum(mg.x + mv[0]); b.y = rxlNum(mg.y + mv[1]); RXL.dirty = true; rxlDraw(); rxlSyncXY();
});

async function rxlSaveNow(lay) {
  const h = RXL.head || {}, cur = rxTpl().lang;
  if (h.lang && h.lang !== cur) { RX.lines = (RX.lines || []).map(l => rxTrLine(l, h.lang)); if (typeof rxSave === 'function') rxSave(); }
  const tp = RX.tpl || {}, inv = RXL.mode === 'inv', oldL = inv ? tp.invLay : tp.lay, hk = inv ? 'invHist' : 'layHist', hist = (tp[hk] || []).slice();
  if (oldL && lay && JSON.stringify(oldL) !== JSON.stringify(lay)) hist.unshift({ t: Date.now(), lay: oldL });   // نحتفظ بالنسخة السابقة قبل الاستبدال
  rxTplSet(Object.assign({}, h, inv ? { invLay: lay, [hk]: hist.slice(0, 5) } : { lay, layOff: false, [hk]: hist.slice(0, 5) })); await rxTplFlush();
  if ($('#rxPaperTop')) { rxRenderPaperTop(); const lg = $('#rxLang'); if (lg) lg.value = rxTpl().lang; if (h.lang && typeof rxRenderList === 'function') { rxRenderList(); if (typeof rxFillLists === 'function') rxFillLists(); } }
}

/* قالب جاهز: ترويسة عيادة أسنان (شعار في الوسط، كتلة فرنسية يساراً وعربية يميناً، خطوط، تذييل). الإحداثيات لورقة A4 وتُقاس لأي حجم آخر. */
function rxlPresetDental() {
  const lay = RXL.lay, W = 210, H = 297, fx = lay.w / W, fy = lay.h / H, fs = Math.min(fx, fy), blocks = {};
  const all = rxlDefault(W, H, 'ltr'); for (const id of RXL_IDS) blocks[id] = Object.assign({}, all[id], { vis: 0 });
  const set = (id, o) => { blocks[id] = Object.assign({}, blocks[id], o, { vis: 1 }); };
  const navy = '#1b2a4a';
  set('rule1', { x: 6, y: 10, w: 198, th: 0.5 });
  set('clinic', { x: 38, y: 7.2, w: 134, fs: 13, b: 1, al: 'center', bg: 1 });
  set('logo', { x: 79, y: 15, w: 52, h: 42 });
  set('doctor', { x: 10, y: 17, w: 64, fs: 11, b: 1, al: 'left', col: navy });
  set('spec', { x: 10, y: 24, w: 64, fs: 11, b: 1, al: 'left', col: navy });
  set('rule3', { x: 10, y: 34, w: 30, th: 0.3, col: navy });
  set('contact', { x: 10, y: 37, w: 64, fs: 10, al: 'left', col: navy });
  set('date', { x: 132, y: 17, w: 66, fs: 10, al: 'right' });
  set('patient', { x: 10, y: 80, w: 120, fs: 11, al: 'left' });
  set('age', { x: 135, y: 80, w: 65, fs: 11, al: 'right' });
  set('t9', { x: 10, y: 91, w: 190, fs: 14, b: 1, i: 1, u: 1, al: 'center', dr: 'ltr', txt: 'ORDONNANCE' });
  set('list', { x: 10, y: 108, w: 190, fs: 13, lh: 1.5, gap: 4, num: 1, al: 'left', dr: 'ltr', sk: 1, skb: 274, skt: 0.35 });
  set('rule2', { x: 8, y: 280, w: 194, th: 0.3, ds: 0, st: 'solid' });
  set('rule5', { x: 8, y: 286, w: 194, th: 0.3 });
  set('t10', { x: 75, y: 280.8, w: 60, fs: 10, al: 'center', dr: 'rtl', bg: 1, txt: 'الوقاية خير من العلاج' });
  // قياس الإحداثيات إن لم تكن الورقة A4
  for (const id of Object.keys(blocks)) { const b = blocks[id]; b.x = rxlNum(b.x * fx); b.w = rxlNum(b.w * fx); b.y = rxlNum(b.y * fy); if (b.h) b.h = rxlNum(b.h * fy); if (b.skb) b.skb = rxlNum(b.skb * fy); if (b.fs) b.fs = rxlNum(Math.max(6, b.fs * fs)); }
  lay.blocks = blocks; lay.ff = 'serif';
  RXL.sel = 'clinic'; RXL.dirty = true; rxlDraw(); rxlPanel();
}

Object.assign(ACT, {
  rxlOpen() { rxlOpen('rx'); },
  async rxlOpenSet() { try { await rxLoad(); } catch (e) {} rxlOpen('rx'); },
  async qDesign() { try { await rxLoad(); } catch (e) {} rxlOpen('inv'); },
  rxlSel(el) { rxlSelect(el.dataset.id); },
  rxlSwap() { const l = RXL.lay; rxlResize(l.h, l.w); rxlPanel(); },
  rxlFs(el) { const b = rxlRaw(), mg = rxlMerge(RXL.lay, RXL.dir)[RXL.sel]; b.fs = Math.max(5, rxlNum((mg.fs || 12) + Number(el.dataset.d))); RXL.dirty = true; rxlDraw(); const i = $('#rxlPanel [data-rl="fs"]'); if (i) i.value = b.fs; },
  rxlTog(el) { const b = rxlRaw(), mg = rxlMerge(RXL.lay, RXL.dir)[RXL.sel], p = el.dataset.p; b[p] = mg[p] ? 0 : 1; RXL.dirty = true; rxlDraw(); rxlPanel(); },
  rxlAl(el) { rxlRaw().al = el.dataset.v; RXL.dirty = true; rxlDraw(); rxlPanel(); },
  rxlAdd(el) {
    const kind0 = rxlKind;
    const ids = el.dataset.k === 'r' ? RXL_RULES.slice(2) : RXL_FREE, mg = rxlMerge(RXL.lay, RXL.dir), id = ids.find(x => !mg[x].vis); if (!id) return;
    RXL.sel = id; const b = rxlRaw(); b.vis = 1; b.x = mg[id].x; b.y = rxlNum(RXL.lay.h / 2); if (kind0(id) === 'free') b.txt = t('rxl_cust'); RXL.dirty = true; rxlDraw(); rxlPanel();
  },
  rxlRemove() { rxlRaw().vis = 0; RXL.dirty = true; RXL.sel = 'clinic'; rxlDraw(); rxlPanel(); },
  async rxlPreset() { if (!await appConfirm(t('rxl_preset_c'))) return; rxlPresetDental(); },
  async rxlReset() { if (!await appConfirm(t('rxl_reset_c'))) return; RXL.lay = rxlNew(RXL.lay.w, RXL.lay.h, RXL.dir); RXL.dirty = true; rxlDraw(); rxlPanel(); },
  async rxlClassic() { if (!await appConfirm(t(RXL.mode === 'inv' ? 'rxl_inv_default_c' : 'rxl_classic_c'))) return; if (RXL.mode === 'inv') await rxlSaveNow(null); else { rxTplSet({ layOff: true }); await rxTplFlush(); } const m = $('#rxlModal'); if (m) m.remove(); const r = $('#rxPaperTop'); if (r) rxRenderPaperTop(); toast(t('rxl_saved'), 'success'); },
  async rxlSave() { await rxlSaveNow(JSON.parse(JSON.stringify(RXL.lay))); const m = $('#rxlModal'); if (m) m.remove(); toast(t('rxl_saved'), 'success'); },
  async rxlClose() { if (RXL.dirty && !await appConfirm(t('rxl_close_c'))) return; const m = $('#rxlModal'); if (m) m.remove(); },
  rxlLogoPick() { const f = $('#rxlLogoFile'); if (f) f.click(); },
  async rxlHeadReset() { if (!await appConfirm(t('rxt_reset_c'))) return; RXL.head = { clinic: null, doctor: null, spec: null, phone: null, address: null, logo: '' }; RXL.dirty = true; rxlDraw(); rxlPanel(); },
  rxlLogoDel() { RXL.head.logo = ''; RXL.dirty = true; rxlDraw(); rxlPanel(); },
  rxlTest() {
    if (RXL.mode === 'inv') return qTestInv(JSON.parse(JSON.stringify(RXL.lay)), RXL.head || {});
    const a = RX.pat, old = RX.tpl, h = RXL.head || {};
    if ('logo' in h) RX.tpl = Object.assign({}, old || {}, { logo: h.logo });
    try { rxPrintDoc(rxlSampleLines(), a ? { name: a.name, birthYear: a.birthYear } : { name: t('rxl_sample') }, Date.now(), Object.assign(rxHeadSnap(), h), JSON.parse(JSON.stringify(RXL.lay))); } finally { RX.tpl = old; }
  }
});

/* تحديث المعاينة عند تعديل حقول الأدوية (مؤجَّل لتفادي البطء) */
(function () { let tm = 0; document.addEventListener('input', e => { if (!e.target.closest || !e.target.closest('#rxBox') || !$('#rxLayPrev')) return; clearTimeout(tm); tm = setTimeout(rxlPrevUpdate, 350); }); })();

/* ---------- تعديل الاسم واللقب والتاريخ وتاريخ الميلاد قبل الطباعة (للطباعة فقط) ---------- */
/*PV-START*/
function rxpvParseBirth(str) {
  const s = String(str == null ? '' : str).trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
  if (!s) return { empty: true };
  const ok = (y, m, d) => (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= new Date(y, m, 0).getDate()) ? { y, m, d } : null;
  let m = /^(\d{4})$/.exec(s); if (m) return +m[1] >= 1900 && +m[1] <= 2100 ? { y: +m[1] } : null;
  m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s); if (m) return ok(+m[1], +m[2], +m[3]);
  m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(s); if (m) return ok(+m[3], +m[2], +m[1]);
  return null;
}
/* العمر المطبوع = سنة الوصفة − birthYear، فإن لم يحلّ عيد الميلاد بعد في تاريخ الوصفة نزيد سنة ليصحّ العمر */
function rxpvBirthYear(b, ts) {
  if (!b || b.empty) return null; if (!b.m) return b.y;
  const dt = new Date(ts), passed = dt.getMonth() + 1 > b.m || (dt.getMonth() + 1 === b.m && dt.getDate() >= b.d);
  return passed ? b.y : b.y + 1;
}
function rxpvDateTs(str, fallback) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || '')); if (!m) return fallback;
  const d = new Date(+m[1], +m[2] - 1, +m[3], 12); return isNaN(d) ? fallback : d.getTime();
}
const rxpvDay = ts => { const d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
/*PV-END*/
function rxpvOn() { try { return localStorage.getItem('cc_rx_pvask') !== '0'; } catch (e) { return true; } }
document.addEventListener('change', e => { const el = e.target; if (el && el.classList && el.classList.contains('rxPvToggle')) { try { localStorage.setItem('cc_rx_pvask', el.checked ? '1' : '0'); } catch (x) {} $$('.rxPvToggle').forEach(i => { i.checked = el.checked; }); } });
function rxpvAsk(pat, ts) {
  return new Promise(res => {
    const old = $('#rxPvModal'); if (old) old.remove();
    const m = document.createElement('div'); m.id = 'rxPvModal'; m.className = 'modal-overlay active'; m.style.zIndex = 100000;
    const day0 = rxpvDay(ts), by = pat && pat.birthYear ? String(pat.birthYear) : '';
    m.innerHTML = `<div class="modal-card" style="max-width:460px"><div class="modal-head"><h4>${esc(t('rxpv_title'))}</h4></div>
      <div class="hint" style="margin-bottom:10px">${esc(t('rxpv_hint'))}</div>
      <div class="form-group"><label>${esc(t('rxpv_name'))}</label><input id="rxPvName" maxlength="120" value="${esc((pat && pat.name) || '')}"></div>
      <div class="form-group"><label>${esc(t('rxpv_date'))}</label><input id="rxPvDate" type="date" value="${esc(day0)}"></div>
      <div class="form-group"><label>${esc(t('rxpv_birth'))}</label><input id="rxPvBirth" maxlength="12" inputmode="numeric" placeholder="${esc(t('rxpv_birth_ph'))}" value="${esc(by)}"></div>
      <div class="modal-actions"><button type="button" class="btn-primary" id="rxPvGo">${esc(t('rxpv_print'))}</button><button type="button" class="btn-action btn-ghost" id="rxPvNo">${esc(t('rxpv_cancel'))}</button></div></div>`;
    document.body.appendChild(m);
    const close = v => { m.remove(); res(v); }, nm = $('#rxPvName');
    $('#rxPvNo').onclick = () => close(null);
    $('#rxPvGo').onclick = () => {
      const b = rxpvParseBirth($('#rxPvBirth').value), nts = rxpvDay(ts) === $('#rxPvDate').value ? ts : rxpvDateTs($('#rxPvDate').value, ts);
      const by2 = b ? rxpvBirthYear(b, nts) : null;
      if (!b || (by2 != null && by2 > new Date(nts).getFullYear())) return toast(t('rxpv_bad'), 'error');
      close({ ts: nts, pat: Object.assign({}, pat, { name: $('#rxPvName').value.trim(), birthYear: by2 }) });
    };
    m.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#rxPvGo').click(); } else if (e.key === 'Escape') close(null); });
    setTimeout(() => { nm.focus(); nm.select(); }, 30);
  });
}
{
  let busy = false;
  const _p = rxPrintDoc, _d = typeof docPrint === 'function' ? docPrint : null;
  const run = (fn, args, pat, ts, setP) => rxpvAsk(pat, ts).then(v => { if (!v) return; busy = true; try { fn.apply(null, setP(v)); } finally { busy = false; } });
  rxPrintDoc = function (lines, pat, ts, head, layOverride, doc) {
    if (busy || RX.noAsk || layOverride || !rxpvOn() || (!doc && (!lines || !lines.length))) return _p.apply(this, arguments);
    return run(_p, arguments, pat, ts, v => [lines, v.pat, v.ts, head, layOverride, doc]);
  };
  ACT.rxPrint = function () {
    const v = rxPvResolve(); if (!v) return;
    RX.noAsk = true; try { rxPrintDoc(rxLines(), v.pat, v.ts); } finally { RX.noAsk = false; }
  };
  document.addEventListener('input', e => {
    const el = e.target, k = el && ({ rxPvN: 'name', rxPvB: 'birth', rxPvD: 'day' })[el.id]; if (!k) return;
    rxPvState()[k] = el.value;
  });
  if (_d) docPrint = function (d, pat, ts, head) {
    if (busy || !rxpvOn() || !d || !d.body) return _d.apply(this, arguments);
    return run(_d, arguments, pat, ts, v => [d, v.pat, v.ts, head]);
  };
}

