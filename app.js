/* Doodh Diary — Daily Milk Packet Tracker (zero-dependency offline-first PWA) */

const STORAGE_KEY = 'doodhDiary.v1';

const I18N = {
  en: {
    appTitle: 'Doodh Diary',
    offline: 'Offline',
    langSwitch: 'हि',
    langSwitchAria: 'Switch to Hindi',
    settingsAria: 'Settings',
    monthBill: 'Month Bill',
    packets: 'Packets',
    days: 'Days',
    billShare: 'Bill & Share',
    markPaid: 'Mark Paid',
    paidBadge: 'Paid ✓',
    today: 'Today',
    yesterday: 'Yesterday',
    saved: 'Saved ✓',
    notSaved: 'Not saved',
    saveToday: 'Save Today',
    updateToday: 'Update Today',
    quickZero: '0 (No Milk)',
    quickUsual: 'Usual',
    quickExtra: '+1 Extra',
    monthlyRegister: 'Monthly Register',
    tapToEdit: 'Tap any date to edit',
    legendMilk: 'Taken',
    legendZero: '0 / Skip',
    legendEmpty: 'Empty',
    legendNote: 'Note / Rate',
    footer: 'Saved safely on this phone • Works offline',
    editDay: 'Edit Day',
    diffRate: 'Different rate for this day?',
    ratePer: 'Rate /',
    noteLabel: 'Note (optional)',
    notePlaceholder: 'e.g., Guests came, out of town',
    clear: 'Clear',
    cancel: 'Cancel',
    save: 'Save',
    done: 'Done',
    monthlyBill: 'Monthly Bill',
    sendWhatsapp: 'Send on WhatsApp',
    copyBill: 'Copy Bill',
    exportCsv: 'Export CSV',
    noEntriesYet: 'No milk entries saved for this month yet.',
    milkDays: 'Milk days',
    skippedDays: 'Skipped (0)',
    unmarkedDays: 'Not marked',
    totalLabel: 'Total',
    settingsTitle: 'Settings',
    milkPriceHeading: 'Milk Price & Usual Count',
    milkPriceHint: 'Changing the price only affects new days saved after today. Past bills stay unchanged.',
    addMilkType: '+ Add another milk type',
    prefsHeading: 'Preferences',
    vendorNameLabel: 'Milkman / Dairy name (optional)',
    vendorPlaceholder: 'e.g., Sharma Dairy',
    stepLabel: 'Count step',
    step1: 'Full (1)',
    stepHalf: 'Half (0.5)',
    languageLabel: 'Language',
    installHeading: 'Add to Phone Home Screen',
    installHelp: 'On Android Chrome: tap menu (⋮) → "Add to Home screen". On iPhone Safari: tap Share → "Add to Home Screen".',
    installApp: 'Install App',
    backupHeading: 'Backup & Restore',
    backupHelp: 'Data stays on this phone. Save a backup before changing phones.',
    downloadBackup: 'Download Backup',
    restoreBackup: 'Restore Backup',
    eraseAll: 'Erase All Data',
    saveSettings: 'Save Settings',
    nameLabel: 'Name',
    priceLabel: 'Price (₹)',
    usualLabel: 'Usual',
    unitLabel: 'Unit',
    toastSaved: 'Saved ✓',
    toastUpdated: 'Updated ✓',
    toastCleared: 'Day cleared',
    toastPaid: 'Marked as paid ✓',
    toastUnpaid: 'Marked as unpaid',
    toastCopied: 'Bill copied!',
    toastCopyFail: 'Could not copy automatically',
    toastBackupSaved: 'Backup downloaded',
    toastBackupRestored: 'Backup restored ✓',
    toastBackupError: 'Invalid backup file',
    toastSettingsSaved: 'Settings saved ✓',
    toastCsvExported: 'CSV downloaded',
    toastReset: 'All data erased',
    confirmReset: 'Erase ALL saved milk records on this phone? Download a backup first if you need them.',
    confirmRemoveItem: 'Remove this milk type? Past saved bills will still keep their amounts.',
    defaultItemName: 'Milk',
    defaultUnit: 'pkt',
    newItemName: 'Toned Milk',
    rateChangedTag: 'Rate',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    milkBillHeader: 'Milk Bill',
    skippedWord: 'skipped',
    totalPacketsWord: 'Total packets',
    totalBillWord: 'Total Bill',
    statusPaid: 'Status: PAID',
    statusPending: 'Status: Pending',
  },
  hi: {
    appTitle: 'दूध डायरी',
    offline: 'ऑफ़लाइन',
    langSwitch: 'EN',
    langSwitchAria: 'Switch to English',
    settingsAria: 'सेटिंग्स',
    monthBill: 'महीने का बिल',
    packets: 'पैकेट',
    days: 'दिन',
    billShare: 'बिल व शेयर',
    markPaid: 'भुगतान हुआ?',
    paidBadge: 'चुकाया ✓',
    today: 'आज',
    yesterday: 'कल',
    saved: 'सेव है ✓',
    notSaved: 'सेव नहीं हुआ',
    saveToday: 'आज सेव करें',
    updateToday: 'आज अपडेट करें',
    quickZero: '0 (नहीं लिया)',
    quickUsual: 'रोज़ जितना',
    quickExtra: '+1 ज़्यादा',
    monthlyRegister: 'महीने का रजिस्टर',
    tapToEdit: 'बदलने के लिए तारीख दबाएं',
    legendMilk: 'लिया',
    legendZero: '0 / छुट्टी',
    legendEmpty: 'खाली',
    legendNote: 'नोट / रेट',
    footer: 'इसी फ़ोन में सुरक्षित • बिना इंटरनेट भी चले',
    editDay: 'दिन बदलें',
    diffRate: 'क्या आज रेट अलग था?',
    ratePer: 'रेट /',
    noteLabel: 'नोट (वैकल्पिक)',
    notePlaceholder: 'जैसे: मेहमान आए थे, बाहर गए थे',
    clear: 'हटाएं',
    cancel: 'रद्द करें',
    save: 'सेव करें',
    done: 'ठीक है',
    monthlyBill: 'महीने का बिल',
    sendWhatsapp: 'WhatsApp पर भेजें',
    copyBill: 'बिल कॉपी करें',
    exportCsv: 'CSV डाउनलोड',
    noEntriesYet: 'इस महीने के लिए अभी कोई एंट्री सेव नहीं है।',
    milkDays: 'दूध वाले दिन',
    skippedDays: 'बंद (0)',
    unmarkedDays: 'खाली दिन',
    totalLabel: 'कुल',
    settingsTitle: 'सेटिंग्स',
    milkPriceHeading: 'दूध का दाम और रोज़ की संख्या',
    milkPriceHint: 'दाम बदलने से केवल नए सेव किए गए दिनों पर असर होगा। पुराने बिल वही रहेंगे।',
    addMilkType: '+ दूसरा दूध जोड़ें',
    prefsHeading: 'पसंद',
    vendorNameLabel: 'दूधवाले / डेयरी का नाम (वैकल्पिक)',
    vendorPlaceholder: 'जैसे: शर्मा डेयरी',
    stepLabel: 'गिनती का अंतर',
    step1: 'पूरा (1)',
    stepHalf: 'आधा (0.5)',
    languageLabel: 'भाषा',
    installHeading: 'फ़ोन स्क्रीन पर जोड़ें',
    installHelp: 'Android Chrome: मेन्यू (⋮) → "Add to Home screen" दबाएं। iPhone Safari: Share → "Add to Home Screen" दबाएं।',
    installApp: 'ऐप इंस्टॉल करें',
    backupHeading: 'बैकअप और रिस्टोर',
    backupHelp: 'डेटा इसी फ़ोन में रहता है। फ़ोन बदलने से पहले बैकअप सेव कर लें।',
    downloadBackup: 'बैकअप सेव करें',
    restoreBackup: 'बैकअप वापस लाएं',
    eraseAll: 'सारा डेटा मिटाएं',
    saveSettings: 'सेटिंग्स सेव करें',
    nameLabel: 'नाम',
    priceLabel: 'दाम (₹)',
    usualLabel: 'रोज़',
    unitLabel: 'इकाई',
    toastSaved: 'सेव हो गया ✓',
    toastUpdated: 'अपडेट हो गया ✓',
    toastCleared: 'दिन हटा दिया गया',
    toastPaid: 'चुकाया हुआ मार्क किया ✓',
    toastUnpaid: 'बकाया मार्क किया',
    toastCopied: 'बिल कॉपी हो गया!',
    toastCopyFail: 'कॉपी नहीं हो सका',
    toastBackupSaved: 'बैकअप डाउनलोड हो गया',
    toastBackupRestored: 'बैकअप वापस आ गया ✓',
    toastBackupError: 'गलत बैकअप फ़ाइल',
    toastSettingsSaved: 'सेटिंग्स सेव हो गईं ✓',
    toastCsvExported: 'CSV डाउनलोड हो गई',
    toastReset: 'सारा डेटा मिटा दिया गया',
    confirmReset: 'क्या इस फ़ोन का सारा दूध रिकॉर्ड मिटा दें? ज़रूरत हो तो पहले बैकअप सेव कर लें।',
    confirmRemoveItem: 'यह दूध प्रकार हटाएं? पुराने बिलों की रकम सुरक्षित रहेगी।',
    defaultItemName: 'दूध',
    defaultUnit: 'पैकेट',
    newItemName: 'टोंड दूध',
    rateChangedTag: 'रेट',
    weekdays: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    months: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
    monthsShort: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
    daysShort: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    milkBillHeader: 'दूध का बिल',
    skippedWord: 'बंद',
    totalPacketsWord: 'कुल पैकेट',
    totalBillWord: 'कुल बिल',
    statusPaid: 'स्थिति: भुगतान हो गया',
    statusPending: 'स्थिति: बकाया',
  },
};

