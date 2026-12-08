const CURRENCIES = [
  { code: 'UZS', name: 'Oʻzbek soʻmi', country: 'Oʻzbekiston', flag: '🇺🇿', region: 'CIS', priority: true, fallbackRate: 12850.00 },
  { code: 'USD', name: 'AQSH dollari', country: 'AQSH', flag: '🇺🇸', region: 'MAJOR', priority: true, fallbackRate: 1.00 },
  { code: 'RUB', name: 'Rossiya rubli', country: 'Rossiya', flag: '🇷🇺', region: 'CIS', priority: true, fallbackRate: 96.50 },
  { code: 'KZT', name: 'Qozogʻiston tengesi', country: 'Qozogʻiston', flag: '🇰🇿', region: 'CIS', priority: true, fallbackRate: 495.00 },
  { code: 'KGS', name: 'Qirgʻiz soʻmi', country: 'Qirgʻiziston', flag: '🇰🇬', region: 'CIS', priority: true, fallbackRate: 86.80 },
  { code: 'AZN', name: 'Ozarbayjon manati', country: 'Ozarbayjon', flag: '🇦🇿', region: 'CIS', priority: true, fallbackRate: 1.70 },
  { code: 'TMT', name: 'Turkmaniston manati', country: 'Turkmaniston', flag: '🇹🇲', region: 'CIS', priority: true, fallbackRate: 3.50 },
  { code: 'EUR', name: 'Yevro', country: 'Yevropa Ittifoqi', flag: '🇪🇺', region: 'MAJOR', priority: true, fallbackRate: 0.92 },

  { code: 'TJS', name: 'Tojikiston somonisi', country: 'Tojikiston', flag: '🇹🇯', region: 'CIS', fallbackRate: 10.65 },
  { code: 'BYN', name: 'Belarus rubli', country: 'Belarus', flag: '🇧🇾', region: 'CIS', fallbackRate: 3.28 },
  { code: 'AMD', name: 'Armaniston drami', country: 'Armaniston', flag: '🇦🇲', region: 'CIS', fallbackRate: 388.00 },
  { code: 'GEL', name: 'Gruziya larisi', country: 'Gruziya', flag: '🇬🇪', region: 'CIS', fallbackRate: 2.72 },
  { code: 'MDL', name: 'Moldova leyi', country: 'Moldova', flag: '🇲🇩', region: 'CIS', fallbackRate: 17.90 },
  { code: 'UAH', name: 'Ukraina grivnasi', country: 'Ukraina', flag: '🇺🇦', region: 'CIS', fallbackRate: 41.30 },
  { code: 'AFN', name: 'Afgʻoniston afgʻonisi', country: 'Afgʻoniston', flag: '🇦🇫', region: 'ASIA', fallbackRate: 68.50 },

  { code: 'GBP', name: 'Britaniya funti', country: 'Buyuk Britaniya', flag: '🇬🇧', region: 'MAJOR', fallbackRate: 0.78 },
  { code: 'JPY', name: 'Yaponiya iyenasi', country: 'Yaponiya', flag: '🇯🇵', region: 'MAJOR', fallbackRate: 152.40 },
  { code: 'CNY', name: 'Xitoy yuani', country: 'Xitoy', flag: '🇨🇳', region: 'MAJOR', fallbackRate: 7.24 },
  { code: 'CHF', name: 'Shveytsariya franki', country: 'Shveytsariya', flag: '🇨🇭', region: 'MAJOR', fallbackRate: 0.88 },
  { code: 'CAD', name: 'Kanada dollari', country: 'Kanada', flag: '🇨🇦', region: 'MAJOR', fallbackRate: 1.39 },
  { code: 'AUD', name: 'Avstraliya dollari', country: 'Avstraliya', flag: '🇦🇺', region: 'MAJOR', fallbackRate: 1.52 },
  { code: 'NZD', name: 'Yangi Zelandiya dollari', country: 'Yangi Zelandiya', flag: '🇳🇿', region: 'MAJOR', fallbackRate: 1.67 },

  { code: 'TRY', name: 'Turkiya lirasi', country: 'Turkiya', flag: '🇹🇷', region: 'MENA', fallbackRate: 34.40 },
  { code: 'AED', name: 'BAA dirhami', country: 'Birlashgan Arab Amirliklari', flag: '🇦🇪', region: 'MENA', fallbackRate: 3.6725 },
  { code: 'SAR', name: 'Saudiya riyoli', country: 'Saudiya Arabistoni', flag: '🇸🇦', region: 'MENA', fallbackRate: 3.75 },
  { code: 'QAR', name: 'Qatar riyoli', country: 'Qatar', flag: '🇶🇦', region: 'MENA', fallbackRate: 3.64 },
  { code: 'KWD', name: 'Quvayt dinori', country: 'Quvayt', flag: '🇰🇼', region: 'MENA', fallbackRate: 0.307 },
  { code: 'BHD', name: 'Bahrayn dinori', country: 'Bahrayn', flag: '🇧🇭', region: 'MENA', fallbackRate: 0.376 },
  { code: 'OMR', name: 'Ummon riyoli', country: 'Ummon', flag: '🇴🇲', region: 'MENA', fallbackRate: 0.385 },
  { code: 'ILS', name: 'Isroil shekeli', country: 'Isroil', flag: '🇮🇱', region: 'MENA', fallbackRate: 3.72 },
  { code: 'EGP', name: 'Misr funti', country: 'Misr', flag: '🇪🇬', region: 'MENA', fallbackRate: 49.20 },
  { code: 'JOD', name: 'Iordaniya dinori', country: 'Iordaniya', flag: '🇯🇴', region: 'MENA', fallbackRate: 0.709 },

  { code: 'PLN', name: 'Polsha zlotiysi', country: 'Polsha', flag: '🇵🇱', region: 'EUROPE', fallbackRate: 4.02 },
  { code: 'SEK', name: 'Shvetsiya kronasi', country: 'Shvetsiya', flag: '🇸🇪', region: 'EUROPE', fallbackRate: 10.75 },
  { code: 'NOK', name: 'Norvegiya kronasi', country: 'Norvegiya', flag: '🇳🇴', region: 'EUROPE', fallbackRate: 11.05 },
  { code: 'DKK', name: 'Daniya kronasi', country: 'Daniya', flag: '🇩🇰', region: 'EUROPE', fallbackRate: 6.88 },
  { code: 'CZK', name: 'Chexiya kronasi', country: 'Chexiya', flag: '🇨🇿', region: 'EUROPE', fallbackRate: 23.40 },
  { code: 'HUF', name: 'Vengriya forinti', country: 'Vengriya', flag: '🇭🇺', region: 'EUROPE', fallbackRate: 376.00 },
  { code: 'RON', name: 'Ruminiya leyi', country: 'Ruminiya', flag: '🇷🇴', region: 'EUROPE', fallbackRate: 4.59 },
  { code: 'BGN', name: 'Bolgariya levi', country: 'Bolgariya', flag: '🇧🇬', region: 'EUROPE', fallbackRate: 1.80 },
  { code: 'RSD', name: 'Serbiya dinori', country: 'Serbiya', flag: '🇷🇸', region: 'EUROPE', fallbackRate: 108.10 },
  { code: 'ISK', name: 'Islandiya kronasi', country: 'Islandiya', flag: '🇮🇸', region: 'EUROPE', fallbackRate: 137.50 },

  { code: 'KRW', name: 'Janubiy Koreya voni', country: 'Janubiy Koreya', flag: '🇰🇷', region: 'ASIA', fallbackRate: 1385.00 },
  { code: 'INR', name: 'Hindiston rupiyasi', country: 'Hindiston', flag: '🇮🇳', region: 'ASIA', fallbackRate: 84.40 },
  { code: 'PKR', name: 'Pokiston rupiyasi', country: 'Pokiston', flag: '🇵🇰', region: 'ASIA', fallbackRate: 277.80 },
  { code: 'SGD', name: 'Singapur dollari', country: 'Singapur', flag: '🇸🇬', region: 'ASIA', fallbackRate: 1.33 },
  { code: 'HKD', name: 'Gonkong dollari', country: 'Gonkong', flag: '🇭🇰', region: 'ASIA', fallbackRate: 7.77 },
  { code: 'MYR', name: 'Malayziya ringgiti', country: 'Malayziya', flag: '🇲🇾', region: 'ASIA', fallbackRate: 4.38 },
  { code: 'THB', name: 'Tailand bati', country: 'Tailand', flag: '🇹🇭', region: 'ASIA', fallbackRate: 34.10 },
  { code: 'IDR', name: 'Indoneziya rupiyasi', country: 'Indoneziya', flag: '🇮🇩', region: 'ASIA', fallbackRate: 15720.00 },
  { code: 'VND', name: 'Vyetnam dongi', country: 'Vyetnam', flag: '🇻🇳', region: 'ASIA', fallbackRate: 25350.00 },
  { code: 'PHP', name: 'Filippin pesosi', country: 'Filippin', flag: '🇵🇭', region: 'ASIA', fallbackRate: 58.60 },
  { code: 'TWD', name: 'Tayvan dollari', country: 'Tayvan', flag: '🇹🇼', region: 'ASIA', fallbackRate: 32.15 },
  { code: 'BDT', name: 'Bangladesh takasi', country: 'Bangladesh', flag: '🇧🇩', region: 'ASIA', fallbackRate: 119.50 },
  { code: 'MNT', name: 'Moʻgʻuliston tugriki', country: 'Moʻgʻuliston', flag: '🇲🇳', region: 'ASIA', fallbackRate: 3410.00 },

  { code: 'BRL', name: 'Braziliya reali', country: 'Braziliya', flag: '🇧🇷', region: 'AMERICAS', fallbackRate: 5.75 },
  { code: 'MXN', name: 'Meksika pesosi', country: 'Meksika', flag: '🇲🇽', region: 'AMERICAS', fallbackRate: 20.15 },
  { code: 'ARS', name: 'Argentina pesosi', country: 'Argentina', flag: '🇦🇷', region: 'AMERICAS', fallbackRate: 995.00 },
  { code: 'CLP', name: 'Chili pesosi', country: 'Chili', flag: '🇨🇱', region: 'AMERICAS', fallbackRate: 965.00 },
  { code: 'COP', name: 'Kolumbiya pesosi', country: 'Kolumbiya', flag: '🇨🇴', region: 'AMERICAS', fallbackRate: 4380.00 },
  { code: 'ZAR', name: 'Janubiy Afrika rendi', country: 'Janubiy Afrika', flag: '🇿🇦', region: 'AMERICAS', fallbackRate: 17.85 },
  { code: 'NGN', name: 'Nigeriya nayrasi', country: 'Nigeriya', flag: '🇳🇬', region: 'AMERICAS', fallbackRate: 1650.00 }
];

