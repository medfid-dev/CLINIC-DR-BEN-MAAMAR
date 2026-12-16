'use strict';
/* عيادتي الذكية — واجهة التطبيق (متصلة بالخادم، مزامنة فورية عبر SSE) */

/* ===================== النصوص ===================== */
const L = {
  ar: {
    offline_bar: 'غير متصل بالخادم — جارٍ إعادة الاتصال…', skip_title: 'تنبيه تخطي الدور!', skip_allow: 'نعم، السماح بالدخول ✅', skip_deny: 'رفض ❌',
    camera_title: 'كاميرا المعاينة المباشرة 📸', snap: 'التقاط الآن 📸', close: 'إغلاق', edit_patient: 'تعديل بيانات المريض ✏️', save: 'حفظ ✅', cancel: 'إلغاء',
    edit_nurse: 'تعديل بيانات الممرضة ✏️', nurse_fullname: 'اسم الممرضة الكامل', lbl_phone_s: 'رقم الهاتف', new_pass_opt: 'كلمة مرور جديدة (اتركها فارغة لعدم التغيير):',
    qr_help: 'اطلب من المريض مسح الرمز بكاميرا هاتفه ليتابع دوره دون أن يرى بيانات أي مريض آخر.',
    qr_local_warn: '⚠️ عنوان هذا الموقع محلي؛ لن يفتحه هاتف المريض إلا إن كان على نفس الشبكة. يُفضّل نشر الخادم بعنوان عام (انظر README).',
    print: '🖨️ طباعة', copy_link: 'نسخ الرابط', share: 'مشاركة', app_title: 'عيادتي الذكية', app_sub: 'إدارة الانتظار والمعاينة — متزامنة بين الأجهزة',
    seg_doctor: 'طبيب', seg_nurse: 'ممرضة', seg_register: 'حساب جديد', username: 'اسم المستخدم:', pass: 'كلمة المرور:', login: 'تسجيل الدخول 🚀',
    clinic_code: 'رمز العيادة (يعطيه لكِ الطبيب):', nurse_name: 'اسمكِ كما سجّله الطبيب:', clinic_name: 'اسم العيادة:', doc_name: 'اسم الطبيب الكامل:',
    username_hint: '3–40 حرفاً لاتينياً/أرقاماً (مثل dr.ahmed)', pass_hint: '8 أحرف على الأقل. لا يمكن استرجاعها إن نُسيت — احتفظ بها.', pass2: 'تأكيد كلمة المرور:',
    reg_code: 'رمز التسجيل (من مدير الخدمة):', create_account: 'إنشاء حساب الطبيب والبدء 🚀', logout: 'خروج', tab_waiting: 'الانتظار', tab_consult: 'المعاينة 🩺',
    tab_add: 'تسجيل ➕', tab_nurses: 'الممرضات 👩‍⚕️', tab_archive: 'الأرشيف 📁', tab_settings: 'الإعدادات ⚙️', tab_patients: 'المرضى والانتظار 👥',
    reg_doc_title: 'تسجيل مريض جديد', btn_reg_add: 'تسجيل وإضافة للانتظار 🔔', clinic_code_title: 'رمز عيادتك (تدخل به الممرضات)', copy: 'نسخ',
    manage_nurses: 'إدارة ممرضات العيادة', nurse_pass: 'كلمة مرور الممرضة (6 أحرف فأكثر)', btn_add_nurse: 'إضافة ممرضة جديدة 👩‍⚕️',
    archive_title: 'أرشيف السجلات الطبية 📁', search_name: '🔍 بحث باسم المريض...', search_year: '📅 سنة الميلاد...', search_tooth: '🦷 رقم/مكان السن...',
    all_genders: 'جميع الأجناس', male: 'ذكر', female: 'أنثى', all_treat: 'جميع العلاجات', today: 'اليوم', yesterday: 'أمس', this_week: 'هذا الأسبوع', from_l: 'من', to_l: 'إلى', clear_day: 'مسح ✖', tr_ext: 'قلع', tr_endo: 'علاج عصب', tr_cons: 'استشارة', tr_pros: 'تركيب', tr_white: 'تبييض', tr_other: 'أخرى',
    match_results: 'النتائج المطابقة:', load_more: 'عرض المزيد', waiting_rem: '👥 المرضى المتبقون في الانتظار:', today_patients: 'قائمة مرضى اليوم',
    settings_title: 'إعدادات التطبيق ⚙️', set_manage: 'إدارة العيادة', teeth_map: '🦷 مخطط أسنان المريض', teeth_map_ext: 'مقلوع', teeth_map_trt: 'تمّ علاجه', teeth_map_none: 'لا توجد أسنان مسجّلة بعد', hist_title: '📋 سجل المريض', hist_first: 'أول زيارة', hist_last: 'آخر زيارة', hist_visits: 'عدد الزيارات', hist_none: 'لا توجد زيارات منتهية مسجّلة لهذا المريض بعد.', hist_cur: 'الزيارة الحالية', hist_wait_st: 'ينتظر', hist_in_st: 'في المعاينة', hist_load_fail: 'تعذّر تحميل السجل', hist_visit_n: 'زيارة {n}', set_appearance: 'المظهر والألوان', dark_mode: 'الوضع الداكن', theme_color: 'لون العيادة', set_lang: 'اللغة', app_lang: 'لغة التطبيق',
    set_sound: 'التنبيهات', sound_alerts: 'التنبيهات الصوتية', auto_qr: 'إظهار QR بعد تسجيل المريض', sys_notif: 'إشعارات النظام', sys_notif_sub: 'تصلك التنبيهات حتى لو كان التطبيق مغلقاً أو الشاشة مقفلة', enable: 'تفعيل',
    install_app: 'تثبيت التطبيق', install_sub: 'يُفتح كتطبيق مستقل على الجوال أو الحاسوب', install: 'تثبيت', set_clinic: 'بيانات العيادة', chg_pass: 'تغيير كلمة المرور',
    old_pass: 'كلمة المرور الحالية', new_pass: 'كلمة المرور الجديدة (8 أحرف فأكثر)', change: 'تغيير', chg_pass_hint: 'ستُغلق جلسات باقي الأجهزة.', set_backup: 'النسخ الاحتياطي', set_schedule: 'تسجيل الممرضة للمرضى', sched_enable: 'تقييد وقت التسجيل', sched_enable_sub: 'عند الإيقاف تسجّل الممرضة في أي وقت', sched_days: 'الأيام المسموحة:', sched_from: 'من الساعة:', sched_to: 'إلى الساعة:', sched_hint: 'خارج هذه الأيام والأوقات لا تستطيع الممرضة تسجيل مرضى جدد، أما أنت فتسجّل في أي وقت.', days_full: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], reg_closed: '⏰ التسجيل مغلق حالياً. أوقات التسجيل: {d} من {a} إلى {b}', e_registration_closed: 'التسجيل مغلق خارج الأوقات التي حدّدها الطبيب', t_sched_saved: 'تم حفظ أوقات التسجيل',
    export_data: 'تصدير نسخة 📥', import_data: 'استعادة 📤', backup_hint: 'تتضمّن المرضى والأرشيف والصور والعلاجات وأسعارها وعدد حصصها (دون كلمات المرور).', wipe_data: 'حذف جميع بيانات المرضى…', delete_account: 'حذف الحساب نهائياً…',
    // ديناميكية
    lbl_name: 'اسم المريض:', lbl_birth: 'سنة الازدياد:', lbl_gender: 'الجنس:', lbl_reason: 'سبب الزيارة:', lbl_tooth: 'السن (اختياري):', lbl_phone: 'رقم الهاتف (اختياري):',
    age_fmt: 'العمر: {n} سنة', age_none: 'العمر: --', years_short: 'سنة', doc_title: 'لوحة الطبيب 🔔', doc_sub: 'إشراف عام وعيادة مباشرة', nurse_title: 'شاشة الممرضة', nurse_welcome: 'الممرضة: {n}',
    hero_doc: 'د. {n}', price_cat_base: 'عام', price_cat_front: 'أمامية', price_cat_pre: 'ضواحك', price_cat_molar: 'أضراس', price_cat_wisdom: 'ضرس العقل', prices_hint2: 'السعر المكتوب يُطبَّق على أي سن. لتسعير كل نوع سن بشكل مختلف افتح «خيارات متقدمة» واملأ أمامية/ضواحك/أضراس/ضرس العقل (القواطع والأنياب = أمامية، الأضراس اللبنية = أضراس، 18/28/38/48 = ضرس العقل). وما تتركه فارغاً يُطبَّق عليه السعر العام.', due_l: 'المستحق', paid_now: 'المدفوع الآن', pay_all: 'سداد كل المتبقي', pay_half: 'النصف', pay_zero: 'لا شيء', acct_title: '💼 حساب المريض', acct_prev: 'متبقٍّ من زيارات سابقة:', follow_l: 'حصة متابعة لعلاج سابق (بدون سعر جديد)', after_l: 'المتبقي بعد هذه الزيارة:', over_warn: '⚠️ المدفوع أكبر من المستحق والمتبقي السابق، ولن يُحتسب الفائض.', rem_l: 'متبقٍّ', paid_l: 'مدفوع', add_pay: 'إضافة دفعة', pay_prompt: 'مبلغ الدفعة (المتبقي: {r}):\nأي زيادة تسدّد ديوناً أخرى للمريض ثم تُودَع في وعائه.', t_paid: 'تم تسجيل الدفعة ✅', pays_l: 'الدفعات:', total_due: 'المستحق:', total_paid: 'المحصَّل:', total_debt: 'المتبقي:',  set_prices: '💰 قائمة الأسعار', prices_hint: 'لكل علاج: عدد حصصه المعتاد وسعره. إن كان ينتهي في زيارة واحدة فاجعل الحصص 1 فلا يُقسَّم السعر ولا يبقى العلاج مفتوحاً بعد الزيارة. يظهر في المعاينة ويمكنك تعديله لكل مريض، وإضافة حصة أثناء العلاج.', currency_l: 'العملة (اختياري):', price_l: 'السعر', price_total: 'الإجمالي:', t_prices_saved: 'تم حفظ الأسعار ✅', teeth_title: '🦷 مخطط الأسنان (اختر السن المعالج)', teeth_perm: 'أسنان دائمة (بالغ)', teeth_prim: 'أسنان لبنية (طفل)', teeth_sel: 'المحدد:', teeth_none: 'لم يُحدَّد سن', teeth_clear: 'مسح', teeth_ur: 'علوي أيمن', teeth_ul: 'علوي أيسر', teeth_lr: 'سفلي أيمن', teeth_ll: 'سفلي أيسر', doc_sub2: '{c} — {n}', in_room: 'في المعاينة 🩺', enter: 'دخول', edit: 'تعديل', del: 'حذف', call: 'استدعاء 🩺', qr: 'QR', doctor_word: 'طبيب', ticket_no: 'تذكرة',
    sex: 'الجنس', birth: 'سنة الميلاد', tooth: 'السن', empty_today: 'لا توجد سجلات اليوم', empty_wait: 'قاعة الانتظار فارغة', empty_room: 'لا يوجد مريض حالياً في غرفة الكشف.',
    consult_patient: '👤 المريض:', reason_l: '📌 السبب:', tooth_l: '🦷 رقم/مكان السن:', gender_l: '👤 الجنس:', birth_l: '📅 الميلاد:', phone_l: '📞 الهاتف:', wait_l: '⏳ وقت الانتظار:', not_set: 'غير مسجل',
    xrays: '📷 صور الكشف / الأشعة المرفقة:', no_images: 'لم يتم إرفاق صور بعد.', cam_live: '📷 الكاميرا المباشرة', upload_gal: '📁 رفع من الاستوديو', pick_treat: 'اختر العلاجات المنجزة للمريض:', pick_treat_multi: 'يمكنك تحديد أكثر من علاج، ويُجمع سعرها تلقائياً.', pick_treat_min: 'يجب أن يبقى علاج واحد على الأقل',
    task_title: '📌 مهمة للممرضة', task_to_l: 'إرسال إلى:', task_all: 'كل الممرضات', task_ph: 'اكتب المهمة…', task_send: 'إرسال المهمة', task_sent: 'تم إرسال المهمة ✅', task_list_t: 'المهام المرسلة', task_empty: 'لا توجد مهام بعد', task_pending: 'بانتظار الممرضة', task_done_by: 'أنجزتها: {n}', task_to_n: 'إلى: {n}', task_ok: '✔ تمت المهمة', task_new: 'مهمة جديدة من الطبيب', task_finished: '✅ تمت المهمة', task_del: 'حذف', task_q1: 'تحضير الغرفة', task_q2: 'تعقيم الأدوات', task_q3: 'استدعاء المريض التالي', task_q4: 'تجهيز جهاز الأشعة', task_confirm_del: 'حذف هذه المهمة؟',
    t_ext: '🦷 قلع', t_endo: '🩺 عصب', t_cons: '📋 استشارة', t_pros: '💎 تركيب', t_white: '✨ تبييض', t_other: '📝 أخرى', notes_ph: 'ملاحظات / تشخيص (اختياري)...', finish: '✅ إنهاء المعاينة وحفظ السجل بالأرشيف',
    reg_nurse: 'سجّلت المريض: {n}', reg_nurse_anon: 'الممرضة', reg_doctor: 'سجّله الطبيب', reg_online: 'حجز إلكتروني من المريض',
    lt1: 'أقل من دقيقة', min_n: '{n} دقيقة', no_nurses: 'لا توجد ممرضات مسجلات حالياً', phone_short: 'الهاتف: {p}', no_results: 'لا توجد نتائج مطابقة', date_l: 'التاريخ:', reason_s: 'السبب', dur_l: 'مدة المعاينة', wait_s: 'الانتظار', notes_l: 'ملاحظات:',
    skip_msg: 'الممرضة تحاول إدخال المريض ({a}) بالرغم من وجود المريض ({b}) قبله في القائمة. هل تسمح بتخطي الدور؟',
    // رسائل
    t_welcome_new: '🔔 مريض جديد في الانتظار', t_added: 'تمت إضافة: {n}', t_enter: '🩺 دخول مريض للمعاينة', t_entered: 'تم إدخال المريض: {n}', t_done: '✅ انتهت المعاينة!', t_done_msg: 'أنهى الطبيب معاينة {n}. يمكنك إدخال المريض التالي الآن.',
    t_skip_denied: 'رفض الطبيب إدخال {n} قبل دوره.', t_skip_sent: 'المريض ليس في أول القائمة. تم إرسال طلب تجاوز للطبيب!', t_busy: 'الطبيب مشغول حالياً بمعاينة مريض آخر.', t_registered: 'تم تسجيل المريض بنجاح!', t_saved: 'تم الحفظ بنجاح ✅',
    t_deleted: 'تم الحذف.', t_finished: 'تم إنهاء المعاينة وحفظ الملف في الأرشيف! ✅', t_nurse_added: 'تمت إضافة الممرضة بنجاح 👩‍⚕️', t_copied: 'تم النسخ ✅', t_img_ok: 'تمت إضافة الصور 📷', t_img_fail: 'تعذّر تحميل بعض الصور',
    c_del_patient: 'هل تأكدت من حذف هذا المريض؟', c_del_nurse: 'هل أنت متأكد من حذف حساب هذه الممرضة؟', c_del_arch: 'حذف هذا السجل نهائياً من الأرشيف؟', c_restore: 'سيتم استبدال بيانات المرضى والأرشيف الحالية بالنسخة الاحتياطية. المتابعة؟',
    c_wipe: 'سيتم حذف كل المرضى والأرشيف والصور نهائياً. اكتب كلمة مرور الطبيب للتأكيد:', c_delacc: 'سيتم حذف حسابك وكل بياناته نهائياً ولا يمكن التراجع. اكتب كلمة مرور الطبيب للتأكيد:', restored: 'تمت الاستعادة: {p} مريض في الانتظار، {a} سجل أرشيف', restored_skip: '⚠️ لم تُستعَد بعض البيانات (غير صالحة أو ناقصة في الملف): {p} مريض، {a} سجل أرشيف، {i} صورة. نسخة من بياناتك السابقة محفوظة على الخادم.',
    cam_not_ready: 'الكاميرا غير جاهزة بعد', pass_mismatch: 'كلمتا المرور غير متطابقتين', bad_year: 'تحقق من اسم المريض وسنة الازدياد (1900 – {y})', notif_on: 'تم تفعيل الإشعارات', notif_denied: 'الإشعارات محظورة من إعدادات المتصفح', push_on: '✅ مفعّلة على هذا الجهاز', push_off: '⚠️ غير مفعّلة — اضغط «تفعيل» لتصلك التنبيهات والتطبيق مغلق', push_blocked: '⛔ محظورة — فعّلها من إعدادات الموقع في المتصفح/النظام', push_ios: 'ℹ️ على آيفون: أضف التطبيق إلى الشاشة الرئيسية (مشاركة ← إضافة إلى الشاشة الرئيسية) ثم افتحه وفعّل التنبيهات', push_unsupported: 'ℹ️ هذا المتصفح لا يدعم إشعارات النظام', push_fail: 'تعذّر تفعيل الإشعارات، حاول مجدداً', install_done: '✅ التطبيق مثبّت ويعمل كتطبيق مستقل', install_ready: 'اضغط «تثبيت» ليُضاف إلى شاشتك الرئيسية ويفتح كتطبيق مستقل', install_ios: 'على آيفون/آيباد: اضغط زر المشاركة في سفاري ثم «إضافة إلى الشاشة الرئيسية»', install_manual: 'من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». (يتطلب اتصال HTTPS)', tr_add: '＋ إضافة علاج', tr_name_ph: 'اسم العلاج', tr_hint: 'أضف علاجاتك أو عدّل أسماءها وأسعارها أو احذفها. تظهر هذه القائمة في واجهة المعاينة. السجلات القديمة في الأرشيف لا تتغيّر.', tr_last: 'يجب أن يبقى علاج واحد على الأقل', e_duplicate: 'اسم علاج مكرر', tr_empty_name: 'اكتب اسماً لكل علاج', tr_up: 'أعلى', tr_down: 'أسفل', tr_del: 'حذف',
    qr_title: 'تذكرة {n} — {name}', slip_title: 'تابع دورك من هاتفك', slip_sub: 'امسح الرمز لمعرفة عدد المنتظرين قبلك. لا تظهر لك بيانات أي مريض آخر.',
    e_bad_credentials: 'بيانات الدخول غير صحيحة', e_rate_limited: 'محاولات كثيرة، أعد المحاولة بعد قليل', e_exists: 'الاسم مستخدم مسبقاً', e_invalid_input: 'تحقق من البيانات المدخلة', e_forbidden: 'غير مسموح لك بهذا الإجراء',
    e_unauthorized: 'انتهت الجلسة، سجّل الدخول من جديد', e_reg_closed: 'التسجيل مغلق على هذا الخادم', e_pending: 'حسابك بانتظار موافقة مالك التطبيق. سيُفعَّل بعد القبول.', e_suspended: 'هذا الحساب موقوف. تواصل مع مالك التطبيق.', e_too_many_pending: 'عدد طلبات التسجيل المعلّقة كبير، حاول لاحقاً', reg_pending: 'تم استلام طلبك ✅ حسابك بانتظار موافقة مالك التطبيق، ثم تستطيع الدخول.', e_bad_code: 'رمز التسجيل غير صحيح', e_busy: 'الطبيب مشغول حالياً بمعاينة مريض آخر.', e_not_found: 'العنصر غير موجود (ربما حُذف)',
    e_not_waiting: 'حالة المريض تغيّرت', e_limit: 'تم بلوغ الحد الأقصى', e_too_large: 'الملف كبير جداً', e_network: 'تعذّر الاتصال بالخادم', e_server_error: 'خطأ في الخادم'
  },
  en: {
    offline_bar: 'Disconnected from server — reconnecting…', skip_title: 'Queue skip request!', skip_allow: 'Yes, allow entry ✅', skip_deny: 'Deny ❌',
    camera_title: 'Live camera 📸', snap: 'Capture 📸', close: 'Close', edit_patient: 'Edit patient ✏️', save: 'Save ✅', cancel: 'Cancel',
    edit_nurse: 'Edit nurse ✏️', nurse_fullname: 'Nurse full name', lbl_phone_s: 'Phone number', new_pass_opt: 'New password (leave empty to keep):',
    qr_help: "Ask the patient to scan this code with their phone camera to follow their turn — they can't see any other patient's data.",
    qr_local_warn: "⚠️ This site's address is local; the patient's phone can only open it on the same network. Publish the server on a public address (see README).",
    print: '🖨️ Print', copy_link: 'Copy link', share: 'Share', app_title: 'MY SMART CLINIC', app_sub: 'Queue & consultation — synced across devices',
    seg_doctor: 'Doctor', seg_nurse: 'Nurse', seg_register: 'New account', username: 'Username:', pass: 'Password:', login: 'Login 🚀',
    clinic_code: 'Clinic code (from your doctor):', nurse_name: 'Your name as registered by the doctor:', clinic_name: 'Clinic name:', doc_name: 'Doctor full name:',
    username_hint: '3–40 latin letters/digits (e.g. dr.ahmed)', pass_hint: 'At least 8 characters. It cannot be recovered if forgotten.', pass2: 'Confirm password:',
    reg_code: 'Registration code (from the service admin):', create_account: 'Create doctor account 🚀', logout: 'Logout', tab_waiting: 'Queue', tab_consult: 'Consultation 🩺',
    tab_add: 'Register ➕', tab_nurses: 'Nurses 👩‍⚕️', tab_archive: 'Archive 📁', tab_settings: 'Settings ⚙️', tab_patients: 'Patients & Queue 👥',
    reg_doc_title: 'Register new patient', btn_reg_add: 'Register & add to queue 🔔', clinic_code_title: 'Your clinic code (nurses log in with it)', copy: 'Copy',
    manage_nurses: 'Manage clinic nurses', nurse_pass: 'Nurse password (6+ chars)', btn_add_nurse: 'Add nurse 👩‍⚕️',
    archive_title: 'Medical records archive 📁', search_name: '🔍 Search by name...', search_year: '📅 Birth year...', search_tooth: '🦷 Tooth / location...',
    all_genders: 'All genders', male: 'Male', female: 'Female', all_treat: 'All treatments', today: 'Today', yesterday: 'Yesterday', this_week: 'This week', from_l: 'From', to_l: 'To', clear_day: 'Clear ✖', tr_ext: 'Extraction', tr_endo: 'Root canal', tr_cons: 'Consultation', tr_pros: 'Prosthetics', tr_white: 'Whitening', tr_other: 'Other',
    match_results: 'Matching records:', load_more: 'Load more', waiting_rem: '👥 Patients waiting:', today_patients: "Today's patients",
    settings_title: 'App settings ⚙️', set_manage: 'Clinic management', teeth_map: '🦷 Patient dental chart', teeth_map_ext: 'Extracted', teeth_map_trt: 'Treated', teeth_map_none: 'No teeth recorded yet', hist_title: '📋 Patient record', hist_first: 'First visit', hist_last: 'Last visit', hist_visits: 'Visits', hist_none: 'No completed visits recorded for this patient yet.', hist_cur: 'Current visit', hist_wait_st: 'Waiting', hist_in_st: 'In consultation', hist_load_fail: 'Could not load the record', hist_visit_n: 'Visit {n}', set_appearance: 'Appearance', dark_mode: 'Dark mode', theme_color: 'Theme color', set_lang: 'Language', app_lang: 'Interface language',
    set_sound: 'Notifications', sound_alerts: 'Sound alerts', auto_qr: 'Show QR after registering a patient', sys_notif: 'System notifications', sys_notif_sub: 'Alerts reach you even when the app is closed or the screen is locked', enable: 'Enable',
    install_app: 'Install app', install_sub: 'Opens as a standalone app on phone or computer', install: 'Install', set_clinic: 'Clinic info', chg_pass: 'Change password',
    old_pass: 'Current password', new_pass: 'New password (8+ chars)', change: 'Change', chg_pass_hint: 'Other devices will be signed out.', set_backup: 'Backup', set_schedule: 'Nurse patient registration', sched_enable: 'Restrict registration times', sched_enable_sub: 'When off, nurses can register at any time', sched_days: 'Allowed days:', sched_from: 'From:', sched_to: 'To:', sched_hint: 'Outside these days and times nurses cannot register new patients. You can always register.', days_full: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], reg_closed: '⏰ Registration is closed right now. Hours: {d}, {a} to {b}', e_registration_closed: 'Registration is closed outside the hours set by the doctor', t_sched_saved: 'Registration hours saved',
    export_data: 'Export backup 📥', import_data: 'Restore 📤', backup_hint: 'Includes patients, archive, images, treatments with prices and session counts (not passwords).', wipe_data: 'Delete all patient data…', delete_account: 'Delete account permanently…',
    lbl_name: 'Patient name:', lbl_birth: 'Birth year:', lbl_gender: 'Gender:', lbl_reason: 'Reason for visit:', lbl_tooth: 'Tooth (optional):', lbl_phone: 'Phone (optional):',
    age_fmt: 'Age: {n}', age_none: 'Age: --', years_short: 'y', doc_title: 'Doctor panel 🔔', doc_sub: 'Supervision & direct clinic', nurse_title: 'Nurse screen', nurse_welcome: 'Nurse: {n}',
    hero_doc: 'Dr. {n}', price_cat_base: 'General', price_cat_front: 'Front', price_cat_pre: 'Premolar', price_cat_molar: 'Molar', price_cat_wisdom: 'Wisdom', prices_hint2: 'The price you enter applies to any tooth. To price each tooth type differently, open “Advanced” and fill Front/Premolar/Molar/Wisdom (incisors & canines = Front, primary molars = Molar, teeth 18/28/38/48 = Wisdom). Anything left empty uses the general price.', due_l: 'Amount due', paid_now: 'Paid now', pay_all: 'Pay all outstanding', pay_half: 'Half', pay_zero: 'None', acct_title: '💼 Patient account', acct_prev: 'Outstanding from earlier visits:', follow_l: 'Follow-up session of an earlier treatment (no new charge)', after_l: 'Outstanding after this visit:', over_warn: '⚠️ Paid exceeds what is due plus earlier balance; the excess is ignored.', rem_l: 'Outstanding', paid_l: 'Paid', add_pay: 'Add payment', pay_prompt: 'Payment amount (outstanding: {r}):\nAny excess pays the patient\'s other debts, then goes to the wallet.', t_paid: 'Payment recorded ✅', pays_l: 'Payments:', total_due: 'Due:', total_paid: 'Collected:', total_debt: 'Outstanding:',  set_prices: '💰 Price list', prices_hint: 'For each treatment: its usual number of sessions and price. If it finishes in one visit, set sessions to 1 so the price isn’t split and the treatment isn’t left open. Shown in the consultation; editable per patient, and you can add a session mid-treatment.', currency_l: 'Currency (optional):', price_l: 'Price', price_total: 'Total:', t_prices_saved: 'Prices saved ✅', teeth_title: '🦷 Tooth chart (select treated tooth)', teeth_perm: 'Permanent (adult)', teeth_prim: 'Primary (child)', teeth_sel: 'Selected:', teeth_none: 'No tooth selected', teeth_clear: 'Clear', teeth_ur: 'Upper right', teeth_ul: 'Upper left', teeth_lr: 'Lower right', teeth_ll: 'Lower left', doc_sub2: '{c} — {n}', in_room: 'In consultation 🩺', enter: 'Enter', edit: 'Edit', del: 'Delete', call: 'Call in 🩺', qr: 'QR', doctor_word: 'Doctor', ticket_no: 'Ticket',
    sex: 'Gender', birth: 'Birth year', tooth: 'Tooth', empty_today: 'No records today', empty_wait: 'Waiting room is empty', empty_room: 'No patient in the consultation room.',
    consult_patient: '👤 Patient:', reason_l: '📌 Reason:', tooth_l: '🦷 Tooth:', gender_l: '👤 Gender:', birth_l: '📅 Born:', phone_l: '📞 Phone:', wait_l: '⏳ Waited:', not_set: 'Not set',
    xrays: '📷 Attached photos / X-rays:', no_images: 'No images attached yet.', cam_live: '📷 Live camera', upload_gal: '📁 Upload from gallery', pick_treat: 'Select the treatments performed:', pick_treat_multi: 'You can select more than one treatment; prices are added up automatically.', pick_treat_min: 'At least one treatment must stay selected',
    task_title: '📌 Task for the nurse', task_to_l: 'Send to:', task_all: 'All nurses', task_ph: 'Write the task…', task_send: 'Send task', task_sent: 'Task sent ✅', task_list_t: 'Sent tasks', task_empty: 'No tasks yet', task_pending: 'Waiting for the nurse', task_done_by: 'Done by: {n}', task_to_n: 'To: {n}', task_ok: '✔ Task done', task_new: 'New task from the doctor', task_finished: '✅ Task completed', task_del: 'Delete', task_q1: 'Prepare the room', task_q2: 'Sterilize instruments', task_q3: 'Call the next patient', task_q4: 'Set up the X-ray unit', task_confirm_del: 'Delete this task?',
    t_ext: '🦷 Extraction', t_endo: '🩺 Root canal', t_cons: '📋 Consult', t_pros: '💎 Prosthetics', t_white: '✨ Whitening', t_other: '📝 Other', notes_ph: 'Notes / diagnosis (optional)...', finish: '✅ Finish consultation & archive record',
    reg_nurse: 'Registered by: {n}', reg_nurse_anon: 'nurse', reg_doctor: 'Registered by the doctor', reg_online: 'Booked online by the patient',
    lt1: 'under a minute', min_n: '{n} min', no_nurses: 'No nurses registered yet', phone_short: 'Phone: {p}', no_results: 'No matching records', date_l: 'Date:', reason_s: 'Reason', dur_l: 'Consultation', wait_s: 'Waited', notes_l: 'Notes:',
    skip_msg: 'The nurse wants to send in ({a}) although ({b}) is before them in the queue. Allow skipping?',
    t_welcome_new: '🔔 New patient waiting', t_added: 'Added: {n}', t_enter: '🩺 Patient entering', t_entered: 'Patient sent in: {n}', t_done: '✅ Consultation finished!', t_done_msg: 'The doctor finished with {n}. You can send in the next patient.',
    t_skip_denied: 'The doctor declined to see {n} before their turn.', t_skip_sent: 'Patient is not first in the queue. Skip request sent to the doctor!', t_busy: 'The doctor is busy with another patient.', t_registered: 'Patient registered!', t_saved: 'Saved ✅',
    t_deleted: 'Deleted.', t_finished: 'Consultation finished and archived! ✅', t_nurse_added: 'Nurse added 👩‍⚕️', t_copied: 'Copied ✅', t_img_ok: 'Images added 📷', t_img_fail: 'Some images could not be uploaded',
    c_del_patient: 'Delete this patient?', c_del_nurse: "Delete this nurse's account?", c_del_arch: 'Permanently delete this archive record?', c_restore: 'Current patients and archive will be replaced by the backup. Continue?',
    c_wipe: 'All patients, archive and images will be permanently deleted. Enter the doctor password to confirm:', c_delacc: 'Your account and all its data will be permanently deleted. Enter the doctor password to confirm:', restored: 'Restored: {p} waiting, {a} archive records', restored_skip: '⚠️ Some data could not be restored (invalid or incomplete in the file): {p} patients, {a} archive records, {i} images. A copy of your previous data is kept on the server.',
    cam_not_ready: 'Camera not ready yet', pass_mismatch: 'Passwords do not match', bad_year: 'Check patient name and birth year (1900 – {y})', notif_on: 'Notifications enabled', notif_denied: 'Notifications are blocked in browser settings', push_on: '✅ Enabled on this device', push_off: '⚠️ Not enabled — tap “Enable” to receive alerts while the app is closed', push_blocked: '⛔ Blocked — allow notifications in the site/system settings', push_ios: 'ℹ️ On iPhone: add the app to the Home Screen (Share → Add to Home Screen), open it, then enable alerts', push_unsupported: 'ℹ️ This browser does not support system notifications', push_fail: 'Could not enable notifications, please retry', install_done: '✅ The app is installed and runs standalone', install_ready: 'Tap “Install” to add it to your home screen and open it as a standalone app', install_ios: 'On iPhone/iPad: tap Share in Safari, then “Add to Home Screen”', install_manual: 'From the browser menu ⋮ choose “Install app” or “Add to Home screen”. (Requires HTTPS)', tr_add: '＋ Add treatment', tr_name_ph: 'Treatment name', tr_hint: 'Add your treatments, or edit their names and prices, or delete them. This list appears in the consultation screen. Existing archive records are not changed.', tr_last: 'At least one treatment must remain', e_duplicate: 'Duplicate treatment name', tr_empty_name: 'Enter a name for every treatment', tr_up: 'Up', tr_down: 'Down', tr_del: 'Delete',
    qr_title: 'Ticket {n} — {name}', slip_title: 'Follow your turn on your phone', slip_sub: "Scan the code to see how many people are ahead of you. You can't see any other patient's data.",
    e_bad_credentials: 'Incorrect login details', e_rate_limited: 'Too many attempts, try again shortly', e_exists: 'Name already in use', e_invalid_input: 'Please check the entered data', e_forbidden: 'You are not allowed to do this',
    e_unauthorized: 'Session expired, please sign in again', e_reg_closed: 'Registration is closed on this server', e_pending: 'Your account is waiting for the app owner\'s approval.', e_suspended: 'This account is suspended. Contact the app owner.', e_too_many_pending: 'Too many pending requests, try later', reg_pending: 'Request received ✅ Your account is waiting for the app owner\'s approval, then you can sign in.', e_bad_code: 'Wrong registration code', e_busy: 'The doctor is busy with another patient.', e_not_found: 'Item not found (maybe deleted)',
    e_not_waiting: 'Patient status changed', e_limit: 'Limit reached', e_too_large: 'File too large', e_network: 'Cannot reach the server', e_server_error: 'Server error'
  }
};
const REASONS_D = [
  ['قلع أسنان', 'Dental extraction'], ['علاج عصب (قناة الجذر)', 'Root canal treatment'], ['استشارة وطوارئ', 'Consultation & emergency'],
  ['تركيب وجسور', 'Crowns & bridges'], ['تبييض وتنظيف', 'Whitening & scaling'], ['إجراء طبي آخر', 'Other procedure']
];
const RT_D = { 'قلع أسنان': 'قلع', 'علاج عصب (قناة الجذر)': 'علاج عصب', 'استشارة وطوارئ': 'استشارة', 'تركيب وجسور': 'جلسة تركيب', 'تبييض وتنظيف': 'تبييض أسنان', 'إجراء طبي آخر': 'أخرى' };
const REASONS_G = [['كشف', 'Check-up'], ['متابعة', 'Follow-up'], ['استشارة وطوارئ', 'Consultation & emergency'], ['نتائج تحاليل / أشعة', 'Test / imaging results'], ['إجراء طبي آخر', 'Other procedure']];
const RT_G = { 'كشف': 'كشف', 'متابعة': 'متابعة', 'استشارة وطوارئ': 'استشارة', 'نتائج تحاليل / أشعة': 'تحاليل وفحوصات', 'إجراء طبي آخر': 'إجراء علاجي' };
let REASONS = REASONS_D, REASON_TREAT = RT_D;
/* التخصص: الأسنان (الافتراضي) أو غيره ← تُنزع واجهة الأسنان (مخطط السن، رقم السن، التقويم، ألوان الأسنان) وتُضاف حقول الفحص العامة */
const DENT = () => !S.me || !S.me.specialty || S.me.specialty === 'dental';
/* القائمة الفعّالة لأسباب الزيارة: الافتراضية حسب التخصص، أو قائمة الطبيب المخصّصة (S.me.reasons) */
const REASON_EN = {}; for (const r of REASONS_D.concat(REASONS_G)) REASON_EN[r[0]] = r[1];
function applyReasons() {
  const d = DENT(), cu = S.me && Array.isArray(S.me.reasons) && S.me.reasons.length ? S.me.reasons : null;
  REASONS = cu ? cu.map(r => [r.name, REASON_EN[r.name] || r.name]) : (d ? REASONS_D : REASONS_G);
  REASON_TREAT = cu ? Object.fromEntries(cu.map(r => [r.name, r.treat || ''])) : (d ? RT_D : RT_G);
  S._rsig = JSON.stringify(cu);
}
function reasonRowHTML(name, treat) {
  const opts = ['<option value="">' + esc(t('rs_treat_none')) + '</option>'].concat(treatList().map(x => `<option value="${esc(x)}"${x === treat ? ' selected' : ''}>${esc(x)}</option>`)).join('');
  return `<div class="rs-row"><input type="text" class="rs-name" maxlength="60" value="${esc(name)}" placeholder="${esc(t('rs_name_ph'))}"><select class="rs-treat">${opts}</select><span class="rs-btns"><button type="button" class="btn-action rs-b" data-act="rsUp" title="${esc(t('rs_up'))}">↑</button><button type="button" class="btn-action rs-b" data-act="rsDown" title="${esc(t('rs_down'))}">↓</button><button type="button" class="btn-action btn-red rs-b" data-act="rsDel" title="${esc(t('rs_del'))}">✕</button></span></div>`;
}
const reasonsFill = rows => { const b = $('.rs-list', $('form[data-form=reasons]')); b.innerHTML = rows.map(r => reasonRowHTML(r.name, r.treat)).join(''); };
const reasonsRead = () => $$('.rs-row', $('form[data-form=reasons]')).map(r => ({ name: $('.rs-name', r).value.trim(), treat: $('.rs-treat', r).value })).filter(r => r.name);
function applySpecialty() {
  const d = DENT(); document.body.classList.toggle('no-dental', !d);
  if (S._spec === d) return; S._spec = d; applyReasons();
  try { renderPatientForms(); } catch (e) {}
  const c = $('#consultationArea'); if (c) c.dataset.sig = '';
}
const TREAT_I18N = { 'قلع': 't_ext', 'علاج عصب': 't_endo', 'استشارة': 't_cons', 'جلسة تركيب': 't_pros', 'تبييض أسنان': 't_white', 'أخرى': 't_other' };
const TREATS = [['قلع', 't_ext'], ['علاج عصب', 't_endo'], ['استشارة', 't_cons'], ['جلسة تركيب', 't_pros'], ['تبييض أسنان', 't_white'], ['أخرى', 't_other']];

/* ===================== الحالة ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
Object.assign(L.ar, { set_reasons: 'قائمة أسباب الزيارة (العلاجات)', reasons_hint: 'هذه هي القائمة المنسدلة التي تظهر للممرضة عند تسجيل المريض. عدّل الأسماء وأضف أو احذف ورتّبها؛ وتصل التغييرات لأجهزة الممرضات فوراً. «العلاج المقترح» هو ما يُضاف تلقائياً عند بدء المعاينة.', rs_name_ph: 'اسم السبب / العلاج', rs_treat_none: 'العلاج المقترح: (بدون)', rs_add: '➕ إضافة سبب', rs_reset: '↺ استعادة الافتراضي', rs_saved: 'حُفظت القائمة وتصل الممرضات فوراً ✅', rs_min: 'أضف سبباً واحداً على الأقل', rs_up: 'أعلى', rs_down: 'أسفل', rs_del: 'حذف' });
Object.assign(L.en, { set_reasons: 'Visit reasons list (treatments)', reasons_hint: 'This is the dropdown nurses see when registering a patient. Rename, add, delete and reorder items; changes reach nurse devices instantly. «Suggested treatment» is added automatically when the consultation starts.', rs_name_ph: 'Reason / treatment name', rs_treat_none: 'Suggested treatment: (none)', rs_add: '➕ Add reason', rs_reset: '↺ Restore defaults', rs_saved: 'List saved — nurses get it instantly ✅', rs_min: 'Add at least one reason', rs_up: 'Up', rs_down: 'Down', rs_del: 'Delete' });
/* الأسبوع يبدأ السبت وينتهي الجمعة: ترتيب العرض لأيام JS (0=الأحد … 6=السبت)؛ التخزين والمنطق كما هما */
const WEEK_ORDER = [6, 0, 1, 2, 3, 4, 5];
const vcB = (n, ap) => n == null ? '' : `<span class="vc" title="${esc(t('hist_visits'))}">${+n || 0}</span>${lateB(ap)}`;
/* بجوار عدد الزيارات (الأخضر): متأخر عن موعد حصته = دائرة حمراء بالسالب (-15) · في موعده = دائرة خضراء ✓ · مبكّر = دائرة زرقاء بالموجب (+3) */
const lateB = ap => { if (!ap || typeof localDay !== 'function') return ''; const d = Math.round((Date.parse(ap + 'T00:00:00Z') - Date.parse(localDay() + 'T00:00:00Z')) / 864e5); return d < 0 ? `<span class="vc vc-late" dir="ltr" title="${esc(t('ap_came_late', { n: -d }))}">${d}</span>` : d === 0 ? `<span class="vc vc-ok" title="${esc(t('ap_came'))}">✓</span>` : `<span class="vc vc-early" dir="ltr" title="${esc(t('ap_early', { n: d }))}">+${d}</span>`; };
Object.assign(L.ar, { pay_day_ph: 'يوم صرف الراتب من الشهر (1-31) — اختياري', pay_salary_ph: 'مبلغ الراتب — اختياري', pay_day_l: 'يوم صرف الراتب (1-31):', pay_salary_l: 'مبلغ الراتب:', pay_dur: ['يوم واحد', 'يومين', '{n} أيام', '{n} يوماً'], pay_in: '💰 الراتب بعد {n}', pay_tomorrow: '⏰ الراتب غداً', pay_today: '⏰ اليوم موعد الراتب', pay_late: '⚠️ الراتب متأخر {n}', pay_paid_next: '✅ دُفع هذا الشهر · القادم بعد {n}', pay_every: 'يوم {d} من كل شهر', pay_mark: 'تم دفع الراتب ✅', pay_mark_q: 'تأكيد: هل دفعتَ راتب «{n}» لهذه الدورة؟', t_pay_marked: 'سُجّل دفع الراتب ✅', pay_due_title: '💰 موعد راتب ممرضة', pay_due_tomorrow: 'راتب {n} غداً', pay_due_today: 'اليوم موعد راتب {n}', pay_due_late: 'راتب {n} متأخر {d}' });
Object.assign(L.en, { pay_day_ph: 'Salary day of month (1-31) — optional', pay_salary_ph: 'Salary amount — optional', pay_day_l: 'Salary day (1-31):', pay_salary_l: 'Salary amount:', pay_dur: ['1 day', '2 days', '{n} days', '{n} days'], pay_in: '💰 Salary in {n}', pay_tomorrow: '⏰ Salary due tomorrow', pay_today: '⏰ Salary due today', pay_late: '⚠️ Salary {n} late', pay_paid_next: '✅ Paid this month · next in {n}', pay_every: 'Day {d} of every month', pay_mark: 'Salary paid ✅', pay_mark_q: 'Confirm: did you pay «{n}» for this cycle?', t_pay_marked: 'Salary payment recorded ✅', pay_due_title: '💰 Nurse salary due', pay_due_tomorrow: '{n}\'s salary is due tomorrow', pay_due_today: '{n}\'s salary is due today', pay_due_late: '{n}\'s salary is {d} late' });
/* رواتب الممرضات: عدد الأيام حتى الصرف بتوقيت جهاز الطبيب. days: موجب متبقٍ، 0 اليوم، سالب متأخر */
function payInfo(n) {
  if (!n || !n.payDay) return null;
  const d = new Date(), y = d.getFullYear(), mo = d.getMonth(), td = d.getDate(), dim = (a, b) => new Date(a, b + 1, 0).getDate(), key = (a, b) => a + '-' + String(b + 1).padStart(2, '0');
  const paid = n.paidFor === key(y, mo); let ty = y, tm = mo; if (paid) { tm++; if (tm > 11) { tm = 0; ty++; } }
  return { paid, days: Math.round((Date.UTC(ty, tm, Math.min(n.payDay, dim(ty, tm))) - Date.UTC(y, mo, td)) / 864e5) };
}
const payDur = n => { const u = t('pay_dur'); if (!Array.isArray(u)) return String(n); const k = n === 1 ? 0 : n === 2 ? 1 : n >= 3 && n <= 10 ? 2 : 3; return u[k].replace('{n}', n); };
function payBadge(n) {
  const i = payInfo(n); if (!i) return '';
  const a = Math.abs(i.days), col = i.days < 0 ? '#e5233b' : i.days <= 1 ? '#e08a1e' : '#2e9e6b';
  const txt = i.days < 0 ? t('pay_late', { n: payDur(a) }) : i.days === 0 ? t('pay_today') : i.days === 1 ? t('pay_tomorrow') : i.paid ? t('pay_paid_next', { n: payDur(a) }) : t('pay_in', { n: payDur(a) });
  return `<div style="margin-top:5px;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span class="badge" style="background:color-mix(in srgb,${col} 18%,transparent);color:${col};font-weight:600">${txt}</span><span class="badge">${t('pay_every', { d: n.payDay })}${n.salary != null ? ' · ' + esc(money(n.salary)) : ''}</span></div>`;
}
/* يتجدّد عدّاد الأيام والشارة كل 10 دقائق (تغيّر اليوم دون أي حدث من الخادم) */
setInterval(() => { try { if (!S.me || S.me.role !== 'doctor') return; renderPayBadge(); const tab = $('#nursesTab'); if (tab && tab.classList.contains('active') && S.nurses.length) renderNurses(); } catch (e) {} }, 6e5);
function renderPayBadge() {
  const c = $('#payCount'); if (!c) return;
  const k = (S.pay || []).filter(n => { const i = payInfo(n); return i && i.days <= 1; }).length;
  c.textContent = k; c.classList.toggle('zero', !k);
}
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jget = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

const LEDS = { orange: '#FF9A1F', yellow: '#FFD93D', green: '#3DF08F', cyan: '#35D6FF', white: '#F1F5FF', red: '#FF4D4D' };   // ألوان أرقام الساعة
const settings = Object.assign({ darkMode: false, theme: 'sky', themeColor: '', lang: 'ar', sound: true, autoQr: true, ledColor: 'white' }, jget('cc_settings', {}));
/* لون التطبيق: لون واحد يُشتقّ منه كل شيء (الشريط والخلفيات والبطاقات والحدود والنصوص) في الوضعين الفاتح والداكن */
const THEMES = { sky: '#2E2A6E', mint: '#1F6F78', purple: '#7B2D6E', rose: '#A8324A', green: '#1E7A4C', blue: '#1D5FB4', brown: '#8A4A1C', slate: '#3A4A5C' };
const themeHex = () => /^#[0-9a-f]{6}$/i.test(settings.themeColor) ? settings.themeColor : (THEMES[settings.theme] || THEMES.sky);
function hexHsl(hex) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; const l = (mx + mn) / 2; return { h: Math.round(h * 60), s: d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0, l: l * 100 }; }
function paletteFor(hex, dark) {
  const { h, s: s0, l } = hexHsl(hex), s = Math.max(28, Math.min(80, s0)), H = (x, sat, lig, a) => `hsl(${(h + x + 360) % 360} ${sat}% ${lig}%${a != null ? ' / ' + a : ''})`;
  const base = l > 36 ? H(0, s, 30) : hex;   // لون الشريط والأزرار الرئيسية: غامق دائماً ليبقى النص الأبيض واضحاً
  if (dark) return { '--bar': H(0, 45, 11), '--g1': H(0, 32, 20), '--g2': H(0, 32, 15), '--g3': H(0, 38, 11), '--bg-calm': H(0, 32, 15), '--surface-calm': H(0, 34, 13), '--surface-card': H(0, 30, 20), '--surface-input': H(0, 34, 13), '--surface-sunk': H(0, 32, 16),
    '--border-calm': H(0, 40, 80, .30), '--primary-sage': H(0, Math.max(s, 70), 76), '--on-primary': H(0, 50, 10), '--accent-soft': H(0, 70, 74), '--text-primary': '#FFFFFF', '--text-secondary': H(0, 35, 88), '--text-muted': H(0, 25, 76), '--shadow-calm': '0 10px 24px -14px rgba(0,0,0,.75)', '--auth1': H(-12, 30, 26), '--auth2': H(0, 35, 19), '--auth3': H(0, 40, 13), '--hl1': H(-12, 30, 28), '--hl2': H(0, 40, 20) };
  return { '--bar': base, '--g1': H(-10, 50, 95), '--g2': H(0, 42, 91), '--g3': H(10, 40, 87), '--bg-calm': H(0, 42, 91), '--surface-calm': H(0, 40, 95), '--surface-card': '#FFFFFF', '--surface-input': '#FFFFFF', '--surface-sunk': H(0, 36, 93),
    '--border-calm': H(0, 40, 22, .30), '--primary-sage': base, '--on-primary': '#FFFFFF', '--accent-soft': H(0, s, 38), '--text-primary': H(0, 50, 9), '--text-secondary': H(0, 32, 22), '--text-muted': H(0, 22, 33), '--shadow-calm': `0 10px 24px -14px ${H(0, 50, 20, .5)}`, '--auth1': H(-12, 30, 32), '--auth2': H(0, 36, 25), '--auth3': H(0, 42, 18), '--hl1': H(-12, 30, 34), '--hl2': base };
}
function applyPalette() { const b = document.body, p = paletteFor(themeHex(), settings.darkMode); for (const k in p) b.style.setProperty(k, p[k]); }
const S = { token: localStorage.getItem('cc_token') || '', me: null, patients: [], skipRequests: [], stamp: 0, es: null, retry: 0, treatment: 'قلع', treatments: [], archive: { items: [], total: 0 }, archOffset: 0, nurses: [], activePid: null, qrPid: null, installEvt: null, shownSkip: '', config: null, schedule: null, schedSig: '' };
const YEAR = new Date().getFullYear();

const t = (k, v) => { let s = (L[settings.lang] && L[settings.lang][k]) || L.ar[k] || k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
Object.assign(L.ar, { ae_title: 'تصحيح سجل الأرشيف ✏️', ae_name: 'الاسم', ae_year: 'سنة الميلاد', ae_phone: 'الهاتف', ae_treats: 'العلاجات (افصل بينها بـ +)', ae_price: 'السعر', ae_paid: 'المدفوع', ae_follow: 'زيارة متابعة', ae_hint: 'تغيير «المدفوع» يستبدل سجل الدفعات بدفعة واحدة بالمبلغ الجديد. الصور والوصفة لا تتغيّر.' });
Object.assign(L.en, { ae_title: 'Correct archive record ✏️', ae_name: 'Name', ae_year: 'Birth year', ae_phone: 'Phone', ae_treats: 'Treatments (separate with +)', ae_price: 'Price', ae_paid: 'Paid', ae_follow: 'Follow-up visit', ae_hint: 'Changing "Paid" replaces the payment history with one payment of the new amount. Images and prescription are unchanged.' });
Object.assign(L.ar, { dlg_ok: 'موافق', lock_ask: '🔒 هذا القسم محميّ. أدخل كلمة مرور الطبيب:', e_locked: 'محميّ بكلمة المرور', prot_title: '🔒 حماية الأرشيف والتعديلات', prot_on: 'الحماية مفعّلة — اضغط للإيقاف', prot_off: 'الحماية معطّلة — اضغط للتفعيل', prot_pw_on: 'أدخل كلمة مرور الطبيب لتفعيل الحماية:', prot_pw_off: 'أدخل كلمة مرور الطبيب لإيقاف الحماية:', prot_hint: 'عند التفعيل يطلب البرنامج كلمة مرور الطبيب لفتح الأرشيف أو سجل المريض أو تعديل السجلات وحذفها وتسجيل الدفعات وتصدير النسخ الاحتياطية. يبقى الفتح صالحاً 10 دقائق من آخر استعمال.' });
Object.assign(L.en, { dlg_ok: 'OK', lock_ask: '🔒 This section is protected. Enter the doctor password:', e_locked: 'Password protected', prot_title: '🔒 Archive & edits protection', prot_on: 'Protection is ON — tap to turn off', prot_off: 'Protection is OFF — tap to turn on', prot_pw_on: 'Enter the doctor password to turn protection on:', prot_pw_off: 'Enter the doctor password to turn protection off:', prot_hint: 'When on, the app asks for the doctor password to open the archive or a patient history, edit or delete records, add payments or export backups. Unlock stays valid 10 minutes after last use.' });
Object.assign(L.ar, { debt_note: 'تنبيه: على هذا المريض متبقٍّ غير مدفوع قدره {x}', pay_recv: 'سدّد دَين الحصة {n} ({tr})', wal_chk: 'الدفع من الوعاء', rc_price: 'سعر هذه الحصة', rc_wallet: 'من الوعاء', rc_cash: 'نقداً', rc_left: 'المتبقي من هذه الحصة', rc_to_debt: 'الزيادة تسدّد دَيناً سابقاً', rc_to_wal: 'الزيادة تُودَع في الوعاء', rc_all_debt: 'مجموع ديون المريض بعد الحصة', pay_src_q: 'سداد {a} — من أين؟', pay_ledger: '💵 سجل الدفعات', pay_for: 'عن الحصة', pay_same: 'في نفس الحصة', pay_in_visit: 'في الحصة {n} ({d})', pay_later: 'لاحقاً من الأرشيف', pay_cash: 'دفعة نقدية', pay_wallet: 'من الوعاء', pay_cut_wal: 'اقتُطع من الوعاء', snd_test: 'تجربة النغمات', snd_names: ['مريض جديد', 'دخول المعاينة', 'انتهاء المعاينة', 'مهمة جديدة', 'إنجاز مهمة', 'طلب تخطي', 'رفض الطلب', 'حان دور المريض'], paid_full: 'مدفوع بالكامل', follow_b: 'حصة متابعة', wal_bal_b: 'رصيد الوعاء', treat_l: 'العلاج:', pay_dep: 'إيداع في الوعاء', pay_out: 'استرجاع نقدي من الوعاء', pay_dep_in: 'أثناء الحصة {n} ({d})', pay_dep_manual: 'إيداع مباشر',
  wal_title: 'وعاء المريض', wal_bal: 'الرصيد:', wal_use: 'اقتطاع من الوعاء', wal_dep: 'إيداع في الوعاء', wal_out: 'استرجاع نقدي', wal_dep_q: 'مبلغ الإيداع في وعاء المريض:', wal_out_q: 'المبلغ المسترجع نقداً للمريض:', wal_saved: 'تم تحديث الوعاء ✅', wal_excess: 'الفائض {x} يُودَع في وعاء المريض', wal_after: 'رصيد الوعاء بعد الحصة:', pay_from_wal_q: 'سداد الدفعة من وعاء المريض (الرصيد {w})؟\nموافق = من الوعاء · إلغاء = نقداً', e_wallet_empty: 'لا يوجد رصيد في الوعاء', e_wallet_short: 'المبلغ أكبر من رصيد الوعاء', hist_wallet: 'الوعاء' });
Object.assign(L.ar, { fs_title: 'ملخص نهاية المعاينة', fs_treat: 'العلاج', fs_prev_pay: 'سداد متبقٍّ سابق', fs_ok: 'تأكيد وإنهاء المعاينة', fs_back: 'رجوع للتعديل', hp_title: 'علاجات تمتد لأكثر من حصة', hp_sessions: 'الحصة {n} من {m}', hp_closed: 'مُنهى', hp_paid_in: 'المدفوع', ortho_l: 'علاج تقويم', ortho_name: 'تقويم الأسنان', ortho_q: 'علاج «{n}» له {s} حصص أو أكثر.\nهل هو علاج تقويم؟ (سيظهر له جدول الأسلاك في المعاينة)', ortho_yes: 'نعم، تقويم', ortho_no: 'لا، ليس تقويماً', ortho_title: 'جدول التقويم', ortho_up: 'الفك العلوي', ortho_lo: 'الفك السفلي', ortho_prev: 'السلك السابق', ortho_today: 'سلك اليوم', ortho_notes: 'ملاحظات', ortho_notes_ph: 'ملاحظات هذه الحصة…', ortho_hist: 'سجل حصص التقويم', ortho_date: 'التاريخ', ortho_next: 'الموعد القادم', ortho_none: 'لا توجد حصص تقويم سابقة لهذا المريض.', tr_add_ortho: '＋ إضافة علاج التقويم', pl_pay_session: 'المدفوع اليوم (حقل واحد لكل الأسنان والعلاجات)', pl_suggest: 'المقترح', pl_spay_hint: 'اكتب المبلغ الذي دفعه المريض فعلاً. يُوزَّع على العلاجات بالترتيب: الأول ثم الثاني وهكذا. المقترح: {a}', pl_excess: 'المبلغ أكبر من المطلوب بـ {a} ولن يُحتسب.', pat_debt: 'دين المريض', pl_title: 'علاجات هذه الحصة', pl_none: 'لم تُضِف علاجاً بعد. اختر السن ونوع العلاج من الأعلى.', pl_session_n: 'الحصة {n} من {m}', pl_total: 'سعر العلاج كاملاً (لكل حصصه)', pl_sess_1: 'حصة واحدة', pl_sess_2: 'حصتان', pl_split_hint: 'العلاج على {m} حصص: المقترح دفع {a} اليوم والباقي في الحصص القادمة. يمكنك تغيير المبلغ.', pl_one_hint: 'علاج من حصة واحدة: المقترح دفع سعره كاملاً اليوم.', pl_pay_now: 'المدفوع لهذا العلاج اليوم', pl_left_after: 'يتبقّى على هذا العلاج بعد اليوم', pl_all: 'الكل', pl_half: 'النصف', pl_zero: '٠', pl_del: 'إزالة هذا العلاج', pl_prev_title: 'من زيارات سابقة: متبقٍّ وعلاجات لم تكتمل', pl_next_session: 'الحصة التالية: {n} من {m}', pl_go: '▶ إكمال هذا العلاج اليوم', pl_close: 'إنهاء العلاج', pl_close_q: 'إنهاء هذا العلاج؟ لن تُطلب له حصص أخرى، وما لم يُدفع منه يبقى ديناً على المريض يمكن سداده لاحقاً.', pl_closed_t: 'تم إنهاء العلاج', pl_tr_missing: 'العلاج «{n}» غير موجود في قائمة العلاجات؛ أضفه من الإعدادات أولاً', pl_sum_today: 'ثمن العلاجات الجديدة اليوم', pl_sum_paid: 'المدفوع اليوم', pl_sum_wal: 'من الوعاء', pl_sum_cash: 'نقداً', pl_sum_after: 'المتبقي على المريض بعد هذه الزيارة', e_plan_closed: 'هذا العلاج اكتملت حصصه أو أُنهي', pl_disc: 'تخفيض', pl_disc_unit: 'التبديل بين مبلغ ونسبة', pl_disc_all: 'تطبيق نفس التخفيض على كل العلاجات', pl_disc_all_s: 'الكل', pl_net: 'الصافي' });
Object.assign(L.en, { debt_note: 'Note: this patient has an unpaid balance of {x}', pay_recv: 'paid the debt of session {n} ({tr})', wal_chk: 'Pay from wallet', rc_price: 'This session price', rc_wallet: 'From wallet', rc_cash: 'Cash', rc_left: 'Left for this session', rc_to_debt: 'Excess pays an earlier debt', rc_to_wal: 'Excess goes to wallet', rc_all_debt: 'Total patient debt after', pay_src_q: 'Pay {a} — from where?', pay_ledger: '💵 Payments ledger', pay_for: 'for session', pay_same: 'same session', pay_in_visit: 'in session {n} ({d})', pay_later: 'later, from archive', pay_cash: 'Cash payment', pay_wallet: 'From wallet', pay_cut_wal: 'Deducted from wallet', snd_test: 'Preview sounds', snd_names: ['New patient', 'Patient entered', 'Consultation finished', 'New task', 'Task done', 'Skip request', 'Request denied', 'Patient turn'], paid_full: 'Fully paid', follow_b: 'Follow-up session', wal_bal_b: 'Wallet balance', treat_l: 'Treatment:', pay_dep: 'Wallet deposit', pay_out: 'Cash refund from wallet', pay_dep_in: 'during session {n} ({d})', pay_dep_manual: 'direct deposit',
  wal_title: 'Patient wallet', wal_bal: 'Balance:', wal_use: 'Deduct from wallet', wal_dep: 'Deposit to wallet', wal_out: 'Cash refund', wal_dep_q: 'Amount to deposit in the patient wallet:', wal_out_q: 'Amount refunded in cash to the patient:', wal_saved: 'Wallet updated ✅', wal_excess: 'The excess {x} goes to the patient wallet', wal_after: 'Wallet balance after this session:', pay_from_wal_q: 'Pay from the patient wallet (balance {w})?\nOK = wallet · Cancel = cash', e_wallet_empty: 'The wallet is empty', e_wallet_short: 'Amount exceeds the wallet balance', hist_wallet: 'Wallet' });
Object.assign(L.en, { fs_title: 'Consultation summary', fs_treat: 'Treatment', fs_prev_pay: 'Previous balance payment', fs_ok: 'Confirm & finish', fs_back: 'Back to edit', hp_title: 'Treatments spanning several sessions', hp_sessions: 'Session {n} of {m}', hp_closed: 'Ended', hp_paid_in: 'Paid', ortho_l: 'Orthodontic', ortho_name: 'Orthodontics', ortho_q: 'Treatment “{n}” has {s} sessions or more.\nIs it orthodontic treatment? (a wire table will show in the consultation)', ortho_yes: 'Yes, orthodontic', ortho_no: 'No', ortho_title: 'Orthodontic table', ortho_up: 'Upper jaw', ortho_lo: 'Lower jaw', ortho_prev: 'Previous wire', ortho_today: 'Today’s wire', ortho_notes: 'Notes', ortho_notes_ph: 'Notes for this session…', ortho_hist: 'Orthodontic sessions history', ortho_date: 'Date', ortho_next: 'Next appt.', ortho_none: 'No previous orthodontic sessions for this patient.', tr_add_ortho: '＋ Add orthodontics', pl_pay_session: 'Amount the patient paid today', pl_suggest: 'Suggested', pl_spay_hint: 'Enter what the patient actually paid. It is applied to the treatments in order: first, then second, and so on. Suggested: {a}', pl_excess: 'The amount is {a} more than what is due; the excess will not be counted.', pat_debt: 'Patient debt', pl_title: 'Today’s treatments', pl_none: 'No treatment added yet. Pick the tooth and treatment type above.', pl_session_n: 'Session {n} of {m}', pl_total: 'Full treatment price (all sessions)', pl_sess_1: 'One session', pl_sess_2: 'Two sessions', pl_split_hint: 'Treatment over {m} sessions: {a} is suggested today, the rest in the next sessions. You can change the amount.', pl_one_hint: 'Single-session treatment: the full price is suggested today.', pl_pay_now: 'Paid for this treatment today', pl_left_after: 'Left on this treatment after today', pl_all: 'All', pl_half: 'Half', pl_zero: '0', pl_del: 'Remove this treatment', pl_prev_title: 'From earlier visits: balance & unfinished treatments', pl_next_session: 'Next: session {n} of {m}', pl_go: '▶ Continue this treatment today', pl_close: 'End treatment', pl_close_q: 'End this treatment? No more sessions will be expected, and anything unpaid stays as a debt the patient can settle later.', pl_closed_t: 'Treatment ended', pl_tr_missing: 'The treatment "{n}" is not in your treatment list; add it in settings first', pl_sum_today: 'Price of new treatments today', pl_sum_paid: 'Paid today', pl_sum_wal: 'From wallet', pl_sum_cash: 'Cash', pl_sum_after: 'Patient balance after this visit', e_plan_closed: 'This treatment has finished all its sessions or was ended', pl_disc: 'Discount', pl_disc_unit: 'Switch between amount and percent', pl_disc_all: 'Apply the same discount to all treatments', pl_disc_all_s: 'All', pl_net: 'Net' });
Object.assign(L.ar, { bk_wa: 'رسائل واتساب للمرضى', bk_wa_sub: 'تأكيد الحجز مع رمز QR، ثم رسالة عند كل تقدّم في الدور', bk_wa_off: 'غير مفعّلة على الخادم بعد (تحتاج WA_TOKEN و WA_PHONE_ID — راجع README)' });
Object.assign(L.en, { bk_wa: 'WhatsApp messages to patients', bk_wa_sub: 'Booking confirmation with QR code, then a message each time their turn moves up', bk_wa_off: 'Not enabled on the server yet (needs WA_TOKEN and WA_PHONE_ID — see README)' });
Object.assign(L.ar, { tc_label: '📞 أرقام للاتصال (اختياري)', tc_ph: 'ابحث باسم المريض أو رقمه…', tc_appts: '＋ مرضى المواعيد المستحقة', tc_none: 'لا مواعيد مستحقة بأرقام هواتف', tc_call: 'اتصال', tc_need: 'اكتب مهمة أو أضف مريضاً للاتصال', tc_nophone: 'لا يوجد رقم هاتف لهذا المريض' });
Object.assign(L.en, { tc_label: '📞 Numbers to call (optional)', tc_ph: 'Search patient name or number…', tc_appts: '＋ Patients with due appointments', tc_none: 'No due appointments with phone numbers', tc_call: 'Call', tc_need: 'Write a task or add a patient to call', tc_nophone: 'This patient has no phone number' });
Object.assign(L.ar, { bk_links: 'معلومات العيادة في صفحة الحجز', bk_links_sub: 'اختياري: تظهر كأزرار للمريض في صفحة الحجز. اترك الحقل فارغاً لإخفائه.', bk_l_phone: '📞 رقم الهاتف', bk_l_whatsapp: '💬 واتساب (الرقم بالصيغة الدولية)', bk_l_website: '🌐 الموقع الإلكتروني', bk_l_maps: '📍 رابط الموقع على الخريطة (Google Maps)', bk_l_address: '🏠 العنوان (نص)', bk_qr_title: 'رمز QR لصفحة الحجز', bk_qr_slip: 'امسح الرمز لحجز موعد أو التسجيل في قائمة اليوم من بيتك', bk_today: 'قائمة اليوم (من البيت)', set_booking: 'الحجز عبر الإنترنت', bk_enable: 'تفعيل الحجز عبر الإنترنت', bk_enable_sub: 'يستطيع المرضى اختيار يوم وساعة من صفحة الحجز', bk_link: 'رابط صفحة الحجز (شاركه مع المرضى):', bk_open: 'فتح', bk_days: 'أيام الحجز:', bk_slot: 'مدة الموعد', bk_ahead: 'الحجز حتى (يوم)', bk_per: 'حجوزات للموعد الواحد', bk_hint: 'تظهر الطلبات في تبويب المواعيد، ويصلك إشعار عند كل طلب جديد. الموعد المرفوض يعود متاحاً للآخرين.', bk_saved: 'تم حفظ إعدادات الحجز', bk_req: 'طلبات الحجز عبر الإنترنت', bk_none: 'لا توجد طلبات حجز قادمة.', bk_off: 'الحجز عبر الإنترنت مغلق', bk_setup: 'إعدادات الحجز', bk_pending: 'بانتظار التأكيد', bk_ok: 'مؤكَّد', bk_no: 'مرفوض', bk_accept: 'تأكيد', bk_reject: 'رفض', bk_del_q: 'حذف طلب الحجز هذا؟', bk_copied: 'تم نسخ الرابط', bk_new: 'طلب حجز جديد', bk_min: 'د' });
Object.assign(L.en, { bk_links: 'Clinic info on the booking page', bk_links_sub: 'Optional: shown to patients as buttons on the booking page. Leave a field empty to hide it.', bk_l_phone: '📞 Phone number', bk_l_whatsapp: '💬 WhatsApp (international format)', bk_l_website: '🌐 Website', bk_l_maps: '📍 Map location link (Google Maps)', bk_l_address: '🏠 Address (text)', bk_qr_title: 'Booking page QR code', bk_qr_slip: 'Scan to book a visit or join today\u2019s queue from home', bk_today: 'Today\u2019s queue (from home)', set_booking: 'Online booking', bk_enable: 'Enable online booking', bk_enable_sub: 'Patients pick a day and time on the booking page', bk_link: 'Booking page link (share it with patients):', bk_open: 'Open', bk_days: 'Booking days:', bk_slot: 'Slot length', bk_ahead: 'Book up to (days)', bk_per: 'Bookings per slot', bk_hint: 'Requests appear in the Appointments tab and you get a notification for each one. A declined slot becomes available again.', bk_saved: 'Booking settings saved', bk_req: 'Online booking requests', bk_none: 'No upcoming booking requests.', bk_off: 'Online booking is off', bk_setup: 'Booking settings', bk_pending: 'Awaiting confirmation', bk_ok: 'Confirmed', bk_no: 'Declined', bk_accept: 'Confirm', bk_reject: 'Decline', bk_del_q: 'Delete this booking request?', bk_copied: 'Link copied', bk_new: 'New booking request', bk_min: 'min' });
Object.assign(L.ar, { ortho_wire_up: 'سلك العلوي', ortho_wire_lo: 'سلك السفلي', ortho_notes_up: 'ملاحظات العلوي', ortho_notes_lo: 'ملاحظات السفلي', ortho_notes_ph: 'ملاحظات…' });
Object.assign(L.en, { ortho_wire_up: 'Upper wire', ortho_wire_lo: 'Lower wire', ortho_notes_up: 'Upper notes', ortho_notes_lo: 'Lower notes', ortho_notes_ph: 'Notes…' });
Object.assign(L.ar, { set_price_l: 'السعر', set_adv_l: 'خيارات متقدمة (مدة الموعد، الألوان، أسعار حسب نوع السن)', set_prices: '💰 الحصص والأسعار', prices_hint: 'لكل علاج: عدد حصصه المعتاد وسعره. إن كان ينتهي في زيارة واحدة فاجعل الحصص 1 فلا يُقسَّم السعر ولا يبقى العلاج مفتوحاً بعد الزيارة. يظهر في المعاينة ويمكنك تعديله لكل مريض، وإضافة حصة أثناء العلاج.', pl_sess_n: 'عدد حصص هذا العلاج', pl_add_sess: 'إضافة حصة لهذا العلاج', pl_sess_added: 'أُضيفت حصة إلى العلاج ✅', e_max_sessions: 'بلغ العلاج أقصى عدد من الحصص (20)',
  pl_split_hint: 'العلاج على {m} حصص: المقترح دفع {a} اليوم والباقي في الحصص القادمة. يمكنك تغيير المبلغ.' });
Object.assign(L.en, { set_price_l: 'Price', set_adv_l: 'Advanced (appointment gap, colors, price by tooth type)', set_prices: '💰 Sessions & prices', prices_hint: 'For each treatment: its usual number of sessions and price. If it finishes in one visit, set sessions to 1 so the price isn’t split and the treatment isn’t left open. Shown in the consultation; editable per patient, and you can add a session mid-treatment.', pl_sess_n: 'Sessions for this treatment', pl_add_sess: 'Add a session to this treatment', pl_sess_added: 'Session added to the treatment ✅', e_max_sessions: 'Treatment reached the maximum of 20 sessions',
  pl_split_hint: 'Treatment over {m} sessions: {a} is suggested today, the rest in the next sessions. You can change the amount.' });
Object.assign(L.ar, { theme_custom: 'لون مخصّص', led_color: 'لون أرقام الساعة' });
Object.assign(L.en, { theme_custom: 'Custom color', led_color: 'Clock digits color' });
Object.assign(L.ar, { pl_next_appt: 'موعد الحصة القادمة' });
Object.assign(L.ar, { set_flat_l: 'علاج واحد مهما كان عدد الأسنان (سعر وموعد وسجل واحد)' });
Object.assign(L.ar, { nx_title: 'موعد لعلاج آخر (اختياري)', nx_hint: 'مثلاً: استشارة اليوم وموعد قلع بعد أسبوع. يظهر في «المواعيد» ويزول عند حضور المريض.', nx_none: '— بلا موعد —', nx_tooth_ph: 'السن (اختياري)' });
Object.assign(L.en, { pl_next_appt: 'Next session' });
Object.assign(L.en, { set_flat_l: 'One treatment regardless of teeth count (one price, one appointment, one record)' });
Object.assign(L.en, { nx_title: 'Appointment for another treatment (optional)', nx_hint: 'E.g. consultation today and an extraction appointment in a week. It shows in “Appointments” and clears when the patient attends.', nx_none: '— No appointment —', nx_tooth_ph: 'Tooth (optional)' });
Object.assign(L.ar, { pnote_l: '💬 ملاحظة للمريض (تظهر في تذكرته بعد المعاينة)', pnote_ph: 'مثال: لا تأكل لمدة ساعتين، تناول الدواء بعد الأكل…' });
Object.assign(L.en, { pnote_l: '💬 Note for the patient (shown on their ticket after the visit)', pnote_ph: 'e.g. Do not eat for 2 hours, take the medicine after meals…' });
Object.assign(L.ar, { set_appt: 'العمل بالمواعيد', set_appt_sub: 'تقييد تسجيل الممرضة بالمواعيد في أيام تحدّدها', appt_enable: 'التقيّد بالمواعيد', appt_enable_sub: 'عند الإيقاف تسجّل الممرضة كما هو معتاد', appt_days: 'أيام العمل بالمواعيد فقط:', appt_hint: 'في هذه الأيام لا تستطيع الممرضة تسجيل إلا المرضى الذين حلّ موعدهم (اليوم أو قبله) في قائمة المواعيد، أما أنت فتسجّل أي مريض. يُحدَّد الموعد بعد المعاينة (أيام الانتظار في ملخص نهاية المعاينة) ويمكنك تعديله من تبويب المواعيد. في بقية الأيام يبقى العمل كما هو.', appt_saved: 'تم حفظ إعدادات المواعيد ✅', appt_gate_h: '🗓️ اليوم للمواعيد فقط', appt_gate_hint: 'سجّل المريض من قائمة المواعيد المستحقة أدناه. لا يمكن تسجيل مريض ليس له موعد.', appt_gate_empty: 'لا توجد مواعيد مستحقة اليوم', appt_reg: '➕ تسجيل', appt_registered: '✓ مسجّل', e_appt_only: 'اليوم مخصص للمواعيد: لا يمكن تسجيل مريض ليس له موعد مستحق', e_already_registered: 'هذا المريض مسجّل بالفعل في قائمة الانتظار', cont_title: '🔁 لدى المريض علاج لم يكتمل (تبقّت له حصص)', cont_btn: '▶ إكمال العلاج اليوم', ap_search: '🔍 بحث في المواعيد: الاسم، الهاتف، السن، العلاج، التاريخ...', tab_appts: 'المواعيد 📅', ap_gap_l: 'أيام حتى الحصة القادمة', ap_banner: '{n} مريض حان موعد حصته:', ap_view: 'فتح المواعيد', ap_late: 'متأخر {n} يوم', ap_today: 'اليوم', ap_in: 'بعد {n} يوم', ap_day: 'يوم', ap_date: 'موعد الحصة', ap_del: 'حذف', ap_del_q: 'حذف هذا الموعد من القائمة؟', ap_deleted: 'حُذف الموعد', ap_due_h: 'حان موعدهم', ap_up_h: 'مواعيد قادمة', ap_empty: 'لا توجد مواعيد. يُسجَّل موعد الحصة التالية تلقائياً عند إنهاء حصة تبقّت بعدها حصص لنفس العلاج.', ap_hint: 'يبقى المريض في «حان موعدهم» حتى يُنجز حصته، أو احذفه من القائمة يدوياً. عدد الأيام الافتراضي يُضبط من الإعدادات ← الحصص والأسعار.' });
Object.assign(L.en, { set_appt: 'Appointments mode', set_appt_sub: 'Limit nurse registration to appointments on days you choose', appt_enable: 'Appointments only', appt_enable_sub: 'When off, nurses register as usual', appt_days: 'Appointment-only days:', appt_hint: 'On these days the nurse can only register patients whose appointment is due (today or earlier) in the appointments list. You can register anyone. The appointment is set after the visit (waiting days in the finish summary) and can be edited from the Appointments tab. On other days nothing changes.', appt_saved: 'Appointment settings saved ✅', appt_gate_h: '🗓️ Appointments only today', appt_gate_hint: 'Register the patient from the due appointments below. Patients without an appointment cannot be registered.', appt_gate_empty: 'No appointments due today', appt_reg: '➕ Register', appt_registered: '✓ Registered', e_appt_only: 'Appointments only today: this patient has no due appointment', e_already_registered: 'This patient is already in the waiting list', cont_title: '🔁 This patient has an unfinished treatment (sessions remaining)', cont_btn: '▶ Continue the treatment today', ap_search: '🔍 Search appointments: name, phone, tooth, treatment, date...', tab_appts: 'Appointments 📅', ap_gap_l: 'Days until next session', ap_banner: '{n} patient(s) due:', ap_view: 'Open appointments', ap_late: '{n} day(s) overdue', ap_today: 'Today', ap_in: 'in {n} day(s)', ap_day: 'day', ap_date: 'Session date', ap_del: 'Delete', ap_del_q: 'Remove this appointment from the list?', ap_deleted: 'Appointment removed', ap_due_h: 'Due now', ap_up_h: 'Upcoming', ap_empty: 'No appointments. The next session date is set automatically when a session is finished and more sessions remain for the same treatment.', ap_hint: 'A patient stays under "Due now" until the session is done, or remove them manually. The default gap is set in Settings → Sessions & prices.' });
Object.assign(L.ar, { pl_del_sess: 'حذف حصة من هذا العلاج', pl_sess_removed: 'حُذفت حصة من العلاج ✅', requeue: 'إلى آخر الصف', t_requeued: 'نُقل المريض إلى آخر قائمة الانتظار ↩️' });
Object.assign(L.en, { pl_del_sess: 'Remove a session from this treatment', pl_sess_removed: 'Session removed from the treatment ✅', requeue: 'Send to end of queue', t_requeued: 'Patient moved to the end of the queue ↩️' });
Object.assign(L.ar, { teeth_seen_l: 'سن زارت فيه المعاينة بدون علاج ملوَّن (استشارة…)' });
Object.assign(L.en, { teeth_seen_l: 'Tooth seen in a visit without a colored treatment (consultation…)' });
Object.assign(L.ar, { col_on_l: 'تلوين السن', col_part_l: 'أثناء العلاج', col_done_l: 'عند الاكتمال', col_hint: 'لكل علاج: لون السن أثناء العلاج (حصص متبقية) ولونه عند اكتمال الحصص، ويظهران في مخطط الأسنان بالمعاينة وفي سجل المريض.' });
Object.assign(L.en, { col_on_l: 'Color the tooth', col_part_l: 'In progress', col_done_l: 'Completed', col_hint: 'Per treatment: tooth color while sessions remain and once completed; shown in the consultation tooth chart and the patient record.' });
Object.assign(L.ar, { pf_title: 'ملفات المريض السابقة', pf_sub: 'صور وأشعة من زيارات سابقة — اطّلع عليها قبل أي إجراء (اضغط للتكبير)' });
Object.assign(L.ar, { pn_title: 'ملاحظات سابقة في سجل المريض', pn_sub: 'ملاحظات الزيارات السابقة — اقرأها قبل أي إجراء' });
Object.assign(L.en, { pn_title: 'Previous notes in patient record', pn_sub: 'Notes from earlier visits — read before any procedure' });
Object.assign(L.en, { pf_title: 'Previous patient files', pf_sub: 'Photos / X-rays from earlier visits — review before any procedure (tap to enlarge)' });
Object.assign(L.ar, { ap_came: 'حضر في موعده', ap_early: 'حضر مبكرًا بـ {n} يوم', ap_came_late: 'حضر متأخرًا {n} يوم' });
Object.assign(L.en, { ap_came: 'Arrived on time', ap_early: 'Arrived {n} day(s) early', ap_came_late: 'Arrived {n} day(s) late' });
Object.assign(L.ar, { nurse_online: 'متصلة الآن', nurse_offline: 'غير متصلة' });
Object.assign(L.en, { nurse_online: 'Online now', nurse_offline: 'Offline' });
Object.assign(L.ar, { reg_all: 'كل المسجِّلين (ممرضات وطبيب وإلكترونيًا)', reg_f_doctor: '🧑‍⚕️ سجّلهم الطبيب', reg_f_nurse: '👩‍⚕️ سجّلتهم الممرضات (الكل)', reg_f_online: '🌐 حجز إلكتروني (من المريض)' });
Object.assign(L.en, { reg_all: 'All registrars (nurses, doctor, online)', reg_f_doctor: '🧑‍⚕️ Registered by the doctor', reg_f_nurse: '👩‍⚕️ Registered by nurses (all)', reg_f_online: '🌐 Online booking (by the patient)' });
Object.assign(L.ar, { money_all: 'الكل (مدينون ودائنون وغيرهم)', money_debtors: '🔴 المدينون (عليهم متبقٍّ)', money_creditors: '🟢 الدائنون (رصيدهم في الوعاء)', money_wal_sum: 'مجموع أرصدة الوعاء:' });
Object.assign(L.en, { money_all: 'All (debtors, creditors, others)', money_debtors: '🔴 Debtors (owe a balance)', money_creditors: '🟢 Creditors (wallet balance)', money_wal_sum: 'Total wallet balances:' });
const errMsg = e => t('e_' + ((e && e.code) || 'server_error')) || t('e_server_error');
const genderL = g => (g === 'أنثى' ? t('female') : t('male'));
const reasonL = r => { const f = REASONS.find(x => x[0] === r); return f ? (settings.lang === 'en' ? f[1] : f[0]) : r; };
/* صيغة التاريخ الموحّدة في كل البرنامج: سنة/شهر/يوم (أرقام لاتينية) */
const _p2 = n => String(n).padStart(2, '0');
const ymd = v => { const d = v instanceof Date ? v : new Date(v); return isNaN(d) ? '' : `${d.getFullYear()}/${_p2(d.getMonth() + 1)}/${_p2(d.getDate())}`; };
const ymdS = s => typeof s === 'string' ? s.replace(/-/g, '/') : s;   // نص تاريخ ISO (YYYY-MM-DD) → YYYY/MM/DD
const ymdHM = v => { const d = new Date(v); return isNaN(d) ? '' : ymd(d) + ' ' + _p2(d.getHours()) + ':' + _p2(d.getMinutes()); };
Object.assign(L.ar, { spec_l: 'التخصص الطبي:', spec_hint: 'يُحدَّد مرة واحدة عند إنشاء الحساب. غير طب الأسنان: يُزال مخطط الأسنان ورقم السن وكل ما يخص الأسنان.', sp_dental: 'طب وجراحة الأسنان', sp_general: 'طب عام', sp_pediatrics: 'طب الأطفال', sp_gyneco: 'النساء والتوليد', sp_internal: 'الأمراض الباطنية', sp_cardio: 'أمراض القلب', sp_derma: 'الأمراض الجلدية', sp_eye: 'طب العيون', sp_ent: 'أنف وأذن وحنجرة', sp_ortho: 'جراحة العظام والمفاصل', sp_psych: 'الطب النفسي', sp_other: 'تخصص آخر', med_title: 'معلومات الفحص', med_complaint: 'الشكوى الرئيسية', med_diag: 'التشخيص', med_vitals: 'العلامات الحيوية', med_w: 'الوزن (كغ)', med_h: 'الطول (سم)', med_bp: 'الضغط', med_t: 'الحرارة (°م)', med_hr: 'النبض', med_allergy: 'الحساسية', med_chronic: 'أمراض مزمنة', med_saved_note: 'الحساسية والأمراض المزمنة تُحفظ في ملف المريض وتظهر تنبيهاً في كل زيارة.', med_alert: 'تنبيه طبي', med_v: 'علامات حيوية' });
Object.assign(L.ar, { set_med: '🩺 الشكاوى والتشخيصات الجاهزة', med_lists_hint: 'اكتب كل عنصر في سطر. تظهر كأزرار اختيار سريع في المعاينة، ويمكنك تعديل النص أو الكتابة بحرية هناك.', med_cl_l: 'الشكاوى الرئيسية الشائعة:', med_dl_l: 'التشخيصات الشائعة:', med_lists_saved: 'تم حفظ القوائم ✅', med_quick: 'اختيار سريع' });
Object.assign(L.en, { set_med: '🩺 Preset complaints & diagnoses', med_lists_hint: 'One item per line. They appear as quick-pick buttons in the consultation; you can still edit the text or type freely there.', med_cl_l: 'Common chief complaints:', med_dl_l: 'Common diagnoses:', med_lists_saved: 'Lists saved ✅', med_quick: 'Quick pick' });
Object.assign(L.en, { spec_l: 'Medical specialty:', spec_hint: 'Set once when the account is created. Non-dental: the tooth chart, tooth number and all dental features are removed.', sp_dental: 'Dentistry & oral surgery', sp_general: 'General practice', sp_pediatrics: 'Pediatrics', sp_gyneco: 'Obstetrics & gynecology', sp_internal: 'Internal medicine', sp_cardio: 'Cardiology', sp_derma: 'Dermatology', sp_eye: 'Ophthalmology', sp_ent: 'ENT', sp_ortho: 'Orthopedics', sp_psych: 'Psychiatry', sp_other: 'Other specialty', med_title: 'Examination details', med_complaint: 'Chief complaint', med_diag: 'Diagnosis', med_vitals: 'Vital signs', med_w: 'Weight (kg)', med_h: 'Height (cm)', med_bp: 'Blood pressure', med_t: 'Temp (°C)', med_hr: 'Pulse', med_allergy: 'Allergies', med_chronic: 'Chronic conditions', med_saved_note: 'Allergies and chronic conditions are saved in the patient file and shown as an alert on every visit.', med_alert: 'Medical alert', med_v: 'Vitals' });
Object.assign(L.ar, { sum_hint: 'المستحق: مجموع أثمان العلاجات المعروضة. المحصَّل: مجموع ما قُبض عنها (نقداً + المقتطع من الوعاء، دون إيداعات الوعاء نفسها). المتبقي = المستحق − المحصَّل.' });
Object.assign(L.en, { sum_hint: 'Due: total price of the treatments shown. Collected: total received for them (cash + deducted from wallet; wallet deposits themselves not counted). Outstanding = Due − Collected.' });
const locale = () => (settings.lang === 'en' ? 'en-GB' : 'ar-u-nu-latn');

/* ===================== أدوات الواجهة ===================== */
function toast(msg, type = 'info') {
  const c = $('#toast-container'), el = document.createElement('div');
  el.className = 'toast toast-' + type; el.textContent = msg; c.appendChild(el); setTimeout(() => el.remove(), 3200);
}
let audioCtx = null;
function unlockAudio() { try { window.UISound && UISound.unlock(); } catch (e) {} }
document.addEventListener('click', unlockAudio, { passive: true });
/* نغمات الواجهة: انظر sounds.js (name: add | enter | finish | task | taskdone | skip | denied | turn) */
function chime(name) { if (!settings.sound) return; try { window.UISound && UISound.play(name); } catch (e) {} }
let alertTimer;
function visualAlert(title, text, ok) {
  const c = $('#visual-alert-container');
  c.innerHTML = `<div class="card-alert-banner ${ok ? 'success-banner' : ''}"><div style="display:flex;align-items:center;gap:12px"><span style="font-size:24px">${ok ? '✅' : '🔔'}</span><div><div style="font-size:12px;opacity:.85">${esc(title)}</div><div style="font-size:15px;font-weight:600;margin-top:2px">${esc(text)}</div></div></div><button type="button" class="alert-close" data-act="closeAlert" aria-label="close">✕</button></div>`;
  clearTimeout(alertTimer); alertTimer = setTimeout(() => { c.innerHTML = ''; }, 7000);
}
function sysNotify(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted' || !document.hidden || S.pushOk) return;
  const o = { body, icon: 'icons/icon-192.png', tag: 'calm-clinic', dir: 'auto' };
  if (navigator.serviceWorker && navigator.serviceWorker.getRegistration)
    navigator.serviceWorker.getRegistration().then(r => r ? r.showNotification(title, o) : new Notification(title, o)).catch(() => {});
  else try { new Notification(title, o); } catch (e) {}
}
function openModal(id) { $('#' + id).classList.add('active'); }
function closeModals() { const pf = $('form[data-form=prices]'); if (pf && pf.closest('.modal-overlay.active')) { delete pf.dataset.dirty; renderPriceForm(); }
  $$('.modal-overlay.active').forEach(m => { if (m.id !== 'skipQueueModal') m.classList.remove('active'); }); closeCamera(); }
function showScreen(id) { $$('.screen').forEach(s => s.classList.remove('active')); $('#' + id).classList.add('active'); }
function setOnline(on) { document.body.classList.toggle('offline', !on); }
const fmtMin = m => (m < 1 ? t('lt1') : t('min_n', { n: m }));
const waitText = ts => fmtMin(Math.floor((Date.now() - ts) / 60000));

/* ===================== API ===================== */
/* ===== نوافذ حوار داخل البرنامج (بديل confirm/prompt الخاصة بالمتصفح) ===== */
function appDialog({ msg, input, def, pass, num, okL, noL, cancelL }) {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal-overlay active'; m.style.zIndex = 30000;
    m.innerHTML = `<div class="modal-card modal-sm" role="dialog" aria-modal="true"><div class="modal-msg">${esc(msg)}</div>${input ? `<input class="app-dlg-in" type="${pass ? 'password' : num ? 'number' : 'text'}"${num ? ` step="any" min="0" inputmode="decimal" aria-label="${esc(msg)}"` : ''} value="${esc(def == null ? '' : def)}"${pass ? ' autocomplete="current-password"' : ''} >` : ''}<div class="modal-actions"><button type="button" class="btn-primary" data-d="ok">${esc(okL || t('dlg_ok'))}</button>${cancelL ? `<button type="button" class="btn-action" data-d="no">${esc(noL)}</button><button type="button" class="btn-action btn-ghost" data-d="cx">${t('cancel')}</button>` : `<button type="button" class="btn-action btn-ghost" data-d="no">${esc(noL || t('cancel'))}</button>`}</div></div>`;
    const inp = m.querySelector('input'), no = input || cancelL ? null : false, val = () => input ? inp.value : true;
    const done = v => { document.removeEventListener('keydown', key, true); m.remove(); res(v); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(no); } else if (e.key === 'Enter' && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); e.stopPropagation(); done(val()); } };
    m.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-d]'); if (b) done(b.dataset.d === 'ok' ? val() : b.dataset.d === 'no' && cancelL ? false : no); else if (e.target === m) done(no); });
    document.addEventListener('keydown', key, true); document.body.appendChild(m); const f = inp || m.querySelector('[data-d=ok]'); f.focus(); if (inp) inp.select();
  });
}
const appConfirm = msg => appDialog({ msg });
const appPrompt = (msg, def, pass, num) => appDialog({ msg, input: true, def, pass, num });

async function api(method, path, body, opt = {}) {
  const h = {}; if (S.token && !opt.anon) h.Authorization = 'Bearer ' + S.token; if (S.unlock) h['X-Unlock'] = S.unlock;
  let b; if (opt.raw) { h['Content-Type'] = 'image/jpeg'; b = opt.raw; } else if (opt.text) { h['Content-Type'] = 'application/json'; b = opt.text; } else if (body !== undefined) { h['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
  let r; try { r = await fetch(path, { method, headers: h, body: b }); } catch (e) { throw Object.assign(new Error('network'), { code: 'network' }); }
  if (opt.blob && r.ok) return r.blob();
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (!r.ok) {
    if (r.status === 401 && S.token && !opt.anon) forceLogout();
    if (r.status === 423 && !opt.noUnlock) {   // محميّ بكلمة المرور: نطلبها داخل البرنامج ثم نعيد الطلب
      S.unlock = ''; const pw = await appPrompt(t('lock_ask'), '', true);
      if (pw) { try { const u = await api('POST', '/api/clinic/unlock', { password: pw }, { noUnlock: true }); S.unlock = u.token; return api(method, path, body, opt); } catch (e) { if (e.code === 'locked') throw e; throw e; } }
    }
    throw Object.assign(new Error(j.error || 'error'), { code: j.error || 'server_error', status: r.status });
  }
  return j;
}
async function run(fn) { try { return await fn(); } catch (e) { if (e.code !== 'unauthorized') toast(errMsg(e), 'danger'); return null; } }

/* ===================== الدخول ===================== */
function authMode(mode) {
  $$('.auth-seg button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
  $('#formDoctor').style.display = mode === 'doctor' ? 'block' : 'none';
  $('#formNurse').style.display = mode === 'nurse' ? 'block' : 'none';
  $('#formRegister').style.display = mode === 'register' ? 'block' : 'none';
  $('#authErr').textContent = ''; $('#authErr').classList.remove('ok');
}
function authError(e) { const x = $('#authErr'); x.classList.remove('ok'); x.textContent = errMsg(e); }
async function afterLogin(r) {
  S.token = r.token; localStorage.setItem('cc_token', r.token);
  $$('input[type=password]').forEach(i => { i.value = ''; });
  await boot();
}
async function boot() {
  if (!S.token) { showScreen('authScreen'); return; }
  try {
    const st = await api('GET', '/api/state'); S.me = st.me; applyState(st, true);
  } catch (e) {
    if (e.code === 'network') { setOnline(false); setTimeout(boot, 3000); } return;
  }
  document.body.dataset.role = S.me.role; setOnline(true);
  renderSettingsBoxes(); applySettings();
  if (S.me.role === 'doctor') {
    setHero();
    $('#clinicCodeShow').textContent = S.me.code || '------';
    showScreen('doctorScreen'); docTab(startTab(['waiting', 'bookings', 'consultation', 'addPatientDoc', 'archive', 'stats'], 'waiting'));
  } else {
    setHero();
    showScreen('nurseScreen'); nurseTab('patientsNurse');
  }
  connect(); renderAll(); requestNotifOnce(); pushSync();
}
async function logout() {
  await pushOff();
  try { await api('POST', '/api/logout'); } catch (e) {}
  forceLogout(true);
}
function forceLogout(silent) {
  if (S.es) { S.es.close(); S.es = null; }
  S.token = ''; S.unlock = ''; S.me = null; S.patients = []; S.tasks = []; S.tasksSeen = null; renderTasks(); setBadge(0); localStorage.removeItem('cc_token'); delete document.body.dataset.role; closeModals(); closeCamera();
  $('#skipQueueModal').classList.remove('active'); S.shownSkip = '';
  showScreen('authScreen'); setOnline(true);
  if (!silent) toast(t('e_unauthorized'), 'warning');
}

/* ===================== المزامنة الفورية ===================== */
function applyState(st, force) {
  applySpecialty();
  if (st.reasons !== undefined && S.me && S._rsig !== JSON.stringify(st.reasons || null)) { S.me.reasons = st.reasons; applyReasons(); try { renderPatientForms(); } catch (e) {} const cc = $('#consultationArea'); if (cc) cc.dataset.sig = ''; }
  if (!force && st.serverTime < S.stamp) return;
  S.stamp = st.serverTime; S.pay = st.pay || []; S.patients = st.patients; S.tasks = st.tasks || []; S.skipRequests = st.skipRequests || []; S.appts = st.appts || []; S.bookings = st.bookings || []; if (st.booking) S.booking = st.booking; if (st.schedule) S.schedule = st.schedule; if (st.apptMode) S.apptMode = st.apptMode;
}
async function connect() {
  if (S.es) { S.es.close(); S.es = null; }
  if (!S.token) return;
  const my = S.cid = (S.cid || 0) + 1;   // أحدث محاولة اتصال فقط تُعتمد (لا قنوات مكرّرة)
  let tk; try { tk = (await api('POST', '/api/stream-ticket')).ticket; } catch (e) { if (e.code === 'unauthorized') return; setOnline(false); return retryConnect(); }
  if (my !== S.cid || !S.token) return;
  const es = new EventSource('/api/stream?ticket=' + encodeURIComponent(tk)); S.es = es; S.lastEvt = Date.now();
  es.onopen = () => { S.retry = 0; S.lastEvt = Date.now(); setOnline(true); };
  es.addEventListener('ping', () => { S.lastEvt = Date.now(); });
  es.addEventListener('state', ev => { S.lastEvt = Date.now(); applyState(JSON.parse(ev.data)); renderSoon(); });
  es.addEventListener('presence', ev => { S.lastEvt = Date.now(); try { S.onl = new Set(JSON.parse(ev.data)); const tab = $('#nursesTab'); if (tab && S.nurses && S.nurses.length) renderNurses(); } catch (e) {} });
  es.addEventListener('notify', ev => { S.lastEvt = Date.now(); onNotify(JSON.parse(ev.data)); });
  es.onerror = () => { es.close(); if (S.es === es) S.es = null; setOnline(false); retryConnect(); };
}
function retryConnect() { if (!S.token) return; S.retry = Math.min(S.retry + 1, 8); setTimeout(() => { if (S.token && !S.es) connect(); }, Math.min(15000, 1000 * S.retry)); }
/* الاتصال قد «يموت بصمت» (نوم الهاتف، تبدّل الشبكة): الخادم يرسل ping كل 20ث، فإن سكت القناة أكثر من 45ث (30ث عند العودة للتطبيق) نعيد الاتصال فوراً */
const sseStale = ms => !S.es || Date.now() - (S.lastEvt || 0) > ms;
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.token) { if (sseStale(30000)) { S.retry = 0; connect(); } refresh(); pushSync(); } });
window.addEventListener('focus', () => { if (S.token) { if (sseStale(30000)) { S.retry = 0; connect(); } refresh(); } });
window.addEventListener('online', () => { if (S.token) { S.retry = 0; connect(); refresh(); pushSync(); } });
window.addEventListener('pageshow', e => { if (e.persisted && S.token) { S.retry = 0; connect(); refresh(); pushSync(); } });
setInterval(() => { if (S.token && S.es && Date.now() - (S.lastEvt || 0) > 45000) { S.retry = 0; connect(); } }, 10000);
setInterval(() => { if (S.token && !document.hidden) pushSync(); }, 6e5);
/* بعد الاستعادة: نعيد تحميل بيانات العيادة (الأسعار والعلاجات وعدد الحصص تأتي مع me) وليس الحالة فقط */
async function reloadMe() { try { const st = await api('GET', '/api/state'); S.me = st.me; applyState(st); renderAll(); applySettings(); } catch (e) {} }
async function refresh() { try { applyState(await api('GET', '/api/state')); renderAll(); } catch (e) {} }

let lastOwnAdd = 0;
function onNotify(n) {
  if (!S.me) return;
  if (S.me.role === 'doctor') {
    if (n.type === 'add' && Date.now() - lastOwnAdd > 3000) { chime('add'); visualAlert(t('t_welcome_new'), t('t_added', { n: n.name })); sysNotify(t('app_title'), t('t_added', { n: n.name })); }
    else if (n.type === 'booking') { chime('add'); visualAlert(t('bk_new'), bkLine(n)); sysNotify(t('bk_new'), bkLine(n)); }
    else if (n.type === 'task_done') { chime('taskdone'); toast(t('task_finished') + ' ' + n.by + ': ' + n.text, 'success'); sysNotify(t('task_finished'), n.by + ': ' + n.text); }
    else if (n.type === 'pay_due') { const a = Math.abs(n.days), m = n.days < 0 ? t('pay_due_late', { n: n.name, d: payDur(a) }) : n.days === 0 ? t('pay_due_today', { n: n.name }) : t('pay_due_tomorrow', { n: n.name }); chime('task'); visualAlert(t('pay_due_title'), m); sysNotify(t('pay_due_title'), m); }
    else if (n.type === 'enter') { docTab('consultation'); chime('enter'); visualAlert(t('t_enter'), t('t_entered', { n: n.name })); }
  } else {
    if (n.type === 'finish') { chime('finish'); visualAlert(t('t_done'), t('t_done_msg', { n: n.name }), true); sysNotify(t('t_done'), t('t_done_msg', { n: n.name })); }
    else if (n.type === 'task') sysNotify(t('task_new'), n.text);
    else if (n.type === 'skip_denied') { chime('denied'); toast(t('t_skip_denied', { n: n.name }), 'warning'); }
  }
}

/* ===================== العرض ===================== */
let rsT = 0;
function renderSoon() { if (rsT) return; rsT = requestAnimationFrame(() => { rsT = 0; renderAll(); }); }
function renderAll() {
  if (!S.me) return;
  const waiting = S.patients.filter(p => p.status === 'waiting');
  $('#waitingCount').textContent = waiting.length; $('#waitingCount').classList.toggle('zero', !waiting.length); $('#nurseWaitingBadge').textContent = waiting.length; setBadge(waiting.length); syncSchedule(); updateRegGate();
  renderTasks(); if (S.me.role === 'nurse') renderNurseList(); else { renderDocWaiting(); renderConsultation(); renderSkip(); renderAppts(); renderPayBadge(); }
}
const busy = () => S.patients.some(p => p.status === 'in');
const regTag = x => !x || !x.regBy ? '' : `<div class="note-line reg-by">🧑‍⚕️ ${x.regBy === 'nurse' ? t('reg_nurse', { n: esc(x.regName || t('reg_nurse_anon')) }) : x.regBy === 'online' ? t('reg_online') : t('reg_doctor')}</div>`;
/* السن المعروض للمريض: سنّه المسجَّل + أسنان مواعيده المستحقة (فلا يظهر «غير محدد» وله موعد قلع لسن معيّن) */
function ptTooth(p) {
  const base = p.tooth && p.tooth !== 'غير محدد' ? String(p.tooth) : '', td = localDay();
  const items = (p.appt && p.appt.length) ? p.appt : (S.appts || []).filter(x => x.date <= td && pKey(x.name, x.birthYear) === pKey(p.name, p.birthYear));
  const at = [...new Set(items.flatMap(i => String(i.tooth || '').match(/\d{2}/g) || []))].filter(x => !base.includes(x));
  return (base ? [base, ...at] : at).join(' ') || p.tooth;
}
function patientMeta(p) { return `${t('sex')}: ${esc(genderL(p.gender))} | ${t('birth')}: ${p.birthYear} (${p.age} ${t('years_short')}) ${DENT() ? ` | ${t('tooth')}: ${esc(ptTooth(p))}` : ''}`; }
function renderNurseList() {
  const list = $('#nursePatientList'), isBusy = busy(), wIds = S.patients.filter(p => p.status === 'waiting').map(p => p.id); let rank = 1;   // زر «إلى آخر الصف» لا يظهر لآخر مريض ولا لمريض وحيد
  list.innerHTML = S.patients.length ? S.patients.map(p => {
    const inRoom = p.status === 'in';
    const act = inRoom ? `<span style="font-size:12px;color:var(--warning-warm);font-weight:600">${t('in_room')}</span>`
      : `<button type="button" class="btn-action btn-green ${isBusy ? 'btn-disabled' : ''}" ${isBusy ? 'disabled' : ''} data-act="enter" data-id="${p.id}">🟢 ${t('enter')}</button>`;
    const extra = inRoom ? '' : `${wIds.indexOf(p.id) > -1 && wIds.indexOf(p.id) < wIds.length - 1 ? `<button type="button" class="btn-action btn-orange" data-act="requeue" data-id="${p.id}">↩️ ${t('requeue')}</button>` : ''}<button type="button" class="btn-action btn-yellow" data-act="editPatient" data-id="${p.id}">${t('edit')}</button><button type="button" class="btn-action btn-red" data-act="delPatient" data-id="${p.id}">${t('del')}</button>`;
    return `<li class="patient-card ${inRoom ? 'in-doctor' : ''}"><div><span class="queue-badge">${inRoom ? t('doctor_word') : '#' + rank++}</span><strong style="font-size:15px">${esc(p.name)}</strong> ${vcB(p.vc, p.ap)} <span class="badge">${esc(reasonL(p.reason))}</span>
      <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">${patientMeta(p)}</div><div class="note-line">${t('ticket_no')} ${p.ticketNo}</div>${regTag(p)}</div>
      <div class="actions">${act}<button type="button" class="btn-action btn-qr" data-act="showQr" data-id="${p.id}">${t('qr')}</button>${extra}</div></li>`;
  }).join('') : `<li class="patient-card" style="justify-content:center;color:var(--text-muted)">${t('empty_today')}</li>`;
}
function renderDocWaiting() {
  const w = S.patients.filter(p => p.status === 'waiting'), list = $('#docWaitingList'); let r = 1;
  const html = w.length ? w.map(p => `<li class="patient-card${p.debt > 0 ? ' has-debt' : p.wallet > 0 ? ' has-wallet' : ''}" data-act="patHistory" data-name="${esc(p.name)}" data-year="${p.birthYear}"><div><span class="queue-badge">#${r++}</span><strong style="font-size:15px">${esc(p.name)}</strong> ${vcB(p.vc, p.ap)} <span class="badge">${esc(reasonL(p.reason))}</span>${p.debt > 0 ? ` <span class="badge debt-badge">⚠️ ${t('rem_l')} ${money(p.debt)}</span>` : ''}${p.wallet > 0 ? ` <span class="badge wal-badge">🏺 ${money(p.wallet)}</span>` : ''}
    <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">${patientMeta(p)}</div><div class="note-line">${t('ticket_no')} ${p.ticketNo} · ⏳ <span data-wait="${p.createdAt}">${waitText(p.createdAt)}</span></div>${regTag(p)}${DENT() && p.tm && p.tm.length ? `<div class="wl-teeth">${teethMapHTML(p.tm)}</div>` : ''}</div>
    <div class="actions"><button type="button" class="btn-action btn-green" data-act="enter" data-id="${p.id}">${t('call')}</button>${w.indexOf(p) < w.length - 1 ? `<button type="button" class="btn-action btn-orange" data-act="requeue" data-id="${p.id}">↩️ ${t('requeue')}</button>` : ''}<button type="button" class="btn-action btn-qr" data-act="showQr" data-id="${p.id}">${t('qr')}</button>
    <button type="button" class="btn-action btn-yellow" data-act="editPatient" data-id="${p.id}">${t('edit')}</button><button type="button" class="btn-action btn-red" data-act="delPatient" data-id="${p.id}">${t('del')}</button></div></li>`).join('')
    : `<li class="patient-card" style="justify-content:center;color:var(--text-muted)">${t('empty_wait')}</li>`;
  if (list._h !== html) { list._h = html; list.innerHTML = html; }
}
/* ارتفاع الشريط العلوي: يُثبَّت رأس المعاينة (الاسم + الخطوات) تحته مباشرة */
function consStickInit(area) {
  const scr = area.closest('.screen'); if (!scr) return;
  const hero = scr.querySelector('.hero'), setH = () => { if (hero) scr.style.setProperty('--hero-h', hero.offsetHeight + 'px'); };
  setH(); if (!scr._consRz) { scr._consRz = true; window.addEventListener('resize', setH); }
}
/* ===== معلومات الفحص العامة (لغير تخصص الأسنان) ===== */
S.med = {};
function medAlertHTML(a) { if (DENT() || !a || !a.med || !(a.med.allergies || a.med.chronic)) return ''; return `<div class="debt-alert med-alert">⚠️ <b>${t('med_alert')}</b>${a.med.allergies ? ` · ${t('med_allergy')}: ${esc(a.med.allergies)}` : ''}${a.med.chronic ? ` · ${t('med_chronic')}: ${esc(a.med.chronic)}` : ''}</div>`; }
const medChips = (list, k) => { const l = (S.me && S.me.medLists && S.me.medLists[list]) || []; return l.length ? `<div class="med-chips" aria-label="${esc(t('med_quick'))}">${l.map(x => `<button type="button" class="med-chip" data-act="medPick" data-k="${k}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''; };
function medHTML() {
  if (DENT()) return ''; const m = S.med || {}, v = x => esc(m[x] || ''), inp = (k, lab, ph, extra) => `<label class="med-f"><span>${t(lab)}</span><input type="text" data-med="${k}" value="${v(k)}" maxlength="${extra || 12}" placeholder="${ph || ''}"></label>`;
  return `<div class="med-box"><div class="med-title">🩺 ${t('med_title')}</div>
    <div class="form-group"><label>${t('med_complaint')}</label><input type="text" data-med="complaint" value="${v('complaint')}" maxlength="300">${medChips('complaints', 'complaint')}</div>
    <div class="form-group"><label>${t('med_diag')}</label><textarea data-med="diag" rows="2" maxlength="500">${v('diag')}</textarea>${medChips('diagnoses', 'diag')}</div>
    <div class="med-vitals"><div class="med-sub">${t('med_vitals')}</div><div class="med-grid">${inp('w', 'med_w', '70', 8)}${inp('h', 'med_h', '170', 8)}${inp('bp', 'med_bp', '120/80', 12)}${inp('t', 'med_t', '37', 6)}${inp('hr', 'med_hr', '75', 6)}</div></div>
    <div class="med-grid2">${inp('allergies', 'med_allergy', '', 200)}${inp('chronic', 'med_chronic', '', 200)}</div><div class="hint">${t('med_saved_note')}</div></div>`;
}
const medBody = () => { if (DENT()) return {}; const m = S.med || {}; return { complaint: m.complaint || '', diagnosis: m.diag || '', vitals: { w: m.w || '', h: m.h || '', bp: m.bp || '', t: m.t || '', hr: m.hr || '' }, allergies: m.allergies || '', chronic: m.chronic || '' }; };
function medLineHTML(x) {
  if (DENT() || !(x.complaint || x.diag || x.vitals)) return ''; const vt = x.vitals || {}, bits = [vt.w && `${t('med_w')}: ${esc(vt.w)}`, vt.h && `${t('med_h')}: ${esc(vt.h)}`, vt.bp && `${t('med_bp')}: ${esc(vt.bp)}`, vt.t && `${t('med_t')}: ${esc(vt.t)}`, vt.hr && `${t('med_hr')}: ${esc(vt.hr)}`].filter(Boolean);
  return `${x.complaint ? `<div class="hi-line">${t('med_complaint')}: ${esc(x.complaint)}</div>` : ''}${x.diag ? `<div class="hi-line">${t('med_diag')}: <strong>${esc(x.diag)}</strong></div>` : ''}${bits.length ? `<div class="hi-line">${t('med_v')}: ${bits.join(' · ')}</div>` : ''}`;
}
document.addEventListener('input', e => { const k = e.target && e.target.dataset && e.target.dataset.med; if (k) (S.med = S.med || {})[k] = e.target.value; });
function renderConsultation() {
  const area = $('#consultationArea'), a = S.patients.find(p => p.status === 'in');
  $('#consultationNavBtn').classList.toggle('has-patient', !!a);
  const sig = a ? a.id + ':' + a.images.join(',') + ':' + settings.lang + ':' + a.reason + ':' + [a.name, a.birthYear, a.gender, a.phone, a.tooth].join('~') : '';   // أي تعديل لبيانات المريض يُعيد رسم شاشة المعاينة فوراً
  if (area.dataset.sig === sig) return;
  const samePid = area.dataset.pid === (a ? a.id : ''), notes = samePid && $('#consultNotes') ? $('#consultNotes').value : '', pnote = samePid && $('#patientNote') ? $('#patientNote').value : '';
  if (!samePid) {
    /* مواعيد المريض المستحقة اليوم (من تسجيل الموعد، أو من قائمة المواعيد إن سجّلته الممرضة عادياً): علاجها وأسنانها تُفتح بها المعاينة بدل «استشارة» */
    const td = localDay(), ai = a ? ((a.appt && a.appt.length) ? a.appt : (S.appts || []).filter(x => x.date <= td && pKey(x.name, x.birthYear) === pKey(a.name, a.birthYear)).map(x => ({ treatment: x.treatment, tooth: x.tooth }))) : [];
    const ta = a && ai.length ? { ...a, appt: ai, tooth: [...new Set(ai.flatMap(i => String(i.tooth || '').match(/\d{2}/g) || []).concat(String(a.tooth || '').match(/\d{2}/g) || []))].join(' ') || a.tooth } : a;
    S.wizStep = 1; S.treatments = [(a && (REASON_TREAT[a.reason] || (treatList().includes(a.reason) ? a.reason : ''))) || 'أخرى'];
    if (ta && ta.appt && ta.appt.length) S.treatments = [...new Set(ta.appt.map(i => i.treatment).filter(v => v && treatList().includes(v)))]; 
    if (a && DENT()) teethInit(ta); S.med = a && a.med ? { allergies: a.med.allergies || '', chronic: a.med.chronic || '' } : {}; moneyReset(); if (ta && ta.appt && ta.appt.length) apptLines(ta); if (window.rxReset) rxReset(a); }
  S.treatments = S.treatments.filter(v => treatList().includes(v)); if (!S.treatments.length) S.treatments = [treatList().includes('أخرى') ? 'أخرى' : treatList()[0]];
  if (!a) { area.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-muted);background:var(--surface-card);border-radius:16px">${t('empty_room')}</div>`; }
  else {
    const imgs = a.images.length ? a.images.map(id => `<div class="thumb-box"><img data-rec="${a.id}" data-img="${id}" data-act="lightbox" alt=""><button type="button" class="del-img" data-act="delImage" data-id="${a.id}" data-img="${id}">✕</button></div>`).join('') : `<span style="font-size:12px;color:var(--text-muted)">${t('no_images')}</span>`;
    const owed = Math.max(a.debt || 0, (S.account && S.account.balance) || 0), wbal = S.account ? wBal() : (a.wallet || 0);
    area.innerHTML = `<div class="consultation-card"><div id="contBar">${contBarHTML()}</div>${owed > 0 ? `<div class="debt-alert">⚠️ ${t('debt_note', { x: money(owed) })}</div>` : ''}${wbal > 0 ? `<div class="wallet-alert">🏺 ${t('wal_room_note', { x: money(wbal) })}</div>` : ''}${wizOpen(a)}<div class="pt-card${owed > 0 ? ' has-debt' : (a.wallet > 0 || wBal() > 0) ? ' has-wallet' : ''}">
      <div class="pc-reason"><span>${t('reason_l')}</span> <strong>${esc(reasonL(a.reason))}</strong></div>
      <div class="pc-info">${DENT() ? `<span class="pc-i">${t('tooth_l')} <b>${esc(ptTooth(a))}</b></span>` : ''}${wbal > 0 ? `<span class="pc-i">🏺 ${t('wal_pc_l')} <b>${money(wbal)}</b></span>` : ''}<span class="pc-i">${t('gender_l')} <b>${esc(genderL(a.gender))}</b></span><span class="pc-i">${t('birth_l')} <b>${a.birthYear} (${a.age} ${t('years_short')})</b></span><span class="pc-i">${t('phone_l')} <b dir="ltr">${esc(a.phone || t('not_set'))}</b></span><span class="pc-i">${t('wait_l')} <b data-wait="${a.createdAt}">${waitText(a.createdAt)}</b></span></div></div>
      ${medAlertHTML(a)}<div id="ptFiles">${ptFilesHTML(a)}</div>${medHTML()}
      <details class="xr-box"${a.images.length ? ' open' : ''}><summary>${t('xrays')}${a.images.length ? ' (' + a.images.length + ')' : ''}</summary>
        <div class="patient-images-container">${imgs}</div>
        <div style="display:flex;gap:10px;margin-top:12px"><button type="button" class="btn-action btn-green" style="flex:1" data-act="openCamera" data-id="${a.id}">${t('cam_live')}</button><button type="button" class="btn-action btn-yellow" style="flex:1" data-act="pickFile" data-id="${a.id}">${t('upload_gal')}</button></div></details>
      </section><section class="wiz-step" data-s="2"><div class="sec-t">${esc(t('wz_2'))}</div>${teethHTML()}
      <label style="font-size:13px;font-weight:600;color:var(--text-secondary)">${t('pick_treat')}</label><div class="hint" style="margin:2px 0 6px">${t('pick_treat_multi')}</div>
      <div class="treatment-grid">${treatList().map(v => `<div class="treatment-item ${S.treatments.includes(v) ? 'selected' : ''}" role="checkbox" aria-checked="${S.treatments.includes(v)}" data-act="treat" data-v="${esc(v)}">${esc(treatLabel(v))}</div>`).join('')}</div>
      ${perToothHTML()}${window.labBoxHTML ? labBoxHTML() : '<div id="labBox"></div>'}</section><section class="wiz-step" data-s="3"><div class="sec-t">${esc(t('wz_3'))}</div>${moneyHTML()}${nxHTML()}</section><section class="wiz-step" data-s="4"><div class="sec-t">${esc(t('wz_4_s'))}</div>
      ${window.rxHTML ? rxHTML() : ''}
      <textarea id="consultNotes" maxlength="2000" placeholder="${esc(t('notes_ph'))}" style="height:80px;margin-bottom:12px"></textarea>
      <label style="font-size:13px;font-weight:600;color:var(--text-secondary)">${t('pnote_l')}</label>
      <textarea id="patientNote" maxlength="300" placeholder="${esc(t('pnote_ph'))}" style="height:56px;margin:4px 0 15px"></textarea>
      </section>${wizNav(a)}</div></div>`;
    if (notes) $('#consultNotes').value = notes; if (pnote) $('#patientNote').value = pnote;
    recalc(); if (!samePid) { loadAccount(a); loadPtFiles(a); }
    hydrate(area); if (window.rxMount) rxMount(a); consStickInit(area);
  }
  area.dataset.sig = sig; area.dataset.pid = a ? a.id : '';
}
/* ===== مهام الطبيب للممرضة (فقاعات) ===== */
S.tasks = []; S.tasksSeen = null;
const taskTime = ts => new Date(ts).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' });
function renderTasks() {
  const box = $('#taskBubbles'), fab = $('#taskFabBadge'); if (!box) return;
  const pending = (S.tasks || []).filter(k => !k.done);
  if (!S.me) { box.innerHTML = ''; box.dataset.sig = ''; return; }
  if (S.me.role === 'nurse') {
    const list = pending.slice().sort((a, b) => a.createdAt - b.createdAt), sig = list.map(k => k.id).join(',') + settings.lang;
    const fresh = S.tasksSeen ? list.filter(k => !S.tasksSeen.has(k.id)) : [];
    if (fresh.length) { chime('task'); try { navigator.vibrate && navigator.vibrate([300, 120, 300]); } catch (e) {} }
    S.tasksSeen = new Set(list.map(k => k.id).concat([...(S.tasksSeen || [])]));
    if (box.dataset.sig === sig) return; box.dataset.sig = sig;
    const doc = t('hero_doc', { n: S.me.doctorName || '' }), newIds = new Set(fresh.map(k => k.id));
    box.innerHTML = list.map(k => `<div class="tbub${newIds.has(k.id) ? ' is-new' : ''}" role="alert"><div class="tbub-av">🩺</div><div class="tbub-body"><div class="tbub-from">${esc(doc)} · ${taskTime(k.createdAt)}</div><div class="tbub-text">${esc(k.text)}</div>${callsHtml(k, true)}<button type="button" class="tbub-ok" data-act="taskDone" data-id="${k.id}">${t('task_ok')}</button></div></div>`).join('');
    box.scrollTop = box.scrollHeight; return;
  }
  box.innerHTML = ''; box.dataset.sig = '';
  if (fab) { fab.textContent = pending.length; fab.hidden = !pending.length; }
  const ul = $('#taskList'); if (ul && $('#tasksModal.active')) renderTaskList();
}
function renderTaskList() {
  const ul = $('#taskList'); if (!ul) return;
  ul.innerHTML = (S.tasks || []).length ? S.tasks.map(k => `<li class="task-item${k.done ? ' done' : ''}"><div class="ti-main"><div class="ti-text">${esc(k.text)}</div>${callsHtml(k, false)}<div class="ti-meta">${k.done ? '✅ ' + esc(t('task_done_by', { n: k.doneBy })) + ' · ' + taskTime(k.doneAt) : '⏳ ' + esc(t('task_pending'))} · ${esc(k.to ? t('task_to_n', { n: k.toName || '—' }) : t('task_all'))} · ${taskTime(k.createdAt)}</div></div><button type="button" class="btn-action btn-red" data-act="taskDel" data-id="${k.id}" title="${esc(t('task_del'))}" aria-label="${esc(t('task_del'))}">✕</button></li>`).join('') : `<li class="task-empty">${t('task_empty')}</li>`;
}
/* أرقام مرضى للاتصال داخل المهمة: للممرضة روابط اتصال مباشر tel:، وللطبيب قائمة نصية */
const telHref = p => 'tel:' + String(p).replace(/[^\d+]/g, '');
function callsHtml(k, links) {
  if (!k.calls || !k.calls.length) return '';
  return `<div class="tcalls">${k.calls.map(c => links ? `<a class="tcall" href="${esc(telHref(c.phone))}"><span>📞 ${esc(c.name)}</span><bdi dir="ltr">${esc(c.phone)}</bdi></a>` : `<div class="tcall-d">📞 ${esc(c.name)} · <bdi dir="ltr">${esc(c.phone)}</bdi></div>`).join('')}</div>`;
}
S.taskCalls = [];
function renderTaskCalls() {
  const box = $('#taskCallSel'); if (!box) return;
  box.innerHTML = S.taskCalls.map((c, i) => `<span class="chip on">📞 ${esc(c.name)} <bdi dir="ltr">${esc(c.phone)}</bdi> <button type="button" class="chip-x" data-act="taskCallDel" data-i="${i}" aria-label="x">✕</button></span>`).join('');
}
function addTaskCall(c) {
  if (!c || !c.phone) { toast(t('tc_nophone'), 'danger'); return; }
  const d = String(c.phone).replace(/\D/g, ''); if (S.taskCalls.some(x => x.phone.replace(/\D/g, '') === d) || S.taskCalls.length >= 15) return;
  S.taskCalls.push({ name: c.name, phone: c.phone });
}
let tcTimer = 0, tcData = [];
document.addEventListener('input', e => {
  if (e.target.id !== 'taskCallQ') return; const q = e.target.value.trim(), ul = $('#taskCallRes'); clearTimeout(tcTimer);
  if (q.length < 2) { ul.hidden = true; return; }
  tcTimer = setTimeout(async () => { try { const r = await api('GET', '/api/suggest?q=' + encodeURIComponent(q)); if (e.target.value.trim() !== q) return; tcData = r; ul.innerHTML = r.map((x, i) => `<li data-act="taskCallPick" data-i="${i}"><strong>${esc(x.name)}</strong><span>${x.phone ? '<bdi dir="ltr">' + esc(x.phone) + '</bdi>' : esc(t('tc_nophone'))}</span></li>`).join(''); ul.hidden = !r.length; } catch (x) { ul.hidden = true; } }, 200);
});
async function openTasks() {
  const sel = $('#taskTo'), keep = sel.value;
  $('#taskChips').innerHTML = [1, 2, 3, 4].map(i => `<button type="button" class="chip" data-act="taskQuick" data-k="task_q${i}">${esc(t('task_q' + i))}</button>`).join('');
  sel.innerHTML = `<option value="all">${esc(t('task_all'))}</option>`; renderTaskList(); renderTaskCalls(); openModal('tasksModal');
  try { const ns = await api('GET', '/api/nurses'); sel.innerHTML = `<option value="all">${esc(t('task_all'))}</option>` + ns.map(n => `<option value="${esc(n.id)}">${esc(n.name)}</option>`).join(''); if ([...sel.options].some(o => o.value === keep)) sel.value = keep; } catch (e) {}
}
/* ===== الأسعار والحساب المالي ===== */
const CATS = ['base', 'front', 'pre', 'molar', 'wisdom'];
/* قائمة العلاجات يعدّلها الطبيب من الإعدادات؛ الافتراضية تُترجَم، والمخصّصة تُعرض بأسمائها */
const treatList = () => (S.me && S.me.prices && S.me.prices.treatments && S.me.prices.treatments.length) ? S.me.prices.treatments : TREATS.map(x => x[0]);
const treatLabel = v => TREAT_I18N[v] ? t(TREAT_I18N[v]) : v;
function fillTreatFilter() {
  const sel = $('#aTreat'); if (!sel || !S.me || S.me.role !== 'doctor') return; const v = sel.value, sig = treatList().join('\u0001') + settings.lang;
  if (sel.dataset.sig === sig) return; sel.dataset.sig = sig;
  sel.innerHTML = `<option value="" data-i18n="all_treat">${esc(t('all_treat'))}</option>` + treatList().map(k => `<option value="${esc(k)}">${esc(treatLabel(k))}</option>`).join(''); const keep = treatList().includes(v) ? v : ''; sel.value = keep;
  if (v && !keep && $('#archiveTab.active')) loadArchive(true);   // العلاج المحدَّد في الفلتر حُذف
}
const cur = () => (S.me && S.me.prices && S.me.prices.currency) || '';
const money = v => v == null ? '' : Number(v).toLocaleString(settings.lang === 'en' ? 'en-US' : 'ar-u-nu-latn') + (cur() ? ' ' + cur() : '');
const toothCat = n => { n = +n; const d = n % 10, q = Math.floor(n / 10); if (d === 8 && q < 5) return 'wisdom'; return d <= 3 ? 'front' : (q >= 5 ? 'molar' : d <= 5 ? 'pre' : 'molar'); };
/* سعر العلاج: إن وُجدت أسعار حسب نوع السن يُجمع سعر كل سن، وإلا السعر العام */
function priceFor(tr, teeth) {
  const p = S.me && S.me.prices, e = p && p.list[tr]; if (!e) return { total: '', parts: [] };
  const perTooth = ['front', 'pre', 'molar', 'wisdom'].some(c => e[c] != null);
  if (!perTooth || !teeth.length) return { total: e.base != null ? e.base : '', parts: [] };
  const parts = teeth.slice().sort().map(n => { const c = toothCat(n); return { n, c, v: e[c] != null ? e[c] : (c === 'wisdom' && e.molar != null ? e.molar : (e.base || 0)) }; });
  return { total: Math.round(parts.reduce((x, y) => x + y.v, 0) * 100) / 100, parts };
}
function treatRowHTML(v, vals) {
  const o = vals || {}, cc = o.col || defCol(v || ''), ns = o.sessions || (v ? defSessions(v) : 1);
  const advOpen = !!o.ortho || (o.gap != null && o.gap !== 7) || ['front', 'pre', 'molar', 'wisdom'].some(c => o[c] != null);   // تنفتح «الخيارات المتقدمة» تلقائياً إن كان فيها شيء مستخدم
  return `<div class="treat-row" ${v ? `data-orig="${esc(v)}"` : ''} data-oset="${o.ortho !== undefined ? 1 : ''}"><div class="treat-head"><input type="text" class="treat-name" maxlength="40" placeholder="${esc(t('tr_name_ph'))}" value="${esc(v ? treatLabel(v) : '')}">
    <button type="button" class="btn-action" data-act="moveTreat" data-d="-1" title="${esc(t('tr_up'))}" aria-label="${esc(t('tr_up'))}">▲</button><button type="button" class="btn-action" data-act="moveTreat" data-d="1" title="${esc(t('tr_down'))}" aria-label="${esc(t('tr_down'))}">▼</button><button type="button" class="btn-action btn-red" data-act="delTreat" title="${esc(t('tr_del'))}" aria-label="${esc(t('tr_del'))}">✕</button></div>
    <div class="sess-row main-row"><label class="price-main"><span>💰 ${t('set_price_l')}</span><input type="number" min="0" step="any" inputmode="decimal" data-cat="base" value="${o.base != null ? o.base : ''}" placeholder="0"></label>
      <label><span>${t('pl_sess_n')}</span><input type="number" min="1" max="60" step="1" inputmode="numeric" class="treat-sess" value="${ns}"></label>
      <label class="flat-on"><input type="checkbox" class="treat-flat" ${(o.flat !== undefined ? o.flat : /استشارة|consult|تركيب|prosth/i.test(v || '')) ? 'checked' : ''}><span>${t('set_flat_l')}</span></label>
      <label class="flat-on lab-on"><input type="checkbox" class="treat-lab" ${o.lab ? 'checked' : ''}><span>🧪 ${t('lab_needs')}</span></label></div>
    <details class="adv"${advOpen ? ' open' : ''}><summary>⚙️ ${t('set_adv_l')}</summary>
      <div class="sess-row"><label><span>📅 ${t('ap_gap_l')}</span><input type="number" min="0" max="365" step="1" inputmode="numeric" class="treat-gap" value="${o.gap != null ? o.gap : 7}"></label>
        <label class="col-on ortho-on"${ns >= 6 ? '' : ' hidden'}><input type="checkbox" class="treat-ortho" ${o.ortho ? 'checked' : ''}><span>🦷 ${t('ortho_l')}</span></label>
        <label class="col-on"><input type="checkbox" class="treat-col-on" ${cc.on ? 'checked' : ''}><span>🎨 ${t('col_on_l')}</span></label>
        <label class="col-pick"><span>${t('col_part_l')}</span><input type="color" class="treat-col-part" value="${cc.part}"></label><label class="col-pick"><span>${t('col_done_l')}</span><input type="color" class="treat-col-done" value="${cc.done}"></label></div>
      ${DENT() ? `<div class="price-grid adv-grid">${CATS.filter(c => c !== 'base').map(c => `<label><span>${t('price_cat_' + c)}</span><input type="number" min="0" step="any" inputmode="decimal" data-cat="${c}" value="${o[c] != null ? o[c] : ''}" placeholder="0"></label>`).join('')}</div>` : ''}
    </details></div>`;
}
function renderPriceForm() {
  fillTreatFilter();
  const f = $('form[data-form=prices]'); if (!f || !S.me || S.me.role !== 'doctor') return;
  if (f.contains(document.activeElement) || f.dataset.dirty) return;   // لا نمحو تعديلات لم تُحفظ
  const L2 = S.me.prices.list;
  $('.priceRows', f).innerHTML = treatList().map(v => treatRowHTML(v, L2[v])).join('') + `<div class="hint" style="margin-bottom:6px">${t('prices_hint2')}</div>`;
  $('.priceCur', f).value = cur();
}
document.addEventListener('input', ev => { const f = ev.target.closest && ev.target.closest('form[data-form=prices]'); if (f) f.dataset.dirty = '1'; if (f && ev.target.classList.contains('treat-sess')) { const lb = ev.target.closest('.treat-row').querySelector('.ortho-on'); if (lb) lb.hidden = !((parseInt(ev.target.value) || 1) >= 6); } });
/* ===== خطة العلاج والحساب في المعاينة =====
   كل بند = (سن + علاج). خطة بحصة واحدة تُدفع كاملة، أو بحصتين يُقسَّم سعرها الكلي بينهما (الحصة 1 دفعة، والحصة 2 المتبقي).
   البنود تُشتقّ من اختيار الأسنان والعلاجات أعلاه؛ فإن كان للمريض خطة جارية على نفس السن والعلاج
   يصير البند «متابعة» لها ويعرض متبقّيها مباشرة. ما عدا ذلك من متبقٍّ سابق يظهر أسفلها ليُسدَّد اختيارياً. */
const wBal = () => (S.account && S.account.wallet) || 0, r2c = v => Math.round(v * 100) / 100;
function moneyReset() { S.nx = { tr: '', th: '', gap: null }; S.useWal = true; S.walAmt = null; S.removed = new Set(); S.lov = {}; S.discAll = null; S.dpay = {}; S.sessPay = null; S.account = null; }
const flatOf = tr => { const e = S.me && S.me.prices && S.me.prices.list && S.me.prices.list[tr]; return e && typeof e.flat === 'boolean' ? e.flat : /استشارة|consult|تركيب|prosth/i.test(tr || ''); };   // علاج واحد مهما كان عدد الأسنان: سعر وموعد وسجل واحد
const MAXS = 60, defSessions = tr => { const e = S.me && S.me.prices && S.me.prices.list && S.me.prices.list[tr]; return (e && e.sessions) || (/عصب|root|endo/i.test(tr) ? 2 : 1); };   // عدد حصص العلاج يُضبط من «الحصص والأسعار»
const splitPay = (rem, left) => left > 1 ? r2c(rem / left) : rem;   // المقترح دفعه اليوم: المتبقي موزَّعاً على الحصص المتبقية
const lineKey = (th, tr) => th + '|' + tr;
/* موعد الحصة القادمة: يُحسب من اليوم + أيام الانتظار، ويُعرض باسم اليوم والتاريخ */
const gapOf = tr => { const e = S.me && S.me.prices && S.me.prices.list && S.me.prices.list[tr]; return e && e.gap != null ? e.gap : 7; };
function nextTxt(l) {
  const d = new Date(Date.parse(localDay() + 'T00:00:00Z') + l.gap * 864e5), iso = d.toISOString().slice(0, 10), wd = d.toLocaleDateString(locale(), { weekday: 'long', timeZone: 'UTC' });
  return `<span class="pl-nd-day">${esc(wd)}</span><span class="pl-nd-date" dir="ltr">${ymdS(iso)}</span><small>${l.gap === 0 ? t('ap_today') : t('ap_in', { n: l.gap })}</small>`;
}
const nextRow = l => !l.hasNext ? '' : `<div class="pl-row pl-next"><label>📅 ${t('pl_next_appt')}</label><span class="pl-stepper"><button type="button" data-act="lineGap" data-key="${esc(l.key)}" data-v="-1" aria-label="-">−</button><span class="pl-nd">${nextTxt(l)}</span><button type="button" data-act="lineGap" data-key="${esc(l.key)}" data-v="1" aria-label="+">+</button></span></div>`;
/* ===== جدول التقويم: السلك السابق واليوم لكل فك + موعد قادم + ملاحظات + سجل كل حصص التقويم ===== */
const isOrtho = tr => !!(S.me && S.me.prices && S.me.prices.list && S.me.prices.list[tr] && S.me.prices.list[tr].ortho);
const orthoHist = tr => ((S.account && S.account.ortho) || []).filter(h => h.treatment === tr);
function orthoOf(l) {
  const h = orthoHist(l.tr), last = h[h.length - 1] || {}, o = (S.lov[l.key] || {}).ortho || {}, g = (k, d) => o[k] != null ? o[k] : d;
  return { upPrev: g('upPrev', last.up || ''), up: g('up', ''), loPrev: g('loPrev', last.lo || ''), lo: g('lo', ''), notesUp: g('notesUp', ''), notesLo: g('notesLo', ''), hist: h };
}
const wireTxt = (a, b) => { a = a || ''; b = b || ''; return !a && !b ? '—' : a && b && a !== b ? `${esc(a)} ← <b>${esc(b)}</b>` : `<b>${esc(b || a)}</b>`; };
/* ملاحظات منفصلة لكل فك؛ والملاحظة العامة القديمة (notes) تُعرض ممتدة على العمودين */
const oNote = v => v ? esc(v) : '—';
const orthoNoteCells = o => (o.notes && !o.notesUp && !o.notesLo) ? `<td class="o-note" colspan="2">${esc(o.notes)}</td>` : `<td class="o-note">${oNote(o.notesUp)}</td><td class="o-note">${oNote(o.notesLo)}</td>`;
const wireFmt = v => { const d = String(v || '').replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0, 2) + '×' + d.slice(2) : d; };   // رقمان: كل منهما من خانتين (يكفي رقم واحد)
function orthoHTML(l) {
  if (!l.ortho) return ''; const o = l.ortho, k = esc(l.key), wire = (f, ph) => `<input type="text" class="o-wire" maxlength="5" inputmode="numeric" pattern="[0-9×]*" autocomplete="off" dir="ltr" placeholder="${esc(ph)}" value="${esc(wireFmt(o[f]))}" data-input="oin" data-wire="1" data-key="${k}" data-f="${f}">`, nt = f => `<textarea rows="1" maxlength="300" data-input="oin" data-key="${k}" data-f="${f}" placeholder="${esc(t('ortho_notes_ph'))}">${esc(o[f])}</textarea>`, w = v => v ? `<b>${esc(v)}</b>` : '—';
  const rows = o.hist.slice().reverse().map(h => `<tr><td class="o-n">${h.no}</td><td dir="ltr">${esc(ymd(h.at))}</td><td dir="ltr">${w(h.up)}</td><td dir="ltr">${w(h.lo)}</td>${orthoNoteCells(h)}</tr>`).join('');
  return `<div class="ortho"><div class="ortho-h">🦷 ${t('ortho_title')} <span class="pl-badge cont">${t('pl_session_n', { n: l.no, m: l.sessions })}</span></div>
    <div class="ortho-scroll"><table class="ortho-tbl"><thead><tr><th>#</th><th>${t('ortho_date')}</th><th>${t('ortho_wire_up')}</th><th>${t('ortho_wire_lo')}</th><th>${t('ortho_notes_up')}</th><th>${t('ortho_notes_lo')}</th></tr></thead><tbody>
      <tr class="o-today"><td class="o-n">${l.no}</td><td dir="ltr">${esc(ymdS(localDay()))}</td><td>${wire('up', '16×22')}</td><td>${wire('lo', '16×22')}</td><td class="o-note">${nt('notesUp')}</td><td class="o-note">${nt('notesLo')}</td></tr>
      ${rows || `<tr><td colspan="6" class="hint">${t('ortho_none')}</td></tr>`}</tbody></table></div></div>`;
}
const orthoSend = l => l.ortho ? { upPrev: l.ortho.upPrev, up: l.ortho.up, loPrev: l.ortho.loPrev, lo: l.ortho.lo, notesUp: l.ortho.notesUp, notesLo: l.ortho.notesLo } : undefined;
/* شاشة ملخص نهاية المعاينة: العلاج، المريض، المبالغ. «تأكيد» يُنهي الزيارة، و«رجوع» يعيد الطبيب إلى المعاينة */
function finishSummary(pid, m) {
  return new Promise(res => {
    const pt = (S.patients || []).find(x => String(x.id) === String(pid)) || {}, notes = (($('#consultNotes') || {}).value || '').trim();
    const row = (a, b, cls) => `<div class="fs-row${cls ? ' ' + cls : ''}"><span>${a}</span><b>${b}</b></div>`;
    const lines = m.ls.map(l => {
      const o = l.ortho, ow = o && (o.up || o.lo) ? `<div class="fs-sub">🦷 ${t('ortho_up')}: ${wireTxt(o.upPrev, o.up)} · ${t('ortho_lo')}: ${wireTxt(o.loPrev, o.lo)}</div>` : '';
      return `<div class="fs-item"><div class="fs-it-h">${plBadge(l.thL || l.th, l.tr)}<span class="pl-badge cont">${t('pl_session_n', { n: l.no, m: l.sessions })}</span></div>
        ${row(t('pl_total'), money(l.tot))}${row(t('pl_pay_now'), money(l.pay))}${row(t('pl_left_after'), money(l.left), l.left > 0 ? 'fs-bad' : 'fs-ok')}
        ${l.hasNext ? row('📅 ' + t('pl_next_appt'), `<span dir="ltr">${new Date(Date.parse(localDay() + 'T00:00:00Z') + l.gap * 864e5).toISOString().slice(0, 10).replace(/-/g, '/')}</span>`) : ''}${ow}</div>`;
    }).join('');
    const prev = m.ps.filter(x => x.pay > 0).map(x => row(`${x.th ? esc(x.th) + ' · ' : ''}${esc(treatLabel(x.tr))} <small>(${t('pl_prev_title')})</small>`, money(x.pay))).join('');
    const age = pt.birthYear ? `${new Date().getFullYear() - pt.birthYear} ${t('years_short')}` : '';
    const durMin = Math.max(1, Math.round((Date.now() - (pt.startedAt || Date.now())) / 6e4));   // نفس معادلة الخادم لمدة المعاينة المحفوظة في الأرشيف
    const el = document.createElement('div'); el.className = 'modal-overlay active'; el.style.zIndex = 30000;
    el.innerHTML = `<div class="modal-card fs-card" role="dialog" aria-modal="true"><div class="modal-head"><h3 class="fs-title">📋 ${t('fs_title')}</h3></div>
      <div class="fs-pat"><b>${esc(pt.name || '')}</b><span>${[age, pt.gender ? esc(genderL(pt.gender)) : '', pt.phone ? '☎️ <span dir="ltr">' + esc(pt.phone) + '</span>' : '', pt.ticketNo ? t('ticket_no') + ' ' + pt.ticketNo : ''].filter(Boolean).join(' · ')}</span></div>
      <div class="fs-dur">⏱ ${t('dur_l')}: <b>${fmtMin(durMin)}</b></div>
      <div class="fs-sec">${t('fs_treat')}</div>${lines || `<div class="hint">${t('pl_none')}</div>`}${prev ? `<div class="fs-item"><div class="fs-it-h"><b>${t('fs_prev_pay')}</b></div>${prev}</div>` : ''}
      ${nxSummaryHTML()}${notes ? `<div class="fs-sec">${t('notes_l')}</div><div class="fs-notes">${esc(notes)}</div>` : ''}
      <div class="fs-tot">${row(t('pl_sum_today'), money(m.due))}${row(t('pl_sum_paid'), money(m.pay))}${m.w > 0 ? row('🏺 ' + t('pl_sum_wal'), money(m.w), 'fs-sub2') + row('💵 ' + t('pl_sum_cash'), money(m.cash), 'fs-sub2') : ''}${row(t('pl_sum_after'), money(m.after), m.after > 0 ? 'fs-bad fs-big' : 'fs-ok fs-big')}</div>
      <div class="fs-btns modal-actions"><button type="button" class="btn-primary" data-d="ok">✔ ${t('fs_ok')}</button><button type="button" class="btn-action btn-ghost" data-d="no">↩ ${t('fs_back')}</button></div></div>`;
    const done = v => { document.removeEventListener('keydown', key, true); el.remove(); res(v); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(false); } };
    el.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-d]'); if (b) done(b.dataset.d === 'ok'); });
    document.addEventListener('keydown', key, true); document.body.appendChild(el); el.querySelector('[data-d=no]').focus();
  });
}
/* تخفيض اختياري على سعر العلاج: مبلغ أو نسبة؛ إن فُعّل «تطبيق على الكل» (S.discAll) يُطبَّق الرقم نفسه على كل بنود المعاينة */
function discOf(ov) { const d = S.discAll || ov, valStr = d.disc == null ? '' : String(d.disc); return { val: Math.max(0, +valStr || 0), valStr, unit: d.dunit === 'pct' ? 'pct' : 'amt' }; }
/* مقارنة أسماء المرضى بتوحيد الهمزات والتشكيل والمسافات (أم الخير = ام الخير) */
const nameEq = (a, b) => { const n = v => String(v == null ? '' : v).normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640\u0300-\u036f]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').toLowerCase().replace(/\s+/g, ' ').trim(); return n(a) === n(b); };
function consLines() {
  const plans = (S.account && S.account.plans) || [], teeth = [...S.teeth].sort(), used = new Set(), out = [];
  for (const tr of S.treatments) { const flat = flatOf(tr), all = teeth.length ? teeth : [''];   // علاج واحد (flat): بند واحد يضم كل الأسنان المحددة
   for (const th of (flat ? [all[0]] : all)) {
    const key = lineKey(th, tr); if (S.removed.has(key)) continue;
    const ov = S.lov[key] || {}, p = plans.find(x => (flat || x.tooth === th) && x.treatment === tr && !used.has(x.id)), ths = flat ? teeth : (th ? [th] : []); let L;
    if (p) { used.add(p.id); L = { key, th, tr, plan: p, cont: true, tot: p.total, sessions: p.sessions, no: p.done + 1, cap: p.remaining, due: Math.min(p.remaining, splitPay(p.remaining, p.sessions - p.done)), pay: 0 }; }
    else {
      const auto = priceFor(tr, flat ? [] : (th ? [th] : [])), ts = ov.total != null ? ov.total : (auto.total === '' ? '' : String(auto.total)), gross = Math.max(0, +ts || 0), dc = discOf(ov), disc = dc.unit === 'pct' ? r2c(gross * Math.min(100, dc.val) / 100) : Math.min(gross, dc.val), tot = r2c(gross - disc), sessions = ov.sessions || defSessions(tr);
      L = { key, th, tr, cont: false, totStr: ts, gross, disc, dunit: dc.unit, dval: dc.valStr, tot, sessions, no: 1, cap: tot, due: ts === '' ? 0 : Math.min(tot, splitPay(tot, sessions)), pay: 0, parts: auto.parts, ths };
    }
    L.thL = L.cont ? ((p.teeth && p.teeth.length) ? p.teeth.join(' ') : (p.tooth || th)) : (ths.length > 1 ? ths.join(' ') : th);
    L.hasNext = L.no < L.sessions; L.gap = ov.gap != null ? ov.gap : gapOf(tr);   // موعد الحصة القادمة: أيام الانتظار (من الإعدادات أو ما عدّله الطبيب)
    if (isOrtho(tr)) L.ortho = orthoOf(L);
    out.push(L);
  } }
  /* حقل دفع واحد: المبلغ يُوزَّع بالترتيب؛ يُسدَّد أولاً ثمن حصة البند الأول، وما بقي يذهب للبند الثاني فالثالث وهكذا.
     إن زاد المبلغ عن أثمان الحصص نزل الفائض من متبقّي البنود بالترتيب. إن تُرك الحقل فارغاً فالقيمة المقترحة = مجموع أثمان الحصص. */
  const sugg = r2c(out.reduce((x, l) => x + l.due, 0)), amt = S.sessPay == null ? sugg : Math.max(0, +S.sessPay || 0);
  let rest = amt;
  for (const l of out) { l.pay = r2c(Math.min(l.due, rest)); rest = r2c(rest - l.pay); }
  for (const l of out) { const x = r2c(Math.min(l.cap - l.pay, rest)); l.pay = r2c(l.pay + x); rest = r2c(rest - x); }
  for (const l of out) l.left = r2c(l.cap - l.pay);
  out.amt = amt; out.sugg = sugg; out.excess = rest;
  return out;
}
/* متبقٍّ سابق: خطط جارية لم يُتابَع بها اليوم + خطط مغلقة + سجلات قديمة غير مسدَّدة */
function prevItems() {
  const ac = S.account; if (!ac) return []; const cont = new Set(consLines().filter(l => l.cont).map(l => l.plan.id)), out = [];
  for (const p of ac.plans || []) if (!cont.has(p.id)) out.push({ id: p.id, kind: 'plan', open: true, th: (p.teeth && p.teeth.length ? p.teeth.join(' ') : p.tooth), tr: p.treatment, tot: p.total, paid: p.paid, rem: p.remaining, next: p.done + 1, sessions: p.sessions });
  for (const d of ac.debts || []) out.push({ id: d.plan || d.rec, kind: d.plan ? 'plan' : 'rec', open: false, th: d.tooth || '', tr: d.treatment, tot: d.total, paid: d.paid, rem: d.remaining });
  for (const i of out) { i.payStr = S.dpay[i.id] == null ? '' : S.dpay[i.id]; i.pay = Math.min(i.rem, Math.max(0, +i.payStr || 0)); }
  return out;
}
function moneyTotals() {
  const ls = consLines(), ps = prevItems(), pay = r2c(ls.reduce((x, l) => x + l.pay, 0) + ps.reduce((x, i) => x + i.pay, 0)), due = r2c(ls.reduce((x, l) => x + (l.cont ? 0 : l.tot), 0));
  const w = S.useWal && wBal() > 0 ? r2c(Math.min(wBal(), pay, S.walAmt == null ? Infinity : Math.max(0, +S.walAmt || 0))) : 0, bal = (S.account && S.account.balance) || 0;
  return { ls, ps, pay, due, w, cash: r2c(pay - w), after: Math.max(0, r2c(bal + due - pay)) };
}
const wUse = () => moneyTotals().w;
const plBadge = (th, tr) => `${th ? `<span class="pl-tooth">${esc(th)}</span>` : ''}<b>${esc(treatLabel(tr))}</b>`;
function quickBtns(act, attrs) { return `<span class="pl-quick">${[['all', 'pl_all'], ['half', 'pl_half'], ['zero', 'pl_zero']].map(([v, k]) => `<button type="button" data-act="${act}" ${attrs} data-v="${v}">${t(k)}</button>`).join('')}</span>`; }
const sessHint = l => l.sessions > 1 ? t('pl_split_hint', { a: money(r2c(l.tot / l.sessions)), m: l.sessions }) : t('pl_one_hint');
function lineHTML(l) {
  const k = esc(l.key), del = `<button type="button" class="pl-del" data-act="lineDel" data-key="${k}" title="${esc(t('pl_del'))}" aria-label="${esc(t('pl_del'))}">✕</button>`;
  const pay = `<div class="pl-foot"><span>${t('pl_pay_now')}</span><b class="pl-paynow"></b></div><div class="pl-foot"><span>${t('pl_left_after')}</span><b class="pl-left"></b></div>${nextRow(l)}`;
  if (l.cont) return `<div class="pl-line pl-cont" data-key="${k}"><div class="pl-head">${plBadge(l.thL || l.th, l.tr)}<span class="pl-badge cont">${t('pl_session_n', { n: l.no, m: l.sessions })}</span>${del}</div>
    <div class="pl-info">${t('pl_total')} <b>${money(l.tot)}</b> · ${t('paid_l')} <b>${money(l.plan.paid)}</b> · ${t('rem_l')} <b class="pl-rem">${money(l.plan.remaining)}</b></div>${orthoHTML(l)}${pay}
    <div class="pl-acts">${l.sessions < MAXS ? `<button type="button" class="btn-action btn-green" data-act="sessAdd" data-id="${esc(l.plan.id)}">➕ ${t('pl_add_sess')}</button>` : ''}${l.sessions > l.no ? `<button type="button" class="btn-action btn-red" data-act="sessDel" data-id="${esc(l.plan.id)}">➖ ${t('pl_del_sess')}</button>` : ''}</div></div>`;
  const hint = sessHint(l);
  return `<div class="pl-line" data-key="${k}"><div class="pl-head">${plBadge(l.thL || l.th, l.tr)}<span class="pl-badge">${t('pl_session_n', { n: 1, m: l.sessions })}</span>${del}</div>
    ${l.parts && l.parts.length ? `<div class="pl-info"><small>${l.parts.map(x => x.n + ' ' + t('price_cat_' + x.c)).join('، ')}</small></div>` : ''}
    <div class="pl-row"><label>${t('pl_total')}${cur() ? ' (' + esc(cur()) + ')' : ''}</label><input type="number" min="0" step="any" inputmode="decimal" placeholder="0" value="${esc(l.totStr)}" data-input="ltotal" data-key="${k}"></div>
    <div class="pl-disc"><label>${t('pl_disc')}</label><input type="number" min="0" step="any" inputmode="decimal" placeholder="0" value="${esc(l.dval)}" data-input="ldisc" data-key="${k}"><button type="button" class="pl-du" data-act="ldUnit" data-key="${k}" title="${esc(t('pl_disc_unit'))}">${l.dunit === 'pct' ? '%' : esc(cur() || 'DA')}</button><button type="button" class="pl-da${S.discAll ? ' on' : ''}" data-act="ldAll" data-key="${k}" aria-pressed="${S.discAll ? 'true' : 'false'}" title="${esc(t('pl_disc_all'))}">${S.discAll ? '☑' : '☐'} ${t('pl_disc_all_s')}</button><span class="pl-net"${l.disc > 0 ? '' : ' hidden'}>${t('pl_net')}: <b>${money(l.tot)}</b></span></div>
    <div class="pl-row pl-sess"><label>${t('pl_sess_n')}</label><span class="pl-stepper"><button type="button" data-act="lineSess" data-key="${k}" data-v="-1" aria-label="-">−</button><b>${l.sessions}</b><button type="button" data-act="lineSess" data-key="${k}" data-v="1" aria-label="+">+</button></span></div>
    <div class="pl-hint" id="plh">${hint}</div>${orthoHTML(l)}${pay}</div>`;
}
/* شريط أعلى المعاينة (أول ما يراه الطبيب): خطط علاج جارية لم تُضَف لمعاينة اليوم، مع موعدها وتقدّمها وزر «متابعة العلاج» البارز */
function contBarHTML() {
  const ac = S.account; if (!ac || !ac.key) return '';
  const open = prevItems().filter(i => i.open); if (!open.length) return '';
  const td = localDay(), ap = S.appts || [];
  const items = open.map(i => {
    const a = ap.find(x => nameEq(x.name, ac.key.name) && String(x.birthYear) === String(ac.key.year) && x.treatment === i.tr && String(x.tooth || '') === String(i.th || ''));
    return { i, a, d: a ? dayDiff(a.date, td) : null };
  }).sort((x, y) => (x.d == null) - (y.d == null) || (x.d || 0) - (y.d || 0));   // الأقرب موعداً أولاً
  const due = items.some(x => x.d != null && x.d <= 0);   // موعد اليوم أو فائت: وصل موعد المتابعة
  const rows = items.map(({ i, a, d }) => {
    let when = '';
    if (a) { const st = d < 0 ? t('ap_late', { n: -d }) : d === 0 ? t('ap_today') : t('ap_in', { n: d }), cls = d < 0 ? 'late' : d === 0 ? 'today' : 'soon'; when = `<span class="appt-chip ${cls}">${st}</span> <span dir="ltr">📅 ${esc(ymdS(a.date))}</span>`; }
    const done = Math.max(0, i.next - 1), pct = i.sessions ? Math.min(100, Math.round(done / i.sessions * 100)) : 0;
    return `<div class="cont-row"><div class="cont-info"><div class="cont-tr">${plBadge(i.th, i.tr)}<span class="pl-badge cont">${t('pl_next_session', { n: i.next, m: i.sessions })}</span></div>
      ${when ? `<div class="cont-when">${when}</div>` : ''}<div class="cont-prog" aria-hidden="true"><i style="width:${pct}%"></i></div>${i.rem > 0 ? `<div class="cont-rem">${t('rem_l')} <b>${money(i.rem)}</b></div>` : ''}</div>
      <button type="button" class="btn-action cont-go" data-act="planGo" data-id="${esc(i.id)}">${t('cont_btn')}</button></div>`;
  }).join('');
  return `<div class="cont-bar${due ? ' due' : ''}"><div class="cont-h">${t('cont_title')}</div>${rows}</div>`;
}
function contBarUpdate() { const b = $('#contBar'); if (!b) return; const h = contBarHTML(); if (b._h !== h) { b._h = h; b.innerHTML = h; } }
function prevHTML(i) {
  const id = esc(i.id), title = plBadge(i.th, i.tr) + (i.open ? `<span class="pl-badge cont">${t('pl_next_session', { n: i.next, m: i.sessions })}</span>` : '');
  return `<div class="pl-line pl-prev" data-id="${id}"><div class="pl-head">${title}</div>
    <div class="pl-info">${t('paid_l')} <b>${money(i.paid)}</b> / ${money(i.tot)} · ${t('rem_l')} <b class="pl-rem" style="color:var(--danger-soft,#e8607a)">${money(i.rem)}</b></div>
    ${i.rem > 0 ? `<div class="pl-row"><label>💵 ${t('pl_pay_now')}</label><input type="number" min="0" step="any" inputmode="decimal" placeholder="0" value="${esc(i.payStr)}" data-input="dpay" data-id="${id}"><span class="pl-quick"><button type="button" data-act="dpayAll" data-id="${id}">${t('pl_all')}</button></span></div>` : ''}
    ${i.open ? `<div class="pl-acts"><button type="button" class="btn-action btn-green" data-act="planGo" data-id="${id}">${t('pl_go')}</button><button type="button" class="btn-action btn-red" data-act="planClose" data-id="${id}">${t('pl_close')}</button></div>` : ''}</div>`;
}
function sumHTML(m) {
  const ln = (l, v, cls) => `<div class="rc-row${cls ? ' ' + cls : ''}"><span>${l}</span><b>${v}</b></div>`;
  return (m.due > 0 ? ln(t('pl_sum_today'), money(m.due)) : '') + (m.pay > 0 ? ln(t('pl_sum_paid'), money(m.pay)) + (m.w > 0 ? ln('🏺 ' + t('pl_sum_wal'), '− ' + money(m.w), 'rc-w') + ln('💵 ' + t('pl_sum_cash'), money(m.cash)) : '') : '')
    + ln(t('pl_sum_after'), money(m.after), (m.after > 0 ? 'rc-bad' : 'rc-ok') + ' rc-total') + (S.account && wBal() > 0 ? ln(t('wal_after'), money(r2c(wBal() - m.w)), 'rc-note') : '');
}
function planBoxInner() {
  const m = moneyTotals(), ac = S.account;
  const wal = ac ? `<div class="wallet-box"><div class="acct-head"><strong>🏺 ${t('wal_title')}</strong><span>${t('wal_bal')} <b>${money(wBal())}</b></span></div>
    ${wBal() > 0 ? `<label class="acct-follow"><input type="checkbox" data-act="useWal" ${S.useWal ? 'checked' : ''} style="width:auto"> ${t('wal_chk')} <b id="walLine">${S.useWal && m.w > 0 ? '− ' + money(m.w) : ''}</b></label>` : ''}
    ${wBal() > 0 && S.useWal ? `<div class="pl-row wal-amt"><label>🏺 ${t('wal_amt_l')}</label><input type="number" min="0" max="${wBal()}" step="any" inputmode="decimal" placeholder="${esc(String(m.w))}" value="${S.walAmt == null ? '' : esc(String(S.walAmt))}" data-input="walamt"><span class="pl-quick"><button type="button" data-act="walFull">${t('wal_full')}</button></span></div>` : ''}
    <button type="button" class="btn-action btn-green" data-act="walDeposit" data-name="${esc(ac.key.name)}" data-year="${ac.key.year}" data-ctx="room">${t('wal_dep')}</button></div>` : '';
  const sp = m.ls.length ? `<div class="pl-sesspay"><div class="pl-row"><label>💵 ${t('pl_pay_session')}</label><input type="number" min="0" step="any" inputmode="decimal" placeholder="0" value="${esc(String(m.ls.amt))}" data-input="spay"><span class="pl-quick"><button type="button" data-act="spayQuick" data-v="all">${t('pl_all')}</button><button type="button" data-act="spayQuick" data-v="sugg">${t('pl_suggest')}</button><button type="button" data-act="spayQuick" data-v="zero">${t('pl_zero')}</button></span></div><div class="pl-hint" id="spayHint"></div></div>` : '';
  return `<div class="plan-box"><div class="acct-head"><strong>🦷 ${t('pl_title')}</strong></div>${m.ls.length ? m.ls.map(lineHTML).join('') : `<div class="hint" style="padding:6px 0">${t('pl_none')}</div>`}</div>
    ${m.ps.length ? `<div class="acct-box"><div class="acct-head"><strong>${t('pl_prev_title')}</strong>${ac && ac.balance > 0 ? `<span class="acct-debt">${t('acct_prev')} <b>${money(ac.balance)}</b></span>` : ''}</div>${m.ps.map(prevHTML).join('')}</div>` : ''}
    ${wal}<div id="moneySum" class="money-sum">${sumHTML(m)}</div>${sp}`;
}
const moneyHTML = () => `<div id="planBox">${planBoxInner()}</div>`;

/* ===== موعد حصة لعلاج آخر (اختياري): مثلاً استشارة اليوم + موعد قلع. لا يرتبط بخطة ===== */
const nx = () => S.nx || (S.nx = { tr: '', th: '', gap: null });
const nxDays = () => { const n = nx(); return n.gap != null ? n.gap : gapOf(n.tr); };
function nxDateHTML() {
  const n = nx(); if (!n.tr) return '';
  const g = nxDays(), d = new Date(Date.parse(localDay() + 'T00:00:00Z') + g * 864e5), iso = d.toISOString().slice(0, 10), wd = d.toLocaleDateString(locale(), { weekday: 'long', timeZone: 'UTC' });
  return `${esc(wd)} · <span dir="ltr">${ymdS(iso)}</span> <small>${g === 0 ? t('ap_today') : t('ap_in', { n: g })}</small>`;
}
function nxHTML() {
  const n = nx(), on = !!n.tr;
  return `<div class="nx-box" id="nxBox"><div class="acct-head"><strong>📅 ${t('nx_title')}</strong></div><div class="hint">${t('nx_hint')}</div>
    <div class="nx-row"><select data-input="nxTr" aria-label="${esc(t('nx_title'))}"><option value="">${t('nx_none')}</option>${treatList().map(v => `<option value="${esc(v)}"${n.tr === v ? ' selected' : ''}>${esc(treatLabel(v))}</option>`).join('')}</select>
      <input type="text" inputmode="numeric" maxlength="20" autocomplete="off" data-input="nxTh" placeholder="${esc(t('nx_tooth_ph'))}" value="${esc(n.th)}"${on ? '' : ' hidden'}>
      <span class="pl-stepper"${on ? '' : ' hidden'}><button type="button" data-act="nxGap" data-v="-1" aria-label="-">−</button><b id="nxGapV">${nxDays()}</b><button type="button" data-act="nxGap" data-v="1" aria-label="+">+</button></span></div>
    <div class="nx-date" id="nxDate">${nxDateHTML()}</div></div>`;
}
function nxUpdate() {
  const b = $('#nxBox'); if (!b) return; const n = nx(), on = !!n.tr;
  const sel = $('[data-input=nxTr]', b); if (sel && sel.value !== n.tr) sel.value = n.tr;
  const th = $('[data-input=nxTh]', b); if (th) { th.hidden = !on; if (th !== document.activeElement && th.value !== n.th) th.value = n.th; }
  const st = $('.pl-stepper', b); if (st) st.hidden = !on;
  const gv = $('#nxGapV', b); if (gv) gv.textContent = String(nxDays());
  const d = $('#nxDate', b); if (d) d.innerHTML = nxDateHTML();
}
const nxBody = () => { const n = nx(); return n.tr ? [{ treatment: n.tr, tooth: n.th.trim().slice(0, 20), gap: nxDays() }] : []; };
const nxSummaryHTML = () => { const n = nx(); return n.tr ? `<div class="fs-sec">📅 ${t('pl_next_appt')}</div><div class="fs-item"><div class="fs-it-h"><b>${esc(treatLabel(n.tr))}${n.th.trim() ? ' · ' + esc(n.th.trim()) : ''}</b></div><div class="hint">${nxDateHTML()}</div></div>` : ''; };
/* تحديث الأرقام فقط (أثناء الكتابة) دون إعادة بناء الحقول فلا يضيع التركيز */
function moneyUpdate() {
  const m = moneyTotals(), act = document.activeElement;
  $$('#planBox .pl-line[data-key]').forEach(row => { const l = m.ls.find(x => x.key === row.dataset.key); if (!l) return; const pn = $('.pl-paynow', row); if (pn) pn.textContent = money(l.pay); const lf = $('.pl-left', row); if (lf) { lf.textContent = money(l.left); lf.style.color = l.left > 0 ? 'var(--danger-soft,#e8607a)' : 'var(--success,#2e9e6b)'; } const h = $('.pl-hint', row); if (h && !l.cont) h.textContent = sessHint(l); const nt = $('.pl-net', row); if (nt) { nt.hidden = !(l.disc > 0); nt.innerHTML = t('pl_net') + ': <b>' + money(l.tot) + '</b>'; } const di = $('[data-input=ldisc]', row); if (di && di !== act && !l.cont) di.value = l.dval; const nd = $('.pl-nd', row); if (nd && l.hasNext) nd.innerHTML = nextTxt(l); });
  const si = $('[data-input=spay]'); if (si && si !== act && S.sessPay == null) si.value = String(m.ls.amt); const sh = $('#spayHint'); if (sh) sh.textContent = m.ls.excess > 0 ? t('pl_excess', { a: money(m.ls.excess) }) : t('pl_spay_hint', { a: money(m.ls.sugg) });
  const sm = $('#moneySum'); if (sm) sm.innerHTML = sumHTML(m); const wl = $('#walLine'); if (wl) wl.textContent = S.useWal && m.w > 0 ? '− ' + money(m.w) : '';
}
function recalc() { const b = $('#planBox'); if (!b) return; contBarUpdate(); ptUpdate(); if (b.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return moneyUpdate(); b.innerHTML = planBoxInner(); moneyUpdate(); }
/* مفاتيح بنود محذوفة يدوياً تعود إن اختار الطبيب السن أو العلاج من جديد */
const unRemove = (th, tr) => { for (const k of [...S.removed]) { const [a, b] = k.split('|'); if ((th && a === th) || (tr && b === tr)) S.removed.delete(k); } };
/* ملفات المريض السابقة (صور/أشعة زيارات سابقة): تظهر أعلى المعاينة ليطّلع عليها الطبيب قبل أي إجراء */
function ptFilesHTML(a) {
  const f = S.ptFiles; if (!a || !f || f.pid !== a.id || !(f.items.length || (f.notes || []).length)) return '';
  const n = f.items.reduce((x, r) => x + r.images.length, 0);
  const nb = (f.notes || []).length ? `<div class="pf-box pf-notes"><div class="pf-h">📝 ${t('pn_title')} <span class="count-badge">${f.notes.length}</span></div><div class="pf-sub">${t('pn_sub')}</div>${f.notes.map(r => `<div class="pf-g"><div class="pf-d">${esc(r.label)}</div><div class="pn-t">${esc(r.text)}</div></div>`).join('')}</div>` : '';
  if (!f.items.length) return nb;
  return nb + `<div class="pf-box"><div class="pf-h">📎 ${t('pf_title')} <span class="count-badge">${n}</span></div><div class="pf-sub">${t('pf_sub')}</div>${f.items.map(r => `<div class="pf-g"><div class="pf-d">${esc(r.label)}</div><div class="pf-row">${r.images.map(i => `<div class="pf-th"><img data-rec="${esc(r.id)}" data-img="${esc(i)}" data-act="lightbox" alt=""></div>`).join('')}</div></div>`).join('')}</div>`;
}
async function loadPtFiles(a) {
  try {
    const r = await api('GET', '/api/history?name=' + encodeURIComponent(a.name) + '&year=' + encodeURIComponent(a.birthYear));
    if (!S.me || $('#consultationArea').dataset.pid !== a.id) return;
    const nm = x => (x.lines && x.lines.length ? x.lines.map(l => l.treatment).join(' + ') : (x.treatments ? x.treatments.join(' + ') : x.treatment || ''));
    const rs = (r.records || []).slice().sort((p, q) => (q.finishedAt || 0) - (p.finishedAt || 0));
    const lab = x => ymd(x.finishedAt) + (nm(x) ? ' · ' + nm(x) : '');
    S.ptFiles = { pid: a.id, notes: rs.filter(x => (x.notes || '').trim()).map(x => ({ label: lab(x), text: x.notes.trim() })), items: (r.records || []).filter(x => x.images && x.images.length).sort((p, q) => (q.finishedAt || 0) - (p.finishedAt || 0)).map(x => ({ id: x.id, images: x.images, label: ymd(x.finishedAt) + (nm(x) ? ' · ' + nm(x) : '') })) };
    const box = $('#ptFiles'); if (box) { box.innerHTML = ptFilesHTML(a); hydrate(box); }
  } catch (e) {}
}
async function loadAccount(a) {
  try { const r = await api('GET', `/api/account?name=${encodeURIComponent(a.name)}&year=${a.birthYear}`); if (!S.me || $('#consultationArea').dataset.pid !== a.id) return; r.key = { name: a.name, year: a.birthYear }; S.account = r; { const ex = statusFromItems(r.teeth || []); for (const n of [...S.teeth]) { const o = ex.get(n); if (o && o.ext) S.teeth.delete(n); } }   /* سن مقلوع سابقاً (جاء من تسجيل المريض) لا يبقى محدداً في المعاينة */
    recalc(); const c = $('#consultationArea'); c.dataset.sig = ''; renderAll(); } catch (e) {}
}
/* ===== مخطط الأسنان (FDI) ===== */
const TEETH = { adult: { up: [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28], lo: [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38] }, child: { up: [55,54,53,52,51,61,62,63,64,65], lo: [85,84,83,82,81,71,72,73,74,75] } };
const ALL_TEETH = new Set([].concat(...Object.values(TEETH).map(x => x.up.concat(x.lo))).map(String));
S.teeth = new Set(); S.teethSet = 'adult'; moneyReset();
/* مريض جاء من مواعيده: يُبقي لكل موعد علاجه وسنّه فقط (يحذف التركيبات الزائدة علاج×سن) */
function apptLines(a) {
  const per = new Map(); for (const i of a.appt) { const th = String(i.tooth || '').match(/\d{2}/g) || []; if (!per.has(i.treatment)) per.set(i.treatment, new Set()); th.forEach(x => per.get(i.treatment).add(x)); }
  for (const [tr, set] of per) { if (!set.size || flatOf(tr)) continue; for (const th of S.teeth) if (!set.has(th)) S.removed.add(lineKey(th, tr)); }
}
function teethInit(a) { S.teeth = new Set(String(a.tooth || '').match(/\d{2}/g) ? String(a.tooth).match(/\d{2}/g).filter(x => ALL_TEETH.has(x)) : []); S.teethSet = [...S.teeth].some(x => +x >= 51 && +x <= 85) && ![...S.teeth].some(x => +x <= 48) ? 'child' : (a.age <= 5 ? 'child' : 'adult'); }
function teethHTML() {
  if (!DENT()) return '';
  const set = TEETH[S.teethSet], st = statusFromItems((S.account && S.account.teeth) || []), row = arr => arr.map(n => { const o = st.get(String(n)), lk = o && o.ext && !S.teeth.has(String(n)); return `<button type="button" class="tooth-btn${S.teeth.has(String(n)) ? ' on' : ''}${lk ? ' locked' : ''}${n % 10 >= 6 && S.teethSet === 'adult' ? ' molar' : ''}${toothCls(o)}"${o ? ` title="${esc(o.label)}"` : ''}${toothSty(o)}${lk ? ' aria-disabled="true"' : ''} data-act="tooth" data-n="${n}">${n}</button>`; }).join('');
  const half = arr => `<div class="arch-half">${row(arr.slice(0, arr.length / 2))}</div><div class="arch-half">${row(arr.slice(arr.length / 2))}</div>`;
  return `<div class="teeth-box"><div class="teeth-head"><label>${t('teeth_title')}</label><div class="teeth-switch"><button type="button" data-act="teethSet" data-v="adult" class="${S.teethSet === 'adult' ? 'on' : ''}">${t('teeth_perm')}</button><button type="button" data-act="teethSet" data-v="child" class="${S.teethSet === 'child' ? 'on' : ''}">${t('teeth_prim')}</button></div></div>
    <div class="teeth-chart"><div class="teeth-lbl"><span>${t('teeth_ur')}</span><span>${t('teeth_ul')}</span></div><div class="arch">${half(set.up)}</div><div class="arch-sep"></div><div class="arch">${half(set.lo)}</div><div class="teeth-lbl"><span>${t('teeth_lr')}</span><span>${t('teeth_ll')}</span></div></div>
    ${colLegend(st)}<div class="teeth-sum"><span id="teethSum">${teethSumText()}</span><button type="button" class="btn-action btn-red" data-act="teethClear">${t('teeth_clear')}</button></div></div>`;
}
const teethSumText = () => S.teeth.size ? t('teeth_sel') + ' ' + [...S.teeth].sort().map(x => `<b>${x}</b>`).join(' · ') : t('teeth_none');
function renderSkip() {
  const m = $('#skipQueueModal'), r = S.skipRequests[0];
  if (!r) { m.classList.remove('active'); S.shownSkip = ''; return; }
  $('#skipQueueMessage').textContent = t('skip_msg', { a: r.name, b: r.firstName });
  m.dataset.pid = r.id;
  if (S.shownSkip !== r.id) { S.shownSkip = r.id; chime('skip'); sysNotify(t('skip_title'), t('skip_msg', { a: r.name, b: r.firstName })); }
  m.classList.add('active');
}
setInterval(() => $$('[data-wait]').forEach(el => { el.textContent = waitText(+el.dataset.wait); }), 30000);

/* صور محمّلة بالتوثيق وتُخزَّن مؤقتاً كـ blob */
const blobCache = new Map();
function imgBlobUrl(rec, img) {
  const k = rec + '/' + img;
  if (!blobCache.has(k)) blobCache.set(k, api('GET', `/api/records/${rec}/images/${img}`, undefined, { blob: true }).then(b => URL.createObjectURL(b)).catch(e => { blobCache.delete(k); throw e; }));
  return blobCache.get(k);
}
function hydrate(root) { $$('img[data-rec]', root).forEach(el => { if (!el.src) imgBlobUrl(el.dataset.rec, el.dataset.img).then(u => { el.src = u; }).catch(() => {}); }); }

/* ===================== نماذج المرضى ===================== */
function fieldsHTML(pre) {
  const opts = REASONS.map(r => `<option value="${esc(r[0])}">${esc(settings.lang === 'en' ? r[1] : r[0])}</option>`).join('');
  return `<div class="form-group" style="position:relative"><label>${t('lbl_name')}</label><input type="text" id="${pre}Name" maxlength="80" required${pre === 'pe' ? '' : ` autocomplete="off" data-suggest="${pre}"`}><ul class="suggest-box" id="${pre}Sug" hidden></ul></div>
    <div style="display:flex;gap:12px"><div class="form-group" style="flex:1"><label>${t('lbl_birth')}</label><input type="number" id="${pre}Year" min="1900" max="${YEAR}" placeholder="1990" data-input="age" data-pre="${pre}" required><div id="${pre}Age" style="font-size:12px;color:var(--warning-warm);font-weight:600;margin-top:3px">${t('age_none')}</div></div>
    <div class="form-group" style="flex:1"><label>${t('lbl_gender')}</label><select id="${pre}Gender"><option value="ذكر">${t('male')}</option><option value="أنثى">${t('female')}</option></select></div></div>
    <div style="display:flex;gap:12px"><div class="form-group" style="flex:1"><label>${t('lbl_reason')}</label><select id="${pre}Reason">${opts}</select></div>
    <div class="form-group dental-only" style="flex:1"><label>${t('lbl_tooth')}</label><input type="text" id="${pre}Tooth" maxlength="20" placeholder="16"></div></div>
    <div class="form-group"><label>${t('lbl_phone')}</label><input type="tel" id="${pre}Phone" maxlength="25" placeholder="05xxxxxxxx"></div>`;
}
function renderPatientForms() {
  $$('form[data-form=addPatient]').forEach(f => { const keep = {}; $$('input,select', f).forEach(i => { keep[i.id] = i.value; }); $('.fields', f).innerHTML = fieldsHTML(f.dataset.pre); $$('input,select', f).forEach(i => { if (keep[i.id]) i.value = keep[i.id]; if (i.tagName === 'SELECT' && i.selectedIndex < 0) i.selectedIndex = 0; }); });
  const ef = $('#editFields'); const keep = {}; $$('input,select', ef).forEach(i => { keep[i.id] = i.value; }); ef.innerHTML = fieldsHTML('pe'); $$('input,select', ef).forEach(i => { if (keep[i.id]) i.value = keep[i.id]; if (i.tagName === 'SELECT' && i.selectedIndex < 0) i.selectedIndex = 0; });
}
/* اقتراحات المرضى السابقين: عند الاختيار تُملأ سنة الميلاد والجنس والهاتف */
const sugTimers = {}, sugData = {};
function hideSug(pre) { const b = $('#' + pre + 'Sug'); if (b) { b.hidden = true; b.innerHTML = ''; } }
document.addEventListener('input', e => {
  const el = e.target, pre = el.dataset && el.dataset.suggest; if (!pre) return;
  clearTimeout(sugTimers[pre]);
  const q = el.value.trim(); if (q.length < 2) return hideSug(pre);
  sugTimers[pre] = setTimeout(async () => {
    try {
      const r = await api('GET', '/api/suggest?q=' + encodeURIComponent(q)); if (el.value.trim() !== q) return;
      sugData[pre] = r; const b = $('#' + pre + 'Sug'); if (!b) return;
      b.innerHTML = r.map((x, i) => `<li data-sug="${i}" data-pre="${pre}"><strong>${esc(x.name)}</strong> ${vcB(x.vc)}<span>${x.birthYear}${x.phone ? ' · ' + esc(x.phone) : ''}</span></li>`).join(''); b.hidden = !r.length;
    } catch (x) { hideSug(pre); }
  }, 200);
});
document.addEventListener('mousedown', e => {
  const li = e.target.closest('li[data-sug]');
  if (!li) { if (!e.target.closest('.suggest-box')) $$('.suggest-box').forEach(b => { b.hidden = true; }); return; }
  e.preventDefault();
  const pre = li.dataset.pre, x = (sugData[pre] || [])[+li.dataset.sug]; if (!x) return;
  $('#' + pre + 'Name').value = x.name; $('#' + pre + 'Year').value = x.birthYear; $('#' + pre + 'Gender').value = x.gender === 'أنثى' ? 'أنثى' : 'ذكر'; $('#' + pre + 'Phone').value = x.phone || '';
  updateAge(pre); hideSug(pre);
});
function updateAge(pre) { const v = parseInt($('#' + pre + 'Year').value); $('#' + pre + 'Age').textContent = v >= 1900 && v <= YEAR ? t('age_fmt', { n: YEAR - v }) : t('age_none'); }
function readPatient(pre) {
  const name = $('#' + pre + 'Name').value.trim(), y = parseInt($('#' + pre + 'Year').value);
  if (!name || !(y >= 1900 && y <= YEAR)) { toast(t('bad_year', { y: YEAR }), 'warning'); return null; }
  return { name, birthYear: y, gender: $('#' + pre + 'Gender').value, reason: $('#' + pre + 'Reason').value, tooth: $('#' + pre + 'Tooth').value.trim(), phone: $('#' + pre + 'Phone').value.trim() };
}

/* ===================== QR ===================== */
function publicBase() { return (S.me && S.me.publicUrl) || location.origin; }
const ticketUrl = p => publicBase() + '/t/' + p.ticket;
function isLocalHost() { return /^(localhost|127\.|\[?::1|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|.*\.local$)/.test(new URL(publicBase()).hostname); }
function showQr(id) {
  const p = S.patients.find(x => x.id === id); if (!p) return;
  S.qrPid = id; const url = ticketUrl(p);
  $('#qrTitle').textContent = t('qr_title', { n: '#' + p.ticketNo, name: p.name });
  $('#qrBox').innerHTML = QR.svg(url); $('#qrLink').textContent = url;
  $('#qrWarn').style.display = isLocalHost() ? 'block' : 'none';
  $('#qrShareBtn').style.display = navigator.share ? '' : 'none';
  openModal('qrModal');
}
function showBookQr() {
  S.qrPid = 'book'; const url = bookLink();
  $('#qrTitle').textContent = t('bk_qr_title'); $('#qrBox').innerHTML = QR.svg(url); $('#qrLink').textContent = url;
  $('#qrWarn').style.display = /^(localhost|127\.|\[?::1|10\.|192\.168\.|.*\.local$)/.test(location.hostname) ? 'block' : 'none';
  $('#qrShareBtn').style.display = navigator.share ? '' : 'none'; openModal('qrModal');
}
function printQr() {
  if (S.qrPid === 'book') { $('#printSlip').innerHTML = `<h2>${esc(S.me.clinicName)}</h2><div class="qr">${QR.svg(bookLink())}</div><p><strong>${t('bk_qr_slip')}</strong></p>`; window.print(); return; }
  const p = S.patients.find(x => x.id === S.qrPid); if (!p) return;
  $('#printSlip').innerHTML = `<h2>${esc(S.me.clinicName)}</h2><div class="no">${p.ticketNo}</div><div class="qr">${QR.svg(ticketUrl(p))}</div><p><strong>${t('slip_title')}</strong></p><p>${t('slip_sub')}</p>`;
  window.print();
}
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); } catch (e) { const ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) {} ta.remove(); }
  toast(t('t_copied'), 'success');
}

/* ===================== الصور والكاميرا ===================== */
/* جودة عالية: حتى 2560px وجودة 0.92؛ إن تجاوز الملف حدّ الخادم (4MB) نخفّض الجودة ثم الأبعاد تدريجياً */
async function toJpegBlob(src, w, h) {
  const LIMIT = 3.8e6; let k = Math.min(1, 2560 / Math.max(w, h)), q = 0.92, blob = null;
  for (let i = 0; i < 8; i++) {
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height);
    blob = await new Promise(res => c.toBlob(res, 'image/jpeg', q)); if (!blob || blob.size <= LIMIT) break;
    if (q > 0.84) q = 0.84; else { k *= 0.85; q = 0.88; }
  }
  return blob;
}
async function fileToBitmap(f) {
  try { return await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch (e) {}
  return new Promise((res, rej) => { const i = new Image(), u = URL.createObjectURL(f); i.onload = () => { res(i); }; i.onerror = rej; i.src = u; });
}
async function uploadBlob(pid, blob) { await api('POST', `/api/patients/${pid}/images`, undefined, { raw: blob }); }
let camStream = null;
async function openCamera(pid) {
  S.activePid = pid;
  try {
    camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    $('#cameraVideo').srcObject = camStream; openModal('cameraLiveModal');
  } catch (e) { pickFile(pid); }
}
function closeCamera() { if (camStream) { camStream.getTracks().forEach(x => x.stop()); camStream = null; } $('#cameraLiveModal').classList.remove('active'); }
async function snap() {
  const v = $('#cameraVideo'); if (!camStream || !v.videoWidth) return toast(t('cam_not_ready'), 'warning');
  const blob = await toJpegBlob(v, v.videoWidth, v.videoHeight), pid = S.activePid; closeCamera();
  await run(async () => { await uploadBlob(pid, blob); await refresh(); toast(t('t_img_ok'), 'success'); });
}
function pickFile(pid) { S.activePid = pid; const i = $('#globalImageInput'); i.value = ''; i.click(); }
$('#globalImageInput').addEventListener('change', async ev => {
  const files = Array.from(ev.target.files || []), pid = S.activePid; if (!files.length || !pid) return;
  let ok = 0;
  for (const f of files) { try { const bm = await fileToBitmap(f); await uploadBlob(pid, await toJpegBlob(bm, bm.width, bm.height)); ok++; } catch (e) { if (e.code === 'limit') { toast(errMsg(e), 'warning'); break; } } }
  await refresh(); if (ok) toast(t('t_img_ok'), 'success'); if (ok < files.length) toast(t('t_img_fail'), 'warning');
});

/* ===================== الأرشيف والممرضات ===================== */
function archiveParams(off) {
  const q = new URLSearchParams({ name: $('#aName').value, year: $('#aYear').value, gender: $('#aGender').value, tooth: $('#aTooth').value, treatment: $('#aTreat').value, money: $('#aMoney').value, reg: $('#aReg').value, from: $('#aFrom').value, to: $('#aTo').value, tz: new Date().getTimezoneOffset(), offset: off, limit: 30 });
  return q.toString();
}
let archTimer, archSeq = 0;
/* قائمة الممرضات في فلتر «من سجّل المريض» (من أسماء من سجّلن فعلاً في الأرشيف) */
function fillRegNames(names) {
  const sel = $('#aReg'); if (!sel || !Array.isArray(names)) return;
  const key = names.join('|'); if (sel.dataset.names === key) return; sel.dataset.names = key;
  const keep = sel.value; sel.querySelectorAll('option[data-n]').forEach(o => o.remove());
  const after = sel.querySelector('option[value="nurse"]');
  names.slice().reverse().forEach(n => { const o = document.createElement('option'); o.value = 'nurse:' + n; o.dataset.n = '1'; o.textContent = '   ↳ ' + n; after.after(o); });
  sel.value = [...sel.options].some(o => o.value === keep) ? keep : '';
}
function protectUI() { const b = $('#protBtn'); if (b && S.me) { b.textContent = (S.me.protect ? '🔒 ' : '🔓 ') + t(S.me.protect ? 'prot_on' : 'prot_off'); b.classList.toggle('btn-green', !!S.me.protect); } }
function loadArchive(reset = true) {
  clearTimeout(archTimer);
  archTimer = setTimeout(async () => {
    const seq = ++archSeq, off = reset ? 0 : S.archive.items.length;
    const r = await run(() => api('GET', '/api/archive?' + archiveParams(off))); if (!r || seq !== archSeq) return;
    fillRegNames(r.regNames); S.archive = { total: r.total, walSum: r.walSum, sum: r.sum, paidSum: r.paidSum, debt: r.debt, items: reset ? r.items : S.archive.items.concat(r.items) }; renderArchive();
  }, reset ? 250 : 0);
}
/* سجل واحد لكل خطة متعددة الحصص: معلومات المريض مرة واحدة ثم كل حصة في كتلة مستقلة (الأقدم أولاً) */
const archFind = id => { for (const a of S.archive.items) { if (a.id === id) return a; const m = (a.grp || []).find(z => z.id === id); if (m) return m; } return null; };
function archCardG(a) {
  const g = a.grp.slice().reverse(), sPaid = g.reduce((x, m) => x + (m.sessPaid || 0), 0), rem = g.reduce((x, m) => x + (m.remaining || 0), 0), due = sPaid + rem;
  
  const blk = (m, i) => `<div class="sess-blk" style="border-top:${i ? '1px dashed var(--border,#ccc)' : '0'};padding-top:${i ? '8px' : '0'};margin-top:${i ? '8px' : '0'}">${i ? `<div data-act="togSess" style="cursor:pointer;font-size:12px;color:var(--text-secondary);margin-bottom:4px">▾ ${ymdHM(m.finishedAt)} · ${esc(m.treatment || '')}</div>` : ''}<div class="sess-body"${i ? ' hidden' : ''}>
    <div style="display:flex;gap:8px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="min-width:0">${m.n ? `<span class="badge">${t('hist_visit_n', { n: m.n })}</span> ` : ''}${lineBadges(m, 'badge')}${m.remaining > 0 ? ` <span class="badge" style="background:color-mix(in srgb,var(--danger-soft,#e8607a) 20%,transparent);color:var(--danger-soft,#e8607a)">${t('rem_l')} ${money(m.remaining)}</span>` : ''}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${m.remaining > 0 ? `<button type="button" class="btn-action btn-green" data-act="addPayment" data-id="${m.id}" data-rem="${m.remaining}" data-wallet="${m.wallet || 0}">${t('add_pay')}</button>` : ''}<button type="button" class="btn-action btn-yellow" data-act="editArchive" data-id="${m.id}">${t('edit')}</button><button type="button" class="btn-action btn-red" data-act="delArchive" data-id="${m.id}">${t('del')}</button></div></div>
    ${regTag(m)}${m.notes ? `<div class="note-line">${t('notes_l')} ${esc(m.notes)}</div>` : ''}${window.rxRecHTML ? rxRecHTML(m, m, true) : ''}
    ${m.images.length ? `<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${m.images.map(im => `<img data-rec="${m.id}" data-img="${im}" data-act="lightbox" style="width:42px;height:42px;border-radius:8px;object-fit:cover;cursor:pointer;background:var(--surface-sunk)" alt="">`).join('')}</div>` : ''}
    ${m.sessPays && m.sessPays.length ? `<div class="note-line" style="margin-top:6px">💰 ${t('sess_paid')} <b>${money(m.sessPaid)}</b></div><div style="margin-top:4px">${payChips(m.sessPays, m.id)}</div>` : ''}
    <div style="font-size:12px;color:var(--text-secondary);margin-top:6px">${t('date_l')} ${ymdHM(m.finishedAt)} · ${t('wait_s')} ${fmtMin(m.waitMin)} · <b style="color:var(--primary-sage)">⏱ ${t('dur_l')} ${fmtMin(m.durationMin)}</b></div></div></div>`;
  return `<li class="patient-card${rem > 0 || a.patDebt > 0 ? ' has-debt' : a.wallet > 0 ? ' has-wallet' : ''}" style="align-items:flex-start" data-act="patHistory" data-name="${esc(a.name)}" data-year="${a.birthYear}"><div style="min-width:0;flex:1"><strong style="font-size:15px">${esc(a.name)}</strong> ${vcB(a.vc, a.ap)} <span class="badge">${t('hist_visit_n', { n: g.length })}</span>${due > 0 ? ` <span class="badge" style="background:color-mix(in srgb,var(--orange) 18%,transparent);color:var(--orange)">${t('due_l')} ${money(due)}</span>` : ''}${a.patDebt > 0 ? ` <span class="badge debt-badge">${t('pat_debt')} ${money(a.patDebt)}</span>` : ''}${rem > 0 ? ` <span class="badge" style="background:color-mix(in srgb,var(--danger-soft,#e8607a) 20%,transparent);color:var(--danger-soft,#e8607a)">${t('rem_l')} ${money(rem)}</span>` : (due > 0 ? ` <span class="badge" style="background:color-mix(in srgb,#2e9e6b 18%,transparent);color:#2e9e6b">${t('paid_full')}</span>` : '')}${a.wallet > 0 ? ` <span class="badge" style="background:color-mix(in srgb,#3b82c4 18%,transparent);color:#3b82c4">${t('wal_bal_b')} ${money(a.wallet)}</span>` : ''}
    <div style="font-size:12px;color:var(--text-secondary);margin:4px 0 8px">${t('sex')}: <strong>${esc(genderL(a.gender))}</strong> | ${t('birth')}: <strong>${a.birthYear}</strong> (${a.age} ${t('years_short')}) | ${t('reason_s')}: ${esc(reasonL(a.reason))} ${DENT() ? ` | ${t('tooth')}: <strong style="color:var(--warning-warm)">${esc(a.tooth || '---')}</strong>` : ''}</div>
    ${DENT() && a.tm && a.tm.length ? `<div class="wl-teeth ar-teeth">${teethMapHTML(a.tm)}</div>` : ''}${g.map(blk).join('')}</div></li>`;
}
function renderArchive() {
  $('#archiveResultCount').textContent = S.archive.total; $('#archiveSum').innerHTML = S.archive.walSum ? `🏺 ${t('money_wal_sum')} <b>${money(S.archive.walSum)}</b>` : (S.archive.sum || S.archive.paidSum) ? `<span title="${esc(t('sum_hint'))}">${t('total_due')} <b>${money(S.archive.sum)}</b> · ${t('total_paid')} <b style="color:var(--success,#2e9e6b)">${money(S.archive.paidSum)}</b>${S.archive.debt ? ` · ${t('total_debt')} <b style="color:var(--danger-soft,#e8607a)">${money(S.archive.debt)}</b>` : ''}</span>` : '';
  const l = $('#archiveList');
  l.innerHTML = S.archive.items.length ? S.archive.items.map(a => a.grp ? archCardG(a) : `<li class="patient-card${a.remaining > 0 || a.patDebt > 0 ? ' has-debt' : a.wallet > 0 ? ' has-wallet' : ''}" style="align-items:flex-start" data-act="patHistory" data-name="${esc(a.name)}" data-year="${a.birthYear}"><div style="min-width:0"><strong style="font-size:15px">${esc(a.name)}</strong> ${vcB(a.vc, a.ap)} ${lineBadges(a, 'badge')}${a.price != null ? ` <span class="badge" style="background:color-mix(in srgb,var(--orange) 18%,transparent);color:var(--orange)">${t('due_l')} ${money(a.price)}</span>` : ''}${a.patDebt > 0 ? ` <span class="badge debt-badge">${t('pat_debt')} ${money(a.patDebt)}</span>` : ''}${a.remaining > 0 ? ` <span class="badge" style="background:color-mix(in srgb,var(--danger-soft,#e8607a) 20%,transparent);color:var(--danger-soft,#e8607a)">${t('rem_l')} ${money(a.remaining)}</span>` : (a.price > 0 ? ` <span class="badge" style="background:color-mix(in srgb,#2e9e6b 18%,transparent);color:#2e9e6b">${t('paid_full')}</span>` : '')}${a.n ? ` <span class="badge">${t('hist_visit_n', { n: a.n })}</span>` : ''}${a.wallet > 0 ? ` <span class="badge" style="background:color-mix(in srgb,#3b82c4 18%,transparent);color:#3b82c4">${t('wal_bal_b')} ${money(a.wallet)}</span>` : ''}${a.followUp ? ` <span class="badge">${t('follow_b')}</span>` : ''}
    <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">${t('sex')}: <strong>${esc(genderL(a.gender))}</strong> | ${t('birth')}: <strong>${a.birthYear}</strong> (${a.age} ${t('years_short')}) | ${t('reason_s')}: ${esc(reasonL(a.reason))} ${DENT() ? ` | ${t('tooth')}: <strong style="color:var(--warning-warm)">${esc(a.tooth || '---')}</strong>` : ''}</div>
    ${regTag(a)}${a.notes ? `<div class="note-line">${t('notes_l')} ${esc(a.notes)}</div>` : ''}${window.rxRecHTML ? rxRecHTML(a, a, true) : ''}
    ${a.images.length ? `<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${a.images.map(i => `<img data-rec="${a.id}" data-img="${i}" data-act="lightbox" style="width:42px;height:42px;border-radius:8px;object-fit:cover;cursor:pointer;background:var(--surface-sunk)" alt="">`).join('')}</div>` : ''}
    ${a.sessPays && a.sessPays.length ? `<div class="note-line" style="margin-top:6px">💰 ${t('sess_paid')} <b>${money(a.sessPaid)}</b></div><div style="margin-top:4px">${payChips(a.sessPays, a.id)}</div>` : ''}
    <div style="font-size:12px;color:var(--text-secondary);margin-top:6px">${t('date_l')} ${ymdHM(a.finishedAt)} · ${t('wait_s')} ${fmtMin(a.waitMin)} · <b style="color:var(--primary-sage)">⏱ ${t('dur_l')} ${fmtMin(a.durationMin)}</b></div></div>
    <div style="display:flex;flex-direction:column;gap:6px">${a.remaining > 0 ? `<button type="button" class="btn-action btn-green" data-act="addPayment" data-id="${a.id}" data-rem="${a.remaining}" data-wallet="${a.wallet || 0}">${t('add_pay')}</button>` : ''}    <button type="button" class="btn-action btn-yellow" data-act="editArchive" data-id="${a.id}">${t('edit')}</button><button type="button" class="btn-action btn-red" data-act="delArchive" data-id="${a.id}">${t('del')}</button></div></li>`).join('')
    : `<li class="patient-card" style="justify-content:center;color:var(--text-muted)">${t('no_results')}</li>`;
  $('#archiveMore').style.display = S.archive.items.length < S.archive.total ? '' : 'none';
  hydrate(l);
}
/* وعاء المريض: إيداع أو استرجاع نقدي ثم تحديث الشاشة المفتوحة */
async function walMove(el, op) {
  const v = await appPrompt(t(op === 'out' ? 'wal_out_q' : 'wal_dep_q'), '', false, true); if (v == null) return;
  const n = parseFloat(String(v).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(',', '.'));
  if (!await run(() => api('POST', '/api/wallet', { name: el.dataset.name, year: el.dataset.year, amount: n, op }))) return;
  toast(t('wal_saved'), 'success');
  if (el.dataset.ctx === 'hist') showHistory(el.dataset.name, el.dataset.year); else { const a = S.patients.find(p => p.status === 'in'); if (a) loadAccount(a); }
}
/* أين دُفعت الدفعة؟ (رقم الحصة التي دُفعت فيها) */
const dShort = v => v ? ymd(v) : '—', tShort = v => v ? new Date(v).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' }) : '';
/* شارات العلاج: لكل بند خطة «سن · علاج (الحصة n/m)»، وللسجلات القديمة أسماء العلاجات */
const lTeeth = l => (l.teeth && l.teeth.length ? l.teeth : (l.tooth ? [l.tooth] : []));   // أسنان البند (بند واحد قد يضم عدة أسنان)
const lineBadges = (x, cls) => (x.lines && x.lines.length ? x.lines.map(l => `<span class="${cls}">${lTeeth(l).length ? esc(lTeeth(l).join(' ')) + ' · ' : ''}${esc(treatLabel(l.treatment))}${l.sessions > 1 ? ` (${l.no}/${l.sessions})` : ''}</span>`) : (x.treatments || [x.treatment]).map(n => `<span class="${cls}">${esc(n)}</span>`)).join(' ');
const payWhere = (p, recId) => p.vid && p.vid === recId ? t('pay_same') : p.vn ? t('pay_in_visit', { n: p.vn, d: dShort(p.vat) }) : t('pay_later');
const payLbl = p => p.m === 'w' ? t('pay_cut_wal') : t('pay_cash');
const payChips = (ps, recId) => `<div class="pay-chips">${ps.map(p => `<span class="pay-chip${p.m === 'w' ? ' w' : ''}"><b class="${p.m === 'w' ? 'wal-tag' : 'cash-tag'}">${payLbl(p)}</b>: <b>${money(p.amt)}</b> · ${dShort(p.t)} ${tShort(p.t)} · ${payWhere(p, recId)}</span>`).join('')}</div>`;

/* ألوان الأسنان: لكل علاج لونان يُضبطان من «الحصص والأسعار»: أثناء العلاج (حصص متبقية) وعند اكتماله.
   الحالة = آخر حصة مسجّلة لكل سن؛ والمقلوع نهائي. */
const NEUTRAL_TR = /استشارة|تبييض|أخرى|consult|whiten|other/i, EXT_TR = /قلع|extract/i;
const defCol = tr => EXT_TR.test(tr) ? { on: true, part: '#d64545', done: '#d64545' } : { on: !NEUTRAL_TR.test(tr), part: '#f2b705', done: '#2e9e6b' };
const colOf = tr => { const e = S.me && S.me.prices && S.me.prices.list && S.me.prices.list[tr]; return (e && e.col) || defCol(tr); };
const inkOn = hex => { const n = parseInt(hex.slice(1), 16), y = ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000; return y > 150 ? '#222' : '#fff'; };
const tcStyle = c => `--tc:${c};--ti:${inkOn(c)}`;
function statusFromItems(items) {
  const st = new Map();
  for (const it of items) {
    const n = String(it.tooth || ''); if (!ALL_TEETH.has(n)) continue; const col = colOf(it.treatment); if (!col.on) continue;
    const o = st.get(n); if (o && o.ext) continue; const full = it.no >= it.sessions;
    st.set(n, { color: full ? col.done : col.part, ext: EXT_TR.test(it.treatment), tr: it.treatment, full, label: it.treatment + (it.sessions > 1 ? ` (${it.no}/${it.sessions})` : '') + (it.at ? ' · ' + new Date(it.at).toLocaleDateString(locale(), { dateStyle: 'medium' }) : '') });
  }
  return st;
}
function teethStatus(records) {
  const items = [];
  records.forEach(x => {
    if (x.lines && x.lines.length) { x.lines.forEach(l => (lTeeth(l).length ? lTeeth(l) : ['']).forEach(tt => items.push({ tooth: tt, treatment: l.treatment, no: l.no || 1, sessions: l.sessions || 1, at: x.finishedAt }))); return; }
    const tl = x.treatments || String(x.treatment || '').split(' + ');
    (x.teeth || []).forEach(n => tl.forEach(tr => items.push({ tooth: String(n), treatment: tr, no: 1, sessions: 1, at: x.finishedAt })));
  });
  const st = statusFromItems(items); st.seen = new Map();   // أسنان زارت فيها المعاينة بعلاج غير ملوَّن (استشارة…) تُعلَّم بإطار متقطع بدل إخفاء المخطط
  for (const it of items) { const n = String(it.tooth || ''); if (ALL_TEETH.has(n) && !st.has(n) && !st.seen.has(n)) st.seen.set(n, it.treatment); }
  return st;
}
const toothCls = (o) => o ? ' tc' : '', toothSty = o => o ? ` style="${tcStyle(o.color)}"` : '';
function colLegend(st) {
  const m = new Map(); for (const o of st.values()) { const k = o.tr + '|' + o.color; if (!m.has(k)) m.set(k, `<span class="col-leg"><i style="background:${o.color}"></i>${esc(treatLabel(o.tr))}${o.full ? '' : ' · ' + t('col_part_l')}</span>`); }
  return m.size ? `<div class="col-legs">${[...m.values()].join('')}</div>` : '';
}
function teethMapHTML(records, always) {
  const st = teethStatus(records), has = set => set.up.concat(set.lo).some(n => st.has(String(n)));
  if (!st.size && !st.seen.size && !always) return '';   // في سجل المريض يظهر المخطط دائماً؛ في بطاقات الانتظار والأرشيف يُخفى إن كان فارغاً
  const btn = n => { const o = st.get(String(n)), sn = !o && st.seen.get(String(n)); return `<span class="tooth-btn ro${n % 10 >= 6 && n < 50 ? ' molar' : ''}${toothCls(o)}${sn ? ' seen' : ''}"${o ? ` title="${esc(o.label)}"` : sn ? ` title="${esc(sn)}"` : ''}${toothSty(o)}>${n}</span>`; };
  const half = arr => `<div class="arch-half">${arr.slice(0, arr.length / 2).map(btn).join('')}</div><div class="arch-half">${arr.slice(arr.length / 2).map(btn).join('')}</div>`;
  const chart = set => `<div class="teeth-chart"><div class="arch">${half(set.up)}</div><div class="arch-sep"></div><div class="arch">${half(set.lo)}</div></div>`;
  return `<div class="hist-teeth"><div class="ht-head"><b>${t('teeth_map')}</b></div>${colLegend(st)}${st.seen.size ? `<div class="col-legs"><span class="col-leg"><i class="seen-i"></i>${t('teeth_seen_l')}</span></div>` : ''}${chart(TEETH.adult)}${has(TEETH.child) ? chart(TEETH.child) : ''}</div>`;
}
/* خطط العلاج متعددة الحصص (والتقويم) في سجل المريض: عدد الحصص، المبالغ، التواريخ، وجدول الأسلاك لكل حصة */
function plansHistHTML(recs, dd) {
  const pm = new Map();
  for (const x of recs) for (const l of x.lines || []) { const o = pm.get(l.plan) || { id: l.plan, tr: l.treatment, th: lTeeth(l).join(' '), sessions: l.sessions, total: 0, ss: [] }; if (l.no === 1) o.total = l.total || 0; o.sessions = Math.max(o.sessions, l.sessions || 1); if (l.paid != null) { o.paid = l.paid; o.rem = l.remaining; o.open = l.open; } o.ss.push({ no: l.no, at: x.finishedAt, rec: x.id, ortho: l.ortho }); pm.set(l.plan, o); }
  const pays = recs.flatMap(x => x.payments || []);
  const cards = [...pm.values()].filter(p => p.sessions > 1 || p.ss.some(z => z.ortho)).map(p => {
    const orth = p.ss.some(z => z.ortho), ss = p.ss.slice().sort((a, b) => a.no - b.no), done = Math.max(...ss.map(z => z.no));
    const paidIn = z => r2c(pays.filter(q => q.pl === p.id && q.vid === z.rec).reduce((a, q) => a + (+q.amt || 0), 0));
    const rows = ss.map(z => { const o = z.ortho || {}; return `<tr><td class="o-n">${z.no}</td><td dir="ltr">${esc(ymd(z.at))}</td><td>${money(paidIn(z))}</td>${orth ? `<td>${wireTxt(o.upPrev, o.up)}</td><td>${wireTxt(o.loPrev, o.lo)}</td><td dir="ltr">${o.next ? esc(ymdS(o.next)) : '—'}</td>${orthoNoteCells(o)}` : ''}</tr>`; }).join('');
    return `<div class="hist-plan"><div class="hp-head"><span class="hi-tbadge">${p.th ? esc(p.th) + ' · ' : ''}${esc(treatLabel(p.tr))}</span><span class="pl-badge cont">${t('hp_sessions', { n: done, m: p.sessions })}</span>${p.open === false && done < p.sessions ? `<span class="pl-badge">${t('hp_closed')}</span>` : ''}</div>
      <div class="hp-sum"><div>${t('pl_total')}<b>${money(p.total)}</b></div><div>${t('paid_l')}<b>${money(p.paid != null ? p.paid : 0)}</b></div><div>${t('rem_l')}<b style="color:var(${p.rem > 0 ? '--danger-soft,#e8607a' : '--success,#2e9e6b'})">${money(p.rem != null ? p.rem : 0)}</b></div></div>
      <div class="ortho"><div class="ortho-scroll"><table><thead><tr><th>#</th><th>${t('ortho_date')}</th><th>${t('hp_paid_in')}</th>${orth ? `<th>${t('ortho_up')}</th><th>${t('ortho_lo')}</th><th>${t('ortho_next')}</th><th>${t('ortho_notes_up')}</th><th>${t('ortho_notes_lo')}</th>` : ''}</tr></thead><tbody>${rows}</tbody></table></div></div></div>`;
  });
  return cards.length ? `<div class="hist-plans"><div class="ht-head"><b>${t('hp_title')}</b></div>${cards.join('')}</div>` : '';
}
/* سجل المريض الكامل: من أول زيارة إلى آخرها */
Object.assign(L.ar, { hv_tab_visits: 'الزيارات', hv_tab_plans: 'خطط العلاج', hv_tab_pays: 'المدفوعات', hv_tab_media: 'الصور والوصفات', hv_debt: 'عليه دين', hv_no_debt: 'لا ديون ✓', hv_no_plans: 'لا توجد علاجات متعددة الحصص لهذا المريض.', hv_no_pays: 'لا توجد دفعات مسجّلة بعد.', hv_no_media: 'لا توجد صور أو وصفات بعد.', hv_c_date: 'التاريخ', hv_c_amt: 'المبلغ', hv_c_for: 'عن علاج', hv_c_how: 'الطريقة' });
Object.assign(L.en, { hv_tab_visits: 'Visits', hv_tab_plans: 'Treatment plans', hv_tab_pays: 'Payments', hv_tab_media: 'Images & prescriptions', hv_debt: 'Owes', hv_no_debt: 'No balance due ✓', hv_no_plans: 'No multi-session treatments for this patient.', hv_no_pays: 'No payments recorded yet.', hv_no_media: 'No images or prescriptions yet.', hv_c_date: 'Date', hv_c_amt: 'Amount', hv_c_for: 'For', hv_c_how: 'Method' });
async function showHistory(name, year) {
  const body = $('#historyBody'); body.innerHTML = `<div class="hint" style="text-align:center;padding:20px">…</div>`; openModal('historyModal');
  const r = await run(() => api('GET', '/api/history?name=' + encodeURIComponent(name) + '&year=' + encodeURIComponent(year)));
  if (!r) { body.innerHTML = `<div class="hint" style="text-align:center;padding:20px">${t('hist_load_fail')}</div>`; return; }
  const dt = v => v ? ymdHM(v) : '—', dd = v => v ? ymd(v) : '—';
  const teethOf = x => (x.teeth && x.teeth.length ? x.teeth.join('، ') : (x.tooth && x.tooth !== 'غير محدد' ? x.tooth : '---'));
  const imgs = x => x.images && x.images.length ? `<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${x.images.map(i => `<img data-rec="${x.id}" data-img="${i}" data-act="lightbox" style="width:48px;height:48px;border-radius:8px;object-fit:cover;cursor:pointer;background:var(--surface-card)" alt="">`).join('')}</div>` : '';
  const cur = r.current ? `<div class="hist-item cur"><div class="hi-date">${t('hist_cur')} · ${r.current.status === 'in' ? t('hist_in_st') : t('hist_wait_st')}</div>
      <div class="hi-line">${t('reason_s')}: ${esc(reasonL(r.current.reason))} ${DENT() ? ` | ${t('tooth')}: <strong>${esc(r.current.tooth || '---')}</strong>` : ''} | ${t('date_l')} ${dt(r.current.createdAt)}</div>${imgs(r.current)}</div>` : '';
  const vis = new Map(r.records.map((x, i) => [x.id, { n: i + 1, at: x.finishedAt }]));
  const wlog = (r.wallet ? r.wallet.log : []).filter(e => e.k === 'dep' || e.k === 'out');
  const trName = x => esc(x.lines && x.lines.length ? x.lines.map(l => (lTeeth(l).length ? lTeeth(l).join(' ') + ' ' : '') + l.treatment).join(' + ') : (x.treatments ? x.treatments.join(' + ') : x.treatment));
  /* خط زمني واحد: كل حصة (العلاج بارز) ومعها مدفوعاتها، وبينها حركات الوعاء المستقلة */
  const visitHTML = (x, n, open) => {
    const rem = x.price != null ? (x.remaining > 0 ? `<span class="hv-bd no">${t('rem_l')} ${money(x.remaining)}</span>` : `<span class="hv-bd ok">${t('paid_full')}</span>`) : '';
    return `<details class="hv-card"${open ? ' open' : ''}><summary><span class="hv-d">${dd(x.finishedAt)}</span><span class="hv-t">${lineBadges(x, 'hi-tbadge')}${x.followUp ? `<span class="hv-bd">${t('follow_b')}</span>` : ''}</span>${rem}</summary>
      <div class="hv-body">
      ${x.price != null ? `<div class="hv-m3"><div>${t('due_l')}<b>${money(x.price)}</b></div><div>${t('paid_l')}<b>${money(x.paid)}</b></div><div>${t('rem_l')}<b class="${x.remaining > 0 ? 'neg' : 'pos'}">${money(x.remaining)}</b></div></div>` : ''}
      <div class="hi-line">${DENT() ? `${t('tooth')}: <strong>${esc(teethOf(x))}</strong> | ` : ''}${t('reason_s')}: ${esc(reasonL(x.reason))}${x.durationMin != null ? ` | ⏱ ${t('dur_l')}: <strong>${fmtMin(x.durationMin)}</strong>` : ''}</div>${medLineHTML(x)}
      ${(x.lines || []).filter(l => l.ortho).map(l => `<div class="hi-line hi-ortho">🦷 ${t('ortho_up')}: ${wireTxt(l.ortho.upPrev, l.ortho.up)} · ${t('ortho_lo')}: ${wireTxt(l.ortho.loPrev, l.ortho.lo)}${l.ortho.next ? ` · ${t('ortho_next')}: <span dir="ltr">${esc(ymdS(l.ortho.next))}</span>` : ''}${l.ortho.notesUp ? `<div class="hi-notes">📝 ${t('ortho_up')}: ${esc(l.ortho.notesUp)}</div>` : ''}${l.ortho.notesLo ? `<div class="hi-notes">📝 ${t('ortho_lo')}: ${esc(l.ortho.notesLo)}</div>` : ''}${l.ortho.notes && !l.ortho.notesUp && !l.ortho.notesLo ? `<div class="hi-notes">📝 ${esc(l.ortho.notes)}</div>` : ''}</div>`).join('')}
      ${x.notes ? `<div class="hi-notes">${t('notes_l')} ${esc(x.notes)}</div>` : ''}${regTag(x)}${window.rxRecHTML ? rxRecHTML(x, r) : ''}
      ${S.me && S.me.role === 'doctor' ? `<div class="hv-actions" style="margin-top:10px;display:flex;justify-content:flex-end"><button type="button" class="btn-action btn-red" data-act="delArchive" data-id="${x.id}" data-hist-name="${esc(r.name)}" data-hist-year="${r.birthYear}">🗑 ${t('del')}</button></div>` : ''}</div></details>`;
  };
  const walBox = `<div class="hist-wallet"><div><b>${t('wal_title')}</b> <span class="hw-bal">${money(r.wallet ? r.wallet.bal : 0)}</span></div>
    <div class="hw-btns"><button type="button" class="btn-action btn-green" data-act="walDeposit" data-ctx="hist" data-name="${esc(r.name)}" data-year="${r.birthYear}">${t('wal_dep')}</button>${r.wallet && r.wallet.bal > 0 ? `<button type="button" class="btn-action btn-yellow" data-act="walOut" data-ctx="hist" data-name="${esc(r.name)}" data-year="${r.birthYear}">${t('wal_out')}</button>` : ''}</div></div>`;
  const hk = name + '|' + year; if (S._hk !== hk) { S._hk = hk; S.histTab = 'visits'; }
  const tab = S.histTab || 'visits';
  const visits = r.records.map((x, i) => ({ x, n: i + 1 })).sort((p, q) => (q.x.finishedAt || 0) - (p.x.finishedAt || 0)).map((o, k) => visitHTML(o.x, o.n, k === 0)).join('');
  const ledger = r.records.flatMap((x, i) => (x.payments || []).map(p => ({ t: p.t, amt: +p.amt || 0, w: p.m === 'w', fr: trName(x) + ' · ' + t('hist_visit_n', { n: i + 1 }), hw: payLbl(p) + ' · ' + payWhere(p, x.id) })))
    .concat(wlog.map(e => ({ t: e.t, amt: e.k === 'out' ? -(+e.amt || 0) : (+e.amt || 0), w: true, fr: '—', hw: e.k === 'out' ? t('pay_out') : t('pay_dep') })))
    .sort((p, q) => (q.t || 0) - (p.t || 0));
  const ledgerHTML = ledger.length ? `<div class="hv-scroll"><table class="hv-tbl"><thead><tr><th>${t('hv_c_date')}</th><th>${t('hv_c_amt')}</th><th>${t('hv_c_for')}</th><th>${t('hv_c_how')}</th></tr></thead><tbody>${ledger.map(z => `<tr${z.w ? ' class="w"' : ''}><td>${dd(z.t)}</td><td><b>${z.amt < 0 ? '−' : ''}${money(Math.abs(z.amt))}</b></td><td>${z.fr}</td><td>${z.hw}</td></tr>`).join('')}</tbody></table></div>` : `<div class="hint">${t('hv_no_pays')}</div>`;
  const totals = r.due ? `<div class="hv-tot"><span>${t('total_due')} <b>${money(r.due)}</b></span><span>${t('total_paid')} <b>${money(r.paid)}</b></span>${r.balance ? `<span class="neg">${t('total_debt')} <b>${money(r.balance)}</b></span>` : ''}</div>` : '';
  const media = (r.current && r.current.images && r.current.images.length ? [`<div class="hv-media"><div class="hv-md">${t('hist_cur')}</div>${imgs(r.current)}</div>`] : [])
    .concat(r.records.filter(x => (x.images && x.images.length) || (x.rx && x.rx.length) || (x.docs && x.docs.length)).sort((p, q) => (q.finishedAt || 0) - (p.finishedAt || 0)).map(x => `<div class="hv-media"><div class="hv-md">${dd(x.finishedAt)} · ${trName(x)}</div>${imgs(x)}${window.rxRecHTML ? rxRecHTML(x, r) : ''}</div>`)).join('');
  const debt = +r.balance || 0, wb = r.wallet ? +r.wallet.bal || 0 : 0;
  const debtBox = debt > 0 ? `<div class="hv-debt no"><span>${t('hv_debt')}</span><b>${money(debt)}</b></div>` : (r.due ? `<div class="hv-debt ok"><span>${t('hv_no_debt')}</span></div>` : '');
  const tb = (k, lbl) => `<button type="button" class="hv-tab${tab === k ? ' on' : ''}" data-act="histTab" data-tab="${k}">${lbl}</button>`;
  const pane = (k, h) => `<div class="hv-pn${tab === k ? ' on' : ''}" id="hv_${k}">${h}</div>`;
  body.innerHTML = `<div class="hist-sum"><div class="hv-head"><div class="hv-who"><div class="hs-name">${esc(r.name)} ${vcB(r.visits)}</div>
      <div class="hs-meta">${t('sex')}: <strong>${esc(genderL(r.gender))}</strong> | ${t('birth')}: <strong>${r.birthYear}</strong> (${new Date().getFullYear() - r.birthYear} ${t('years_short')})${r.phone ? ` | ☎️ <span dir="ltr">${esc(r.phone)}</span>` : ''}</div></div>${debtBox}</div>
      <div class="hv-facts"><span>${t('hist_visits')}: <b>${r.visits}</b></span><span>${t('hist_last')}: <b>${dd(r.lastVisit)}</b></span>${wb ? `<span>${t('wal_bal_b')}: <b>${money(wb)}</b></span>` : ''}</div></div>
    ${DENT() ? teethMapHTML(r.records, true) : ''}
    <div class="hv-tabs">${tb('visits', t('hv_tab_visits'))}${tb('plans', t('hv_tab_plans'))}${tb('pays', t('hv_tab_pays'))}${tb('media', t('hv_tab_media'))}</div>
    ${pane('visits', cur + (visits || (cur ? '' : `<div class="hint">${t('hist_none')}</div>`)))}
    ${pane('plans', plansHistHTML(r.records, dd) || `<div class="hint">${t('hv_no_plans')}</div>`)}
    ${pane('pays', walBox + totals + ledgerHTML)}
    ${pane('media', media || `<div class="hint">${t('hv_no_media')}</div>`)}`;
  hydrate(body);
}
async function loadNurses() { const r = await run(() => api('GET', '/api/nurses')); if (r) { S.nurses = r; S.onl = new Set(r.filter(n => n.online).map(n => n.id)); renderNurses(); renderPayBadge(); } }
const onlDot = id => { const on = S.onl ? S.onl.has(id) : false; return `<span class="onl-dot${on ? ' on' : ''}" title="${on ? t('nurse_online') : t('nurse_offline')}"></span>`; };
function renderNurses() {
  $('#nursesList').innerHTML = S.nurses.length ? S.nurses.map(n => `<li class="patient-card"><div><strong>${onlDot(n.id)}👩‍⚕️ ${esc(n.name)}</strong><div style="font-size:12px;color:var(--text-secondary);margin-top:3px">${t('phone_short', { p: esc(n.phone || '---') })}</div>${payBadge(n)}</div>
    <div class="actions">${payInfo(n) && !payInfo(n).paid ? `<button type="button" class="btn-action btn-green" data-act="payNurse" data-id="${n.id}">${t('pay_mark')}</button>` : ''}<button type="button" class="btn-action btn-yellow" data-act="editNurse" data-id="${n.id}">${t('edit')}</button><button type="button" class="btn-action btn-red" data-act="delNurse" data-id="${n.id}">${t('del')}</button></div></li>`).join('')
    : `<li class="patient-card" style="justify-content:center;color:var(--text-muted)">${t('no_nurses')}</li>`;
}

/* ===================== التبويبات ===================== */
/* اختصارات الشاشة الرئيسية: /?tab=... (تُستعمل مرة واحدة عند الفتح) */
function startTab(allowed, def) { let v = ''; try { v = new URLSearchParams(location.search).get('tab') || ''; } catch (e) {} return allowed.includes(v) ? v : def; }
/* شارة أيقونة التطبيق: عدد المنتظرين */
function setBadge(n) { try { if (!navigator.setAppBadge) return; if (n > 0) navigator.setAppBadge(n).catch(() => {}); else navigator.clearAppBadge().catch(() => {}); } catch (e) {} }
/* ===== أوقات تسجيل الممرضة ===== */
function schedOpenNow(s) {
  if (!s || !s.enabled) return true;
  const d = new Date(Date.now() + s.tz * 6e4), m = d.getUTCHours() * 60 + d.getUTCMinutes();
  const [fh, fm] = s.from.split(':').map(Number), [th, tm] = s.to.split(':').map(Number);
  return s.days.includes(d.getUTCDay()) && m >= fh * 60 + fm && m < th * 60 + tm;
}
function updateRegGate() {
  if (!S.me || S.me.role !== 'nurse') return;
  const open = schedOpenNow(S.schedule), b = $('#regClosedBanner'), s = S.schedule;
  b.style.display = open ? 'none' : 'block';
  if (!open) b.textContent = t('reg_closed', { d: WEEK_ORDER.filter(i => s.days.includes(i)).map(i => t('days_full')[i]).join('، '), a: s.from, b: s.to });
  const btn = $('form[data-form=addPatient][data-pre=pn] button[type=submit]'); if (btn) btn.disabled = !open;
  renderApptGate();
}
setInterval(updateRegGate, 30000);
function syncSchedule() {
  const form = $('form[data-form=schedule]'), s = S.schedule;
  if (!form || !s || S.me.role !== 'doctor') return;
  const sig = JSON.stringify(s) + settings.lang; if (sig === S.schedSig || form.contains(document.activeElement)) return;
  S.schedSig = sig;
  $('.schedEnabled', form).checked = s.enabled; $('.schedFrom', form).value = s.from; $('.schedTo', form).value = s.to;
  $('.schedDays', form).innerHTML = WEEK_ORDER.map(i => [i, t('days_full')[i]]).map(([i, n]) => `<label style="display:flex;align-items:center;gap:6px;font-size:13px;background:var(--surface-sunk);padding:6px 12px;border-radius:999px"><input type="checkbox" value="${i}" style="width:auto" ${s.days.includes(i) ? 'checked' : ''}>${esc(n)}</label>`).join('');
}
/* ===================== العمل بالمواعيد (إعدادات الطبيب + قائمة الممرضة) ===================== */
/* يوم/ساعة العيادة بنفس معادلة الخادم (إزاحة tz المحفوظة عند الإعداد) */
const apptClock = () => { const d = new Date(Date.now() + ((S.apptMode && S.apptMode.tz) || 0) * 6e4); return { day: d.toISOString().slice(0, 10), dow: d.getUTCDay() }; };
const apptModeOn = () => !!(S.apptMode && S.apptMode.enabled && (S.apptMode.days || []).includes(apptClock().dow));
const pKey = (n, y) => String(n == null ? '' : n).normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640\u0300-\u036f]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').toLowerCase().replace(/\s+/g, ' ').trim() + '|' + y;   // نفس توحيد الاسم في الخادم (patKey)
function renderApptGate() {
  const form = $('form[data-form=addPatient][data-pre=pn]'); if (!form || !S.me || S.me.role !== 'nurse') return;
  const on = apptModeOn(); let g = $('#apptGate');
  form.style.display = on ? 'none' : '';
  if (!on) { if (g) g.remove(); return; }
  if (!g) { g = document.createElement('div'); g.id = 'apptGate'; g.className = 'appt-gate'; form.insertAdjacentElement('beforebegin', g); }
  const td = apptClock().day, open = schedOpenNow(S.schedule), here = new Set(S.patients.map(p => pKey(p.name, p.birthYear)));
  const groups = new Map(); for (const a of (S.appts || []).filter(x => x.date <= td)) { const k = pKey(a.name, a.birthYear); if (!groups.has(k)) groups.set(k, { k, a, items: [] }); groups.get(k).items.push(a); }
  const rows = [...groups.values()];
  const sig = JSON.stringify([rows.map(r => [r.k, r.items.map(i => [i.id, i.date])]), [...here], open, td, settings.lang]); if (g._sig === sig) return; g._sig = sig;
  g.innerHTML = `<div class="ag-h">${t('appt_gate_h')}</div><div class="ag-hint">${t('appt_gate_hint')}</div>` + (rows.length ? rows.map(r => {
    const a = r.a, d = dayDiff(r.items.reduce((m, i) => i.date < m ? i.date : m, a.date), td), st = d < 0 ? t('ap_late', { n: -d }) : t('ap_today'), cls = d < 0 ? 'late' : 'today', reg = here.has(r.k);
    return `<div class="ag-row${reg ? ' done' : ''}"><div class="ag-info"><b>${esc(a.name)}</b> ${vcB(a.vc, a.ap)} <span class="ag-meta">${YEAR - a.birthYear} ${t('years_short')}${a.phone ? ' · <span dir="ltr">' + esc(a.phone) + '</span>' : ''}</span>
      <div class="ag-tr">${r.items.map(i => plBadge(i.tooth, i.treatment) + `<span class="pl-badge cont">${t('pl_next_session', { n: i.no, m: i.sessions })}</span>`).join(' ')}</div><span class="appt-chip ${cls}">${st}</span></div>
      ${reg ? `<span class="ag-ok">${t('appt_registered')}</span>` : `<button type="button" class="btn-action btn-green" data-act="apptReg" data-id="${esc(a.id)}" ${open ? '' : 'disabled'}>${t('appt_reg')}</button>`}</div>`;
  }).join('') : `<div class="ag-empty">${t('appt_gate_empty')}</div>`);
}
function ensureApptModal() {
  if ($('#set_apptModal')) return;
  const m = document.createElement('div'); m.id = 'set_apptModal'; m.className = 'modal-overlay';
  m.innerHTML = `<div class="modal-card"><div class="modal-head"><h4>📅 <span data-i18n="set_appt"></span></h4><button type="button" class="btn-action btn-ghost modal-x" data-act="closeModal" aria-label="close">✕</button></div>
    <form data-form="apptMode">
      <div class="settings-item"><div><strong data-i18n="appt_enable"></strong><div class="hint" data-i18n="appt_enable_sub"></div></div><label class="toggle-switch"><input type="checkbox" class="apptEnabled"><span class="slider"></span></label></div>
      <div class="form-group" style="margin-top:12px"><label data-i18n="appt_days"></label><div class="apptDays" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px"></div></div>
      <div class="hint" data-i18n="appt_hint"></div>
      <div class="modal-actions"><button type="submit" class="btn-primary" data-i18n="save"></button><button type="button" class="btn-action btn-ghost" data-act="closeModal" data-i18n="cancel"></button></div>
    </form></div>`;
  document.body.appendChild(m);
}
function syncApptMode() {
  const f = $('form[data-form=apptMode]'); if (!f || !S.me || S.me.role !== 'doctor') return; const m = S.apptMode || { enabled: false, days: [] };
  $('.apptEnabled', f).checked = !!m.enabled;
  $('.apptDays', f).innerHTML = WEEK_ORDER.map(i => [i, t('days_full')[i]]).map(([i, n]) => `<label style="display:flex;align-items:center;gap:6px;font-size:13px;background:var(--surface-sunk);padding:6px 12px;border-radius:999px"><input type="checkbox" value="${i}" style="width:auto" ${(m.days || []).includes(i) ? 'checked' : ''}>${esc(n)}</label>`).join('');
}
/* تبويب/بطاقة «العمل بالمواعيد» في الإعدادات: تُنسخ من بطاقة «تسجيل الممرضة» لتطابق شكل الإعدادات، وإلا تُضاف بطاقة بسيطة */
function injectApptSettings() {
  if (!S.me || S.me.role !== 'doctor') return; ensureApptModal();
  $$('#doctorScreen .settings-container-box').forEach(box => {
    if ($('[data-m="set_apptModal"]', box)) return;
    const base = $('[data-act="openSet"][data-m="set_scheduleModal"]', box); let el;
    if (base) {
      el = base.cloneNode(true); el.dataset.m = 'set_apptModal'; el.removeAttribute('id');
      const tg = [el, ...$$('[data-i18n]', el)].filter(x => x.dataset.i18n); tg.forEach((x, i) => { if (i === 0) x.dataset.i18n = 'set_appt'; else if (i === 1) x.dataset.i18n = 'set_appt_sub'; else x.remove(); });
      if (!tg.length) el.textContent = t('set_appt');
      base.insertAdjacentElement('afterend', el);
    } else {
      el = document.createElement('div'); el.className = 'settings-card doc-only'; el.innerHTML = `<button type="button" class="btn-action" data-act="openSet" data-m="set_apptModal">📅 <span data-i18n="set_appt"></span></button>`; box.appendChild(el);
    }
  });
  if (typeof rxlInjectSettings === 'function') rxlInjectSettings();
  translate();
}
/* ===================== المواعيد ===================== */
const localDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayDiff = (a, b) => Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 864e5);
/* ===== الحجز عبر الإنترنت: رابط للمرضى + قائمة الطلبات + الإعدادات ===== */
const bookLink = () => location.origin + '/book/' + ((S.me && S.me.code) || '');
const bkDate = d => { try { const x = new Date(d + 'T00:00:00'); return x.toLocaleDateString(settings.lang === 'en' ? 'en' : 'ar-u-nu-latn', { weekday: 'short' }) + ' ' + ymd(x); } catch (e) { return d; } };
const bkTime = tm => { let [h, m] = tm.split(':').map(Number); const ap = settings.lang === 'en' ? (h >= 12 ? 'PM' : 'AM') : (h >= 12 ? 'م' : 'ص'); h = h % 12 || 12; return h + ':' + String(m).padStart(2, '0') + ' ' + ap; };
const bkLine = n => n.kind === 'today' ? `${n.name} — ${t('bk_today')}` : `${n.name} — ${bkDate(n.date)} ${bkTime(n.time)}`;
/* نفس الدوائر الملوّنة المعروضة بجانب اسم المريض في الانتظار والمواعيد (أحمر -N متأخر، أزرق +N مبكر، أخضر ✓ في موعده)، لصاحب الحجز إن كان حاضراً الآن في قائمة اليوم:
   تاريخ موعده الأقرب (من قائمة المواعيد) وإلا تاريخ الحجز نفسه */
const phT = v => String(v || '').replace(/\D/g, '').slice(-9);
const bkBadge = x => { const pt = (S.patients || []).find(p => p.status !== 'done' && ((phT(x.phone) && phT(x.phone) === phT(p.phone)) || (x.birthYear && String(p.birthYear) === String(x.birthYear) && nameEq(p.name, x.name)))); return pt ? lateB(pt.ap || x.date) : ''; };
function renderBookings() {
  const box = $('#bookArea'); if (!box || !S.me || S.me.role !== 'doctor') return;
  const bk = S.booking || {}, td = localDay(), list = (S.bookings || []).filter(x => x.date >= td || x.status === 'pending'), pend = list.filter(x => x.status === 'pending').length;
  const bc = $('#bookCount'); if (bc) { bc.textContent = pend; bc.classList.toggle('zero', !pend); }   // دائرة عدد الحجوزات المعلّقة على تبويب «الحجوزات»
  const sig = JSON.stringify([bk.enabled, list, settings.lang, S.me.code, list.map(bkBadge)]); if (box._sig === sig) return; box._sig = sig;
  const rows = list.map(x => `<div class="bk-row st-${esc(x.status)}"><div class="bk-when">${x.kind === 'today' ? `<b>🕘 ${esc(t('bk_today'))}</b><span>${esc(bkDate(x.date))}</span>` : `<b>${esc(bkDate(x.date))}</b><span dir="ltr">${esc(bkTime(x.time))}</span>`}</div>
    <div class="bk-who"><b>${esc(x.name)}</b>${bkBadge(x)} <a href="tel:${esc(x.phone)}" dir="ltr">${esc(x.phone)}</a>${x.kind === 'today' ? `<div class="bk-note">${esc(x.birthYear)} · ${esc(x.gender)}${x.reason ? ' · ' + esc(x.reason) : ''}</div>` : ''}${x.note ? `<div class="bk-note">📝 ${esc(x.note)}</div>` : ''}<span class="pl-badge ${x.status === 'ok' ? 'cont' : ''}">${t(x.status === 'ok' ? 'bk_ok' : x.status === 'no' ? 'bk_no' : 'bk_pending')}</span></div>
    <div class="bk-acts">${x.status !== 'ok' ? `<button type="button" class="btn-action btn-green" data-act="bkSet" data-id="${esc(x.id)}" data-s="ok">✅ ${t('bk_accept')}</button>` : ''}${x.status !== 'no' ? `<button type="button" class="btn-action btn-red" data-act="bkSet" data-id="${esc(x.id)}" data-s="no">✕ ${t('bk_reject')}</button>` : ''}<button type="button" class="btn-action" data-act="bkDel" data-id="${esc(x.id)}" aria-label="${esc(t('tr_del'))}">🗑️</button></div></div>`).join('');
  box.innerHTML = `<div class="book-card"><div class="book-h">🔗 ${t('bk_req')}${pend ? ` <span class="pl-badge cont">${pend}</span>` : ''}<button type="button" class="btn-action" style="margin-inline-start:auto" data-act="openSet" data-m="set_bookingModal">⚙️ ${t('bk_setup')}</button></div>
    ${bk.enabled ? `<div class="book-linkrow"><input type="text" readonly dir="ltr" value="${esc(bookLink())}"><button type="button" class="btn-action" data-act="bkCopy">${t('copy')}</button><button type="button" class="btn-action" data-act="bkQr">QR</button></div>` : `<div class="hint">${t('bk_off')}</div>`}
    ${rows || (bk.enabled ? `<div class="hint">${t('bk_none')}</div>` : '')}</div>`;
}
const WA_ST = { APPROVED: '✅ معتمد', PENDING: '⏳ قيد المراجعة', REJECTED: '❌ مرفوض', PAUSED: '⏸ متوقف', DISABLED: '⛔ معطّل' };
function waShow(v) {
  const m = $('#set_whatsappModal'); if (!m || !v) return; S.booking = { ...(S.booking || {}), waReady: v.connected };
  $('.waState', m).textContent = v.connected ? `✅ مرتبط${v.number ? ': ' + v.number : ''}${v.name ? ' — ' + v.name : ''}${v.viaEnv ? ' (من إعدادات الخادم)' : ''}` : 'غير مرتبط بعد';
  if (v.number && !$('.waNum', m).value) $('.waNum', m).value = v.number; if (v.wabaId && !$('.waWaba', m).value) $('.waWaba', m).value = v.wabaId;
  $('.waTok', m).placeholder = v.hasToken ? '•••••••• (محفوظ — اتركه فارغاً للإبقاء عليه)' : 'EAAG…';
  $('.waAfter', m).style.display = v.hasToken ? '' : 'none';
  const st = v.tplStatus || {}, names = [v.tplNotice, v.tplTicket].filter(Boolean);
  $('.waTplState', m).textContent = !names.length ? 'لم تُنشأ القوالب بعد.' : names.map(n => `${n}: ${WA_ST[st[n]] || (st[n] || 'غير معروف')}`).join('  •  ') + (v.publicUrl ? '' : '  — ⚠️ عيّن PUBLIC_URL (https) على الخادم ليصل رمز QR');
}
async function waLoad() { const m = $('#set_whatsappModal'); if (!m) return; const v = await run(() => api('GET', '/api/wa/status').catch(() => api('GET', '/api/wa'))); if (v) waShow(v); }
function syncBooking() {
  const f = $('form[data-form=booking]'), b = S.booking; if (!f || !b || !S.me || S.me.role !== 'doctor') return;
  $('.bkEnabled', f).checked = !!b.enabled; $('.bkWa', f).checked = b.wa !== false; $('.bkWaHint', f).textContent = b.waReady ? t('bk_wa_sub') : t('bk_wa_off'); $('.bkFrom', f).value = b.from; $('.bkTo', f).value = b.to; $('.bkAhead', f).value = b.ahead; $('.bkPer', f).value = b.per; $('.bkLink', f).value = bookLink(); $$('[data-bl]', f).forEach(i => { i.value = (b.links || {})[i.dataset.bl] || ''; });
  $('.bkSlot', f).innerHTML = [10, 15, 20, 30, 45, 60, 90].map(n => `<option value="${n}" ${n === b.slot ? 'selected' : ''}>${n} ${t('bk_min')}</option>`).join('');
  $('.bkDays', f).innerHTML = WEEK_ORDER.map(i => [i, t('days_full')[i]]).map(([i, n]) => `<label style="display:flex;align-items:center;gap:6px;font-size:13px;background:var(--surface-sunk);padding:6px 12px;border-radius:999px"><input type="checkbox" value="${i}" style="width:auto" ${(b.days || []).includes(i) ? 'checked' : ''}>${esc(n)}</label>`).join('');
}
function renderAppts() {
  const box = $('#apptsArea'); if (!box) return; renderBookings();
  const td = localDay(), list = S.appts || [], due = list.filter(a => a.date <= td), cnt = $('#apptCount'), ban = $('#apptBanner');
  const npt = arr => new Set(arr.map(a => pKey(a.name, a.birthYear))).size;   // العدّ بالمرضى لا بالمواعيد
  { const pend = npt(due.filter(a => !a.here)), okN = npt(due) - pend;   // الأحمر: مستحق لم يحضر · أخضر ✓: جميع المستحقين حضروا
    cnt.classList.toggle('ok', !pend && okN > 0); cnt.textContent = pend ? pend : okN ? '✓' : 0; cnt.classList.toggle('zero', !due.length); }
  if (ban) { ban.hidden = true; ban.innerHTML = ''; }   // شريط المواعيد العلوي أُلغي
  let sb = $('#apptSearch');   // خانة البحث خارج #apptsArea كي لا تُعاد كتابتها ولا يفقد المستخدم مؤشّر الكتابة
  if (!sb) { sb = document.createElement('input'); sb.type = 'search'; sb.id = 'apptSearch'; sb.className = 'appt-search'; sb.autocomplete = 'off'; sb.dataset.input = 'apptq'; sb.value = S.apptQ || ''; box.insertAdjacentElement('beforebegin', sb); }
  sb.placeholder = t('ap_search');
  let dc = $('#apptDayChips');   // فلتر اليوم: أمس / اليوم / غداً (خارج #apptsArea أيضاً)
  if (!dc) { dc = document.createElement('div'); dc.id = 'apptDayChips'; dc.className = 'appt-chips'; sb.insertAdjacentElement('afterend', dc); }
  const cntD = k => npt(list.filter(a => dayDiff(a.date, td) === k)), curD = S.apptDay || '';
  dc.innerHTML = [['', t('ap_f_all'), npt(list)], ['-1', t('ap_f_yest'), cntD(-1)], ['0', t('ap_f_today'), cntD(0)], ['1', t('ap_f_tom'), cntD(1)]].map(([k, l, n]) => `<button type="button" class="btn-action${curD === k ? ' st-on' : ''}" data-act="apptDay" data-d="${k}">${esc(l)} <span class="count-badge${n ? '' : ' zero'}">${n}</span></button>`).join('');
  if (box.contains(document.activeElement) && document.activeElement.matches('input')) return;
  const miniTeeth = a => {   // مخطط أسنان صغير يبيّن السن المعالج (بلون العلاج أثناء الحصص)
    const n = String(a.tooth || ''); if (!DENT() || !ALL_TEETH.has(n)) return '';
    const set = +n >= 51 && +n <= 85 ? TEETH.child : TEETH.adult, col = colOf(a.treatment), on = col.on ? { color: col.part } : { color: '#f2b705' };
    const btn = x => `<span class="tooth-btn ro${x % 10 >= 6 && x < 50 ? ' molar' : ''}${String(x) === n ? ' tc hit' : ''}"${String(x) === n ? ` style="${tcStyle(on.color)}" title="${esc(treatLabel(a.treatment))}"` : ''}>${String(x) === n ? x : ''}</span>`;
    const half = arr => `<div class="arch-half">${arr.slice(0, arr.length / 2).map(btn).join('')}</div><div class="arch-half">${arr.slice(arr.length / 2).map(btn).join('')}</div>`;
    return `<div class="appt-teeth" aria-label="${esc(t('tooth'))} ${n}"><div class="teeth-chart"><div class="arch">${half(set.up)}</div><div class="arch-sep"></div><div class="arch">${half(set.lo)}</div></div></div>`;
  };
  const rowItem = a => {
    const d = dayDiff(a.date, td), st = d < 0 ? t('ap_late', { n: -d }) : d === 0 ? t('ap_today') : t('ap_in', { n: d }), cls = d < 0 ? 'late' : d === 0 ? 'today' : 'soon';
    return `<div class="ap-item ${cls}"><div class="ap-info"><span class="badge">${a.tooth ? esc(a.tooth) + ' · ' : ''}${esc(treatLabel(a.treatment))}</span> <span class="badge">${t('pl_session_n', { n: a.no, m: a.sessions })}</span>
      <div class="note-line appt-when"><span class="appt-chip ${cls}">${st}</span>${a.here ? ` <span class="appt-here${d > 0 ? ' early' : d < 0 ? ' late' : ''}"><i>${d > 0 ? '⏩' : '✓'}</i>${d > 0 ? t('ap_early', { n: d }) : d < 0 ? t('ap_came_late', { n: -d }) : t('ap_came')}</span>` : ''} <span class="ymd-pick"><span class="ymd-show" dir="ltr">📅 ${esc(ymdS(a.date))}</span><input type="date" class="appt-date" data-change="apptDate" data-id="${a.id}" value="${a.date}" aria-label="${esc(t('ap_date'))}"></span></div>${miniTeeth(a)}</div>
      <div class="actions"><button type="button" class="btn-action" data-act="apptShift" data-id="${a.id}" data-d="-1">➖ ${t('ap_day')}</button><button type="button" class="btn-action" data-act="apptShift" data-id="${a.id}" data-d="1">➕ ${t('ap_day')}</button><button type="button" class="btn-action btn-red" data-act="apptDel" data-id="${a.id}" title="${esc(t('ap_del'))}">🗑 ${t('ap_del')}</button></div></div>`;
  };
  const row = a => {
    const d = dayDiff(a.date, td), st = d < 0 ? t('ap_late', { n: -d }) : d === 0 ? t('ap_today') : t('ap_in', { n: d }), cls = d < 0 ? 'late' : d === 0 ? 'today' : 'soon';
    return `<li class="patient-card appt-card ${cls}${a.here ? ' here' : ''}"><div><strong style="font-size:15px">${esc(a.name)}</strong> ${vcB(a.vc, a.ap)} <span class="badge">${a.tooth ? esc(a.tooth) + ' · ' : ''}${esc(treatLabel(a.treatment))}</span> <span class="badge">${t('pl_session_n', { n: a.no, m: a.sessions })}</span>
      <div class="note-line appt-when"><span class="appt-chip ${cls}">${st}</span>${a.here ? ` <span class="appt-here${d > 0 ? ' early' : d < 0 ? ' late' : ''}"><i>${d > 0 ? '⏩' : '✓'}</i>${d > 0 ? t('ap_early', { n: d }) : d < 0 ? t('ap_came_late', { n: -d }) : t('ap_came')}</span>` : ''} <span class="ymd-pick"><span class="ymd-show" dir="ltr">📅 ${esc(ymdS(a.date))}</span><input type="date" class="appt-date" data-change="apptDate" data-id="${a.id}" value="${a.date}" aria-label="${esc(t('ap_date'))}"></span>${a.phone ? ` · <a href="tel:${esc(a.phone)}" dir="ltr">📞 ${esc(a.phone)}</a>` : ''}</div>${miniTeeth(a)}</div>
      <div class="actions"><button type="button" class="btn-action" data-act="apptShift" data-id="${a.id}" data-d="-1">➖ ${t('ap_day')}</button><button type="button" class="btn-action" data-act="apptShift" data-id="${a.id}" data-d="1">➕ ${t('ap_day')}</button><button type="button" class="btn-action btn-red" data-act="apptDel" data-id="${a.id}" title="${esc(t('ap_del'))}">🗑 ${t('ap_del')}</button></div></li>`;
  };
  const grpRows = arr => {   // مريض له أكثر من موعد (مثل فك علوي وفك سفلي): الاسم مرة واحدة والمواعيد تحته
    const g = new Map(); for (const a of arr) { const k = pKey(a.name, a.birthYear); if (!g.has(k)) g.set(k, []); g.get(k).push(a); }
    return [...g.values()].map(items => { if (items.length === 1) return row(items[0]); const a = items[0], d0 = dayDiff(a.date, td), cls0 = d0 < 0 ? 'late' : d0 === 0 ? 'today' : 'soon';
      return `<li class="patient-card appt-card appt-grp ${cls0}${items.some(x => x.here) ? ' here' : ''}"><div class="ag-head"><strong style="font-size:15px">${esc(a.name)}</strong> ${vcB(a.vc, a.ap)}${a.phone ? ` <a href="tel:${esc(a.phone)}" dir="ltr" class="ag-ph">📞 ${esc(a.phone)}</a>` : ''}</div>${items.map(x => rowItem(x)).join('')}</li>`; }).join('');
  };
  const nq = x => String(x == null ? '' : x).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim();
  const qs = nq(S.apptQ).split(/\s+/).filter(Boolean);
  const hay = a => nq([a.name, a.phone, a.tooth, a.treatment, treatLabel(a.treatment), a.date, a.birthYear].join(' '));
  const byQ = qs.length ? list.filter(a => { const h = hay(a); return qs.every(w => h.includes(w)); }) : list;
  const shown = S.apptDay ? byQ.filter(a => dayDiff(a.date, td) === +S.apptDay) : byQ;
  const dueS = shown.filter(a => a.date <= td), up = shown.filter(a => a.date > td);
  const html = (shown.length ? (dueS.length ? `<h3 class="appt-h due">🔔 ${t('ap_due_h')} (${npt(dueS)})</h3><ul class="patient-list">${grpRows(dueS)}</ul>` : '') + (up.length ? `<h3 class="appt-h">🗓 ${t('ap_up_h')} (${npt(up)})</h3><ul class="patient-list">${grpRows(up)}</ul>` : '') : `<div class="patient-card" style="justify-content:center;color:var(--text-muted)">${list.length ? t('no_results') : t('ap_empty')}</div>`) + `<p class="note-line" style="margin-top:12px">${t('ap_hint')}</p>`;
  if (box._h !== html) { box._h = html; box.innerHTML = html; }
}
function docTab(tab) {
  if (window.showHero) showHero();
  $$('#doctorScreen .tab-content').forEach(s => s.classList.remove('active')); $$('#doctorScreen .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $('#' + tab + 'Tab').classList.add('active');
  if (tab === 'archive') loadArchive(true); if (tab === 'nurses') loadNurses(); if (tab === 'quote' && window.qRender) qRender(); if (tab === 'lab' && window.labRender) labRender(true); if (tab === 'stats' && window.loadStats) { const st = S.stats; if (st) st.data = null; loadStats(); }
}
function nurseTab(tab) {
  if (window.showHero) showHero();
  $$('#nurseScreen .tab-content').forEach(s => s.classList.remove('active')); $$('#nurseScreen .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $('#' + tab + 'Tab').classList.add('active');
}

/* ===================== الإعدادات ===================== */
function renderSettingsBoxes() {
  const tpl = $('#settingsTemplate').innerHTML;
  $$('.settings-container-box').forEach(b => { b.innerHTML = tpl; }); S.schedSig = ''; renderPriceForm(); injectApptSettings();
  $$('.setClinicName').forEach(i => { i.value = S.me.clinicName; }); $$('.setDoctorName').forEach(i => { i.value = S.me.role === 'doctor' ? S.me.name : ''; });
}
function translate() {
  $$('[data-i18n]').forEach(e => { const k = e.dataset.i18n; if (L[settings.lang][k] != null) e.textContent = L[settings.lang][k]; });
  $$('[data-i18n-ph]').forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
}
/* ترويسة العيادة + الساعة الحيّة */
function setHero() {
  if (!S.me) return; const doc = S.me.role === 'doctor';
  const pre = doc ? 'doctor' : 'nurse';
  $('#' + pre + 'HeaderTitle').textContent = S.me.clinicName;
  $('#' + pre + (doc ? 'Subtitle' : 'UserWelcome')).textContent = doc ? t('hero_doc', { n: S.me.name }) : t('nurse_welcome', { n: S.me.name }) + (S.me.doctorName ? ' · ' + t('hero_doc', { n: S.me.doctorName }) : '');
}
/* ساعة عصرية بلا إطار ولا خلفية: الوقت بخط ناعم + اسم اليوم والتاريخ (ما زال لون الأرقام قابلاً للتغيير من الإعدادات) */
const clkTxt = (h, m) => `${h}<i class="clk-colon">:</i>${m}`;
let clkFmt = null, clkLoc = '', clkMin = '', clkEls = null;
function tickClock() {
  if (document.hidden) return;
  const d = new Date(), en = settings.lang === 'en', loc = en ? 'en-GB' : 'ar-u-nu-latn';
  if (loc !== clkLoc) { clkLoc = loc; clkMin = ''; clkFmt = { d: new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric' }), w: new Intl.DateTimeFormat(loc, { weekday: 'long' }) }; clkEls = null; }
  if (!clkEls || !clkEls.length || !clkEls[0].c.isConnected) clkEls = $$('.clk').map(c => ({ c, ap: $('.led-ap', c), hm: $('.clk-hm', c), s: $('.clk-s', c), d: $('.clk-date', c), days: $('.led-days', c) }));
  const s = String(d.getSeconds()).padStart(2, '0'), min = d.getMinutes() + ':' + d.getHours();
  if (min !== clkMin) {
    clkMin = min; const h = d.getHours(), h12 = h % 12 || 12, hm = clkTxt(h12, String(d.getMinutes()).padStart(2, '0')), date = ymd(d), ap = en ? (h < 12 ? 'AM' : 'PM') : (h < 12 ? 'ص' : 'م'),
      days = `<b>${esc(clkFmt.w.format(d))}</b>`;
    clkEls.forEach(o => { o.hm.innerHTML = hm; o.ap.textContent = ap; o.d.textContent = date; o.days.innerHTML = days; });
  }
  clkEls.forEach(o => { o.s.textContent = s; });
}
setInterval(tickClock, 1000); tickClock(); document.addEventListener('visibilitychange', () => { clkMin = ''; tickClock(); });
function applySettings() {
  document.body.classList.toggle('light-mode', !settings.darkMode);
  document.body.style.setProperty('--led', LEDS[settings.ledColor] || LEDS.white); $$('.led-btn').forEach(x => x.classList.toggle('sel', x.dataset.led === settings.ledColor)); clkMin = '';
  applyPalette(); $$('.theme-color-btn[data-theme]').forEach(x => x.classList.toggle('sel', !settings.themeColor && x.dataset.theme === settings.theme)); $$('.themeCustom').forEach(x => { x.value = themeHex(); x.classList.toggle('sel', !!settings.themeColor); });
  document.documentElement.lang = settings.lang; document.documentElement.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('app_title');
  $$('.darkModeToggle').forEach(x => { x.checked = settings.darkMode; }); $$('.soundToggle').forEach(x => { x.checked = settings.sound; }); $$('.autoQrToggle').forEach(x => { x.checked = settings.autoQr; });
  $$('.langSelect').forEach(x => { x.value = settings.lang; });
  renderPatientForms(); translate(); renderPriceForm(); if (window.renderStats) renderStats();
  if (S.me) {
    setHero();
    const c = $('#consultationArea'); c.dataset.sig = ''; renderAll(); if (S.me.role === 'doctor') { renderArchive(); renderNurses(); }
  } else { $('#nurseHeaderTitle').textContent = t('nurse_title'); }
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.body).getPropertyValue('--bar').trim() || '#2E2A6E';
  jset('cc_settings', settings); updatePushStatus(); updateInstallUI(); if (S.token && settings.lang !== S.pushLang) { S.pushLang = settings.lang; pushSync(); }
}
/* ===== إشعارات النظام (Web Push) ===== */
const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function pushState() {
  if (!pushSupported()) return IS_IOS ? 'ios' : 'unsupported';
  return Notification.permission === 'denied' ? 'blocked' : (Notification.permission === 'granted' && S.pushOk ? 'on' : 'off');
}
/* ===== تثبيت التطبيق ===== */
const isStandalone = () => S.installed || window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: window-controls-overlay)').matches || navigator.standalone === true;
function updateInstallUI() {
  const done = isStandalone(), msg = done ? 'install_done' : S.installEvt ? 'install_ready' : IS_IOS ? 'install_ios' : 'install_manual';
  $$('.installStatus').forEach(el => { el.textContent = t(msg); });
  $$('.installBtn').forEach(b => { b.disabled = done; b.classList.toggle('btn-disabled', done); });
}
function updatePushStatus() { const el = $('#pushStatus'); if (el) { const k = pushState(); el.textContent = t('push_' + k); el.dataset.state = k; } }
const keyBytes = b64 => Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
/* يسجّل اشتراك هذا الجهاز لدى الخادم (آمن للاستدعاء مراراً: يجدّد الاشتراك عند الحاجة) */
async function pushSync(force) {
  if (!S.token || !pushSupported() || Notification.permission !== 'granted') { S.pushOk = false; return updatePushStatus(); }
  if (S.pushBusy) return; S.pushBusy = true;
  try {
    const reg = await navigator.serviceWorker.ready, pk = await api('GET', '/api/push/key'), key = pk.key;
    let sub = await reg.pushManager.getSubscription();
    if (sub && sub.options && sub.options.applicationServerKey && btoa(String.fromCharCode(...new Uint8Array(sub.options.applicationServerKey))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') !== key) { await sub.unsubscribe(); sub = null; }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) });
    const sig = S.token.slice(-8) + settings.lang + sub.endpoint;
    if (force || S.pushSig !== sig || pk.ep !== sub.endpoint) { await api('POST', '/api/push/subscribe', { subscription: sub.toJSON(), lang: settings.lang }); S.pushSig = sig; }   // pk.ep مختلف: أسقط الخادم اشتراك هذا الجهاز ← نجدّده
    S.pushOk = true;
  } catch (e) { S.pushOk = false; S.pushSig = ''; }
  S.pushBusy = false; updatePushStatus();
}
async function pushOff() {
  try { if (S.token) await api('DELETE', '/api/push/subscribe'); const r = await navigator.serviceWorker.getRegistration(); const s = r && await r.pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) {}
  S.pushOk = false; S.pushSig = '';
}
function requestNotifOnce() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'default' && !localStorage.getItem('cc_asked')) { localStorage.setItem('cc_asked', '1'); setTimeout(() => Notification.requestPermission().then(() => pushSync(true)), 1500); }
  else if (Notification.permission !== 'granted') setTimeout(() => { if (S.token && pushState() !== 'on') toast(t('push_' + pushState()), 'warning'); }, 2500);
}
async function askNotif() {
  if (!('Notification' in window)) return toast(t('push_unsupported'), 'warning');
  const r = await Notification.requestPermission(); await pushSync(true);
  if (r === 'granted' && pushState() !== 'on') toast(t('push_fail'), 'warning'); else toast(r === 'granted' ? t('notif_on') : t('notif_denied'), r === 'granted' ? 'success' : 'warning');
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', ev => { const d = ev.data || {}; if (d.type === 'push' || d.type === 'push-open') { if (S.token) refresh(); } });
/* إعدادات الجهاز (اللون واللغة والصوت...) تُلحق بالنسخة الاحتياطية دون إعادة قراءتها: نستبدل القوس الأخير بحقل ui */
const withUi = blob => blob && blob.size > 2 ? new Blob([blob.slice(0, blob.size - 1), ',"ui":' + JSON.stringify({ darkMode: settings.darkMode, theme: settings.theme, themeColor: settings.themeColor, lang: settings.lang, sound: settings.sound, autoQr: settings.autoQr, ledColor: settings.ledColor }) + '}'], { type: 'application/json' }) : blob;
function restoreUi(txt) { try { const i = txt.lastIndexOf(',"ui":{'); if (i < 0) return; const u = JSON.parse(txt.slice(i + 6, -1).trim()); if (!u || typeof u !== 'object') return; if (typeof u.darkMode === 'boolean') settings.darkMode = u.darkMode; if (typeof u.theme === 'string') settings.theme = u.theme; if (typeof u.themeColor === 'string') settings.themeColor = u.themeColor; if (u.lang === 'ar' || u.lang === 'en') settings.lang = u.lang; if (typeof u.sound === 'boolean') settings.sound = u.sound; if (typeof u.autoQr === 'boolean') settings.autoQr = u.autoQr; if (typeof u.ledColor === 'string' && LEDS[u.ledColor]) settings.ledColor = u.ledColor; applySettings(); } catch (e) {} }
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(() => { a.remove(); URL.revokeObjectURL(a.href); }, 20000); }

/* ===================== الأفعال (تفويض الأحداث) ===================== */
const ACT = {
  authMode: el => authMode(el.dataset.mode), logout, closeAlert: el => el.parentElement.remove(),
  async apptReg(el) {
    el.disabled = true; lastOwnAdd = Date.now();
    const r = await run(() => api('POST', '/api/patients', { apptId: el.dataset.id })); if (!r) { el.disabled = false; refresh(); return; }
    toast(t('t_registered'), 'success'); await refresh(); if (settings.autoQr) showQr(r.id);
  },
  apptDay(el) { S.apptDay = S.apptDay === el.dataset.d ? '' : el.dataset.d; renderAppts(); },
  async apptShift(el) { if (await run(() => api('PUT', `/api/appts/${el.dataset.id}`, { delta: +el.dataset.d }))) refresh(); },
  async apptDel(el) { if (!await appConfirm(t('ap_del_q'))) return; if (await run(() => api('DELETE', `/api/appts/${el.dataset.id}`))) { toast(t('ap_deleted'), 'success'); refresh(); } },
  docTab: el => docTab(el.dataset.tab), nurseTab: el => nurseTab(el.dataset.tab),
  waOpen() { closeModals(); openModal('set_whatsappModal'); waLoad(); },
  async waSave() {
    const m = $('#set_whatsappModal'), body = { number: $('.waNum', m).value.trim(), wabaId: $('.waWaba', m).value.trim(), token: $('.waTok', m).value.trim() };
    const r = await run(() => api('PUT', '/api/wa', body)); if (!r) return;
    if (r.ok === false) { toast(r.error === 'number_not_found' ? 'الرقم غير موجود في هذا الحساب' + (r.detail ? ': ' + r.detail : '') : r.error === 'no_numbers' ? 'لا يوجد رقم مضاف لهذا الحساب' : 'تعذّر الربط: ' + r.error, 'danger'); return; }
    $('.waTok', m).value = ''; waShow(r); toast('تم ربط واتساب ✅ — أنشئ القوالب الآن', 'success'); syncBooking();
  },
  async waTemplates() { const r = await run(() => api('POST', '/api/wa/templates')); if (!r) return; waShow(r); toast(r.ok ? 'أُرسلت القوالب للاعتماد، حدّث الحالة بعد قليل' : 'تعذّر إنشاء القوالب: ' + r.error, r.ok ? 'success' : 'danger'); },
  async waRefresh() { const r = await run(() => api('GET', '/api/wa/status')); if (r) waShow(r); },
  async waTest() { const to = $('#set_whatsappModal .waTestNum').value.trim(); const r = await run(() => api('POST', '/api/wa/test', { to })); if (r) toast(r.ok ? 'أُرسلت رسالة التجربة' : 'فشل: ' + r.error, r.ok ? 'success' : 'danger'); },
  async waOff() { if (!await appConfirm('فصل ربط واتساب؟ ستتوقف الرسائل.')) return; const r = await run(() => api('DELETE', '/api/wa')); if (r) { waShow(r); syncBooking(); } },
  taskCallPick(el) { const x = tcData[+el.dataset.i]; addTaskCall(x); $('#taskCallQ').value = ''; $('#taskCallRes').hidden = true; renderTaskCalls(); },
  taskCallDel(el) { S.taskCalls.splice(+el.dataset.i, 1); renderTaskCalls(); },
  taskCallAppts() { const td = localDay(), n0 = S.taskCalls.length; for (const a of (S.appts || []).filter(x => x.date <= td && x.phone)) addTaskCall(a); renderTaskCalls(); if (S.taskCalls.length === n0) toast(t('tc_none'), 'danger'); },
  closeModal: closeModals,
  histTab(el) { S.histTab = el.dataset.tab; const root = el.closest('#historyBody'); if (!root) return; root.querySelectorAll('.hv-tab').forEach(b => b.classList.toggle('on', b === el)); root.querySelectorAll('.hv-pn').forEach(q => q.classList.toggle('on', q.id === 'hv_' + el.dataset.tab)); },
  openTasks,
  taskQuick(el) { const ta = $('#taskText'); ta.value = (ta.value ? ta.value.replace(/\s+$/, '') + ' ' : '') + t(el.dataset.k); ta.focus(); },
  async taskDone(el) { el.disabled = true; const r = await run(() => api('POST', `/api/tasks/${el.dataset.id}/done`)); if (!r) { el.disabled = false; return; } S.tasks = S.tasks.filter(k => k.id !== el.dataset.id); renderTasks(); refresh(); },
  async taskDel(el) { if (!await appConfirm(t('task_confirm_del'))) return; if (await run(() => api('DELETE', `/api/tasks/${el.dataset.id}`))) { S.tasks = S.tasks.filter(k => k.id !== el.dataset.id); renderTasks(); renderTaskList(); } },
  togSess: el => { const b = el.nextElementSibling; if (b) { b.hidden = !b.hidden; el.textContent = el.textContent.replace(/^[▾▸]/, b.hidden ? '▾' : '▸'); } },
  patHistory: el => showHistory(el.dataset.name, el.dataset.year),
  medPick(el) {   // إضافة عنصر جاهز إلى حقل الشكوى/التشخيص (يُضاف بفاصلة ولا يتكرّر) والتعديل عليه حرٌّ بعد ذلك
    const k = el.dataset.k, v = el.dataset.v, inp = $(`[data-med="${k}"]`); if (!inp) return; const cur = inp.value.trim(), parts = cur ? cur.split(/\s*[،,]\s*/) : [];
    if (parts.includes(v)) return; inp.value = cur ? cur + '، ' + v : v; (S.med = S.med || {})[k] = inp.value; inp.focus();
  },
  rsAdd() { const b = $('.rs-list', $('form[data-form=reasons]')); b.insertAdjacentHTML('beforeend', reasonRowHTML('', '')); const i = $$('.rs-name', b); if (i.length) i[i.length - 1].focus(); },
  rsUp(el) { const r = el.closest('.rs-row'); if (r && r.previousElementSibling) r.parentNode.insertBefore(r, r.previousElementSibling); },
  rsDown(el) { const r = el.closest('.rs-row'); if (r && r.nextElementSibling) r.parentNode.insertBefore(r.nextElementSibling, r); },
  rsDel(el) { const r = el.closest('.rs-row'); if (r) r.remove(); },
  rsReset() { const d = DENT(); reasonsFill((d ? REASONS_D : REASONS_G).map(r => ({ name: r[0], treat: (d ? RT_D : RT_G)[r[0]] || '' }))); },
  openSet(el) {
    if (el.dataset.m === 'set_aboutModal') aboutFill();
    if (el.dataset.m === 'set_reasonsModal') reasonsFill(REASONS.map(r => ({ name: r[0], treat: REASON_TREAT[r[0]] || '' })));
    if (el.dataset.m === 'set_medModal') { const f = $('form[data-form=medLists]'); if (f) { const ml = (S.me && S.me.medLists) || {}; $('.medCl', f).value = (ml.complaints || []).join('\n'); $('.medDl', f).value = (ml.diagnoses || []).join('\n'); } }
    const m = el.dataset.m; if (m === 'set_clinicModal') { $$('.setClinicName').forEach(i => { i.value = S.me.clinicName; }); $$('.setDoctorName').forEach(i => { i.value = S.me.name; }); }
    if (m === 'set_pricesModal') { const f = $('form[data-form=prices]'); delete f.dataset.dirty; renderPriceForm(); }
    if (m === 'set_backupModal') { protectUI(); if (window.abUI) abUI(); }
    if (m === 'set_scheduleModal') { S.schedSig = ''; syncSchedule(); }
    if (m === 'set_bookingModal') syncBooking();
    if (m === 'set_apptModal') { ensureApptModal(); syncApptMode(); translate(); }
    openModal(m);
  }, closeLightbox: () => $('#lightboxModal').classList.remove('active'),
  lightbox: async el => { try { LB.rec = el.dataset.rec; LB.img = el.dataset.img; $('#lightboxImg').src = await imgBlobUrl(el.dataset.rec, el.dataset.img); lbReset(); $('#lightboxModal').classList.add('active'); } catch (e) {} },
  async enter(el) {
    const r = await run(() => api('POST', `/api/patients/${el.dataset.id}/enter`)); if (!r) return;
    if (r.skipRequested) toast(t('t_skip_sent'), 'info'); await refresh();
  },
  async skipAllow() { const id = $('#skipQueueModal').dataset.pid; $('#skipQueueModal').classList.remove('active'); await run(() => api('POST', `/api/patients/${id}/skip`, { allow: true })); refresh(); },
  async skipDeny() { const id = $('#skipQueueModal').dataset.pid; $('#skipQueueModal').classList.remove('active'); await run(() => api('POST', `/api/patients/${id}/skip`, { allow: false })); refresh(); },
  async delPatient(el) { if (!await appConfirm(t('c_del_patient'))) return; if (await run(() => api('DELETE', `/api/patients/${el.dataset.id}`))) { toast(t('t_deleted'), 'info'); refresh(); } },
  editPatient(el) {
    const p = S.patients.find(x => x.id === el.dataset.id); if (!p) return;
    $('#editPatientId').value = p.id; $('#peName').value = p.name; $('#peYear').value = p.birthYear; $('#peGender').value = p.gender; $('#peReason').value = p.reason;
    $('#peTooth').value = p.tooth === 'غير محدد' ? '' : p.tooth; $('#pePhone').value = p.phone || ''; updateAge('pe'); openModal('editPatientModal');
  },
  showQr: el => showQr(el.dataset.id), qrPrint: printQr, bkQr: showBookQr, qrCopy: () => { if (S.qrPid === 'book') return copyText(bookLink()); const p = S.patients.find(x => x.id === S.qrPid); if (p) copyText(ticketUrl(p)); },
  qrShare: () => { if (S.qrPid === 'book') { navigator.share && navigator.share({ title: S.me.clinicName, url: bookLink() }).catch(() => {}); return; } const p = S.patients.find(x => x.id === S.qrPid); if (p && navigator.share) navigator.share({ title: S.me.clinicName, url: ticketUrl(p) }).catch(() => {}); },
  openCamera: el => openCamera(el.dataset.id), pickFile: el => pickFile(el.dataset.id), snap, closeCamera,
  async delImage(el) { if (await run(() => api('DELETE', `/api/patients/${el.dataset.id}/images/${el.dataset.img}`))) refresh(); },
  tooth(el) { const n = el.dataset.n; if (!S.teeth.has(n)) { const o = statusFromItems((S.account && S.account.teeth) || []).get(n); if (o && o.ext) { toast(t('tooth_ext_lock', { n }), 'danger'); return; } } if (S.teeth.has(n)) S.teeth.delete(n); else S.teeth.add(n); el.classList.toggle('on', S.teeth.has(n)); if (S.teeth.has(n)) unRemove(n, ''); $('#teethSum').innerHTML = teethSumText(); recalc(); },
  teethSet(el) { S.teethSet = el.dataset.v; const box = el.closest('.teeth-box'); box.outerHTML = teethHTML(); },
  soundTest(el) { const k = UISound.names, i = (S.sndI = ((S.sndI == null ? -1 : S.sndI) + 1) % k.length); UISound.play(k[i]); toast((i + 1) + '/' + k.length + ' · ' + (t('snd_names')[i] || k[i]), 'success'); },
  teethClear() { S.teeth.clear(); $$('.tooth-btn.on').forEach(x => x.classList.remove('on')); $('#teethSum').innerHTML = teethSumText(); recalc(); },
  useWal(el) { S.useWal = el.checked; recalc(); },
  walFull() { S.walAmt = null; recalc(); const i = $('[data-input=walamt]'); if (i) i.value = ''; },
  lineDel(el) { S.removed.add(el.dataset.key); recalc(); },
  lineSess(el) { const l = consLines().find(x => x.key === el.dataset.key); if (!l) return; const o = S.lov[l.key] = S.lov[l.key] || {}; o.sessions = Math.min(MAXS, Math.max(1, l.sessions + (+el.dataset.v))); S.sessPay = null; recalc(); },
  nxGap(el) { const n = nx(); n.gap = Math.min(365, Math.max(0, nxDays() + (+el.dataset.v))); nxUpdate(); },
  ldUnit(el) { const o = S.lov[el.dataset.key] = S.lov[el.dataset.key] || {}, d = S.discAll || o; d.dunit = d.dunit === 'pct' ? 'amt' : 'pct'; S.sessPay = null; recalc(); },
  ldAll(el) {
    const ls = consLines().filter(x => !x.cont), src = ls.find(x => x.key === el.dataset.key);
    if (S.discAll) { for (const l of ls) { const o = S.lov[l.key] = S.lov[l.key] || {}; o.disc = S.discAll.disc; o.dunit = S.discAll.dunit; } S.discAll = null; }
    else { const o = (src && S.lov[src.key]) || {}; S.discAll = { disc: src ? src.dval : '', dunit: src ? src.dunit : 'amt' }; void o; }
    S.sessPay = null; recalc();
  },
  lineGap(el) { const l = consLines().find(x => x.key === el.dataset.key); if (!l) return; const o = S.lov[l.key] = S.lov[l.key] || {}; o.gap = Math.min(365, Math.max(0, l.gap + (+el.dataset.v))); moneyUpdate(); },   // ➕/➖ يوم على موعد الحصة القادمة
  /* إضافة حصة إلى علاج جارٍ أثناء المعاينة (مثلاً العلاج يحتاج حصة أخرى) */
  async sessAdd(el) {
    if (!await run(() => api('POST', `/api/plans/${el.dataset.id}/sessions`, { delta: 1 }))) return; toast(t('pl_sess_added'), 'success');
    const a = S.patients.find(p => p.status === 'in'); if (a) { S.sessPay = null; loadAccount(a); }
  },
  /* حذف حصة زائدة من علاج جارٍ (لا تنزل الحصص عن الحصة الحالية) */
  async sessDel(el) {
    if (!await run(() => api('POST', `/api/plans/${el.dataset.id}/sessions`, { delta: -1 }))) return; toast(t('pl_sess_removed'), 'success');
    const a = S.patients.find(p => p.status === 'in'); if (a) { S.sessPay = null; loadAccount(a); }
  },
  /* المريض غائب عند حلول دوره: إلى آخر الصف */
  async requeue(el) {
    if (!await run(() => api('POST', `/api/patients/${el.dataset.id}/requeue`))) return; toast(t('t_requeued'), 'success'); refresh();
  },
  spayQuick(el) { const ls = consLines(), v = el.dataset.v; S.sessPay = v === 'all' ? String(r2c(ls.reduce((x, l) => x + l.cap, 0))) : v === 'zero' ? '0' : null; recalc(); const i = $('[data-input=spay]'); if (i) i.value = String(consLines().amt); },
  dpayAll(el) { const i = prevItems().find(x => String(x.id) === el.dataset.id); if (i) { S.dpay[i.id] = String(i.rem); recalc(); } },
  /* متابعة خطة جارية اليوم: نضيف سنّها وعلاجها للاختيار، ونخفي بنوداً جانبية لا يريدها الطبيب من تقاطع الاختيارين */
  planGo(el) {
    const p = ((S.account && S.account.plans) || []).find(x => x.id === el.dataset.id); if (!p) return;
    if (!treatList().includes(p.treatment)) return toast(t('pl_tr_missing', { n: p.treatment }), 'warning');
    const before = new Set(consLines().map(x => x.key));
    if (!S.treatments.includes(p.treatment)) S.treatments.push(p.treatment);
    for (const tt of (p.teeth && p.teeth.length ? p.teeth : (p.tooth ? [p.tooth] : []))) S.teeth.add(tt); if (p.tooth) S.teethSet = +p.tooth >= 51 && +p.tooth <= 85 ? 'child' : 'adult';
    const pk = flatOf(p.treatment) ? lineKey([...S.teeth].sort()[0] || '', p.treatment) : lineKey(p.tooth, p.treatment);
    S.removed.delete(pk); for (const x of consLines()) if (!before.has(x.key) && x.key !== pk) S.removed.add(x.key);
    const c = $('#consultationArea'); c.dataset.sig = ''; renderAll();
  },
  async planClose(el) {
    if (!await appConfirm(t('pl_close_q'))) return;
    if (await run(() => api('POST', `/api/plans/${el.dataset.id}/close`))) { toast(t('pl_closed_t'), 'info'); const a = S.patients.find(p => p.status === 'in'); if (a) loadAccount(a); }
  },
  async addPayment(el) {
    const rem = +el.dataset.rem, wal = +el.dataset.wallet || 0, v = await appPrompt(t('pay_prompt', { r: money(rem) }), rem, false, true); if (v == null) return;
    const fromW = wal > 0 ? await appDialog({ msg: t('pay_src_q', { a: money(Math.min(+v, rem)) }), okL: '🏺 ' + t('pay_wallet') + ' (' + money(wal) + ')', noL: '💵 ' + t('pay_cash'), cancelL: 1 }) : false; if (fromW === null) return;
    if (await run(() => api('POST', `/api/archive/${el.dataset.id}/payment`, { amount: v, wallet: fromW }))) { toast(t('t_paid'), 'success'); loadArchive(true); }
  },
  async walDeposit(el) { return walMove(el, 'dep'); },
  async walOut(el) { return walMove(el, 'out'); },
  wiz(el) { wizGo(el.dataset.s ? +el.dataset.s : (S.wizStep || 1) + (+el.dataset.d || 0)); },
  toothTr(el) { const k = lineKey(el.dataset.th, el.dataset.v); if (S.removed.has(k)) S.removed.delete(k); else S.removed.add(k); recalc(); },
  treat(el) { const v = el.dataset.v, i = S.treatments.indexOf(v); if (i >= 0) { if (S.treatments.length <= 1) return toast(t('pick_treat_min'), 'warning'); S.treatments.splice(i, 1); } else S.treatments.push(v); el.classList.toggle('selected', i < 0); el.setAttribute('aria-checked', String(i < 0)); if (i < 0) unRemove('', v); recalc(); },
  async finish(el) {
    { const n = nx(); if (n.tr && DENT() && !flatOf(n.tr) && !n.th.trim()) { toast(t('nx_need_tooth'), 'warning'); const f = $('[data-input=nxTh]'); if (f) { f.scrollIntoView({ block: 'center' }); f.focus(); } return; } }   // موعد علاج بلا سن يفتح المعاينة القادمة على السن الخطأ
    const m = moneyTotals(); if (!await finishSummary(el.dataset.id, m)) return;   // شاشة التأكيد: الرفض يُبقي الطبيب في المعاينة ليعدّل
    const r = await run(() => api('POST', `/api/patients/${el.dataset.id}/finish`, { today: localDay(), lines: m.ls.map(l => l.cont ? { plan: l.plan.id, pay: l.pay, gap: l.gap, ortho: orthoSend(l) } : { tooth: l.th, teeth: l.ths && l.ths.length > 1 ? l.ths : undefined, treatment: l.tr, total: l.tot, sessions: l.sessions, pay: l.pay, gap: l.gap, ortho: orthoSend(l) }), debts: m.ps.filter(x => x.pay > 0).map(x => x.kind === 'rec' ? { rec: x.id, pay: x.pay } : { plan: x.id, pay: x.pay }), wallet: m.w, next: nxBody(), ...medBody(), notes: ($('#consultNotes') || {}).value || '', patientNote: ($('#patientNote') || {}).value || '', rx: window.rxLines ? rxLines() : [], docs: window.docsList ? docsList() : [], rxHead: window.rxHeadSnap ? rxHeadSnap() : undefined })); if (!r) return; if (window.rxDone) rxDone();
    toast(t('t_finished'), 'success'); await refresh(); docTab('waiting');
  },
  copyCode: () => copyText(S.me.code || ''),
  bkCopy: () => { copyText(bookLink()); toast(t('bk_copied'), 'success'); },
  bkOpen: () => { window.open(bookLink(), '_blank', 'noopener'); },
  async bkSet(el) { el.disabled = true; const r = await run(() => api('PATCH', `/api/bookings/${el.dataset.id}`, { status: el.dataset.s })); if (!r) el.disabled = false; else refresh(); },
  async bkDel(el) { if (!await appConfirm(t('bk_del_q'))) return; if (await run(() => api('DELETE', `/api/bookings/${el.dataset.id}`))) refresh(); },
  async delNurse(el) { if (await appConfirm(t('c_del_nurse')) && await run(() => api('DELETE', `/api/nurses/${el.dataset.id}`))) { toast(t('t_deleted'), 'info'); loadNurses(); } },
  async payNurse(el) { const n = S.nurses.find(x => x.id === el.dataset.id); if (!n || !(await appConfirm(t('pay_mark_q', { n: n.name })))) return; if (await run(() => api('POST', `/api/nurses/${n.id}/paid`))) { toast(t('t_pay_marked'), 'success'); loadNurses(); } },
  editNurse(el) { const n = S.nurses.find(x => x.id === el.dataset.id); if (!n) return; $('#editNurseId').value = n.id; $('#editNurseName').value = n.name; $('#editNursePhone').value = n.phone || ''; $('#editNursePayDay').value = n.payDay || ''; $('#editNurseSalary').value = n.salary == null ? '' : n.salary; $('#editNursePass').value = ''; openModal('editNurseModal'); },
  editArchive(el) {
    const a = archFind(el.dataset.id); if (!a) return;
    let m = $('#archEditModal'); if (m) m.remove(); m = document.createElement('div'); m.id = 'archEditModal'; m.className = 'modal-overlay';
    const f = (id, label, val, extra) => `<div class="form-group"><label>${esc(label)}</label><input id="ae${id}" value="${esc(val == null ? '' : val)}" ${extra || ''}></div>`;
    m.innerHTML = `<div class="modal-card"><div class="modal-head"><h3>${t('ae_title')}</h3><button type="button" class="btn-action btn-ghost modal-x" data-act="closeModal" aria-label="close">✕</button></div>
      ${f('Name', t('ae_name'), a.name, 'maxlength="80"')}${f('Year', t('ae_year'), a.birthYear, 'type="number" min="1900" max="' + YEAR + '"')}
      <div class="form-group"><label>${t('sex')}</label><select id="aeGender"><option value="ذكر"${a.gender !== 'أنثى' ? ' selected' : ''}>${t('male')}</option><option value="أنثى"${a.gender === 'أنثى' ? ' selected' : ''}>${t('female')}</option></select></div>
      <input type="hidden" id="aeReason" value="${esc(a.regReason || a.reason)}">
      ${DENT() ? f('Tooth', t('tooth'), a.tooth === 'غير محدد' ? '' : a.tooth, 'maxlength="20"') : `<span hidden>${f('Tooth', '', a.tooth === 'غير محدد' ? '' : a.tooth, 'maxlength="20"')}</span>`}${f('Phone', t('ae_phone'), a.phone || '', 'type="tel" maxlength="25"')}
      ${f('Treats', t('ae_treats'), (a.treatments || [a.treatment]).join(' + '), 'maxlength="200"')}
      <div class="form-group"><label>${t('notes_l')}</label><textarea id="aeNotes" rows="3" maxlength="2000">${esc(a.notes || '')}</textarea></div>
      <div style="display:flex;gap:10px">${f('Price', t('ae_price'), a.price == null ? '' : a.price, 'type="number" min="0" step="any"')}${f('Paid', t('ae_paid'), a.paid, 'type="number" min="0" step="any"')}</div>
      <label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" id="aeFollow"${a.followUp ? ' checked' : ''}> ${t('ae_follow')}</label>
      <div class="hint" style="margin-top:6px">${t('ae_hint')}</div>
      <div class="modal-actions"><button type="button" class="btn-primary" data-act="editArchiveSave" data-id="${a.id}">${t('save')}</button><button type="button" class="btn-action btn-ghost" data-act="closeModal">${t('cancel')}</button></div></div>`;
    document.body.appendChild(m); m.classList.add('active');
  },
  async editArchiveSave(el) {
    const name = $('#aeName').value.trim(), y = parseInt($('#aeYear').value);
    if (!name || !(y >= 1900 && y <= YEAR)) return toast(t('bad_year', { y: YEAR }), 'warning');
    const body = { name, birthYear: y, gender: $('#aeGender').value, reason: $('#aeReason').value, tooth: $('#aeTooth').value.trim(), phone: $('#aePhone').value.trim(),
      treatments: $('#aeTreats').value.split(/\s*[+،,]\s*/).map(x => x.trim()).filter(Boolean), notes: $('#aeNotes').value, price: $('#aePrice').value, paid: $('#aePaid').value === '' ? 0 : $('#aePaid').value, followUp: $('#aeFollow').checked };
    if (await run(() => api('PUT', `/api/archive/${el.dataset.id}`, body))) { const m = $('#archEditModal'); if (m) m.remove(); toast(t('t_saved'), 'success'); loadArchive(true); }
  },
  async delArchive(el) {
    if (!(await appConfirm(t('c_del_arch')))) return;
    if (!(await run(() => api('DELETE', `/api/archive/${el.dataset.id}`)))) return;
    toast(t('t_deleted'), 'info'); loadArchive(true);
    const hm = $('#historyModal'), nm = el.dataset.histName;
    if (nm && hm && hm.classList.contains('active')) showHistory(nm, el.dataset.histYear);   // السجل مفتوح: نعيد تحميله بدون الحصة المحذوفة
  },
  archiveMore: () => loadArchive(false),
  archiveRange: el => {
    const iso = d => d.toLocaleDateString('en-CA'), now = new Date(), r = el.dataset.r;
    let a = '', b = '';
    if (r === 'today') a = b = iso(now);
    else if (r === 'yesterday') { const y = new Date(now); y.setDate(y.getDate() - 1); a = b = iso(y); }
    else if (r === 'week') { const w = new Date(now); w.setDate(w.getDate() - (w.getDay() + 1) % 7); a = iso(w); b = iso(now); }  // الأسبوع يبدأ السبت
    if (r === 'clear') for (const id of ['aName', 'aYear', 'aGender', 'aTooth', 'aTreat', 'aMoney', 'aReg']) { const f = $('#' + id); if (f) f.value = ''; }  // مسح كل الفلاتر والإدخالات
    $('#aFrom').value = a; $('#aTo').value = b; syncYmd(); loadArchive(true);
  },
  addTreat(el) { const f = el.closest('form'), pre = el.dataset.preset === 'ortho'; const row = document.createElement('div'); row.innerHTML = treatRowHTML('', pre ? { sessions: 12, gap: 30, ortho: true } : null); if (pre) $('.treat-name', row).value = t('ortho_name'); const n = row.firstElementChild; $('.priceRows', f).insertBefore(n, $('.priceRows .hint', f)); f.dataset.dirty = '1'; $('.treat-name', n).focus(); n.scrollIntoView({ block: 'center' }); },
  delTreat(el) { const f = el.closest('form'); if ($$('.treat-row', f).length <= 1) return toast(t('tr_last'), 'warning'); el.closest('.treat-row').remove(); f.dataset.dirty = '1'; },
  moveTreat(el) { const row = el.closest('.treat-row'), f = el.closest('form'), d = +el.dataset.d, sib = d < 0 ? row.previousElementSibling : row.nextElementSibling; if (!sib || !sib.classList.contains('treat-row')) return; if (d < 0) sib.before(row); else sib.after(row); f.dataset.dirty = '1'; },
  setLed: el => { if (LEDS[el.dataset.led]) { settings.ledColor = el.dataset.led; applySettings(); } },
  setTheme: el => { settings.theme = el.dataset.theme; settings.themeColor = ''; applySettings(); }, askNotif,
  installApp: async () => {
    if (isStandalone()) return;
    if (!S.installEvt) { toast(t(IS_IOS ? 'install_ios' : 'install_manual'), 'info'); return; }
    const e = S.installEvt; S.installEvt = null; e.prompt(); try { await e.userChoice; } catch (x) {} updateInstallUI();
  },
  async exportData() { const b = await run(() => api('GET', '/api/backup', undefined, { blob: true })); if (b) download(withUi(b), `clinic_backup_${new Date().toISOString().slice(0, 10)}.json`); },
  importData() {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = async () => {
      const f = i.files[0]; if (!f || !await appConfirm(t('c_restore'))) return;
      let txt = ''; const r = await run(async () => api('POST', '/api/restore', undefined, { text: (txt = await f.text()) })); if (r) { restoreUi(txt); toast(t('restored', { p: r.patients, a: r.archive }), 'success'); const sk = r.skipped; if (sk && (sk.patients || sk.archive || sk.images)) toast(t('restored_skip', { p: sk.patients, a: sk.archive, i: sk.images }), 'warning'); await reloadMe(); loadArchive(true); }
    }; i.click();
  },
  async toggleProtect() {
    const on = !(S.me && S.me.protect), pw = await appPrompt(t(on ? 'prot_pw_on' : 'prot_pw_off'), '', true); if (!pw) return;
    const r = await run(() => api('POST', '/api/clinic/protect', { password: pw, on })); if (!r) return;
    S.me.protect = !!r.protect; S.unlock = ''; protectUI(); toast(t('t_saved'), 'success');
  },
  async wipeData() { const pw = await appPrompt(t('c_wipe'), '', true); if (!pw) return; if (await run(() => api('POST', '/api/clinic/wipe', { password: pw }))) { toast(t('t_deleted'), 'info'); refresh(); loadArchive(true); } },
  async deleteAccount() { const pw = await appPrompt(t('c_delacc'), '', true); if (!pw) return; if (await run(() => api('POST', '/api/clinic/wipe', { password: pw, account: true }))) forceLogout(true); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const f = ACT[el.dataset.act]; if (f) { if (el.tagName === 'A') e.preventDefault(); f(el, e); }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.input === 'age') updateAge(el.dataset.pre);
  else if (el.dataset.input === 'archive') loadArchive(true);
  else if (el.dataset.input === 'apptq') { S.apptQ = el.value; renderAppts(); }
  else if (el.dataset.input === 'nxTr') { const n = nx(); n.tr = el.value; n.gap = null; if (n.tr && !n.th) n.th = [...S.teeth].sort().join(' '); nxUpdate(); }
  else if (el.dataset.input === 'nxTh') { nx().th = el.value; }
  else if (el.dataset.input === 'ldisc') { if (S.discAll) S.discAll.disc = el.value; else (S.lov[el.dataset.key] = S.lov[el.dataset.key] || {}).disc = el.value; S.sessPay = null; moneyUpdate(); }
  else if (el.dataset.input === 'ltotal') { (S.lov[el.dataset.key] = S.lov[el.dataset.key] || {}).total = el.value; moneyUpdate(); }
  else if (el.dataset.input === 'oin') { const o = S.lov[el.dataset.key] = S.lov[el.dataset.key] || {}; if (el.dataset.wire) { const v = wireFmt(el.value); if (v !== el.value) el.value = v; } (o.ortho = o.ortho || {})[el.dataset.f] = el.value; }
  else if (el.dataset.input === 'spay') { S.sessPay = el.value === '' ? null : el.value; moneyUpdate(); }
  else if (el.dataset.input === 'walamt') { S.walAmt = el.value === '' ? null : el.value; moneyUpdate(); }
  else if (el.dataset.input === 'dpay') { S.dpay[el.dataset.id] = el.value; moneyUpdate(); }
});
document.addEventListener('change', e => {
  const el = e.target, c = el.dataset.change;
  if (c === 'apptDate') { if (el.value) run(() => api('PUT', `/api/appts/${el.dataset.id}`, { date: el.value })).then(r => r && refresh()); return; }
  if (c === 'themeColor') { settings.themeColor = el.value; settings.theme = 'custom'; } else if (c === 'dark') settings.darkMode = el.checked; else if (c === 'lang') settings.lang = el.value; else if (c === 'sound') settings.sound = el.checked; else if (c === 'autoQr') settings.autoQr = el.checked; else if (el.dataset.input === 'archive') { loadArchive(true); return; } else return;
  applySettings();
});
document.addEventListener('submit', async e => {
  const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault();
  const kind = f.dataset.form;
  if (kind === 'loginDoctor') {
    jset('cc_last', { u: $('#lUser').value.trim() });
    try { await afterLogin(await api('POST', '/api/login/doctor', { username: $('#lUser').value, password: $('#lPass').value }, { anon: true })); } catch (x) { authError(x); }
  } else if (kind === 'sendTask') {
    const text = $('#taskText').value.trim(); if (!text && !S.taskCalls.length) { toast(t('tc_need'), 'danger'); return; }
    if (await run(() => api('POST', '/api/tasks', { text, to: $('#taskTo').value, calls: S.taskCalls }))) { $('#taskText').value = ''; S.taskCalls = []; renderTaskCalls(); toast(t('task_sent'), 'success'); await refresh(); renderTaskList(); }
  } else if (kind === 'loginNurse') {
    jset('cc_last_n', { c: $('#nCode').value.trim(), n: $('#nName').value.trim() });
    try { await afterLogin(await api('POST', '/api/login/nurse', { code: $('#nCode').value, name: $('#nName').value, password: $('#nPass').value }, { anon: true })); } catch (x) { authError(x); }
  } else if (kind === 'register') {
    if ($('#rPass').value !== $('#rPass2').value) return void ($('#authErr').textContent = t('pass_mismatch'));
    try {
      const rr = await api('POST', '/api/register', { clinicName: $('#rClinic').value, doctorName: $('#rDoctor').value, specialty: ($('#rSpecialty') || {}).value || 'dental', username: $('#rUser').value, password: $('#rPass').value, registrationCode: $('#rCode').value }, { anon: true });
      if (rr && rr.pending) { $$('input[type=password]').forEach(i => { i.value = ''; }); authMode('doctor'); $('#lUser').value = $('#rUser').value; const ae = $('#authErr'); ae.textContent = t('reg_pending'); ae.classList.add('ok'); }
      else await afterLogin(rr);
    } catch (x) { authError(x); }
  } else if (kind === 'addPatient') {
    const pre = f.dataset.pre, v = readPatient(pre); if (!v) return;
    lastOwnAdd = Date.now();
    const r = await run(() => api('POST', '/api/patients', v)); if (!r) return;
    ['Name', 'Year', 'Tooth', 'Phone'].forEach(k => { $('#' + pre + k).value = ''; }); updateAge(pre); { const gs = $('#' + pre + 'Gender'); if (gs) { gs.value = 'ذكر'; delete gs.dataset.manual; gs.dataset.auto = ''; gs.classList.remove('gender-auto'); } }
    toast(t('t_registered'), 'success'); await refresh(); if (settings.autoQr) showQr(r.id); if (pre === 'pd') docTab('waiting');
  } else if (kind === 'editPatient') {
    const v = readPatient('pe'); if (!v) return;
    if (await run(() => api('PUT', `/api/patients/${$('#editPatientId').value}`, v))) { closeModals(); toast(t('t_saved'), 'success'); refresh(); }
  } else if (kind === 'addNurse') {
    const r = await run(() => api('POST', '/api/nurses', { name: $('#newNurseName').value, phone: $('#newNursePhone').value, password: $('#newNursePass').value, payDay: $('#newNursePayDay').value, salary: $('#newNurseSalary').value, tz: -new Date().getTimezoneOffset() }));
    if (r) { f.reset(); toast(t('t_nurse_added'), 'success'); loadNurses(); }
  } else if (kind === 'editNurse') {
    const body = { name: $('#editNurseName').value, phone: $('#editNursePhone').value, payDay: $('#editNursePayDay').value, salary: $('#editNurseSalary').value, tz: -new Date().getTimezoneOffset() }; if ($('#editNursePass').value) body.password = $('#editNursePass').value;
    if (await run(() => api('PUT', `/api/nurses/${$('#editNurseId').value}`, body))) { closeModals(); toast(t('t_saved'), 'success'); loadNurses(); }
  } else if (kind === 'clinicInfo') {
    const r = await run(() => api('PUT', '/api/clinic', { clinicName: $('.setClinicName', f).value, doctorName: $('.setDoctorName', f).value }));
    if (r) { S.me = { ...S.me, ...r }; applySettings(); toast(t('t_saved'), 'success'); }
  } else if (kind === 'medLists') {
    const lines = c => c.value.split('\n').map(x => x.trim()).filter(Boolean);
    const r = await run(() => api('PUT', '/api/medlists', { complaints: lines($('.medCl', f)), diagnoses: lines($('.medDl', f)) }));
    if (r) { S.me.medLists = r; toast(t('med_lists_saved'), 'success'); const c = $('#consultationArea'); if (c) c.dataset.sig = ''; renderAll(); closeModals(); }
  } else if (kind === 'reasons') {
    const rows = reasonsRead(); if (!rows.length) return toast(t('rs_min'), 'warning');
    const r = await run(() => api('PUT', '/api/reasons', { reasons: rows }));
    if (r) { S.me.reasons = r.reasons; applyReasons(); renderPatientForms(); const c = $('#consultationArea'); if (c) c.dataset.sig = ''; renderAll(); closeModals(); toast(t('rs_saved'), 'success'); }
  } else if (kind === 'prices') {
    const treatments = [], list = {}, seen = new Set();
    for (const row of $$('.treat-row', f)) {
      const name = $('.treat-name', row).value.trim().replace(/\s+/g, ' '), orig = row.dataset.orig;
      if (!name) { toast(t('tr_empty_name'), 'danger'); return; }
      const key = orig && name === treatLabel(orig) ? orig : name;   // الاسم الافتراضي غير المعدَّل يحتفظ بمفتاحه الأصلي
      if (seen.has(key.toLowerCase())) { toast(t('e_duplicate'), 'danger'); return; } seen.add(key.toLowerCase());
      treatments.push(key); (list[key] = list[key] || {}).sessions = Math.min(MAXS, Math.max(1, parseInt($('.treat-sess', row).value) || 1));
      if (!DENT()) list[key].ortho = false; else { const oc = $('.treat-ortho', row); if (list[key].sessions < 6) { oc.checked = false; list[key].ortho = false; } else { if (list[key].sessions >= 6 && !oc.checked && row.dataset.oset !== '1') { oc.checked = (await appDialog({ msg: t('ortho_q', { n: name, s: list[key].sessions }), okL: t('ortho_yes'), noL: t('ortho_no') })) === true; row.dataset.oset = '1'; } if (oc.checked) list[key].ortho = true; else if (row.dataset.oset === '1') list[key].ortho = false; } }   // علاج ≥ 6 حصص: نسأل مرة واحدة هل هو تقويم
      { const g = parseInt($('.treat-gap', row).value); list[key].gap = Number.isInteger(g) ? Math.min(365, Math.max(0, g)) : 7; } list[key].flat = $('.treat-flat', row).checked; list[key].lab = $('.treat-lab', row).checked; list[key].col = { on: $('.treat-col-on', row).checked, part: $('.treat-col-part', row).value, done: $('.treat-col-done', row).value }; $$('input[data-cat]', row).forEach(i => { if (i.value !== '') (list[key] = list[key] || {})[i.dataset.cat] = i.value; });
    }
    if (!treatments.length) { toast(t('tr_last'), 'danger'); return; }
    const r = await run(() => api('PUT', '/api/prices', { currency: $('.priceCur', f).value, list, treatments }));
    if (r) { S.me.prices = r; delete f.dataset.dirty; toast(t('t_prices_saved'), 'success'); S.treatments = S.treatments.filter(v => treatList().includes(v)); if (!S.treatments.length) S.treatments = [treatList()[0]]; fillTreatFilter(); renderPriceForm(); recalc(); const c = $('#consultationArea'); if (c) c.dataset.sig = ''; renderAll(); closeModals(); }
  } else if (kind === 'schedule') {
    const days = $$('.schedDays input:checked', f).map(x => +x.value), enabled = $('.schedEnabled', f).checked;
    if (enabled && !days.length) { toast(t('e_invalid_input'), 'danger'); return; }
    const r = await run(() => api('PUT', '/api/schedule', { enabled, days, from: $('.schedFrom', f).value, to: $('.schedTo', f).value, tz: -new Date().getTimezoneOffset() }));
    if (r) { S.schedule = r; S.schedSig = ''; syncSchedule(); toast(t('t_sched_saved'), 'success'); }
  } else if (kind === 'apptMode') {
    const days = $$('.apptDays input:checked', f).map(x => +x.value), enabled = $('.apptEnabled', f).checked;
    if (enabled && !days.length) { toast(t('e_invalid_input'), 'danger'); return; }
    const r = await run(() => api('PUT', '/api/appt-mode', { enabled, days, tz: -new Date().getTimezoneOffset() }));
    if (r) { S.apptMode = r; syncApptMode(); updateRegGate(); toast(t('appt_saved'), 'success'); closeModals(); }
  } else if (kind === 'booking') {
    const days = $$('.bkDays input:checked', f).map(x => +x.value), enabled = $('.bkEnabled', f).checked;
    if (enabled && !days.length) { toast(t('e_invalid_input'), 'danger'); return; }
    const r = await run(() => api('PUT', '/api/booking', { wa: $('.bkWa', f).checked, enabled, days, from: $('.bkFrom', f).value, to: $('.bkTo', f).value, slot: +$('.bkSlot', f).value, ahead: +$('.bkAhead', f).value, per: +$('.bkPer', f).value, links: Object.fromEntries($$('[data-bl]', f).map(i => [i.dataset.bl, i.value])), tz: -new Date().getTimezoneOffset() }));
    if (r) { S.booking = r; toast(t('bk_saved'), 'success'); renderBookings(); closeModals(); }
  } else if (kind === 'changePass') {
    if (await run(() => api('POST', '/api/account/password', { oldPassword: $('.oldPass', f).value, newPassword: $('.newPass', f).value }))) { f.reset(); toast(t('t_saved'), 'success'); }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModals(); $('#lightboxModal').classList.remove('active'); } });
/* النوافذ لا تُغلق بالنقر على الخلفية إطلاقاً (كانت تختفي فجأة أثناء الكتابة): تُغلق بأزرار «إلغاء/×/حفظ» أو بمفتاح Esc فقط. */

/* ===================== التثبيت وبدء التشغيل ===================== */
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.installEvt = e; updateInstallUI(); });
window.addEventListener('appinstalled', () => { S.installEvt = null; S.installed = true; updateInstallUI(); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

(async function init() {
  applySettings();
  const last = jget('cc_last', null), ln = jget('cc_last_n', null);
  if (last) $('#lUser').value = last.u || ''; if (ln) { $('#nCode').value = ln.c || ''; $('#nName').value = ln.n || ''; }
  try {
    S.config = await api('GET', '/api/config', undefined, { anon: true });
    $('#rCodeGroup').style.display = S.config.registration === 'code' ? 'flex' : 'none';
    if (!S.config.hasClinics && !S.token) authMode('register');
  } catch (e) { if (!S.token) $('#authErr').textContent = errMsg(e); }
  await boot();
})();

/* ===== ترويسة ذكية (جوال): إخفاء عند التمرير لأسفل، وإظهار عند التمرير لأعلى أو عند أعلى الصفحة ===== */
(function smartHeader() {
  const mq = window.matchMedia('(max-width:700px)');
  ['doctorScreen', 'nurseScreen'].forEach(id => {
    const sc = document.getElementById(id), hero = sc && sc.querySelector('.hero'); if (!hero) return;
    let last = 0, acc = 0, tick = false;
    const show = () => { if (hero.classList.contains('hide')) hero.classList.remove('hide'); if (sc.classList.contains('hero-gone')) sc.classList.remove('hero-gone'); };   // بدون تعديل فارغ: classList.remove على صنف غير موجود يُطلق MutationObserver فيدور في حلقة لا نهائية
    sc.addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        tick = false; const y = sc.scrollTop, d = y - last; last = y;
        if (!mq.matches || y < 0) return show();           // مطاطية iOS أو شاشة كبيرة
        if (y <= 24) { acc = 0; return show(); }
        if (sc.scrollHeight - sc.clientHeight < 160) return show();   // محتوى قصير: لا داعي للإخفاء
        if ((d > 0) !== (acc > 0)) acc = 0; acc += d;       // تجميع الاتجاه لتجاهل الاهتزازات الصغيرة
        if (acc > 12 && y > 80) { hero.classList.add('hide'); sc.classList.add('hero-gone'); } else if (acc < -8) show();
      });
    }, { passive: true });
    mq.addEventListener && mq.addEventListener('change', show);
    new MutationObserver(show).observe(sc, { attributes: true, attributeFilter: ['class'] });   // عند فتح/إغلاق الشاشة
  });
  window.showHero = () => document.querySelectorAll('#doctorScreen>.hero,#nurseScreen>.hero').forEach(h => h.classList.remove('hide'));
})();

/* منع تغيير قيمة حقل الأرقام بعجلة الماوس (السكرول) */
document.addEventListener('wheel', ev => { const a = document.activeElement; if (a && a.tagName === 'INPUT' && a.type === 'number' && ev.target === a) a.blur(); }, { passive: true, capture: true });

/* معاينة الصور: تكبير (عجلة/قرص/نقرتان) + سحب + تدوير */
const LB = { z: 1, x: 0, y: 0, r: 0, rec: '', img: '', busy: false };
function lbApply() { const sv = $('#lbSave'); if (sv) sv.hidden = ((LB.r % 360) + 360) % 360 === 0; $('#lightboxImg').style.transform = `translate(${LB.x}px,${LB.y}px) rotate(${LB.r}deg) scale(${LB.z})`; }
async function lbSaveRot() {
  if (LB.busy) return; const deg = ((LB.r % 360) + 360) % 360; if (!deg || !LB.rec) return; LB.busy = true;
  const sv = $('#lbSave'); sv.disabled = true;
  try {
    const im = $('#lightboxImg'), w = im.naturalWidth, h = im.naturalHeight, sw = deg === 90 || deg === 270, cv = document.createElement('canvas');
    cv.width = sw ? h : w; cv.height = sw ? w : h; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
    cx.translate(cv.width / 2, cv.height / 2); cx.rotate(deg * Math.PI / 180); cx.drawImage(im, -w / 2, -h / 2);
    const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.92)); if (!blob) throw new Error('canvas');
    await api('PUT', `/api/records/${LB.rec}/images/${LB.img}`, undefined, { raw: blob });
    const k = LB.rec + '/' + LB.img, old = blobCache.get(k); blobCache.delete(k); if (old) old.then(u => setTimeout(() => URL.revokeObjectURL(u), 3000)).catch(() => {});
    const u = URL.createObjectURL(blob); blobCache.set(k, Promise.resolve(u));
    $$(`img[data-rec="${LB.rec}"][data-img="${LB.img}"]`).forEach(e => { e.src = u; }); im.src = u; lbReset();
    toast(settings.lang === 'en' ? 'Rotated image saved ✅' : 'تم حفظ الصورة بعد التدوير ✅', 'success');
  } catch (e) { if (e && e.code !== 'unauthorized' && e.code !== 'locked') toast(errMsg(e), 'danger'); }
  finally { LB.busy = false; sv.disabled = false; }
}
function lbReset() { LB.z = 1; LB.x = 0; LB.y = 0; LB.r = 0; lbApply(); }
function lbZoom(f) { LB.z = Math.min(8, Math.max(0.3, LB.z * f)); if (LB.z <= 1.02 && LB.z >= 0.98) { LB.z = 1; LB.x = LB.y = 0; } lbApply(); }
(function lbInit() {
  const m = $('#lightboxModal'), st = $('#lbStage'), pts = new Map(); let pd = 0, moved = false, lastTap = 0;
  m.addEventListener('click', e => { if (e.target === m) { m.classList.remove('active'); return; } const b = e.target.closest('[data-lb]'); if (!b) return; const k = b.dataset.lb;
    if (k === 'in') lbZoom(1.4); else if (k === 'out') lbZoom(1 / 1.4); else if (k === 'rl') { LB.r -= 90; lbApply(); } else if (k === 'rr') { LB.r += 90; lbApply(); } else if (k === 'save') lbSaveRot(); else lbReset(); });
  st.addEventListener('wheel', e => { e.preventDefault(); lbZoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
  let downImg = false;
  st.addEventListener('pointerdown', e => { downImg = e.target.id === 'lightboxImg'; st.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = false; if (pts.size === 2) { const [p, q] = [...pts.values()]; pd = Math.hypot(p[0] - q[0], p[1] - q[1]); } });
  st.addEventListener('pointermove', e => { const o = pts.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
    if (pts.size === 2) { pts.set(e.pointerId, n); const [p, q] = [...pts.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (pd) lbZoom(d / pd); pd = d; moved = true; }
    else if (pts.size === 1) { const dx = n[0] - o[0], dy = n[1] - o[1]; if (Math.abs(dx) + Math.abs(dy) > 0) { if (LB.z > 1 || moved) { LB.x += dx; LB.y += dy; lbApply(); } if (Math.abs(dx) + Math.abs(dy) > 2) moved = true; } pts.set(e.pointerId, n); } });
  const up = e => { pts.delete(e.pointerId); pd = 0; if (!pts.size && !moved && e.type === 'pointerup' && !downImg) { m.classList.remove('active'); return; } if (!pts.size && !moved && e.type === 'pointerup' && downImg) { const t = Date.now(); if (t - lastTap < 300) { LB.z > 1 ? lbReset() : (LB.z = 2.5, lbApply()); lastTap = 0; } else lastTap = t; } };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  document.addEventListener('keydown', e => { if (!m.classList.contains('active')) return; if (e.key === '+' || e.key === '=') lbZoom(1.4); else if (e.key === '-') lbZoom(1 / 1.4); else if (e.key.toLowerCase() === 'r') { LB.r += 90; lbApply(); } });
})();
/* حقل التاريخ في المواعيد: يُعرض بصيغة YYYY/MM/DD (الحقل الأصلي شفاف فوقه ويفتح منتقي التاريخ) */
document.addEventListener('click', e => { const i = e.target; if (i && i.matches && i.matches('.ymd-pick > input')) { try { i.showPicker(); } catch (x) {} } });
/* حقول التاريخ في الفلاتر (الأرشيف والإحصائيات): عرض YYYY/MM/DD ومزامنته عند التغيير أو عند الضبط برمجياً */
function syncYmd() { document.querySelectorAll('.ymd-pick.live').forEach(w => { const i = w.querySelector('input'), sh = w.querySelector('.ymd-show'); if (i && sh) { sh.textContent = i.value ? ymdS(i.value) : 'YYYY/MM/DD'; sh.classList.toggle('has', !!i.value); } }); }
document.addEventListener('input', e => { if (e.target && e.target.closest && e.target.closest('.ymd-pick.live')) syncYmd(); });
document.addEventListener('change', e => { if (e.target && e.target.closest && e.target.closest('.ymd-pick.live')) syncYmd(); });

/* ===================== التعرف التلقائي على الجنس من الاسم (تسجيل الممرضة/الطبيب) =====================
   قواعد بسيطة بلا اتصال: قوائم أسماء شائعة (عربية ولاتينية) + قاعدة «عبد…»/«نور الدين»/«بنت»/«أم» + ختام «ة» لأسماء غير معروفة.
   لا يغيّر الاختيار إن اختاره المستخدم يدوياً، ولا يفعل شيئاً إن لم يعرف الاسم. */
const GN = (() => {
  const norm = s => String(s || '').normalize('NFKD').replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ئ/g, 'ي').replace(/ؤ/g, 'و').toLowerCase().replace(/[̀-ͯ]/g, '').replace(/[^a-zء-ي\s'-]/g, ' ').replace(/['-]/g, '').replace(/\s+/g, ' ').trim();
  const set = s => new Set(s.split(/\s+/).map(norm).filter(Boolean));
  const F = set(`فاطمه فاطيمه فطيمه خديجه عايشه مريم سارا ساره امينه نور نوره هدي سعاد سميره كريمه فريده ناديه ليلي سلمي اسماء حنان حنين رقيه زينب سهام ورده وفاء ايمان امال امل هاجر اسيا سميه لاميه سهيله نوال نسيمه فتيحه فضيله حياه حوريه جميله صليحه صبرينه لبني رحمه ريما رانيا دنيا ياسمين شيماء شهيناز شهرزاد سعديه زهره زهيره زليخه خيره خالده حليمه حبيبه جازيه جوهره بشري بسمه بثينه ايناس احلام ملاك مروه منال مني مونيه مليكه ملكه مباركه نجاه نجيه نبيله نصيره نعيمه نفيسه هند هديه هاله هبه وهيبه يسري يمينه يسمينه سلوي سناء سلاف سوسن رشيده رابحه راضيه دليله دلال ديهيه غنيه فوزيه كلثوم لمياء لويزه لطيفه مسعوده مهديه ميساء نسرين نريمان نادين تسنيم ثريا جهيده حسناء حفيظه حكيمه خوله دعاء رجاء ريم ريمه سعيده شريفه صفيه صونيا ضحي عفاف عقيله علجيه عفيفه غاده فهيمه قمر كنزه لينا ليندا نجوي ندي هيبه وئام اسيل رزيقه زكيه زبيده فله عبير عزيزه عاليه وسيله وحيده سمر سهي شيرين شهد غزل نهي هنيه
    fatima fatma khadidja khadija khedidja aicha amina sara sarah meriem mariam meryem maryam nour houda souad samira karima farida nadia leila lila salma asma hanane hanan ines imane iman amel hadjer hajer asia soumia soumaya nawel nassima nacera fatiha fadila hayet houria djamila sabrina lamia rym rania dounia yasmine yasmina chaima cherifa zohra zineb wafa wissem sihem selma naima malika mounia manel lydia linda lina katia kenza ghania farah dalila dihia celia siham sonia sabah rabia radia rachida nabila nadjat nesrine nassrine ikram afaf aya assia hakima halima hania houssna ilham khaoula meriam nihad rahma rima safia sabiha sana sihame thiziri tinhinane wiam wahiba yousra zahra zakia zoulikha`);
  const M = set(`محمد احمد علي عمر عثمان عمار يوسف ابراهيم اسماعيل اسحاق يعقوب موسي عيسي يحيي زكرياء زكريا ادريس ياسين مصطفي كريم رشيد سمير سفيان سليمان صالح طارق توفيق جمال جلال حسين حسن حسان حمزه طلحه اسامه معاويه عروه قتيبه حذيفه خليفه يزيد بلال بلقاسم بوبكر ابوبكر اسلام ايوب ايمن انس اكرم الياس امين انيس اياد ايهاب باسل بشير بدر بوعلام بوجمعه جابر جعفر جواد حكيم حليم خالد خليل دحمان رضا رابح رمضان زين سامي سعد سعيد سعدي سلمان سيف شعيب شكيب صابر صادق ضياء طه عادل عاشور عامر عباس عبدو عدنان عزيز عصام علاء عماد عمران غانم فاروق فارس فؤاد فيصل فريد فتحي فاتح قاسم قدور كمال لخضر لطفي لقمان ماجد مالك مبروك محسن محمود مختار مراد مسعود مصعب معمر منصور مهدي موفق ميلود ناصر نبيل نذير نصر نعمان نوفل هارون هشام هلال وليد وسيم وائل ياسر يونس اسعد اشرف الطاهر الطيب الهادي العربي العيد بن
    mohamed mohammed mohamad ahmed ahmad ali omar othmane othman youcef youssef ibrahim ismail ishak yacine mustapha moustafa karim rachid samir sofiane slimane salah tarek toufik djamal hocine hassan hamza oussama abdelkader abderrahmane abdelhak amine anis ayoub islam aymen anes akram ilyes lyes bilal bachir yazid walid wassim yassine younes nabil nadir nassim nacer mourad massinissa lounes lotfi hichem hakim fares farid fouad faycal chakib adel amar amir amer badr djalal elias khaled khalil mehdi mahdi mounir mohcen mokhtar moussa issa yahia zakaria idriss said saad sami smail sid ahmed redouane riad rabah ramdane samy seif tahar taha yanis yahya`);
  const AMB = new Set(['نور', 'nour', 'نهاد', 'امل', 'amel', 'rahma']);   // أسماء مشتركة: تُحسم بالسياق فقط
  const PART = new Set(['بن', 'ابن', 'بنت', 'ولد', 'بو', 'ايت', 'اولاد', 'ال', 'ben', 'bint', 'ould', 'ait', 'bou']);
  const kind = (w, nx) => {
    if (!w) return '';
    if (w === 'نور' && nx && /^(ال)?دين$/.test(nx.replace(/^ال/, ''))) return 'm';
    if (/^عبد/.test(w) && w.length > 3 || w === 'عبد' || /^abd(el|ul|e)?/.test(w) && w.length > 4) return 'm';
    if (M.has(w) && !(w === 'بن')) return 'm';
    if (F.has(w)) return 'f';
    return '';
  };
  return function guess(name) {
    const raw = String(name || '').trim(); if (raw.length < 2) return '';
    const toks = norm(raw).split(' ').filter(Boolean); if (!toks.length) return '';
    const rawT = raw.replace(/[ً-ٰٟـ]/g, '').split(/\s+/);
    if (toks.some(x => x === 'بنت' || x === 'bint')) return 'f';
    if (toks[0] === 'ام' || toks[0] === 'um') return 'f';
    let skipNext = false;
    for (let i = 0; i < toks.length; i++) {
      const w = toks[i];
      if (PART.has(w)) { if (w !== 'ال') skipNext = true; continue; }   // ما بعد «بن/ابن» اسم الأب أو اللقب
      if (skipNext) { skipNext = false; continue; }
      const k = kind(w, toks[i + 1]); if (k) return k;
    }
    // اسم غير معروف: ختام «ة» في أول كلمة (وليس في قائمة الذكور)
    const first = (rawT[0] || '').replace(/^ال/, '');
    if (/[ةه]$/.test(first) && first.length > 3 && /ة$/.test(first) && !M.has(norm(first))) return 'f';
    return '';
  };
})();
const guessGender = GN;
document.addEventListener('input', e => {
  const el = e.target; if (!el || !el.id || !/^p[dn]Name$/.test(el.id)) return;
  const pre = el.id.slice(0, 2), sel = $('#' + pre + 'Gender'); if (!sel || sel.dataset.manual === '1') return;
  const g = guessGender(el.value);
  if (g) { const v = g === 'f' ? 'أنثى' : 'ذكر'; if (sel.value !== v) sel.value = v; sel.dataset.auto = '1'; sel.classList.add('gender-auto'); }
  else { sel.dataset.auto = ''; sel.classList.remove('gender-auto'); }
});
document.addEventListener('change', e => { const el = e.target; if (el && el.id && /^p[dn]Gender$/.test(el.id) && e.isTrusted) { el.dataset.manual = '1'; el.classList.remove('gender-auto'); } });
document.addEventListener('reset', e => { $$('select[id$=Gender]', e.target).forEach(s => { delete s.dataset.manual; s.dataset.auto = ''; s.classList.remove('gender-auto'); }); });


/* ===================== عن البرنامج ===================== */
/* إيقاف اقتراحات المتصفح السابقة (autofill) في كل الحقول، بما فيها المولَّدة لاحقاً؛ تبقى حقول كلمة المرور وما حُدِّد autocomplete فيه صراحةً */
const acOff = el => {
  if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') || el.hasAttribute('autocomplete')) return;
  if (el.type === 'password' || (el.form && el.form.querySelector('input[type=password]'))) return;
  el.setAttribute('autocomplete', 'off');
};
['focusin', 'pointerdown', 'touchstart'].forEach(ev => document.addEventListener(ev, e => acOff(e.target), true));
document.querySelectorAll('input,textarea').forEach(acOff);
const APP_VER = 'v228';
Object.assign(L.ar, { set_about: 'عن البرنامج' });
Object.assign(L.en, { set_about: 'About' });
const ABOUT = {
  ar: { name: 'عيادتي الذكية', tag: 'عيادتك… بين يديك', intro: 'نظام متكامل لإدارة العيادة من الهاتف أو الحاسوب. يربط الطبيب والممرضة في الوقت الحقيقي، ويعمل كتطبيق على الشاشة الرئيسية دون تثبيت معقّد، بالعربية والإنجليزية.',
    ver: 'النسخة', feats: [
    ['⏱️', 'قائمة انتظار فورية', 'تسجّل الممرضة المريض فيظهر عند الطبيب في لحظته، مع تنبيهات وإشعارات نظام تصل حتى والتطبيق مغلق.'],
    ['🎫', 'تذكرة QR للمريض', 'يتابع دوره من هاتفه دون أن تظهر له بيانات غيره أو الأسعار.'],
    ['🧠', 'تعرّف تلقائي على الجنس', 'يُحدَّد الجنس من الاسم عند التسجيل مع إمكانية التعديل.'],
    ['🩺', 'المعاينة والملف الطبي', 'سجل المريض والصور والأشعة (تكبير وتدوير وحفظ)، ومخطط الأسنان بألوان العلاجات، وتخصيص لأي تخصص طبي.'],
    ['🦷', 'خطط علاج ومواعيد', 'حصص وأسعار لكل علاج، تقويم بجدول الأسلاك، علاج واحد لعدة أسنان، ومواعيد تُحسب تلقائياً مع شريط «متابعة العلاج».'],
    ['💰', 'حسابات مالية', 'دفع على دفعات، وعاء مسبق الدفع، مدينون ودائنون، وأرشيف بالمستحق والمحصَّل والمتبقي.'],
    ['💊', 'وصفات طبية', 'مصمّم تخطيط بالسحب والإفلات، وبحث بالأسماء التجارية في قائمة الأدوية الجزائرية (Nomenclature)، وطباعة بالمقاس المناسب.'],
    ['📊', 'إحصائيات', 'تقارير الزيارات والإيرادات والأيام والساعات.'],
    ['💾', 'نسخ احتياطي تلقائي', 'نسخة يومية تشمل كل شيء، واستعادة كاملة، وحماية الأرشيف بكلمة مرور.'],
    ['🎨', 'واجهة مخصّصة', 'لون واحد يولّد الواجهة كلها (فاتح وداكن)، والتواريخ بصيغة YYYY/MM/DD.']],
    quote: 'الطبيب لا يحتاج أن يكون في العيادة… ليعرف ما يحدث فيها.' },
  en: { name: 'My Smart Clinic', tag: 'Your clinic… in your hands', intro: 'An all-in-one clinic management system for phone or desktop. It links doctor and nurse in real time and runs as a home-screen app with no complicated setup, in Arabic and English.',
    ver: 'Version', feats: [
    ['⏱️', 'Live waiting queue', 'The nurse registers a patient and the doctor sees it instantly, with alerts and system notifications even when the app is closed.'],
    ['🎫', 'Patient QR ticket', 'Patients follow their turn from their phone without seeing anyone else’s data or prices.'],
    ['🧠', 'Automatic gender detection', 'Gender is guessed from the name at registration and can be changed.'],
    ['🩺', 'Consultation & medical file', 'Patient record, images and X-rays (zoom, rotate, save), a colour-coded dental chart, and support for any specialty.'],
    ['🦷', 'Treatment plans & appointments', 'Sessions and prices per treatment, orthodontic wire table, one treatment for several teeth, and auto-scheduled appointments with a follow-up bar.'],
    ['💰', 'Finance', 'Instalment payments, prepaid patient wallet, debtors and creditors, and an archive with due, collected and outstanding.'],
    ['💊', 'Prescriptions', 'Drag-and-drop layout designer, brand-name search in the Algerian drug nomenclature, and print at the right paper size.'],
    ['📊', 'Statistics', 'Visits, revenue, weekdays and hours.'],
    ['💾', 'Automatic backup', 'Daily full backup, complete restore, and password-protected archive.'],
    ['🎨', 'Custom look', 'One colour drives the whole UI (light and dark); dates as YYYY/MM/DD.']],
    quote: 'The doctor doesn’t need to be at the clinic… to know what is happening in it.' }
};
function aboutFill() {
  const a = ABOUT[settings.lang === 'en' ? 'en' : 'ar'], b = $('#set_aboutModal .about-body'); if (!b) return;
  b.innerHTML = `<div class="ab-hero"><div class="ab-name">${esc(a.name)}</div><div class="ab-ver">${esc(a.ver)} <b dir="ltr">${APP_VER}</b></div><div class="ab-tag">${esc(a.tag)}</div></div>
    <p class="ab-intro">${esc(a.intro)}</p>
    <ul class="ab-list">${a.feats.map(f => `<li><span class="ab-ic">${f[0]}</span><div><strong>${esc(f[1])}</strong><div class="hint">${esc(f[2])}</div></div></li>`).join('')}</ul>
    <div class="ab-quote">“${esc(a.quote)}”</div>`;
}


/* ===================== معاينة بخطوات (فحص ← علاج ← دفع ← تأكيد) ===================== */
Object.assign(L.ar, { wz_1: 'الفحص', wz_2: 'العلاج', wz_3: 'الدفع', wz_4: 'التأكيد', wz_next: 'التالي: {n}', wz_back: 'السابق', wz_pt_title: 'حدّد علاج كل سن', wz_pt_hint: 'اضغط الشريحة لتفعيل العلاج لهذا السن أو إلغائه (دون التأثير على بقية الأسنان).' });
Object.assign(L.en, { wz_1: 'Exam', wz_2: 'Treatment', wz_3: 'Payment', wz_4: 'Confirm', wz_next: 'Next: {n}', wz_back: 'Back', wz_pt_title: 'Set the treatment for each tooth', wz_pt_hint: 'Tap a chip to apply or remove that treatment for this tooth only.' });
const WZ_N = 4;
function wizBarHTML() {
  const cur = S.wizStep || 1;
  return [1, 2, 3, 4].map(i => `<button type="button" class="wiz-seg${i < cur ? ' done' : ''}${i === cur ? ' on' : ''}" data-act="wiz" data-s="${i}" aria-current="${i === cur ? 'step' : 'false'}"><b class="ws-c">${i < cur ? '✓' : i}</b><span>${esc(t('wz_' + i))}</span></button>`).join('');
}
function wizNavHTML(a) {
  /* زر الوصفة ثابت في كل الخطوات بجانب «إنهاء المعاينة» */
  return (window.rxHTML ? `<button type="button" class="wiz-back wiz-rx" data-act="rxOpen" aria-label="${esc(t('rx_open'))}">💊 ${esc(t('rx_nav'))} <b class="rx-navcnt"></b></button>` : '') + `<button type="button" class="wiz-next wiz-finish" data-act="finish" data-id="${a ? a.id : ''}">${esc(t('finish'))}</button>`;
}
const wizOpen = a => `<div class="cons-wiz" data-step="${S.wizStep || 1}"><div class="cons-head"><div class="ch-row"><div class="ch-name">👤 ${esc(a.name)} ${vcB(a.vc, a.ap)}</div><span class="ch-tk">${t('ticket_no')} ${a.ticketNo}</span><button type="button" class="ch-btn" data-act="patHistory" data-name="${esc(a.name)}" data-year="${a.birthYear}" title="${esc(t('hist_title'))}" aria-label="${esc(t('hist_title'))}">📋</button><button type="button" class="ch-btn" data-act="editPatient" data-id="${a.id}" title="${esc(t('edit'))}" aria-label="${esc(t('edit'))}">✏️</button></div></div><section class="wiz-step" data-s="1"><div class="sec-t">${esc(t('wz_1'))}</div>`;
const wizNav = a => `<div class="wiz-nav" id="wizNav" data-id="${a.id}">${wizNavHTML(a)}</div>`;
function wizGo(n) {
  const w = $('.cons-wiz'); if (!w) return;
  S.wizStep = Math.max(1, Math.min(WZ_N, n | 0 || 1)); w.dataset.step = S.wizStep;
  
  if (S.wizStep === 2 || S.wizStep === 3) recalc();
  const top = w.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
/* علاج كل سن على حدة: شرائح تُفعَّل/تُلغى لكل سن (تُضبط S.removed) */
function perToothHTML() {
  const teeth = [...S.teeth].sort(), trs = S.treatments.filter(v => !flatOf(v));
  if (!DENT() || teeth.length < 2 || !trs.length) return '<div id="ptBox"></div>';
  return `<div id="ptBox" class="pt-box"><div class="pt-title">${esc(t('wz_pt_title'))}</div><div class="hint">${esc(t('wz_pt_hint'))}</div>` + teeth.map(th =>
    `<div class="pt-row"><span class="pt-th">${esc(th)}</span><span class="pt-chips">${trs.map(v => { const on = !S.removed.has(lineKey(th, v)); return `<button type="button" class="pt-chip${on ? ' on' : ''}" aria-pressed="${on}" data-act="toothTr" data-th="${esc(th)}" data-v="${esc(v)}">${esc(treatLabel(v))}</button>`; }).join('')}</span></div>`).join('') + '</div>';
}
function ptUpdate() { const b = $('#ptBox'); if (b) b.outerHTML = perToothHTML(); if (window.labUpdate) labUpdate(); }


/* كلمات قصيرة لشريط تبويبات الطبيب (الأيقونة منفصلة في HTML) */
Object.assign(L.ar, { wz_4_s: 'الوصفة والملاحظات' }); Object.assign(L.en, { wz_4_s: 'Prescription & notes' });
Object.assign(L.ar, { nx_need_tooth: 'اكتب رقم السن في «موعد لعلاج آخر» قبل إنهاء المعاينة' });
Object.assign(L.en, { nx_need_tooth: 'Enter the tooth number in “Appointment for another treatment” before finishing' });
Object.assign(L.ar, { tooth_ext_lock: 'السن {n} مقلوع سابقاً ولا يمكن تحديده مرة أخرى' });
Object.assign(L.en, { tooth_ext_lock: 'Tooth {n} was already extracted and cannot be selected again' });
Object.assign(L.ar, { sess_paid: 'المقبوض في هذه الحصة:' });
Object.assign(L.en, { sess_paid: 'Received in this session:' });
Object.assign(L.ar, { ap_f_all: 'الكل', ap_f_yest: 'أمس', ap_f_today: 'اليوم', ap_f_tom: 'غداً' });
Object.assign(L.en, { ap_f_all: 'All', ap_f_yest: 'Yesterday', ap_f_today: 'Today', ap_f_tom: 'Tomorrow' });
Object.assign(L.ar, { tab_waiting_s: 'الانتظار', tab_appts_s: 'المواعيد', tab_book_s: 'الحجوزات', tab_consult_s: 'المعاينة', tab_add_s: 'تسجيل', tab_nurses_s: 'الممرضات', tab_archive_s: 'الأرشيف', tab_stats_s: 'الإحصاء', tab_set_s: 'الإعدادات' });
Object.assign(L.en, { tab_waiting_s: 'Waiting', tab_appts_s: 'Appts', tab_book_s: 'Bookings', tab_consult_s: 'Consult', tab_add_s: 'Register', tab_nurses_s: 'Nurses', tab_archive_s: 'Archive', tab_stats_s: 'Stats', tab_set_s: 'Settings' });
Object.assign(L.ar, { wal_room_note: 'للمريض رصيد في الوعاء: {x} — يمكن اقتطاع مبلغ العلاج منه في خطوة الدفع', wal_pc_l: 'الوعاء:', wal_amt_l: 'المبلغ المقتطع من الوعاء', wal_full: 'كامل مبلغ العلاج' });
Object.assign(L.en, { wal_room_note: 'This patient has {x} in the wallet — the treatment fee can be deducted from it in the payment step', wal_pc_l: 'Wallet:', wal_amt_l: 'Amount to deduct from wallet', wal_full: 'Full treatment fee' });