function defaultState() {
  return {
    version: 1,
    lang: 'en',
    vendorName: '',
    step: 1,
    items: [
      { id: 'milk', name: 'Milk', price: 33, defaultQty: 2, unit: 'pkt' },
    ],
    entries: {},
    paidMonths: {},
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return sanitizeState(parsed);
  } catch {
    return defaultState();
  }
}

function sanitizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const lang = raw.lang === 'hi' ? 'hi' : 'en';
  const step = Number(raw.step) === 0.5 ? 0.5 : 1;
  const vendorName = typeof raw.vendorName === 'string' ? raw.vendorName.slice(0, 40) : '';

  const items = Array.isArray(raw.items) && raw.items.length > 0
    ? raw.items.slice(0, 6).map((it, idx) => ({
        id: typeof it.id === 'string' && it.id.trim() ? it.id.trim() : `item_${idx + 1}`,
        name: typeof it.name === 'string' && it.name.trim() ? it.name.trim().slice(0, 28) : 'Milk',
        price: Math.max(0, roundMoney(Number(it.price) || 0)),
        defaultQty: Math.max(0, roundQty(Number(it.defaultQty) || 0)),
        unit: typeof it.unit === 'string' && it.unit.trim() ? it.unit.trim().slice(0, 10) : 'pkt',
      }))
    : base.items;

  const entries = {};
  if (raw.entries && typeof raw.entries === 'object') {
    for (const [dateKey, val] of Object.entries(raw.entries)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !val || typeof val !== 'object') continue;
      const counts = {};
      if (val.counts && typeof val.counts === 'object') {
        for (const [itemId, c] of Object.entries(val.counts)) {
          if (!c || typeof c !== 'object') continue;
          const qty = Math.max(0, roundQty(Number(c.qty) || 0));
          const price = Math.max(0, roundMoney(Number(c.price) || 0));
          counts[itemId] = {
            qty,
            price,
            name: typeof c.name === 'string' ? c.name.slice(0, 28) : undefined,
            unit: typeof c.unit === 'string' ? c.unit.slice(0, 10) : undefined,
          };
        }
      }
      entries[dateKey] = {
        counts,
        note: typeof val.note === 'string' ? val.note.slice(0, 80) : '',
        updatedAt: Number(val.updatedAt) || Date.now(),
      };
    }
  }

  const paidMonths = {};
  if (raw.paidMonths && typeof raw.paidMonths === 'object') {
    for (const [mKey, p] of Object.entries(raw.paidMonths)) {
      if (/^\d{4}-\d{2}$/.test(mKey) && p && p.paid) {
        paidMonths[mKey] = { paid: true, paidAt: Number(p.paidAt) || Date.now() };
      }
    }
  }

  return { version: 1, lang, vendorName, step, items, entries, paidMonths };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota full or blocked
  }
}