let rates = {};
CURRENCIES.forEach(c => rates[c.code] = c.fallbackRate);

let fromCurrency = 'USD';
let toCurrency = 'UZS';
let activeSide = 'from';
let modalTarget = 'from';
let historyItems = JSON.parse(localStorage.getItem('fx_pulse_history') || '[]');

function initTheme() {
  const savedTheme = localStorage.getItem('fx_pulse_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    document.getElementById('themeLabel').textContent = 'Kun';
  } else {
    document.documentElement.classList.remove('dark');
    document.getElementById('themeLabel').textContent = 'Tun';
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('fx_pulse_theme', isDark ? 'dark' : 'light');
  document.getElementById('themeLabel').textContent = isDark ? 'Kun' : 'Tun';
  renderSparkline();
}

async function fetchLiveRates(manual = false) {
  const icon = document.getElementById('refreshIcon');
  const statusText = document.getElementById('rateStatusText');
  if (manual) icon.classList.add('animate-spin');

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    if (data && data.rates) {
      CURRENCIES.forEach(c => {
        if (data.rates[c.code]) {
          rates[c.code] = data.rates[c.code];
        }
      });
      statusText.textContent = 'Jonli kurs';
    }
  } catch (e) {
    statusText.textContent = 'Bazaviy kurs';
  } finally {
    if (manual) {
      setTimeout(() => icon.classList.remove('animate-spin'), 450);
    }
    recalculate();
    renderCurrencyTable();
    renderSparkline();
  }
}

