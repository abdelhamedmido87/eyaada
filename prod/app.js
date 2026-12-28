/* عيادة د. عمرو عبد الناصر — الواجهة */
(function () {
  'use strict';

  var E = window.E;

  /* وضع النسخة: true = نسخة تجريبية للدكتور. لما تبقى false = نسخة العيادة الرسمية. */
  var DEMO_MODE = false;

  /* كل نسخة ليها مفتاح تخزين خاص بيها — العرض والرسمي على نفس الأصل، ولو استخدموا نفس
     المفتاح بياناتهم تختلط (ومسح واحدة يمسح التانية). */
  window.EYAADA_STORE_KEY = DEMO_MODE ? 'eyaada_demo_v1' : 'eyaada_prod_v1';
  var NS = DEMO_MODE ? 'eyaada_demo_' : 'eyaada_prod_';

  var store = E.load();
  var NOTIFIED_KEY = NS + 'notified';


  /* ---------- اللغة (عربي / English) ---------- */
  var LANG_KEY = 'eyaada_lang';
  function langNow() { try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  function applyLang() {
    var en = langNow() === 'en';
    document.documentElement.setAttribute('lang', en ? 'en' : 'ar');
    document.documentElement.setAttribute('dir', en ? 'ltr' : 'rtl');
  }
  var TR = {
    'نغمة التنبيه': 'Notification tone',
    'اختار النغمة وجرّبها — هتتستخدم بعد كده لكل حجز جديد.': 'Pick a tone and test it — it is used for every new booking.',
    'رنة ١ — جرس (الافتراضي)': 'Tone 1 — Chime (default)',
    'رنة ٢ — تنبيه سريع': 'Tone 2 — Quick ping',
    'رنة ٣ — أعلى وأوضح': 'Tone 3 — Louder bell',
    'مسح كل البيانات': 'Delete all data',
    'بيمسح المرضى والمواعيد والمدفوعات وخطط العلاج من الجهاز ده بس. الجدول اللي على جوجل مايتلمسش.': 'Deletes patients, appointments, payments and treatment plans from this device only. The Google sheet is not touched.',
    'امسح كل حاجة': 'Delete everything',
    'ده هيمسح': 'This deletes',
    'الجدول اللي على جوجل مش هيتأثر، ومفيش نسخة احتياطية هتتمسح.': 'The Google sheet is not affected, and no backup is deleted.',
    'اتمسحت كل البيانات من الجهاز ده': 'All data on this device was deleted',
    'حجز جديد في العيادة — المس الشاشة مرة عشان تسمع الصوت': 'New booking at the clinic — tap the screen once to hear the sound',
    'حذف الحجز': 'Delete booking',
    'الحجز هيتشال من الجدول، والميعاد هيرجع فاضي في صفحة الحجز.': 'The booking is removed from the sheet and the slot becomes free again on the booking page.',
    'أيوه، احذف': 'Yes, delete',
    'لأ': 'No',
    'اتحذف الحجز والميعاد رجع فاضي': 'Booking deleted and the slot is free again',
    'مش قادر أحذفه من الجدول — جرّب تاني': "Couldn't delete it from the sheet — try again",
    'الإصدار v69': 'Version v69',
    'لينك الحجوزات (متقدم)': 'Bookings link (advanced)',
    'مش محتاجه في العادي — البرنامج بيسحب الحجوزات لوحده.': "You don't need this normally — the app pulls bookings by itself.",
    'حجز جديد في العيادة': 'New booking at the clinic',
    'كشوفات': 'Charges',
    'واتساب': 'WhatsApp',
    'اتصال': 'Call',
    'تحصيل / دفع': 'Collect / pay',
    'تعديل البيانات': 'Edit details',
    'حذف المريض': 'Delete patient',
    'خطة العلاج والفلوس ومواعيد بكرة': 'Treatment plans, balances and tomorrow',
    'اسم المريض': 'Patient name',
    'السن': 'Age',
    'مواعيد': 'appointments',
    'لو مفيش لينك حجوزات، تقدر تقرا الشيت مباشرة. أول مرة على جهاز جديد هتسجل دخول بحساب العيادة وتوافق على قراءة الشيت.': 'If there\'s no bookings link, you can read the sheet directly. The first time on a new device you sign in with the clinic account and allow reading the sheet.',
    'لينك الشيت (الإجابات)': 'Sheet link (responses)',
    'سحب الحجوزات من الشيت': 'Pull bookings from the sheet',
    'بيانات المرضى بتتخزن على جهاز العيادة ده وفي شيت العيادة على جوجل بس. الشيت يفضل خاص ومش منشور. لينك الحجوزات بيقرا الشيت من غير أي تسجيل دخول، وبيسمح بالقراءة بس (مفيش كتابة من اللينك). أي حد معاه اللينك يقدر يقرا الحجوزات، فخليه في العيادة بس. والبرنامج بيسحب الحجوزات الجديدة لوحده أول ما تفتحه والنت شغال.': 'Patient data is stored on this clinic device and in the clinic\'s Google Sheet only. Keep the sheet private and unpublished. The bookings link reads the sheet with no sign-in and allows reading only (no writing through the link). Anyone with the link can read the bookings, so keep it inside the clinic. The app pulls new bookings by itself as soon as you open it with a connection.',
    'حشو ضرس': 'Filling',
    'اللينك مش شكله لينك حجوزات: لازم يبدأ بـ https://script.google.com/macros/s/ وجوّاه /exec?t=': 'That doesn\'t look like a bookings link: it must start with https://script.google.com/macros/s/ and contain /exec?t=',
    '. جرّب تاني بعد شوية.': '. Try again in a moment.',
    'الشبكة أو المتصفح منع تحميل اللينك. جرّب من Chrome أو من شبكة تانية (واي فاي بدل الداتا أو العكس).': 'The network or browser blocked the link. Try Chrome or another network (Wi-Fi instead of mobile data, or the other way round).',
    '). البيانات محفوظة على الجهاز.': ') — your data is saved on this device.',
    ') — البيانات محفوظة على الجهاز.': ') — your data is saved on this device.',
    'مش قادر أتأكد إن النسخة اللي على درايف هي نفسها اللي آخر نسخة شافها الجهاز ده، فمفيش رفع.': 'Can\'t confirm the Drive copy matches the last backup this device saw, so nothing was uploaded.',
    'النسخة اللي على درايف اتعدلت من جهاز تاني بعد آخر نسخة شافها الجهاز ده. مفيش أي حاجة اتكتبت، ومفيش رفع.': 'The Drive copy was changed by another device after the last backup this device saw. Nothing was written and nothing was uploaded.',
    '). جرّب «استيراد ملف CSV».': ') — try “Import CSV file”.',
    'اتنسخت بيانات المركز': 'Clinic details copied',
    'اتفعّل — بسحب الحجوزات دلوقتي': 'Connected — pulling bookings now',
    'عيادة الأسنان': 'Dental clinic',
    'خطط العلاج والفلوس ومواعيد بكرة': 'Treatment plans, balances and tomorrow\'s appointments',
    'بيانات العيادة والنسخ الاحتياطي': 'Clinic details and backup',
    'لسه مفيش حجز النهاردة': 'No bookings yet today',
    'تطبيق عيادة د. عمرو': 'Dr. Amr\'s clinic app',
    'مفيش مواعيد بكرة': 'No appointments tomorrow',
    'المتصفح ده مش بيدعم الإشعارات (زي المتصفح اللي جوه واتساب أو فيسبوك). افتح التطبيق من Chrome أو سفاري.': 'This browser doesn\'t support notifications (like the browser inside WhatsApp or Facebook). Open the app in Chrome or Safari.',
    'على الآيفون: ضيف التطبيق على الشاشة الرئيسية الأول، وبعدين فعّل الإشعارات من هنا.': 'On iPhone: add the app to the Home Screen first, then turn notifications on from here.',
    'جاري تجهيز الإشعارات… لو فضلت كده، متصفحك مش بيدعمها.': 'Getting notifications ready… if it stays like this, your browser doesn\'t support them.',
    'الإشعارات مرفوضة. فعّلها من إعدادات الموبايل: الإعدادات ← الإشعارات ← التطبيق ده ← السماح.': 'Notifications are blocked. Turn them on from your phone settings: Settings → Notifications → this app → Allow.',
    'لسه محتاج موافقتك على الإشعارات — اضغط «فعّل الإشعارات» تحت.': 'Waiting for your permission — tap “Enable notifications” below.',
    'الإشعارات مفعّلة على الجهاز ده. هيوصلك تنبيه أول ما حجز جديد يدخل.': 'Notifications are on for this device. You\'ll be alerted as soon as a new booking comes in.',
    'المتصفح مسموح، بس الجهاز لسه مش متسجل عندنا. اضغط «فعّل الإشعارات» تاني، ولو فضلت الحالة كده ابعتلي كود التسجيل اللي تحت.': 'The browser is allowed, but this device isn\'t registered yet. Tap “Enable notifications” again; if it stays like this, send me the registration code below.',
    'حالة التسجيل: لسه بتجرب': 'Registration: still trying',
    'حالة التسجيل: مفيش كود اشتراك على الجهاز ده': 'Registration: no subscription code on this device',
    'المتصفح ده مش بيدعم الإشعارات — افتح التطبيق من Chrome': 'This browser doesn\'t support notifications — open the app in Chrome',
    'الإشعارات اتفعّلت — بجّهز التسجيل': 'Notifications turned on — registering the device',
    'الإشعارات مرفوضة — فعّلها من إعدادات الموبايل': 'Notifications are blocked — turn them on from phone settings',
    'مش قادر أطلب إذن الإشعارات — جرّب تقفل التطبيق وتفتحه': 'Can\'t ask for notification permission — close the app and open it again',
    'مش قادر أطلب إذن الإشعارات': 'Can\'t ask for notification permission',
    'الإشعارات لسه بتجهز… جرّب تاني بعد ثانية': 'Notifications are still getting ready… try again in a second',
    'ده وضع تجريبي: اللينك مدمج في الكود عشان أي جهاز يشتغل من غير إعداد. في وضع التشغيل الحقيقي الكود هيتكتب مرة واحدة على أجهزة العيادة ويتخزن على الجهاز بس.': 'This is demo mode: the link is built into the code so any device works without setup. In production the code is entered once on the clinic devices and stored on the device only.',
    'تبدأ': 'Opens',
    'تنتهي': 'Closes',
    'مدة الموعد (دقيقة)': 'Slot length (minutes)',
    'يوم الإجازة': 'Day off',
    'خدمة جديدة': 'New service',
    'الرقم ده بيظهر للمرضى في رسائل الواتساب وفي صفحة «عن المركز». تقدر تغيّره من هنا في أي وقت.': 'This number shows to patients in WhatsApp messages and on the About page. You can change it here anytime.',
    'الحجز مايقترحش مواعيد في اليوم ده.': 'Booking won\'t offer times on this day.',
    'السعر هنا هو الافتراضي اللي بيتحط لوحده وقت الحجز، وتقدر تغيّره لكل موعد.': 'The price here is the default filled in at booking; you can change it for each appointment.',
    'السحب شغال تلقائي على لينك العيادة. مش محتاج تلصق حاجة ولا تسجل دخول بجوجل: البرنامج بيسحب الحجوزات الجديدة لوحده أول ما تفتحه والنت شغال.': 'Pulling from the clinic link is automatic. You don\'t need to paste anything or sign in to Google: the app pulls new bookings by itself as soon as you open it with a connection.',
    'لو ظهرت رسالة خطأ، ابعتلي الكود اللي في آخرها.': 'If an error message appears, send me the code at the end of it.',
    'متقدم: تغيير لينك الحجوزات': 'Advanced: change the bookings link',
    'الطريقة القديمة (قراءة الشيت بحساب جوجل)': 'The old way (reading the sheet with a Google account)',
    'عشان تنقل البيانات من غير حساب: «مشاركة البيانات» بيديك كود، وفي الجهاز التاني «استلام بيانات» والصق الكود. أو استخدم ملف نسخة.': 'To move data without an account: “Share data” gives you a code; on the other device use “Receive data” and paste the code. Or use a backup file.',
    'رنة قصيرة أول ما حجز جديد يوصل من الفورم — مرة واحدة لكل حجز، مش كل ما تفتح التطبيق. لو التطبيق مقفول، الصوت مايشتغلش على الآيفون؛ الحجز بيظهر أول ما تفتح التطبيق.': 'A short beep when a new form booking arrives — once per booking, not every time you open the app. If the app is closed, sound won\'t play on iPhone; the booking shows as soon as you open the app.',
    'اللغة محفوظة على الجهاز ده.': 'The language is saved on this device.',
    'تثبيت التطبيق': 'Install the app',
    'ثبّت التطبيق على شاشة الموبايل عشان يفتح أسرع وبياناتك تفضل في أمان.': 'Install the app on your phone\'s home screen so it opens faster and your data stays safe.',
    'بيشتغل على الموبايل والكمبيوتر ومن غير إنترنت. كل البيانات (المرضى، المواعيد، المدفوعات) متخزنة على الجهاز ده بس، ومفيش سيرفر بيخزنها. لو ربطت جوجل، النسخة بتروح على Drive بتاعك انت.': 'Works on phone and computer, and offline. All data (patients, appointments, payments) is stored on this device only; no server keeps it. If you connect Google, the backup goes to your own Drive.',
    'عشان تحدّث البرنامج: افتحه والنت شغال، واقفل وافتح تاني.': 'To update the app: open it with a connection, then close and open it again.',
    'التنبيهات: البرنامج بيفكرك وهو مفتوح (شاشة «النهاردة» فيها الموعد الجاي). تنبيهات الموبايل برّه التطبيق مش مضمونة على الآيفون، فمتّكلش عليها.': 'Reminders: the app reminds you while it\'s open (the Today screen shows the next appointment). Phone notifications outside the app aren\'t guaranteed on iPhone, so don\'t rely on them.',
    'خلي نسخة على جوجل من وقت للتاني، عشان لو الجهاز اتغير أو اتمسح تبقى البيانات موجودة.': 'Keep a Google backup from time to time, so the data survives if the device changes or is wiped.',
    'عليهم فلوس': 'Owe money',
    'إجمالي المتأخر': 'Total outstanding',
    'غير مسدد': 'Unpaid',
    'مسدد': 'Paid',
    'مفيش مرضى بالبحث ده': 'No patients match this search',
    'الزيارات والكشوفات': 'Visits and charges',
    'خطط العلاج والفلوس': 'Treatment plans and balances',
    'مجاش': 'No-show',
    'صنع بواسطة عبد الحميد صلاح — كل الحقوق محفوظة': 'Made by Abdel Hamed Salah — all rights reserved',
    'البيانات محفوظة على الجهاز ده بس': 'Data is saved on this device only',
    'ملف المريض': 'Patient file',
    'ملف مريض': 'Patient file',
    'خطة العلاج': 'Treatment plan',
    'خطة علاج': 'Treatment plan',
    'خطط العلاج': 'Treatment plans',
    'خطط العلاج الشغالة': 'Active treatment plans',
    'مفيش خطة علاج لسه': 'No treatment plan yet',
    'مفيش خطط علاج شغالة. افتح ملف مريض وابدأ خطة.': 'No active plans. Open a patient file and start one.',
    'مفيش خطط شغالة': 'No active plans',
    'اعمل خطة علاج': 'Create a treatment plan',
    '+ خطة جديدة': 'New plan',
    '+ جلسة': 'Add session',
    'إغلاق الخطة': 'Close plan',
    'اسم الخطة': 'Plan name',
    'حفظ الخطة': 'Save plan',
    'اتعملت الخطة': 'Plan created',
    'اتقفلت الخطة': 'Plan closed',
    'بعد ما تحفظ الخطة، ضيف الجلسات (الإجراء والسعر) من صفحة المريض.': 'After saving the plan, add sessions (procedure and price) from the patient page.',
    'جلسة جديدة': 'New session',
    'اسم الجلسة': 'Session name',
    'الإجراء': 'Procedure',
    'السعر (جنيه)': 'Price (EGP)',
    'المدفوع في الجلسة (جنيه)': 'Paid for this session (EGP)',
    'ملاحظة الدكتور': 'Doctor note',
    'تسجيل الجلسة': 'Record session',
    'اتسجلت الجلسة': 'Session recorded',
    'اتضافت الجلسة': 'Session added',
    'اكتب اسم الجلسة': 'Enter the session name',
    'فاضلة': 'Pending',
    'الحالة': 'Status',
    'المدفوع': 'Paid',
    'اتعملت في': 'Completed on',
    'ملاحظة': 'Note',
    'رجّعها لفاضلة': 'Mark as pending',
    'رجعت لفاضلة': 'Moved back to pending',
    'واتساب متابعة': 'WhatsApp follow-up',
    'إغلاق': 'Close',
    'متابعة العيادة': 'Clinic follow-up',
    'خطط شغالة': 'Active plans',
    'متأخرات': 'Outstanding',
    'مفيش متأخرات': 'No outstanding balances',
    'مريض عليهم فلوس': 'patients owe money',
    'خطة شغالة': 'active plan',
    'مفيش خطة': 'no plan',
    'ماحصلتش — جرّب تاني': 'Didn\'t go through — try again',
    'مش قادر أنسخ': 'Can\'t copy',
    'التليفون مش مظبوط': 'Check the phone number',
    'اكتب اسم المريض': 'Enter the patient name',
    'موجود عندك بالفعل': 'Already in your list',
    'الساعة دي محجوزة بالفعل': 'That time is already booked',
    'العيادة مقفولة — اختار يوم تاني': 'Clinic is closed — pick another day',
    'مفيش أوقات فاضية': 'No free times',
    'وقت فاضي واحد': '1 free time',
    'وقتين فاضيين': '2 free times',
    'أوقات فاضية': 'free times',
    'وقت فاضي': 'free time',
    'اختار الساعة': 'Pick a time',
    'مفيش رقم للمريض': 'No patient phone',
    'مفيش رقم للعيادة': 'No clinic phone',
    'تحذف المريض وكل مواعيده ومدفوعاته؟': 'Delete the patient with all appointments and payments?',
    'تحذف الموعد نهائي؟': 'Delete this appointment for good?',
    'اتحذف المريض': 'Patient deleted',
    'اتحذفت الدفعة': 'Payment deleted',
    'دفعة تحت الحساب': 'Advance payment',
    'اتسجل دفع': 'Payment recorded',
    'اتنسخ الكود': 'Code copied',
    'اتنسخ البريد': 'Email copied',
    'اتنسخ رقم الحجز': 'Booking number copied',
    'الصق الكود الأول': 'Paste the code first',
    'الكود ناقص أو تالف': 'The code is incomplete or damaged',
    'الكود مش من البرنامج — المفروض يبدأ بـ': 'That code isn\'t from this app — it should start with',
    'مش عارف أقرا الكود — اتأكد إنه متلزق كامل من غير نقص': 'Can\'t read the code — make sure you pasted all of it',
    'المتصفح ده مش قادر يفك الكود — استخدم ملف النسخة': 'This browser can\'t decode the code — use a backup file',
    'المتصفح مش بيسمح بالصوت دلوقتي': 'The browser isn\'t allowing sound right now',
    'الصوت مقفول — اضغط للتشغيل': 'Sound is off — tap to turn it on',
    'الصوت شغال — اضغط للإطفاء': 'Sound is on — tap to turn it off',
    'دي الرنة اللي هتسمعها': 'That\'s the alert you\'ll hear',
    'الملف مش مقروء (JSON غير سليم)': 'The file isn\'t readable (invalid JSON)',
    'الملف ده مش نسخة احتياطية من البرنامج': 'This file isn\'t a backup from this app',
    'النسخة مش مقروءة': 'The backup isn\'t readable',
    'مش لاقي عمود الاسم أو التليفون في الشيت': 'Can\'t find the name or phone column in the sheet',
    'محتاج نت عشان أسحب الحجوزات من الفورم': 'Need internet to pull form bookings',
    'حصل خطأ وأنا بسحب الحجوزات.': 'Something went wrong while pulling bookings.',
    'السحب مش شغال: ': 'Pulling isn\'t working: ',
    'السيرفر رجّع خطأ رقم ': 'The server returned error ',
    'اللينك مش شكله لينك حجوزات: لازم يبدأ بـ https://script.google.com/macros/s/ وجوّاه /exec?': 'That doesn\'t look like a bookings link: it must start with https://script.google.com/macros/s/ and contain /exec?',
    'التوكن اللي في اللينك غلط أو ناقص. انسخ اللينك كامل تاني من الرسالة.': 'The token in the link is wrong or incomplete. Copy the whole link again from the message.',
    'الرد اللي رجع مش حجوزات مفهومة. اتأكد إن اللينك بتاع الحجوزات مش حاجة تانية.': 'The response wasn\'t readable bookings. Make sure the link is the bookings link, not something else.',
    'مفيش رد من السيرفر في ١٥ ثانية. النت بطيء أو الشبكة بتمنع الاتصال بجوجل.': 'No response from the server in 15 seconds. The connection is slow or blocking Google.',
    'الشبكة أو المتصفح منع تحميل اللينك. جرّب من Chrome أو من شبكة تانية (واي فاي بدل الداتا أو': 'The network or browser blocked the link. Try Chrome or another network (Wi-Fi instead of mobile data, or',
    'ظبط حساب العيادة الأول: الصق لينك الحجوزات في الإعدادات': 'Set up the clinic account first: paste the bookings link in settings',
    'مش قادر أوصل لحساب جوجل': 'Can\'t reach the Google account',
    'مش قادر أربط حساب جوجل': 'Can\'t connect the Google account',
    'محتاج تسجل دخول جوجل الأول': 'Sign in to Google first',
    'مش مربوط بحساب جوجل.': 'Not connected to a Google account.',
    'مفيش نسخة على درايف': 'No backup on Drive',
    'اتحفظت نسخة على درايف': 'Backup saved to Drive',
    'اتحفظت نسخة من الجهاز ده': 'Backup saved from this device',
    'اترجعت النسخة السحابية': 'Cloud backup restored',
    'اترجعت البيانات': 'Data restored',
    'مش قادر أقرا الشيت (كود ': 'Can\'t read the sheet (code ',
    'مش قادر أقرا نسخة درايف (كود ': 'Can\'t read the Drive backup (code ',
    'آخر محاولة مع درايف فشلت (كود ': 'The last Drive attempt failed (code ',
    'مربوط، ولسه مفيش نسخة اتحفظت.': 'Connected, and no backup has been saved yet.',
    'محتاج قرارك قبل الرفع': 'Needs your decision before uploading',
    'فيه نسخة على درايف محتاجة قرارك قبل أي حفظ.': 'There is a Drive backup that needs your decision before anything is saved.',
    'النسخة السحابية اتغيرت من جهاز تاني': 'The cloud backup changed from another device',
    'النسخة اللي على درايف مش مقروءة': 'The Drive backup isn\'t readable',
    'البيانات فاضية — مش هرفع نسخة فاضية': 'The data is empty — I won\'t upload an empty backup',
    'اتربط بحساب جوجل واتحفظت نسخة': 'Connected to Google and the backup was saved',
    'اتفصل الحساب': 'Account disconnected',
    'اتفّعل — بسحب الحجوزات دلوقتي': 'Connected — pulling bookings now',
    'بجيب الحجوزات…': 'Pulling bookings…',
    'بجيب الحجوزات من جوجل…': 'Pulling bookings from Google…',
    'بجرّب اللينك…': 'Testing the link…',
    'تمام — اللينك شغال ورجّع ': 'Good — the link works and returned ',
    'حجز جديد على الشيت — اضغط للمراجعة': 'New booking in the sheet — tap to review',
    'حجز جديد من الفورم — اضغط للمراجعة': 'New form booking — tap to review',
    'مفيش حجوزات جديدة — كله متسجل عندك (': 'No new bookings — everything is already recorded (',
    'حجز في الفورم، ومفيش فيهم جديد.': 'bookings in the form, none of them new.',
    'حجز في الفورم، منهم': 'bookings in the form, of which',
    'حجز من الفورم': 'from the form',
    'حجز جديد': 'New booking',
    'الفورم': 'the form',
    'الشيت': 'the sheet',
    'الشيت فاضي': 'The sheet is empty',
    'نزل ملف النسخة': 'Download a backup file',
    'مفيش لينك فورم': 'No form link',
    'اتنسخ لينك الفورم': 'Form link copied',
    'اتضافت بيانات تجريبية — امسحها قبل التشغيل الحقيقي': 'Sample data added — clear it before real use',
    'رجّعت بياناتك من النسخة المحفوظة على الجهاز': 'Your data was restored from the copy saved on this device',
    'اكتب كود العيادة هنا مرة واحدة على الجهاز ده.': 'Enter the clinic code once on this device.',
    'مش قادر أجهّز الكود': 'Can\'t prepare the code',
    'يناير': 'January',
    'فبراير': 'February',
    'مارس': 'March',
    'أبريل': 'April',
    'مايو': 'May',
    'يونيو': 'June',
    'يوليو': 'July',
    'أغسطس': 'August',
    'سبتمبر': 'September',
    'أكتوبر': 'October',
    'نوفمبر': 'November',
    'ديسمبر': 'December',
    'امبارح': 'Yesterday',
    'دقيقة': 'min',
    'زيارة': 'visit',
    'سنة': 'yr',
    'كشف': 'Exam',
    'حشو': 'Filling',
    'خلع': 'Extraction',
    'علاج عصب': 'Root canal',
    'تركيب تاج': 'Crown',
    'تنظيف جير': 'Scaling',
    'تقويم': 'Ortho',
    'زراعة': 'Implant',
    'تبييض': 'Whitening',
    'مريض': 'patient',
    'موعد': 'Appointment',
    'حجز': 'booking',
    'جلسة': 'session',
    'خطة': 'plan',
    'جنيه': 'EGP',
    'الخدمة:': 'Service:',
    'الحجز:': 'Booking:',
    'العنوان:': 'Address:',
    'للاستفسار:': 'For inquiries:',
    'موعدك في': 'Your appointment at',
    'منتظرينك.': 'See you.',
    'موعد بكرة': 'appointment tomorrow',
    'من غير تليفون': 'no phone',
    'الجلسة الجاية:': 'Next session:',
    'المتبقي على حسابك:': 'Remaining balance:',
    'موعد على نفس الميعاد:': 'Appointment at the same time:',
    'أهلاً، عايز أحجز موعد في': 'Hello, I\'d like to book an appointment at',
    'لو محتاج تغيّر الموعد كلمنا على': 'If you need to change the appointment, call us on',
    'النهاردة': 'Today', 'المواعيد': 'Appointments', 'متابعة': 'Follow-up', 'المرضى': 'Patients', 'الإعدادات': 'Settings',
    'حجز موعد': 'Book', 'مواعيد النهاردة': "Today's appointments", 'مواعيد بكرة': "Tomorrow's appointments",
    'مفيش مواعيد': 'No appointments', 'مفيش مواعيد النهاردة': 'No appointments today', 'اليوم ده فاضي': 'This day is empty',
    'منتظر': 'Waiting', 'دخل': 'In', 'خلص': 'Done', 'ملغي': 'Cancelled', 'تعارض': 'Clash', 'حجز مكرر': 'Duplicate',
    'مع:': 'with:', 'موجود': 'Already added', 'اتحجز': 'Booked', 'تأكيد': 'Confirm', 'تحصيل': 'Collect',
    'فلوس عند المرضى': 'Outstanding balances', 'محصّل النهاردة': 'Collected today', 'كشوفات النهاردة': "Today's charges",
    'الموعد الجاي': 'Next appointment', 'دلوقتي': 'now', 'بكرة': 'Tomorrow', 'السبت': 'Sat', 'الأحد': 'Sun',
    'الاتنين': 'Mon', 'التلات': 'Tue', 'الأربع': 'Wed', 'الخميس': 'Thu', 'الجمعة': 'Fri',
    'عن المركز': 'About clinic', 'عن التطبيق': 'About app', 'النسخة الاحتياطية': 'Backup',
    'بيانات العيادة': 'Clinic details', 'اسم الطبيب': 'Doctor name', 'اسم المركز': 'Clinic name', 'العنوان': 'Address',
    'مواعيد العمل': 'Working hours', 'تليفون العيادة': 'Clinic phone', 'واتساب العيادة': 'Clinic WhatsApp',
    'الخدمات والأسعار': 'Services & prices', 'حجوزات الفورم': 'Form bookings', 'تحديث الحجوزات دلوقتي': 'Refresh bookings now',
    'اختبار الاتصال': 'Test connection', 'استيراد ملف CSV': 'Import CSV', 'لينك الفورم (للمرضى)': 'Form link (patients)',
    'نسخ لينك الفورم': 'Copy form link', 'إرسال اللينك واتساب': 'Send link on WhatsApp',
    'حفظ الإعدادات': 'Save settings', 'اتحفظت الإعدادات': 'Settings saved',
    'إشعارات الموبايل': 'Phone notifications', 'فعّل الإشعارات على الجهاز ده': 'Enable notifications on this device',
    'تحديث الحالة': 'Refresh status', 'صوت تنبيه الحجز الجديد': 'New-booking sound', 'جرّب الرنة': 'Test the beep',
    'اللغة': 'Language', 'عربي': 'Arabic', 'الوضع الليلي': 'Dark mode',
    'مشاركة البيانات': 'Share data', 'استلام بيانات': 'Receive data', 'تنزيل نسخة (ملف)': 'Download a backup',
    'استرجاع من ملف': 'Restore from file', 'ربط بحساب جوجل': 'Connect Google account', 'نسخة دلوقتي': 'Backup now',
    'استرجاع من جوجل': 'Restore from Google', 'فصل الحساب': 'Disconnect account',
    'المريض': 'Patient', 'التليفون': 'Phone', 'الخدمة': 'Service', 'السعر': 'Price', 'ملاحظات': 'Notes',
    'احجز': 'Book', 'إلغاء': 'Cancel', 'حفظ': 'Save', 'تعديل': 'Edit', 'حذف': 'Delete', 'رجوع': 'Back',
    'بحث': 'Search', 'الكل': 'All', 'متابعة': 'Follow-up', 'الباقي': 'Remaining', 'مدفوع': 'Paid',
    'إجمالي الكشوفات': 'Total charges', 'المبلغ': 'Amount', 'التاريخ': 'Date', 'ملاحظة (اختياري)': 'Note (optional)',
    'تسجيل الدفعة': 'Record payment', 'راجع الحجوزات': 'Review bookings', 'تحديث الحجوزات': 'Refresh bookings',
    'شفتهم': 'Got it', 'ضيف حجز جديد': 'Add new booking', 'ضيف': 'Add',
    'عن البرنامج': 'About the app', 'عدد المرضى': 'Patients', 'المواعيد': 'Appointments', 'المدفوعات': 'Payments',
    'إضافة بيانات تجريبية': 'Add sample data', 'نسخة تجريبية': 'DEMO'
  };
  var TR_RULES = [
    [/^فيه (\S+) حجز جديد مستني على الفورم$/, function (m) { return m[1] + ' new booking(s) waiting from the form'; }],
    [/^فيه (\S+) حجز جديد من الفورم$/, function (m) { return m[1] + ' new booking(s) from the form'; }],
    [/^(\S+) موعد$/, function (m) { return m[1] + ' appointment(s)'; }],
    [/^(\S+) مريض$/, function (m) { return m[1] + ' patient(s)'; }],
    [/^([٠-٩0-9]+) جلسة خلصت · ([٠-٩0-9]+) فاضلة$/, function (m) { return m[1] + ' session(s) done · ' + m[2] + ' left'; }],
    [/^([٠-٩0-9]+) جلسة خلصت$/, function (m) { return m[1] + ' session(s) done'; }],
    [/^([٠-٩0-9]+) خطة$/, function (m) { return m[1] + ' plan(s)'; }],
    [/^([٠-٩0-9]+) خطة شغالة$/, function (m) { return m[1] + ' active plan(s)'; }],
    [/^([٠-٩0-9]+) مريض عليهم فلوس$/, function (m) { return m[1] + ' patient(s) owe money'; }],
    [/^([٠-٩0-9]+) موعد بكرة$/, function (m) { return m[1] + ' appointment(s) tomorrow'; }],
    [/^([٠-٩0-9]+)\/([٠-٩0-9]+) جلسة$/, function (m) { return m[1] + '/' + m[2] + ' sessions'; }],
    [/^([٠-٩0-9]+) حجز في الفورم، منهم$/, function (m) { return m[1] + ' booking(s) in the form, of which'; }],
    [/^خلصت: (.+)$/, function (m) { return 'Done: ' + m[1]; }],
    [/^خطة علاج — (.+)$/, function (m) { return 'Treatment plan — ' + m[1]; }],
    [/^موعد قريب: (.+)$/, function (m) { return 'Upcoming appointment: ' + m[1]; }],
    [/^([٠-٩0-9]{1,2}:[٠-٩0-9]{2}) م$/, function (m) { return m[1] + ' PM'; }],
    [/^([٠-٩0-9]{1,2}:[٠-٩0-9]{2}) ص$/, function (m) { return m[1] + ' AM'; }],
    [/^· آخرها (.+)$/, function (m) { return '· last ' + m[1]; }],
    [/^منتظر ·$/, function () { return 'Waiting ·'; }],
    [/^داخل ·$/, function () { return 'In ·'; }],

    [/^([٠-٩0-9]+) موعد على نفس الميعاد: (.+)$/, function (m) { return m[1] + ' appointment(s) at the same time: ' + m[2]; }],
    [/^([٠-٩0-9]+) موعد على نفس الميعاد: (.*)$/, function (m) { return m[1] + ' appointment(s) at the same time: ' + m[2]; }],
    [/^([٠-٩0-9]+) حجز جديد من الفورم — اضغط للمراجعة$/, function (m) { return m[1] + ' new form booking — tap to review'; }],
    [/^فيه تعارض في المواعيد$/, function () { return 'There is a clash in appointments'; }],
    [/^منتظر · ([٠-٩0-9]+) خلص$/, function (m) { return 'Waiting · ' + m[1] + ' done'; }],
    [/^عدد المرضى: (.+) · المواعيد: (.+) · المدفوعات: (.+)$/, function (m) { return 'Patients: ' + m[1] + ' · Appointments: ' + m[2] + ' · Payments: ' + m[3]; }],
    [/^إجمالي المتأخر: (.+)$/, function (m) { return 'Total outstanding: ' + m[1]; }],
    [/^الكل \(([٠-٩0-9]+)\)$/, function (m) { return 'All (' + m[1] + ')'; }],
    [/^([٠-٩0-9]+) زيارة$/, function (m) { return m[1] + ' visit(s)'; }],
    [/^([٠-٩0-9]+) زيارة$/, function (m) { return m[1] + ' visit(s)'; }],
    [/^حد حجز من الفورم ولسه ماتضافش في المواعيد\.$/, function () { return 'Someone booked from the form and it is not in the schedule yet.'; }],
    [/^اتضافوا في المواعيد\. راجعهم واتأكد منهم\.$/, function () { return 'They were added to the schedule. Review and confirm them.'; }],
    [/^آخر سحب: (.+)$/, function (m) { return 'Last pull: ' + m[1]; }],
    [/^مفيش متأخرات · ([٠-٩0-9]+) موعد بكرة$/, function (m) { return 'No outstanding balances · ' + m[1] + ' appointment(s) tomorrow'; }],
    [/^([٠-٩0-9]+) منتظر · ([٠-٩0-9]+) داخل · ([٠-٩0-9]+) خلص$/, function (m) { return m[1] + ' waiting · ' + m[2] + ' in · ' + m[3] + ' done'; }],
    [/^([٠-٩0-9]+) منتظر · ([٠-٩0-9]+) خلص$/, function (m) { return m[1] + ' waiting · ' + m[2] + ' done'; }],
    [/^مع: (.+)$/, function (m) { return 'with: ' + m[1]; }],
    [/^\+ خدمة جديدة$/, function () { return '+ New service'; }],
    [/^(?:فيه )?([٠-٩0-9]+) حجز جديد من الفورم — اضغط للمراجعة$/, function (m) { return m[1] + ' new form booking(s) — tap to review'; }],
    [/^(.+) · ([٠-٩0-9]+) زيارة$/, function (m) { return m[1] + ' · ' + m[2] + ' visit(s)'; }],
    [/^([0-9]{1,2}:[0-9]{2} (?:AM|PM)) · (.+)$/, function (m) { return m[1] + ' · ' + (TR[m[2].trim()] || m[2]); }],
    [/^([^—]+) — (.+)$/, function (m) { var k = m[1].trim(); return (TR[k] || k) + ' — ' + m[2]; }]
  ];
  var AR_DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
  function latinDigits(s) { return String(s).replace(/[٠-٩]/g, function (d) { return AR_DIGITS[d] || d; }); }
  function trText(s) {
    if (langNow() !== 'en') return s;
    var key = String(s).trim();
    if (!key) return s;
    if (TR[key]) return latinDigits(TR[key]);
    for (var i = 0; i < TR_RULES.length; i++) {
      var m = key.match(TR_RULES[i][0]);
      if (m) return latinDigits(TR_RULES[i][1](m));
    }
    if (/[٠-٩]/.test(key) && !/[\u0600-\u06FF]/.test(key.replace(/[٠-٩]/g, ''))) return latinDigits(key);
    return s;
  }
  var trObserver = null;
  function ensureTranslateObserver() {
    if (langNow() !== 'en' || !window.MutationObserver || trObserver) return;
    trObserver = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') {
          var o = trText(m.target.nodeValue);
          if (o !== m.target.nodeValue) m.target.nodeValue = o;
          return;
        }
        Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType === 3) {
            var o2 = trText(n.nodeValue);
            if (o2 !== n.nodeValue) n.nodeValue = o2;
          } else if (n.nodeType === 1) {
            translateTree(n);
          }
        });
      });
    });
    trObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function translateTree(root) {
    if (langNow() !== 'en' || !root) return;
    var nodes = [], walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var out = trText(node.nodeValue);
      if (out !== node.nodeValue) node.nodeValue = out;
    });
    var els = root.querySelectorAll('[placeholder],[aria-label],[title]');
    Array.prototype.forEach.call(els, function (el) {
      ['placeholder', 'aria-label', 'title'].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v) { var o = trText(v); if (o !== v) el.setAttribute(attr, o); }
      });
    });
  }
  applyLang();

  /* ---------- صوت تنبيه الحجز الجديد ---------- */
  var THEME_KEY = 'eyaada_theme';
  function themeNow() {
    try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; }
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    try { localStorage.setItem(THEME_KEY, t === 'dark' ? 'dark' : 'light'); } catch (e) { }
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0F1620' : '#12315A');
  }
  applyTheme(themeNow());

  var SOUND_KEY = 'eyaada_sound';
  var NEWSEEN_KEY = NS + 'newseen';
  var audioCtx = null;

  function soundOn() {
    try { var v = localStorage.getItem(SOUND_KEY); return v === null ? true : v === '1'; } catch (e) { return true; }
  }
  function soundSet(on) { try { localStorage.setItem(SOUND_KEY, on ? '1' : '0'); } catch (e) { } }

  function audioReady() {
    if (audioCtx) return audioCtx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audioCtx = new AC(); } catch (e) { audioCtx = null; }
    return audioCtx;
  }
  /* فتح الصوت: بنعمل محاولة على كل لمسة/ضغطة لحد ما يبقى شغال فعلاً */
  var audioUnlocked = false;
  function audioUnlock() {
    var c = audioReady();
    if (!c) return false;
    try { if (c.state !== 'running' && c.resume) c.resume(); } catch (e) { }
    try {
      var b = c.createBuffer(1, 1, 22050);
      var s = c.createBufferSource();
      s.buffer = b; s.connect(c.destination); s.start(0);
    } catch (e) { }
    try {
      if (c.state === 'running') {
        audioUnlocked = true;
        if (!store.settings.soundUnlocked) { store.settings.soundUnlocked = true; E.save(store); }
      }
    } catch (e) { }
    return audioUnlocked;
  }
  function audioState() {
    var c = audioReady();
    return c ? c.state : 'none';
  }
  /* نغمات الإشعار — قصيرة وواضحة، والافتراضي الأول */
  var TONE_KEY = 'eyaada_tone';
  var TONES = [
    { id: 'chime', ar: 'رنة ١ — جرس (الافتراضي)', en: 'Tone 1 — Chime (default)', notes: [880, 1109, 1319], gap: 0.13, dur: 0.30, amp: 0.30 },
    { id: 'ping', ar: 'رنة ٢ — تنبيه سريع', en: 'Tone 2 — Quick ping', notes: [1046, 1397], gap: 0.14, dur: 0.26, amp: 0.32 },
    { id: 'bell', ar: 'رنة ٣ — أعلى وأوضح', en: 'Tone 3 — Louder bell', notes: [784, 988, 1175, 1568], gap: 0.11, dur: 0.34, amp: 0.38 }
  ];
  function toneNow() {
    var id = '';
    try { id = localStorage.getItem(TONE_KEY) || ''; } catch (e) { id = ''; }
    if (!id && store && store.settings && store.settings.soundTone) id = store.settings.soundTone;
    var hit = TONES.filter(function (t) { return t.id === id; })[0];
    return hit || TONES[0];
  }
  function toneSet(id) {
    try { localStorage.setItem(TONE_KEY, id); } catch (e) { }
    if (store && store.settings) { store.settings.soundTone = id; E.save(store); }
  }
  function toneLabel(t) { return langNow() === 'en' ? t.en : t.ar; }

  /* رنة قصيرة واضحة: ٢-٤ نغمات بنفس النغمة المختارة */
  function beep(vol) {
    var c = audioReady();
    if (!c) return false;
    try { if (c.state !== 'running' && c.resume) c.resume(); } catch (e) { }
    if (c.state !== 'running') return false;
    var tone = toneNow();
    var t0 = c.currentTime + 0.02;
    var amp = typeof vol === 'number' ? vol : tone.amp;
    tone.notes.forEach(function (freq, i) {
      var off = i * tone.gap;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t0 + off);
      g.gain.setValueAtTime(0.0001, t0 + off);
      g.gain.exponentialRampToValueAtTime(amp, t0 + off + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + tone.dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0 + off); o.stop(t0 + off + tone.dur + 0.02);
    });
    return true;
  }
  /* رنة مرة واحدة بس لكل حجز جديد (مش كل مرة التطبيق يفتح) */
  function newBookingBeep(rows) {
    var fresh = (rows || []).filter(function (r) { return !r.dup; });
    if (!fresh.length) return 0;
    var seen = {};
    try { seen = JSON.parse(localStorage.getItem(NEWSEEN_KEY) || '{}'); } catch (e) { seen = {}; }
    var n = 0;
    fresh.forEach(function (r) {
      var k = r.date + '|' + (r.time || '') + '|' + E.phoneKey(r.phone || '') + '|' + E.normName(r.name || '');
      if (!seen[k]) { seen[k] = 1; n++; }
    });
    if (!n) return { n: 0, rang: false };
    try { localStorage.setItem(NEWSEEN_KEY, JSON.stringify(seen)); } catch (e) { }
    var rang = soundOn() ? beep() : false;
    return { n: n, rang: !!rang };
  }
  ['pointerdown', 'touchstart', 'mousedown', 'keydown', 'click'].forEach(function (evt) {
    document.addEventListener(evt, function () { if (!audioUnlocked || audioState() !== 'running') audioUnlock(); }, { passive: true });
  });

  var ui = {
    view: 'today',
    date: E.todayISO(),
    patientId: '',
    search: '',
    filter: 'all',
    lastCode: '',
    pendingImport: null,
    deferredPrompt: null,
    onlineRows: null,
    pendingRows: null,
    feedErr: null,
    feedErrCode: '',
    feedBusy: false,
    feedLastAt: 0,
    feedDeferred: false,
    installDismiss: false
  };

  var appEl = document.getElementById('app');
  var modalEl = document.getElementById('modal-root');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  /* ---------- أدوات ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { return document.getElementById(id); }
  function money(n) { return E.money(n); }
  /* ---------- دفع حجوزات التطبيق للجسر (عشان صفحة المرضى تشوفها) ---------- */
  var bridgeTimer = null;
  function scheduleBridgeSync() {
    if (bridgeTimer) clearTimeout(bridgeTimer);
    bridgeTimer = setTimeout(syncBridgeBookings, 1500);
  }
  function bridgeTok() {
    var m = String(feedUrlNow() || '').match(/[?&]t=([A-Za-z0-9]+)/);
    return m ? m[1] : '';
  }
  function bridgePost(payload) {
    var u = feedUrlNow();
    if (!u) return Promise.resolve(false);
    return fetch(String(u).split('?')[0], {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); })
      .then(function (j) { return !!(j && j.ok); })
      .catch(function () { return false; });
  }
  function bridgeTok() {
    var u = feedUrlNow();
    var m = String(u || '').match(/[?&]t=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  /* حذف حجز: بيسأل الأول، وبعدين بيشيله من الشيت ومن الجهاز */
  function openWipe() {
    var word = langNow() === 'en' ? 'DELETE' : 'امسح';
    var n = store.patients.length, m = store.appointments.length;
    openModal('<div class="sheet-head"><h2 style="color:#B4471F">مسح كل البيانات</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p style="font-size:15px;margin:4px 0 10px">' +
      (langNow() === 'en'
        ? 'This deletes ' + n + ' patient(s) and ' + m + ' appointment(s) from this device only. It cannot be undone.'
        : 'ده هيمسح ' + E.toAr(n) + ' مريض و' + E.toAr(m) + ' موعد من الجهاز ده بس. مفيش رجوع بعد كده.') + '</p>' +
      '<p class="small muted">الجدول اللي على جوجل مش هيتأثر، ومفيش نسخة احتياطية هتتمسح.</p>' +
      '<div class="field"><label>' + (langNow() === 'en' ? 'Type ' + word + ' to confirm' : 'اكتب «' + word + '» عشان تأكد') + '</label>' +
      '<input id="wipe-word" dir="auto" autocomplete="off"></div>' +
      '<div class="sheet-actions">' +
      '<button class="btn danger wide" id="wipe-go" data-act="wipe-yes" disabled>' + (langNow() === 'en' ? 'Delete everything' : 'امسح كل حاجة') + '</button>' +
      '<button class="btn ghost wide" data-act="close">' + (langNow() === 'en' ? 'Cancel' : 'إلغاء') + '</button></div>');
    /* التفعيل بيتم من مستمع عام (شوف document input تحت) عشان يشتغل مهما اتعاد رسم المودال */
  }

  function doWipe() {
    store.patients = [];
    store.appointments = [];
    store.payments = [];
    store.plans = [];
    store.settings.feedSeen = 0;
    store.settings.onlineNew = 0;
    persist();
    closeModal();
    ui.view = 'today'; ui.patientId = '';
    toast(langNow() === 'en' ? 'All data on this device was deleted' : 'اتمسحت كل البيانات من الجهاز ده', 'ok');
    render();
  }

  function openApptDel(id) {
    var a = store.appointments.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    var q = langNow() === 'en'
      ? 'Delete the booking for ' + a.name + ' at ' + E.fmtTime(a.time) + '?'
      : 'تحذف حجز ' + a.name + ' الساعة ' + E.fmtTime(a.time) + '؟';
    openModal('<div class="sheet-head"><h2>حذف الحجز</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p style="font-size:15px;margin:4px 0 14px">' + esc(q) + '</p>' +
      '<p class="small muted">الحجز هيتشال من الجدول، والميعاد هيرجع فاضي في صفحة الحجز.</p>' +
      '<div class="sheet-actions">' +
      '<button class="btn danger wide" data-act="appt-del-yes" data-id="' + a.id + '">' + (langNow() === 'en' ? 'Yes, delete' : 'أيوه، احذف') + '</button>' +
      '<button class="btn ghost wide" data-act="close">' + (langNow() === 'en' ? 'No' : 'لأ') + '</button>' +
      '</div>');
  }

  async function doApptDelete(id) {
    var a = store.appointments.filter(function (x) { return x.id === id; })[0];
    if (!a) { closeModal(); return; }
    var tk = bridgeTok();
    var okRemote = true, why = '';
    if (tk && navigator.onLine) {
      try {
        var r = await fetch(String(feedUrlNow()).split('?')[0], {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ op: 'del', t: tk, date: a.date, time: a.time, name: a.name, phone: a.phone || '' })
        });
        var j = await r.json();
        okRemote = !!(j && j.ok);
        if (!okRemote) why = (j && j.error) || 'error';
      } catch (e) { okRemote = false; why = 'net'; }
    } else if (!navigator.onLine) { okRemote = false; why = 'offline'; }

    if (!okRemote && why !== 'offline') {
      closeModal();
      toast((langNow() === 'en' ? "Couldn't delete it from the sheet — try again" : 'مش قادر أحذفه من الجدول — جرّب تاني') + (why ? ' (' + why + ')' : ''), 'err');
      return;
    }

    /* لو كان التطبيق علّم الميعاد محجوز، نفكّه */
    if (a.bridgeSynced && !a.bridgeReleased) {
      try { await bridgePost({ op: 'appbook', t: tk, date: a.date, time: a.time, free: true }); } catch (e) { }
    }
    store.appointments = store.appointments.filter(function (x) { return x.id !== id; });
    persist(); closeModal();
    toast(langNow() === 'en' ? 'Booking deleted and the slot is free again' : 'اتحذف الحجز والميعاد رجع فاضي', 'ok');
    render();
    setTimeout(function () { feedAutoCheck(true); }, 1200);
  }

  function syncBridgeBookings() {
    var tk = bridgeTok();
    if (!tk || !navigator.onLine) return;
    var t = E.todayISO();
    store.appointments.forEach(function (a) {
      if (a.fromForm || !a.date || !a.time) return;
      if (a.status === 'cancelled') {
        if (a.bridgeSynced && !a.bridgeReleased) {
          bridgePost({ op: 'appbook', t: tk, date: a.date, time: a.time, free: true }).then(function (ok) {
            if (ok) { a.bridgeReleased = true; persist(true); }
          });
        }
        return;
      }
      if (a.bridgeSynced || a.date < t) return;
      bridgePost({ op: 'appbook', t: tk, date: a.date, time: a.time }).then(function (ok) {
        if (ok) { a.bridgeSynced = true; persist(true); }
      });
    });
  }

  function persist(skipDirty) {
    if (!skipDirty && driveState() === 'active') store.settings.driveDirty = true;
    E.save(store);
    idbMirror();
    if (!skipDirty) scheduleDriveBackup();
    scheduleBridgeSync();
  }

  /* ---------- نسخة إضافية على IndexedDB (أمان أكتر للتخزين) ---------- */
  var IDB_NAME = DEMO_MODE ? 'eyaada_demo_db' : 'eyaada_prod_db', IDB_STORE = 'kv', IDB_KEY = 'store';
  var idbTimer = null;

  function idbOpen() {
    return new Promise(function (res, rej) {
      if (typeof indexedDB === 'undefined') return rej(new Error('noidb'));
      var rq = indexedDB.open(IDB_NAME, 1);
      rq.onupgradeneeded = function () { if (!rq.result.objectStoreNames.contains(IDB_STORE)) rq.result.createObjectStore(IDB_STORE); };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error || new Error('idb')); };
    });
  }

  function idbPut(rec) {
    return idbOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(rec, IDB_KEY);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { rej(tx.error || new Error('idb')); };
      });
    });
  }

  function idbGet() {
    return idbOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction(IDB_STORE, 'readonly');
        var r = tx.objectStore(IDB_STORE).get(IDB_KEY);
        r.onsuccess = function () { res(r.result || null); };
        r.onerror = function () { rej(r.error || new Error('idb')); };
      });
    });
  }

  function idbMirror() {
    clearTimeout(idbTimer);
    idbTimer = setTimeout(function () {
      var at = Date.now();
      try {
        idbPut({ store: store, at: at }).then(function () {
          try { localStorage.setItem('eyaada_saved_at', String(at)); } catch (e) { }
        }).catch(function () { });
      } catch (e) { }
    }, 800);
  }

  function storeCount(x) {
    return (x.patients || []).length + (x.appointments || []).length + (x.payments || []).length + ((x.plans || []).length);
  }

  function idbRestore() {
    var localAt = 0;
    try { localAt = Number(localStorage.getItem('eyaada_saved_at') || 0); } catch (e) { }
    idbGet().then(function (rec) {
      var cand = rec && rec.store;
      if (!cand) return;
      var recAt = Number(rec.at || 0);
      if (storeCount(store) && recAt <= localAt) return;
      var c = E.normalizeStore(cand);
      if (!storeCount(c)) return;
      store = c;
      E.save(store);
      try { localStorage.setItem('eyaada_saved_at', String(recAt || Date.now())); } catch (e) { }
      toast('رجّعت بياناتك من النسخة المحفوظة على الجهاز', 'ok');
      render();
    }).catch(function () { });
  }

  /* ---------- الجهاز والتثبيت ---------- */
  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  }

  function installCardHTML() {
    var html = '<div class="card"><div class="list-head" style="margin-top:0"><h2>تثبيت التطبيق</h2></div>';
    if (isStandalone()) {
      return html + '<p class="small muted">التطبيق متثبت على الشاشة الرئيسية ✓ ده أحسن وضع: بيفتح أسرع، والبيانات بتفضل محفوظة أكتر.</p></div>';
    }
    if (isIOS()) {
      return html +
        '<p class="small">التثبيت على الآيفون خطوتين:</p>' +
        '<ol class="small muted" style="margin:6px 18px 0;padding:0;line-height:2">' +
        '<li>افتح التطبيق في <strong>سفاري</strong>.</li>' +
        '<li>اضغط زر <strong>المشاركة</strong> (المربع اللي فوقه سهم).</li>' +
        '<li>اختار <strong>«إضافة إلى الشاشة الرئيسية»</strong> وبعدها <strong>«إضافة»</strong>.</li></ol>' +
        '<p class="small" style="color:#8A5F13;margin-top:10px">مهم على الآيفون: سفاري بيمسح بيانات المواقع اللي مش متثبتة على الشاشة الرئيسية لو قعدت فترة من غير استخدام. التثبيت شرط إن بيانات المرضى تفضل، والنسخة على جوجل هي الأمان التاني.</p></div>';
    }
    html += '<p class="small muted">ثبّت التطبيق على شاشة الموبايل عشان يفتح أسرع وبياناتك تفضل في أمان.</p>';
    if (ui.deferredPrompt) {
      html += '<div class="row-actions"><button class="btn primary" data-act="install">تثبيت التطبيق</button></div>';
    } else {
      html += '<p class="small muted mt8">من قائمة المتصفح (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</p>';
    }
    return html + '</div>';
  }
  function toast(msg, kind, ms) {
    toastEl.textContent = msg;
    toastEl.className = 'toast show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.className = 'toast'; }, ms || 3200);
  }
  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime || 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }
  function copyText(t, okMsg) {
    try {
      navigator.clipboard.writeText(t).then(function () { toast(okMsg || 'اتنسخ', 'ok'); }, function () { toast('مش قادر أنسخ', 'err'); });
    } catch (e) { toast('مش قادر أنسخ', 'err'); }
  }

  function openModal(html, cls) {
    modalEl.innerHTML = '<div class="overlay" data-act="overlay"><div class="sheet ' + (cls || '') + '">' + html + '</div></div>';
    document.body.classList.add('locked');
    var first = modalEl.querySelector('input, textarea, select');
    if (first) setTimeout(function () { first.focus(); }, 80);
  }
  function closeModal() {
    setTimeout(function () { if (ui.feedDeferred) { ui.feedDeferred = false; feedAutoCheck(true); } }, 900);
    modalEl.innerHTML = '';
    document.body.classList.remove('locked');
  }

  var ICON = {
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 15h3"/></svg>',
    follow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M4 12h13M4 17h7"/><path d="M17.5 15.5l2 2 3-3.5"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.6-3.4 3.2-5.4 6.2-5.4s5.6 2 6.2 5.4"/><path d="M16.5 5.4a3.2 3.2 0 010 6M18 20c-.2-1.7-.7-3.1-1.6-4.2 2.4.3 4.2 1.9 4.6 4.2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.5 7.2l2 1.2M17.5 15.6l2 1.2M4.5 16.8l2-1.2M17.5 8.4l2-1.2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1112 20.2zm4.7-6c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1a6.7 6.7 0 01-2-1.2 7.4 7.4 0 01-1.4-1.7c-.1-.3 0-.4.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.2-.2-.5-.3z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 019.5 4a7 7 0 1010.5 10.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 3.5h3l1.5 4-2 1.4a11 11 0 005.6 5.6l1.4-2 4 1.5v3c0 1.1-.9 2-2 2A16.5 16.5 0 014.5 5.5c0-1.1.9-2 2-2z"/></svg>'
  };

  function headerHTML(title, sub, backAct) {
    return '<header class="topbar">' +
      (backAct
        ? '<button class="icon-btn" data-act="' + backAct + '" aria-label="رجوع">' + ICON.back + '</button>'
        : '<img class="brand-mark" src="icon-mark.png" alt="">') +
      '<div class="topbar-text"><h1>' + esc(title) + (DEMO_MODE ? ' <span class="pill demo">نسخة تجريبية</span>' : '') + '</h1><p>' + esc(sub) + '</p></div>' +
      '<button class="icon-btn" data-act="theme-toggle" aria-label="الوضع الليلي">' + (themeNow() === 'dark' ? ICON.sun : ICON.moon) + '</button>' +
      '<button class="icon-btn" data-act="go-settings" aria-label="الإعدادات">' + ICON.gear + '</button>' +
      '</header>';
  }

  function navHTML() {
    var items = [
      ['today', 'النهاردة', ICON.today],
      ['schedule', 'المواعيد', ICON.cal],
      ['follow', 'متابعة', ICON.follow],
      ['patients', 'المرضى', ICON.people],
      ['settings', 'الإعدادات', ICON.gear]
    ];
    return '<nav class="tabbar">' + items.map(function (it) {
      return '<button class="tab ' + (ui.view === it[0] ? 'on' : '') + '" data-act="nav" data-view="' + it[0] + '">' + it[2] + '<span>' + it[1] + '</span></button>';
    }).join('') + '</nav>';
  }

  function creditHTML() {
    return '<div class="credit" data-act="go-dev">صنع بواسطة عبد الحميد صلاح — كل الحقوق محفوظة<br>' +
      '<span>البيانات محفوظة على الجهاز ده بس</span></div>';
  }

  function render() {
    var html = '<div class="shell">';
    if (ui.view === 'today') html += headerHTML(store.settings.doctorName || 'عيادة الأسنان', E.fmtDateFull(E.todayISO()));
    else if (ui.view === 'schedule') html += headerHTML('المواعيد', E.dayPhrase(ui.date));
    else if (ui.view === 'follow') html += headerHTML('متابعة', 'خطط العلاج والفلوس ومواعيد بكرة');
    else if (ui.view === 'patients') html += headerHTML('المرضى', E.toAr(store.patients.length) + ' مريض');
    else if (ui.view === 'settings') html += headerHTML('الإعدادات', 'بيانات العيادة والنسخ الاحتياطي');
    else if (ui.view === 'patient') {
      var p = E.patientById(store, ui.patientId);
      html += headerHTML(p ? p.name : 'ملف مريض', 'ملف المريض', 'go-back');
    }
    else if (ui.view === 'about') html += headerHTML('عن المركز', 'بيانات العيادة', 'go-settings');
    else if (ui.view === 'dev') html += headerHTML('عن التطبيق', 'عبد الحميد صلاح', 'go-settings');
    html += '<main class="main">';
    if (ui.view === 'today') html += todayHTML();
    else if (ui.view === 'schedule') html += scheduleHTML();
    else if (ui.view === 'follow') html += followHTML();
    else if (ui.view === 'patients') html += patientsHTML();
    else if (ui.view === 'settings') html += settingsHTML();
    else if (ui.view === 'patient') html += patientHTML();
    else if (ui.view === 'about') html += aboutHTML();
    else if (ui.view === 'dev') html += devHTML();
    html += '</main>';
    if (ui.view !== 'patient') html += navHTML();
    if (ui.view === 'today' || ui.view === 'schedule') html += fabHTML();
    html += '</div>';
    appEl.innerHTML = html;
    translateTree(appEl);
    ensureTranslateObserver();
    afterRender();
  }

  function fabHTML() {
    return '<button class="fab" data-act="new-appt">' + ICON.plus + '<span>حجز موعد</span></button>';
  }

  function afterRender() {
    if (ui.view === 'patients' && ui.focusSearch) {
      var s = byId('q');
      if (s) { s.focus(); ui.focusSearch = false; }
    }
  }

  /* ---------- شاشة النهاردة ---------- */
  function apptActionsHTML(a) {
    var acts = [];
    if (a.status === 'waiting') {
      acts.push('<button class="btn small" data-act="appt-status" data-id="' + a.id + '" data-status="in">دخل</button>');
      acts.push('<button class="btn small primary" data-act="appt-status" data-id="' + a.id + '" data-status="done">خلص</button>');
    } else if (a.status === 'in') {
      acts.push('<button class="btn small primary" data-act="appt-status" data-id="' + a.id + '" data-status="done">خلص</button>');
    } else if (a.status === 'done') {
      var bal = E.patientBalance(store, a.patientId);
      if (bal.remaining > 0 && a.patientId) acts.push('<button class="btn small" data-act="pay" data-patient="' + a.patientId + '">تحصيل</button>');
    } else if (a.status === 'cancelled' || a.status === 'noshow') {
      acts.push('<button class="btn small" data-act="appt-status" data-id="' + a.id + '" data-status="waiting">رجّع للمواعيد</button>');
    }
    if (a.phone) {
      acts.push('<button class="btn small wa" data-act="wa-confirm" data-id="' + a.id + '">' + ICON.wa + 'تأكيد</button>');
      acts.push('<button class="btn small" data-act="call" data-phone="' + esc(a.phone) + '">' + ICON.phone + '</button>');
    }
    acts.push('<button class="btn small danger" data-act="appt-del" data-id="' + a.id + '" title="حذف">🗑</button>');
    acts.push('<button class="btn small" data-act="appt-more" data-id="' + a.id + '">⋯</button>');
    return acts.join('');
  }

  function freeWord(n) {
    if (!n) return 'مفيش أوقات فاضية';
    if (n === 1) return 'وقت فاضي واحد';
    if (n === 2) return 'وقتين فاضيين';
    if (n <= 10) return E.toAr(n) + ' أوقات فاضية';
    return E.toAr(n) + ' وقت فاضي';
  }

  function timeHTML(t) {
    var m = E.toMinutes(t);
    var h = Math.floor(m / 60), mm = m % 60;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    if (langNow() === 'en') return h12 + ':' + ('0' + mm).slice(-2) + '<small>' + (h < 12 ? 'AM' : 'PM') + '</small>';
    var suffix = h < 12 ? 'ص' : 'م';
    return E.toAr(h12) + ':' + E.toAr(('0' + mm).slice(-2)) + '<small>' + suffix + '</small>';
  }

  function apptRowHTML(a, clash) {
    clash = clash || [];
    var cls = 'appt' + (a.status === 'done' ? ' is-done' : '') + (a.status === 'cancelled' || a.status === 'noshow' ? ' is-cancelled' : '');
    var pillCls = a.status === 'waiting' ? 'wait' : a.status === 'in' ? 'in' : a.status === 'done' ? 'done' : 'cancel';
    var clashPill = clash.length ? ' <span class="pill conflict">تعارض</span>' : '';
    return '<div class="' + cls + '">' +
      '<div class="time">' + timeHTML(a.time) + '</div>' +
      '<div class="body">' +
        '<div class="name">' + esc(a.name) + ' <span class="pill ' + pillCls + '">' + esc(E.statusLabel(a.status)) + '</span>' + clashPill + '</div>' +
        '<div class="meta">' + (clash.length ? '<span style="color:#B4471F">مع: ' + esc(clash.join('، ')) + '</span>' : '') +
          '<span>' + esc(a.service) + '</span>' +
          (a.price ? '<span>' + money(a.price) + '</span>' : '') +
          (a.phone ? '<span>' + esc(a.phone) + '</span>' : '') +
        '</div>' +
        '<div class="acts">' + apptActionsHTML(a) + '</div>' +
      '</div></div>';
  }

  function todayHTML() {
    var t = E.todayISO();
    var list = E.apptsOn(store, t);
    var st = E.dayStats(store, t);
    var tm = E.apptsOn(store, E.addDays(t, 1));
    var html = '<div class="hero">' +
      '<div class="label">مواعيد النهاردة — ' + E.fmtDateFull(t) + '</div>' +
      '<div class="big">' + (st.total ? E.toAr(st.total) + ' موعد' : 'مفيش مواعيد') + '</div>' +
      '<div class="sub">' + (st.total === 0 ? 'لسه مفيش حجز النهاردة' :
        (st.waiting ? E.toAr(st.waiting) + ' منتظر · ' : '') + (st.in ? E.toAr(st.in) + ' داخل · ' : '') +
        E.toAr(st.done) + ' خلص' + (st.cancelled ? ' · ' + E.toAr(st.cancelled) + ' ملغي' : '')) + '</div>' +
      '<div class="hero-row">' +
        '<div class="mini teal"><span>محصّل النهاردة</span><strong>' + money(E.totals(store, t).collectedToday) + '</strong></div>' +
        '<div class="mini gold"><span>كشوفات النهاردة</span><strong>' + money(st.doneValue) + '</strong></div>' +
      '</div></div>';

    if (!DEMO_MODE && !feedUrlNow()) {
      html += '<div class="card" data-tint="info">' +
        '<strong>فعّل سحب الحجوزات</strong>' +
        '<p class="small muted">اكتب كود العيادة مرة واحدة على الجهاز ده، وبعد كده الحجوزات بتتسحب لوحدها.</p>' +
        '<div class="field" style="margin-top:8px"><input id="feed-code" dir="ltr" placeholder="كود العيادة"></div>' +
        '<div class="row-actions"><button class="btn small primary" data-act="feed-setup">تفعيل</button></div></div>';
    }

    if (isIOS() && !isStandalone() && !ui.installDismiss) {
      html += '<div class="card" data-tint="info">' +
        '<strong>ضيف التطبيق على الشاشة الرئيسية</strong>' +
        '<p class="small muted">عشان بيانات المرضى تفضل محفوظة على الآيفون: اضغط زر <strong>المشاركة</strong> في سفاري ← <strong>«إضافة إلى الشاشة الرئيسية»</strong> ← <strong>«إضافة»</strong>.</p>' +
        '<div class="row-actions"><button class="btn small" data-act="go-settings">التفاصيل</button>' +
        '<button class="btn small ghost" data-act="install-hide">مش دلوقتي</button></div></div>';
    }

    var nowM = E.nowMinutes();
    var nxt = list.filter(function (a) {
      return (a.status === 'waiting' || a.status === 'in') && E.toMinutes(a.time) >= nowM - 10;
    }).sort(function (a, b) { return E.toMinutes(a.time) - E.toMinutes(b.time); })[0];
    if (nxt) {
      var diff = E.toMinutes(nxt.time) - nowM;
      var when = diff <= 0 ? 'دلوقتي' : (diff <= 60 ? 'بعد ' + E.toAr(diff) + ' دقيقة' : 'الساعة ' + E.fmtTime(nxt.time));
      html += '<div class="card" data-tint="gold">' +
        '<strong>الموعد الجاي: ' + esc(nxt.name) + ' — ' + esc(when) + '</strong>' +
        '<p class="small muted">' + E.fmtTime(nxt.time) + (nxt.service ? ' · ' + esc(nxt.service) : '') + '</p></div>';
    }

    if (!(ui.pendingRows && ui.pendingRows.length) && ui.feedErr && feedUrlNow()) {
      html += '<div class="card" data-tint="danger">' +
        '<strong>الحجوزات مش بتتسحب</strong>' +
        '<p class="small muted">' + esc(ui.feedErr) + (ui.feedErrCode ? ' <span style="opacity:.7">(كود: ' + esc(ui.feedErrCode) + ')</span>' : '') + '</p>' +
        '<div class="row-actions"><button class="btn small primary" data-act="online-pull">جرّب تاني</button>' +
        '<button class="btn small" data-act="go-settings">الإعدادات</button></div></div>';
    }

    if (!(ui.pendingRows && ui.pendingRows.length) && !feedUrlNow() && sheetIdFrom(store.settings.sheetUrl) && !sheetTokLoad()) {
      html += '<div class="card" data-tint="info">' +
        '<strong>حجوزات الفورم</strong>' +
        '<p class="small muted">اضغط لتسحب حجوزات الشيت الجديدة (محتاج تسجيل دخول بحساب العيادة أول مرة).</p>' +
        '<div class="row-actions"><button class="btn small primary" data-act="online-pull">تحديث الحجوزات</button></div></div>';
    }

    if (ui.pendingRows && ui.pendingRows.length) {
      html += '<div class="card newpulse" data-tint="gold">' +
        '<strong>فيه ' + E.toAr((ui.pendingRows || []).filter(function (r) { return !r.dup && !r.dupForm; }).length) + ' حجز جديد مستني على الفورم</strong>' +
        '<p class="small muted">حد حجز من الفورم ولسه ماتضافش في المواعيد.</p>' +
        (function () {
          var n = (ui.pendingRows || []).filter(function (r) { return !r.dup && !r.dupForm && r.clash && r.clash.length; }).length;
          return n ? '<p class="small" style="color:#B4471F">فيه ' + E.toAr(n) + ' حجز منهم على نفس ميعاد موعد موجود.</p>' : '';
        })() +
        '<div class="row-actions"><button class="btn small primary" data-act="pending-open">راجع الحجوزات</button>' +
        '<button class="btn small" data-act="online-pull">تحديث الحجوزات</button></div></div>';
    }

    if (store.settings.onlineNew > 0) {
      html += '<div class="card" data-tint="info">' +
        '<strong>فيه ' + E.toAr(store.settings.onlineNew) + ' حجز جديد من الفورم</strong>' +
        '<p class="small muted">اتضافوا في المواعيد. راجعهم واتأكد منهم.</p>' +
        '<div class="row-actions"><button class="btn small primary" data-act="online-clear">شفتهم</button>' +
        '<button class="btn small" data-act="go-schedule">المواعيد</button></div></div>';
    }

    var clashList = list.filter(function (a) { return clashNames(list, a).length; });
    if (clashList.length) {
      html += '<div class="card" data-tint="danger">' +
        '<strong>فيه تعارض في المواعيد</strong>' +
        '<p class="small muted">' + E.toAr(clashList.length) + ' موعد على نفس الميعاد: ' +
        clashList.slice(0, 3).map(function (a) { return esc(E.fmtTime(a.time)) + ' — <span dir="rtl" style="unicode-bidi:isolate">' + esc(a.name) + '</span>'; }).join(' · ') +
        (clashList.length > 3 ? ' …' : '') + '</p></div>';
    }

    html += '<div class="list-head"><h2>مواعيد النهاردة</h2><span class="count">' + E.toAr(list.length) + ' موعد</span></div>';
    html += '<div class="card">' + (list.length ? list.map(function (a) { return apptRowHTML(a, clashNames(list, a)); }).join('') :
      '<div class="empty"><span class="big-emoji">🦷</span><p>مفيش مواعيد النهاردة</p><p class="small">اضغط «حجز موعد» وابدأ.</p></div>') + '</div>';

    if (tm.length) {
      html += '<div class="list-head"><h2>مواعيد بكرة</h2><span class="count">' + E.toAr(tm.length) + ' موعد</span></div>';
      html += '<div class="card">' + tm.map(function (a) {
        return '<div class="patient-row"><div class="avatar">' + esc(a.name.trim().charAt(0)) + '</div>' +
          '<div class="body"><div class="name">' + esc(a.name) + '</div><div class="sub">' + E.fmtTime(a.time) + ' · ' + esc(a.service) + '</div></div>' +
          '<div class="side">' + (a.phone ? '<button class="btn small wa" data-act="wa-confirm" data-id="' + a.id + '">تأكيد</button>' : '') + '</div></div>';
      }).join('') + '</div>';
    }

    var unpaid = store.patients.map(function (p) { return { p: p, b: E.patientBalance(store, p.id) }; })
      .filter(function (x) { return x.b.remaining > 0; })
      .sort(function (a, b) { return b.b.remaining - a.b.remaining; });
    if (unpaid.length) {
      var totalDue = unpaid.reduce(function (s, x) { return s + x.b.remaining; }, 0);
      html += '<div class="list-head"><h2>فلوس عند المرضى</h2><span class="count">' + money(totalDue) + '</span></div>';
      html += '<div class="card">' + unpaid.slice(0, 5).map(function (x) {
        return '<div class="patient-row" data-act="open-patient" data-id="' + x.p.id + '">' +
          '<div class="avatar">' + esc(x.p.name.charAt(0)) + '</div>' +
          '<div class="body"><div class="name">' + esc(x.p.name) + '</div><div class="sub">' + esc(x.p.phone || '') + '</div></div>' +
          '<div class="side"><span class="pill money">' + money(x.b.remaining) + '</span></div></div>';
      }).join('') + '</div>';
    }
    html += creditHTML();
    return html;
  }

  /* ---------- شاشة المواعيد ---------- */
  function scheduleHTML() {
    var t = E.todayISO();
    var days = [];
    for (var i = -1; i < 7; i++) days.push(E.addDays(t, i));
    var list = E.apptsOn(store, ui.date);
    var html = '<div class="chips" style="margin-bottom:12px">' + days.map(function (d) {
      var n = E.apptsOn(store, d).length;
      var label = d === t ? 'النهاردة' : E.weekdayName(d) + ' ' + E.toAr(E.parseISO(d).getDate());
      return '<button class="chip ' + (ui.date === d ? 'on' : '') + '" data-act="pick-date" data-date="' + d + '">' +
        esc(label) + (n ? ' <span class="n">(' + E.toAr(n) + ')</span>' : '') + '</button>';
    }).join('') + '</div>';

    html += '<div class="card" style="display:flex;align-items:center;gap:10px">' +
      '<div style="flex:1"><strong>' + E.dayPhrase(ui.date) + '</strong><p class="small muted">' + E.fmtDate(ui.date) + '</p></div>' +
      '<input type="date" id="date-jump" value="' + ui.date + '" style="border:1px solid var(--line);border-radius:11px;padding:8px;background:#fff;max-width:150px">' +
      '</div>';

    html += '<div class="list-head"><h2>' + (langNow() === 'en' ? 'Appointments — ' : 'مواعيد ') + esc(E.dayPhrase(ui.date)) + '</h2><span class="count">' + E.toAr(list.length) + ' موعد</span></div>';
    html += '<div class="card">' + (list.length ? list.map(function (a) { return apptRowHTML(a, clashNames(list, a)); }).join('') :
      '<div class="empty"><span class="big-emoji">📅</span><p>اليوم ده فاضي</p></div>') + '</div>';
    html += creditHTML();
    return html;
  }

  /* ---------- حجز موعد ---------- */
  var pendingPlanItem = '';

  function openBooking(presetDate) {
    var t = E.todayISO();
    var b = {
      date: E.nextOpenDay(store, presetDate || ui.date || t, t),
      time: '',
      service: (store.settings.services[0] || {}).name || 'كشف',
      price: ''
    };
    b.time = E.nextFreeTime(store, b.date, t);

    function serviceChips() {
      return store.settings.services.map(function (s) {
        return '<button type="button" class="chip ' + (b.service === s.name ? 'on' : '') + '" data-svc="' + esc(s.name) + '">' + esc(s.name) + '</button>';
      }).join('');
    }
    function slotGrid() {
      if (E.isClosed(store, b.date)) {
        return '<p class="warn-box" style="grid-column:1/-1">' + esc(E.weekdayName(b.date)) + ' العيادة مقفولة. اختار يوم تاني.</p>';
      }
      var slots = E.freeSlots(store, b.date, t);
      var html = slots.map(function (s) {
        return '<button type="button" class="time-btn ' + (b.time === s.time ? 'on' : '') + (s.past ? ' past' : '') + '" data-time="' + s.time + '">' + E.fmtTime(s.time) + '</button>';
      }).join('');
      return html || '<p class="small muted">مفيش أوقات فاضية في اليوم ده — غيّر اليوم أو قلّل مدة الموعد من الإعدادات.</p>';
    }

    openModal(
      '<div class="sheet-head"><h2>حجز موعد جديد</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="two"><div class="field"><label>اسم المريض</label><input id="bk-name" placeholder="الاسم" autocomplete="off"></div>' +
      '<div class="field"><label>التليفون</label><input id="bk-phone" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="off"></div></div>' +
      '<div id="bk-known" class="small muted" style="margin:-6px 0 8px"></div>' +
      '<div class="field"><label>الخدمة</label><div class="chips" id="bk-svc">' + serviceChips() + '</div></div>' +
      '<div class="field"><label>اليوم</label><div class="seg" id="bk-day">' +
        '<button type="button" data-day="' + t + '" class="' + (b.date === t ? 'on' : '') + '">النهاردة</button>' +
        '<button type="button" data-day="' + E.addDays(t, 1) + '" class="' + (b.date === E.addDays(t, 1) ? 'on' : '') + '">بكرة</button>' +
        '<button type="button" data-day="other" class="' + (b.date !== t && b.date !== E.addDays(t, 1) ? 'on' : '') + '">تاريخ تاني</button>' +
      '</div>' +
      '<div id="bk-date-wrap" style="display:' + (b.date !== t && b.date !== E.addDays(t, 1) ? 'block' : 'none') + ';margin-top:8px">' +
      '<input type="date" id="bk-date" value="' + b.date + '"></div></div>' +
      '<div class="field"><label>الساعة <span class="small muted" id="bk-slot-info"></span></label><div class="time-grid" id="bk-slots">' + slotGrid() + '</div></div>' +
      '<div class="field"><label>السعر (جنيه)</label><input id="bk-price" inputmode="decimal" placeholder="0" value="' + (E.servicePrice(store, b.service) || '') + '"></div>' +
      '<div class="field"><label>ملاحظات (اختياري)</label><input id="bk-notes" placeholder="مثال: حشو ضرس، عنده حساسية"></div>' +
      '<div id="bk-err"></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="bk-save">حفظ الموعد</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>', 'tall');

    function refreshSlots() {
      var wrap = byId('bk-slots');
      if (wrap) wrap.innerHTML = slotGrid();
      var info = byId('bk-slot-info');
      if (info) {
        var free = E.freeSlots(store, b.date, t).filter(function (s) { return !s.past; }).length;
        info.textContent = '— ' + freeWord(free);
      }
    }
    refreshSlots();

    modalEl.addEventListener('click', function (ev) {
      var sv = ev.target.closest('[data-svc]');
      if (sv) {
        b.service = sv.getAttribute('data-svc');
        byId('bk-svc').querySelectorAll('.chip').forEach(function (c) { c.classList.remove('on'); });
        sv.classList.add('on');
        var p = E.servicePrice(store, b.service);
        if (p) byId('bk-price').value = String(p);
      }
      var tb = ev.target.closest('[data-time]');
      if (tb) {
        b.time = tb.getAttribute('data-time');
        byId('bk-slots').querySelectorAll('.time-btn').forEach(function (c) { c.classList.remove('on'); });
        tb.classList.add('on');
      }
      var db = ev.target.closest('[data-day]');
      if (db) {
        var d = db.getAttribute('data-day');
        if (d === 'other') {
          byId('bk-date-wrap').style.display = 'block';
          d = byId('bk-date').value || t;
        } else {
          byId('bk-date-wrap').style.display = 'none';
          byId('bk-date').value = d;
        }
        b.date = d;
        byId('bk-day').querySelectorAll('button').forEach(function (c) { c.classList.remove('on'); });
        db.classList.add('on');
        b.time = E.nextFreeTime(store, b.date, t);
        refreshSlots();
      }
    });

    modalEl.addEventListener('change', function (ev) {
      if (ev.target.id === 'bk-date') {
        b.date = ev.target.value || t;
        b.time = E.nextFreeTime(store, b.date, t);
        refreshSlots();
      }
    });

    var phoneEl = byId('bk-phone');
    phoneEl.addEventListener('blur', function () {
      var known = E.patientByPhone(store, phoneEl.value);
      var box = byId('bk-known');
      if (known) {
        box.innerHTML = 'مريض موجود قبل كده: <strong>' + esc(known.name) + '</strong> — هيتضاف على ملفه.';
        if (!byId('bk-name').value) byId('bk-name').value = known.name;
      } else box.textContent = '';
    });

    byId('bk-save').addEventListener('click', function () {
      var name = byId('bk-name').value.trim();
      var phone = phoneEl.value.trim();
      var errs = [];
      if (!name) errs.push('اكتب اسم المريض');
      if (phone && phone.replace(/\D/g, '').length < 8) errs.push('التليفون مش مظبوط');
      if (!b.time) errs.push('اختار الساعة');
      var clash = E.apptsOn(store, b.date).some(function (a) { return a.time === b.time && a.status !== 'cancelled'; });
      if (clash) errs.push('الساعة دي محجوزة بالفعل');
      if (E.isClosed(store, b.date)) errs.push(E.weekdayName(b.date) + ' العيادة مقفولة — اختار يوم تاني');
      if (errs.length) {
        byId('bk-err').innerHTML = errs.map(function (e) { return '<div class="form-error">' + esc(e) + '</div>'; }).join('');
        return;
      }
      var found = E.findOrCreatePatient(store, name, phone);
      var price = E.num(byId('bk-price').value, 0);
      store.appointments.push({
        id: E.uid('a'),
        patientId: found.patient.id,
        name: name,
        phone: phone,
        date: b.date,
        time: b.time,
        service: b.service,
        price: E.round2(price),
        status: 'waiting',
        notes: byId('bk-notes').value.trim(),
        planItemId: pendingPlanItem || '',
        createdAt: new Date().toISOString()
      });
      pendingPlanItem = '';
      persist();
      closeModal();
      ui.date = b.date;
      toast('اتحجز: ' + name + ' — ' + E.dayPhrase(b.date) + ' ' + E.fmtTime(b.time), 'ok');
      render();
    });
  }

  /* ---------- المرضى ---------- */
  function patientsHTML() {
    var q = E.normName(ui.search);
    var list = store.patients.map(function (p) {
      var appts = E.apptsOf(store, p.id);
      var last = appts.filter(function (a) { return a.status === 'done' || a.status === 'in'; })[0];
      return { p: p, b: E.patientBalance(store, p.id), last: last, count: appts.length };
    }).filter(function (x) {
      if (q && E.normName(x.p.name).indexOf(q) === -1 && String(x.p.phone).indexOf(E.toEn(ui.search).replace(/\D/g, '')) === -1) return false;
      if (ui.filter === 'due') return x.b.remaining > 0;
      return true;
    }).sort(function (a, b) { return a.p.name.localeCompare(b.p.name, 'ar'); });

    var dueTotal = store.patients.reduce(function (s, p) { return s + Math.max(0, E.patientBalance(store, p.id).remaining); }, 0);

    var html = '<div class="searchbar">' + ICON.search +
      '<input id="q" placeholder="ابحث بالاسم أو التليفون" value="' + esc(ui.search) + '" autocomplete="off"></div>';
    html += '<div class="chips" style="margin-bottom:12px">' +
      '<button class="chip ' + (ui.filter === 'all' ? 'on' : '') + '" data-act="filter" data-filter="all">الكل (' + E.toAr(store.patients.length) + ')</button>' +
      '<button class="chip ' + (ui.filter === 'due' ? 'on' : '') + '" data-act="filter" data-filter="due">عليهم فلوس</button>' +
      '<span class="chip" style="background:var(--gold-soft);border-color:#F0E0BE;color:#8A5F13">إجمالي المتأخر: ' + money(dueTotal) + '</span>' +
      '</div>';

    html += '<div class="card">' + (list.length ? list.map(function (x) {
      return '<div class="patient-row" data-act="open-patient" data-id="' + x.p.id + '">' +
        '<div class="avatar">' + esc(x.p.name.charAt(0)) + '</div>' +
        '<div class="body"><div class="name">' + esc(x.p.name) + '</div>' +
        '<div class="sub">' + (x.p.phone ? esc(x.p.phone) + ' · ' : '') + E.toAr(x.count) + ' زيارة' +
        (x.last ? ' · آخرها ' + E.fmtDate(x.last.date) : '') + '</div></div>' +
        '<div class="side">' + (x.b.remaining > 0
          ? '<span class="pill money">' + money(x.b.remaining) + '</span>'
          : (x.b.paid > 0 ? '<span class="pill done">مسدد</span>' : '<span class="pill">غير مسدد</span>')) + '</div>' +
        '</div>';
    }).join('') : '<div class="empty"><span class="big-emoji">👤</span><p>مفيش مرضى بالبحث ده</p></div>') + '</div>';
    html += creditHTML();
    return html;
  }

  function patientHTML() {
    var p = E.patientById(store, ui.patientId);
    if (!p) return '<div class="empty"><p>المريض مش موجود</p></div>';
    var bal = E.patientBalance(store, p.id);
    var appts = E.apptsOf(store, p.id);
    var pays = store.payments.filter(function (x) { return x.patientId === p.id; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); });

    var html = '<div class="hero">' +
      '<div class="label">' + esc(p.phone || 'من غير تليفون') + (p.age ? ' · ' + esc(p.age) + ' سنة' : '') + '</div>' +
      '<div class="big" style="font-size:27px">' + esc(p.name) + '</div>' +
      '<div class="hero-row">' +
        '<div class="mini"><span>كشوفات</span><strong>' + money(bal.charged) + '</strong></div>' +
        '<div class="mini teal"><span>مدفوع</span><strong>' + money(bal.paid) + '</strong></div>' +
        '<div class="mini ' + (bal.remaining > 0 ? 'gold' : '') + '"><span>الباقي</span><strong>' + money(bal.remaining) + '</strong></div>' +
      '</div>' +
      '<div class="row-actions">' +
        (p.phone ? '<button class="btn small wa" data-act="wa-patient" data-id="' + p.id + '">' + ICON.wa + 'واتساب</button>' : '') +
        (p.phone ? '<button class="btn small" data-act="call" data-phone="' + esc(p.phone) + '">' + ICON.phone + 'اتصال</button>' : '') +
        '<button class="btn small primary" data-act="book-for" data-id="' + p.id + '">' + ICON.plus + 'موعد</button>' +
      '</div></div>';

    html += '<div class="row-actions">' +
      '<button class="btn" data-act="pay" data-patient="' + p.id + '">تحصيل / دفع</button>' +
      '<button class="btn" data-act="edit-patient" data-id="' + p.id + '">تعديل البيانات</button></div>';

    if (p.notes) html += '<div class="card mt12"><strong>ملاحظات</strong><p class="small">' + esc(p.notes) + '</p></div>';

    html += plansSectionHTML(p.id);

    html += '<div class="list-head"><h2>الزيارات والكشوفات</h2><span class="count">' + E.toAr(appts.length) + ' زيارة</span></div>';
    html += '<div class="card">' + (appts.length ? appts.map(function (a) {
      var pillCls = a.status === 'waiting' ? 'wait' : a.status === 'in' ? 'in' : a.status === 'done' ? 'done' : 'cancel';
      return '<div class="appt ' + (a.status === 'done' ? 'is-done' : '') + '">' +
        '<div class="time" style="flex:0 0 58px;font-size:13px">' + E.toAr(E.parseISO(a.date) ? E.parseISO(a.date).getDate() : '') +
        '<small>' + esc(E.weekdayName(a.date)) + '</small></div>' +
        '<div class="body"><div class="name" style="font-size:15px">' + esc(a.service) + ' <span class="pill ' + pillCls + '">' + esc(E.statusLabel(a.status)) + '</span></div>' +
        '<div class="meta"><span>' + E.fmtDate(a.date) + ' · ' + E.fmtTime(a.time) + '</span>' + (a.price ? '<span>' + money(a.price) + '</span>' : '') + '</div>' +
        (a.notes ? '<div class="small muted">' + esc(a.notes) + '</div>' : '') + '</div>' +
        '<button class="btn small" data-act="appt-more" data-id="' + a.id + '">⋯</button></div>';
    }).join('') : '<div class="empty"><p class="small">مفيش زيارات مسجلة</p></div>') + '</div>';

    if (pays.length) {
      html += '<div class="list-head"><h2>المدفوعات</h2><span class="count">' + E.toAr(pays.length) + ' دفعة</span></div>';
      html += '<div class="card">' + pays.map(function (x) {
        return '<div class="patient-row"><div class="body"><div class="name">' + money(x.amount) + '</div>' +
          '<div class="sub">' + E.fmtDate(x.date) + (x.note ? ' · ' + esc(x.note) : '') + '</div></div>' +
          '<button class="btn small" data-act="del-pay" data-id="' + x.id + '">حذف</button></div>';
      }).join('') + '</div>';
    }

    html += '<div class="row-actions mt12"><button class="btn danger" data-act="del-patient" data-id="' + p.id + '">حذف المريض</button></div>';
    html += creditHTML();
    return html;
  }

  /* ---------- دفع ---------- */
  function openPay(patientId) {
    var p = E.patientById(store, patientId);
    if (!p) return;
    var bal = E.patientBalance(store, p.id);
    openModal('<div class="sheet-head"><h2>تحصيل من ' + esc(p.name) + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="preview" style="margin-bottom:12px">' +
        '<div class="pv-line"><span>إجمالي الكشوفات</span><strong>' + money(bal.charged) + '</strong></div>' +
        '<div class="pv-line"><span>مدفوع</span><strong>' + money(bal.paid) + '</strong></div>' +
        '<div class="pv-line"><span>الباقي</span><strong style="color:var(--danger)">' + money(bal.remaining) + '</strong></div>' +
      '</div>' +
      '<div class="field"><label>المبلغ</label><input id="pay-amt" inputmode="decimal" value="' + (bal.remaining > 0 ? bal.remaining : '') + '"></div>' +
      '<div class="field"><label>التاريخ</label><input type="date" id="pay-date" value="' + E.todayISO() + '"></div>' +
      '<div class="field"><label>ملاحظة (اختياري)</label><input id="pay-note" placeholder="مثال: دفعة تحت الحساب"></div>' +
      '<div id="pay-err"></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="pay-save">تسجيل الدفعة</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>');

    byId('pay-save').addEventListener('click', function () {
      var amt = E.round2(E.num(byId('pay-amt').value, 0));
      if (!(amt > 0)) { byId('pay-err').innerHTML = '<div class="form-error">اكتب مبلغ أكبر من صفر</div>'; return; }
      store.payments.push({
        id: E.uid('pay'), patientId: p.id, appointmentId: '', amount: amt,
        date: byId('pay-date').value || E.todayISO(), method: 'cash', note: byId('pay-note').value.trim()
      });
      persist();
      closeModal();
      toast('اتسجل دفع ' + money(amt) + ' من ' + p.name, 'ok');
      render();
    });
  }

  /* ---------- خيارات الموعد ---------- */
  function openApptMore(id) {
    var a = store.appointments.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    var p = E.patientById(store, a.patientId);
    openModal('<div class="sheet-head"><h2>' + esc(a.name) + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="preview">' +
        '<div class="pv-line"><span>اليوم</span><strong>' + E.fmtDateFull(a.date) + '</strong></div>' +
        '<div class="pv-line"><span>الساعة</span><strong>' + E.fmtTime(a.time) + '</strong></div>' +
        '<div class="pv-line"><span>الخدمة</span><strong>' + esc(a.service) + '</strong></div>' +
        '<div class="pv-line"><span>السعر</span><strong>' + money(a.price) + '</strong></div>' +
        '<div class="pv-line"><span>الحالة</span><strong>' + esc(E.statusLabel(a.status)) + '</strong></div>' +
        (a.phone ? '<div class="pv-line"><span>التليفون</span><strong>' + esc(a.phone) + '</strong></div>' : '') +
        (a.notes ? '<div class="pv-line"><span>ملاحظات</span><strong>' + esc(a.notes) + '</strong></div>' : '') +
      '</div>' +
      '<div class="sheet-actions">' +
        '<button class="btn wide" data-act="appt-edit" data-id="' + a.id + '">تعديل الموعد</button>' +
        '<button class="btn wide" data-act="appt-status" data-id="' + a.id + '" data-status="cancelled">إلغاء الموعد</button>' +
        '<button class="btn wide" data-act="appt-status" data-id="' + a.id + '" data-status="noshow">مجاش</button>' +
        (p ? '<button class="btn wide" data-act="open-patient" data-id="' + p.id + '">ملف المريض</button>' : '') +
        '<button class="btn danger wide" data-act="appt-delete" data-id="' + a.id + '">حذف الموعد</button>' +
        '<button class="btn ghost wide" data-act="close">إغلاق</button>' +
      '</div>');
  }

  /* ---------- عن المركز ---------- */
  function aboutHTML() {
    var s = store.settings;
    var html = '<div class="hero" style="text-align:center">' +
      '<img class="brand-mark brand-mark-lg" src="icon-mark.png" alt="">' +
      '<div class="big" style="font-size:23px;line-height:1.5">' + esc(s.clinicName) + '</div>' +
      '<div class="sub mt8">' + esc(s.doctorName) + '</div>' +
      '</div>';

    html += '<div class="card">' +
      '<div class="pv-line"><span>العنوان</span><strong style="text-align:left">' + esc(s.address) + '</strong></div>' +
      '<div class="pv-line"><span>مواعيد العمل</span><strong style="text-align:left">' + esc(s.hours) + '</strong></div>' +
      '<div class="pv-line"><span>حجز المواعيد</span><strong style="text-align:left;direction:ltr">' + esc(s.phone || '—') + '</strong></div>' +
      '</div>';

    html += '<div class="row-actions">' +
      (s.phone ? '<button class="btn primary" data-act="call" data-phone="' + esc(s.phone) + '">' + ICON.phone + 'اتصال</button>' : '') +
      (s.whatsapp || s.phone ? '<button class="btn wa" data-act="wa-clinic">' + ICON.wa + 'واتساب</button>' : '') +
      '</div>';
    html += '<div class="row-actions">' +
      '<button class="btn small" data-act="copy-clinic-phone">نسخ رقم الحجز</button>' +
      '<button class="btn small" data-act="copy-clinic">نسخ بيانات المركز</button>' +
      '</div>';

    html += '<div class="card mt12">' +
      '<strong>الحجز أونلاين</strong>' +
      (s.formUrl
        ? '<p class="small muted">لينك الفورم اللي المريض يحجز منه لوحده:</p>' +
          '<div class="field mt8"><input readonly value="' + esc(s.formUrl) + '"></div>' +
          '<div class="row-actions"><button class="btn small primary" data-act="copy-form">نسخ اللينك</button>' +
          '<button class="btn small wa" data-act="wa-form">إرسال واتساب</button></div>'
        : '<p class="small muted">لسه مفيش لينك فورم. لما نجهّزه، هيتحط هنا وفي الإعدادات، والمريض يحجز لوحده والحجوزات تنزل عندك في المواعيد.</p>') +
      '</div>';

    html += '<div class="card"><strong>البرنامج</strong>' +
      '<p class="small muted mt8">المواعيد والكشوفات وملفات المرضى محفوظة على الجهاز ده بس، والبرنامج شغال من غير إنترنت. لو ربطت جوجل، بياخد نسخة على Drive بتاعك انت.</p></div>';
    html += creditHTML();
    return html;
  }

  /* ---------- عن التطبيق ---------- */
  function devHTML() {
    var html = '<div class="hero" style="text-align:center">' +
      '<img class="dev-photo" src="mido.jpg" alt="عبد الحميد صلاح">' +
      '<div class="big" style="font-size:25px">عبد الحميد صلاح</div>' +
      '<div class="sub mt8">صاحب التطبيق</div>' +
      '</div>';

    html += '<div class="card">' +
      '<div class="pv-line"><span>البريد الإلكتروني</span><strong style="direction:ltr;font-size:14px">abdelhamedsalah87@gmail.com</strong></div>' +
      '</div>' +
      '<div class="row-actions">' +
      '<a class="btn primary" href="mailto:abdelhamedsalah87@gmail.com?subject=' + encodeURIComponent('تطبيق عيادة د. عمرو') + '">إرسال بريد</a>' +
      '<button class="btn" data-act="copy-email">نسخ البريد</button></div>';

    html += '<div class="card mt12">' +
      '<strong>عن التطبيق</strong>' +
      '<p class="small muted mt8">تطبيق تنظيم مواعيد عيادة الأسنان: مواعيد اليوم، حجز سريع، ملف كل مريض، الكشوفات والمدفوعات، وتأكيد الموعد على واتساب. بيشتغل من غير إنترنت، والبيانات محفوظة على جهاز العيادة.</p>' +
      (DEMO_MODE ? '<p class="small" style="color:#8A5F13">دي نسخة تجريبية للمراجعة — البيانات تجريبية ومش للاستخدام مع مرضى حقيقيين لحد ما الدكتور يوافق.</p>' : '') +
      '<p class="small muted mt8">صنع بواسطة عبد الحميد صلاح — كل الحقوق محفوظة.</p>' +
      '</div>';

    html += '<div class="card"><strong>ملاحظة</strong>' +
      '<p class="small muted mt8">البرنامج مش بديل عن السجل الطبي الرسمي، وبيتحفظ على الجهاز بس. خد نسخة احتياطية من الإعدادات كل فترة.</p></div>';
    html += creditHTML();
    return html;
  }

  /* ---------- خطة العلاج ---------- */
  function planCardHTML(pl) {
    var pr = E.planProgress(pl);
    var html = '<div class="plan">' +
      '<div class="plan-head"><div class="plan-title">' + esc(pl.title) + '</div>' +
      '<span class="pill ' + (pr.left ? '' : 'done') + '">' + (pr.left ? E.toAr(pr.done) + '/' + E.toAr(pr.total) : 'خلصت') + '</span></div>' +
      '<div class="plan-bar"><i style="width:' + pr.pct + '%"></i></div>' +
      '<div class="small muted">' + E.toAr(pr.done) + ' جلسة خلصت · ' + E.toAr(pr.left) + ' فاضلة' + (pr.remainingValue ? ' · ' + money(pr.remainingValue) + ' لسه' : '') + '</div>' +
      pl.items.map(function (it) {
        return '<div class="sess ' + (it.status === 'done' ? 'done' : '') + '">' +
          '<div class="tick">' + (it.status === 'done' ? '✓' : '') + '</div>' +
          '<div class="s-name"><span class="s-t">' + esc(it.name) + '</span>' + (it.note ? '<div class="small muted">' + esc(it.note) + '</div>' : '') + '</div>' +
          '<div class="s-price">' + (it.price ? money(it.price) : '—') + '</div>' +
          (it.status === 'done'
            ? '<button class="btn small" data-act="sess-open" data-id="' + it.id + '">⋯</button>'
            : '<button class="btn small primary" data-act="sess-done" data-id="' + it.id + '">خلصت</button>' +
              '<button class="btn small" data-act="sess-book" data-id="' + it.id + '">حجز</button>') +
          '</div>';
      }).join('') +
      '<div class="row-actions"><button class="btn small" data-act="sess-add" data-id="' + pl.id + '">+ جلسة</button>' +
      (pl.items.length && !pl.items.some(function (i) { return i.status !== 'done'; })
        ? '<button class="btn small" data-act="plan-close" data-id="' + pl.id + '">إغلاق الخطة</button>' : '') +
      '</div></div>';
    return html;
  }

  function plansSectionHTML(patientId) {
    var plans = E.plansOf(store, patientId);
    var html = '<div class="list-head"><h2>خطة العلاج</h2><span class="count">' + E.toAr(plans.length) + ' خطة</span></div>';
    if (!plans.length) {
      html += '<div class="card"><div class="empty"><span class="big-emoji">📋</span><p class="small">مفيش خطة علاج لسه</p>' +
        '<button class="btn primary mt8" data-act="plan-new" data-id="' + patientId + '">اعمل خطة علاج</button></div></div>';
      return html;
    }
    html += plans.map(planCardHTML).join('');
    html += '<button class="btn small mt8" data-act="plan-new" data-id="' + patientId + '">+ خطة جديدة</button>';
    return html;
  }

  function openPlanNew(patientId) {
    var p = E.patientById(store, patientId);
    if (!p) return;
    openModal('<div class="sheet-head"><h2>خطة علاج — ' + esc(p.name) + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="field"><label>اسم الخطة</label><input id="pl-title" value="خطة علاج" placeholder="مثال: علاج عصب + تركيب"></div>' +
      '<p class="small muted">بعد ما تحفظ الخطة، ضيف الجلسات (الإجراء والسعر) من صفحة المريض.</p>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="pl-save">حفظ الخطة</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>');
    byId('pl-save').addEventListener('click', function () {
      var title = byId('pl-title').value.trim() || 'خطة علاج';
      store.plans.push({ id: E.uid('pl'), patientId: patientId, title: title, status: 'active', createdAt: E.todayISO(), notes: '', items: [] });
      persist(); closeModal(); toast('اتعملت الخطة', 'ok'); render();
    });
  }

  function openSessAdd(planId) {
    var pl = store.plans.filter(function (x) { return x.id === planId; })[0];
    if (!pl) return;
    openModal('<div class="sheet-head"><h2>جلسة جديدة</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="field"><label>الإجراء</label><div class="chips" id="ss-svc">' +
        store.settings.services.map(function (s) { return '<button type="button" class="chip" data-svc="' + esc(s.name) + '">' + esc(s.name) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="field"><label>اسم الجلسة</label><input id="ss-name" placeholder="مثال: حشو ضرس ٦"></div>' +
      '<div class="field"><label>السعر (جنيه)</label><input id="ss-price" inputmode="decimal" placeholder="0"></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="ss-save">إضافة</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>');
    modalEl.addEventListener('click', function (ev) {
      var sv = ev.target.closest('[data-svc]');
      if (sv) {
        byId('ss-name').value = sv.getAttribute('data-svc');
        var pr = E.servicePrice(store, sv.getAttribute('data-svc'));
        if (pr) byId('ss-price').value = String(pr);
      }
    });
    byId('ss-save').addEventListener('click', function () {
      var name = byId('ss-name').value.trim();
      if (!name) { toast('اكتب اسم الجلسة', 'err'); return; }
      pl.items.push({ id: E.uid('it'), name: name, price: E.round2(E.num(byId('ss-price').value, 0)), status: 'todo', doneAt: '', note: '', paid: 0 });
      persist(); closeModal(); toast('اتضافت الجلسة', 'ok'); render();
    });
  }

  function openSessDone(itemId) {
    var hit = E.planItemById(store, itemId);
    if (!hit) return;
    var it = hit.item, pl = hit.plan;
    var p = E.patientById(store, pl.patientId);
    openModal('<div class="sheet-head"><h2>خلصت: ' + esc(it.name) + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="field"><label>المدفوع في الجلسة (جنيه)</label><input id="sd-paid" inputmode="decimal" value="' + (it.price || '') + '"></div>' +
      '<div class="field"><label>ملاحظة الدكتور</label><textarea id="sd-note" placeholder="مثال: حشو عصب، الجلسة الجاية تركيب"></textarea></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="sd-save">تسجيل الجلسة</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>');
    byId('sd-save').addEventListener('click', function () {
      var paid = E.round2(E.num(byId('sd-paid').value, 0));
      it.status = 'done';
      it.doneAt = E.todayISO();
      it.note = byId('sd-note').value.trim();
      it.paid = paid;
      if (paid > 0) {
        store.payments.push({ id: E.uid('pay'), patientId: pl.patientId, appointmentId: '', amount: paid, date: E.todayISO(), method: 'cash', note: it.name });
      }
      if (!pl.items.some(function (x) { return x.status !== 'done'; })) pl.status = 'done';
      persist(); closeModal();
      toast('اتسجلت الجلسة' + (paid ? ' ودفع ' + money(paid) : ''), 'ok');
      render();
    });
  }

  function openSessInfo(itemId) {
    var hit = E.planItemById(store, itemId);
    if (!hit) return;
    var it = hit.item;
    var p = E.patientById(store, hit.plan.patientId);
    openModal('<div class="sheet-head"><h2>' + esc(it.name) + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="preview">' +
        '<div class="pv-line"><span>الحالة</span><strong>' + (it.status === 'done' ? 'خلصت' : 'فاضلة') + '</strong></div>' +
        '<div class="pv-line"><span>السعر</span><strong>' + money(it.price) + '</strong></div>' +
        '<div class="pv-line"><span>المدفوع</span><strong>' + money(it.paid) + '</strong></div>' +
        (it.doneAt ? '<div class="pv-line"><span>اتعملت في</span><strong>' + E.fmtDate(it.doneAt) + '</strong></div>' : '') +
        (it.note ? '<div class="pv-line"><span>ملاحظة</span><strong style="text-align:left">' + esc(it.note) + '</strong></div>' : '') +
      '</div>' +
      '<div class="sheet-actions">' +
      (p ? '<button class="btn wide" data-act="wa-follow" data-id="' + p.id + '">واتساب متابعة</button>' : '') +
      '<button class="btn ghost wide" data-act="sess-undo" data-id="' + it.id + '">رجّعها لفاضلة</button>' +
      '<button class="btn ghost wide" data-act="close">إغلاق</button></div>');
  }

  /* ---------- شاشة المتابعة ---------- */
  function followHTML() {
    var t = E.todayISO();
    var plans = E.activePlans(store);
    var due = store.patients.map(function (p) { return { p: p, b: E.patientBalance(store, p.id) }; })
      .filter(function (x) { return x.b.remaining > 0; })
      .sort(function (x, y) { return y.b.remaining - x.b.remaining; });
    var tomorrow = E.apptsOn(store, E.addDays(t, 1));
    var dueTotal = due.reduce(function (s, x) { return s + x.b.remaining; }, 0);

    var html = '<div class="hero">' +
      '<div class="label">متابعة العيادة</div>' +
      '<div class="big">' + (plans.length ? E.toAr(plans.length) + ' خطة شغالة' : 'مفيش خطط شغالة') + '</div>' +
      '<div class="sub">' + (due.length ? E.toAr(due.length) + ' مريض عليهم فلوس' : 'مفيش متأخرات') + ' · ' + (tomorrow.length ? E.toAr(tomorrow.length) + ' موعد بكرة' : 'مفيش مواعيد بكرة') + '</div>' +
      '<div class="hero-row">' +
        '<div class="mini gold"><span>متأخرات</span><strong>' + money(dueTotal) + '</strong></div>' +
        '<div class="mini teal"><span>خطط شغالة</span><strong>' + E.toAr(plans.length) + '</strong></div>' +
      '</div></div>';

    html += '<div class="list-head"><h2>خطط العلاج الشغالة</h2><span class="count">' + E.toAr(plans.length) + ' خطة</span></div>';
    if (!plans.length) {
      html += '<div class="card"><div class="empty"><span class="big-emoji">📋</span><p class="small">مفيش خطط علاج شغالة. افتح ملف مريض وابدأ خطة.</p></div></div>';
    } else {
      html += '<div class="card">' + plans.map(function (pl) {
        var p = E.patientById(store, pl.patientId);
        var pr = E.planProgress(pl);
        return '<div class="patient-row" data-act="open-patient" data-id="' + pl.patientId + '">' +
          '<div class="avatar">' + esc((p ? p.name : '؟').charAt(0)) + '</div>' +
          '<div class="body"><div class="name">' + esc(p ? p.name : 'مريض') + '</div>' +
          '<div class="sub">' + esc(pl.title) + ' · ' + E.toAr(pr.done) + '/' + E.toAr(pr.total) + ' جلسة</div>' +
          '<div class="plan-bar" style="margin:6px 0 0"><i style="width:' + pr.pct + '%"></i></div></div>' +
          '<div class="side">' + (pr.remainingValue ? '<span class="pill money">' + money(pr.remainingValue) + '</span>' : '<span class="pill done">خلصت</span>') + '</div></div>';
      }).join('') + '</div>';
    }

    html += '<div class="list-head"><h2>فلوس عند المرضى</h2><span class="count">' + money(dueTotal) + '</span></div>';
    html += '<div class="card">' + (due.length ? due.slice(0, 8).map(function (x) {
      return '<div class="patient-row" data-act="open-patient" data-id="' + x.p.id + '">' +
        '<div class="avatar">' + esc(x.p.name.charAt(0)) + '</div>' +
        '<div class="body"><div class="name">' + esc(x.p.name) + '</div><div class="sub">' + esc(x.p.phone || '') + '</div></div>' +
        '<div class="side"><span class="pill money">' + money(x.b.remaining) + '</span></div></div>';
    }).join('') : '<div class="empty"><p class="small">مفيش متأخرات</p></div>') + '</div>';

    html += '<div class="list-head"><h2>مواعيد بكرة</h2><span class="count">' + E.toAr(tomorrow.length) + ' موعد</span></div>';
    html += '<div class="card">' + (tomorrow.length ? tomorrow.map(function (a) {
      return '<div class="patient-row"><div class="avatar">' + esc(a.name.charAt(0)) + '</div>' +
        '<div class="body"><div class="name">' + esc(a.name) + '</div><div class="sub">' + E.fmtTime(a.time) + ' · ' + esc(a.service) + '</div></div>' +
        '<div class="side">' + (a.phone ? '<button class="btn small wa" data-act="wa-confirm" data-id="' + a.id + '">تأكيد</button>' : '') + '</div></div>';
    }).join('') : '<div class="empty"><p class="small">مفيش مواعيد بكرة</p></div>') + '</div>';

    html += creditHTML();
    return html;
  }

  /* ---------- الإعدادات ---------- */

  /* ---------- إشعارات الموبايل (OneSignal) ---------- */
  var pushState = { ready: false, perm: false, sub: false, id: '', err: '', checking: false };

  function pushReadState() {
    if (!window.OneSignal) return false;
    try {
      pushState.ready = true;
      var N = window.OneSignal.Notifications;
      pushState.perm = !!(N && N.permission);
      var ps = window.OneSignal.User && window.OneSignal.User.PushSubscription;
      pushState.id = (ps && ps.id) ? String(ps.id) : '';
      pushState.sub = !!pushState.id;
    } catch (e) { pushState.err = String(e).slice(0, 80); }
    return pushState.sub;
  }

  function pushStatusText() {
    if (!pushSupported()) return 'المتصفح ده مش بيدعم الإشعارات (زي المتصفح اللي جوه واتساب أو فيسبوك). افتح التطبيق من Chrome أو سفاري.';
    if (isIOS() && !isStandalone()) return 'على الآيفون: ضيف التطبيق على الشاشة الرئيسية الأول، وبعدين فعّل الإشعارات من هنا.';
    if (!pushState.ready) return 'جاري تجهيز الإشعارات… لو فضلت كده، متصفحك مش بيدعمها.';
    var nat = (typeof Notification !== 'undefined') ? Notification.permission : '';
    if (nat === 'denied') return 'الإشعارات مرفوضة. فعّلها من إعدادات الموبايل: الإعدادات ← الإشعارات ← التطبيق ده ← السماح.';
    if (nat === 'default') return 'لسه محتاج موافقتك على الإشعارات — اضغط «فعّل الإشعارات» تحت.';
    if (pushState.sub) return 'الإشعارات مفعّلة على الجهاز ده. هيوصلك تنبيه أول ما حجز جديد يدخل.';
    return 'المتصفح مسموح، بس الجهاز لسه مش متسجل عندنا. اضغط «فعّل الإشعارات» تاني، ولو فضلت الحالة كده ابعتلي كود التسجيل اللي تحت.';
  }

  function pushDiagText() {
    if (!pushState.ready) return 'حالة التسجيل: لسه بتجرب';
    if (pushState.sub) return 'كود التسجيل: ' + pushState.id.slice(0, 8) + '…';
    var errs = (window.__osErrs || []).filter(function (x) { return x && x.indexOf('__osErrs') < 0; });
    var extra = pushState.err || errs[errs.length - 1] || '';
    return 'حالة التسجيل: مفيش كود اشتراك على الجهاز ده' + (extra ? ' — ' + String(extra).slice(0, 120) : '');
  }

  function pushRefresh() {
    pushReadState();
    if (ui.view === 'settings') render();
    if (pushState.sub || pushState.checking) return;
    pushState.checking = true;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      var ok = pushReadState();
      if (ok || tries >= 8) {
        clearInterval(iv);
        pushState.checking = false;
        if (ui.view === 'settings') render();
      }
    }, 2000);
  }

  function pushSupported() {
    return (typeof Notification !== 'undefined') && ('serviceWorker' in navigator) && ('PushManager' in window);
  }
  function pushEnable() {
    if (!pushSupported()) {
      toast('المتصفح ده مش بيدعم الإشعارات — افتح التطبيق من Chrome', 'err');
      return;
    }
    var OS = window.OneSignal;
    if (OS && OS.Notifications && typeof OS.Notifications.requestPermission === 'function') {
      try {
        OS.Notifications.requestPermission().then(function (ok) {
          if (ok && OS.User && OS.User.PushSubscription && typeof OS.User.PushSubscription.optIn === 'function') {
            try { OS.User.PushSubscription.optIn(); } catch (e) { }
          }
          pushRefresh();
          toast(ok ? 'الإشعارات اتفعّلت — بجّهز التسجيل' : 'الإشعارات مرفوضة — فعّلها من إعدادات الموبايل', ok ? 'ok' : 'err');
          render();
        }, function () { toast('مش قادر أطلب إذن الإشعارات — جرّب تقفل التطبيق وتفتحه', 'err'); });
      } catch (e) { toast('مش قادر أطلب إذن الإشعارات', 'err'); }
      return;
    }
    toast('الإشعارات لسه بتجهز… جرّب تاني بعد ثانية', 'err');
    setTimeout(function () { if (window.OneSignal && window.OneSignal.Notifications) { pushRefresh(); render(); } }, 2000);
  }

  function pushCardHTML() {
    return '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>إشعارات الموبايل</h2></div>' +
      '<p class="small muted" id="push-status">' + esc(pushStatusText()) + '</p>' +
      '<div class="row-actions">' +
      '<button class="btn primary" data-act="push-enable">فعّل الإشعارات على الجهاز ده</button>' +
      '<button class="btn" data-act="push-refresh">تحديث الحالة</button></div>' +
      '<p class="small muted mt8" id="push-diag" style="font-size:11px;opacity:.7">' + esc(pushDiagText()) + '</p>' +
      (pushState.sub ? '<p class="small muted mt8">لو عايز توقفها: من إعدادات الموبايل.</p>' : '') +
      '</div>';
  }

  function settingsHTML() {
    var s = store.settings;
    var html = '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>بيانات العيادة</h2></div>' +
      '<div class="field"><label>اسم الطبيب</label><input id="st-doctor" value="' + esc(s.doctorName) + '"></div>' +
      '<div class="field"><label>اسم المركز</label><input id="st-clinic" value="' + esc(s.clinicName) + '"></div>' +
      '<div class="field"><label>العنوان</label><input id="st-address" value="' + esc(s.address) + '"></div>' +
      '<div class="field"><label>مواعيد العمل</label><input id="st-hours" value="' + esc(s.hours) + '"></div>' +
      '<div class="two"><div class="field"><label>تليفون العيادة</label><input id="st-phone" type="tel" inputmode="tel" value="' + esc(s.phone) + '" placeholder="يتكتب على الجهاز بس"></div>' +
      '<div class="field"><label>واتساب العيادة</label><input id="st-wa" type="tel" inputmode="tel" value="' + esc(s.whatsapp) + '" placeholder="نفس الرقم عادة"></div></div>' +
      '<p class="small muted">الرقم ده بيظهر للمرضى في رسائل الواتساب وفي صفحة «عن المركز». تقدر تغيّره من هنا في أي وقت.</p>' +
      '</div>';

    html += '<div class="row-actions" style="margin-bottom:10px">' +
      '<button class="btn" data-act="go-about">عن المركز</button>' +
      '<button class="btn" data-act="go-dev">عن التطبيق</button></div>';

    html += '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>مواعيد العمل</h2></div>' +
      '<div class="two"><div class="field"><label>تبدأ</label><input type="time" id="st-open" value="' + esc(s.openTime) + '"></div>' +
      '<div class="field"><label>تنتهي</label><input type="time" id="st-close" value="' + esc(s.closeTime) + '"></div></div>' +
      '<div class="field"><label>مدة الموعد (دقيقة)</label><input id="st-slot" inputmode="numeric" value="' + esc(s.slot) + '"></div>' +
      '<div class="field"><label>يوم الإجازة</label><select id="st-closed">' +
        ['0', '1', '2', '3', '4', '5', '6'].map(function (d) {
          var names = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
          var cur = Array.isArray(s.closedDays) && s.closedDays.length ? String(s.closedDays[0]) : '5';
          return '<option value="' + d + '"' + (cur === d ? ' selected' : '') + '>' + names[+d] + '</option>';
        }).join('') + '</select><div class="hint">الحجز مايقترحش مواعيد في اليوم ده.</div></div>' +
      '</div>';

    html += '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>الخدمات والأسعار</h2></div>' +
      '<div id="sv-list">' + s.services.map(function (sv, i) {
        return '<div class="two" style="margin-bottom:8px" data-sv="' + i + '">' +
          '<input class="sv-name" value="' + esc(sv.name) + '" style="flex:2;padding:10px;border:1px solid var(--line);border-radius:11px">' +
          '<input class="sv-price" inputmode="decimal" value="' + esc(sv.price || '') + '" placeholder="السعر" style="flex:1;padding:10px;border:1px solid var(--line);border-radius:11px">' +
          '<button class="btn small" data-act="sv-del" data-i="' + i + '" style="flex:0 0 42px">✕</button></div>';
      }).join('') + '</div>' +
      '<button class="btn small mt8" data-act="sv-add">+ خدمة جديدة</button>' +
      '<p class="small muted mt8">السعر هنا هو الافتراضي اللي بيتحط لوحده وقت الحجز، وتقدر تغيّره لكل موعد.</p>' +
      '</div>';

    html += '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>حجوزات الفورم</h2></div>' +
      '<p class="small muted">السحب شغال تلقائي على لينك العيادة. مش محتاج تلصق حاجة ولا تسجل دخول بجوجل: البرنامج بيسحب الحجوزات الجديدة لوحده أول ما تفتحه والنت شغال.</p>' +
      '<div class="row-actions" style="margin-top:10px">' +
        '<button class="btn small primary" data-act="online-pull">تحديث الحجوزات دلوقتي</button>' +
        '<button class="btn small" data-act="feed-test">اختبار الاتصال</button></div>' +
      '<p class="small muted mt8">لو ظهرت رسالة خطأ، ابعتلي الكود اللي في آخرها.</p>' +
      '<details class="mt12"><summary class="small muted">متقدم: تغيير لينك الحجوزات</summary>' +
        '<p class="small muted">' + (DEMO_MODE
          ? 'ده وضع تجريبي: اللينك مدمج في الكود عشان أي جهاز يشتغل من غير إعداد. في وضع التشغيل الحقيقي الكود هيتكتب مرة واحدة على أجهزة العيادة ويتخزن على الجهاز بس.'
          : 'اكتب كود العيادة هنا مرة واحدة على الجهاز ده.') + '</p>' +
        '<div class="field"><label>لينك الحجوزات (متقدم)</label><input id="st-feed" dir="ltr" value="' + esc(s.feedUrl || '') + '" placeholder="' + esc(DEFAULT_FEED) + '"></div>' +
        '<p class="small muted">مش محتاجه في العادي — البرنامج بيسحب الحجوزات لوحده.</p>' +
      '</details>' +
      '<div class="row-actions"><button class="btn small" data-act="online-csv">استيراد ملف CSV</button></div>' +
      (s.onlineLastPull ? '<p class="small muted mt8">آخر سحب: ' + E.fmtDate(String(s.onlineLastPull).slice(0, 10)) + '</p>' : '') +
      '<div class="field" style="margin-top:10px"><label>لينك الفورم (للمرضى)</label><input id="st-form" dir="ltr" value="' + esc(s.formUrl || '') + '" placeholder="https://forms.gle/..."></div>' +
      (s.formUrl ? '<div class="row-actions"><button class="btn small wa" data-act="copy-form">نسخ لينك الفورم</button>' +
        '<button class="btn small" data-act="wa-form">إرسال اللينك واتساب</button></div>' : '') +
      '<details class="mt12"><summary class="small muted">الطريقة القديمة (قراءة الشيت بحساب جوجل)</summary>' +
        '<p class="small muted">لو مفيش لينك حجوزات، تقدر تقرا الشيت مباشرة. أول مرة على جهاز جديد هتسجل دخول بحساب العيادة وتوافق على قراءة الشيت.</p>' +
        '<div class="field"><label>لينك الشيت (الإجابات)</label><input id="st-sheet" dir="ltr" value="' + esc(s.sheetUrl || '') + '" placeholder="https://docs.google.com/spreadsheets/d/..."></div>' +
        '<button class="btn small" data-act="online-pull">سحب الحجوزات من الشيت</button></details>' +
      '<p class="small muted mt8">بيانات المرضى بتتخزن على جهاز العيادة ده وفي شيت العيادة على جوجل بس. الشيت يفضل خاص ومش منشور. لينك الحجوزات بيقرا الشيت من غير أي تسجيل دخول، وبيسمح بالقراءة بس (مفيش كتابة من اللينك). أي حد معاه اللينك يقدر يقرا الحجوزات، فخليه في العيادة بس. والبرنامج بيسحب الحجوزات الجديدة لوحده أول ما تفتحه والنت شغال.</p>' +
      '</div>';

    html += '<div class="card" style="border-color:#E7C3C3">' +
      '<div class="list-head" style="margin-top:0"><h2 style="color:#B4471F">مسح كل البيانات</h2></div>' +
      '<p class="small muted">بيمسح المرضى والمواعيد والمدفوعات وخطط العلاج من الجهاز ده بس. الجدول اللي على جوجل مايتلمسش.</p>' +
      '<div class="row-actions"><button class="btn danger" data-act="wipe-open">مسح كل البيانات</button></div></div>';

    html += '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>النسخة الاحتياطية</h2></div>' +
      '<p class="small" id="drive-status"><strong>' + esc(driveStatusLine()) + '</strong></p>' +
      '<div class="row-actions" style="flex-direction:column">' +
      (driveState() === 'off'
        ? '<button class="btn primary wide" data-act="drive-connect">ربط بحساب جوجل</button>'
        : '<button class="btn primary wide" data-act="drive-backup">نسخة دلوقتي</button>' +
          '<button class="btn wide" data-act="drive-restore">استرجاع من جوجل</button>' +
          '<button class="btn ghost wide" data-act="drive-off">فصل الحساب</button>') +
      '</div>' +
      '<p class="small muted mt12">عشان تنقل البيانات من غير حساب: «مشاركة البيانات» بيديك كود، وفي الجهاز التاني «استلام بيانات» والصق الكود. أو استخدم ملف نسخة.</p>' +
      '<div class="row-actions"><button class="btn" data-act="share-code">مشاركة البيانات</button>' +
      '<button class="btn" data-act="import-code">استلام بيانات</button></div>' +
      '<div class="row-actions"><button class="btn ghost" data-act="export-file">تنزيل نسخة (ملف)</button>' +
      '<button class="btn ghost" data-act="import-file">استرجاع من ملف</button></div>' +
      (s.lastBackup ? '<p class="small muted mt8">آخر نسخة على الجهاز: ' + E.fmtDate(s.lastBackup) + '</p>' : '') +
      '</div>';

    html += '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>صوت تنبيه الحجز الجديد</h2></div>' +
      '<p class="small muted">رنة قصيرة أول ما حجز جديد يوصل من الفورم — مرة واحدة لكل حجز، مش كل ما تفتح التطبيق. لو التطبيق مقفول، الصوت مايشتغلش على الآيفون؛ الحجز بيظهر أول ما تفتح التطبيق.</p>' +
      '<div class="row-actions"><button class="btn ' + (soundOn() ? 'primary' : '') + '" data-act="sound-toggle">' +
        (soundOn() ? 'الصوت شغال — اضغط للإطفاء' : 'الصوت مقفول — اضغط للتشغيل') + '</button>' +
      '<button class="btn" data-act="sound-test">جرّب الرنة</button></div>' +
      '<div class="field" style="margin-top:10px"><label>نغمة التنبيه</label><select id="st-tone">' +
        TONES.map(function (t) { return '<option value="' + t.id + '"' + (toneNow().id === t.id ? ' selected' : '') + '>' + esc(toneLabel(t)) + '</option>'; }).join('') +
      '</select></div>' +
      '<p class="small muted">اختار النغمة وجرّبها — هتتستخدم بعد كده لكل حجز جديد.</p></div>';

    html += '<div class="card">' +
      '<div class="list-head" style="margin-top:0"><h2>اللغة</h2></div>' +
      '<div class="row-actions">' +
      '<button class="btn ' + (langNow() === 'ar' ? 'primary' : '') + '" data-act="lang-ar">عربي</button>' +
      '<button class="btn ' + (langNow() === 'en' ? 'primary' : '') + '" data-act="lang-en">English</button></div>' +
      '<p class="small muted mt8">اللغة محفوظة على الجهاز ده.</p></div>';

    /* كارت الإشعارات مخفي لحد ما الإشعارات تشتغل فعلاً — الكود موجود ويرجع بسطر واحد */
    if (window.EYAADA_PUSH_UI) html += pushCardHTML();

    html += installCardHTML();

    html += '<div class="card"><div class="list-head" style="margin-top:0"><h2>عن البرنامج</h2></div>' +
      '<p class="small">بيشتغل على الموبايل والكمبيوتر ومن غير إنترنت. كل البيانات (المرضى، المواعيد، المدفوعات) متخزنة على الجهاز ده بس، ومفيش سيرفر بيخزنها. لو ربطت جوجل، النسخة بتروح على Drive بتاعك انت.</p>' +
      '<p class="small muted mt8">عشان تحدّث البرنامج: افتحه والنت شغال، واقفل وافتح تاني.</p>' +
      '<p class="small muted mt8">التنبيهات: البرنامج بيفكرك وهو مفتوح (شاشة «النهاردة» فيها الموعد الجاي). تنبيهات الموبايل برّه التطبيق مش مضمونة على الآيفون، فمتّكلش عليها.' + '</p>' +
      (isIOS()
        ? '<p class="small" style="color:#8A5F13">على الآيفون: لازم تضيف التطبيق على الشاشة الرئيسية (مشاركة ← إضافة إلى الشاشة الرئيسية). من غير كده سفاري ممكن يمسح بيانات المواقع بعد فترة من غير استخدام، والبيانات اللي على الجهاز تضيع. واعمل نسخة على جوجل من وقت للتاني.</p>'
        : '<p class="small muted mt8">خلي نسخة على جوجل من وقت للتاني، عشان لو الجهاز اتغير أو اتمسح تبقى البيانات موجودة.</p>') +
      '<p class="small muted mt8">الإصدار v69</p>' +
      '<p class="small muted mt8">عدد المرضى: ' + E.toAr(store.patients.length) + ' · المواعيد: ' + E.toAr(store.appointments.length) + ' · المدفوعات: ' + E.toAr(store.payments.length) + '</p>' +
      (DEMO_MODE ? '<div class="row-actions"><button class="btn small" data-act="add-demo">إضافة بيانات تجريبية</button></div>' : '') +
      '</div>';
    html += '<div class="sheet-actions"><button class="btn primary wide" data-act="save-settings">حفظ الإعدادات</button></div>';
    html += creditHTML();
    return html;
  }

  function saveSettings() {
    var s = store.settings;
    s.doctorName = byId('st-doctor').value.trim() || s.doctorName;
    s.clinicName = byId('st-clinic').value.trim();
    s.address = byId('st-address').value.trim();
    s.hours = byId('st-hours').value.trim();
    s.phone = byId('st-phone').value.trim();
    s.whatsapp = byId('st-wa').value.trim();
    s.openTime = byId('st-open').value || s.openTime;
    s.closeTime = byId('st-close').value || s.closeTime;
    s.slot = Math.max(5, Math.round(E.num(byId('st-slot').value, s.slot)));
    if (byId('st-closed')) s.closedDays = [Number(byId('st-closed').value)];
    s.formUrl = byId('st-form').value.trim();
    if (byId('st-tone')) s.soundTone = byId('st-tone').value;
    if (byId('st-feed')) { s.feedUrl = cleanFeedUrl(byId('st-feed').value); byId('st-feed').value = s.feedUrl; }
    if (byId('st-sheet')) s.sheetUrl = byId('st-sheet').value.trim();

    var names = [].slice.call(document.querySelectorAll('#sv-list [data-sv]'));
    var services = [];
    names.forEach(function (row) {
      var n = row.querySelector('.sv-name').value.trim();
      var p = E.round2(E.num(row.querySelector('.sv-price').value, 0));
      if (n) services.push({ id: 'sv-' + E.uid('s'), name: n, price: p });
    });
    if (services.length) s.services = services;
    persist();
    toast('اتحفظت الإعدادات', 'ok');
    render();
  }

  /* ---------- تعديل مريض / موعد ---------- */
  function openEditPatient(id) {
    var p = E.patientById(store, id);
    if (!p) return;
    openModal('<div class="sheet-head"><h2>تعديل بيانات المريض</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="field"><label>الاسم</label><input id="ep-name" value="' + esc(p.name) + '"></div>' +
      '<div class="two"><div class="field"><label>التليفون</label><input id="ep-phone" type="tel" inputmode="tel" value="' + esc(p.phone) + '"></div>' +
      '<div class="field"><label>السن</label><input id="ep-age" inputmode="numeric" value="' + esc(p.age) + '"></div></div>' +
      '<div class="field"><label>ملاحظات طبية</label><textarea id="ep-notes" placeholder="حساسية، أدوية، ملاحظات">' + esc(p.notes) + '</textarea></div>' +
      '<div id="ep-err"></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="ep-save">حفظ</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>');
    byId('ep-save').addEventListener('click', function () {
      var name = byId('ep-name').value.trim();
      if (!name) { byId('ep-err').innerHTML = '<div class="form-error">الاسم مطلوب</div>'; return; }
      p.name = name;
      p.phone = byId('ep-phone').value.trim();
      p.age = byId('ep-age').value.trim();
      p.notes = byId('ep-notes').value.trim();
      store.appointments.forEach(function (a) { if (a.patientId === p.id) { a.name = p.name; a.phone = p.phone; } });
      persist(); closeModal(); toast('اتحفظ', 'ok'); render();
    });
  }

  function openEditAppt(id) {
    var a = store.appointments.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    openModal('<div class="sheet-head"><h2>تعديل الموعد</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="two"><div class="field"><label>الاسم</label><input id="ea-name" value="' + esc(a.name) + '"></div>' +
      '<div class="field"><label>التليفون</label><input id="ea-phone" type="tel" inputmode="tel" value="' + esc(a.phone) + '"></div></div>' +
      '<div class="two"><div class="field"><label>اليوم</label><input type="date" id="ea-date" value="' + a.date + '"></div>' +
      '<div class="field"><label>الساعة</label><input type="time" id="ea-time" value="' + a.time + '"></div></div>' +
      '<div class="field"><label>الخدمة</label><input id="ea-service" value="' + esc(a.service) + '"></div>' +
      '<div class="field"><label>السعر</label><input id="ea-price" inputmode="decimal" value="' + (a.price || '') + '"></div>' +
      '<div class="field"><label>ملاحظات</label><input id="ea-notes" value="' + esc(a.notes) + '"></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="ea-save">حفظ</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>');
    byId('ea-save').addEventListener('click', function () {
      a.name = byId('ea-name').value.trim() || a.name;
      a.phone = byId('ea-phone').value.trim();
      a.date = byId('ea-date').value || a.date;
      a.time = byId('ea-time').value || a.time;
      a.service = byId('ea-service').value.trim() || a.service;
      a.price = E.round2(E.num(byId('ea-price').value, 0));
      a.notes = byId('ea-notes').value.trim();
      persist(); closeModal(); toast('اتعدّل', 'ok'); render();
    });
  }

  /* ---------- واتساب ---------- */
  function waLink(phone, text) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (digits.indexOf('0') === 0) digits = '20' + digits.slice(1);
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(text);
  }

  function confirmText(a) {
    var s = store.settings;
    var lines = ['أهلاً ' + a.name + '،', '', 'موعدك في ' + s.clinicName + ' ' + E.dayPhrase(a.date) + ' الساعة ' + E.fmtTime(a.time) + '.', ''];
    lines.push('الخدمة: ' + a.service);
    if (s.address) lines.push('العنوان: ' + s.address);
    if (s.phone) lines.push('لو محتاج تغيّر الموعد كلمنا على ' + s.phone + '.');
    lines.push('', 'منتظرينك.');
    return lines.join('\n');
  }

  function waConfirm(id) {
    var a = store.appointments.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    if (!a.phone) { toast('مفيش رقم للمريض', 'err'); return; }
    var link = waLink(a.phone, confirmText(a));
    window.open(link, '_blank');
  }

  function waPatient(id) {
    var p = E.patientById(store, id);
    if (!p || !p.phone) return;
    var s = store.settings;
    var bal = E.patientBalance(store, p.id);
    var text = 'أهلاً ' + p.name + '،\n\n' + s.clinicName + '\n';
    if (bal.remaining > 0) text += 'المتبقي على حسابك: ' + money(bal.remaining) + '\n';
    if (s.address) text += 'العنوان: ' + s.address + '\n';
    if (s.phone) text += 'الحجز: ' + s.phone + '\n';
    window.open(waLink(p.phone, text), '_blank');
  }

  /* ---------- النسخة السحابية (Google Drive) ---------- */
  var DRIVE_CLIENT_ID = '513419758388-5dd4rqah2anuvvhkl6m22h27hsbke7vn.apps.googleusercontent.com';
  var DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
  var DRIVE_NAME = 'eyaada-backup.json';
  var driveToken = null;
  var driveExp = 0;
  var SHEET_SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly';
  var SHEET_TOK_KEY = 'eyaada.sheetTok';
  var sheetToken = null;
  var sheetExp = 0;

  function sheetTokLoad() {
    if (sheetToken && Date.now() < sheetExp - 60000) return sheetToken;
    try {
      var j = JSON.parse(localStorage.getItem(SHEET_TOK_KEY) || 'null');
      if (j && j.t && j.exp && Date.now() < Number(j.exp) - 60000) {
        sheetToken = j.t; sheetExp = Number(j.exp);
        return sheetToken;
      }
    } catch (e) { }
    return null;
  }

  function sheetTokSave(t) {
    if (!t) return;
    sheetToken = t; sheetExp = Date.now() + 50 * 60 * 1000;
    try { localStorage.setItem(SHEET_TOK_KEY, JSON.stringify({ t: t, exp: sheetExp })); } catch (e) { }
  }

  function sheetFetchRows(id, tk) {
    return fetch('https://sheets.googleapis.com/v4/spreadsheets/' + id + '/values/A1:Z2000?valueRenderOption=FORMATTED_VALUE', {
      headers: { Authorization: 'Bearer ' + tk }
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (txt) {
        throw Object.assign(new Error('sheets ' + r.status + ' ' + txt.slice(0, 100)), { status: r.status });
      });
      return r.json();
    }).then(function (j) { return j.values || []; });
  }

  async function sheetAutoCheck() {
    var id = sheetIdFrom(store.settings.sheetUrl);
    if (!id || !navigator.onLine) return;
    var tk = sheetTokLoad();
    if (!tk) return;
    try {
      var rows = await sheetFetchRows(id, tk);
      var parsed = rowsToBookings(rows);
      if (!parsed.ok) return;
      var marked = markExisting(parsed.rows);
      var fresh = marked.filter(function (r) { return !r.dup; });
      ui.pendingRows = fresh.length ? marked : null;
      if (fresh.length) {
        newBookingBeep(marked);
        toast('حجز جديد في العيادة');
        if (ui.view === 'today') render();
      }
    } catch (e) { }
  }
  /* ---------- لينك الحجوزات (جسر Apps Script) ---------- */
  var DEFAULT_FEED = '';

  function feedUrlNow() { return cleanFeedUrl(store.settings.feedUrl || (DEMO_MODE ? DEFAULT_FEED : '')); }

  function cleanFeedUrl(u) {
    return String(u == null ? '' : u)
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\u200b-\u200d\ufeff]/g, '')
      .replace(/[\s\u00a0]+/g, '')
      .replace(/[«»"'<>]/g, '')
      .replace(/[،,;؛.]+$/, '')
      .trim();
  }

  function feedLooksOk(u) {
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec/.test(u);
  }

  function feedJoin(u, extra) {
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + extra;
  }

  function feedFail(code, status) {
    var e = new Error(code);
    e.code = code;
    if (status) e.status = status;
    return e;
  }

  function feedFetchJson(u) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var opts = { cache: 'no-store' };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(feedJoin(u, 'format=json&_=' + Date.now()), opts).then(function (r) {
      clearTimeout(timer);
      if (r.status !== 200) throw feedFail('http', r.status);
      return r.text();
    }, function (err) {
      clearTimeout(timer);
      throw feedFail(err && err.name === 'AbortError' ? 'timeout' : 'blocked');
    }).then(function (txt) {
      try { return JSON.parse(txt); } catch (e) { throw feedFail('bad'); }
    });
  }

  function feedFetchJsonp(u) {
    return new Promise(function (resolve, reject) {
      var cb = '__feed' + String(Date.now()).slice(-6) + Math.floor(Math.random() * 1000);
      var done = false;
      var sc = document.createElement('script');
      sc.src = feedJoin(u, 'cb=' + cb + '&_=' + Date.now());
      sc.async = true;
      var timer = setTimeout(function () { finish(feedFail('timeout')); }, 15000);
      function finish(err, data) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { delete window[cb]; } catch (e) { window[cb] = undefined; }
        if (sc.parentNode) sc.parentNode.removeChild(sc);
        if (err) reject(err); else resolve(data);
      }
      window[cb] = function (d) { finish(null, d); };
      sc.onerror = function () { finish(feedFail('blocked')); };
      document.head.appendChild(sc);
    });
  }

  async function feedLoad(raw, skip) {
    var u = cleanFeedUrl(raw);
    if (!feedLooksOk(u)) throw feedFail('shape');
    if (skip > 0) u = feedJoin(u, 'skip=' + skip);
    try {
      return await feedFetchJson(u);
    } catch (e1) {
      if (e1.code === 'http' || e1.code === 'bad' || e1.code === 'timeout') throw e1;
      try { return await feedFetchJsonp(u); }
      catch (e2) { throw e2; }
    }
  }

  function feedTable(j) {
    if (!j || typeof j !== 'object') throw feedFail('bad');
    if (j.ok === false) throw feedFail(j.error === 'unauthorized' ? 'token' : 'bad');
    var out = [['الاسم', 'التليفون', 'الخدمة', 'التاريخ', 'الساعة']];
    (j.rows || []).forEach(function (r) {
      out.push([r.name || '', r.phone || '', r.service || '', r.date || '', r.time || '']);
    });
    return out;
  }

  function feedErrMsg(e) {
    var c = (e && e.code) || '';
    if (c === 'shape') return 'اللينك مش شكله لينك حجوزات: لازم يبدأ بـ https://script.google.com/macros/s/ وجوّاه /exec?t=';
    if (c === 'token') return 'التوكن اللي في اللينك غلط أو ناقص. انسخ اللينك كامل تاني من الرسالة.';
    if (c === 'http') return 'السيرفر رجّع خطأ رقم ' + ((e && e.status) || '؟') + '. جرّب تاني بعد شوية.';
    if (c === 'bad') return 'الرد اللي رجع مش حجوزات مفهومة. اتأكد إن اللينك بتاع الحجوزات مش حاجة تانية.';
    if (c === 'timeout') return 'مفيش رد من السيرفر في ١٥ ثانية. النت بطيء أو الشبكة بتمنع الاتصال بجوجل.';
    if (c === 'blocked') return 'الشبكة أو المتصفح منع تحميل اللينك. جرّب من Chrome أو من شبكة تانية (واي فاي بدل الداتا أو العكس).';
    return 'حصل خطأ وأنا بسحب الحجوزات.';
  }

  /* مانسحبش وإحنا في نص شغل: فورم مفتوح أو المستخدم بيكتب */
  function userBusy() {
    if (modalEl.innerHTML) return true;
    var ae = document.activeElement;
    return !!(ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName));
  }

  async function feedAutoCheck(force) {
    var u = feedUrlNow();
    if (!u || !navigator.onLine || ui.feedBusy) return;
    if (document.visibilityState === 'hidden') return;
    var now = Date.now();
    if (!force && ui.feedLastAt && now - ui.feedLastAt < 10000) return;
    var busyUi = userBusy();
    if (busyUi) ui.feedDeferred = true;
    ui.feedLastAt = now;
    ui.feedBusy = true;
    var skip = Math.max(0, Number(store.settings.feedSeen || 0));
    try {
      var j = await feedLoad(u, skip);
      if (j && typeof j.count === 'number' && j.count < skip) { skip = 0; j = await feedLoad(u, 0); }
      var parsed = rowsToBookings(feedTable(j));
      ui.feedErr = null; ui.feedErrCode = '';
      if (!parsed.ok) { ui.feedErr = parsed.error; ui.feedErrCode = 'empty'; }
      else {
        var marked = markExisting(parsed.rows);
        var fresh = marked.filter(function (r) { return !r.dup; });
        ui.pendingRows = fresh.length ? marked : null;
        var total = (j && typeof j.count === 'number') ? j.count : (skip + parsed.rows.length);
        var handled = fresh.length + marked.filter(function (r) { return r.dupForm; }).length;
        store.settings.feedSeen = Math.max(0, total - handled);
        store.settings.onlineLastPull = new Date().toISOString();
        E.save(store);
        try { localStorage.setItem(NS + 'feedChecked', '1'); } catch (e2) { }
        if (fresh.length) {
          var bres = newBookingBeep(marked) || { n: 0, rang: false };
          try { if (navigator.vibrate) navigator.vibrate([180, 90, 180]); } catch (e4) { }
          if (!bres.rang) toast('حجز جديد في العيادة — المس الشاشة مرة عشان تسمع الصوت', 'ok', 8000);
          else toast('حجز جديد في العيادة', 'ok', 7000);
        }
      }
    } catch (e) {
      ui.feedErr = feedErrMsg(e);
      ui.feedErrCode = (e && e.code) || '';
      var first = false;
      try { first = !localStorage.getItem(NS + 'feedChecked'); } catch (e3) { }
      if (first) toast('السحب مش شغال: ' + ui.feedErr + (ui.feedErrCode ? ' (كود: ' + ui.feedErrCode + ')' : ''), 'err');
    }
    ui.feedBusy = false;
    if (!busyUi && ui.view === 'today' && !modalEl.innerHTML) render();
  }

  async function feedTest() {
    var el = byId('st-feed');
    var clean = cleanFeedUrl(el ? el.value : '');
    if (el) el.value = clean;
    if (!feedLooksOk(clean)) { toast(feedErrMsg(feedFail('shape')), 'err'); return; }
    toast('بجرّب اللينك…');
    try {
      var j = await feedLoad(clean);
      var t = feedTable(j);
      toast('تمام — اللينك شغال ورجّع ' + E.toAr(Math.max(0, t.length - 1)) + ' حجز', 'ok');
    } catch (e) {
      toast(feedErrMsg(e) + (e && e.code ? ' (كود: ' + e.code + ')' : ''), 'err');
    }
  }

  var driveTimer = null;

  function driveState() { return store.settings.driveState || 'off'; }

  function driveHasLocalData(c) { return !!(c && (c.patients || c.appointments || c.payments)); }

  function loadGis() {
    return new Promise(function (res, rej) {
      if (window.google && google.accounts && google.accounts.oauth2) return res();
      var sc = document.createElement('script');
      sc.src = 'https://accounts.google.com/gsi/client';
      sc.async = true; sc.defer = true;
      sc.onload = function () { res(); };
      sc.onerror = function () { rej(new Error('net')); };
      document.head.appendChild(sc);
    });
  }

  function driveAuth(interactive, scope) {
    return new Promise(function (resolve, reject) {
      if (!scope && driveToken && Date.now() < driveExp - 60000) return resolve(driveToken);
      loadGis().then(function () {
        var done = false;
        var client = google.accounts.oauth2.initTokenClient({
          client_id: DRIVE_CLIENT_ID,
          scope: scope || DRIVE_SCOPE,
          callback: function (resp) {
            if (done) return;
            done = true;
            if (resp && resp.access_token) {
              if (!scope) { driveToken = resp.access_token; driveExp = Date.now() + (Number(resp.expires_in || 3600) * 1000); }
              resolve(resp.access_token);
            } else reject(new Error('auth'));
          },
          error_callback: function () { if (!done) { done = true; reject(new Error('auth')); } }
        });
        try { client.requestAccessToken({ prompt: interactive ? 'consent' : '' }); }
        catch (e) { if (!done) { done = true; reject(new Error('auth')); } }
      }).catch(reject);
    });
  }

  function driveFetch(token, path, opts) {
    var o = opts || {};
    o.headers = Object.assign({ Authorization: 'Bearer ' + token }, o.headers || {});
    return fetch('https://www.googleapis.com' + path, o).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          var err = new Error('drive ' + r.status + ' ' + t.slice(0, 120));
          err.status = r.status;
          throw err;
        });
      }
      return r;
    });
  }

  var DRIVE_META_FIELDS = 'id,modifiedTime,version,headRevisionId';

  function driveFingerprintOf(j) {
    j = j || {};
    if (j.version !== undefined && j.version !== null && String(j.version) !== '') return { value: String(j.version), kind: 'version' };
    if (j.headRevisionId) return { value: String(j.headRevisionId), kind: 'headRevisionId' };
    if (j.modifiedTime) return { value: String(j.modifiedTime), kind: 'modifiedTime' };
    return { value: '', kind: '' };
  }

  function driveErrCode(e) { return e && e.status ? String(e.status) : 'الشبكة'; }

  function driveNoteError(e) {
    var code = driveErrCode(e);
    store.settings.driveErrorCode = code;
    E.save(store);
    toast('مش قادر أقرا نسخة درايف (كود ' + code + '). البيانات محفوظة على الجهاز.', 'err');
    return code;
  }

  function driveFileMeta(token, id) {
    return driveFetch(token, '/drive/v3/files/' + id + '?fields=' + DRIVE_META_FIELDS).then(function (r) {
      return r.json().then(function (j) {
        var fp = driveFingerprintOf(j || {});
        store.settings.driveTagSeen = fp.value;
        store.settings.driveTagSeenKind = fp.kind;
        E.save(store);
        return { id: id, modifiedTime: (j && j.modifiedTime) || '', tag: fp.value, tagKind: fp.kind };
      });
    });
  }

  function driveFind(token) {
    var q = encodeURIComponent("name='" + DRIVE_NAME + "' and trashed=false");
    return driveFetch(token, '/drive/v3/files?spaces=appDataFolder&fields=files(id,name,modifiedTime)&q=' + q)
      .then(function (r) { return r.json(); })
      .then(function (j) { return (j.files && j.files[0]) || null; });
  }

  function driveReadStore(token, file) {
    return driveFetch(token, '/drive/v3/files/' + file.id + '?alt=media').then(function (r) {
      return r.text().then(function (txt) { return E.importJSON(txt); });
    });
  }

  function driveCloudInfo(token) {
    return driveFind(token).then(function (file) {
      if (!file) return { file: null, ok: false, store: null, modified: '', tag: '', tagKind: '' };
      return driveFileMeta(token, file.id).then(function (meta) {
        return driveReadStore(token, file).then(function (imp) {
          return { file: file, ok: imp.ok, store: imp.ok ? imp.store : null, modified: meta.modifiedTime || file.modifiedTime || '', tag: meta.tag, tagKind: meta.tagKind };
        });
      });
    });
  }

  function driveTagCompare(meta) {
    var saved = store.settings.driveTag || '';
    var savedKind = store.settings.driveTagKind || '';
    if (!saved) return 'first';
    var tag = meta && meta.tag ? String(meta.tag) : '';
    var kind = meta && meta.tagKind ? String(meta.tagKind) : '';
    if (!tag) return 'unknown';
    if (savedKind !== kind) return 'unknown';
    return saved === tag ? 'same' : 'changed';
  }

  function driveWrite(token, info) {
    var body = E.exportJSON(store);
    var p;
    if (info.file) {
      p = driveFetch(token, '/upload/drive/v3/files/' + info.file.id + '?uploadType=media&fields=' + DRIVE_META_FIELDS, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: body
      });
    } else {
      var boundary = 'eyaada' + Date.now();
      var meta = JSON.stringify({ name: DRIVE_NAME, parents: ['appDataFolder'] });
      var payload = '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + meta +
        '\r\n--' + boundary + '\r\nContent-Type: application/json\r\n\r\n' + body + '\r\n--' + boundary + '--';
      p = driveFetch(token, '/upload/drive/v3/files?uploadType=multipart&fields=' + DRIVE_META_FIELDS, {
        method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + boundary }, body: payload
      });
    }
    return p.then(function (r) { return r.json().catch(function () { return {}; }); }).then(function (j) {
      j = j || {};
      var fp = driveFingerprintOf(j);
      var finish = function (f, mod) {
        store.settings.driveSeen = mod || '';
        store.settings.driveTag = f.value || '';
        store.settings.driveTagKind = f.kind || '';
        if (f.value) { store.settings.driveTagSeen = f.value; store.settings.driveTagSeenKind = f.kind || ''; }
        store.settings.driveLast = new Date().toISOString();
        store.settings.lastBackup = E.todayISO();
        store.settings.driveState = 'active';
        store.settings.driveDirty = false;
        store.settings.driveErrorCode = '';
        E.save(store);
        return { ok: true };
      };
      if (fp.value) return finish(fp, j.modifiedTime || '');
      var id = j.id || (info.file && info.file.id);
      if (!id) return finish(fp, '');
      return driveFileMeta(token, id).then(function (m) { return finish({ value: m.tag, kind: m.tagKind }, m.modifiedTime); })
        .catch(function () { return finish(fp, ''); });
    });
  }

  function driveUpload(token, force) {
    return driveFind(token).then(function (file) {
      if (!file) return driveWrite(token, { file: null }).then(function () { return { ok: true }; });
      return driveFileMeta(token, file.id).then(function (meta) {
        return driveReadStore(token, file).then(function (imp) {
          var info = { file: file, ok: imp.ok, store: imp.ok ? imp.store : null, modified: meta.modifiedTime, tag: meta.tag, tagKind: meta.tagKind };
          if (!force) {
            if (driveState() !== 'active') return { blocked: 'decide', info: info };
            var cmp = driveTagCompare(meta);
            if (cmp === 'changed') return { blocked: 'conflict', why: 'changed', info: info };
            if (cmp === 'unknown') return { blocked: 'conflict', why: 'unknown', info: info };
            if (!driveHasLocalData(E.countsOf(store)) && info.store && driveHasLocalData(E.countsOf(info.store))) return { blocked: 'empty', info: info };
          }
          return driveWrite(token, info).then(function () { return { ok: true, info: info }; });
        });
      });
    });
  }

  function scheduleDriveBackup() {
    if (driveState() !== 'active' || !DRIVE_CLIENT_ID) return;
    if (driveTimer) clearTimeout(driveTimer);
    driveTimer = setTimeout(function () {
      driveTimer = null;
      if (!driveHasLocalData(E.countsOf(store))) return;
      driveAuth(false).then(function (tk) { return driveUpload(tk, false); })
        .then(function (res) {
          if (!res || res.ok) return;
          if (res.blocked === 'conflict' || res.blocked === 'decide') {
            store.settings.driveState = 'decide';
            store.settings.driveCloudAt = res.info.modified;
            E.save(store); render();
          }
        })
        .catch(function (e) { driveNoteError(e); });
    }, 45000);
  }

  function driveStatusLine() {
    var st = driveState();
    if (st === 'off') return 'مش مربوط بحساب جوجل.';
    if (st === 'decide') return 'فيه نسخة على درايف محتاجة قرارك قبل أي حفظ.';
    if (store.settings.driveErrorCode) return 'آخر محاولة مع درايف فشلت (كود ' + store.settings.driveErrorCode + ') — البيانات محفوظة على الجهاز.';
    if (!store.settings.driveLast) return 'مربوط، ولسه مفيش نسخة اتحفظت.';
    var d = new Date(store.settings.driveLast);
    var hh = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    return 'آخر نسخة: ' + E.fmtDate(E.todayISO(d)) + ' — ' + E.toAr(hh);
  }

  function driveSummaryLines(st, when) {
    var c = E.countsOf(st || {});
    return '<div class="preview" style="margin-bottom:12px">' +
      (when ? '<div class="pv-line"><span>تاريخ النسخة</span><strong>' + E.fmtDate(String(when).slice(0, 10)) + '</strong></div>' : '') +
      '<div class="pv-line"><span>مرضى</span><strong>' + E.toAr(c.patients) + '</strong></div>' +
      '<div class="pv-line"><span>مواعيد</span><strong>' + E.toAr(c.appointments) + '</strong></div>' +
      '<div class="pv-line"><span>مدفوعات</span><strong>' + E.toAr(c.payments) + '</strong></div></div>';
  }

  function showDriveDecide(info) {
    ui.pendingDrive = info;
    var local = E.countsOf(store);
    openModal('<div class="sheet-head"><h2>فيه نسخة على درايف</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p class="small">لقيت نسخة محفوظة على حساب جوجل. مفيش أي حاجة اتكتبت. اختار انت:</p>' +
      (info.store ? driveSummaryLines(info.store, info.modified) : '<p class="form-error">النسخة اللي على درايف مش مقروءة.</p>') +
      '<p class="small muted">الجهاز ده فيه: ' + E.toAr(local.patients) + ' مريض و ' + E.toAr(local.appointments) + ' موعد.</p>' +
      '<div class="sheet-actions">' +
      (info.store ? '<button class="btn primary wide" data-act="drive-take-cloud">استرجاع النسخة السحابية</button>' : '') +
      '<button class="btn ghost wide" data-act="drive-use-local">استخدم بيانات الجهاز ده بدلها</button>' +
      '<button class="btn ghost wide" data-act="drive-off">فصل الحساب</button></div>', 'tall');
  }

  function showDriveConflict(info, why) {
    ui.pendingDrive = info;
    var local = E.countsOf(store);
    var unknown = why === 'unknown';
    openModal('<div class="sheet-head"><h2>' + (unknown ? 'محتاج قرارك قبل الرفع' : 'النسخة السحابية اتغيرت من جهاز تاني') + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p class="small">' + (unknown
        ? 'مش قادر أتأكد إن النسخة اللي على درايف هي نفسها اللي آخر نسخة شافها الجهاز ده، فمفيش رفع.'
        : 'النسخة اللي على درايف اتعدلت من جهاز تاني بعد آخر نسخة شافها الجهاز ده. مفيش أي حاجة اتكتبت، ومفيش رفع.') + '</p>' +
      (info.store ? driveSummaryLines(info.store, info.modified) : '<p class="form-error">النسخة اللي على درايف مش مقروءة.</p>') +
      '<p class="small muted">الجهاز ده فيه: ' + E.toAr(local.patients) + ' مريض و ' + E.toAr(local.appointments) + ' موعد.</p>' +
      '<div class="sheet-actions">' +
      (info.store ? '<button class="btn primary wide" data-act="drive-take-cloud">استرجاع النسخة السحابية</button>' : '') +
      '<button class="btn ghost wide" data-act="drive-force">استبدال النسخة السحابية ببياناتي</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>', 'tall');
  }

  function connectDrive() {
    driveAuth(true).then(function (tk) {
      return driveCloudInfo(tk).then(function (info) {
        if (!info.file) {
          store.settings.driveState = 'active';
          store.settings.driveTag = '';
          store.settings.driveTagKind = '';
          E.save(store);
          return driveWrite(tk, info).then(function () {
            persist(true); render();
            toast('اتربط بحساب جوجل واتحفظت نسخة', 'ok');
          });
        }
        store.settings.driveState = 'decide';
        store.settings.driveCloudAt = info.modified;
        E.save(store); render();
        showDriveDecide(info);
        return null;
      });
    }).catch(function (e) {
      if (e && e.message === 'auth') { toast('مش قادر أربط حساب جوجل', 'err'); return; }
      driveNoteError(e);
    });
  }

  function backupNowDrive() {
    driveAuth(true).then(function (tk) { return driveUpload(tk, false); }).then(function (res) {
      if (!res || res.ok) { render(); toast('اتحفظت نسخة على درايف', 'ok'); return; }
      if (res.blocked === 'conflict' || res.blocked === 'decide') {
        store.settings.driveState = 'decide';
        E.save(store); render();
        showDriveConflict(res.info, res.why || 'changed');
        return;
      }
      if (res.blocked === 'empty') { toast('البيانات فاضية — مش هرفع نسخة فاضية', 'err'); return; }
      toast('ماحصلتش — جرّب تاني', 'err');
    }).catch(function (e) {
      if (e && e.message === 'auth') { toast('مش قادر أوصل لحساب جوجل', 'err'); return; }
      driveNoteError(e);
    });
  }

  function restoreDrive() {
    driveAuth(true).then(function (tk) { return driveCloudInfo(tk); }).then(function (info) {
      if (!info.file) { toast('مفيش نسخة على درايف', 'err'); return; }
      if (!info.ok) { toast('النسخة اللي على درايف مش مقروءة', 'err'); return; }
      ui.pendingImport = { store: info.store, seen: info.modified, tag: info.tag || '', tagKind: info.tagKind || '' };
      openModal('<div class="sheet-head"><h2>النسخة اللي على درايف</h2><button class="x big" data-act="close">✕</button></div>' +
        driveSummaryLines(info.store, info.modified) +
        '<p class="small muted">الاسترجاع بيستبدل بيانات الجهاز ده بالنسخة اللي على درايف.</p>' +
        '<div class="sheet-actions"><button class="btn primary wide" data-act="apply-drive-restore">استرجاع النسخة</button>' +
        '<button class="btn ghost wide" data-act="close">إلغاء</button></div>', 'tall');
    }).catch(function (e) {
      if (e && e.message === 'auth') { toast('مش قادر أوصل لحساب جوجل', 'err'); return; }
      driveNoteError(e);
    });
  }

  function applyImport(newStore, seen, tag, tagKind, msg) {
    store = newStore;
    store.settings.driveState = store.settings.driveState === 'off' ? 'off' : 'active';
    if (seen) store.settings.driveSeen = seen;
    if (tag) { store.settings.driveTag = tag; store.settings.driveTagKind = tagKind || ''; }
    E.save(store);
    closeModal();
    toast(msg || 'اترجعت البيانات', 'ok');
    render();
  }

  /* ---------- كود نقل البيانات ---------- */
  function shareCode() {
    E.encodeCode(store).then(function (code) {
      ui.lastCode = code;
      var big = code.length > 28000;
      openModal('<div class="sheet-head"><h2>كود البيانات</h2><button class="x big" data-act="close">✕</button></div>' +
        '<p class="form-error">الكود فيه بيانات المرضى كلهم. ابعته لنفسك انت وامسح الرسالة بعد ما تستورد.</p>' +
        (big ? '<p class="form-error">البيانات كبيرة على رسالة واتساب (' + E.toAr(code.length) + ' حرف) — استخدم «تنزيل نسخة (ملف)».</p>' : '') +
        '<div class="field"><textarea id="code-out" rows="6" readonly>' + esc(code) + '</textarea></div>' +
        '<div class="sheet-actions"><button class="btn primary wide" data-act="copy-code">نسخ الكود</button>' +
        '<button class="btn ghost wide" data-act="close">إغلاق</button></div>', 'tall');
    }).catch(function () { toast('مش قادر أجهّز الكود', 'err'); });
  }

  function importCodeModal() {
    openModal('<div class="sheet-head"><h2>استلام بيانات</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p class="small muted">الصق الكود اللي جالك (يبدأ بـ EYADA1:).</p>' +
      '<div class="field"><textarea id="code-in" rows="6" placeholder="EYADA1:..."></textarea></div>' +
      '<div id="code-err"></div>' +
      '<div class="sheet-actions"><button class="btn primary wide" id="code-go">اقرا الكود</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>', 'tall');
    byId('code-go').addEventListener('click', function () {
      E.decodeCode(byId('code-in').value).then(function (res) {
        if (!res.ok) { byId('code-err').innerHTML = '<div class="form-error">' + esc(res.error) + '</div>'; return; }
        showImportPreview({ store: res.store, meta: res.meta });
      });
    });
  }

  function showImportPreview(res) {
    var m = res.meta || E.countsOf(res.store);
    var localCounts = E.countsOf(store);
    ui.pendingImport = { store: res.store, seen: '', tag: '', tagKind: '' };
    openModal('<div class="sheet-head"><h2>البيانات اللي في الكود</h2><button class="x big" data-act="close">✕</button></div>' +
      '<div class="preview" style="margin-bottom:12px">' +
        '<div class="pv-line"><span>مرضى</span><strong>' + E.toAr(m.patients) + '</strong></div>' +
        '<div class="pv-line"><span>مواعيد</span><strong>' + E.toAr(m.appointments) + '</strong></div>' +
        '<div class="pv-line"><span>مدفوعات</span><strong>' + E.toAr(m.payments) + '</strong></div>' +
        '<div class="pv-line"><span>على الجهاز ده</span><strong>' + E.toAr(localCounts.patients) + ' مريض · ' + E.toAr(localCounts.appointments) + ' موعد</strong></div>' +
      '</div>' +
      '<div class="sheet-actions"><button class="btn primary wide" data-act="apply-merge">دمج مع الموجود</button>' +
      '<button class="btn ghost wide" data-act="apply-replace">استبدال كل حاجة</button>' +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>', 'tall');
  }

  function exportFile() {
    download('eyada-backup-' + E.todayISO() + '.json', E.exportJSON(store), 'application/json');
    store.settings.lastBackup = E.todayISO();
    persist(true);
    toast('نزل ملف النسخة', 'ok');
    render();
  }

  function importFile() {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var res = E.importJSON(String(fr.result || ''));
        if (!res.ok) { toast(res.error, 'err'); return; }
        showImportPreview({ store: res.store, meta: E.countsOf(res.store) });
      };
      fr.readAsText(f);
    });
    inp.click();
  }

  /* ---------- بيانات تجريبية ---------- */
  function addDemo() {
    var t = E.todayISO();
    var demo = [
      ['منى سعيد', '01001112233', 'كشف', 250, '17:00', 'done'],
      ['أحمد فتحي', '01234445566', 'حشو', 600, '17:40', 'in'],
      ['سارة إبراهيم', '01555667788', 'تنظيف جير', 500, '18:20', 'waiting'],
      ['محمود عبد الله', '01099887766', 'خلع', 400, '19:00', 'waiting']
    ];
    demo.forEach(function (d) {
      var f = E.findOrCreatePatient(store, d[0], d[1]);
      store.appointments.push({
        id: E.uid('a'), patientId: f.patient.id, name: d[0], phone: d[1], date: t, time: d[4],
        service: d[2], price: d[3], status: d[5], notes: '', createdAt: new Date().toISOString()
      });
    });
    var first = store.patients[store.patients.length - 4];
    if (first) store.payments.push({ id: E.uid('pay'), patientId: first.id, appointmentId: '', amount: 200, date: t, method: 'cash', note: 'دفعة تحت الحساب' });
    persist();
    toast('اتضافت بيانات تجريبية — امسحها قبل التشغيل الحقيقي', 'ok');
    render();
  }

  /* ---------- تنبيهات ---------- */
  function loadNotified() { try { return JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '{}'); } catch (e) { return {}; } }
  function saveNotified(o) { try { localStorage.setItem(NOTIFIED_KEY, JSON.stringify(o)); } catch (e) { } }

  function fireReminders() {
    if (!store.settings.reminders) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    var t = E.todayISO();
    var now = E.nowMinutes();
    var reg = loadNotified();
    var due = E.apptsOn(store, t).filter(function (a) {
      if (a.status !== 'waiting' && a.status !== 'in') return false;
      var m = E.toMinutes(a.time);
      var key = a.id + '_' + t;
      if (reg[key]) return false;
      return m - now <= 45 && m - now >= -10;
    });
    if (!due.length) return;
    due.forEach(function (a) {
      reg[a.id + '_' + t] = 1;
      try {
        new Notification('موعد قريب: ' + a.name, { body: E.fmtTime(a.time) + ' · ' + a.service, icon: 'icon-192.png', tag: a.id });
      } catch (e) { }
    });
    saveNotified(reg);
  }

  /* ---------- الحجز أونلاين: قراءة الشيت ---------- */
  function sheetIdFrom(url) {
    var m = String(url || '').match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    return m ? m[1] : '';
  }

  function cleanCell(v) {
    return String(v == null ? '' : v)
      .replace(/[\u200e\u200f\u202a-\u202e]/g, '')
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); })
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseSheetDate(raw) {
    var s = cleanCell(raw);
    if (!s) return '';
    var m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
    m = s.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
    if (m) return m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
    m = s.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    if (!m) return '';
    var a = Number(m[1]), b = Number(m[2]);
    var y = Number(m[3]);
    if (y < 100) y += 2000;
    function build(day, mon) {
      var d = new Date(y, mon - 1, day);
      if (d.getMonth() !== mon - 1) return null;
      return E.isoOf(d);
    }
    var today = E.todayISO();
    var candidates = [];
    var dm = build(a, b); if (dm) candidates.push(dm);
    var md = build(b, a); if (md && md !== dm) candidates.push(md);
    if (!candidates.length) return '';
    var best = '', bestScore = 1e9;
    candidates.forEach(function (c) {
      var diff = Math.abs(Math.round((E.parseISO(c) - E.parseISO(today)) / 86400000));
      var score = diff + (c === dm ? 0 : 0.5);
      if (score < bestScore) { bestScore = score; best = c; }
    });
    return best;
  }

  function parseSheetTime(raw) {
    var s = cleanCell(raw);
    if (!s) return '';
    var pm = /(pm|p\.m|مساء|م(\s|$))/i.test(s);
    var am = /(am|a\.m|صباح|ص(\s|$))/i.test(s);
    var m = s.match(/(\d{1,2}):(\d{2})/);
    if (!m) {
      m = s.match(/(?:^|\s)(\d{1,2})(?:\s|$)/);
      if (!m) return '';
      var hOnly = Number(m[1]);
      if (pm && hOnly < 12) hOnly += 12;
      return ('0' + hOnly).slice(-2) + ':00';
    }
    var h = Number(m[1]);
    var mi = Number(m[2]);
    if (pm && h < 12) h += 12;
    if (am && h === 12) h = 0;
    if (h > 23 || mi > 59) return '';
    return ('0' + h).slice(-2) + ':' + ('0' + mi).slice(-2);
  }

  function headerMap(header) {
    var map = {};
    header.forEach(function (h, i) {
      var c = cleanCell(h).toLowerCase();
      if (!c) return;
      if (map.name === undefined && /(اسم|الاسم|name|patient)/.test(c)) map.name = i;
      else if (map.phone === undefined && /(تليفون|هاتف|موبايل|رقم|phone|mobile|whats)/.test(c)) map.phone = i;
      else if (map.service === undefined && /(خدمة|الخدمة|علاج|نوع|service|treatment)/.test(c)) map.service = i;
      else if (map.date === undefined && /(تاريخ|يوم|date|day)/.test(c)) map.date = i;
      else if (map.time === undefined && /(وقت|ساعة|ميعاد|time|hour|slot)/.test(c)) map.time = i;
      else if (map.notes === undefined && /(ملاحظ|notes|note|comment|سؤال)/.test(c)) map.notes = i;
    });
    return map;
  }

  function rowsToBookings(rows) {
    if (!rows || !rows.length) return { ok: false, error: 'الشيت فاضي' };
    var headerIdx = 0;
    var map = {};
    for (var i = 0; i < Math.min(rows.length, 5); i++) {
      var m = headerMap(rows[i]);
      if (m.name !== undefined || m.phone !== undefined) { map = m; headerIdx = i; break; }
    }
    if (map.name === undefined && map.phone === undefined) return { ok: false, error: 'مش لاقي عمود الاسم أو التليفون في الشيت' };
    var out = [];
    for (var r = headerIdx + 1; r < rows.length; r++) {
      var row = rows[r] || [];
      var name = cleanCell(row[map.name]);
      var phone = cleanCell(row[map.phone]).replace(/[^\d+]/g, '');
      if (!name && !phone) continue;
      var dateRaw = map.date !== undefined ? row[map.date] : '';
      var timeRaw = map.time !== undefined ? row[map.time] : '';
      var date = parseSheetDate(dateRaw) || E.todayISO();
      var time = parseSheetTime(timeRaw);
      out.push({
        name: name || 'مريض',
        phone: phone,
        service: map.service !== undefined ? (cleanCell(row[map.service]) || 'كشف') : 'كشف',
        date: date,
        time: time,
        notes: map.notes !== undefined ? cleanCell(row[map.notes]) : ''
      });
    }
    return { ok: true, rows: out };
  }

  function markExisting(rows) {
    var batch = {};
    var samePat = {};
    return rows.map(function (r) {
      var dup = store.appointments.some(function (a) {
        return a.date === r.date && (r.time ? a.time === r.time : true) &&
          ((r.phone && E.phoneKey(a.phone) === E.phoneKey(r.phone)) || E.normName(a.name) === E.normName(r.name));
      });
      r.dup = dup;
      if (!r.time) r.time = E.nextFreeTime(store, r.date);
      r.clash = [];
      r.dupForm = false;
      if (!dup) {
        var pk = r.date + '|' + r.time + '|' + E.phoneKey(r.phone || '') + '|' + E.normName(r.name || '');
        if (samePat[pk]) { r.dupForm = true; return r; }
        samePat[pk] = true;
        store.appointments.forEach(function (a) {
          if (a.date === r.date && a.time === r.time && a.status !== 'cancelled') r.clash.push(a.name);
        });
        var bk = r.date + '|' + r.time;
        if (batch[bk]) batch[bk].forEach(function (n) { r.clash.push(n); });
        batch[bk] = (batch[bk] || []).concat([r.name]);
      }
      return r;
    });
  }

  /* مين مع مين: أسماء المواعيد التانية على نفس اليوم والساعة */
  function clashNames(list, a) {
    var out = [];
    (list || []).forEach(function (b) {
      if (b.id !== a.id && b.date === a.date && b.time === a.time && b.status !== 'cancelled') out.push(b.name);
    });
    return out;
  }

  function showOnlinePreview(rows, source) {
    var fresh = rows.filter(function (r) { return !r.dup && !r.dupForm; });
    var clashes = fresh.filter(function (r) { return r.clash && r.clash.length; });
    var dupForms = rows.filter(function (r) { return r.dupForm; });
    ui.onlineRows = rows;
    var html = '<div class="sheet-head"><h2>حجوزات من ' + esc(source) + '</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p class="small">' + (fresh.length
        ? 'لقيت ' + E.toAr(rows.length) + ' حجز في الفورم، منهم ' + E.toAr(fresh.length) + ' جديد' +
          (rows.filter(function (r) { return r.dup; }).length ? ' و' + E.toAr(rows.filter(function (r) { return r.dup; }).length) + ' موجود عندك بالفعل' : '') +
          (dupForms.length ? ' و' + E.toAr(dupForms.length) + ' حجز مكرر' : '') + '.'
        : 'لقيت ' + E.toAr(rows.length) + ' حجز في الفورم، ومفيش فيهم جديد.') + '</p>' +
      (dupForms.length ? '<p class="small muted">فيه ' + E.toAr(dupForms.length) + ' حجز مكرر من نفس المريض — مش هيتضاف.</p>' : '') +
      (clashes.length ? '<div class="card" data-tint="danger" style="padding:10px;margin-bottom:8px">' +
        '<strong class="small">فيه ' + E.toAr(clashes.length) + ' حجز على نفس ميعاد موعد موجود</strong>' +
        '<p class="small muted" style="margin:4px 0 0">مش هيتلغى — هيتسجل بالميعاد اللي المريض اختاره، والعيادة تقرر.</p></div>' : '') +
      '<div class="preview" style="margin-bottom:10px">' + rows.slice(0, 40).map(function (r) {
        var cl = (r.dup || r.dupForm) ? [] : (r.clash || []);
        var tag = r.dup ? 'موجود'
          : r.dupForm ? '<span class="pill dup">حجز مكرر</span>'
          : (cl.length ? '<span class="pill conflict">تعارض</span>' : esc(r.service));
        return '<div class="pv-line"><span>' + esc(r.name) + ' · ' + E.fmtDate(r.date) + ' ' + E.fmtTime(r.time) +
          (r.dupForm ? '<br><span class="small muted">نفس المريض حجز نفس الميعاد تاني — مش هيتضاف مرتين</span>' : '') +
          (cl.length ? '<br><span class="small" style="color:#B4471F">تعارض مع: ' + esc(cl.join('، ')) + '</span>' : '') + '</span>' +
          '<strong>' + tag + '</strong></div>';
      }).join('') + '</div>' +
      (rows.length > 40 ? '<p class="small muted">معروض أول ٤٠ صف بس.</p>' : '') +
      '<div class="sheet-actions">' +
      (fresh.length ? '<button class="btn primary wide" data-act="online-add">ضيف ' + E.toAr(fresh.length) + ' حجز جديد' + (clashes.length ? ' (فيه تعارض)' : '') + '</button>' : '') +
      '<button class="btn ghost wide" data-act="close">إلغاء</button></div>';
    openModal(html, 'tall');
  }

  function addOnlineRows() {
    var rows = (ui.onlineRows || []).filter(function (r) { return !r.dup && !r.dupForm; });
    var clashRows = rows.filter(function (r) { return r.clash && r.clash.length; });
    if (!clashRows.length) { addOnlineRowsNow(); return; }
    openModal('<div class="sheet-head"><h2>تأكيد التعارض</h2><button class="x big" data-act="close">✕</button></div>' +
      '<p class="small">' + E.toAr(clashRows.length) + ' حجز جاي على نفس ميعاد موعد موجود:</p>' +
      '<div class="preview" style="margin-bottom:10px">' + clashRows.map(function (r) {
        return '<div class="pv-line"><span>' + esc(r.name) + ' · ' + E.fmtTime(r.time) + '</span>' +
          '<strong class="small" style="color:#B4471F">مع: ' + esc(r.clash.join('، ')) + '</strong></div>';
      }).join('') + '</div>' +
      '<p class="small muted">لو أكدت، الحجز هيتسجل بالميعاد اللي المريض اختاره، والاتنين هيبانوا على نفس الساعة في «النهاردة».</p>' +
      '<div class="sheet-actions"><button class="btn primary wide" data-act="online-add-yes">أيوه، سجّل التعارض</button>' +
      '<button class="btn ghost wide" data-act="close">رجوع</button></div>', 'tall');
  }

  function addOnlineRowsNow() {
    var rows = (ui.onlineRows || []).filter(function (r) { return !r.dup && !r.dupForm; });
    var added = 0, conflicted = 0;
    rows.forEach(function (r) {
      var f = E.findOrCreatePatient(store, r.name, r.phone);
      var time = r.time || E.nextFreeTime(store, r.date);
      var clash = (r.clash || []).slice();
      if (clash.length) conflicted++;
      store.appointments.push({
        id: E.uid('a'), patientId: f.patient.id, name: r.name, phone: r.phone,
        date: r.date, time: time, service: r.service,
        price: E.servicePrice(store, r.service), status: 'waiting',
        notes: r.notes || '', conflictWith: clash, fromForm: true, createdAt: new Date().toISOString()
      });
      added++;
    });
    store.settings.feedSeen = Math.max(0, Number(store.settings.feedSeen || 0)) + added;
    store.settings.onlineLastPull = new Date().toISOString();
    store.settings.onlineNew = added;
    persist();
    ui.onlineRows = null;
    ui.pendingRows = null;
    closeModal();
    toast('اتضاف ' + E.toAr(added) + ' حجز من الفورم' + (conflicted ? ' — فيه ' + E.toAr(conflicted) + ' تعارض' : ''), 'ok');
    render();
  }

  async function onlinePull() {
    if (byId('st-feed') && cleanFeedUrl(byId('st-feed').value) !== String(store.settings.feedUrl || '')) {
      store.settings.feedUrl = cleanFeedUrl(byId('st-feed').value);
      byId('st-feed').value = store.settings.feedUrl;
      if (byId('st-form')) store.settings.formUrl = byId('st-form').value.trim();
      E.save(store);
    }
    if (byId('st-sheet') && byId('st-sheet').value !== store.settings.sheetUrl) {
      store.settings.sheetUrl = byId('st-sheet').value.trim();
      if (byId('st-form')) store.settings.formUrl = byId('st-form').value.trim();
      E.save(store);
    }
    var fu = feedUrlNow();
    if (fu) {
      if (!navigator.onLine) { toast('محتاج نت عشان أسحب الحجوزات من الفورم', 'err'); return; }
      toast('بجيب الحجوزات…');
      try {
        var jf = await feedLoad(fu);
        var pf = rowsToBookings(feedTable(jf));
        ui.feedErr = null;
        if (!pf.ok) { toast(pf.error, 'err'); return; }
        var mk = markExisting(pf.rows);
        var fr = mk.filter(function (r) { return !r.dup; });
        store.settings.feedSeen = Math.max(0, ((jf && typeof jf.count === 'number') ? jf.count : mk.length) - fr.length - mk.filter(function (r) { return r.dupForm; }).length);
        store.settings.onlineLastPull = new Date().toISOString();
        E.save(store);
        if (!fr.length) {
          ui.pendingRows = null;
          toast('مفيش حجوزات جديدة — كله متسجل عندك (' + E.toAr(mk.length) + ' حجز في الفورم)', 'ok');
          render();
          return;
        }
        ui.pendingRows = mk;
        showOnlinePreview(mk, 'الفورم');
        render();
      } catch (e) {
        ui.feedErr = feedErrMsg(e);
        ui.feedErrCode = (e && e.code) || '';
        toast(ui.feedErr + (e && e.code ? ' (كود: ' + e.code + ')' : ''), 'err');
        render();
      }
      return;
    }
    var id = sheetIdFrom(store.settings.sheetUrl);
    if (!id) { toast('ظبط حساب العيادة الأول: الصق لينك الحجوزات في الإعدادات', 'err'); return; }
    toast('بجيب الحجوزات من جوجل…');
    try {
      var tk = sheetTokLoad();
      if (!tk) {
        try { tk = await driveAuth(false, SHEET_SCOPE); }
        catch (e0) { tk = await driveAuth(true, SHEET_SCOPE); }
        sheetTokSave(tk);
      }
      var rows = await sheetFetchRows(id, tk);
      var parsed = rowsToBookings(rows);
      if (!parsed.ok) { toast(parsed.error, 'err'); return; }
      showOnlinePreview(markExisting(parsed.rows), 'الشيت');
    } catch (e) {
      if (e && e.message === 'auth') { toast('محتاج تسجل دخول جوجل الأول', 'err'); return; }
      toast('مش قادر أقرا الشيت (كود ' + (e.status || 'الشبكة') + '). جرّب «استيراد ملف CSV».', 'err');
    }
  }

  function csvParse(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c === '\r') { }
      else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim(); }); });
  }

  function onlineCsv() {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.csv,text/csv,text/plain';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var parsed = rowsToBookings(csvParse(String(fr.result || '')));
        if (!parsed.ok) { toast(parsed.error, 'err'); return; }
        showOnlinePreview(markExisting(parsed.rows), 'ملف CSV');
      };
      fr.readAsText(f, 'utf-8');
    });
    inp.click();
  }

  /* ---------- مزامنة عند الفتح ---------- */
  var driveSyncing = false;
  var driveSyncTryAt = 0;

  function editingNow() {
    if (modalEl && modalEl.innerHTML && modalEl.innerHTML.trim()) return true;
    if (ui.view === 'settings') return true;
    var a = document.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return true;
    return false;
  }

  function driveSyncOnOpen(force) {
    if (driveState() !== 'active' || !DRIVE_CLIENT_ID) return Promise.resolve('off');
    if (driveSyncing) return Promise.resolve('busy');
    var now = Date.now();
    if (!force && now - driveSyncTryAt < 15000) return Promise.resolve('throttled');
    if (editingNow()) return Promise.resolve('editing');
    driveSyncTryAt = now;
    driveSyncing = true;
    var done = function (r) { driveSyncing = false; return r; };
    return driveAuth(false).then(function (tk) {
      return driveCloudInfo(tk).then(function (info) {
        if (!info.file) return 'none';
        if (!info.ok) return 'unreadable';
        var cmp = driveTagCompare(info);
        var dirty = !!store.settings.driveDirty;
        if (!driveHasLocalData(E.countsOf(store))) dirty = false;
        if (cmp === 'changed' || cmp === 'unknown') {
          store.settings.driveState = 'decide';
          store.settings.driveCloudAt = info.modified;
          E.save(store); render();
          ui.pendingDrive = info;
          showDriveConflict(info, cmp);
          return 'conflict';
        }
        if (dirty) {
          return driveUpload(tk, false).then(function (res) {
            if (res && res.ok) { render(); return 'uploaded'; }
            if (res && res.blocked) {
              store.settings.driveState = 'decide';
              E.save(store); render();
              ui.pendingDrive = res.info;
              showDriveConflict(res.info, res.why || 'changed');
              return 'conflict';
            }
            return 'blocked';
          });
        }
        return 'in-sync';
      });
    }).catch(function (e) {
      if (e && e.message === 'auth') return 'auth';
      driveNoteError(e);
      return 'error';
    }).then(done, done);
  }

  /* ---------- الأحداث ---------- */
  function handleAction(act, el) {
    var id = el.getAttribute('data-id');
    switch (act) {
      case 'nav':
        ui.view = el.getAttribute('data-view');
        if (ui.view === 'schedule') ui.date = ui.date || E.todayISO();
        closeModal(); render(); break;
      case 'go-settings': ui.view = 'settings'; render(); break;
      case 'go-about': ui.view = 'about'; render(); break;
      case 'go-dev': ui.view = 'dev'; render(); break;
      case 'copy-email': copyText('abdelhamedsalah87@gmail.com', 'اتنسخ البريد'); break;
      case 'go-back':
        ui.view = ui.patientId ? 'patients' : 'today'; render(); break;
      case 'go-schedule': ui.view = 'schedule'; render(); break;
      case 'close': closeModal(); break;
      case 'new-appt': openBooking(ui.date || E.todayISO()); break;
      case 'book-for': {
        var pp = E.patientById(store, id);
        closeModal();
        openBooking(E.todayISO());
        if (pp) {
          var nEl = byId('bk-name'), phEl = byId('bk-phone');
          if (nEl) nEl.value = pp.name;
          if (phEl) phEl.value = pp.phone;
        }
        break;
      }
      case 'pick-date': ui.date = el.getAttribute('data-date'); render(); break;
      case 'filter': ui.filter = el.getAttribute('data-filter'); render(); break;
      case 'open-patient': ui.patientId = id; ui.view = 'patient'; closeModal(); render(); break;
      case 'appt-status': {
        var a = store.appointments.filter(function (x) { return x.id === id; })[0];
        if (a) {
          a.status = el.getAttribute('data-status');
          if (a.status === 'done' && a.planItemId) {
            var hit = E.planItemById(store, a.planItemId);
            if (hit) {
              hit.item.status = 'done';
              hit.item.doneAt = E.todayISO();
              if (hit.item.price && !hit.item.paid) {
                store.payments.push({ id: E.uid('pay'), patientId: hit.plan.patientId, appointmentId: a.id, amount: hit.item.price, date: E.todayISO(), method: 'cash', note: hit.item.name });
                hit.item.paid = hit.item.price;
              }
              if (!hit.plan.items.some(function (x) { return x.status !== 'done'; })) hit.plan.status = 'done';
            }
          }
          if (a.status === 'done' && a.patientId) {
            var b = E.patientBalance(store, a.patientId);
            if (a.price > 0 && b.remaining >= a.price) {
              toast(a.name + ': كشف ' + money(a.price) + ' — الباقي ' + money(b.remaining));
            }
          }
          persist(); closeModal(); render();
        }
        break;
      }
      case 'appt-more': openApptMore(id); break;
      case 'wipe-open': openWipe(); break;
      case 'wipe-yes': doWipe(); break;
      case 'appt-del': openApptDel(id); break;
      case 'appt-del-yes': doApptDelete(id); break;
      case 'appt-edit': closeModal(); openEditAppt(id); break;
      case 'appt-delete': closeModal(); openApptDel(id); break;
      case 'pay': closeModal(); openPay(el.getAttribute('data-patient') || id); break;
      case 'del-pay': {
        store.payments = store.payments.filter(function (x) { return x.id !== id; });
        persist(); toast('اتحذفت الدفعة'); render(); break;
      }
      case 'del-patient': {
        if (!confirm('تحذف المريض وكل مواعيده ومدفوعاته؟')) return;
        store.patients = store.patients.filter(function (x) { return x.id !== id; });
        store.appointments = store.appointments.filter(function (x) { return x.patientId !== id; });
        store.payments = store.payments.filter(function (x) { return x.patientId !== id; });
        persist(); ui.view = 'patients'; ui.patientId = ''; toast('اتحذف المريض'); render(); break;
      }
      case 'edit-patient': openEditPatient(id); break;
      case 'plan-new': openPlanNew(id); break;
      case 'sess-add': openSessAdd(id); break;
      case 'sess-done': openSessDone(id); break;
      case 'sess-open': openSessInfo(id); break;
      case 'sess-book': {
        var hb = E.planItemById(store, id);
        if (!hb) return;
        pendingPlanItem = id;
        closeModal();
        openBooking(E.todayISO());
        var nEl2 = byId('bk-name'), phEl2 = byId('bk-phone'), pEl = byId('bk-price');
        var p2 = E.patientById(store, hb.plan.patientId);
        if (p2 && nEl2) { nEl2.value = p2.name; }
        if (p2 && phEl2) { phEl2.value = p2.phone; }
        if (pEl) pEl.value = String(hb.item.price || '');
        break;
      }
      case 'sess-undo': {
        var hu = E.planItemById(store, id);
        if (hu) {
          hu.item.status = 'todo';
          hu.item.doneAt = '';
          hu.plan.status = 'active';
          persist(); closeModal(); toast('رجعت لفاضلة'); render();
        }
        break;
      }
      case 'plan-close': {
        var pc = store.plans.filter(function (x) { return x.id === id; })[0];
        if (pc) { pc.status = 'done'; persist(); toast('اتقفلت الخطة', 'ok'); render(); }
        break;
      }
      case 'wa-follow': {
        var fp = E.patientById(store, id);
        if (!fp || !fp.phone) { toast('مفيش رقم', 'err'); return; }
        var plans2 = E.plansOf(store, fp.id).filter(function (x) { return x.status === 'active'; });
        var next = '';
        if (plans2.length) {
          var nx = plans2[0].items.filter(function (x) { return x.status !== 'done'; })[0];
          if (nx) next = 'الجلسة الجاية: ' + nx.name + '.';
        }
        var s3 = store.settings;
        var msg = 'أهلاً ' + fp.name + '،\n\nشكراً لزيارتك ' + s3.clinicName + '.\n' + next +
          (s3.phone ? '\nللاستفسار أو تغيير الموعد: ' + s3.phone : '') + '\n\nسلامتك.';
        window.open(waLink(fp.phone, msg), '_blank');
        break;
      }
      case 'wa-confirm': waConfirm(id); break;
      case 'wa-clinic': {
        var cw = store.settings.whatsapp || store.settings.phone || '';
        if (!cw) { toast('مفيش رقم للعيادة', 'err'); return; }
        window.open(waLink(cw, 'أهلاً، عايز أحجز موعد في ' + store.settings.clinicName), '_blank');
        break;
      }
      case 'copy-clinic-phone': {
        var cp = store.settings.phone || '';
        if (!cp) { toast('مفيش رقم', 'err'); return; }
        copyText(cp, 'اتنسخ رقم الحجز');
        break;
      }
      case 'copy-clinic': {
        var s2 = store.settings;
        copyText(s2.clinicName + '\n' + s2.address + '\n' + s2.hours + '\nحجز المواعيد: ' + s2.phone, 'اتنسخت بيانات المركز');
        break;
      }
      case 'wa-patient': waPatient(id); break;
      case 'call': window.location.href = 'tel:' + el.getAttribute('data-phone'); break;
      case 'save-settings':
        saveSettings();
        if (typeof Notification !== 'undefined' && Notification.permission === 'default') Notification.requestPermission();
        break;
      case 'sv-add': {
        var list = byId('sv-list');
        var i = list.children.length;
        var div = document.createElement('div');
        div.className = 'two';
        div.style.marginBottom = '8px';
        div.setAttribute('data-sv', String(i));
        div.innerHTML = '<input class="sv-name" placeholder="اسم الخدمة" style="flex:2;padding:10px;border:1px solid var(--line);border-radius:11px">' +
          '<input class="sv-price" placeholder="السعر" inputmode="decimal" style="flex:1;padding:10px;border:1px solid var(--line);border-radius:11px">' +
          '<button class="btn small" data-act="sv-del" data-i="' + i + '" style="flex:0 0 42px">✕</button>';
        list.appendChild(div);
        break;
      }
      case 'sv-del': {
        var row = el.parentNode;
        if (row && row.parentNode) row.parentNode.removeChild(row);
        break;
      }
      case 'share-code': shareCode(); break;
      case 'import-code': importCodeModal(); break;
      case 'copy-code': {
        var t = byId('code-out');
        if (t) { t.select(); try { document.execCommand('copy'); toast('اتنسخ الكود', 'ok'); } catch (e) { toast('انسخه بإيدك', 'err'); } }
        break;
      }
      case 'export-file': exportFile(); break;
      case 'import-file': importFile(); break;
      case 'apply-merge': {
        if (!ui.pendingImport) return;
        var res = E.mergeStore(store, ui.pendingImport.store);
        var imp = ui.pendingImport;
        ui.pendingImport = null;
        applyImport(res.store, imp.seen, imp.tag, imp.tagKind,
          'اتضاف ' + E.toAr(res.added.patients) + ' مريض و ' + E.toAr(res.added.appointments) + ' موعد');
        break;
      }
      case 'apply-replace': {
        if (!ui.pendingImport) return;
        var im2 = ui.pendingImport;
        ui.pendingImport = null;
        applyImport(im2.store, im2.seen, im2.tag, im2.tagKind, 'اترجعت البيانات');
        break;
      }
      case 'drive-connect': connectDrive(); break;
      case 'drive-backup': backupNowDrive(); break;
      case 'drive-restore': restoreDrive(); break;
      case 'drive-off': {
        store.settings.driveState = 'off';
        store.settings.driveTag = '';
        store.settings.driveTagKind = '';
        driveToken = null;
        persist(true); closeModal(); toast('اتفصل الحساب'); render(); break;
      }
      case 'drive-take-cloud': {
        var info = ui.pendingDrive;
        ui.pendingDrive = null;
        if (!info || !info.store) { toast('النسخة مش مقروءة', 'err'); return; }
        applyImport(info.store, info.modified, info.tag, info.tagKind, 'اترجعت النسخة السحابية');
        break;
      }
      case 'drive-use-local':
      case 'drive-force': {
        ui.pendingDrive = null;
        closeModal();
        store.settings.driveState = 'active';
        E.save(store);
        driveAuth(true).then(function (tk) { return driveUpload(tk, true); })
          .then(function () { persist(true); toast('اتحفظت نسخة من الجهاز ده', 'ok'); render(); })
          .catch(function (e) { driveNoteError(e); });
        break;
      }
      case 'apply-drive-restore': {
        var pd = ui.pendingImport;
        ui.pendingImport = null;
        if (pd) applyImport(pd.store, pd.seen, pd.tag, pd.tagKind, 'اترجعت النسخة السحابية');
        break;
      }
      case 'online-pull': onlinePull(); break;
      case 'feed-test': feedTest(); break;
      case 'feed-setup': {
        var el = byId('feed-code');
        var code = cleanFeedUrl(el ? el.value : '');
        if (!feedLooksOk(code)) { toast(feedErrMsg(feedFail('shape')), 'err'); break; }
        store.settings.feedUrl = code;
        E.save(store);
        toast('اتفعّل — بسحب الحجوزات دلوقتي', 'ok');
        onlinePull();
        break;
      }
      case 'install-hide': ui.installDismiss = true; render(); break;
      case 'install':
        if (ui.deferredPrompt) {
          ui.deferredPrompt.prompt();
          ui.deferredPrompt.userChoice.then(function () { ui.deferredPrompt = null; render(); });
        }
        break;
      case 'pending-open': if (ui.pendingRows) showOnlinePreview(ui.pendingRows, 'الفورم'); break;
      case 'online-csv': onlineCsv(); break;
      case 'online-add': addOnlineRows(); break;
      case 'online-add-yes': addOnlineRowsNow(); break;
      case 'lang-ar': try { localStorage.setItem('eyaada_lang', 'ar'); } catch (e) { } applyLang(); render(); break;
      case 'lang-en': try { localStorage.setItem('eyaada_lang', 'en'); } catch (e) { } applyLang(); render(); break;
      case 'push-enable': pushEnable(); break;
      case 'push-refresh': pushRefresh(); render(); toast(pushStatusText(), 'ok'); break;
      case 'sound-toggle': soundSet(!soundOn()); render(); toast(soundOn() ? 'الصوت شغال' : 'الصوت مقفول', 'ok'); break;
      case 'theme-toggle': { var t2 = themeNow() === 'dark' ? 'light' : 'dark'; applyTheme(t2); render(); break; }
      case 'sound-test': audioUnlock(); if (beep()) toast('دي الرنة اللي هتسمعها', 'ok'); else toast('المتصفح مش بيسمح بالصوت دلوقتي', 'err'); break;
      case 'online-clear': store.settings.onlineNew = 0; persist(true); render(); break;
      case 'copy-form': {
        var u = store.settings.formUrl || '';
        if (!u) { toast('مفيش لينك فورم', 'err'); return; }
        try { navigator.clipboard.writeText(u).then(function () { toast('اتنسخ لينك الفورم', 'ok'); }); }
        catch (e) { toast(u); }
        break;
      }
      case 'wa-form': {
        var fu = store.settings.formUrl || '';
        if (!fu) { toast('مفيش لينك فورم', 'err'); return; }
        var msg = 'أهلاً،\nتحجز موعدك في ' + store.settings.clinicName + ' من اللينك ده:\n' + fu + '\n\n' +
          (store.settings.address ? 'العنوان: ' + store.settings.address + '\n' : '') +
          (store.settings.phone ? 'للاستفسار: ' + store.settings.phone : '');
        window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
        break;
      }
      case 'add-demo': addDemo(); break;
    }
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el || !appEl.contains(el)) return;
    var act = el.getAttribute('data-act');
    if (act === 'overlay') return;
    handleAction(act, el);
  });

  modalEl.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'overlay' && ev.target === el) { closeModal(); return; }
    if (act === 'overlay') return;
    handleAction(act, el);
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'wipe-word') {
      var word = langNow() === 'en' ? 'DELETE' : 'امسح';
      var go = byId('wipe-go');
      if (go) go.disabled = ev.target.value.trim() !== word;
      return;
    }
    if (ev.target && ev.target.id === 'q') {
      ui.search = ev.target.value;
      var pos = ev.target.selectionStart;
      render();
      var q = byId('q');
      if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (e) { } }
    }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'st-tone') {
      toneSet(ev.target.value);
      audioUnlock();
      beep();
      render();
      return;
    }
    if (ev.target && ev.target.id === 'date-jump') {
      ui.date = ev.target.value || E.todayISO();
      render();
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && modalEl.innerHTML) closeModal();
  });

  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    ui.deferredPrompt = ev;
  });

  window.addEventListener('online', function () { if (driveState() === 'active') driveSyncOnOpen(true); feedAutoCheck(true); sheetAutoCheck(); });

  /* ---------- بدء التشغيل ---------- */
  function init() {
    render();
    idbRestore();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      /* عامل خدمة خاص بكل نسخة على نطاقها: العرض على /eyaada/ والرسمي على /eyaada/prod/ */
      try {
        var swUrl = new URL('sw.js', location.href).href;
        var swScope = new URL('./', location.href).pathname;
        navigator.serviceWorker.register(swUrl, { scope: swScope }).catch(function () { });
      } catch (e) { }
    }
    if (window.OneSignalDeferred) {
      window.OneSignalDeferred.push(function () {
        /* لو المتصفح مسموح والجهاز مش متسجل، نسجّله تلقائي من غير ما نزعّج حد */
        try {
          var OS = window.OneSignal;
          if (OS && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            var ps = OS.User && OS.User.PushSubscription;
            if (ps && !ps.id && typeof ps.optIn === 'function') ps.optIn();
          }
        } catch (e) { }
        pushRefresh();
        if (ui.view === 'settings') render();
      });
    }
    setTimeout(function () { pushRefresh(); }, 3000);
    setTimeout(function () { driveSyncOnOpen(false); }, 2500);
    setTimeout(function () { feedAutoCheck(true); }, 1200);
    /* سحب كل ٢٠ ثانية طول ما التطبيق ظاهر، وبس */
    setInterval(function () {
      if (document.visibilityState === 'visible' && navigator.onLine && feedUrlNow()) feedAutoCheck();
    }, 8000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { feedAutoCheck(true); if (ui.feedDeferred) feedAutoCheck(true); }
    });
    window.addEventListener('focus', function () { if (ui.feedDeferred) feedAutoCheck(true); else feedAutoCheck(); });
    setTimeout(function () { sheetAutoCheck(); }, 2500);
    setInterval(function () {
      fireReminders();
      if (ui.view === 'today' && !modalEl.innerHTML) render();
    }, 120000);
    fireReminders();
  }

  init();
})();