/* ---------- Date & Number Helpers (local timezone safe) ---------- */

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function monthKeyFromYM(year, monthIdx) {
  return `${year}-${String(monthIdx + 1).padStart(2, '0')}`;
}

function dateFromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function roundQty(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function roundMoney(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function formatQty(n) {
  const r = roundQty(n);
  return Number.isInteger(r) ? String(r) : String(r).replace(/\.0+$/, '');
}

const inrIntFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const inrDecFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });

function formatINR(amount) {
  const r = roundMoney(amount);
  return Number.isInteger(r) ? inrIntFmt.format(r) : inrDecFmt.format(r);
}

function t(key) {
  return I18N[state.lang][key] ?? I18N.en[key] ?? key;
}

function getItemMeta(itemId, savedCountObj) {
  const found = state.items.find((it) => it.id === itemId);
  if (found) {
    return {
      id: found.id,
      name: found.id === 'milk' && found.name === 'Milk' && state.lang === 'hi' ? t('defaultItemName') : found.name,
      rawName: found.name,
      unit: found.id === 'milk' && found.unit === 'pkt' && state.lang === 'hi' ? t('defaultUnit') : found.unit,
      defaultPrice: found.price,
      defaultQty: found.defaultQty,
    };
  }
  return {
    id: itemId,
    name: savedCountObj?.name || itemId,
    rawName: savedCountObj?.name || itemId,
    unit: savedCountObj?.unit || t('defaultUnit'),
    defaultPrice: savedCountObj?.price ?? 0,
    defaultQty: 0,
  };
}

function formatReadableDate(dateKey) {
  const d = dateFromKey(dateKey);
  return `${t('daysShort')[d.getDay()]}, ${d.getDate()} ${t('monthsShort')[d.getMonth()]} ${d.getFullYear()}`;
}

function formatShortDate(dateKey) {
  const d = dateFromKey(dateKey);
  return `${t('daysShort')[d.getDay()]}, ${d.getDate()} ${t('monthsShort')[d.getMonth()]}`;
}

/* ---------- Runtime State ---------- */

let state = loadState();
const now = new Date();
let viewYear = now.getFullYear();
let viewMonth = now.getMonth();
let todayKey = toLocalDateKey(now);

// Draft counts for Today card (so user can tweak before hitting Save Today)
let todayDraft = buildDraftForDate(todayKey);
// Draft state for Edit Day dialog
let editingDateKey = null;
let dayDraft = {};
// Draft state for Settings dialog
let settingsDraftItems = [];
let settingsDraftStep = 1;
let settingsDraftLang = 'en';
// Deferred PWA install prompt
let deferredInstallPrompt = null;
let toastTimer = null;

function buildDraftForDate(dateKey) {
  const existing = state.entries[dateKey];
  const draft = {};
  for (const item of state.items) {
    const saved = existing?.counts?.[item.id];
    draft[item.id] = {
      qty: saved ? roundQty(saved.qty) : roundQty(item.defaultQty),
      price: saved ? roundMoney(saved.price) : roundMoney(item.price),
    };
  }
  // Keep any archived item counts that already exist on this date
  if (existing?.counts) {
    for (const [itemId, c] of Object.entries(existing.counts)) {
      if (!draft[itemId]) {
        draft[itemId] = {
          qty: roundQty(c.qty),
          price: roundMoney(c.price),
          name: c.name,
          unit: c.unit,
        };
      }
    }
  }
  return draft;
}

/* ---------- Monthly Calculation ---------- */

function getMonthSummary(year, monthIdx) {
  const mKey = monthKeyFromYM(year, monthIdx);
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const isCurrentMonth = year === now.getFullYear() && monthIdx === now.getMonth();
  const maxTrackDay = isCurrentMonth ? now.getDate() : daysInMonth;

  let totalAmount = 0;
  let totalPackets = 0;
  let milkDays = 0;
  let skippedDays = 0;
  let unmarkedDays = 0;

  // Group breakdown by itemId + price so mid-month rate hikes show clearly!
  const tierMap = new Map();

  for (let day = 1; day <= daysInMonth; day++) {
    const key = `${mKey}-${String(day).padStart(2, '0')}`;
    const entry = state.entries[key];
    if (!entry) {
      if (day <= maxTrackDay && new Date(year, monthIdx, day) <= now) {
        unmarkedDays++;
      }
      continue;
    }

    let dayQty = 0;
    for (const [itemId, c] of Object.entries(entry.counts || {})) {
      const qty = Math.max(0, roundQty(c.qty || 0));
      const price = Math.max(0, roundMoney(c.price || 0));
      if (qty > 0) {
        const lineAmt = roundMoney(qty * price);
        dayQty += qty;
        totalPackets += qty;
        totalAmount += lineAmt;

        const meta = getItemMeta(itemId, c);
        const tierKey = `${itemId}__${price}`;
        if (!tierMap.has(tierKey)) {
          tierMap.set(tierKey, {
            itemId,
            name: meta.name,
            unit: meta.unit,
            price,
            qty: 0,
            amount: 0,
            days: [],
          });
        }
        const tier = tierMap.get(tierKey);
        tier.qty = roundQty(tier.qty + qty);
        tier.amount = roundMoney(tier.amount + lineAmt);
        tier.days.push(day);
      }
    }

    if (dayQty > 0) milkDays++;
    else skippedDays++;
  }

  return {
    monthKey: mKey,
    daysInMonth,
    totalAmount: roundMoney(totalAmount),
    totalPackets: roundQty(totalPackets),
    milkDays,
    skippedDays,
    unmarkedDays,
    tiers: Array.from(tierMap.values()).sort((a, b) => a.itemId.localeCompare(b.itemId) || a.price - b.price),
    isPaid: Boolean(state.paidMonths[mKey]?.paid),
  };
}