function parseCleanNumber(val) {
  if (!val) return 0;
  const cleaned = String(val).replace(/\s+/g, '').replace(/,/g, '.');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

function formatDisplayNumber(num, code) {
  if (num === 0) return '0';
  const zeroDecimal = ['UZS', 'JPY', 'KRW', 'IDR', 'VND', 'MNT', 'ARS', 'CLP', 'COP'].includes(code);
  if (zeroDecimal && Math.abs(num) >= 1) {
    return num.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(',', '.');
  }
  if (Math.abs(num) < 0.01) {
    return num.toFixed(6);
  }
  return num.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).replace(',', '.');
}

function adjustInputFontSize(inputEl, text) {
  const len = (text || '').length;
  inputEl.classList.remove('text-sm', 'text-base', 'text-lg', 'text-xl');
  if (len > 18) {
    inputEl.classList.add('text-sm');
  } else if (len > 13) {
    inputEl.classList.add('text-base');
  } else {
    inputEl.classList.add('text-lg', 'sm:text-xl');
  }
}

function handleAmountInput(side) {
  activeSide = side;
  recalculate();
}

function recalculate() {
  const fromInput = document.getElementById('fromAmount');
  const toInput = document.getElementById('toAmount');

  const fromRate = rates[fromCurrency] || 1;
  const toRate = rates[toCurrency] || 1;
  const conversionRate = toRate / fromRate;

  if (activeSide === 'from') {
    const amount = parseCleanNumber(fromInput.value);
    if (fromInput.value.trim() === '') {
      toInput.value = '';
    } else {
      toInput.value = formatDisplayNumber(amount * conversionRate, toCurrency);
    }
  } else {
    const targetAmount = parseCleanNumber(toInput.value);
    if (toInput.value.trim() === '') {
      fromInput.value = '';
    } else {
      fromInput.value = formatDisplayNumber(targetAmount / conversionRate, fromCurrency);
    }
  }

  adjustInputFontSize(fromInput, fromInput.value);
  adjustInputFontSize(toInput, toInput.value);
  updateRateLabels(conversionRate);
  renderCurrencyTable();
}

