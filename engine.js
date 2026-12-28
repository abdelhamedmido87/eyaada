/* عيادة د. عمرو عبد الناصر — المحرك (منطق صافي بدون واجهة) */
(function (global) {
  'use strict';

  /* مفتاح التخزين بيتحدد من النسخة (عرض/رسمي) عشان البيانات تبقى معزولة */
  function storeKey_() {
    try { return (typeof window !== 'undefined' && window.EYAADA_STORE_KEY) ? String(window.EYAADA_STORE_KEY) : 'eyaada_v1'; } catch (e) { return 'eyaada_v1'; }
  }
  var SCHEMA_VERSION = 1;
  var CODE_PREFIX = 'EYADA';

  var STATUS = { waiting: 'منتظر', in: 'داخل', done: 'خلص', cancelled: 'ملغي', noshow: 'مجاش' };

  var DEFAULT_SERVICES = [
    { id: 'sv-kashf', name: 'كشف', price: 0 },
    { id: 'sv-tanzif', name: 'تنظيف جير', price: 0 },
    { id: 'sv-hashw', name: 'حشو', price: 0 },
    { id: 'sv-khal3', name: 'خلع', price: 0 },
    { id: 'sv-asab', name: 'علاج عصب', price: 0 },
    { id: 'sv-tarkeeb', name: 'تركيب تاج', price: 0 },
    { id: 'sv-taqweem', name: 'تقويم', price: 0 },
    { id: 'sv-ziraa', name: 'زراعة', price: 0 },
    { id: 'sv-tabyid', name: 'تبييض', price: 0 },
    { id: 'sv-mutaba3a', name: 'متابعة', price: 0 }
  ];

  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  /* اللغة الحالية — بتتقرا من التخزين في كل نداء عشان مايبقاش فيه حالة قديمة */
  function isEn() {
    try { return window.localStorage.getItem('eyaada_lang') === 'en'; } catch (e) { return false; }
  }

  function toAr(s) {
    var t = String(s == null ? '' : s);
    if (isEn()) return t;
    return t.replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  function toEn(s) {
    return String(s == null ? '' : s)
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); })
      .replace(/٫/g, '.')
      .replace(/[,\s٬]/g, '');
  }

  function num(v, fallback) {
    var n = Number(toEn(v));
    return isFinite(n) ? n : (fallback === undefined ? 0 : fallback);
  }

  function round2(x) {
    var n = Number(x);
    if (!isFinite(n)) return 0;
    return Math.round((n + (n >= 0 ? 1 : -1) * Number.EPSILON) * 100) / 100;
  }

  function fmtNum(n) {
    var v = round2(n || 0);
    var neg = v < 0;
    var a = Math.abs(v);
    var isInt = Math.abs(a - Math.round(a)) < 0.005;
    var s = isInt ? String(Math.round(a)) : a.toFixed(2);
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + toAr(parts.join('.'));
  }

  function money(n) { return fmtNum(n) + (isEn() ? ' EGP' : ' جنيه'); }

  function pad(n) { return String(n).padStart(2, '0'); }
  function isoOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayISO(base) { return isoOf(base ? new Date(base) : new Date()); }

  function parseISO(s) {
    var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function addDays(iso, n) {
    var d = parseISO(iso) || new Date();
    d.setDate(d.getDate() + n);
    return isoOf(d);
  }

  var WEEKDAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var WEEKDAYS_EN_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MONTHS_EN_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function weekdayName(iso) {
    var d = parseISO(iso);
    if (!d) return '';
    return isEn() ? WEEKDAYS_EN[d.getDay()] : WEEKDAYS[d.getDay()];
  }
  function weekdayShort(iso) {
    var d = parseISO(iso);
    if (!d) return '';
    return isEn() ? WEEKDAYS_EN_SHORT[d.getDay()] : WEEKDAYS[d.getDay()];
  }

  function fmtDate(iso) {
    var d = parseISO(iso);
    if (!d) return '';
    if (isEn()) return MONTHS_EN_SHORT[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
    return toAr(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + toAr(d.getFullYear());
  }

  function fmtDateFull(iso) {
    var d = parseISO(iso);
    if (!d) return '';
    if (isEn()) return WEEKDAYS_EN_SHORT[d.getDay()] + ', ' + MONTHS_EN_SHORT[d.getMonth()] + ' ' + d.getDate();
    return weekdayName(iso) + ' ' + toAr(d.getDate()) + ' ' + MONTHS[d.getMonth()];
  }

  function dayPhrase(iso, today) {
    var t = today || todayISO();
    if (iso === t) return isEn() ? 'Today' : 'النهاردة';
    if (iso === addDays(t, 1)) return isEn() ? 'Tomorrow' : 'بكرة';
    if (iso === addDays(t, -1)) return isEn() ? 'Yesterday' : 'امبارح';
    return fmtDateFull(iso);
  }

  function toMinutes(hhmm) {
    var m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return 0;
    return Number(m[1]) * 60 + Number(m[2]);
  }

  function fromMinutes(min) {
    var m = ((Math.round(min) % 1440) + 1440) % 1440;
    return pad(Math.floor(m / 60)) + ':' + pad(m % 60);
  }

  function fmtTime(hhmm) {
    var min = toMinutes(hhmm);
    var h = Math.floor(min / 60);
    var mm = min % 60;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    if (isEn()) return h12 + ':' + pad(mm) + ' ' + (h < 12 ? 'AM' : 'PM');
    var suffix = h < 12 ? 'ص' : 'م';
    return toAr(h12) + ':' + toAr(pad(mm)) + ' ' + suffix;
  }

  function nowMinutes() {
    var d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  }

  var seq = 0;
  function uid(prefix) {
    seq = (seq + 1) % 100000;
    return (prefix || 'x') + '-' + Date.now().toString(36) + '-' + seq.toString(36) + Math.random().toString(36).slice(2, 5);
  }

  function phoneKey(p) {
    var d = String(p == null ? '' : p).replace(/\D/g, '');
    if (!d) return '';
    if (d.length > 10) return d.slice(-10);
    return d;
  }

  function normName(s) {
    return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function defaultStore() {
    return {
      v: SCHEMA_VERSION,
      settings: {
        clinicName: 'مركز الدكتور عمرو عبد الناصر لتجميل وجراحة الأسنان',
        doctorName: 'د. عمرو عبد الناصر',
        address: 'المنصورية — الطريق الرئيسي — عمارة د. سعيد عابدين',
        hours: 'يوميًا من ٤ العصر ما عدا الجمعة',
        phone: '01154282400',
        whatsapp: '01154282400',
        closedDays: [5],
        openTime: '16:00',
        closeTime: '23:00',
        slot: 20,
        reminders: true,
        formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe--37UcybrKhwL5MVvLJnuyxlEN4XcudxojVm-S--ehGYNoQ/viewform',
        sheetUrl: '',
        services: JSON.parse(JSON.stringify(DEFAULT_SERVICES)),
        driveState: 'off',
        driveTag: '',
        driveTagKind: '',
        driveLast: '',
        driveDirty: false,
        lastBackup: '',
        createdAt: todayISO()
      },
      patients: [],
      appointments: [],
      payments: [],
      plans: []
    };
  }

  function normalizeStore(raw) {
    var base = defaultStore();
    var s = raw && typeof raw === 'object' ? raw : {};
    var out = defaultStore();
    out.settings = Object.assign(base.settings, s.settings || {});
    if (!Array.isArray(out.settings.services) || !out.settings.services.length) {
      out.settings.services = JSON.parse(JSON.stringify(DEFAULT_SERVICES));
    } else {
      out.settings.services = out.settings.services.map(function (sv) {
        return { id: sv.id || uid('sv'), name: String(sv.name || ''), price: round2(num(sv.price, 0)) };
      }).filter(function (sv) { return sv.name; });
    }
    out.settings.slot = Math.max(5, Math.round(num(out.settings.slot, 20)));
    out.patients = (Array.isArray(s.patients) ? s.patients : []).map(function (p) {
      return {
        id: p.id || uid('p'),
        name: String(p.name || '').trim(),
        phone: String(p.phone || '').trim(),
        age: String(p.age == null ? '' : p.age).trim(),
        notes: String(p.notes || ''),
        createdAt: p.createdAt || todayISO()
      };
    }).filter(function (p) { return p.name; });

    out.appointments = (Array.isArray(s.appointments) ? s.appointments : []).map(function (a) {
      return {
        id: a.id || uid('a'),
        patientId: a.patientId || '',
        name: String(a.name || '').trim(),
        phone: String(a.phone || '').trim(),
        date: String(a.date || todayISO()).slice(0, 10),
        time: String(a.time || '16:00').slice(0, 5),
        service: String(a.service || 'كشف'),
        price: round2(num(a.price, 0)),
        status: STATUS[a.status] ? a.status : 'waiting',
        notes: String(a.notes || ''),
        planItemId: String(a.planItemId || ''),
        createdAt: a.createdAt || new Date().toISOString()
      };
    }).filter(function (a) { return a.date && a.time; });

    out.payments = (Array.isArray(s.payments) ? s.payments : []).map(function (p) {
      return {
        id: p.id || uid('pay'),
        patientId: p.patientId || '',
        appointmentId: p.appointmentId || '',
        amount: round2(num(p.amount, 0)),
        date: String(p.date || todayISO()).slice(0, 10),
        method: p.method || 'cash',
        note: String(p.note || '')
      };
    }).filter(function (p) { return p.amount > 0; });

    out.plans = (Array.isArray(s.plans) ? s.plans : []).map(function (pl) {
      return {
        id: pl.id || uid('pl'),
        patientId: pl.patientId || '',
        title: String(pl.title || 'خطة علاج').trim(),
        status: pl.status === 'done' ? 'done' : 'active',
        createdAt: pl.createdAt || todayISO(),
        notes: String(pl.notes || ''),
        items: (Array.isArray(pl.items) ? pl.items : []).map(function (it) {
          return {
            id: it.id || uid('it'),
            name: String(it.name || '').trim() || 'جلسة',
            price: round2(num(it.price, 0)),
            status: it.status === 'done' ? 'done' : 'todo',
            doneAt: String(it.doneAt || ''),
            note: String(it.note || ''),
            paid: round2(num(it.paid, 0))
          };
        })
      };
    }).filter(function (pl) { return pl.patientId; });

    var byId = {};
    out.patients.forEach(function (p) { byId[p.id] = p; });
    out.plans.forEach(function (pl) { if (!byId[pl.patientId]) pl.patientId = ''; });
    out.plans = out.plans.filter(function (pl) { return pl.patientId; });
    out.appointments.forEach(function (a) { if (a.patientId && !byId[a.patientId]) a.patientId = ''; });
    out.payments.forEach(function (p) { if (p.patientId && !byId[p.patientId]) p.patientId = ''; });
    return out;
  }

  function load(storage) {
    var st = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!st) return defaultStore();
    try {
      var raw = st.getItem(storeKey_());
      if (!raw) return defaultStore();
      return normalizeStore(JSON.parse(raw));
    } catch (e) {
      return defaultStore();
    }
  }

  function save(store, storage) {
    var st = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!st) return false;
    try { st.setItem(storeKey_(), JSON.stringify(store)); return true; } catch (e) { return false; }
  }

  function patientById(store, id) {
    return store.patients.filter(function (p) { return p.id === id; })[0] || null;
  }

  function patientByPhone(store, phone) {
    var k = phoneKey(phone);
    if (!k) return null;
    return store.patients.filter(function (p) { return phoneKey(p.phone) === k; })[0] || null;
  }

  function findOrCreatePatient(store, name, phone) {
    var byPhone = patientByPhone(store, phone);
    if (byPhone) {
      if (name && !byPhone.name) byPhone.name = name;
      return { patient: byPhone, created: false };
    }
    var p = { id: uid('p'), name: String(name || '').trim() || 'مريض', phone: String(phone || '').trim(), age: '', notes: '', createdAt: todayISO() };
    store.patients.push(p);
    return { patient: p, created: true };
  }

  function apptsOf(store, patientId) {
    return store.appointments.filter(function (a) { return a.patientId === patientId; })
      .sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); });
  }

  function apptsOn(store, date) {
    return store.appointments.filter(function (a) { return a.date === date; })
      .sort(function (a, b) { return toMinutes(a.time) - toMinutes(b.time); });
  }

  function plansOf(store, patientId) {
    return (store.plans || []).filter(function (pl) { return pl.patientId === patientId; })
      .sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
  }

  function planItemById(store, itemId) {
    var hit = null;
    (store.plans || []).forEach(function (pl) {
      pl.items.forEach(function (it) { if (it.id === itemId) hit = { plan: pl, item: it }; });
    });
    return hit;
  }

  function planProgress(plan) {
    var total = plan.items.length;
    var done = plan.items.filter(function (it) { return it.status === 'done'; }).length;
    var remainingValue = plan.items.filter(function (it) { return it.status !== 'done'; })
      .reduce(function (s, it) { return s + it.price; }, 0);
    return { total: total, done: done, left: total - done, pct: total ? Math.round(done * 100 / total) : 0, remainingValue: round2(remainingValue) };
  }

  function activePlans(store) {
    return (store.plans || []).filter(function (pl) { return pl.status === 'active'; });
  }

  /* كل التكاليف: جلسات الخطة المتعملة + المواعيد اللي مش مربوطة بجلسة */
  function patientBalance(store, patientId) {
    var charged = 0, paid = 0;
    var linkedAppt = {};
    store.appointments.forEach(function (a) { if (a.planItemId) linkedAppt[a.id] = true; });
    (store.plans || []).forEach(function (pl) {
      if (pl.patientId !== patientId) return;
      pl.items.forEach(function (it) { if (it.status === 'done') charged += it.price; });
    });
    store.appointments.forEach(function (a) {
      if (a.patientId !== patientId) return;
      if (a.planItemId) return;
      if (a.status === 'done' || a.status === 'in') charged += a.price;
    });
    store.payments.forEach(function (p) { if (p.patientId === patientId) paid += p.amount; });
    return { charged: round2(charged), paid: round2(paid), remaining: round2(charged - paid) };
  }

  function totals(store, today) {
    var t = today || todayISO();
    var charged = 0, paid = 0, collectedToday = 0;
    store.appointments.forEach(function (a) {
      if (a.planItemId) return;
      if (a.status === 'done' || a.status === 'in') charged += a.price;
    });
    (store.plans || []).forEach(function (pl) {
      pl.items.forEach(function (it) { if (it.status === 'done') charged += it.price; });
    });
    store.payments.forEach(function (p) {
      paid += p.amount;
      if (p.date === t) collectedToday += p.amount;
    });
    return { charged: round2(charged), paid: round2(paid), remaining: round2(charged - paid), collectedToday: round2(collectedToday) };
  }

  function dayStats(store, date) {
    var list = apptsOn(store, date);
    var s = { total: list.length, waiting: 0, in: 0, done: 0, cancelled: 0, noshow: 0, expected: 0, doneValue: 0 };
    list.forEach(function (a) {
      s[a.status] = (s[a.status] || 0) + 1;
      if (a.status !== 'cancelled') s.expected += a.price;
      if (a.status === 'done') s.doneValue += a.price;
    });
    s.expected = round2(s.expected);
    s.doneValue = round2(s.doneValue);
    return s;
  }

  function isClosed(store, date) {
    var d = parseISO(date);
    if (!d) return false;
    var closed = store.settings.closedDays;
    if (!Array.isArray(closed)) closed = [5];
    return closed.indexOf(d.getDay()) !== -1;
  }

  function freeSlots(store, date, today) {
    var st = store.settings;
    if (isClosed(store, date)) return [];
    var start = toMinutes(st.openTime || '16:00');
    var end = toMinutes(st.closeTime || '23:00');
    if (end > 23 * 60) end = 23 * 60;
    var step = Math.max(5, Math.round(num(st.slot, 20)));
    if (end <= start) end = start + 240;
    var taken = {};
    apptsOn(store, date).forEach(function (a) { if (a.status !== 'cancelled') taken[a.time] = true; });
    var out = [];
    var t = today || todayISO();
    var limit = date === t ? nowMinutes() : -1;
    for (var m = start; m < end; m += step) {
      var hh = fromMinutes(m);
      if (taken[hh]) continue;
      out.push({ time: hh, past: m < limit });
    }
    return out;
  }

  function nextFreeTime(store, date, today) {
    var slots = freeSlots(store, date, today);
    for (var i = 0; i < slots.length; i++) if (!slots[i].past) return slots[i].time;
    if (slots.length) return slots[0].time;
    return store.settings.openTime || '16:00';
  }

  /* أول يوم مفتوح فيه وقت فاضي — بيتخطى الجمعة */
  function nextOpenDay(store, fromDate, today) {
    var d = fromDate || todayISO();
    for (var i = 0; i < 21; i++) {
      var day = addDays(d, i);
      if (isClosed(store, day)) continue;
      var slots = freeSlots(store, day, today);
      if (slots.some(function (s) { return !s.past; })) return day;
    }
    return d;
  }

  function servicePrice(store, name) {
    var hit = (store.settings.services || []).filter(function (s) { return s.name === name; })[0];
    return hit ? round2(hit.price) : 0;
  }

  function statusLabel(s) { return STATUS[s] || s || ''; }

  /* ---------- تصدير واستيراد ---------- */
  function exportJSON(store) {
    var copy = JSON.parse(JSON.stringify(store));
    copy.exportedAt = new Date().toISOString();
    copy.app = 'عيادة د. عمرو عبد الناصر';
    copy.version = SCHEMA_VERSION;
    return JSON.stringify(copy, null, 2);
  }

  function importJSON(text) {
    var parsed;
    try { parsed = JSON.parse(text); } catch (e) { return { ok: false, error: 'الملف مش مقروء (JSON غير سليم)' }; }
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.patients) || !Array.isArray(parsed.appointments)) {
      return { ok: false, error: 'الملف ده مش نسخة احتياطية من البرنامج' };
    }
    return { ok: true, store: normalizeStore(parsed) };
  }

  function bytesToB64(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function toB64Url(s) { return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function fromB64Url(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return s; }

  async function encodeCode(store) {
    var payload = { app: 'eyaada', v: SCHEMA_VERSION, at: new Date().toISOString(), data: store };
    var json = JSON.stringify(payload);
    var bytes = new TextEncoder().encode(json);
    if (typeof CompressionStream !== 'undefined' && typeof Blob !== 'undefined') {
      try {
        var cs = new CompressionStream('deflate-raw');
        var stream = new Blob([bytes]).stream().pipeThrough(cs);
        var buf = new Uint8Array(await new Response(stream).arrayBuffer());
        return CODE_PREFIX + '1:' + toB64Url(bytesToB64(buf));
      } catch (e) { }
    }
    return CODE_PREFIX + '0:' + toB64Url(bytesToB64(bytes));
  }

  async function decodeCode(text) {
    var raw = String(text || '').trim();
    if (!raw) return { ok: false, error: 'الصق الكود الأول' };
    var m = raw.match(new RegExp(CODE_PREFIX + '([01]):([A-Za-z0-9\\-_+/=\\s]+)'));
    if (!m) return { ok: false, error: 'الكود مش من البرنامج — المفروض يبدأ بـ ' + CODE_PREFIX + '1:' };
    var kind = m[1], body = m[2].replace(/\s+/g, '');
    try {
      var bytes = b64ToBytes(fromB64Url(body));
      var json;
      if (kind === '1') {
        if (typeof DecompressionStream === 'undefined') return { ok: false, error: 'المتصفح ده مش قادر يفك الكود — استخدم ملف النسخة' };
        var ds = new DecompressionStream('deflate-raw');
        var st = new Blob([bytes]).stream().pipeThrough(ds);
        json = await new Response(st).text();
      } else {
        json = new TextDecoder().decode(bytes);
      }
      var parsed = JSON.parse(json);
      var data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || !Array.isArray(data.patients) || !Array.isArray(data.appointments)) {
        return { ok: false, error: 'الكود ناقص أو تالف' };
      }
      var st2 = normalizeStore(data);
      return {
        ok: true,
        store: st2,
        meta: {
          patients: st2.patients.length,
          appointments: st2.appointments.length,
          payments: st2.payments.length,
          at: (parsed && parsed.at) || null
        }
      };
    } catch (e) {
      return { ok: false, error: 'مش عارف أقرا الكود — اتأكد إنه متلزق كامل من غير نقص' };
    }
  }

  function mergeStore(base, incoming) {
    var out = normalizeStore(JSON.parse(JSON.stringify(base)));
    var res = { patients: 0, appointments: 0, payments: 0, skipped: 0 };
    var byPhone = {}, byName = {};
    out.patients.forEach(function (p) {
      var pk = phoneKey(p.phone); if (pk) byPhone[pk] = p;
      var nk = normName(p.name); if (nk && !byName[nk]) byName[nk] = p;
    });
    var inc = normalizeStore(JSON.parse(JSON.stringify(incoming || {})));
    var pMap = {};

    inc.patients.forEach(function (p) {
      var pk = phoneKey(p.phone);
      var target = (pk && byPhone[pk]) || byName[normName(p.name)] || null;
      if (!target) {
        target = { id: p.id, name: p.name, phone: p.phone, age: p.age, notes: p.notes, createdAt: p.createdAt };
        if (out.patients.some(function (x) { return x.id === target.id; })) target.id = uid('p');
        out.patients.push(target);
        res.patients++;
        if (pk) byPhone[pk] = target;
        var nk = normName(target.name); if (nk && !byName[nk]) byName[nk] = target;
      } else {
        if (!target.phone && p.phone) target.phone = p.phone;
        if (!target.notes && p.notes) target.notes = p.notes;
      }
      pMap[p.id] = target.id;
    });

    inc.appointments.forEach(function (a) {
      var pid = pMap[a.patientId] || a.patientId || '';
      if (pid && !out.patients.some(function (x) { return x.id === pid; })) pid = '';
      var dup = out.appointments.some(function (x) {
        return x.date === a.date && x.time === a.time &&
          ((pid && x.patientId === pid) || (!pid && normName(x.name) === normName(a.name)));
      });
      if (dup) { res.skipped++; return; }
      var aid = a.id;
      if (out.appointments.some(function (x) { return x.id === aid; })) aid = uid('a');
      out.appointments.push({
        id: aid, patientId: pid, name: a.name, phone: a.phone, date: a.date, time: a.time,
        service: a.service, price: a.price, status: a.status, notes: a.notes, createdAt: a.createdAt
      });
      res.appointments++;
    });

    inc.payments.forEach(function (p) {
      var pid = pMap[p.patientId] || p.patientId || '';
      if (pid && !out.patients.some(function (x) { return x.id === pid; })) pid = '';
      var dup = out.payments.some(function (x) {
        return x.date === p.date && round2(x.amount) === round2(p.amount) && x.patientId === pid;
      });
      if (dup) { res.skipped++; return; }
      var payId = p.id;
      if (out.payments.some(function (x) { return x.id === payId; })) payId = uid('pay');
      out.payments.push({ id: payId, patientId: pid, appointmentId: '', amount: p.amount, date: p.date, method: p.method, note: p.note });
      res.payments++;
    });

    inc.plans.forEach(function (pl) {
      var pid = pMap[pl.patientId] || pl.patientId || '';
      if (!pid || !out.patients.some(function (x) { return x.id === pid; })) return;
      var dup = out.plans.some(function (x) { return x.patientId === pid && x.title === pl.title && x.createdAt === pl.createdAt; });
      if (dup) { res.skipped++; return; }
      var npl = JSON.parse(JSON.stringify(pl));
      npl.patientId = pid;
      if (out.plans.some(function (x) { return x.id === npl.id; })) npl.id = uid('pl');
      out.plans.push(npl);
      res.plans = (res.plans || 0) + 1;
    });

    return { store: out, added: res };
  }

  function countsOf(st) {
    return {
      patients: (st.patients || []).length,
      appointments: (st.appointments || []).length,
      payments: (st.payments || []).length,
      plans: (st.plans || []).length
    };
  }

  global.E = {
    STORE_KEY: storeKey_(), storeKey: storeKey_, SCHEMA_VERSION: SCHEMA_VERSION, CODE_PREFIX: CODE_PREFIX,
    STATUS: STATUS, DEFAULT_SERVICES: DEFAULT_SERVICES,
    toAr: toAr, toEn: toEn, num: num, round2: round2, fmtNum: fmtNum, money: money,
    isoOf: isoOf, todayISO: todayISO, parseISO: parseISO, addDays: addDays,
    weekdayName: weekdayName, weekdayShort: weekdayShort, fmtDate: fmtDate, fmtDateFull: fmtDateFull, dayPhrase: dayPhrase,
    toMinutes: toMinutes, fromMinutes: fromMinutes, fmtTime: fmtTime, nowMinutes: nowMinutes,
    uid: uid, phoneKey: phoneKey, normName: normName,
    defaultStore: defaultStore, normalizeStore: normalizeStore, load: load, save: save,
    patientById: patientById, patientByPhone: patientByPhone, findOrCreatePatient: findOrCreatePatient,
    apptsOf: apptsOf, apptsOn: apptsOn, patientBalance: patientBalance, totals: totals,
    plansOf: plansOf, planItemById: planItemById, planProgress: planProgress, activePlans: activePlans,
    dayStats: dayStats, freeSlots: freeSlots, nextFreeTime: nextFreeTime,
    servicePrice: servicePrice, statusLabel: statusLabel, isClosed: isClosed, nextOpenDay: nextOpenDay,
    exportJSON: exportJSON, importJSON: importJSON, encodeCode: encodeCode, decodeCode: decodeCode,
    mergeStore: mergeStore, countsOf: countsOf
  };
})(typeof window !== 'undefined' ? window : this);