function entryTotals(entry) {
  let qty = 0;
  let amount = 0;
  let hasRateDiff = false;
  for (const [itemId, c] of Object.entries(entry?.counts || {})) {
    const q = roundQty(c.qty || 0);
    const p = roundMoney(c.price || 0);
    qty += q;
    amount += roundMoney(q * p);
    const currentItem = state.items.find((it) => it.id === itemId);
    if (currentItem && roundMoney(currentItem.price) !== p && q > 0) {
      hasRateDiff = true;
    }
  }
  return {
    qty: roundQty(qty),
    amount: roundMoney(amount),
    hasNote: Boolean(entry?.note && entry.note.trim()),
    hasRateDiff,
  };
}

function formatDayRanges(days) {
  if (!days.length) return '';
  const sorted = [...days].sort((a, b) => a - b);
  const ranges = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === prev + 1) {
      prev = sorted[i];
    } else {
      ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
      start = sorted[i];
      prev = sorted[i];
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
  return ranges.join(', ');
}

/* ---------- Toast ---------- */

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

/* ---------- DOM Helpers ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

/* ---------- Rendering ---------- */

function applyStaticLabels() {
  document.documentElement.lang = state.lang;
  document.title = `${t('appTitle')} — Daily Milk Tracker`;

  const setText = (id, key) => {
    const node = document.getElementById(id);
    if (node) node.textContent = t(key);
  };

  setText('appTitle', 'appTitle');
  setText('offlineBadge', 'offline');
  setText('langToggle', 'langSwitch');
  document.getElementById('langToggle').setAttribute('aria-label', t('langSwitchAria'));
  document.getElementById('openSettingsBtn').setAttribute('aria-label', t('settingsAria'));

  setText('totalBillLabel', 'monthBill');
  setText('statPacketsLabel', 'packets');
  setText('statDaysLabel', 'days');
  setText('billBtnText', 'billShare');
  setText('todayHeading', 'today');
  setText('calendarHeading', 'monthlyRegister');
  setText('calendarHint', 'tapToEdit');
  setText('legendMilk', 'legendMilk');
  setText('legendZero', 'legendZero');
  setText('legendEmpty', 'legendEmpty');
  setText('legendNote', 'legendNote');
  setText('footerText', 'footer');

  setText('dayDialogTitle', 'editDay');
  setText('dayRateSummary', 'diffRate');
  setText('dayNoteLabel', 'noteLabel');
  document.getElementById('dayNoteInput').placeholder = t('notePlaceholder');
  setText('clearDayBtn', 'clear');
  setText('dayCancelBtn', 'cancel');
  setText('daySaveBtn', 'save');

  setText('billDialogTitle', 'monthlyBill');
  setText('whatsappBtnText', 'sendWhatsapp');
  setText('copyBtnText', 'copyBill');
  setText('csvBtnText', 'exportCsv');
  setText('billCloseBtn', 'done');

  setText('settingsDialogTitle', 'settingsTitle');
  setText('settingsMilkHeading', 'milkPriceHeading');
  setText('settingsPriceHint', 'milkPriceHint');
  setText('addMilkTypeBtn', 'addMilkType');
  setText('settingsPrefsHeading', 'prefsHeading');
  setText('vendorNameLabel', 'vendorNameLabel');
  document.getElementById('vendorNameInput').placeholder = t('vendorPlaceholder');
  setText('stepSizeLabel', 'stepLabel');
  setText('step1Btn', 'step1');
  setText('stepHalfBtn', 'stepHalf');
  setText('languageSettingLabel', 'languageLabel');
  setText('settingsInstallHeading', 'installHeading');
  setText('installHelpText', 'installHelp');
  setText('installAppBtn', 'installApp');
  setText('settingsBackupHeading', 'backupHeading');
  setText('backupHelpText', 'backupHelp');
  setText('exportBackupBtn', 'downloadBackup');
  setText('importBackupLabel', 'restoreBackup');
  setText('resetAllBtn', 'eraseAll');
  setText('saveSettingsBtn', 'saveSettings');

  const weekdayRow = document.getElementById('weekdayRow');
  weekdayRow.replaceChildren();
  for (const w of t('weekdays')) {
    weekdayRow.appendChild(el('div', 'weekday', w));
  }
}

function renderSummary() {
  const summary = getMonthSummary(viewYear, viewMonth);
  document.getElementById('monthLabel').textContent = `${t('months')[viewMonth]} ${viewYear}`;
  document.getElementById('monthTotalAmount').textContent = formatINR(summary.totalAmount);
  document.getElementById('monthTotalPackets').textContent = formatQty(summary.totalPackets);
  document.getElementById('monthTotalDays').textContent = String(summary.milkDays);

  const paidBtn = document.getElementById('togglePaidBtn');
  paidBtn.setAttribute('aria-pressed', summary.isPaid ? 'true' : 'false');
  document.getElementById('paidBtnText').textContent = summary.isPaid ? t('paidBadge') : t('markPaid');
}