function updateRateLabels(conversionRate) {
  const inverseRate = conversionRate !== 0 ? (1 / conversionRate) : 0;
  document.getElementById('directRateDisplay').textContent =
    `1 ${fromCurrency} = ${formatDisplayNumber(conversionRate, toCurrency)} ${toCurrency}`;
  document.getElementById('inverseRateDisplay').textContent =
    `1 ${toCurrency} = ${formatDisplayNumber(inverseRate, fromCurrency)} ${fromCurrency}`;

  const baseAmt = parseCleanNumber(document.getElementById('fromAmount').value) || 1;
  document.getElementById('tableBaseBadge').textContent = `${baseAmt.toLocaleString('ru-RU')} ${fromCurrency}`;
}

function updateCurrencyUI() {
  const fromObj = CURRENCIES.find(c => c.code === fromCurrency);
  const toObj = CURRENCIES.find(c => c.code === toCurrency);

  document.getElementById('fromFlag').textContent = fromObj.flag;
  document.getElementById('fromCode').textContent = fromObj.code;
  document.getElementById('fromCurrencyName').textContent = fromObj.name;

  document.getElementById('toFlag').textContent = toObj.flag;
  document.getElementById('toCode').textContent = toObj.code;
  document.getElementById('toCurrencyName').textContent = toObj.name;

  document.getElementById('chartPairLabel').textContent = `${fromCurrency} / ${toCurrency}`;

  renderPriorityChips();
  recalculate();
  renderSparkline();
}

function swapCurrencies() {
  const temp = fromCurrency;
  fromCurrency = toCurrency;
  toCurrency = temp;

  const icon = document.getElementById('swapIcon');
  icon.style.transform = icon.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';

  activeSide = 'from';
  updateCurrencyUI();
}

function renderPriorityChips() {
  const container = document.getElementById('priorityChips');
  const priorities = CURRENCIES.filter(c => c.priority);
  const uzsRate = rates['UZS'] || 12850;

  container.innerHTML = priorities.map(c => {
    const isSelected = c.code === fromCurrency || c.code === toCurrency;
    const oneInUzs = c.code === 'UZS' ? 1 : (uzsRate / (rates[c.code] || 1));
    const rateText = `1 ${c.code} = ${formatDisplayNumber(oneInUzs, 'UZS')} soʻm`;

    return `
      <button
        onclick="selectQuickCurrency('${c.code}')"
        class="flex flex-col items-center justify-center px-2.5 py-2 rounded-xl border text-center transition ${
          isSelected
            ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300'
            : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
        }"
      >
        <span class="text-lg leading-none mb-1">${c.flag}</span>
        <span class="text-[11px] font-semibold tabular-nums leading-tight">${rateText}</span>
      </button>
    `;
  }).join('');
}

function selectQuickCurrency(code) {
  if (code === toCurrency) {
    swapCurrencies();
  } else if (code !== fromCurrency) {
    toCurrency = code;
    updateCurrencyUI();
  }
}

function openCurrencyModal(target) {
  modalTarget = target;
  document.getElementById('modalTitle').textContent =
    target === 'from' ? 'Sotiladigan valyuta' : 'Olinadigan valyuta';
  document.getElementById('modalSearchInput').value = '';
  renderModalList();
  document.getElementById('currencyModal').classList.remove('hidden');
  setTimeout(() => document.getElementById('modalSearchInput').focus(), 50);
}

function closeCurrencyModal() {
  document.getElementById('currencyModal').classList.add('hidden');
}

function renderModalList() {
  const query = document.getElementById('modalSearchInput').value.toLowerCase().trim();
  const list = document.getElementById('modalCurrencyList');
  const currentSelected = modalTarget === 'from' ? fromCurrency : toCurrency;

  const filtered = CURRENCIES.filter(c =>
    c.code.toLowerCase().includes(query) ||
    c.name.toLowerCase().includes(query) ||
    c.country.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    list.innerHTML = `<div class="py-8 text-center text-xs text-slate-400">Topilmadi</div>`;
    return;
  }

  list.innerHTML = filtered.map(c => {
    const selected = c.code === currentSelected;
    return `
      <button
        onclick="chooseModalCurrency('${c.code}')"
        class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition ${
          selected
            ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300'
            : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-100'
        }"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-base shrink-0">${c.flag}</span>
          <div class="truncate">
            <div class="text-xs font-semibold flex items-center gap-1.5">
              <span>${c.code}</span>
              <span class="text-[11px] font-normal text-slate-400 dark:text-slate-500">• ${c.country}</span>
            </div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${c.name}</div>
          </div>
        </div>
        ${selected ? '<span class="text-[11px] font-semibold text-blue-600 dark:text-blue-400">✓</span>' : ''}
      </button>
    `;
  }).join('');
}

function chooseModalCurrency(code) {
  if (modalTarget === 'from') {
    if (code === toCurrency) toCurrency = fromCurrency;
    fromCurrency = code;
  } else {
    if (code === fromCurrency) fromCurrency = toCurrency;
    toCurrency = code;
  }
  closeCurrencyModal();
  updateCurrencyUI();
}