function buildStepperRow(itemId, draftObj, onChange) {
  const meta = getItemMeta(itemId, draftObj);
  const row = el('div', 'item-row');

  const info = el('div', 'item-info');
  info.appendChild(el('div', 'item-name', meta.name));
  const lineCost = roundMoney(draftObj.qty * draftObj.price);
  info.appendChild(
    el('div', 'item-meta', `${formatINR(draftObj.price)} / ${meta.unit} • ${formatINR(lineCost)}`)
  );

  const stepper = el('div', 'stepper');
  const minusBtn = el('button', 'step-btn minus', '−');
  minusBtn.type = 'button';
  minusBtn.setAttribute('aria-label', `Decrease ${meta.name}`);

  const input = el('input', 'qty-input');
  input.type = 'number';
  input.inputMode = 'decimal';
  input.min = '0';
  input.max = '99';
  input.step = String(state.step);
  input.value = formatQty(draftObj.qty);
  input.setAttribute('aria-label', `${meta.name} quantity`);

  const plusBtn = el('button', 'step-btn plus', '+');
  plusBtn.type = 'button';
  plusBtn.setAttribute('aria-label', `Increase ${meta.name}`);

  const updateMetaText = () => {
    const cost = roundMoney(draftObj.qty * draftObj.price);
    info.lastChild.textContent = `${formatINR(draftObj.price)} / ${meta.unit} • ${formatINR(cost)}`;
  };

  minusBtn.addEventListener('click', () => {
    draftObj.qty = Math.max(0, roundQty(draftObj.qty - state.step));
    input.value = formatQty(draftObj.qty);
    updateMetaText();
    onChange();
  });

  plusBtn.addEventListener('click', () => {
    draftObj.qty = Math.min(99, roundQty(draftObj.qty + state.step));
    input.value = formatQty(draftObj.qty);
    updateMetaText();
    onChange();
  });

  input.addEventListener('input', () => {
    const val = parseFloat(input.value);
    draftObj.qty = Number.isFinite(val) && val >= 0 ? Math.min(99, roundQty(val)) : 0;
    updateMetaText();
    onChange();
  });

  input.addEventListener('blur', () => {
    input.value = formatQty(draftObj.qty);
  });

  stepper.append(minusBtn, input, plusBtn);
  row.append(info, stepper);
  return row;
}

function renderToday() {
  // Refresh todayKey in case app stayed open past midnight
  const freshToday = toLocalDateKey(new Date());
  if (freshToday !== todayKey) {
    todayKey = freshToday;
    todayDraft = buildDraftForDate(todayKey);
  }

  document.getElementById('todayDateLabel').textContent = formatShortDate(todayKey);
  const existing = state.entries[todayKey];
  const badge = document.getElementById('todayStatusBadge');
  badge.textContent = existing ? t('saved') : t('notSaved');
  badge.className = `status-badge ${existing ? 'is-saved' : 'is-pending'}`;

  const container = document.getElementById('todayItemsContainer');
  container.replaceChildren();

  const orderedIds = Object.keys(todayDraft);
  for (const itemId of orderedIds) {
    container.appendChild(
      buildStepperRow(itemId, todayDraft[itemId], () => {
        updateTodaySaveButton();
        renderTodayQuickChips();
      })
    );
  }

  renderTodayQuickChips();
  updateTodaySaveButton();
}

function getTodayDraftAmount() {
  let total = 0;
  for (const d of Object.values(todayDraft)) {
    total += roundMoney(d.qty * d.price);
  }
  return roundMoney(total);
}

function updateTodaySaveButton() {
  const btn = document.getElementById('saveTodayBtn');
  const existing = state.entries[todayKey];
  const amt = formatINR(getTodayDraftAmount());
  const label = existing ? t('updateToday') : t('saveToday');
  btn.textContent = `${label} (${amt})`;
  btn.classList.toggle('is-saved', Boolean(existing));
}

function renderTodayQuickChips() {
  const chips = document.getElementById('todayQuickChips');
  chips.replaceChildren();

  const isAllZero = Object.values(todayDraft).every((d) => d.qty === 0);
  const isAllUsual = state.items.every((it) => todayDraft[it.id]?.qty === roundQty(it.defaultQty));

  const zeroBtn = el('button', `chip-btn${isAllZero ? ' is-active' : ''}`, t('quickZero'));
  zeroBtn.type = 'button';
  zeroBtn.addEventListener('click', () => {
    for (const d of Object.values(todayDraft)) d.qty = 0;
    renderToday();
  });

  const usualSum = roundQty(state.items.reduce((s, it) => s + Number(it.defaultQty || 0), 0));
  const usualLabel = `${t('quickUsual')} (${formatQty(usualSum)})`;
  const usualBtn = el('button', `chip-btn${isAllUsual ? ' is-active' : ''}`, usualLabel);
  usualBtn.type = 'button';
  usualBtn.addEventListener('click', () => {
    for (const it of state.items) {
      if (todayDraft[it.id]) todayDraft[it.id].qty = roundQty(it.defaultQty);
    }
    renderToday();
  });

  const extraBtn = el('button', 'chip-btn', t('quickExtra'));
  extraBtn.type = 'button';
  extraBtn.addEventListener('click', () => {
    const firstId = state.items[0]?.id;
    if (firstId && todayDraft[firstId]) {
      todayDraft[firstId].qty = Math.min(99, roundQty(todayDraft[firstId].qty + 1));
    }
    renderToday();
  });

  chips.append(zeroBtn, usualBtn, extraBtn);
}