function renderCurrencyTable() {
  const search = document.getElementById('tableSearchInput').value.toLowerCase().trim();
  const region = document.getElementById('regionFilter').value;
  const tbody = document.getElementById('currencyTableBody');

  const baseAmount = parseCleanNumber(document.getElementById('fromAmount').value) || 1;
  const fromRate = rates[fromCurrency] || 1;

  const filtered = CURRENCIES.filter(c => {
    const matchesRegion = region === 'ALL' || c.region === region;
    const matchesQuery =
      c.code.toLowerCase().includes(search) ||
      c.name.toLowerCase().includes(search) ||
      c.country.toLowerCase().includes(search);
    return matchesRegion && matchesQuery;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<div class="py-10 text-center text-xs text-slate-400">Topilmadi</div>`;
    return;
  }

  tbody.innerHTML = filtered.map(c => {
    const rate = (rates[c.code] || 1) / fromRate;
    const convertedVal = baseAmount * rate;
    const isTarget = c.code === toCurrency;

    return `
      <div
        onclick="selectTargetFromTable('${c.code}')"
        class="px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition ${
          isTarget
            ? 'bg-blue-50/70 dark:bg-blue-950/40'
            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
        }"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-base shrink-0">${c.flag}</span>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">${c.code}</span>
              <span class="text-[11px] text-slate-400 dark:text-slate-500 truncate">${c.country}</span>
            </div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${c.name}</div>
          </div>
        </div>
        <div class="text-right shrink-0 tabular-nums">
          <div class="text-xs font-semibold ${isTarget ? 'text-blue-600 dark:text-blue-400' : 'text-slate-800 dark:text-slate-100'}">
            ${formatDisplayNumber(convertedVal, c.code)}
          </div>
          <div class="text-[10px] text-slate-400 dark:text-slate-500">
            1 ${fromCurrency} = ${formatDisplayNumber(rate, c.code)}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function selectTargetFromTable(code) {
  if (code === fromCurrency) {
    swapCurrencies();
  } else {
    toCurrency = code;
    updateCurrencyUI();
  }
}

function renderSparkline() {
  const container = document.getElementById('sparklineContainer');
  const datesContainer = document.getElementById('chartDates');
  const badge = document.getElementById('chartTrendBadge');

  const fromRate = rates[fromCurrency] || 1;
  const toRate = rates[toCurrency] || 1;
  const currentRate = toRate / fromRate;

  const seed = (fromCurrency.charCodeAt(0) + toCurrency.charCodeAt(1)) % 17;
  const multipliers = [
    0.992 + (seed * 0.0004),
    0.995 - (seed * 0.0002),
    0.994 + (seed * 0.0003),
    0.998,
    0.996 + (seed * 0.0002),
    0.999,
    1.000
  ];

  const points = multipliers.map(m => currentRate * m);
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = (max - min) || (currentRate * 0.01);

  const width = 320;
  const height = 100;
  const padY = 12;

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = height - padY - ((val - min) / range) * (height - padY * 2);
    return { x, y };
  });

  const linePath = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  const pctChange = ((points[6] - points[0]) / points[0]) * 100;
  const isPositive = pctChange >= 0;

  badge.textContent = `${isPositive ? '+' : ''}${pctChange.toFixed(2)}%`;
  badge.className = isPositive
    ? 'px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 tabular-nums'
    : 'px-2 py-0.5 rounded-md text-[11px] font-medium bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 tabular-nums';

  const strokeColor = isPositive ? '#2563eb' : '#e11d48';

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="w-full h-full overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.22" />
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#sparkGrad)" />
      <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${coords[6].x}" cy="${coords[6].y}" r="3.5" fill="${strokeColor}" />
    </svg>
  `;

  const labels = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    labels.push(`${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  datesContainer.innerHTML = labels.map(l => `<span>${l}</span>`).join('');
}

function copyResult() {
  const fromVal = document.getElementById('fromAmount').value || '0';
  const toVal = document.getElementById('toAmount').value || '0';
  navigator.clipboard.writeText(`${fromVal} ${fromCurrency} = ${toVal} ${toCurrency}`);
  const btnText = document.getElementById('copyBtnText');
  btnText.textContent = '✓';
  setTimeout(() => { btnText.textContent = 'Nusxa'; }, 1200);
}

function saveToHistory() {
  const fromVal = document.getElementById('fromAmount').value || '0';
  const toVal = document.getElementById('toAmount').value || '0';
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  historyItems.unshift({ from: `${fromVal} ${fromCurrency}`, to: `${toVal} ${toCurrency}`, time: timeStr });
  if (historyItems.length > 15) historyItems.pop();
  localStorage.setItem('fx_pulse_history', JSON.stringify(historyItems));
  renderHistory();
}

function clearHistory() {
  historyItems = [];
  localStorage.removeItem('fx_pulse_history');
  renderHistory();
}

function renderHistory() {
  const container = document.getElementById('historyList');
  if (historyItems.length === 0) {
    container.innerHTML = `<div class="py-6 text-center text-[11px] text-slate-400">Boʻsh</div>`;
    return;
  }
  container.innerHTML = historyItems.map(item => `
    <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 text-xs tabular-nums">
      <div class="truncate">
        <span class="font-medium text-slate-700 dark:text-slate-200">${item.from}</span>
        <span class="text-slate-400 mx-1">→</span>
        <span class="font-semibold text-blue-600 dark:text-blue-400">${item.to}</span>
      </div>
      <span class="text-[10px] text-slate-400 shrink-0 ml-2">${item.time}</span>
    </div>
  `).join('');
}

function sendFooterMessage(event) {
  event.preventDefault();
  const input = document.getElementById('footerMessageInput');
  const status = document.getElementById('footerStatus');
  const text = input.value.trim();
  if (!text) return;

  const subject = encodeURIComponent('Valyuta Konvertori — Xabar');
  const body = encodeURIComponent(text);
  window.location.href = `mailto:ebek3094@gmail.com?subject=${subject}&body=${body}`;

  status.textContent = 'Xabar Admin email manziliga yuborish uchun pochta ilovasiga tayyorlandi.';
  status.classList.remove('hidden');
  input.value = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCurrencyModal();
});

initTheme();
updateCurrencyUI();
renderHistory();
fetchLiveRates();