function renderCalendar() {
  const grid = document.getElementById('calendarGrid');
  grid.replaceChildren();

  const firstDay = new Date(viewYear, viewMonth, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const mKey = monthKeyFromYM(viewYear, viewMonth);

  for (let i = 0; i < firstDay; i++) {
    grid.appendChild(el('div', 'cal-empty'));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = `${mKey}-${String(day).padStart(2, '0')}`;
    const entry = state.entries[key];
    const totals = entryTotals(entry);
    const isToday = key === todayKey;
    const isFuture = key > todayKey;

    let stateClass = 'state-empty';
    let qtyText = '–';
    if (entry) {
      if (totals.qty > 0) {
        stateClass = 'state-milk';
        qtyText = formatQty(totals.qty);
      } else {
        stateClass = 'state-zero';
        qtyText = '0';
      }
    }

    const btn = el(
      'button',
      `cal-day ${stateClass}${isToday ? ' is-today' : ''}${isFuture && !entry ? ' is-future' : ''}`
    );
    btn.type = 'button';
    btn.setAttribute(
      'aria-label',
      `${formatReadableDate(key)}: ${entry ? `${formatQty(totals.qty)} ${t('packets')}, ${formatINR(totals.amount)}` : t('notSaved')}`
    );

    btn.appendChild(el('span', 'day-num', String(day)));
    btn.appendChild(el('span', 'day-qty', qtyText));

    if (entry && (totals.hasNote || totals.hasRateDiff)) {
      btn.appendChild(el('span', 'cal-marker'));
    }

    btn.addEventListener('click', () => openDayDialog(key));
    grid.appendChild(btn);
  }
}

function renderAll() {
  applyStaticLabels();
  renderSummary();
  renderToday();
  renderCalendar();
}

/* ---------- Save Entry Helper ---------- */

function commitEntry(dateKey, draftObj, note) {
  const counts = {};
  for (const [itemId, d] of Object.entries(draftObj)) {
    const item = state.items.find((it) => it.id === itemId);
    counts[itemId] = {
      qty: Math.max(0, roundQty(d.qty)),
      price: Math.max(0, roundMoney(d.price)),
      name: item ? item.name : d.name || itemId,
      unit: item ? item.unit : d.unit || 'pkt',
    };
  }
  state.entries[dateKey] = {
    counts,
    note: (note || '').trim().slice(0, 80),
    updatedAt: Date.now(),
  };
  saveState();
}

/* ---------- Edit Day Dialog ---------- */

function openDayDialog(dateKey) {
  editingDateKey = dateKey;
  dayDraft = buildDraftForDate(dateKey);

  const sub = dateKey === todayKey
    ? `${t('today')} • ${formatReadableDate(dateKey)}`
    : formatReadableDate(dateKey);
  document.getElementById('dayDialogSubtitle').textContent = sub;

  const existing = state.entries[dateKey];
  document.getElementById('dayNoteInput').value = existing?.note || '';
  document.getElementById('clearDayBtn').hidden = !existing;

  renderDayDialogItems();

  // Auto-open rate details if any item has a rate different from current default
  const hasDiff = Object.entries(dayDraft).some(([id, d]) => {
    const it = state.items.find((x) => x.id === id);
    return it && roundMoney(it.price) !== roundMoney(d.price);
  });
  document.getElementById('dayRateDetails').open = hasDiff;

  document.getElementById('dayDialog').showModal();
}

function renderDayDialogItems() {
  const container = document.getElementById('dayItemsContainer');
  const overrideList = document.getElementById('dayRateOverrides');
  container.replaceChildren();
  overrideList.replaceChildren();

  for (const itemId of Object.keys(dayDraft)) {
    const d = dayDraft[itemId];
    const meta = getItemMeta(itemId, d);

    container.appendChild(buildStepperRow(itemId, d, () => {}));

    const rateRow = el('label', 'rate-override-row');
    rateRow.appendChild(el('span', 'field-label', `${meta.name} (${t('ratePer')} ${meta.unit})`));
    const rateInput = el('input', 'text-input');
    rateInput.type = 'number';
    rateInput.inputMode = 'decimal';
    rateInput.min = '0';
    rateInput.step = '0.5';
    rateInput.value = String(d.price);
    rateInput.addEventListener('input', () => {
      const v = parseFloat(rateInput.value);
      d.price = Number.isFinite(v) && v >= 0 ? roundMoney(v) : 0;
      renderDayDialogItemsOnlyMeta();
    });
    rateRow.appendChild(rateInput);
    overrideList.appendChild(rateRow);
  }
}

function renderDayDialogItemsOnlyMeta() {
  const container = document.getElementById('dayItemsContainer');
  const ids = Object.keys(dayDraft);
  Array.from(container.children).forEach((row, idx) => {
    const id = ids[idx];
    if (!id) return;
    const d = dayDraft[id];
    const meta = getItemMeta(id, d);
    const metaEl = row.querySelector('.item-meta');
    if (metaEl) {
      metaEl.textContent = `${formatINR(d.price)} / ${meta.unit} • ${formatINR(roundMoney(d.qty * d.price))}`;
    }
  });
}

/* ---------- Bill & Share Dialog ---------- */

function buildShareMessage(summary) {
  const monthName = `${t('months')[viewMonth]} ${viewYear}`;
  const header = state.vendorName
    ? `🥛 ${t('milkBillHeader')} — ${state.vendorName} (${monthName})`
    : `🥛 ${t('milkBillHeader')} (${monthName})`;

  const lines = [header, ''];
  if (summary.tiers.length === 0) {
    lines.push(t('noEntriesYet'));
  } else {
    for (const tier of summary.tiers) {
      const rangeStr = summary.tiers.length > 1 ? ` [${formatDayRanges(tier.days)}]` : '';
      lines.push(
        `• ${tier.name}${rangeStr}: ${formatQty(tier.qty)} ${tier.unit} × ${formatINR(tier.price)} = ${formatINR(tier.amount)}`
      );
    }
    lines.push('');
    lines.push(`${t('totalPacketsWord')}: ${formatQty(summary.totalPackets)} (${summary.milkDays} ${t('days')}, ${summary.skippedDays} ${t('skippedWord')})`);
    lines.push(`${t('totalBillWord')}: ${formatINR(summary.totalAmount)}`);
    lines.push(summary.isPaid ? t('statusPaid') : t('statusPending'));
  }
  return lines.join('\n');
}

function renderBillDialog() {
  const summary = getMonthSummary(viewYear, viewMonth);
  const monthTitle = `${t('months')[viewMonth]} ${viewYear}`;
  document.getElementById('billDialogSubtitle').textContent = state.vendorName
    ? `${state.vendorName} • ${monthTitle}`
    : monthTitle;

  const receipt = document.getElementById('billReceipt');
  receipt.replaceChildren();

  if (summary.tiers.length === 0) {
    receipt.appendChild(el('p', 'helper-text', t('noEntriesYet')));
  } else {
    for (const tier of summary.tiers) {
      const row = el('div', 'receipt-row');
      const left = el('div');
      left.appendChild(el('div', '', `${tier.name} • ${formatQty(tier.qty)} ${tier.unit} × ${formatINR(tier.price)}`));
      if (summary.tiers.length > 1 || summary.skippedDays > 0) {
        left.appendChild(el('div', 'receipt-sub', `${t('days')}: ${formatDayRanges(tier.days)}`));
      }
      row.append(left, el('strong', '', formatINR(tier.amount)));
      receipt.appendChild(row);
    }

    receipt.appendChild(el('hr', 'receipt-divider'));

    const totalRow = el('div', 'receipt-row receipt-total');
    totalRow.append(el('span', '', t('totalLabel')), el('strong', '', formatINR(summary.totalAmount)));
    receipt.appendChild(totalRow);
  }

  const metaGrid = el('div', 'receipt-meta-grid');
  const addMeta = (val, label) => {
    const cell = el('div', 'receipt-meta-cell');
    cell.append(el('strong', '', String(val)), el('span', '', label));
    metaGrid.appendChild(cell);
  };
  addMeta(summary.milkDays, t('milkDays'));
  addMeta(summary.skippedDays, t('skippedDays'));
  addMeta(summary.unmarkedDays, t('unmarkedDays'));
  receipt.appendChild(metaGrid);

  const billPaidBtn = document.getElementById('billPaidToggleBtn');
  billPaidBtn.textContent = summary.isPaid ? t('paidBadge') : t('markPaid');
}

function toggleMonthPaid() {
  const mKey = monthKeyFromYM(viewYear, viewMonth);
  if (state.paidMonths[mKey]?.paid) {
    delete state.paidMonths[mKey];
    showToast(t('toastUnpaid'));
  } else {
    state.paidMonths[mKey] = { paid: true, paidAt: Date.now() };
    showToast(t('toastPaid'));
  }
  saveState();
  renderSummary();
  if (document.getElementById('billDialog').open) {
    renderBillDialog();
  }
}

function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

function exportMonthCsv() {
  const mKey = monthKeyFromYM(viewYear, viewMonth);
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const rows = [['Date', 'Item', 'Quantity', 'Unit', 'Rate (INR)', 'Amount (INR)', 'Note']];

  for (let day = 1; day <= daysInMonth; day++) {
    const key = `${mKey}-${String(day).padStart(2, '0')}`;
    const entry = state.entries[key];
    if (!entry) continue;
    for (const [itemId, c] of Object.entries(entry.counts || {})) {
      const meta = getItemMeta(itemId, c);
      const qty = roundQty(c.qty || 0);
      const price = roundMoney(c.price || 0);
      rows.push([
        key,
        meta.rawName,
        formatQty(qty),
        meta.unit,
        price,
        roundMoney(qty * price),
        entry.note || '',
      ]);
    }
  }

  const csv = '\uFEFF' + rows.map((r) => r.map(csvCell).join(',')).join('\n');
  downloadBlob(csv, 'text/csv;charset=utf-8', `doodh-diary-${mKey}.csv`);
  showToast(t('toastCsvExported'));
}

function downloadBlob(content, type, filename) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Settings Dialog ---------- */

function openSettingsDialog() {
  settingsDraftItems = state.items.map((it) => ({ ...it }));
  settingsDraftStep = state.step;
  settingsDraftLang = state.lang;
  document.getElementById('vendorNameInput').value = state.vendorName;
  renderSettingsItems();
  updateSettingsSegmented();
  document.getElementById('settingsDialog').showModal();
}

function renderSettingsItems() {
  const list = document.getElementById('settingsItemsList');
  list.replaceChildren();

  settingsDraftItems.forEach((item, idx) => {
    const card = el('div', 'settings-item-card');

    const top = el('div', 'settings-item-top');
    const nameInput = el('input', 'text-input');
    nameInput.type = 'text';
    nameInput.maxLength = 28;
    nameInput.value = item.name;
    nameInput.placeholder = t('nameLabel');
    nameInput.setAttribute('aria-label', t('nameLabel'));
    nameInput.addEventListener('input', () => {
      item.name = nameInput.value;
    });
    top.appendChild(nameInput);

    if (settingsDraftItems.length > 1) {
      const rmBtn = el('button', 'remove-item-btn', '✕');
      rmBtn.type = 'button';
      rmBtn.setAttribute('aria-label', 'Remove');
      rmBtn.addEventListener('click', () => {
        if (confirm(t('confirmRemoveItem'))) {
          settingsDraftItems.splice(idx, 1);
          renderSettingsItems();
        }
      });
      top.appendChild(rmBtn);
    }

    const grid = el('div', 'settings-item-grid');

    const makeField = (label, type, value, inputMode, onVal) => {
      const f = el('label', 'field');
      f.appendChild(el('span', 'field-label', label));
      const inp = el('input', 'text-input');
      inp.type = type;
      if (inputMode) inp.inputMode = inputMode;
      if (type === 'number') {
        inp.min = '0';
        inp.step = '0.5';
      }
      inp.value = String(value);
      inp.addEventListener('input', () => onVal(inp.value));
      f.appendChild(inp);
      return f;
    };

    grid.append(
      makeField(t('priceLabel'), 'number', item.price, 'decimal', (v) => {
        item.price = Math.max(0, roundMoney(parseFloat(v) || 0));
      }),
      makeField(t('usualLabel'), 'number', item.defaultQty, 'decimal', (v) => {
        item.defaultQty = Math.max(0, roundQty(parseFloat(v) || 0));
      }),
      makeField(t('unitLabel'), 'text', item.unit, null, (v) => {
        item.unit = v.slice(0, 10);
      })
    );

    card.append(top, grid);
    list.appendChild(card);
  });

  document.getElementById('addMilkTypeBtn').hidden = settingsDraftItems.length >= 5;
}

function updateSettingsSegmented() {
  document.querySelectorAll('[data-step]').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.step) === settingsDraftStep);
  });
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === settingsDraftLang);
  });
}

function saveSettings() {
  state.items = settingsDraftItems.map((it, idx) => ({
    id: it.id || `item_${Date.now()}_${idx}`,
    name: it.name.trim() || 'Milk',
    price: Math.max(0, roundMoney(Number(it.price) || 0)),
    defaultQty: Math.max(0, roundQty(Number(it.defaultQty) || 0)),
    unit: it.unit.trim() || 'pkt',
  }));
  state.step = settingsDraftStep;
  state.lang = settingsDraftLang;
  state.vendorName = document.getElementById('vendorNameInput').value.trim().slice(0, 40);

  saveState();
  // Refresh todayDraft for unsaved today (and keep existing saved prices untouched!)
  todayDraft = buildDraftForDate(todayKey);
  document.getElementById('settingsDialog').close();
  renderAll();
  showToast(t('toastSettingsSaved'));
}

/* ---------- Dialog Light Dismiss Helper ---------- */

function setupDialogLightDismiss(dialog) {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
}

/* ---------- Event Wiring ---------- */

function bindEvents() {
  // Language quick toggle
  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'hi' : 'en';
    saveState();
    renderAll();
  });

  // Settings
  document.getElementById('openSettingsBtn').addEventListener('click', openSettingsDialog);
  document.getElementById('saveSettingsBtn').addEventListener('click', saveSettings);
  document.getElementById('addMilkTypeBtn').addEventListener('click', () => {
    settingsDraftItems.push({
      id: `milk_${Date.now()}`,
      name: t('newItemName'),
      price: 28,
      defaultQty: 1,
      unit: t('defaultUnit'),
    });
    renderSettingsItems();
  });

  document.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      settingsDraftStep = Number(btn.dataset.step) === 0.5 ? 0.5 : 1;
      updateSettingsSegmented();
    });
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      settingsDraftLang = btn.dataset.lang === 'hi' ? 'hi' : 'en';
      updateSettingsSegmented();
    });
  });

  // Backup / Restore / Reset
  document.getElementById('exportBackupBtn').addEventListener('click', () => {
    const data = JSON.stringify(state, null, 2);
    downloadBlob(data, 'application/json', `doodh-diary-backup-${todayKey}.json`);
    showToast(t('toastBackupSaved'));
  });

  document.getElementById('importBackupInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !parsed.entries) {
        throw new Error('bad format');
      }
      state = sanitizeState(parsed);
      saveState();
      todayDraft = buildDraftForDate(todayKey);
      document.getElementById('settingsDialog').close();
      renderAll();
      showToast(t('toastBackupRestored'));
    } catch {
      showToast(t('toastBackupError'));
    } finally {
      e.target.value = '';
    }
  });

  document.getElementById('resetAllBtn').addEventListener('click', () => {
    if (!confirm(t('confirmReset'))) return;
    state = defaultState();
    saveState();
    todayDraft = buildDraftForDate(todayKey);
    document.getElementById('settingsDialog').close();
    renderAll();
    showToast(t('toastReset'));
  });

  // Month nav
  document.getElementById('prevMonthBtn').addEventListener('click', () => {
    viewMonth--;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear--;
    }
    renderSummary();
    renderCalendar();
  });

  document.getElementById('nextMonthBtn').addEventListener('click', () => {
    viewMonth++;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear++;
    }
    renderSummary();
    renderCalendar();
  });

  document.getElementById('jumpTodayBtn').addEventListener('click', () => {
    const d = new Date();
    viewYear = d.getFullYear();
    viewMonth = d.getMonth();
    renderSummary();
    renderCalendar();
  });

  // Today Save
  document.getElementById('saveTodayBtn').addEventListener('click', () => {
    const alreadySaved = Boolean(state.entries[todayKey]);
    const existingNote = state.entries[todayKey]?.note || '';
    commitEntry(todayKey, todayDraft, existingNote);
    renderSummary();
    renderToday();
    renderCalendar();
    showToast(alreadySaved ? t('toastUpdated') : t('toastSaved'));
  });

  // Bill & Paid
  document.getElementById('openBillBtn').addEventListener('click', () => {
    renderBillDialog();
    document.getElementById('billDialog').showModal();
  });
  document.getElementById('togglePaidBtn').addEventListener('click', toggleMonthPaid);
  document.getElementById('billPaidToggleBtn').addEventListener('click', toggleMonthPaid);

  document.getElementById('whatsappShareBtn').addEventListener('click', () => {
    const summary = getMonthSummary(viewYear, viewMonth);
    const msg = buildShareMessage(summary);
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('copyBillBtn').addEventListener('click', async () => {
    const summary = getMonthSummary(viewYear, viewMonth);
    const msg = buildShareMessage(summary);
    try {
      await navigator.clipboard.writeText(msg);
      showToast(t('toastCopied'));
    } catch {
      // Fallback for older webviews
      const ta = document.createElement('textarea');
      ta.value = msg;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      showToast(ok ? t('toastCopied') : t('toastCopyFail'));
    }
  });

  document.getElementById('exportCsvBtn').addEventListener('click', exportMonthCsv);

  // Day Edit Form
  document.getElementById('dayForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!editingDateKey) return;
    const note = document.getElementById('dayNoteInput').value;
    commitEntry(editingDateKey, dayDraft, note);
    if (editingDateKey === todayKey) {
      todayDraft = buildDraftForDate(todayKey);
    }
    document.getElementById('dayDialog').close();
    renderSummary();
    renderToday();
    renderCalendar();
    showToast(t('toastSaved'));
  });

  document.getElementById('clearDayBtn').addEventListener('click', () => {
    if (!editingDateKey) return;
    delete state.entries[editingDateKey];
    saveState();
    if (editingDateKey === todayKey) {
      todayDraft = buildDraftForDate(todayKey);
    }
    document.getElementById('dayDialog').close();
    renderSummary();
    renderToday();
    renderCalendar();
    showToast(t('toastCleared'));
  });

  // Close buttons & backdrop dismiss
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).close();
    });
  });

  ['dayDialog', 'billDialog', 'settingsDialog'].forEach((id) => {
    setupDialogLightDismiss(document.getElementById(id));
  });

  // PWA install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('installAppBtn').hidden = false;
  });

  document.getElementById('installAppBtn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('installAppBtn').hidden = true;
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    document.getElementById('installAppBtn').hidden = true;
  });

  // Offline indicator
  const updateOnline = () => {
    document.getElementById('offlineBadge').hidden = navigator.onLine;
  };
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);
  updateOnline();

  // Refresh if returning to tab on a new day
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      const fresh = toLocalDateKey(new Date());
      if (fresh !== todayKey) {
        todayKey = fresh;
        todayDraft = buildDraftForDate(todayKey);
        renderAll();
      }
    }
  });
}

/* ---------- Service Worker Registration ---------- */

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent failure in restricted preview contexts
      });
    });
  }
}

/* ---------- Init ---------- */

bindEvents();
renderAll();
registerServiceWorker();
