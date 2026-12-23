/* =========================================================
   SOFIA · Admin aplikacija
   Demo prikaz: podaci u pregledaču (localStorage 'sofia_db', isti origin kao sajt).
   Server (window.SOFIA_ENV.api): podaci u bazi — prijava, api/?a=state, sync i poll.
   ========================================================= */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = (n, d = 2) => (Math.round((+n || 0) * 100) / 100).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }) + ' €';
const eur0 = n => eur(n, 0);
const num = n => (+n || 0).toLocaleString('de-DE');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const DAY = 864e5;
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const MON = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec'];
const MONL = ['Januar', 'Februar', 'Mart', 'April', 'Maj', 'Jun', 'Jul', 'Avgust', 'Septembar', 'Oktobar', 'Novembar', 'Decembar'];
const fDate = d => { d = new Date(d); return d.getDate() + '. ' + MON[d.getMonth()] + ' ' + d.getFullYear(); };
const fTime = d => { d = new Date(d); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const fRel = d => {
  const ms = Date.now() - new Date(d); const m = Math.round(ms / 6e4);
  if (m < 1) return 'upravo'; if (m < 60) return 'prije ' + m + ' min';
  const h = Math.round(m / 60); if (h < 24) return 'prije ' + h + ' h';
  const dd = Math.floor(ms / DAY); if (dd === 1) return 'juče'; if (dd < 7) return 'prije ' + dd + ' dana';
  return fDate(d);
};
const EASE = 'cubic-bezier(.2,.75,.15,1)';
const anim = (el, kf, o) => el && el.animate(kf, Object.assign({ duration: 600, easing: EASE, fill: 'both' }, o));
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Memorija je puna — smanjite slike proizvoda.', 'warn'); return false; } } };
const ENV = window.SOFIA_ENV || {}, API = ENV.api || null, SITE = ENV.site || '../site/';
const imgSrc = p => !p || !p.img ? '' : /^(data:|https?:|blob:)/.test(p.img) ? p.img : SITE + p.img;

const I = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>',
  box: '<svg viewBox="0 0 24 24"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>',
  bottle: '<svg viewBox="0 0 24 24"><path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3V2Z"/><path d="M8 12h8"/></svg>',
  coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.8 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.5-.6-3.1-1.6M12 6v2M12 16v2"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .6 3.2 2.4 3.5 5.2"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4ZM14 6l4 4"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><path d="M12 3 2 20h20L12 3ZM12 10v4M12 17v.01"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
  invoice: '<svg viewBox="0 0 24 24"><path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M4 20C4 11 10 5 20 4c-1 10-7 16-16 16Zm0 0 9-9"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8.5" cy="14.5" r=".6"/><circle cx="12" cy="14.5" r=".6"/><circle cx="15.5" cy="14.5" r=".6"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>'
};

/* =========================================================
   BAZA PODATAKA
   ========================================================= */
const ST = {
  order: { new: ['Nova', 'p-new'], conf: ['Potvrđena', 'p-conf'], ship: ['Poslata', 'p-ship'], done: ['Isporučena', 'p-done'], cancel: ['Otkazana', 'p-cancel'] },
  b2b: { new: ['Nova', 'p-new'], offer: ['Ponuda poslata', 'p-conf'], inv: ['Fakturisano', 'p-ship'], paid: ['Plaćeno', 'p-done'], done: ['Isporučeno', 'p-done'], rej: ['Odbijeno', 'p-cancel'] },
  inq: { new: ['Novo', 'p-new'], open: ['U toku', 'p-ship'], done: ['Riješeno', 'p-done'] },
  wd: { new: ['Novo', 'p-new'], recv: ['Roba primljena', 'p-ship'], refund: ['Novac vraćen', 'p-done'], rej: ['Odbijeno', 'p-cancel'] }
};
const pill = (set, s) => { const x = ST[set][s] || [s, 'p-gray']; return `<span class="pill ${x[1]}">${x[0]}</span>`; };
const INQ_TYPE = { t1: 'Pitanje o proizvodu', t2: 'Veleprodaja / prodavnica', t3: 'Hotel, restoran, kafić', t4: 'Firma / kancelarija', t5: 'Ostalo' };
const SECTOR = { retail: 'Maloprodaja', pharm: 'Apoteka', hotel: 'Hotel / apartmani', horeca: 'Restoran / kafić', office: 'Kancelarija / firma', clean: 'Servis za čišćenje', other: 'Ostalo' };
const CAT = { set: 'Setovi', kitchen: 'Kuhinja', bath: 'Kupatilo', glass: 'Staklo', floor: 'Podovi', dish: 'Posuđe', nero: 'Nero Sept' };
const EXP_CAT = { mkt: 'Marketing', fuel: 'Gorivo i prevoz', rent: 'Zakup prostora', pack: 'Ambalaža', fees: 'Bankarske provizije', other: 'Ostalo' };
const COST = { set: 9.4, kuhinja: 1.85, kupatilo: 1.95, staklo: 1.7, podovi: 2.15, 'sudovi-1l': 1.95, 'sudovi-05': 1.2, 'podovi-5l': 10.4, 'staklo-5l': 9.8, 'kupatilo-5l': 10.5, 'sudovi-5l': 8.6, 'nerosept-1l': 11.6, 'nerosept-5l': 51.5, 'nerolipo-1l': 12.4, 'nerolipo-5l': 50.2 };

let db = null;
function defaults() {
  const S = window.SOFIA_SHOP, T = window.SOFIA_I18N;
  const prods = (window.SOFIA_PRODUCTS || []).map((p, i) => Object.assign(JSON.parse(JSON.stringify(p)), { cost: COST[p.id] ?? +(p.price * .55).toFixed(2), min: null, active: true, order: i }));
  return {
    v: 1, demo: false, catalogV: (window.SOFIA_SHOP.catalogV || 1),
    products: prods,
    settings: {
      paused: false, lowStock: 20, siteLowFrom: 10, shippingPrice: S.freeShippingFrom ? S.shippingPrice : 4, freeShippingFrom: S.freeShippingFrom || 50, courierCost: 2.5, vat: 21,
      phone: S.phone, email: S.email, instagram: S.instagram, facebook: S.facebook, tiktok: S.tiktok,
      company: Object.assign({}, S.company),
      bar: { me: [T.me['bar.1'], T.me['bar.2'], T.me['bar.3']], en: [T.en['bar.1'], T.en['bar.2'], T.en['bar.3']], ru: [T.ru['bar.1'], T.ru['bar.2'], T.ru['bar.3']] },
      hours: { me: T.me['c.hoursv'], en: T.en['c.hoursv'], ru: T.ru['c.hoursv'] },
      pauseMsg: { me: T.me['pause.msg'], en: T.en['pause.msg'], ru: T.ru['pause.msg'] }
    },
    orders: [], b2b: [], inquiries: [], withdrawals: [], moves: [], expenses: [],
    imported: { orders: [], inq: [], b2b: [], wd: [] }, seen: Date.now()
  };
}
function save() { if (API) { syncNow(); return; } store.set('sofia_db', db); }

/* ---------- DEMO PODACI ---------- */
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function seedDemo() {
  const R = rnd(20261117);
  const pick = a => a[Math.floor(R() * a.length)];
  const names = ['Ana Vuković', 'Marko Đurović', 'Jelena Popović', 'Milica Radović', 'Nikola Bulatović', 'Ivana Kaluđerović', 'Stefan Lazović', 'Tamara Šćepanović', 'Dragana Perović', 'Luka Vujošević', 'Sanja Marković', 'Bojana Raičević', 'Vesna Mijušković', 'Jovana Knežević', 'Maja Đukanović', 'Danijela Bošković', 'Aleksandra Ivanović', 'Petar Jovanović', 'Marija Pavićević', 'Nina Kovačević', 'Olga Smirnova', 'Elena Petrova', 'Katarina Lalović', 'Sara Dedić', 'Emina Hodžić', 'Andrea Vučinić', 'Tijana Mugoša', 'Milena Bećir', 'Irina Volkova', 'Snežana Vlahović', 'Gordana Nikčević', 'Zorana Pejović'];
  const cities = [['Podgorica', 34], ['Bar', 16], ['Nikšić', 10], ['Budva', 10], ['Herceg Novi', 7], ['Kotor', 6], ['Tivat', 6], ['Ulcinj', 4], ['Cetinje', 3], ['Bijelo Polje', 2], ['Danilovgrad', 2]];
  const streets = ['Bulevar Džordža Vašingtona', 'Njegoševa', 'Ulica Slobode', 'Jovana Tomaševića', 'Mediteranska', 'Rista Stijovića', 'Vojvode Mašana Đurovića', 'Ivana Milutinovića', 'Bulevar revolucije', 'Hercegovačka', 'Moskovska', 'Kralja Nikole'];
  const wCity = () => { let t = cities.reduce((a, c) => a + c[1], 0) * R(); for (const c of cities) { if ((t -= c[1]) <= 0) return c[0]; } return 'Podgorica'; };
  const P = db.products; const byId = id => P.find(p => p.id === id);
  const weights = { set: 30, kuhinja: 20, kupatilo: 14, staklo: 10, podovi: 16, 'sudovi-1l': 18, 'sudovi-05': 7 };
  [['nerosept-1l', 5], ['nerolipo-1l', 2], ['podovi-5l', 2], ['sudovi-5l', 2]].forEach(([id, w]) => { if (byId(id)) weights[id] = w; });
  const wProd = () => { let t = Object.values(weights).reduce((a, b) => a + b, 0) * R(); for (const [id, w] of Object.entries(weights)) { if ((t -= w) <= 0) return id; } return 'set'; };
  const people = names.map(n => ({ name: n, phone: '06' + pick(['7', '8', '9']) + ' ' + Math.floor(100 + R() * 899) + ' ' + Math.floor(100 + R() * 899), city: wCity(), address: pick(streets) + ' ' + Math.floor(1 + R() * 90) }));
  const now = Date.now(); let seq = 1;
  const S = db.settings;
  for (let d = 119; d >= 0; d--) {
    const day = new Date(now - d * DAY); const wd = day.getDay();
    let lambda = 1.4 + (119 - d) / 119 * 3.4; if (wd === 0 || wd === 6) lambda *= 1.35;
    let n = 0; let L = Math.exp(-lambda), p = 1; do { n++; p *= R(); } while (p > L); n--;
    for (let k = 0; k < n; k++) {
      const who = R() < .35 ? pick(people) : { name: pick(names), phone: '06' + pick(['7', '8', '9']) + ' ' + Math.floor(100 + R() * 899) + ' ' + Math.floor(100 + R() * 899), city: wCity(), address: pick(streets) + ' ' + Math.floor(1 + R() * 90) };
      const items = {}; const lines = 1 + Math.floor(R() * R() * 4);
      for (let l = 0; l < lines; l++) { const id = wProd(); items[id] = (items[id] || 0) + (R() < .2 ? 2 : 1); }
      const its = Object.entries(items).map(([id, q]) => { const pp = byId(id); return { id, q, price: pp.price, name: pp.name.me, size: pp.size }; });
      const sub = its.reduce((a, i) => a + i.price * i.q, 0); const ship = sub >= S.freeShippingFrom ? 0 : S.shippingPrice;
      const date = new Date(day); date.setHours(8 + Math.floor(R() * 14), Math.floor(R() * 60));
      if (date.getTime() > now) date.setTime(now - Math.floor(R() * 3) * 36e5 - 6e5);
      let status = d > 6 ? 'done' : d > 3 ? (R() < .7 ? 'done' : 'ship') : d > 1 ? (R() < .5 ? 'ship' : 'conf') : d === 1 ? 'conf' : 'new';
      if (R() < .04 && d > 1) status = 'cancel';
      const no = 'SO-' + String(date.getFullYear()).slice(2) + String(date.getMonth() + 1).padStart(2, '0') + String(date.getDate()).padStart(2, '0') + '-' + String(1000 + seq++);
      db.orders.push({ no, date: date.toISOString(), customer: { name: who.name, phone: who.phone, address: who.address, city: who.city, email: '', note: R() < .1 ? 'Pozvati prije dostave' : '' }, items: its, subtotal: +sub.toFixed(2), shipping: ship, total: +(sub + ship).toFixed(2), pay: 'cod', status, source: 'demo', lang: R() < .12 ? 'ru' : R() < .1 ? 'en' : 'me', log: [{ t: date.toISOString(), s: 'Porudžbina primljena sa sajta' }] });
    }
  }
  // B2B
  const firms = [
    ['Hotel Azzurro d.o.o.', 'hotel', 'Budva', 'Milan Kažić', 'paid', 18], ['Apoteka Zdravlje Plus', 'pharm', 'Podgorica', 'Dr Jasna Raković', 'done', 40],
    ['Restoran Konoba Bajo', 'horeca', 'Bar', 'Bajo Lekić', 'inv', 9], ['Clean Pro Montenegro', 'clean', 'Podgorica', 'Igor Šoć', 'offer', 4], ['Market Sunce', 'retail', 'Nikšić', 'Vera Mićović', 'new', 0], ['Apartmani Plavi Horizont', 'hotel', 'Ulcinj', 'Arben Gjokaj', 'new', 0]];
  firms.forEach(([company, sector, city, person, status, ago], i) => {
    const items = status === 'new' && i === 5 ? [{ id: 'set', q: 10 }, { id: 'podovi', q: 12 }] : [{ id: 'kuhinja', q: 12 + i * 6 }, { id: 'kupatilo', q: 12 }, { id: 'podovi', q: 6 + i * 6 }, { id: 'sudovi-1l', q: 12 }];
    const date = new Date(now - (ago + 1) * DAY - Math.floor(R() * 8) * 36e5);
    db.b2b.push({ id: uid('B2B'), date: date.toISOString(), company, pib: '0' + Math.floor(2000000 + R() * 899999), pdv: R() < .6 ? '30/31-' + Math.floor(10000 + R() * 89999) + '-' + Math.floor(1 + R() * 9) : '', address: pick(streets) + ' ' + Math.floor(1 + R() * 60), city, person, phone: '06' + pick(['7', '8', '9']) + ' ' + Math.floor(100 + R() * 899) + ' ' + Math.floor(100 + R() * 899), email: 'nabavka@' + company.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12) + '.me', sector, pay: status === 'paid' ? 'deferred' : 'advance', freq: i < 2 ? 'monthly' : 'once', delivery: '', note: i === 0 ? 'Potrebno za sezonu, isporuka do 1. u mjesecu.' : '', items, discount: ['paid', 'done', 'inv', 'offer'].includes(status) ? (i < 2 ? 20 : 15) : 0, status, invoiceNo: ['paid', 'done', 'inv'].includes(status) ? 'F-2026-' + String(31 + i).padStart(3, '0') : '', source: 'demo', log: [{ t: date.toISOString(), s: 'Narudžba primljena sa sajta' }] });
  });
  // upiti
  const inq = [
    ['Milena Bećir', 't1', 'Da li je sredstvo za podove bezbjedno za parket koji je uljen? Imamo malo dijete i psa.', 0.2, 'new'],
    ['Petar Jovanović', 't3', 'Imamo kafić u Kotoru, zanima nas sredstvo za posuđe u većem pakovanju (5 l). Da li to imate?', 1, 'new'],
    ['Olga Smirnova', 't1', 'Здравствуйте! Можно ли использовать средство для стекла на зеркалах в ванной? Спасибо.', 2, 'open'],
    ['Katarina Lalović', 't2', 'Vodim malu prodavnicu zdrave hrane u Herceg Novom, voljela bih da uzmem SOFIA proizvode u asortiman.', 4, 'open'],
    ['Andrea Vučinić', 't1', 'Kada ćete imati opet sredstvo za posuđe 0,5 l na stanju?', 6, 'done'],
    ['Ivan Marić', 't4', 'Firma sa 25 zaposlenih, tražimo mjesečnu isporuku za čišćenje kancelarija.', 9, 'done'],
    ['Sara Dedić', 't5', 'Pohvala! Kupatilo nikad nije bilo čistije, a miris lavande je divan. 🙂', 12, 'done']
  ];
  inq.forEach(([name, type, msg, ago, status]) => db.inquiries.push({ id: uid('INQ'), date: new Date(now - ago * DAY).toISOString(), name, phone: '06' + pick(['7', '8', '9']) + ' ' + Math.floor(100 + R() * 899) + ' ' + Math.floor(100 + R() * 899), email: name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') + '@gmail.com', type, msg, status, source: 'demo' }));
  db.withdrawals.push({ id: uid('WD'), date: new Date(now - 3 * DAY).toISOString(), order: db.orders.filter(o => o.status === 'done').slice(-12)[0].no, name: 'Tamara Šćepanović', email: 'tamara.s@gmail.com', address: 'Njegoševa 14, Podgorica', items: 'Sredstvo za pranje stakla 750 ml — 1 kom (neotvoreno)', account: '510-0000000123456-78', received: '', status: 'new', source: 'demo' });
  // prijem robe
  // prodati setovi se računaju kao prodati proizvodi iz seta (set se pakuje iz zaliha)
  const sold = {}, addSold = i => { const sp = P.find(x => x.id === i.id); ((sp && sp.cat === 'set' && sp.stockMode !== 'own' && (sp.items || []).length) ? sp.items : [{ id: i.id, q: 1 }]).forEach(c => sold[c.id] = (sold[c.id] || 0) + i.q * c.q); };
  db.orders.filter(o => o.status !== 'cancel').forEach(o => o.items.forEach(addSold));
  db.b2b.filter(x => ['inv', 'paid', 'done'].includes(x.status)).forEach(x => { x.stockOut = true; x.invDate = x.date; x.items.forEach(addSold); });
  P.filter(p => !(p.cat === 'set' && p.stockMode !== 'own' && (p.items || []).length)).forEach(p => {
    const total = (sold[p.id] || 0) + p.stock + (p.id === 'staklo' ? 3 : 0); const first = Math.round(total * .55 / 10) * 10;
    db.moves.push({ id: uid('MV'), date: new Date(now - 120 * DAY).toISOString(), pid: p.id, qty: first, type: 'prijem', cost: p.cost, note: 'Početna zaliha — Biounik d.o.o.', ref: 'UL-2026-07' });
    db.moves.push({ id: uid('MV'), date: new Date(now - 45 * DAY).toISOString(), pid: p.id, qty: total - first, type: 'prijem', cost: p.cost, note: 'Dopuna — Biounik d.o.o.', ref: 'UL-2026-19' });
  });
  db.moves.push({ id: uid('MV'), date: new Date(now - 20 * DAY).toISOString(), pid: 'staklo', qty: -3, type: 'otpis', note: 'Oštećeno u transportu', ref: '' });
  // troškovi
  for (let m = 3; m >= 0; m--) {
    const d = new Date(); d.setDate(5); d.setMonth(d.getMonth() - m);
    if (d.getTime() > now) continue;
    db.expenses.push({ id: uid('EX'), date: d.toISOString(), cat: 'mkt', amount: 70 + m * 10, note: 'Instagram / Facebook oglasi' });
    db.expenses.push({ id: uid('EX'), date: new Date(d.getTime() + 2 * DAY).toISOString(), cat: 'rent', amount: 90, note: 'Magacinski prostor, Bar' });
    db.expenses.push({ id: uid('EX'), date: new Date(d.getTime() + 9 * DAY).toISOString(), cat: 'pack', amount: 28, note: 'Kutije i folija za pakete' });
  }
  db.orders.sort((a, b) => new Date(b.date) - new Date(a.date));
  db.moves.sort((a, b) => new Date(b.date) - new Date(a.date));
  db.demo = true; db.seen = now - 2 * DAY;
}

function loadDB() {
  if (API) return;
  db = store.get('sofia_db', null);
  if (!db || !db.products) { db = defaults(); seedDemo(); save(); }
  if (db.settings.lowStock === undefined) { db.settings.lowStock = 20; db.settings.siteLowFrom = 10; db.products.forEach(p => p.min = null); save(); }
  // proizvodi dodati novim katalogom (data.js ih upisuje u bazu): nabavna cijena i početni prijem
  let fixed = false;
  db.products.forEach(p => {
    if (COST[p.id] !== undefined && p.order >= 100 && !db.moves.some(m => m.pid === p.id)) { p.cost = COST[p.id]; fixed = true; }
    if (p.cost === undefined) { p.cost = COST[p.id] ?? +(p.price * .55).toFixed(2); fixed = true; }
    if (p.stock > 0 && !db.moves.some(m => m.pid === p.id)) { db.moves.unshift({ id: uid('MV'), date: new Date().toISOString(), pid: p.id, qty: p.stock, type: 'prijem', cost: p.cost, note: 'Početna zaliha — novi proizvod u katalogu', ref: '' }); fixed = true; }
  });
  if (fixed) save();
  ingest(true);
}


/* =========================================================
   SERVER — veza sa bazom (samo kad je podešen SOFIA_ENV.api)
   Aplikacija radi nad kopijom podataka u memoriji; poslije svake izmjene šalje serveru
   samo razliku (diffOps). Stanje robe se nikad ne šalje kao gotov broj, već kao kretanje
   (+/−), pa prodaja sa sajta u istom trenutku ne može biti „pregažena“.
   ========================================================= */
let csrf = '', rev = 0, snap = null, syncing = false, syncAgain = false, retryT = null, adminEmail = '';
const DOCS = [['order', 'orders', 'no'], ['b2b', 'b2b', 'id'], ['inq', 'inquiries', 'id'], ['wd', 'withdrawals', 'id'], ['exp', 'expenses', 'id']];
const pj = p => { const c = Object.assign({}, p); delete c.stock; return JSON.stringify(c); };
async function api(action, payload, query) {
  try {
    const opt = payload === undefined ? { cache: 'no-store', credentials: 'same-origin' } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRF': csrf }, body: JSON.stringify(payload) };
    const r = await fetch(API + '?a=' + action + (query || ''), opt);
    let j = null; try { j = await r.json(); } catch (e) {}
    j = j || { ok: false, error: 'server' }; j.http = r.status;
    return j;
  } catch (e) { return { ok: false, error: 'network', http: 0 }; }
}
function setLive(state) {
  const el = $('#liveDot'); if (!el) return;
  el.dataset.state = state;
  el.lastChild.textContent = { ok: 'Uživo', saving: 'Čuvam…', offline: 'Nema veze' }[state];
  el.title = { ok: 'Povezano sa sajtom', saving: 'Izmjene se upisuju u bazu', offline: 'Nema veze sa serverom — izmjene će biti poslate čim se veza vrati' }[state];
}
function takeSnap() {
  snap = { settings: JSON.stringify(db.settings), products: Object.fromEntries(db.products.map(p => [p.id, pj(p)])), moves: new Set(db.moves.map(m => m.id)), docs: {} };
  DOCS.forEach(([k, coll, key]) => snap.docs[k] = Object.fromEntries(db[coll].map(d => [d[key], JSON.stringify(d)])));
}
function diffOps() {
  const ops = [];
  if (JSON.stringify(db.settings) !== snap.settings) ops.push({ op: 'settings', data: db.settings });
  const seen = new Set();
  db.products.forEach(p => { seen.add(p.id); if (snap.products[p.id] !== pj(p)) ops.push({ op: 'product.put', id: p.id, data: JSON.parse(pj(p)) }); });
  Object.keys(snap.products).forEach(id => { if (!seen.has(id)) ops.push({ op: 'product.del', id }); });
  db.moves.filter(m => !snap.moves.has(m.id)).reverse().forEach(m => ops.push({ op: 'move', id: m.id, pid: m.pid, qty: Math.round(m.qty), type: m.type, note: m.note || '', ref: m.ref || '', cost: +m.cost || 0, date: m.date }));
  DOCS.forEach(([k, coll, key]) => {
    const ids = new Set();
    db[coll].forEach(d => { ids.add(d[key]); if (snap.docs[k][d[key]] !== JSON.stringify(d)) ops.push({ op: 'doc.put', kind: k, id: d[key], data: d }); });
    Object.keys(snap.docs[k]).forEach(id => { if (!ids.has(id)) ops.push({ op: 'doc.del', kind: k, id }); });
  });
  return ops;
}
const pending = () => !!snap && diffOps().length > 0;
function sessionLost() { toast('<b>Prijava je istekla</b>Prijavite se ponovo — nesačuvane izmjene ponovite.', 'warn', true); setTimeout(() => location.reload(), 1800); }
async function syncNow() {
  if (!API || !snap) return;
  if (syncing) { syncAgain = true; return; }
  const ops = diffOps(); if (!ops.length) { setLive('ok'); return; }
  syncing = true; setLive('saving'); clearTimeout(retryT);
  const prev = snap; takeSnap();                       // sve što sada šaljemo smatramo poslatim
  const j = await api('sync', { since: rev, ops });
  syncing = false;
  if (!j.ok) {
    snap = prev;                                       // nije upisano → ostaje za sljedeći pokušaj (upis je bezbjedan za ponavljanje)
    if (j.http === 401 || j.error === 'csrf') return sessionLost();
    if (j.http >= 400 && j.http < 500 && j.http !== 429) { setLive('offline'); toast('<b>Izmjena nije sačuvana</b>Server je odbio podatke (' + esc(j.error) + '). Osvježite stranicu i pokušajte ponovo.', 'warn', true); return; }
    setLive('offline'); toast('<b>Nema veze sa serverom</b>Izmjena je zapamćena i biće poslata čim se veza vrati.', 'warn', true);
    retryT = setTimeout(syncNow, 6000); return;
  }
  applyServer(j, true);
  setLive('ok');
  if (syncAgain || pending()) { syncAgain = false; syncNow(); }
}
/* izmjene sa servera → kopija u memoriji (predmeti se mijenjaju „u mjestu“ da otvoreni prozori ostanu vezani za njih) */
function applyServer(j, own) {
  let changed = false; const fresh = [];
  Object.entries(j.imgs || {}).forEach(([id, path]) => { const p = prod(id); if (p) { p.img = path; snap.products[id] = pj(p); changed = true; } });
  const inPlace = (obj, doc) => { Object.keys(obj).forEach(k => delete obj[k]); Object.assign(obj, doc); };
  (j.changes || []).forEach(c => {
    if (c.kind === 'settings') {
      if (JSON.stringify(db.settings) !== snap.settings) return;            // lokalno izmijenjeno, a još nije poslato → lokalno pobjeđuje
      const js = JSON.stringify(c.doc); if (js !== snap.settings) { db.settings = c.doc; snap.settings = JSON.stringify(db.settings); changed = true; }
    } else if (c.kind === 'product') {
      const i = db.products.findIndex(p => p.id === c.id), cur = i >= 0 ? db.products[i] : null;
      if (cur && snap.products[c.id] !== undefined && snap.products[c.id] !== pj(cur)) return;
      if (!c.doc) { if (cur) { db.products.splice(i, 1); changed = true; } delete snap.products[c.id]; return; }
      if (cur) { if (pj(c.doc) !== pj(cur)) changed = true; inPlace(cur, c.doc); } else { db.products.push(c.doc); changed = true; }
      snap.products[c.id] = pj(prod(c.id));
    } else if (c.kind === 'move') {
      if (!c.doc || snap.moves.has(c.id)) return;
      snap.moves.add(c.id);
      if (!db.moves.some(m => m.id === c.id)) { db.moves.unshift(c.doc); changed = true; }
    } else {
      const D = DOCS.find(d => d[0] === c.kind); if (!D) return;
      const [k, coll, key] = D, arr = db[coll], i = arr.findIndex(d => d[key] === c.id), cur = i >= 0 ? arr[i] : null;
      if (cur && snap.docs[k][c.id] !== undefined && snap.docs[k][c.id] !== JSON.stringify(cur)) return;
      if (!c.doc) { if (cur) { arr.splice(i, 1); changed = true; } delete snap.docs[k][c.id]; return; }
      if (cur) { if (JSON.stringify(c.doc) !== JSON.stringify(cur)) changed = true; inPlace(cur, c.doc); }
      else {
        arr.unshift(c.doc); arr.sort((a, b) => new Date(b.date) - new Date(a.date)); changed = true;
        if (c.doc.source === 'web' && c.doc.status === 'new') fresh.push(k === 'order' ? { kind: 'order', title: 'Nova porudžbina ' + c.doc.no, sub: (c.doc.customer.name || '') + ' · ' + eur(c.doc.total) }
          : k === 'inq' ? { kind: 'inq', title: 'Novi upit', sub: c.doc.name + ' · ' + (INQ_TYPE[c.doc.type] || '') }
          : k === 'b2b' ? { kind: 'b2b', title: 'Narudžba preko fakture', sub: c.doc.company + ' · ' + c.doc.items.reduce((a, i) => a + i.q, 0) + ' kom' }
          : { kind: 'wd', title: 'Izjava o odustanku', sub: c.doc.name + ' · ' + c.doc.order });
      }
      snap.docs[k][c.id] = JSON.stringify(arr.find(d => d[key] === c.id));
    }
  });
  if (j.stock && !pending()) db.products.forEach(p => { const n = j.stock[p.id]; if (n !== undefined && n !== p.stock) { const before = p.stock; p.stock = n; changed = true; if (!own) lowAlert(p, before); } });
  if (typeof j.rev === 'number') rev = j.rev;
  if (fresh.length) { fresh.forEach(f => toast(`<b>${esc(f.title)}</b>${esc(f.sub)}`, f.kind === 'order' ? 'order' : 'mail', true)); ding(); }
  if (changed && !$('#shell').hidden) softRender();
}
/* osvježi ekran bez gubljenja onoga što korisnik upravo kuca */
function softRender() {
  navRender(); bellUpdate();
  const typing = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && document.activeElement.id !== 'gSearch';
  if (drawerEl || typing || (route === 'podesavanja' && $('#saveBar.on'))) return;
  render();
}
async function pollNow() {
  if (!API || !snap || syncing || $('#shell').hidden || document.hidden) return;
  const j = await api('poll', undefined, '&since=' + rev);
  if (j.http === 401) return sessionLost();
  if (!j.ok) { if (j.error === 'network') setLive('offline'); return; }
  if (syncing) return;
  applyServer(j, false);
  if ($('#liveDot').dataset.state !== 'saving') setLive('ok');
  if (pending()) syncNow();
}
async function loadServer() {
  const j = await api('state');
  if (!j.ok) return false;
  db = j.db; rev = j.rev; adminEmail = j.email || adminEmail;
  db.imported = { orders: [], inq: [], b2b: [], wd: [] }; db.seen = Date.now();
  takeSnap();
  return true;
}

/* ---------- uvoz sa sajta (porudžbine, upiti, firme, odustanci) — demo prikaz ---------- */
let fresh = [];
function ingest(silent) {
  if (API) return false;
  const im = db.imported; let changed = false; fresh = [];
  store.get('sofia_orders', []).forEach(o => {
    if (im.orders.includes(o.no)) return; im.orders.push(o.no); changed = true;
    const its = (o.items || []).map(i => { const p = prod(i.id); const it = { id: i.id, q: i.q, price: i.price, name: i.name || (p ? p.name.me : i.id), size: i.size || (p ? p.size : '') }; const ps = i.parts || partsSnap(p); if (ps) it.parts = ps; return it; });
    const sub = o.subtotal ?? its.reduce((a, i) => a + i.price * i.q, 0);
    const ord = { no: o.no, date: o.date, customer: o.customer || {}, items: its, subtotal: +(+sub).toFixed(2), shipping: o.shipping ?? +(o.total - sub).toFixed(2), total: o.total, pay: (o.customer && o.customer.pay) || 'cod', status: 'new', source: 'web', lang: o.lang || 'me', log: [{ t: o.date, s: 'Porudžbina primljena sa sajta' }] };
    db.orders.unshift(ord);
    its.forEach(i => itemMove(i, -1, 'prodaja', 'Web porudžbina', ord.no, o.date));
    fresh.push({ kind: 'order', title: 'Nova porudžbina ' + ord.no, sub: (ord.customer.name || '') + ' · ' + eur(ord.total) });
  });
  store.get('sofia_inquiries', []).forEach(q => {
    const key = q.date + '|' + q.name; if (im.inq.includes(key)) return; im.inq.push(key); changed = true;
    db.inquiries.unshift({ id: uid('INQ'), date: q.date, name: q.name, phone: q.phone, email: q.email, type: q.type, msg: q.msg, status: 'new', source: 'web' });
    fresh.push({ kind: 'inq', title: 'Novi upit', sub: q.name + ' · ' + (INQ_TYPE[q.type] || '') });
  });
  store.get('sofia_b2b', []).forEach(b => {
    const key = b.date + '|' + b.company; if (im.b2b.includes(key)) return; im.b2b.push(key); changed = true;
    db.b2b.unshift(Object.assign({}, b, { id: uid('B2B'), status: 'new', discount: 0, invoiceNo: '', source: 'web', log: [{ t: b.date, s: 'Narudžba primljena sa sajta' }] }));
    fresh.push({ kind: 'b2b', title: 'Narudžba preko fakture', sub: b.company + ' · ' + b.items.reduce((a, i) => a + i.q, 0) + ' kom' });
  });
  store.get('sofia_withdrawals', []).forEach(w => {
    const key = w.date + '|' + w.order; if (im.wd.includes(key)) return; im.wd.push(key); changed = true;
    db.withdrawals.unshift(Object.assign({}, w, { id: uid('WD'), status: 'new', source: 'web' }));
    fresh.push({ kind: 'wd', title: 'Izjava o odustanku', sub: w.name + ' · ' + w.order });
  });
  if (changed) save();
  if (!silent && fresh.length) {
    fresh.forEach(f => toast(`<b>${esc(f.title)}</b>${esc(f.sub)}`, f.kind === 'order' ? 'order' : 'mail', true));
    ding(); softRender();
  }
  return changed;
}
/* ---------- setovi ----------
   Set = proizvod kategorije „set“ sa spiskom proizvoda (items). Ako se pakuje iz zaliha (stockMode 'items'),
   nema svoje stanje: broj setova koji se mogu složiti računa se iz stanja proizvoda, a prodaja skida te proizvode. */
const isSetP = p => !!p && p.cat === 'set';
const isBundle = p => isSetP(p) && p.stockMode !== 'own' && Array.isArray(p.items) && p.items.length > 0;
const stk = p => !p ? 0 : isBundle(p) ? Math.max(0, Math.min(...p.items.map(i => { const c = prod(i.id); return c ? Math.floor((+c.stock || 0) / i.q) : 0; }))) : (+p.stock || 0);
const costP = p => !p ? 0 : isBundle(p) ? +p.items.reduce((a, i) => a + (+(prod(i.id) || {}).cost || 0) * i.q, 0).toFixed(2) : (+p.cost || 0);
const setSumP = p => +((p && p.items) || []).reduce((a, i) => a + (+(prod(i.id) || {}).price || 0) * i.q, 0).toFixed(2);
const setPcs = p => ((p && p.items) || []).reduce((a, i) => a + i.q, 0);
const partsSnap = p => isBundle(p) ? p.items.map(i => { const c = prod(i.id) || { name: { me: i.id }, size: '' }; return { id: i.id, q: i.q, name: c.name.me, size: c.size }; }) : null;
const partsOfItem = i => i.parts || (isBundle(prod(i.id)) ? prod(i.id).items : null);
const setsWith = id => db.products.filter(p => isSetP(p) && (p.items || []).some(i => i.id === id));
/* skidanje / vraćanje robe za jednu stavku porudžbine: set se razlaže na proizvode onako kako je prodat */
function itemMove(i, sign, type, note, ref, date) {
  const parts = partsOfItem(i);
  if (parts) parts.forEach(c => stockMove(c.id, sign * i.q * c.q, type, note + ' · set: ' + (i.name || (prod(i.id) || { name: {} }).name.me || i.id), ref, date));
  else stockMove(i.id, sign * i.q, type, note, ref, date);
}
/* fizička potražnja po proizvodu za izabrane artikle {id: kom} — za provjeru stanja kad set i pojedinačni proizvodi dijele zalihu */
function demandOf(sel) { const d = {}; Object.entries(sel).forEach(([id, n]) => { const p = prod(id); (isBundle(p) ? p.items : [{ id, q: 1 }]).forEach(c => d[c.id] = (d[c.id] || 0) + n * c.q); }); return d; }
const fitsStock = sel => Object.entries(demandOf(sel)).every(([id, n]) => n <= (+(prod(id) || {}).stock || 0));
/* precrtana cijena seta = zbir pojedinačnih cijena; osvježava se kad se promijeni sastav ili cijena nekog proizvoda */
function syncSetPrices() { db.products.forEach(p => { if (!isSetP(p) || !(p.items || []).length) return; const sum = setSumP(p), old = sum > p.price + 0.004 ? sum : 0; if (old !== p.old) p.old = old; }); }
function stockMove(pid, qty, type, note, ref, date) {
  const p = prod(pid); if (!p) return;
  if (isBundle(p)) { p.items.forEach(c => stockMove(c.id, qty * c.q, type, note, ref, date)); return; }
  const before = +p.stock || 0;
  p.stock = Math.max(0, before + qty);
  lowAlert(p, before);
  db.moves.unshift({ id: uid('MV'), date: date || new Date().toISOString(), pid, qty, type, note, ref: ref || '', cost: p.cost });
}
const prod = id => db.products.find(p => p.id === id);
const minOf = p => (p.min !== null && p.min !== undefined && p.min !== '') ? +p.min : (+S().lowStock || 0);
let lowWarned = {};
function lowAlert(p, before) {
  const m = minOf(p); if (!(before > m && p.stock <= m)) return;
  if ($('#shell') && !$('#shell').hidden) toast(`<b>Zaliha pri kraju</b>${esc(p.name.me)} ${esc(p.size)} — još ${p.stock} kom (upozorenje ispod ${m})`, 'warn', true);
}

/* =========================================================
   OBRAČUNI
   ========================================================= */
const S = () => db.settings;
const inRange = (d, a, b) => { const t = new Date(d).getTime(); return t >= a && t < b; };
const validOrders = () => db.orders.filter(o => o.status !== 'cancel');
function b2bTotals(b) {
  // nakon fakturisanja cijene su zaključane (b.fix) — kasnija promjena cjenovnika ne mijenja izdatu fakturu
  const lines = b.items.map(i => { const pp = prod(i.id), p0 = pp ? Object.assign({}, pp, { cost: costP(pp) }) : { price: 0, cost: 0, size: '', name: { me: i.id } }; const fx = b.fix && b.fix[i.id]; const p = fx ? Object.assign({}, p0, { price: fx.price, cost: fx.cost }) : p0; const price = +(p.price * (1 - (b.discount || 0) / 100)).toFixed(2); return { p, q: i.q, price, total: price * i.q, cost: (p.cost || 0) * i.q }; });
  const gross = lines.reduce((a, l) => a + l.total, 0);
  return { lines, gross, net: gross / (1 + S().vat / 100), vat: gross - gross / (1 + S().vat / 100), cost: lines.reduce((a, l) => a + l.cost, 0), pcs: b.items.reduce((a, i) => a + i.q, 0) };
}
function costOf(items) { return items.reduce((a, i) => a + (i.parts ? i.parts.reduce((x, c) => x + (+(prod(c.id) || {}).cost || 0) * c.q, 0) : costP(prod(i.id))) * i.q, 0); }
function finance(a, b) {
  const ords = validOrders().filter(o => inRange(o.date, a, b));
  const web = ords.reduce((s, o) => s + o.subtotal, 0);
  const shipIn = ords.reduce((s, o) => s + (o.shipping || 0), 0);
  const webCost = ords.reduce((s, o) => s + costOf(o.items), 0);
  const b2bs = db.b2b.filter(x => ['inv', 'paid', 'done'].includes(x.status) && inRange(x.invDate || x.date, a, b));
  const b2bRev = b2bs.reduce((s, x) => s + b2bTotals(x).gross, 0), b2bCost = b2bs.reduce((s, x) => s + b2bTotals(x).cost, 0);
  const courier = ords.length * S().courierCost;
  const exp = db.expenses.filter(e => inRange(e.date, a, b)).reduce((s, e) => s + (+e.amount || 0), 0);
  const revenue = web + b2bRev + shipIn;
  const vat = revenue - revenue / (1 + S().vat / 100);
  const cogs = webCost + b2bCost;
  const gross = (web + b2bRev) / (1 + S().vat / 100) - cogs;
  const net = revenue - vat - cogs - courier - exp;
  return { ords, n: ords.length, web, shipIn, b2bRev, b2bN: b2bs.length, revenue, vat, cogs, courier, exp, gross, net, avg: ords.length ? (web + shipIn) / ords.length : 0, pcs: ords.reduce((s, o) => s + o.items.reduce((x, i) => x + i.q, 0), 0) };
}
function daily(days, offset = 0) {
  const t0 = today0().getTime() - (days - 1 + offset) * DAY; const arr = Array.from({ length: days }, (_, i) => ({ t: t0 + i * DAY, v: 0, n: 0 }));
  validOrders().forEach(o => { const i = Math.floor((new Date(o.date).getTime() - t0) / DAY); if (i >= 0 && i < days) { arr[i].v += o.total; arr[i].n++; } });
  return arr;
}
const counts = () => ({
  orders: db.orders.filter(o => o.status === 'new').length,
  inq: db.inquiries.filter(q => q.status === 'new').length + db.b2b.filter(b => b.status === 'new').length + db.withdrawals.filter(w => w.status === 'new').length,
  low: db.products.filter(p => p.active !== false && !isBundle(p) && p.stock <= minOf(p)).length
});

/* =========================================================
   UI POMOĆNICI
   ========================================================= */
function toast(html, kind = 'ok', big) {
  const el = document.createElement('div'); el.className = 'toast' + (big ? ' big' : '');
  const ic = kind === 'order' ? I.bag : kind === 'mail' ? I.mail : kind === 'warn' ? I.alert : I.check;
  el.innerHTML = `<i>${ic}</i><span>${html}</span>`; $('#toasts').appendChild(el);
  anim(el, [{ opacity: 0, transform: 'translateY(20px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 450 });
  setTimeout(() => anim(el, [{ opacity: 1 }, { opacity: 0, transform: 'translateX(30px)' }], { duration: 350 }).onfinish = () => el.remove(), big ? 6000 : 2800);
}
let audio;
function ding() { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); const o = audio.createOscillator(), g = audio.createGain(); o.connect(g); g.connect(audio.destination); o.frequency.setValueAtTime(880, audio.currentTime); o.frequency.exponentialRampToValueAtTime(1320, audio.currentTime + .12); g.gain.setValueAtTime(.0001, audio.currentTime); g.gain.exponentialRampToValueAtTime(.12, audio.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .5); o.start(); o.stop(audio.currentTime + .5); } catch (e) {} }
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg || 'Kopirano'); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast(msg || 'Kopirano'); } catch (x) { toast('Kopiranje nije dozvoljeno u ovom prikazu', 'warn'); } ta.remove(); }
}
const telHref = p => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
const waHref = p => { let n = String(p || '').replace(/\D/g, ''); if (n.startsWith('0')) n = '382' + n.slice(1); return 'https://wa.me/' + n; };
const viberHref = p => { let n = String(p || '').replace(/\D/g, ''); if (n.startsWith('0')) n = '382' + n.slice(1); return 'viber://chat?number=%2B' + n; };

/* drawer */
let drawerEl = null;
function openDrawer(html, onMount) {
  closeDrawer(true);
  const d = document.createElement('aside'); d.className = 'drawer'; d.innerHTML = html; document.body.appendChild(d); drawerEl = d;
  $('#overlay').classList.add('on');
  anim(d, [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], { duration: 520 });
  $$('[data-close]', d).forEach(b => b.addEventListener('click', () => closeDrawer()));
  if (onMount) onMount(d);
  return d;
}
function closeDrawer(instant) {
  if (!drawerEl) return; const d = drawerEl; drawerEl = null; $('#overlay').classList.remove('on');
  if (instant) { d.remove(); return; }
  anim(d, [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], { duration: 380, easing: 'ease-in' }).onfinish = () => d.remove();
}
$('#overlay').addEventListener('click', () => closeDrawer());
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
const drH = (title, sub) => `<div class="dr-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="dr-x" data-close>${I.x}</button></div>`;
function confirmBox(text, okLabel, cb) {
  openDrawer(`${drH('Potvrda')}<div class="dr-b"><p style="font-size:16px">${text}</p></div><div class="dr-f"><button class="btn" data-close>Odustani</button><button class="btn primary" id="cfOk">${okLabel}</button></div>`, d => $('#cfOk', d).onclick = () => { closeDrawer(); cb(); });
}

/* =========================================================
   GRAFIKONI (SVG, bez biblioteka)
   ========================================================= */
function lineChart(box, series, labels, fmt) {
  const W = Math.max(300, box.clientWidth), H = box.clientHeight || 260, pl = 54, pr = 12, pt = 14, pb = 28;
  const all = series.flatMap(s => s.values); const max = Math.max(10, ...all) * 1.12;
  const step = niceStep(max / 4); const top = Math.ceil(max / step) * step;
  const x = i => pl + (W - pl - pr) * (labels.length === 1 ? .5 : i / (labels.length - 1));
  const y = v => pt + (H - pt - pb) * (1 - v / top);
  const path = vals => vals.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  let grid = '', ax = '';
  for (let v = 0; v <= top + .001; v += step) { grid += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/>`; ax += `<text x="${pl - 10}" y="${y(v) + 4}" text-anchor="end">${fmt(v, true)}</text>`; }
  const every = Math.ceil(labels.length / (W < 500 ? 4 : 8));
  labels.forEach((l, i) => { if ((i % every === 0 && labels.length - 1 - i >= every * .6) || i === labels.length - 1) ax += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${l}</text>`; });
  const main = series[0];
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23533B" stop-opacity=".22"/><stop offset="1" stop-color="#23533B" stop-opacity="0"/></linearGradient></defs>
    <g class="grid">${grid}</g><g class="ax">${ax}</g>
    ${series[1] ? `<path class="ln2" d="${path(series[1].values)}"/>` : ''}
    <path class="area" d="${path(main.values)} L${x(main.values.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z"/>
    <path class="ln" d="${path(main.values)}"/>
    <line class="cross" y1="${pt}" y2="${H - pb}"/><circle class="dot" r="5"/>
    <rect x="${pl}" y="0" width="${W - pl - pr}" height="${H}" fill="transparent" class="hit"/></svg><div class="tip"></div>`;
  const ln = $('.ln', box), len = ln.getTotalLength();
  ln.style.strokeDasharray = len; ln.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1200, easing: EASE, fill: 'both' });
  anim($('.area', box), [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 300 });
  const hit = $('.hit', box), cross = $('.cross', box), dot = $('.dot', box), tip = $('.tip', box);
  const move = e => {
    const r = box.getBoundingClientRect(); const px = (e.clientX - r.left) * (W / r.width);
    const i = clamp(Math.round((px - pl) / ((W - pl - pr) / Math.max(1, labels.length - 1))), 0, labels.length - 1);
    const cx = x(i), cy = y(main.values[i]);
    cross.setAttribute('x1', cx); cross.setAttribute('x2', cx); cross.style.opacity = 1;
    dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.style.opacity = 1;
    tip.innerHTML = `${main.tips ? main.tips[i] : labels[i]}<b>${fmt(main.values[i])}</b>${series[1] ? `<span style="color:#c9bde6">${series[1].name}: ${fmt(series[1].values[i])}</span>` : ''}`;
    tip.style.left = (cx / W * r.width) + 'px'; tip.style.top = (cy / H * r.height) + 'px'; tip.style.opacity = 1;
  };
  hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
  hit.addEventListener('pointerleave', () => { cross.style.opacity = 0; dot.style.opacity = 0; tip.style.opacity = 0; });
}
function niceStep(raw) { const p = Math.pow(10, Math.floor(Math.log10(raw))); const f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
function barChart(box, vals, labels, fmt, tips) {
  const W = Math.max(300, box.clientWidth), H = box.clientHeight || 240, pl = 54, pr = 8, pt = 14, pb = 28;
  const max = Math.max(10, ...vals) * 1.12, mn = Math.min(0, ...vals) * 1.12, step = niceStep((max - mn) / 4), top = Math.ceil(max / step) * step, bot = Math.floor(mn / step) * step;
  const bw = (W - pl - pr) / vals.length; const y = v => pt + (H - pt - pb) * (1 - (v - bot) / (top - bot));
  let grid = '', ax = '', bars = '';
  for (let v = bot; v <= top + .001; v += step) { grid += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/>`; ax += `<text x="${pl - 10}" y="${y(v) + 4}" text-anchor="end">${fmt(v, true)}</text>`; }
  vals.forEach((v, i) => {
    const w = Math.min(46, bw * .58), x = pl + bw * i + (bw - w) / 2, y0 = y(0), h = Math.abs(y0 - y(v)), sg = v >= 0 ? -1 : 1, r = Math.min(4, h);
    const fill = v < 0 ? '#c9705a' : i === vals.length - 1 ? '#23533B' : '#9fb8a9';
    bars += `<path data-i="${i}" fill="${fill}" d="M${x} ${y0} V${y0 + sg * (h - r)} Q${x} ${y0 + sg * h} ${x + r} ${y0 + sg * h} H${x + w - r} Q${x + w} ${y0 + sg * h} ${x + w} ${y0 + sg * (h - r)} V${y0} Z"/>`;
    const every = Math.max(1, Math.ceil(vals.length / (W < 500 ? 6 : 12))); if (i % every === 0 || (i === vals.length - 1 && i % every > every / 2)) ax += `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${labels[i]}</text>`;
  });
  let hits = ''; vals.forEach((v, i) => hits += `<rect class="bh" data-i="${i}" x="${pl + bw * i}" y="${pt}" width="${bw}" height="${H - pt - pb}" fill="transparent"/>`);
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><g class="grid">${grid}</g><g class="ax">${ax}</g><line x1="${pl}" x2="${W - pr}" y1="${y(0)}" y2="${y(0)}" stroke="#c9c2b4"/><g class="bars">${bars}</g><g>${hits}</g></svg><div class="tip"></div>`;
  const dl = Math.min(60, 700 / vals.length);
  $$('.bars path', box).forEach((p, i) => { p.style.transformBox = 'view-box'; p.style.transformOrigin = `0 ${y(0)}px`; p.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 900, delay: i * dl, easing: EASE, fill: 'both' }); });
  const tip = $('.tip', box), paths = $$('.bars path', box);
  const show = i => { const r = box.getBoundingClientRect(), bb = paths[i].getBBox(); tip.innerHTML = `${tips ? tips[i] : labels[i]}<b>${fmt(vals[i])}</b>`; tip.style.left = ((bb.x + bb.width / 2) / W * r.width) + 'px'; tip.style.top = (Math.min(bb.y, y(0)) / H * r.height) + 'px'; tip.style.opacity = 1; paths.forEach((p, j) => p.style.opacity = j === i ? 1 : .55); };
  $$('.bh', box).forEach(h => { h.addEventListener('pointerenter', () => show(+h.dataset.i)); h.addEventListener('pointerdown', () => show(+h.dataset.i)); });
  $('svg', box).addEventListener('pointerleave', () => { tip.style.opacity = 0; paths.forEach(p => p.style.opacity = 1); });
}
function spark(vals) {
  const w = 96, h = 34, max = Math.max(1, ...vals), min = Math.min(...vals);
  const pts = vals.map((v, i) => `${(i / (vals.length - 1) * w).toFixed(1)},${(h - 3 - (v - min) / Math.max(1, max - min) * (h - 6)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/></svg>`;
}
function countUp(el, to, fmt, dur = 1100) {
  const st = performance.now(); const f = n => { const p = clamp((n - st) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
function deltaHtml(cur, prev) {
  if (!prev && !cur) return '<span class="delta flat">—</span>';
  if (!prev) return '<span class="delta up">novo</span>';
  const d = (cur - prev) / prev * 100; const cls = Math.abs(d) < .5 ? 'flat' : d > 0 ? 'up' : 'down';
  return `<span class="delta ${cls}">${d > 0 ? '▲' : d < 0 ? '▼' : ''} ${Math.abs(d).toFixed(0)}% <span style="font-weight:600;opacity:.7">vs. prethodni</span></span>`;
}

/* =========================================================
   NAVIGACIJA
   ========================================================= */
const NAV = [
  ['pregled', 'Pregled', I.home], ['porudzbine', 'Porudžbine', I.bag], ['upiti', 'Upiti i firme', I.mail],
  ['proizvodi', 'Proizvodi', I.bottle], ['zalihe', 'Zalihe', I.box], ['finansije', 'Finansije', I.coin],
  ['kupci', 'Kupci', I.users], ['podesavanja', 'Podešavanja sajta', I.gear]
];
let route = 'pregled', q = '';
function navRender() {
  const c = counts();
  const badge = id => id === 'porudzbine' && c.orders ? `<b>${c.orders}</b>` : id === 'upiti' && c.inq ? `<b>${c.inq}</b>` : id === 'zalihe' && c.low ? `<b>${c.low}</b>` : '';
  $('#sideNav').innerHTML = NAV.map(([id, l, ic], i) => (i === 6 ? '<div class="sep"></div>' : '') + `<a href="#${id}" class="${route === id ? 'on' : ''}">${ic}<span>${l}</span>${badge(id)}</a>`).join('');
  const tabs = [['pregled', 'Pregled', I.home], ['porudzbine', 'Porudžbine', I.bag], ['upiti', 'Upiti', I.mail], ['proizvodi', 'Proizvodi', I.bottle], ['vise', 'Više', I.more]];
  $('#tabbar').innerHTML = tabs.map(([id, l, ic]) => `<a href="#${id}" class="${route === id || (id === 'vise' && ['zalihe', 'finansije', 'kupci', 'podesavanja', 'vise'].includes(route)) ? 'on' : ''}">${ic}<span>${l}</span>${badge(id)}</a>`).join('');
}
function bellUpdate() { const c = counts(); const n = c.orders + c.inq; const b = $('#bellCount'); b.hidden = !n; b.textContent = n; }
$('#bell').addEventListener('click', () => { const c = counts(); location.hash = c.orders ? 'porudzbine' : 'upiti'; });
addEventListener('hashchange', () => { const r = location.hash.slice(1) || 'pregled'; if (r !== route) { route = r; q = ''; $('#gSearch').value = ''; render(true); } });
$('#gSearch').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); if (!['porudzbine', 'proizvodi', 'kupci', 'upiti', 'zalihe'].includes(route)) { location.hash = 'porudzbine'; return; } render(); });

const TITLES = { pregled: ['Pregled', () => { const d = new Date(); return ['Nedjelja', 'Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota'][d.getDay()] + ', ' + d.getDate() + '. ' + MONL[d.getMonth()].toLowerCase(); }], porudzbine: ['Porudžbine', () => 'Porudžbine sa sajta i telefonom'], upiti: ['Upiti i firme', () => 'Kontakt forma, narudžbe preko fakture i odustanci'], proizvodi: ['Proizvodi', () => 'Cijene, slike, opisi i vidljivost na sajtu'], zalihe: ['Zalihe', () => 'Stanje robe i kretanje'], finansije: ['Finansije', () => 'Prihod, troškovi i zarada'], kupci: ['Kupci', () => 'Ko kupuje i koliko'], podesavanja: ['Podešavanja sajta', () => 'Dostava, obavještenja, kontakt i podaci firme'], vise: ['Više', () => ''] };

function render(animate) {
  if (!VIEWS[route]) route = 'pregled';
  const [t, sub] = TITLES[route]; $('#pageTitle').textContent = t; $('#pageSub').textContent = sub();
  navRender(); bellUpdate();
  const v = $('#view'); VIEWS[route](v);
  if (animate) { window.scrollTo(0, 0); $$('#view > *').forEach((el, i) => anim(el, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: i * 50 }).onfinish = function () { this.cancel(); }); }
}

/* =========================================================
   EKRANI
   ========================================================= */
let period = 30;
const VIEWS = {};

/* ---------- PREGLED ---------- */
VIEWS.pregled = v => {
  const now = Date.now(), a = today0().getTime() - (period - 1) * DAY, b = now + 1, pa = a - period * DAY;
  const F = finance(a, b), P = finance(pa, a), c = counts();
  const d = daily(period), dp = daily(period, period);
  const top = {}; F.ords.forEach(o => o.items.forEach(i => { top[i.id] = top[i.id] || { q: 0, v: 0 }; top[i.id].q += i.q; top[i.id].v += i.q * i.price; }));
  const topL = Object.entries(top).sort((x, y) => y[1].v - x[1].v); const topMax = topL[0] ? topL[0][1].v : 1;
  const cities = {}; F.ords.forEach(o => { const ct = o.customer.city || '—'; cities[ct] = (cities[ct] || 0) + o.total; });
  const cityL = Object.entries(cities).sort((x, y) => y[1] - x[1]).slice(0, 6); const cMax = cityL[0] ? cityL[0][1] : 1;
  const low = db.products.filter(p => p.active !== false && !isBundle(p) && p.stock <= minOf(p));
  v.innerHTML = `
  ${S().paused ? `<div class="banner">${I.alert}<span>Online prodaja je pauzirana — kupci ne mogu da poruče.</span><a class="btn sm" href="#podesavanja">Uključi</a></div>` : ''}
  <div class="toolbar"><div class="seg" id="per">${[7, 30, 90].map(p => `<button data-p="${p}" class="${p === period ? 'on' : ''}">${p} dana</button>`).join('')}</div>
    <button class="btn primary" id="newOrd">${I.plus}Nova porudžbina</button></div>
  <div class="row r-kpi">
    <div class="kpi hero"><small><i>${I.coin}</i>Prihod</small><b data-c="${F.revenue}" data-f="eur0">0 €</b>${deltaHtml(F.revenue, P.revenue)}${spark(d.map(x => x.v))}</div>
    <div class="kpi"><small><i>${I.bag}</i>Porudžbine</small><b data-c="${F.n}" data-f="int">0</b>${deltaHtml(F.n, P.n)}${spark(d.map(x => x.n))}</div>
    <div class="kpi"><small><i>${I.bottle}</i>Prosječna korpa</small><b data-c="${F.avg}" data-f="eur">0 €</b>${deltaHtml(F.avg, P.avg)}</div>
    <div class="kpi"><small><i>${I.leaf}</i>Zarada (neto)</small><b data-c="${F.net}" data-f="eur0">0 €</b>${deltaHtml(F.net, P.net)}</div>
  </div>
  <div class="row r-21">
    <div class="card"><div class="card-h"><div><h3>Prihod po danima</h3><p>Web porudžbine sa dostavom, bez otkazanih</p></div><div class="legend"><span><i></i>Ovaj period</span><span><i class="l2"></i>Prethodni</span></div></div><div class="chart" id="chRev"></div></div>
    <div class="card"><div class="card-h"><h3>Treba pažnju</h3></div>
      <div class="lines">
        <a class="ln-i" href="#porudzbine" style="grid-template-columns:44px 1fr auto"><i style="width:44px;height:44px;border-radius:12px;background:var(--info-bg);display:grid;place-items:center">${I.bag.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:#5a4a94;stroke-width:1.8"')}</i><span><b>Nove porudžbine</b><small>čekaju potvrdu</small></span><b class="mono" style="font-size:22px">${c.orders}</b></a>
        <a class="ln-i" href="#upiti" style="grid-template-columns:44px 1fr auto"><i style="width:44px;height:44px;border-radius:12px;background:var(--warn-bg);display:grid;place-items:center">${I.mail.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:#a2641b;stroke-width:1.8"')}</i><span><b>Neodgovoreni upiti</b><small>kontakt, firme, odustanci</small></span><b class="mono" style="font-size:22px">${c.inq}</b></a>
        ${low.length ? low.map(p => `<a class="ln-i" href="#zalihe"><img src="${imgSrc(p)}" alt=""><span><b>${esc(p.name.me)}</b><small>${p.size} · upozorenje ispod ${minOf(p)}</small></span><span class="pill ${p.stock ? 'p-ship' : 'p-cancel'}">${p.stock} kom</span></a>`).join('') : `<div class="ln-i" style="grid-template-columns:44px 1fr"><i style="width:44px;height:44px;border-radius:12px;background:var(--ok-bg);display:grid;place-items:center">${I.check.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:#2f8f57;stroke-width:2.2"')}</i><span><b>Zalihe su u redu</b><small>nijedan proizvod nije ispod minimuma</small></span></div>`}
      </div></div>
  </div>
  <div class="row r-21">
    <div class="card"><div class="card-h"><h3>Poslednje porudžbine</h3><a class="btn sm" href="#porudzbine">Sve porudžbine</a></div>${ordersTable(db.orders.slice(0, 6), true)}</div>
    <div class="card"><div class="card-h"><h3>Najprodavanije</h3><p>${period} dana</p></div><div class="hbars">${topL.map(([id, x]) => { const p = prod(id) || { name: { me: id } }; return `<div class="hb"><img src="${imgSrc(p)}" alt=""><div class="hb-t"><span>${esc(p.name.me)} <small class="muted">${esc(p.size || '')}</small></span><div class="hb-bar"><i style="width:${x.v / topMax * 100}%"></i></div></div><b>${eur0(x.v)}<small>${x.q} kom</small></b></div>`; }).join('') || '<p class="muted">Nema prodaje u periodu.</p>'}</div></div>
  </div>
  <div class="row r-11">
    <div class="card"><div class="card-h"><h3>Prodaja po gradovima</h3><p>${period} dana</p></div><div class="hbars">${cityL.map(([ct, val]) => `<div class="hb" style="grid-template-columns:30px 1fr auto"><i style="width:30px;height:30px;border-radius:9px;background:var(--blush-2);display:grid;place-items:center">${I.pin.replace('<svg', '<svg style="width:15px;height:15px;fill:none;stroke:#23533B;stroke-width:2"')}</i><div class="hb-t"><span>${esc(ct)}</span><div class="hb-bar"><i style="width:${val / cMax * 100}%"></i></div></div><b>${eur0(val)}</b></div>`).join('')}</div></div>
    <div class="card"><div class="card-h"><h3>Prodato komada</h3><p>${period} dana</p></div>
      <div style="display:flex;align-items:baseline;gap:10px"><b class="serif" style="font-size:64px;color:var(--green-deep);line-height:1" data-c="${F.pcs}" data-f="int">0</b><span class="muted">komada · ${F.n} porudžbina</span></div>
      <div class="sum" style="margin-top:16px"><div><span>Prodaja na sajtu</span><span>${eur(F.web)}</span></div><div><span>Prodaja firmama (fakture)</span><span>${eur(F.b2bRev)}</span></div><div><span>Naplaćena dostava</span><span>${eur(F.shipIn)}</span></div><div class="t"><span>Ukupno</span><span>${eur(F.revenue)}</span></div></div></div>
  </div>`;
  $$('[data-c]', v).forEach(el => countUp(el, +el.dataset.c, el.dataset.f === 'int' ? n => Math.round(n) : el.dataset.f === 'eur0' ? eur0 : eur));
  const lbl = d.map(x => { const dt = new Date(x.t); return dt.getDate() + '.' + (dt.getMonth() + 1) + '.'; });
  lineChart($('#chRev'), [{ values: d.map(x => x.v), name: 'Ovaj period', tips: d.map(x => fDate(x.t) + ' · ' + x.n + ' porudžbina') }, { values: dp.map(x => x.v), name: 'Prethodni' }], lbl, (n, ax) => ax ? Math.round(n) + ' €' : eur(n));
  $('#per').onclick = e => { const bt = e.target.closest('[data-p]'); if (!bt) return; period = +bt.dataset.p; render(); };
  $('#newOrd').onclick = () => newOrderDrawer();
  bindOrderRows(v);
};

/* ---------- PORUDŽBINE ---------- */
let ordF = 'all';
function ordersTable(list, compact) {
  if (!list.length) return `<div class="empty-s">${I.bag}<p>Nema porudžbina za prikaz.</p></div>`;
  const rows = list.map(o => `<tr class="clk ${o.status === 'new' ? 'new' : ''}" data-ord="${o.no}"><td><b class="mono">${o.no}</b><small>${fRel(o.date)}</small></td><td><b>${esc(o.customer.name)}</b><small>${esc(o.customer.city || '')}${o.source === 'phone' ? ' · telefonom' : ''}</small></td>${compact ? '' : `<td><div class="thumbs">${o.items.slice(0, 4).map(i => `<img src="${imgSrc(prod(i.id))}" alt="">`).join('')}</div></td><td>${o.items.reduce((a, i) => a + i.q, 0)} kom</td>`}<td class="num"><b>${eur(o.total)}</b>${compact ? '' : `<small>${o.shipping ? 'dostava ' + eur(o.shipping) : 'besplatna dostava'}</small>`}</td><td>${pill('order', o.status)}</td></tr>`).join('');
  const cards = list.map(o => `<div class="mcard ${o.status === 'new' ? 'new' : ''}" data-ord="${o.no}"><div class="mc-top"><b class="mono">${o.no}</b>${pill('order', o.status)}</div><div class="mc-top"><span><b>${esc(o.customer.name)}</b><small class="muted"> · ${esc(o.customer.city || '')}</small></span><div class="thumbs">${o.items.slice(0, 3).map(i => `<img src="${imgSrc(prod(i.id))}" alt="">`).join('')}</div></div><div class="mc-bot"><small class="muted">${fRel(o.date)}</small><b class="mono">${eur(o.total)}</b></div></div>`).join('');
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Broj</th><th>Kupac</th>${compact ? '' : '<th>Proizvodi</th><th>Kom</th>'}<th class="num">Iznos</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div><div class="mlist">${cards}</div>`;
}
function bindOrderRows(v) { $$('[data-ord]', v).forEach(r => r.addEventListener('click', () => orderDrawer(r.dataset.ord))); }
VIEWS.porudzbine = v => {
  const match = o => !q || [o.no, o.customer.name, o.customer.phone, o.customer.city, o.customer.address].join(' ').toLowerCase().includes(q);
  const all = db.orders.filter(match);
  const cnt = s => all.filter(o => s === 'all' || o.status === s).length;
  const list = all.filter(o => ordF === 'all' || o.status === ordF).slice(0, 300);
  v.innerHTML = `<div class="toolbar"><div class="chips" id="ordChips">${[['all', 'Sve'], ['new', 'Nove'], ['conf', 'Potvrđene'], ['ship', 'Poslate'], ['done', 'Isporučene'], ['cancel', 'Otkazane']].map(([k, l]) => `<button class="chip ${ordF === k ? 'on' : ''}" data-f="${k}">${l}<sup>${cnt(k)}</sup></button>`).join('')}</div>
    <div class="quick"><button class="btn" id="csvOrd">${I.copy}Kopiraj za Excel</button><button class="btn primary" id="newOrd">${I.plus}Porudžbina telefonom</button></div></div>
    <div class="card" style="padding:8px 8px 4px">${ordersTable(list)}</div>`;
  $('#ordChips').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; ordF = b.dataset.f; render(); };
  $('#newOrd').onclick = () => newOrderDrawer();
  $('#csvOrd').onclick = () => copy(['Broj\tDatum\tKupac\tTelefon\tGrad\tAdresa\tProizvodi\tIznos\tStatus'].concat(list.map(o => [o.no, fDate(o.date) + ' ' + fTime(o.date), o.customer.name, o.customer.phone, o.customer.city, o.customer.address, o.items.map(i => i.q + '× ' + i.name).join(', '), String(o.total).replace('.', ','), ST.order[o.status][0]].join('\t'))).join('\n'), 'Tabela kopirana — nalijepite u Excel');
  bindOrderRows(v);
};
function orderDrawer(no) {
  const o = db.orders.find(x => x.no === no); if (!o) return;
  const flow = ['new', 'conf', 'ship', 'done']; const ci = flow.indexOf(o.status);
  const c = o.customer;
  const courierText = `${c.name}\n${c.address}, ${c.city}\n${c.phone}\nPorudžbina ${o.no} · ${o.pay === 'cod' ? 'Pouzeće: ' + eur(o.total) : 'Plaćeno'}${c.note ? '\nNapomena: ' + c.note : ''}`;
  openDrawer(`${drH('Porudžbina ' + o.no, fDate(o.date) + ' u ' + fTime(o.date) + ' · ' + (o.source === 'phone' ? 'unijeto ručno' : o.source === 'web' ? 'sa sajta' : 'sa sajta (demo)') + (o.lang && o.lang !== 'me' ? ' · jezik: ' + o.lang.toUpperCase() : ''))}
    <div class="dr-b">
      <div><p class="sec-t">Status</p>${o.status === 'cancel' ? `<div class="banner" style="margin:0;background:var(--bad-bg);color:var(--bad)">${I.x}<span>Porudžbina je otkazana — roba je vraćena na stanje.</span></div>` : `<div class="steps">${flow.map((s, i) => `<button data-st="${s}" class="${i < ci ? 'done' : i === ci ? 'cur' : ''}"><i>${i < ci ? '✓' : i + 1}</i>${ST.order[s][0]}</button>`).join('')}</div>`}</div>
      <div><p class="sec-t">Kupac</p><dl class="kv"><dt>Ime</dt><dd>${esc(c.name)}</dd><dt>Telefon</dt><dd>${esc(c.phone)}</dd><dt>Adresa</dt><dd>${esc(c.address)}, ${esc(c.city)}</dd>${c.email ? `<dt>Email</dt><dd>${esc(c.email)}</dd>` : ''}${c.note ? `<dt>Napomena</dt><dd>${esc(c.note)}</dd>` : ''}</dl>
        <div class="quick" style="margin-top:12px"><a class="btn sm" href="${telHref(c.phone)}">${I.phone}Pozovi</a><a class="btn sm" href="${viberHref(c.phone)}">${I.chat}Viber</a><a class="btn sm" href="${waHref(c.phone)}" target="_blank" rel="noopener">${I.chat}WhatsApp</a><button class="btn sm" id="cpCour">${I.truck}Podaci za kurira</button></div></div>
      <div><p class="sec-t">Proizvodi</p><div class="lines">${o.items.map(i => `<div class="ln-i"><img src="${imgSrc(prod(i.id))}" alt=""><span><b>${esc(i.name)}</b><small>${esc(i.size || '')} · ${i.q} × ${eur(i.price)}</small>${i.parts ? `<small class="set-in">U setu: ${i.parts.map(c => `${c.q * i.q}× ${esc(c.name)} ${esc(c.size)}`).join(' · ')}</small>` : ''}</span><b class="mono">${eur(i.q * i.price)}</b></div>`).join('')}</div></div>
      <div class="sum"><div><span>Međuzbir</span><span>${eur(o.subtotal)}</span></div><div><span>Dostava</span><span>${o.shipping ? eur(o.shipping) : 'Besplatna'}</span></div><div><span>Zarada na porudžbini</span><span>${eur(o.subtotal / (1 + S().vat / 100) - costOf(o.items) - S().courierCost + o.shipping / (1 + S().vat / 100))}</span></div><div class="t"><span>Za naplatu${o.pay === 'cod' ? ' (pouzeće)' : ''}</span><span>${eur(o.total)}</span></div></div>
      <div><p class="sec-t">Istorija</p><div class="timeline">${(o.log || []).slice().reverse().map(l => `<div><span><b>${esc(l.s)}</b> · ${fDate(l.t)} ${fTime(l.t)}</span></div>`).join('')}</div></div>
    </div>
    <div class="dr-f">${o.status !== 'cancel' && o.status !== 'done' ? `<button class="btn danger" id="cancelO">${I.x}Otkaži</button>` : ''}${o.status === 'cancel' ? `<button class="btn" id="restoreO">${I.undo}Vrati porudžbinu</button>` : ''}${ci >= 0 && ci < 3 ? `<button class="btn primary" id="nextO">${I.check}${['Potvrdi porudžbinu', 'Označi kao poslato', 'Označi kao isporučeno'][ci]}</button>` : ''}</div>`, d => {
    const set = (s, msg) => {
      if (s === 'cancel') o.items.forEach(i => itemMove(i, 1, 'povrat', 'Otkazana porudžbina', o.no));
      if (o.status === 'cancel' && s !== 'cancel') o.items.forEach(i => itemMove(i, -1, 'prodaja', 'Vraćena porudžbina', o.no));
      o.status = s; (o.log = o.log || []).push({ t: new Date().toISOString(), s: msg || ST.order[s][0] }); save(); render(); orderDrawer(o.no); toast(`${o.no} · ${ST.order[s][0]}`);
    };
    $$('[data-st]', d).forEach(b => b.onclick = () => set(b.dataset.st));
    const n = $('#nextO', d); if (n) n.onclick = () => set(flow[ci + 1]);
    const cx = $('#cancelO', d); if (cx) cx.onclick = () => confirmBox(`Otkazati porudžbinu <b>${o.no}</b>? Proizvodi se vraćaju na stanje.`, 'Otkaži porudžbinu', () => set('cancel', 'Otkazana'));
    const rs = $('#restoreO', d); if (rs) rs.onclick = () => set('new', 'Vraćena u obradu');
    $('#cpCour', d).onclick = () => copy(courierText, 'Podaci za kurira kopirani');
  });
}
function newOrderDrawer() {
  const sel = {};
  const P = db.products.filter(p => p.active !== false);
  openDrawer(`${drH('Nova porudžbina', 'Za porudžbine primljene telefonom, Viberom ili u prodavnici')}
    <div class="dr-b">
      <div><p class="sec-t">Proizvodi</p><div class="lines" id="noItems">${P.map(p => `<div class="ln-i" style="grid-template-columns:44px 1fr auto"><img src="${imgSrc(p)}" alt=""><span><b>${esc(p.name.me)}</b><small>${esc(p.size)} · ${eur(p.price)} · ${isBundle(p) ? 'može se složiti ' + stk(p) : 'na stanju ' + stk(p)}</small></span><span style="display:flex;align-items:center;gap:6px"><button class="icon-btn" data-d="-1" data-id="${p.id}" style="width:34px;height:34px">−</button><b class="mono" data-q="${p.id}" style="min-width:20px;text-align:center">0</b><button class="icon-btn" data-d="1" data-id="${p.id}" style="width:34px;height:34px">+</button></span></div>`).join('')}</div></div>
      <div class="grid2"><label class="in"><span>Ime i prezime</span><input id="noName"></label><label class="in"><span>Telefon</span><input id="noPhone" inputmode="tel"></label></div>
      <div class="grid2"><label class="in"><span>Adresa</span><input id="noAddr"></label><label class="in"><span>Grad</span><select id="noCity">${(window.SOFIA_CITIES || []).map(c => `<option>${c}</option>`).join('')}</select></label></div>
      <label class="in"><span>Napomena</span><input id="noNote"></label>
      <label class="sw"><input type="checkbox" id="noFree"><i></i>Besplatna dostava</label>
      <div class="sum" id="noSum"></div>
    </div>
    <div class="dr-f"><button class="btn" data-close>Odustani</button><button class="btn primary" id="noSave">${I.check}Sačuvaj porudžbinu</button></div>`, d => {
    const upd = () => {
      const sub = Object.entries(sel).reduce((a, [id, qq]) => a + prod(id).price * qq, 0);
      const ship = !sub || $('#noFree', d).checked || sub >= S().freeShippingFrom ? 0 : S().shippingPrice;
      $('#noSum', d).innerHTML = `<div><span>Međuzbir</span><span>${eur(sub)}</span></div><div><span>Dostava</span><span>${ship ? eur(ship) : 'Besplatna'}</span></div><div class="t"><span>Ukupno</span><span>${eur(sub + ship)}</span></div>`;
      return { sub, ship };
    };
    $('#noItems', d).onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; const id = b.dataset.id; if (+b.dataset.d > 0 && !fitsStock(Object.assign({}, sel, { [id]: (sel[id] || 0) + 1 }))) return toast(stk(prod(id)) ? 'Nema dovoljno na stanju za još jedan komad (računajući i ostalo što je već izabrano)' : 'Proizvod nije na stanju — prvo unesite prijem robe', 'warn'); sel[id] = clamp((sel[id] || 0) + +b.dataset.d, 0, 999); if (!sel[id]) delete sel[id]; $(`[data-q="${id}"]`, d).textContent = sel[id] || 0; upd(); };
    $('#noFree', d).onchange = upd; upd();
    $('#noSave', d).onclick = () => {
      const name = $('#noName', d).value.trim(), phone = $('#noPhone', d).value.trim();
      if (!Object.keys(sel).length) return toast('Dodajte bar jedan proizvod', 'warn');
      if (!name || !phone) return toast('Unesite ime i telefon kupca', 'warn');
      const { sub, ship } = upd(); const dt = new Date();
      const no = 'SO-' + String(dt.getFullYear()).slice(2) + String(dt.getMonth() + 1).padStart(2, '0') + String(dt.getDate()).padStart(2, '0') + '-' + Math.floor(5000 + Math.random() * 4999);
      const items = Object.entries(sel).map(([id, qq]) => { const p = prod(id), it = { id, q: qq, price: p.price, name: p.name.me, size: p.size }, ps = partsSnap(p); if (ps) it.parts = ps; return it; });
      db.orders.unshift({ no, date: dt.toISOString(), customer: { name, phone, address: $('#noAddr', d).value.trim(), city: $('#noCity', d).value, note: $('#noNote', d).value.trim(), email: '' }, items, subtotal: sub, shipping: ship, total: sub + ship, pay: 'cod', status: 'conf', source: 'phone', lang: 'me', log: [{ t: dt.toISOString(), s: 'Unijeto ručno (telefon)' }] });
      items.forEach(i => itemMove(i, -1, 'prodaja', 'Porudžbina telefonom', no));
      save(); closeDrawer(); route = 'porudzbine'; location.hash = 'porudzbine'; render(); toast('Porudžbina ' + no + ' sačuvana');
    };
  });
}

/* ---------- UPITI I FIRME ---------- */
let ibTab = 'b2b', ibSel = null;
VIEWS.upiti = v => {
  const m = x => !q || JSON.stringify(x).toLowerCase().includes(q);
  const L = { inq: db.inquiries.filter(m), b2b: db.b2b.filter(m), wd: db.withdrawals.filter(m) };
  const nNew = k => L[k].filter(x => x.status === 'new').length;
  const list = L[ibTab];
  if (!ibSel || !list.find(x => x.id === ibSel)) ibSel = innerWidth > 900 && list[0] ? list[0].id : null;
  const item = x => ibTab === 'b2b' ? `<div class="ib-i ${x.status === 'new' ? 'unread' : ''} ${x.id === ibSel ? 'on' : ''}" data-ib="${x.id}"><div class="ib-top"><b>${esc(x.company)}</b><small>${fRel(x.date)}</small></div><p>${esc(SECTOR[x.sector] || '')} · ${esc(x.city)} · ${x.items.reduce((a, i) => a + i.q, 0)} kom</p><div>${pill('b2b', x.status)}</div></div>`
    : ibTab === 'inq' ? `<div class="ib-i ${x.status === 'new' ? 'unread' : ''} ${x.id === ibSel ? 'on' : ''}" data-ib="${x.id}"><div class="ib-top"><b>${esc(x.name)}</b><small>${fRel(x.date)}</small></div><p>${esc(x.msg)}</p><div style="display:flex;gap:6px;align-items:center">${pill('inq', x.status)}<small class="muted">${esc(INQ_TYPE[x.type] || '')}</small></div></div>`
    : `<div class="ib-i ${x.status === 'new' ? 'unread' : ''} ${x.id === ibSel ? 'on' : ''}" data-ib="${x.id}"><div class="ib-top"><b>${esc(x.name)}</b><small>${fRel(x.date)}</small></div><p>Porudžbina ${esc(x.order)} · ${esc(x.items)}</p><div>${pill('wd', x.status)}</div></div>`;
  v.innerHTML = `<div class="toolbar"><div class="chips" id="ibTabs">${[['b2b', 'Narudžbe preko fakture'], ['inq', 'Upiti sa sajta'], ['wd', 'Odustanci']].map(([k, l]) => `<button class="chip ${ibTab === k ? 'on' : ''}" data-t="${k}">${l}<sup>${nNew(k) ? nNew(k) + ' novo' : L[k].length}</sup></button>`).join('')}</div></div>
    <div class="inbox"><div class="ib-list" id="ibList">${list.map(item).join('') || `<div class="empty-s">${I.mail}<p>Nema stavki.</p></div>`}</div><div class="ib-det" id="ibDet"></div></div>`;
  $('#ibTabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; ibTab = b.dataset.t; ibSel = null; render(); };
  $('#ibList').onclick = e => { const it = e.target.closest('[data-ib]'); if (!it) return; ibSel = it.dataset.ib; if (innerWidth <= 900) { ibDrawer(); } else render(); };
  if (ibSel && innerWidth > 900) $('#ibDet').innerHTML = `<div class="card">${ibDetail()}</div>`, ibBind($('#ibDet'));
};
function ibFind() { return (ibTab === 'b2b' ? db.b2b : ibTab === 'inq' ? db.inquiries : db.withdrawals).find(x => x.id === ibSel); }
function ibDrawer() { const x = ibFind(); if (!x) return; openDrawer(`${drH(esc(x.company || x.name), fDate(x.date) + ' ' + fTime(x.date))}<div class="dr-b">${ibDetail(true)}</div>`, d => ibBind(d)); }
function ibDetail(inDrawer) {
  const x = ibFind(); if (!x) return '';
  const head = inDrawer ? '' : `<div class="card-h" style="margin-bottom:6px"><div><h3>${esc(x.company || x.name)}</h3><p>${fDate(x.date)} u ${fTime(x.date)} · ${x.source === 'web' ? 'sa sajta' : 'sa sajta (demo)'}</p></div></div>`;
  const contact = (ph, em) => `<div class="quick">${ph ? `<a class="btn sm" href="${telHref(ph)}">${I.phone}Pozovi</a><a class="btn sm" href="${viberHref(ph)}">${I.chat}Viber</a>` : ''}${em ? `<a class="btn sm" href="mailto:${esc(em)}">${I.mail}Odgovori emailom</a>` : ''}</div>`;
  if (ibTab === 'inq') return `${head}<div style="display:grid;gap:16px">
    <div class="msg">${esc(x.msg)}</div>
    <dl class="kv"><dt>Vrsta</dt><dd>${esc(INQ_TYPE[x.type] || '—')}</dd><dt>Telefon</dt><dd>${esc(x.phone || '—')}</dd><dt>Email</dt><dd>${esc(x.email || '—')}</dd></dl>${contact(x.phone, x.email)}
    <div><p class="sec-t">Status</p><div class="chips" data-ibst>${Object.entries(ST.inq).map(([k, [l]]) => `<button class="chip ${x.status === k ? 'on' : ''}" data-s="${k}">${l}</button>`).join('')}</div></div></div>`;
  if (ibTab === 'wd') return `${head}<div style="display:grid;gap:16px">
    <div class="banner" style="margin:0;background:var(--info-bg);color:var(--info)">${I.undo}<span>Rok za povraćaj novca: 14 dana od prijema izjave (do ${fDate(new Date(x.date).getTime() + 14 * DAY)}).</span></div>
    <dl class="kv"><dt>Porudžbina</dt><dd>${esc(x.order)}</dd><dt>Proizvodi</dt><dd>${esc(x.items)}</dd><dt>Adresa</dt><dd>${esc(x.address)}</dd><dt>Email</dt><dd>${esc(x.email)}</dd><dt>Račun za povraćaj</dt><dd>${esc(x.account || '—')}</dd></dl>${contact('', x.email)}
    <div><p class="sec-t">Status</p><div class="chips" data-ibst>${Object.entries(ST.wd).map(([k, [l]]) => `<button class="chip ${x.status === k ? 'on' : ''}" data-s="${k}">${l}</button>`).join('')}</div></div></div>`;
  const T = b2bTotals(x); const flow = ['new', 'offer', 'inv', 'paid', 'done']; const ci = flow.indexOf(x.status);
  return `${head}<div style="display:grid;gap:16px">
    ${x.status === 'rej' ? `<div class="banner" style="margin:0;background:var(--bad-bg);color:var(--bad)">${I.x}<span>Narudžba je odbijena.</span></div>` : `<div class="steps" data-b2bst>${flow.map((s, i) => `<button data-s="${s}" class="${i < ci ? 'done' : i === ci ? 'cur' : ''}"><i>${i < ci ? '✓' : i + 1}</i>${ST.b2b[s][0]}</button>`).join('')}</div>`}
    <dl class="kv"><dt>Firma</dt><dd>${esc(x.company)}</dd><dt>PIB</dt><dd>${esc(x.pib)}</dd>${x.pdv ? `<dt>PDV broj</dt><dd>${esc(x.pdv)}</dd>` : ''}<dt>Adresa</dt><dd>${esc(x.address)}, ${esc(x.city)}</dd><dt>Kontakt</dt><dd>${esc(x.person)} · ${esc(x.phone)}</dd><dt>Email</dt><dd>${esc(x.email)}</dd><dt>Djelatnost</dt><dd>${esc(SECTOR[x.sector] || '')}</dd><dt>Plaćanje</dt><dd>${x.pay === 'deferred' ? 'Odloženo' : 'Avansno, po predračunu'}</dd><dt>Dinamika</dt><dd>${{ once: 'Jednokratno', monthly: 'Mjesečno', custom: 'Po dogovoru' }[x.freq] || ''}</dd>${x.invoiceNo ? `<dt>Faktura</dt><dd>${esc(x.invoiceNo)}</dd>` : ''}${x.note ? `<dt>Napomena</dt><dd>${esc(x.note)}</dd>` : ''}</dl>
    ${contact(x.phone, x.email)}
    <div><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px"><p class="sec-t" style="margin:0">Ponuda</p><label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px">Rabat <input class="inp" id="b2bDisc" type="number" min="0" max="60" value="${x.discount || 0}" style="width:80px;height:36px"> %</label></div>
      <div class="lines">${T.lines.map(l => `<div class="ln-i"><img src="${imgSrc(l.p)}" alt=""><span><b>${esc(l.p.name.me)}</b><small>${l.p.size} · ${l.q} × ${eur(l.price)}${x.discount ? ` <s>${eur(l.p.price)}</s>` : ''}</small></span><b class="mono">${eur(l.total)}</b></div>`).join('')}</div></div>
    <div class="sum"><div><span>Osnovica (bez PDV)</span><span>${eur(T.net)}</span></div><div><span>PDV ${S().vat}%</span><span>${eur(T.vat)}</span></div><div><span>Zarada na ponudi</span><span>${eur(T.net - T.cost)}</span></div><div class="t"><span>Ukupno sa PDV</span><span>${eur(T.gross)}</span></div></div>
    <div class="quick"><button class="btn" id="cpOffer">${I.copy}Kopiraj ponudu</button>${x.status !== 'rej' ? `<button class="btn danger" id="rejB2b">${I.x}Odbij</button>` : `<button class="btn" id="unrejB2b">${I.undo}Vrati</button>`}${ci >= 0 && ci < 4 ? `<button class="btn primary" id="nextB2b">${I.check}${['Pošalji ponudu', 'Fakturiši', 'Označi plaćeno', 'Označi isporučeno'][ci]}</button>` : ''}</div>
  </div>`;
}
function ibBind(root) {
  const x = ibFind(); if (!x) return;
  if (x.status === 'new' && ibTab === 'inq') { x.status = 'open'; save(); navRender(); bellUpdate(); }
  const rerender = () => { save(); render(); if (drawerEl) { closeDrawer(true); ibDrawer(); } };
  const st = $('[data-ibst]', root); if (st) st.onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; x.status = b.dataset.s; rerender(); toast('Status: ' + b.textContent); };
  if (ibTab !== 'b2b') return;
  const setB = s => {
    if (s === 'inv' && !x.fix) { x.fix = {}; x.items.forEach(i => { const p = prod(i.id); if (p) { x.fix[i.id] = { price: p.price, cost: costP(p) }; const ps = partsSnap(p); if (ps) x.fix[i.id].parts = ps; } }); }
    const b2bItem = i => ({ id: i.id, q: i.q, parts: (x.fix && x.fix[i.id] && x.fix[i.id].parts) || undefined });
    if (s === 'inv' && !x.stockOut) { x.items.forEach(i => itemMove(b2bItem(i), -1, 'prodaja', 'Faktura ' + (x.invoiceNo || ''), x.company)); x.stockOut = true; }
    if (s === 'inv' && !x.invoiceNo) { const n = db.b2b.filter(b => b.invoiceNo).length + 31; x.invoiceNo = 'F-' + new Date().getFullYear() + '-' + String(n).padStart(3, '0'); x.invDate = new Date().toISOString(); }
    if (['rej', 'new', 'offer'].includes(s) && x.stockOut) { x.items.forEach(i => itemMove(b2bItem(i), 1, 'povrat', 'Storno fakture ' + x.invoiceNo, x.company)); x.stockOut = false; }
    if (['new', 'offer'].includes(s)) delete x.fix;
    x.status = s; (x.log = x.log || []).push({ t: new Date().toISOString(), s: ST.b2b[s][0] }); rerender(); toast(x.company + ' · ' + ST.b2b[s][0]);
  };
  const flow = ['new', 'offer', 'inv', 'paid', 'done']; const ci = flow.indexOf(x.status);
  const sb = $('[data-b2bst]', root); if (sb) sb.onclick = e => { const b = e.target.closest('[data-s]'); if (b) setB(b.dataset.s); };
  const nx = $('#nextB2b', root); if (nx) nx.onclick = () => setB(flow[ci + 1]);
  const rj = $('#rejB2b', root); if (rj) rj.onclick = () => confirmBox('Odbiti narudžbu firme <b>' + esc(x.company) + '</b>?', 'Odbij', () => setB('rej'));
  const ur = $('#unrejB2b', root); if (ur) ur.onclick = () => setB('new');
  const dc = $('#b2bDisc', root); if (dc) dc.onchange = () => { x.discount = clamp(+dc.value || 0, 0, 60); rerender(); };
  $('#cpOffer', root).onclick = () => { const T = b2bTotals(x); copy(`PONUDA — SOFIA prirodna sredstva za čišćenje\nZa: ${x.company}, PIB ${x.pib}\n\n${T.lines.map(l => `${l.p.name.me} ${l.p.size} — ${l.q} kom × ${eur(l.price)} = ${eur(l.total)}`).join('\n')}\n\nOsnovica: ${eur(T.net)}\nPDV ${S().vat}%: ${eur(T.vat)}\nUKUPNO: ${eur(T.gross)}\n\nRabat: ${x.discount || 0}% · Plaćanje: ${x.pay === 'deferred' ? 'odloženo' : 'avansno po predračunu'}\n${S().company.name} · ${S().phone} · ${S().email}`, 'Ponuda kopirana — nalijepite u email ili Viber'); };
}

/* ---------- PROIZVODI ---------- */
VIEWS.proizvodi = v => {
  const list = db.products.filter(p => !q || JSON.stringify(p.name).toLowerCase().includes(q)).sort((a, b) => (a.order || 0) - (b.order || 0));
  const nSets = db.products.filter(isSetP).length;
  v.innerHTML = `<div class="toolbar"><p class="muted">${db.products.filter(p => p.active !== false).length} aktivnih na sajtu${nSets ? ' · ' + nSets + (nSets % 10 === 1 && nSets % 100 !== 11 ? ' set' : (nSets % 10 >= 2 && nSets % 10 <= 4 && (nSets % 100 < 12 || nSets % 100 > 14)) ? ' seta' : ' setova') : ''} · promjene su odmah vidljive kupcima</p><div class="quick"><button class="btn" id="newSet">${I.box}Novi set</button><button class="btn primary" id="newP">${I.plus}Novi proizvod</button></div></div>
  <div class="pgrid">${list.map(p => { const st = stk(p), set = isSetP(p), co = costP(p), net = p.price / (1 + S().vat / 100), m = p.price ? (net - co) / net * 100 : 0; const lvl = st <= 0 ? 'out' : (!isBundle(p) && st <= minOf(p)) ? 'low' : ''; return `<div class="pc ${p.active === false ? 'off' : ''}${set ? ' is-set' : ''}">
    <div class="pc-img"><img src="${imgSrc(p)}" alt=""><div class="pc-tags">${set ? `<span class="pill p-conf">Set · ${setPcs(p)} kom</span>` : ''}${p.active === false ? '<span class="pill p-gray">Skriven</span>' : ''}${set && p.feat ? '<span class="pill p-ship">Na početnoj</span>' : ''}${!set && p.old ? '<span class="pill p-cancel">Akcija</span>' : ''}${p.badge === 'best' ? '<span class="pill p-done">Najbolja vrijednost</span>' : ''}</div></div>
    <div class="pc-b"><div class="pc-meta"><span>${esc(CAT[p.cat] || p.cat)}${set ? '' : ' · ' + esc(p.size)}</span><span>${isBundle(p) ? 'može se složiti ' + st : st + ' kom'}</span></div><h4>${esc(p.name.me)}</h4>
      ${set ? `<p class="set-mini">${(p.items || []).map(i => { const c = prod(i.id); return c ? `<span title="${esc(c.name.me)} ${esc(c.size)}"><img src="${imgSrc(c)}" alt="">${i.q > 1 ? `<i>${i.q}×</i>` : ''}</span>` : ''; }).join('')}</p>` : `<div class="stockbar ${lvl}"><i style="width:${clamp(st / Math.max(minOf(p) * 4, 1) * 100, 3, 100)}%"></i></div>`}
      <div class="pc-price"><b>${eur(p.price)}</b>${p.old ? `<s>${eur(p.old)}</s>` : ''}<em>${set && p.old ? 'ušteda ' + Math.round((1 - p.price / p.old) * 100) + '% · ' : ''}marža ${m.toFixed(0)}%</em></div>
      <div class="pc-act"><button class="btn sm" data-edit="${p.id}">${I.edit}Uredi</button><button class="btn sm" data-tog="${p.id}">${p.active === false ? 'Prikaži' : 'Sakrij'}</button></div></div></div>`; }).join('')}
    <button class="pc pc-new" id="newP2">${I.plus}<span>Dodaj proizvod</span></button><button class="pc pc-new" id="newSet2">${I.box}<span>Napravi set</span></button></div>`;
  $$('[data-edit]', v).forEach(b => b.onclick = () => productDrawer(b.dataset.edit));
  $$('[data-tog]', v).forEach(b => b.onclick = () => { const p = prod(b.dataset.tog); p.active = p.active === false; save(); render(); toast(p.active ? (isSetP(p) ? 'Set je vidljiv na sajtu' : 'Proizvod je vidljiv na sajtu') : (isSetP(p) ? 'Set je sakriven sa sajta' : 'Proizvod je sakriven sa sajta')); });
  $('#newP').onclick = $('#newP2').onclick = () => productDrawer(null);
  $('#newSet').onclick = $('#newSet2').onclick = () => setDrawer(null);
};
/* ---------- SETOVI: sastavljanje i uređivanje ---------- */
/* slika seta složena od fotografija proizvoda (kad klijent ne doda svoju) */
function setComposite(items) {
  const units = []; items.forEach(i => { const c = prod(i.id); if (c && c.img) for (let k = 0; k < Math.min(i.q, 2); k++) units.push(c); });
  const list = units.slice(0, 7); if (!list.length) return Promise.resolve('');
  const load = c => new Promise(res => { const im = new Image(); im.onload = () => res({ c, im }); im.onerror = () => res(null); im.src = imgSrc(c); });
  return Promise.all(list.map(load)).then(arr => {
    arr = arr.filter(Boolean); if (!arr.length) return '';
    const W = 1200, H = 860, base = 70, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    // veća pakovanja su viša; najviši u sredini, niži prema krajevima
    arr.forEach(u => { u.h = (u.c.big ? 690 : /500 ml|0,5|0\.5/.test(u.c.size || '') ? 520 : 610); u.w = u.h * u.im.width / u.im.height; });
    arr.sort((a, b) => b.h - a.h);
    const order = []; arr.forEach((u, i) => (i % 2 ? order.unshift(u) : order.push(u)));
    const total = order.reduce((a, u) => a + u.w, 0), n = order.length, room = W - 90;
    const overlap = n > 1 ? Math.max(0.14 * (total / n), (total - room) / (n - 1)) : 0;
    const span = total - overlap * (n - 1), k = span > room ? room / span : 1;
    let x = (W - span * k) / 2; order.forEach(u => { u.x = x; u.dw = u.w * k; u.dh = u.h * k; x += (u.w - overlap) * k; });
    // prvo krajnji, na kraju srednji — da srednji stoje ispred
    const mid = (n - 1) / 2; order.map((u, i) => ({ u, d: Math.abs(i - mid) })).sort((a, b) => b.d - a.d).forEach(({ u }) => {
      g.save(); g.filter = 'blur(14px)'; g.fillStyle = 'rgba(22,58,41,.20)'; g.beginPath(); g.ellipse(u.x + u.dw / 2, H - base + 6, u.dw * .42, 16, 0, 0, Math.PI * 2); g.fill(); g.restore();
      g.drawImage(u.im, u.x, H - base - u.dh, u.dw, u.dh);
    });
    // izrez na sadržaj, da set ispuni okvir na sajtu kao i ostale fotografije
    const x0 = Math.max(0, Math.floor(Math.min(...order.map(u => u.x)) - 28)), x1 = Math.min(W, Math.ceil(Math.max(...order.map(u => u.x + u.dw)) + 28)), y0 = Math.max(0, Math.floor(H - base - Math.max(...order.map(u => u.dh)) - 24)), y1 = Math.min(H, H - base + 44);
    const o2 = document.createElement('canvas'); o2.width = x1 - x0; o2.height = y1 - y0; o2.getContext('2d').drawImage(cv, x0, y0, o2.width, o2.height, 0, 0, o2.width, o2.height);
    let out = o2.toDataURL('image/webp', .9); if (!out.startsWith('data:image/webp')) out = o2.toDataURL('image/png');
    return out;
  }).catch(() => '');
}
const SET_CAT = { me: { kitchen: 'kuhinju', bath: 'kupatilo', glass: 'staklo', floor: 'podove', dish: 'posuđe', nero: 'dezinfekciju' }, en: { kitchen: 'kitchen', bath: 'bathroom', glass: 'glass', floor: 'floors', dish: 'dishes', nero: 'disinfection' }, ru: { kitchen: 'кухни', bath: 'ванной', glass: 'стёкол', floor: 'пола', dish: 'посуды', nero: 'дезинфекции' } };
function setAutoText(p) {
  const n = setPcs(p), cats = l => { const a = [...new Set(p.items.map(i => (prod(i.id) || {}).cat).filter(c => SET_CAT[l][c]))].map(c => SET_CAT[l][c]); return a.length > 1 ? a.slice(0, -1).join(', ') + { me: ' i ', en: ' and ', ru: ' и ' }[l] + a[a.length - 1] : (a[0] || ''); };
  const ruN = n % 10 === 1 && n % 100 !== 11 ? 'средство' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'средства' : 'средств';
  const short = { me: `${n} proizvoda u jednom paketu${cats('me') ? ' — za ' + cats('me') : ''}.`, en: `${n} products in one package${cats('en') ? ' — for ' + cats('en') : ''}.`, ru: `${n} ${ruN} в одном наборе${cats('ru') ? ' — для ' + cats('ru') : ''}.` };
  const lst = l => p.items.map(i => { const c = prod(i.id); return c ? `${i.q} × ${c.name[l] || c.name.me} ${c.size}` : ''; }).filter(Boolean).join(', ');
  const desc = { me: `U setu: ${lst('me')}. Blaga formula sa više od 98% sastojaka prirodnog porijekla.`, en: `In the set: ${lst('en')}. A gentle formula with more than 98% naturally derived ingredients.`, ru: `В наборе: ${lst('ru')}. Мягкая формула: более 98% ингредиентов природного происхождения.` };
  const use = { me: 'Svaki proizvod koristite prema uputstvu na etiketi. Čuvati van domašaja djece, na temperaturi od 5 do 25 °C.', en: 'Use each product according to its label. Keep out of reach of children, store at 5–25 °C.', ru: 'Используйте каждое средство согласно этикетке. Хранить в недоступном для детей месте при температуре 5–25 °C.' };
  return { short, desc, use };
}
function setDrawer(id) {
  const isNew = !id;
  const p = isNew ? { id: '', cat: 'set', size: '', price: 0, cost: 0, old: 0, stock: 0, min: null, img: '', autoImg: true, active: true, badge: '', scent: false, items: [], stockMode: 'items', feat: !db.products.some(isSetP), name: { me: '', en: '', ru: '' }, short: { me: '', en: '', ru: '' }, desc: { me: '', en: '', ru: '' }, use: { me: '', en: '', ru: '' }, order: db.products.length }
    : JSON.parse(JSON.stringify(prod(id)));
  ['name', 'short', 'desc', 'use'].forEach(k => { p[k] = Object.assign({ me: '', en: '', ru: '' }, p[k] || {}); });
  p.items = (p.items || []).filter(i => prod(i.id)); if (!p.stockMode) p.stockMode = 'items';
  const items0 = JSON.stringify(p.items), auto0 = isNew ? null : setAutoText(p);
  let lang = 'me', imgStale = false;
  const pool = db.products.filter(x => !isSetP(x)).sort((a, b) => (a.order || 0) - (b.order || 0));
  const qOf = pid => (p.items.find(i => i.id === pid) || { q: 0 }).q;
  const txt = () => `<div class="ltabs" id="sLang">${['me', 'en', 'ru'].map(l => `<button type="button" data-l="${l}" class="${l === lang ? 'on' : ''}">${{ me: 'Crnogorski', en: 'English', ru: 'Русский' }[l]}</button>`).join('')}</div>
    <div style="display:grid;gap:12px"><label class="in"><span>Naziv seta</span><input data-k="name" value="${esc(p.name[lang] || '')}" placeholder="${lang === 'me' ? 'npr. Eko set za kuhinju' : ''}"></label><label class="in"><span>Kratak opis (kartica i traka na početnoj)</span><textarea data-k="short" rows="2" style="min-height:64px" placeholder="Prazno = aplikacija sama napiše">${esc(p.short[lang] || '')}</textarea></label><label class="in"><span>Opis</span><textarea data-k="desc" placeholder="Prazno = aplikacija sama upiše šta je u setu">${esc(p.desc[lang] || '')}</textarea></label></div>`;
  openDrawer(`${drH(isNew ? 'Novi set' : esc(p.name.me), 'Izaberite proizvode i upišite cijenu — sajt sam prikazuje sastav, uštedu i ponudu u korpi')}
    <div class="dr-b">
      <div><p class="sec-t">1 · Šta je u setu</p><div class="lines set-pick" id="sItems">${pool.map(c => `<div class="ln-i${qOf(c.id) ? ' on' : ''}${c.active === false ? ' dim' : ''}" data-row="${c.id}" style="grid-template-columns:44px 1fr auto"><img src="${imgSrc(c)}" alt=""><span><b>${esc(c.name.me)}</b><small>${esc(c.size)} · ${eur(c.price)} · na stanju ${stk(c)}${c.active === false ? ' · skriven na sajtu' : ''}</small></span><span style="display:flex;align-items:center;gap:6px"><button type="button" class="icon-btn" data-d="-1" data-id="${c.id}" style="width:34px;height:34px">−</button><b class="mono" data-q="${c.id}" style="min-width:20px;text-align:center">${qOf(c.id)}</b><button type="button" class="icon-btn" data-d="1" data-id="${c.id}" style="width:34px;height:34px">+</button></span></div>`).join('')}</div></div>
      <div><p class="sec-t">2 · Cijena</p>
        <div class="grid2"><label class="in"><span>Cijena seta (€, sa PDV)</span><input id="sPrice" type="number" step="0.01" min="0" value="${p.price || ''}"></label>
          <div class="in"><span>Popust na zbir pojedinačnih cijena</span><div class="set-disc" id="sDisc">${[10, 15, 20, 25, 30].map(n => `<button type="button" data-p="${n}">−${n}%</button>`).join('')}<label class="set-own" title="Upišite svoj popust u procentima"><b>−</b><input id="sPct" type="number" min="0" max="90" step="0.5" inputmode="decimal" placeholder="svoj" aria-label="Svoj popust u procentima"><i>%</i></label></div><small id="sPctNote">Ponuđeni popusti zaokružuju cijenu na 10 centi; svoj popust se računa tačno u cent.</small></div></div>
        <div class="sum" id="sCalc" style="margin-top:12px"></div></div>
      <div><p class="sec-t">3 · Naziv i opis</p><div id="sTxt">${txt()}</div></div>
      <div><p class="sec-t">4 · Fotografija</p><div class="up"><div class="up-img" id="sBox">${p.img ? `<img src="${imgSrc(p)}" alt="">` : `<span class="muted small">Složiće se sama</span>`}</div><div style="display:grid;gap:8px"><p class="muted small" id="sImgNote"></p><div class="quick"><label class="btn">${I.plus}Svoja fotografija<input type="file" accept="image/*" id="sFile" hidden></label><button type="button" class="btn" id="sAuto">${I.box}Složi od proizvoda</button></div></div></div></div>
      <div><p class="sec-t">5 · Stanje</p><div class="set-mode" id="sMode">
        <label class="${p.stockMode !== 'own' ? 'on' : ''}"><input type="radio" name="sMode" value="items" ${p.stockMode !== 'own' ? 'checked' : ''}><span><b>Pakuje se iz zaliha proizvoda</b><small>Preporučeno. Set nema svoje stanje — kad se proda, skidaju se proizvodi koji su u njemu.</small></span></label>
        <label class="${p.stockMode === 'own' ? 'on' : ''}"><input type="radio" name="sMode" value="own" ${p.stockMode === 'own' ? 'checked' : ''}><span><b>Unaprijed upakovan</b><small>Set stoji na polici kao gotov paket i ima svoje stanje (prijem kroz Zalihe).</small></span></label></div>
        <p class="muted small" id="sStockInfo" style="margin-top:10px"></p>
        <label class="in" id="sStockWrap" style="margin-top:10px" hidden><span>${isNew || prod(id).stockMode !== 'own' ? 'Početna zaliha gotovih setova (kom)' : 'Na stanju (kom)'}</span><input id="sStock" type="number" min="0" value="${isNew ? 0 : (+prod(id).stock || 0)}" ${isNew || prod(id).stockMode !== 'own' ? '' : 'disabled'}></label></div>
      <div style="display:flex;gap:22px;flex-wrap:wrap;align-items:center"><label class="sw"><input type="checkbox" id="sAct" ${p.active !== false ? 'checked' : ''}><i></i>Vidljiv na sajtu</label><label class="sw"><input type="checkbox" id="sFeat" ${p.feat ? 'checked' : ''}><i></i>Istakni na početnoj</label><label class="sw"><input type="checkbox" id="sBest" ${p.badge === 'best' ? 'checked' : ''}><i></i>„Najbolja vrijednost“</label><label class="in" style="width:110px"><span>Redoslijed</span><input id="sOrder" type="number" value="${p.order || 0}"></label></div>
    </div>
    <div class="dr-f">${isNew ? '' : `<button class="btn danger" id="sDel" style="margin-right:auto">${I.trash}Obriši</button>`}<button class="btn" data-close>Odustani</button><button class="btn primary" id="sSave">${I.check}Sačuvaj set</button></div>`, d => {
    const mode = () => $('input[name=sMode]:checked', d).value;
    const calc = () => {
      const sum = setSumP(p), pr = +$('#sPrice', d).value || 0, pcs = setPcs(p), co = +p.items.reduce((a, i) => a + (+(prod(i.id) || {}).cost || 0) * i.q, 0).toFixed(2), net = pr / (1 + S().vat / 100), save = +(sum - pr).toFixed(2);
      $('#sCalc', d).innerHTML = pcs ? `<div><span>U setu</span><span>${pcs} kom · ${p.items.length} ${p.items.length === 1 ? 'proizvod' : 'različitih'}</span></div><div><span>Pojedinačno (zbir cijena)</span><span>${eur(sum)}</span></div>
        <div><span>Kupac štedi</span><span style="color:${save > 0 ? 'var(--ok)' : 'var(--bad)'}">${pr ? (save > 0 ? eur(save) + ' · ' + Math.round(save / sum * 100) + '%' : 'nema uštede — cijena nije niža od zbira') : '—'}</span></div>
        <div><span>Nabavna vrijednost</span><span>${eur(co)}</span></div><div class="t"><span>Zarada po setu</span><span>${pr ? eur(net - co) + ' · marža ' + (net ? ((net - co) / net * 100).toFixed(0) : 0) + '%' : '—'}</span></div>` : `<div><span>Dodajte proizvode dugmetom +</span><span></span></div>`;
      const n = p.items.length ? Math.max(0, Math.min(...p.items.map(i => Math.floor(stk(prod(i.id)) / i.q)))) : 0, lim = p.items.map(i => ({ c: prod(i.id), n: Math.floor(stk(prod(i.id)) / i.q) })).sort((a, b) => a.n - b.n)[0];
      $('#sStockInfo', d).textContent = mode() === 'own' ? 'Stanje gotovih setova se vodi posebno i ne zavisi od stanja pojedinačnih proizvoda.' : (p.items.length ? `Od trenutnih zaliha može se složiti ${n} ${n === 1 ? 'set' : 'setova'}${lim && lim.c ? ' — ograničava: ' + lim.c.name.me + ' ' + lim.c.size + ' (' + stk(lim.c) + ' kom)' : ''}.` : '');
      $('#sStockWrap', d).hidden = mode() !== 'own';
      $$('#sMode label', d).forEach(l => l.classList.toggle('on', $('input', l).checked));
      $('#sImgNote', d).innerHTML = p.autoImg || !p.img ? 'Sliku aplikacija sama slaže od fotografija proizvoda u setu. Možete dodati i svoju.' : (imgStale ? '<b style="color:var(--bad)">Sastav je promijenjen — fotografija možda više ne odgovara.</b> Dodajte novu ili kliknite „Složi od proizvoda“.' : 'Koristi se vaša fotografija. „Složi od proizvoda“ je zamjenjuje automatskom.');
    };
    const redraw = async () => { if (!(p.autoImg || !p.img)) return; const u = await setComposite(p.items); if (u) { p.img = u; p.autoImg = true; $('#sBox', d).innerHTML = `<img src="${u}" alt="">`; } else if (!p.items.length) { p.img = ''; $('#sBox', d).innerHTML = `<span class="muted small">Složiće se sama</span>`; } };
    $('#sItems', d).onclick = e => {
      const b = e.target.closest('[data-d]'); if (!b) return; const pid = b.dataset.id, n = clamp(qOf(pid) + +b.dataset.d, 0, 9);
      p.items = p.items.filter(i => i.id !== pid); if (n) p.items.push({ id: pid, q: n });
      p.items.sort((a, b2) => pool.findIndex(x => x.id === a.id) - pool.findIndex(x => x.id === b2.id));
      $(`[data-q="${pid}"]`, d).textContent = n; $(`[data-row="${pid}"]`, d).classList.toggle('on', n > 0);
      imgStale = !p.autoImg && !!p.img && JSON.stringify(p.items) !== items0; if (pct !== null) applyPct(pct, true); calc(); redraw();
    };
    /* popust u procentima: ponuđeni ili svoj. Izabrani procenat se pamti, pa cijena prati izmjene sastava;
       čim se cijena upiše ručno, vodi cijena, a polje za procenat samo pokazuje koliki je to popust. */
    let pct = null, exact = false;
    const pctUI = () => { $$('#sDisc [data-p]', d).forEach(b => b.classList.toggle('on', pct !== null && !exact && +b.dataset.p === pct)); $('.set-own', d).classList.toggle('on', pct !== null && exact); };
    const showPct = () => { const sum = setSumP(p), pr = +$('#sPrice', d).value || 0, el = $('#sPct', d); if (document.activeElement === el) return; if (pct !== null) { el.value = String(pct); return; } el.value = sum && pr && pr < sum ? String(Math.round((1 - pr / sum) * 1000) / 10) : ''; };
    function applyPct(n, quiet, own) {
      const sum = setSumP(p);
      if (!sum) { if (!quiet) toast('Prvo dodajte proizvode u set', 'warn'); return false; }
      if (own !== undefined) exact = own;
      const raw = sum * (1 - n / 100);
      pct = n; $('#sPrice', d).value = (exact ? Math.round(raw * 100 + 1e-6) / 100 : Math.round(raw * 10 + 1e-6) / 10).toFixed(2); pctUI(); showPct(); return true;
    }
    $('#sDisc', d).onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; if (applyPct(+b.dataset.p, false, false)) calc(); };
    $('#sPct', d).addEventListener('input', e => {
      const raw = e.target.value.replace(',', '.'); if (raw === '') { pct = null; pctUI(); return; }
      const n = +raw; if (!(n >= 0)) return;
      if (n > 90) { e.target.value = '90'; toast('Najveći popust je 90%', 'warn'); }
      if (applyPct(Math.min(90, n), false, true)) calc();
    });
    $('#sPct', d).addEventListener('blur', showPct);
    $('#sPrice', d).addEventListener('input', () => { pct = null; pctUI(); showPct(); calc(); }); $('#sMode', d).onchange = calc;
    const grab = () => $$('#sTxt [data-k]', d).forEach(el => p[el.dataset.k][lang] = el.value);
    $('#sTxt', d).addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; grab(); lang = b.dataset.l; $('#sTxt', d).innerHTML = txt(); });
    $('#sFile', d).onchange = async e => { const f = e.target.files[0]; if (!f) return; try { p.img = await compressImg(f); p.autoImg = false; imgStale = false; $('#sBox', d).innerHTML = `<img src="${p.img}" alt="">`; calc(); } catch (x) { toast('Slika nije učitana', 'warn'); } };
    $('#sAuto', d).onclick = async () => { if (!p.items.length) return toast('Prvo dodajte proizvode u set', 'warn'); p.autoImg = true; p.img = ''; imgStale = false; await redraw(); calc(); };
    calc(); showPct(); if (isNew || !p.img) redraw();
    $('#sSave', d).onclick = async () => {
      grab();
      const pr = +$('#sPrice', d).value || 0, pcs = setPcs(p), sum = setSumP(p);
      if (pcs < 2) return toast('Set mora imati najmanje dva komada — dodajte proizvode dugmetom +', 'warn');
      if (!p.name.me.trim()) return toast('Upišite naziv seta', 'warn');
      if (!(pr > 0)) return toast('Upišite cijenu seta', 'warn');
      // tekstovi koje je aplikacija sama napisala prate sastav; ono što ste sami upisali se ne dira
      const at = setAutoText(p);
      const cat0 = (window.SOFIA_CATALOG || []).find(x => x.id === p.id), changed = JSON.stringify(p.items) !== items0;
      ['short', 'desc', 'use'].forEach(k => ['me', 'en', 'ru'].forEach(l => { const cur = (p[k][l] || '').trim(); if (!cur || (auto0 && cur === auto0[k][l]) || (changed && cat0 && cat0[k] && cur === cat0[k][l])) p[k][l] = at[k][l]; }));
      ['en', 'ru'].forEach(l => { if (!p.name[l]) p.name[l] = p.name.me; });
      if ((p.autoImg || !p.img) && (JSON.stringify(p.items) !== items0 || !p.img || !/^(data:|uploads\/|assets\/)/.test(p.img))) { const u = await setComposite(p.items); if (u) { p.img = u; p.autoImg = true; } }
      Object.assign(p, { cat: 'set', size: pcs + ' kom', price: pr, old: sum > pr + 0.004 ? sum : 0, cost: +p.items.reduce((a, i) => a + (+(prod(i.id) || {}).cost || 0) * i.q, 0).toFixed(2), stockMode: mode(), active: $('#sAct', d).checked, feat: $('#sFeat', d).checked, badge: $('#sBest', d).checked ? 'best' : '', order: +$('#sOrder', d).value || 0, min: null });
      if (isNew) {
        p.id = 'set-' + (p.name.me.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').replace(/^set-?/, '').slice(0, 26) || 'novi') + '-' + Math.random().toString(36).slice(2, 5);
        p.stock = 0; db.products.push(p);
        if (p.stockMode === 'own') { const n = Math.max(0, Math.round(+$('#sStock', d).value || 0)); if (n) { p.stock = n; db.moves.unshift({ id: uid('MV'), date: new Date().toISOString(), pid: p.id, qty: n, type: 'prijem', cost: p.cost, note: 'Početna zaliha seta', ref: '' }); } }
      } else {
        const cur = prod(id), was = cur.stockMode === 'own' ? 'own' : 'items', keep = +cur.stock || 0;
        Object.keys(cur).forEach(k => { if (!(k in p)) delete cur[k]; }); Object.assign(cur, p, { stock: keep });
        if (was !== 'own' && p.stockMode === 'own') { const n = Math.max(0, Math.round(+$('#sStock', d).value || 0)), diff = n - keep; if (diff) { cur.stock = keep; stockMove(id, diff, diff > 0 ? 'prijem' : 'korekcija', 'Set prelazi na svoje stanje', ''); } }
      }
      if (p.feat) db.products.forEach(x => { if (isSetP(x) && x.id !== p.id && x.feat) x.feat = false; });
      syncSetPrices();
      if (save() !== false) { closeDrawer(); render(); toast(isNew ? '<b>Set je na sajtu</b>Kupci ga vide u prodavnici' + (p.feat ? ' i na početnoj' : '') + '.' : 'Izmjene seta sačuvane — vidljive na sajtu', 'ok', isNew); if (!(sum > pr)) toast('Cijena seta nije niža od zbira pojedinačnih cijena — sajt neće prikazati uštedu.', 'warn', true); }
    };
    const del = $('#sDel', d); if (del) del.onclick = () => confirmBox(`Obrisati set <b>${esc(p.name.me)}</b>? Proizvodi iz seta ostaju. Ako želite samo da ga uklonite sa sajta, koristite „Sakrij“.`, 'Obriši', () => { db.products = db.products.filter(x => x.id !== id); save(); render(); toast('Set obrisan'); });
  });
}

function compressImg(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader(); fr.onerror = rej;
    fr.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 900 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); let u = c.toDataURL('image/webp', .82); if (!u.startsWith('data:image/webp')) u = c.toDataURL('image/png'); res(u); }; im.onerror = rej; im.src = fr.result; };
    fr.readAsDataURL(file);
  });
}
function productDrawer(id) {
  if (id && isSetP(prod(id))) return setDrawer(id);
  const isNew = !id; const img0 = isNew ? '' : prod(id).img; const p = isNew ? { id: '', cat: 'kitchen', size: '750 ml', price: 0, cost: 0, old: 0, stock: 0, min: null, img: '', active: true, badge: '', scent: false, name: { me: '', en: '', ru: '' }, short: { me: '', en: '', ru: '' }, desc: { me: '', en: '', ru: '' }, use: { me: '', en: '', ru: '' }, order: db.products.length } : JSON.parse(JSON.stringify(prod(id)));
  let lang = 'me';
  const txt = () => `<div class="ltabs" id="pLang">${['me', 'en', 'ru'].map(l => `<button type="button" data-l="${l}" class="${l === lang ? 'on' : ''}">${{ me: 'Crnogorski', en: 'English', ru: 'Русский' }[l]}</button>`).join('')}</div>
    <div style="display:grid;gap:12px"><label class="in"><span>Naziv</span><input data-k="name" value="${esc(p.name[lang] || '')}"></label><label class="in"><span>Kratak opis (kartica)</span><textarea data-k="short" rows="2" style="min-height:64px">${esc(p.short[lang] || '')}</textarea></label><label class="in"><span>Opis</span><textarea data-k="desc">${esc(p.desc[lang] || '')}</textarea></label><label class="in"><span>Upotreba</span><textarea data-k="use" style="min-height:64px">${esc(p.use[lang] || '')}</textarea></label></div>`;
  openDrawer(`${drH(isNew ? 'Novi proizvod' : esc(p.name.me), isNew ? 'Popunite podatke — proizvod se odmah pojavljuje na sajtu' : 'Izmjene se odmah primjenjuju na sajtu')}
    <div class="dr-b">
      <div class="up"><div class="up-img" id="upBox">${p.img ? `<img src="${imgSrc(p)}" alt="">` : `<span class="muted small">Bez slike</span>`}</div><div style="display:grid;gap:8px"><p class="sec-t" style="margin:0">Fotografija</p><p class="muted small">PNG ili JPG, najbolje sa prozirnom ili svijetlom pozadinom. Slika se automatski smanjuje i optimizuje.</p><label class="btn" style="justify-self:start">${I.plus}Izaberi sliku<input type="file" accept="image/*" id="upFile" hidden></label></div></div>
      <div class="grid3"><label class="in"><span>Kategorija</span><select id="pCat">${Object.entries(CAT).filter(([k]) => k !== 'set').map(([k, l]) => `<option value="${k}" ${p.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="in"><span>Pakovanje</span><input id="pSize" value="${esc(p.size)}"></label><label class="in"><span>Redoslijed</span><input id="pOrder" type="number" value="${p.order || 0}"></label></div>
      <div class="grid3"><label class="in"><span>Cijena (€, sa PDV)</span><input id="pPrice" type="number" step="0.01" value="${p.price}"></label><label class="in"><span>Stara cijena (akcija)</span><input id="pOld" type="number" step="0.01" value="${p.old || ''}" placeholder="—"></label><label class="in"><span>Nabavna cijena (€)</span><input id="pCost" type="number" step="0.01" value="${p.cost}"></label></div>
      <div class="sum" id="pCalc"></div>
      <div class="grid2"><label class="in"><span>Na stanju (kom)</span><input id="pStock" type="number" value="${p.stock}" ${isNew ? '' : 'disabled'}><small>${isNew ? 'Početna zaliha' : 'Stanje se mijenja kroz Zalihe → Prijem / Otpis'}</small></label><label class="in"><span>Upozori ispod (kom)</span><input id="pMin" type="number" min="0" value="${p.min ?? ''}" placeholder="Kao za sve: ${S().lowStock}"><small>Prazno = opšte pravilo iz Podešavanja (${S().lowStock} kom)</small></label></div>
      <div style="display:flex;gap:22px;flex-wrap:wrap"><label class="sw"><input type="checkbox" id="pAct" ${p.active !== false ? 'checked' : ''}><i></i>Vidljiv na sajtu</label><label class="sw"><input type="checkbox" id="pBest" ${p.badge === 'best' ? 'checked' : ''}><i></i>„Najbolja vrijednost“</label><label class="sw"><input type="checkbox" id="pLav" ${p.scent ? 'checked' : ''}><i></i>Miris lavande</label></div>
      <div id="pTxt">${txt()}</div>
    </div>
    <div class="dr-f">${isNew ? '' : `<button class="btn danger" id="pDel" style="margin-right:auto">${I.trash}Obriši</button>`}<button class="btn" data-close>Odustani</button><button class="btn primary" id="pSave">${I.check}Sačuvaj</button></div>`, d => {
    const calc = () => { const pr = +$('#pPrice', d).value || 0, co = +$('#pCost', d).value || 0, net = pr / (1 + S().vat / 100); $('#pCalc', d).innerHTML = `<div><span>Cijena bez PDV</span><span>${eur(net)}</span></div><div><span>Zarada po komadu</span><span>${eur(net - co)}</span></div><div class="t"><span>Marža</span><span>${net ? ((net - co) / net * 100).toFixed(0) : 0}%</span></div>`; };
    ['#pPrice', '#pCost'].forEach(s => $(s, d).addEventListener('input', calc)); calc();
    const grab = () => $$('#pTxt [data-k]', d).forEach(el => p[el.dataset.k][lang] = el.value);
    $('#pTxt', d).addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; grab(); lang = b.dataset.l; $('#pTxt', d).innerHTML = txt(); });
    const handle = async f => { if (!f) return; try { p.img = await compressImg(f); $('#upBox', d).innerHTML = `<img src="${p.img}" alt="">`; anim($('#upBox img', d), [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }]); } catch (e) { toast('Slika nije učitana', 'warn'); } };
    $('#upFile', d).onchange = e => handle(e.target.files[0]);
    const box = $('#upBox', d); box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('drag'); }); box.addEventListener('dragleave', () => box.classList.remove('drag')); box.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('drag'); handle(e.dataTransfer.files[0]); });
    $('#pSave', d).onclick = () => {
      grab();
      if (!p.name.me.trim()) return toast('Unesite naziv proizvoda', 'warn');
      ['en', 'ru'].forEach(l => ['name', 'short', 'desc', 'use'].forEach(k => { if (!p[k][l]) p[k][l] = p[k].me; }));
      Object.assign(p, { cat: $('#pCat', d).value, size: $('#pSize', d).value.trim(), order: +$('#pOrder', d).value || 0, price: +$('#pPrice', d).value || 0, old: +$('#pOld', d).value || 0, cost: +$('#pCost', d).value || 0, min: $('#pMin', d).value === '' ? null : Math.max(0, +$('#pMin', d).value), active: $('#pAct', d).checked, badge: $('#pBest', d).checked ? 'best' : '', scent: $('#pLav', d).checked });
      if (isNew) { p.id = p.name.me.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) + '-' + Math.random().toString(36).slice(2, 5); p.stock = +$('#pStock', d).value || 0; db.products.push(p); if (p.stock) db.moves.unshift({ id: uid('MV'), date: new Date().toISOString(), pid: p.id, qty: p.stock, type: 'prijem', cost: p.cost, note: 'Početna zaliha', ref: '' }); }
      else { const i = db.products.findIndex(x => x.id === id); db.products[i] = Object.assign(db.products[i], p, { stock: db.products[i].stock }); }
      syncSetPrices();                                 // promjena cijene mijenja i „pojedinačno“ u setovima koji sadrže ovaj proizvod
      // nova fotografija proizvoda → nova automatska slika setova u kojima je taj proizvod
      if (!isNew && p.img !== img0) setsWith(id).filter(x => x.autoImg).forEach(x => setComposite(x.items).then(u => { if (u && prod(x.id)) { prod(x.id).img = u; save(); if (route === 'proizvodi' && !drawerEl) render(); } }));
      if (save() !== false) { closeDrawer(); render(); toast(isNew ? 'Proizvod dodat na sajt' : 'Izmjene sačuvane — vidljive na sajtu'); }
    };
    const del = $('#pDel', d); if (del) del.onclick = () => { const used = setsWith(id); if (used.length) return toast(`<b>Proizvod je u setu</b>Prvo ga izbacite iz: ${used.map(x => esc(x.name.me)).join(', ')}`, 'warn', true); delProduct(); };
    const delProduct = () => confirmBox(`Obrisati proizvod <b>${esc(p.name.me)}</b>? Ako želite samo da ga uklonite sa sajta, koristite „Sakrij“.`, 'Obriši', () => { db.products = db.products.filter(x => x.id !== id); save(); render(); toast('Proizvod obrisan'); });
  });
}

/* ---------- ZALIHE ---------- */
VIEWS.zalihe = v => {
  const P = db.products.filter(p => !isBundle(p) && (!q || JSON.stringify(p.name).toLowerCase().includes(q)));
  const B = db.products.filter(isBundle);
  const pcs = P.reduce((a, p) => a + p.stock, 0), valC = P.reduce((a, p) => a + p.stock * p.cost, 0), valR = P.reduce((a, p) => a + p.stock * p.price, 0), low = P.filter(p => p.stock <= minOf(p)).length;
  const sold30 = id => validOrders().filter(o => Date.now() - new Date(o.date) < 30 * DAY).reduce((a, o) => a + o.items.filter(i => i.id === id).reduce((x, i) => x + i.q, 0), 0);
  const TYPE = { prijem: ['Prijem', 'p-done'], prodaja: ['Prodaja', 'p-conf'], otpis: ['Otpis', 'p-cancel'], korekcija: ['Korekcija', 'p-gray'], povrat: ['Povrat', 'p-ship'] };
  v.innerHTML = `<div class="row r-kpi">
    <div class="kpi hero"><small><i>${I.box}</i>Komada na stanju</small><b>${num(pcs)}</b></div>
    <div class="kpi"><small><i>${I.coin}</i>Vrijednost (nabavna)</small><b>${eur0(valC)}</b></div>
    <div class="kpi"><small><i>${I.coin}</i>Vrijednost (prodajna)</small><b>${eur0(valR)}</b></div>
    <div class="kpi"><small><i>${I.alert}</i>Ispod minimuma</small><b>${low}</b></div></div>
  <div class="toolbar"><h3 class="serif" style="font-size:26px;color:var(--green-deep)">Stanje po proizvodu</h3><div class="quick"><button class="btn" data-mv="otpis">${I.down}Otpis</button><button class="btn" data-mv="korekcija">${I.edit}Popis / korekcija</button><button class="btn primary" data-mv="prijem">${I.plus}Prijem robe</button></div></div>
  <div class="card" style="padding:8px;margin-bottom:18px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Proizvod</th><th>Stanje</th><th class="num">Upozori ispod</th><th class="num">Prodato 30 dana</th><th class="num">Dovoljno za</th><th class="num">Vrijednost</th><th>Status</th></tr></thead><tbody>
    ${P.map(p => { const s30 = sold30(p.id), days = s30 ? Math.round(p.stock / (s30 / 30)) : null; return `<tr class="clk" data-mvp="${p.id}"><td><div style="display:flex;align-items:center;gap:12px"><img src="${imgSrc(p)}" alt="" style="width:38px;height:44px;object-fit:contain;background:var(--blush-2);border-radius:10px;padding:3px"><span><b>${esc(p.name.me)}</b><small>${esc(p.size)}</small></span></div></td><td style="min-width:150px"><b class="mono">${p.stock}</b> kom<div class="stockbar ${p.stock <= 0 ? 'out' : p.stock <= minOf(p) ? 'low' : ''}" style="margin-top:6px"><i style="width:${clamp(p.stock / Math.max(minOf(p) * 4, 1) * 100, 3, 100)}%"></i></div></td><td class="num">${minOf(p)}</td><td class="num">${s30}</td><td class="num">${days === null ? '—' : days + ' dana'}</td><td class="num">${eur(p.stock * p.cost)}</td><td>${p.stock <= 0 ? '<span class="pill p-cancel">Nema</span>' : p.stock <= minOf(p) ? '<span class="pill p-ship">Naručiti</span>' : '<span class="pill p-done">U redu</span>'}</td></tr>`; }).join('')}
  </tbody></table></div><div class="mlist">${P.map(p => `<div class="mcard" data-mvp="${p.id}"><div class="mc-top"><span style="display:flex;gap:10px;align-items:center"><img src="${imgSrc(p)}" alt="" style="width:34px;height:40px;object-fit:contain"><b>${esc(p.name.me)}</b></span>${p.stock <= 0 ? '<span class="pill p-cancel">Nema</span>' : p.stock <= minOf(p) ? '<span class="pill p-ship">Naručiti</span>' : '<span class="pill p-done">U redu</span>'}</div><div class="stockbar ${p.stock <= minOf(p) ? 'low' : ''}"><i style="width:${clamp(p.stock / Math.max(minOf(p) * 4, 1) * 100, 3, 100)}%"></i></div><div class="mc-bot"><small class="muted">${p.size} · upozori ispod ${minOf(p)}</small><b class="mono">${p.stock} kom</b></div></div>`).join('')}</div></div>
  ${B.length ? `<div class="card" style="margin-bottom:18px"><div class="card-h"><div><h3>Setovi</h3><p>Pakuju se iz zaliha proizvoda — nemaju svoje stanje. Prodaja seta skida proizvode koji su u njemu.</p></div></div>
    <div class="lines">${B.map(p => { const n = stk(p), lim = p.items.map(i => ({ c: prod(i.id), n: prod(i.id) ? Math.floor((+prod(i.id).stock || 0) / i.q) : 0 })).sort((a, b) => a.n - b.n)[0]; return `<div class="ln-i clk" data-setedit="${p.id}"><img src="${imgSrc(p)}" alt=""><span><b>${esc(p.name.me)}</b><small>${p.items.map(i => { const c = prod(i.id); return i.q + '× ' + esc(c ? c.name.me + ' ' + c.size : 'obrisan proizvod'); }).join(' · ')}</small></span><span style="text-align:right"><b class="mono">${n}</b><small>${n > 0 ? 'može se složiti' : 'ne može se složiti'}${lim && lim.c ? ' · ograničava: ' + esc(lim.c.name.me) + ' ' + esc(lim.c.size) : ''}</small></span></div>`; }).join('')}</div></div>` : ''}
  <div class="card"><div class="card-h"><h3>Kretanje robe</h3><p>Poslednjih 60 promjena</p></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Datum</th><th>Proizvod</th><th>Vrsta</th><th class="num">Količina</th><th>Napomena</th></tr></thead><tbody>
    ${db.moves.slice(0, 60).map(m => { const p = prod(m.pid); return `<tr><td>${fDate(m.date)}<small>${fTime(m.date)}</small></td><td><b>${esc(p ? p.name.me : m.pid)}</b><small>${p ? p.size : ''}</small></td><td>${(t => `<span class="pill ${t[1]}">${t[0]}</span>`)(TYPE[m.type] || [m.type, 'p-gray'])}</td><td class="num"><b class="mono" style="color:${m.qty > 0 ? 'var(--ok)' : 'var(--bad)'}">${m.qty > 0 ? '+' : ''}${m.qty}</b></td><td>${esc(m.note || '')}${m.ref ? `<small>${esc(m.ref)}</small>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div><div class="mlist">${db.moves.slice(0, 30).map(m => { const p = prod(m.pid); return `<div class="mcard"><div class="mc-top"><b>${esc(p ? p.name.me : m.pid)}</b><b class="mono" style="color:${m.qty > 0 ? 'var(--ok)' : 'var(--bad)'}">${m.qty > 0 ? '+' : ''}${m.qty}</b></div><div class="mc-bot"><small class="muted">${fDate(m.date)} · ${esc(m.note || '')}</small>${(t => `<span class="pill ${t[1]}">${t[0]}</span>`)(TYPE[m.type] || [m.type, 'p-gray'])}</div></div>`; }).join('')}</div></div>`;
  $$('[data-mv]', v).forEach(b => b.onclick = () => moveDrawer(b.dataset.mv));
  $$('[data-mvp]', v).forEach(r => r.onclick = () => moveDrawer('prijem', r.dataset.mvp));
  $$('[data-setedit]', v).forEach(r => r.onclick = () => setDrawer(r.dataset.setedit));
};
function moveDrawer(type, pid) {
  const T = { prijem: ['Prijem robe', 'Roba stigla od proizvođača — dodaje se na stanje'], otpis: ['Otpis', 'Oštećena, istekla ili izgubljena roba — skida se sa stanja'], korekcija: ['Popis / korekcija', 'Upišite stvarno stanje nakon popisa'] }[type];
  openDrawer(`${drH(T[0], T[1])}<div class="dr-b">
    <div class="chips" id="mvT">${['prijem', 'otpis', 'korekcija'].map(k => `<button class="chip ${k === type ? 'on' : ''}" data-t="${k}">${{ prijem: 'Prijem', otpis: 'Otpis', korekcija: 'Korekcija' }[k]}</button>`).join('')}</div>
    <label class="in"><span>Proizvod</span><select id="mvP">${db.products.filter(p => !isBundle(p)).map(p => `<option value="${p.id}" ${p.id === pid ? 'selected' : ''}>${esc(p.name.me)} · ${p.size} (stanje ${p.stock})</option>`).join('')}</select></label>
    <div class="grid2"><label class="in"><span>${type === 'korekcija' ? 'Stvarno stanje (kom)' : 'Količina (kom)'}</span><input id="mvQ" type="number" min="0" value="${type === 'prijem' ? 50 : ''}"></label>${type === 'prijem' ? `<label class="in"><span>Nabavna cijena (€/kom)</span><input id="mvC" type="number" step="0.01"></label>` : '<span></span>'}</div>
    <label class="in"><span>${type === 'prijem' ? 'Dokument (ulazna faktura / otpremnica)' : 'Razlog'}</span><input id="mvN" placeholder="${type === 'prijem' ? 'npr. UL-2026-24, Biounik d.o.o.' : 'npr. oštećeno u transportu'}"></label>
    <div class="sum" id="mvSum"></div></div>
    <div class="dr-f"><button class="btn" data-close>Odustani</button><button class="btn primary" id="mvSave">${I.check}Sačuvaj</button></div>`, d => {
    $('#mvT', d).onclick = e => { const b = e.target.closest('[data-t]'); if (b) moveDrawer(b.dataset.t, $('#mvP', d).value); };
    const upd = () => { const p = prod($('#mvP', d).value), qq = +$('#mvQ', d).value || 0; const c = $('#mvC', d); if (c && !c.value) c.value = p.cost; const after = type === 'korekcija' ? qq : type === 'prijem' ? p.stock + qq : Math.max(0, p.stock - qq); $('#mvSum', d).innerHTML = `<div><span>Trenutno stanje</span><span>${p.stock} kom</span></div><div class="t"><span>Novo stanje</span><span>${after} kom</span></div>`; };
    ['#mvP', '#mvQ'].forEach(s => $(s, d).addEventListener('input', upd)); $('#mvP', d).addEventListener('change', () => { const c = $('#mvC', d); if (c) c.value = ''; upd(); }); upd();
    $('#mvSave', d).onclick = () => {
      const p = prod($('#mvP', d).value), qq = Math.round(+$('#mvQ', d).value); if (!(qq >= 0) || $('#mvQ', d).value === '') return toast('Unesite količinu', 'warn');
      const note = $('#mvN', d).value.trim();
      if (type === 'prijem') { const c = +($('#mvC', d).value) || p.cost; if (c !== p.cost) p.cost = +((p.cost * p.stock + c * qq) / Math.max(1, p.stock + qq)).toFixed(2); stockMove(p.id, qq, 'prijem', note || 'Prijem robe', ''); db.moves[0].cost = c; }
      else if (type === 'otpis') stockMove(p.id, -qq, 'otpis', note || 'Otpis', '');
      else stockMove(p.id, qq - p.stock, 'korekcija', note || 'Popis', '');
      save(); closeDrawer(); render(); toast(`${p.name.me}: novo stanje ${p.stock} kom`);
    };
  });
}

/* ---------- FINANSIJE ---------- */
/* ---------- FINANSIJE (period: danas / 7 / 30 / kalendar) ---------- */
const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); d.setHours(0, 0, 0, 0); return d.getTime(); };
const dayOf = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const nDays = (a, b) => Math.round((b - a) / DAY) + 1;
function presetRange(k) {
  const t = today0().getTime(), n = new Date(t), y = n.getFullYear(), m = n.getMonth();
  return ({ today: [t, t], yday: [addDays(t, -1), addDays(t, -1)], '7': [addDays(t, -6), t], '30': [addDays(t, -29), t], month: [new Date(y, m, 1).getTime(), t], last: [new Date(y, m - 1, 1).getTime(), new Date(y, m, 0).getTime()], year: [new Date(y, 0, 1).getTime(), t] })[k];
}
const PRESETS = [['today', 'Danas'], ['yday', 'Juče'], ['7', 'Poslednjih 7 dana'], ['30', 'Poslednjih 30 dana'], ['month', 'Ovaj mjesec'], ['last', 'Prošli mjesec'], ['year', 'Ova godina']];
const matchPreset = (a, b) => (PRESETS.find(([k]) => { const r = presetRange(k); return r[0] === a && r[1] === b; }) || ['custom'])[0];
function fRange(a, b) {
  const A = new Date(a), B = new Date(b);
  if (a === b) return A.getDate() + '. ' + MONL[A.getMonth()].toLowerCase() + ' ' + A.getFullYear();
  if (A.getFullYear() === B.getFullYear()) return A.getDate() + '. ' + MON[A.getMonth()] + ' – ' + B.getDate() + '. ' + MON[B.getMonth()] + ' ' + B.getFullYear();
  return fDate(a) + ' – ' + fDate(b);
}
let finR = (() => { const r = presetRange('30'); return { a: r[0], b: r[1], key: '30' }; })();

VIEWS.finansije = v => {
  const a = finR.a, bEnd = addDays(finR.b, 1), days = nDays(finR.a, finR.b);
  const F = finance(a, bEnd), P = finance(addDays(a, -days), a);
  const label = fRange(finR.a, finR.b);
  const exps = db.expenses.filter(e => inRange(e.date, a, bEnd)).sort((x, y) => new Date(y.date) - new Date(x.date));
  // grafikon: sati / dani / mjeseci
  let bk = [], chT, chS;
  if (days === 1) { for (let h = 0; h < 24; h++) bk.push({ a: a + h * 36e5, b: a + (h + 1) * 36e5, l: h + 'h', L: String(h).padStart(2, '0') + ':00 – ' + String(h + 1).padStart(2, '0') + ':00' }); chT = 'Bruto zarada po satima'; chS = label; }
  else if (days <= 62) { for (let t = a; t < bEnd; t = addDays(t, 1)) { const d = new Date(t); bk.push({ a: t, b: addDays(t, 1), l: d.getDate() + '.' + (d.getMonth() + 1) + '.', L: fDate(t) }); } chT = 'Bruto zarada po danima'; chS = 'Prihod bez PDV-a umanjen za nabavnu vrijednost robe'; }
  else { const s = new Date(a); s.setDate(1); for (let d = new Date(s); d.getTime() < bEnd; d.setMonth(d.getMonth() + 1)) { const ma = Math.max(a, d.getTime()), mb = Math.min(bEnd, new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime()); bk.push({ a: ma, b: mb, l: MON[d.getMonth()], L: MONL[d.getMonth()] + ' ' + d.getFullYear() }); } chT = 'Neto zarada po mjesecima'; chS = 'Nakon PDV-a, robe, kurira i troškova'; }
  const vals = bk.map(x => { const f = finance(x.a, x.b); return days > 62 ? f.net : f.gross; });
  const row = (l, val, neg, strong) => `<div style="${strong ? 'font-weight:800;color:var(--green-deep)' : ''}"><span>${l}</span><span>${neg ? '− ' : ''}${eur(val)}</span></div>`;
  const marg = (F.web + F.b2bRev) ? F.gross / ((F.web + F.b2bRev) / (1 + S().vat / 100)) * 100 : 0;
  v.innerHTML = `<div class="toolbar"><div class="per">
      <div class="seg" id="finP">${[['today', 'Danas'], ['7', '7 dana'], ['30', '30 dana']].map(([k, l]) => `<button data-p="${k}" class="${finR.key === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <button class="calbtn ${['today', '7', '30'].includes(finR.key) ? '' : 'on'}" id="calBtn">${I.cal}<span>${['today', '7', '30'].includes(finR.key) ? 'Izaberi period' : label}</span><i>${I.chev}</i></button></div>
    <div class="quick"><button class="btn" id="cpFin">${I.copy}Kopiraj izvještaj</button><button class="btn primary" id="newExp">${I.plus}Dodaj trošak</button></div></div>
  <p class="per-lbl">${I.cal}<span>${label}</span><small>${days === 1 ? '1 dan' : days + ' dana'} · poređenje sa prethodnih ${days === 1 ? '1 dan' : days + ' dana'}</small></p>
  <div class="row r-kpi">
    <div class="kpi hero"><small><i>${I.coin}</i>Ukupan prihod</small><b data-c="${F.revenue}">0 €</b>${deltaHtml(F.revenue, P.revenue)}<span class="kpi-sub">${F.n} ${F.n === 1 ? 'porudžbina' : 'porudžbina'} · ${F.b2bN} ${F.b2bN === 1 ? 'faktura' : 'faktura'}</span></div>
    <div class="kpi"><small><i>${I.box}</i>Nabavna vrijednost robe</small><b data-c="${F.cogs}">0 €</b><span class="kpi-sub">${F.pcs} kom prodato preko sajta</span></div>
    <div class="kpi"><small><i>${I.leaf}</i>Bruto zarada</small><b data-c="${F.gross}">0 €</b>${deltaHtml(F.gross, P.gross)}<span class="kpi-sub">marža ${marg.toFixed(0)}%</span></div>
    <div class="kpi"><small><i>${I.check}</i>Neto zarada</small><b data-c="${F.net}" style="color:${F.net < 0 ? 'var(--bad)' : ''}">0 €</b>${deltaHtml(F.net, P.net)}</div></div>
  <div class="row r-11">
    <div class="card"><div class="card-h"><div><h3>Bilans</h3><p>${label}</p></div></div>
      <div class="sum" style="background:#fff;box-shadow:inset 0 0 0 1px var(--line)">
        ${row('Prodaja na sajtu', F.web)}${row('Prodaja firmama (fakture)', F.b2bRev)}${row('Naplaćena dostava', F.shipIn)}${row('Ukupan prihod (sa PDV)', F.revenue, 0, 1)}
        ${row('PDV ' + S().vat + '% (obaveza prema državi)', F.vat, 1)}${row('Nabavna vrijednost prodate robe', F.cogs, 1)}${row('Kurirska služba (' + F.n + ' × ' + eur(S().courierCost) + ')', F.courier, 1)}${row('Ostali troškovi', F.exp, 1)}
        <div class="t"><span>Neto zarada</span><span style="color:${F.net < 0 ? 'var(--bad)' : 'var(--green)'}">${eur(F.net)}</span></div></div>
      <p class="muted small" style="margin-top:10px">Procjena za interno praćenje. Zvanični obračun radi knjigovođa.</p></div>
    <div class="card"><div class="card-h"><div><h3>${chT}</h3><p>${chS}</p></div></div><div class="chart" id="chFin"></div></div></div>
  <div class="card"><div class="card-h"><div><h3>Troškovi</h3><p>${label} · ukupno ${eur(F.exp)}</p></div></div>
    ${exps.length ? `<div class="lines">${exps.map(e => `<div class="ln-i" style="grid-template-columns:44px 1fr auto auto"><i style="width:44px;height:44px;border-radius:12px;background:var(--blush-2);display:grid;place-items:center">${I.coin.replace('<svg', '<svg style="width:20px;height:20px;fill:none;stroke:#23533B;stroke-width:1.8"')}</i><span><b>${esc(EXP_CAT[e.cat] || e.cat)}</b><small>${fDate(e.date)} · ${esc(e.note || '')}</small></span><b class="mono">${eur(e.amount)}</b><button class="icon-btn" data-delx="${e.id}" style="width:34px;height:34px" title="Obriši">${I.trash}</button></div>`).join('')}</div>` : '<p class="muted">Nema unijetih troškova u ovom periodu.</p>'}</div>`;
  $$('[data-c]', v).forEach(el => countUp(el, +el.dataset.c, eur0));
  barChart($('#chFin'), vals, bk.map(x => x.l), (n, ax) => ax ? Math.round(n) + ' €' : eur(n), bk.map(x => x.L));
  $('#finP').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; const r = presetRange(b.dataset.p); finR = { a: r[0], b: r[1], key: b.dataset.p }; render(); };
  $('#calBtn').onclick = e => openCal(e.currentTarget, finR, r => { finR = r; render(); });
  $('#newExp').onclick = expDrawer;
  $$('[data-delx]', v).forEach(b => b.onclick = () => { db.expenses = db.expenses.filter(x => x.id !== b.dataset.delx); save(); render(); toast('Trošak obrisan'); });
  $('#cpFin').onclick = () => copy(`SOFIA — finansijski izvještaj · ${label}\n\nProdaja na sajtu\t${eur(F.web)}\nProdaja firmama\t${eur(F.b2bRev)}\nNaplaćena dostava\t${eur(F.shipIn)}\nUkupan prihod\t${eur(F.revenue)}\nPDV ${S().vat}%\t−${eur(F.vat)}\nNabavna vrijednost\t−${eur(F.cogs)}\nKurir\t−${eur(F.courier)}\nOstali troškovi\t−${eur(F.exp)}\nNETO ZARADA\t${eur(F.net)}\n\nPorudžbina: ${F.n} · Prosječna korpa: ${eur(F.avg)}`, 'Izvještaj kopiran');
};

/* ---------- BRENDIRANI KALENDAR ---------- */
const DOW = ['Po', 'Ut', 'Sr', 'Če', 'Pe', 'Su', 'Ne'];
let calEl = null;
function closeCal(instant) {
  if (!calEl) return; const { el, bg } = calEl; calEl = null;
  if (instant) { el.remove(); bg.remove(); return; }
  const sheet = el.classList.contains('sheet');
  anim(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 });
  anim(el, sheet ? [{ transform: 'translateY(0)' }, { transform: 'translateY(100%)' }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px) scale(.97)' }], { duration: 300, easing: 'ease-in' }).onfinish = () => { el.remove(); bg.remove(); };
}
function openCal(anchor, cur, onApply) {
  closeCal(true);
  const mob = innerWidth <= 640, todayT = today0().getTime();
  let a = cur.a, b = cur.b, pick = null, hov = null;
  const view = new Date(b); view.setDate(1); if (!mob && view.getMonth() === new Date(a).getMonth() && view.getFullYear() === new Date(a).getFullYear()) view.setMonth(view.getMonth() - 1);
  if (!mob && new Date(a).getMonth() !== new Date(b).getMonth()) { view.setTime(new Date(b).getTime()); view.setDate(1); view.setMonth(view.getMonth() - 1); }
  const sales = {}; validOrders().forEach(o => { const k = dayOf(o.date); sales[k] = (sales[k] || 0) + o.total; });
  const bg = document.createElement('div'); bg.className = 'cal-bg' + (mob ? ' dim' : '');
  const el = document.createElement('div'); el.className = 'cal' + (mob ? ' sheet' : '');
  document.body.append(bg, el); calEl = { el, bg };
  bg.onclick = () => closeCal();
  const month = (y, m) => {
    const first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
    let cells = '';
    for (let i = 0; i < lead; i++) cells += '<span class="cd blank"></span>';
    for (let d = 1; d <= dim; d++) { const t = new Date(y, m, d).getTime(); const s = sales[t]; cells += `<button type="button" class="cd${t > todayT ? ' dis' : ''}${t === todayT ? ' today' : ''}" data-t="${t}" ${t > todayT ? 'disabled' : ''} title="${fDate(t)}${s ? ' · prodaja ' + eur(s) : ''}"><span>${d}</span>${s ? `<i style="opacity:${clamp(.35 + s / 150, .35, 1).toFixed(2)}"></i>` : ''}</button>`; }
    return `<div class="cm"><p class="cm-t">${MONL[m]} <span>${y}</span></p><div class="cm-g">${DOW.map(x => `<em>${x}</em>`).join('')}${cells}</div></div>`;
  };
  const build = dir => {
    const y = view.getFullYear(), m = view.getMonth(); const nextLocked = new Date(y, m + (mob ? 1 : 2), 1).getTime() > todayT;
    el.innerHTML = `${mob ? '<i class="cal-grab"></i>' : ''}<div class="cal-pre">${mob ? '' : '<p>Brzi izbor</p>'}${PRESETS.map(([k, l]) => `<button type="button" data-pr="${k}">${l}</button>`).join('')}</div>
      <div class="cal-main"><div class="cal-nav"><button type="button" class="cal-arr" data-nav="-1" aria-label="Prethodni mjesec">${I.chev}</button><button type="button" class="cal-arr r" data-nav="1" ${nextLocked ? 'disabled' : ''} aria-label="Sljedeći mjesec">${I.chev}</button></div>
      <div class="cal-ms">${month(y, m)}${mob ? '' : month(m === 11 ? y + 1 : y, (m + 1) % 12)}</div>
      <div class="cal-foot"><div class="cal-sel"><small>Izabrani period</small><b id="calLbl"></b></div><div class="quick"><button type="button" class="btn sm" data-x>Otkaži</button><button type="button" class="btn sm primary" data-ok>${I.check}Primijeni</button></div></div></div>`;
    paint();
    if (dir) anim($('.cal-ms', el), [{ opacity: 0, transform: `translateX(${dir * 24}px)` }, { opacity: 1, transform: 'none' }], { duration: 380 });
  };
  const paint = () => {
    let lo = a, hi = b;
    if (pick !== null && hov !== null) { lo = Math.min(pick, hov); hi = Math.max(pick, hov); }
    else if (pick !== null) { lo = hi = pick; }
    $$('.cd[data-t]', el).forEach(c => { const t = +c.dataset.t; c.classList.toggle('s', t === lo); c.classList.toggle('e', t === hi); c.classList.toggle('in', t > lo && t < hi); c.classList.toggle('one', lo === hi && t === lo); c.classList.toggle('prev', pick !== null && hov !== null); });
    const key = pick === null ? matchPreset(a, b) : '';
    $$('[data-pr]', el).forEach(x => x.classList.toggle('on', x.dataset.pr === key));
    $('#calLbl', el).innerHTML = pick !== null ? `${fRange(pick, pick)} → <span class="muted">izaberite krajnji datum</span>` : `${fRange(a, b)} <span class="muted">· ${nDays(a, b) === 1 ? '1 dan' : nDays(a, b) + ' dana'}</span>`;
    $('[data-ok]', el).disabled = pick !== null;
  };
  el.addEventListener('click', e => {
    const c = e.target.closest('.cd[data-t]');
    if (c) { const t = +c.dataset.t; if (pick === null) { pick = t; hov = t; } else { a = Math.min(pick, t); b = Math.max(pick, t); pick = null; hov = null; } paint(); anim(c, [{ transform: 'scale(.86)' }, { transform: 'scale(1)' }], { duration: 300, fill: 'none' }); return; }
    const pr = e.target.closest('[data-pr]');
    if (pr) { const r = presetRange(pr.dataset.pr); a = r[0]; b = r[1]; pick = null; hov = null; view.setTime(b); view.setDate(1); if (!mob && new Date(a).getTime() < view.getTime()) view.setMonth(view.getMonth() - 1); else if (!mob) view.setMonth(view.getMonth() - 1); build(); return; }
    const nv = e.target.closest('[data-nav]'); if (nv && !nv.disabled) { view.setMonth(view.getMonth() + +nv.dataset.nav); build(+nv.dataset.nav); return; }
    if (e.target.closest('[data-x]')) { closeCal(); return; }
    if (e.target.closest('[data-ok]')) { const r = { a, b, key: matchPreset(a, b) }; closeCal(); onApply(r); }
  });
  el.addEventListener('pointerover', e => { if (pick === null) return; const c = e.target.closest('.cd[data-t]'); if (c) { hov = +c.dataset.t; paint(); } });
  build();
  if (mob) { anim(bg, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); anim(el, [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 520 }); }
  else {
    const r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    let left = clamp(r.left, 12, innerWidth - w - 12), top = r.bottom + 10; if (top + h > innerHeight - 12) top = Math.max(12, r.top - h - 10);
    Object.assign(el.style, { left: left + 'px', top: top + 'px' });
    anim(el, [{ opacity: 0, transform: 'translateY(-10px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 420 });
  }
}
addEventListener('keydown', e => { if (e.key === 'Escape') closeCal(); });

function expDrawer() {
  openDrawer(`${drH('Novi trošak', 'Marketing, gorivo, zakup, ambalaža…')}<div class="dr-b">
    <div class="grid2"><label class="in"><span>Kategorija</span><select id="exC">${Object.entries(EXP_CAT).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label><label class="in"><span>Iznos (€)</span><input id="exA" type="number" step="0.01"></label></div>
    <div class="grid2"><label class="in"><span>Datum</span><input id="exD" type="date" value="${new Date().toISOString().slice(0, 10)}"></label><label class="in"><span>Napomena</span><input id="exN"></label></div></div>
    <div class="dr-f"><button class="btn" data-close>Odustani</button><button class="btn primary" id="exS">${I.check}Sačuvaj</button></div>`, d => {
    $('#exS', d).onclick = () => { const a = +$('#exA', d).value; if (!a) return toast('Unesite iznos', 'warn'); db.expenses.push({ id: uid('EX'), date: new Date($('#exD', d).value + 'T12:00').toISOString(), cat: $('#exC', d).value, amount: a, note: $('#exN', d).value.trim() }); save(); closeDrawer(); render(); toast('Trošak dodat'); };
  });
}

/* ---------- KUPCI ---------- */
VIEWS.kupci = v => {
  const map = {};
  db.orders.forEach(o => { const k = String(o.customer.phone || o.customer.name).replace(/\D/g, '') || o.customer.name; const c = map[k] = map[k] || { name: o.customer.name, phone: o.customer.phone, city: o.customer.city, orders: [], total: 0, last: o.date }; c.orders.push(o); if (o.status !== 'cancel') c.total += o.total; if (new Date(o.date) > new Date(c.last)) c.last = o.date; });
  let list = Object.values(map).filter(c => !q || [c.name, c.phone, c.city].join(' ').toLowerCase().includes(q)).sort((a, b) => b.total - a.total);
  const rep = Object.values(map).filter(c => c.orders.length > 1).length;
  v.innerHTML = `<div class="row r-kpi"><div class="kpi hero"><small><i>${I.users}</i>Kupaca</small><b>${num(Object.keys(map).length)}</b></div><div class="kpi"><small><i>${I.undo}</i>Kupili ponovo</small><b>${rep}</b><span class="delta up">${Object.keys(map).length ? (rep / Object.keys(map).length * 100).toFixed(0) : 0}% kupaca</span></div><div class="kpi"><small><i>${I.coin}</i>Prosjek po kupcu</small><b>${eur0(list.reduce((a, c) => a + c.total, 0) / Math.max(1, list.length))}</b></div><div class="kpi"><small><i>${I.invoice}</i>Firme</small><b>${db.b2b.length}</b></div></div>
  <div class="card" style="padding:8px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kupac</th><th>Grad</th><th class="num">Porudžbina</th><th class="num">Ukupno potrošeno</th><th>Poslednja kupovina</th></tr></thead><tbody>
  ${list.slice(0, 200).map(c => `<tr class="clk" data-cu="${esc(c.phone)}"><td><div style="display:flex;align-items:center;gap:10px"><i style="width:34px;height:34px;border-radius:50%;background:var(--lav-soft);color:var(--info);display:grid;place-items:center;font-style:normal;font-weight:800;font-size:12px">${esc(c.name.split(' ').map(x => x[0]).join('').slice(0, 2))}</i><span><b>${esc(c.name)}</b><small>${esc(c.phone)}</small></span></div></td><td>${esc(c.city)}</td><td class="num">${c.orders.length}${c.orders.length > 2 ? ' <span class="pill p-done" style="margin-left:6px">Vjeran</span>' : ''}</td><td class="num"><b>${eur(c.total)}</b></td><td>${fRel(c.last)}</td></tr>`).join('')}
  </tbody></table></div><div class="mlist">${list.slice(0, 100).map(c => `<div class="mcard" data-cu="${esc(c.phone)}"><div class="mc-top"><b>${esc(c.name)}</b><b class="mono">${eur(c.total)}</b></div><div class="mc-bot"><small class="muted">${esc(c.city)} · ${c.orders.length} porudžbina</small><small class="muted">${fRel(c.last)}</small></div></div>`).join('')}</div></div>`;
  $$('[data-cu]', v).forEach(r => r.onclick = () => { const c = list.find(x => x.phone === r.dataset.cu); if (!c) return; openDrawer(`${drH(esc(c.name), esc(c.phone) + ' · ' + esc(c.city))}<div class="dr-b"><div class="quick"><a class="btn sm" href="${telHref(c.phone)}">${I.phone}Pozovi</a><a class="btn sm" href="${viberHref(c.phone)}">${I.chat}Viber</a><a class="btn sm" href="${waHref(c.phone)}" target="_blank" rel="noopener">${I.chat}WhatsApp</a></div><div class="sum"><div><span>Porudžbina</span><span>${c.orders.length}</span></div><div class="t"><span>Ukupno potrošeno</span><span>${eur(c.total)}</span></div></div><div><p class="sec-t">Porudžbine</p>${ordersTable(c.orders, true)}</div></div>`, d => bindOrderRows(d)); });
};

/* ---------- PODEŠAVANJA ---------- */
let setLang = 'me';
VIEWS.podesavanja = v => {
  const s = JSON.parse(JSON.stringify(S()));
  const L = l => ({ me: 'Crnogorski', en: 'English', ru: 'Русский' }[l]);
  const lt = (k) => `<div class="ltabs" data-lt="${k}">${['me', 'en', 'ru'].map(l => `<button type="button" data-l="${l}" class="${l === setLang ? 'on' : ''}">${L(l)}</button>`).join('')}</div>`;
  const c = s.company;
  v.innerHTML = `<div class="set-grid"><nav class="set-nav">${[['prod', 'Prodavnica'], ['zal', 'Zalihe i upozorenja'], ['dost', 'Dostava i cijene'], ['bar', 'Traka obavještenja'], ['kont', 'Kontakt i mreže'], ['firma', 'Podaci firme'], ['data', 'Podaci i rezerva']].map(([k, l], i) => `<a href="#podesavanja" data-to="s-${k}" class="${i ? '' : 'on'}">${l}</a>`).join('')}</nav>
  <form id="setF" style="display:grid;gap:18px">
    <section class="set-sec" id="s-prod"><div class="card"><div class="card-h"><div><h3>Prodavnica</h3><p>Privremeno zaustavite online porudžbine (npr. godišnji odmor ili popis)</p></div></div>
      <label class="sw"><input type="checkbox" name="open" ${s.paused ? '' : 'checked'}><i></i><span>Online prodaja je <b id="openTxt">${s.paused ? 'pauzirana' : 'uključena'}</b></span></label>
      ${lt('pause')}<label class="in"><span>Poruka kupcima dok je prodaja pauzirana</span><input name="pauseMsg" data-ml value="${esc(s.pauseMsg[setLang] || '')}"></label></div></section>
    <section class="set-sec" id="s-zal"><div class="card"><div class="card-h"><div><h3>Zalihe i upozorenja</h3><p>Kada vas aplikacija opominje i kada kupci na sajtu vide da je proizvod pri kraju</p></div></div>
      <div class="grid2"><label class="in"><span>Upozori me kad stanje padne ispod (kom)</span><input name="lowStock" type="number" min="0" value="${s.lowStock}"><small>Važi za sve proizvode. Za pojedinačan proizvod može se podesiti drugačije u Proizvodi → Uredi.</small></label>
      <label class="in"><span>Na sajtu prikaži „Još samo X kom“ ispod (kom)</span><input name="siteLowFrom" type="number" min="0" value="${s.siteLowFrom}"><small>0 = ne prikazuj. Kupci nikad ne mogu poručiti više nego što je na stanju.</small></label></div>
      <div class="lowprev" id="lowPrev"></div></div></section>
    <section class="set-sec" id="s-dost"><div class="card"><div class="card-h"><div><h3>Dostava i cijene</h3><p>Primjenjuje se odmah u korpi, na stranici Dostava i u predlozima u korpi</p></div></div>
      <div class="grid3"><label class="in"><span>Cijena dostave (€)</span><input name="shippingPrice" type="number" step="0.5" value="${s.shippingPrice}"></label><label class="in"><span>Besplatna dostava od (€)</span><input name="freeShippingFrom" type="number" step="1" value="${s.freeShippingFrom}"></label><label class="in"><span>Trošak kurira po paketu (€)</span><input name="courierCost" type="number" step="0.1" value="${s.courierCost}"><small>Samo za obračun zarade</small></label></div>
      <div class="grid3"><label class="in"><span>PDV stopa (%)</span><input name="vat" type="number" value="${s.vat}"></label></div></div></section>
    <section class="set-sec" id="s-bar"><div class="card"><div class="card-h"><div><h3>Traka obavještenja</h3><p>Tri poruke koje se smjenjuju na vrhu sajta</p></div></div>
      ${lt('bar')}${[0, 1, 2].map(i => `<label class="in"><span>Poruka ${i + 1}</span><input name="bar${i}" data-ml value="${esc((s.bar[setLang] || [])[i] || '')}"></label>`).join('')}</div></section>
    <section class="set-sec" id="s-kont"><div class="card"><div class="card-h"><div><h3>Kontakt i društvene mreže</h3></div></div>
      <div class="grid2"><label class="in"><span>Telefon / Viber / WhatsApp</span><input name="phone" value="${esc(s.phone)}"></label><label class="in"><span>Email</span><input name="email" value="${esc(s.email)}"></label></div>
      ${lt('hours')}<label class="in"><span>Radno vrijeme</span><input name="hours" data-ml value="${esc(s.hours[setLang] || '')}"></label>
      <div class="grid3"><label class="in"><span>Instagram</span><input name="instagram" value="${esc(s.instagram)}"></label><label class="in"><span>Facebook</span><input name="facebook" value="${esc(s.facebook)}"></label><label class="in"><span>TikTok</span><input name="tiktok" value="${esc(s.tiktok)}"></label></div></div></section>
    <section class="set-sec" id="s-firma"><div class="card"><div class="card-h"><div><h3>Podaci firme</h3><p>Prikazuju se u Uslovima kupovine, Politici privatnosti, obrascu za odustanak i futeru</p></div></div>
      <div class="grid2"><label class="in"><span>Naziv</span><input name="c_name" value="${esc(c.name)}"></label><label class="in"><span>Odgovorno lice</span><input name="c_person" value="${esc(c.person || '')}"></label></div>
      <div class="grid2"><label class="in"><span>Adresa sjedišta</span><input name="c_address" value="${esc(c.address)}"></label><label class="in"><span>Grad</span><input name="c_city" value="${esc(c.city || '')}"></label></div>
      <div class="grid3"><label class="in"><span>PIB</span><input name="c_pib" value="${esc(c.pib)}"></label><label class="in"><span>PDV broj</span><input name="c_pdv" value="${esc(c.pdv)}"></label><label class="in"><span>Registarski broj (CRPS)</span><input name="c_crps" value="${esc(c.crps)}"></label></div>
      <div class="grid2"><label class="in"><span>Žiro račun</span><input name="c_bank" value="${esc(c.bank)}"></label><label class="in"><span>Kurirska služba</span><input name="c_courier" value="${esc(c.courier)}"></label></div></div></section>
    ${API ? `<section class="set-sec" id="s-data"><div class="card"><div class="card-h"><div><h3>Podaci i rezerva</h3><p>Svi podaci se čuvaju u bazi na serveru. Prijavljeni ste kao <b>${esc(adminEmail)}</b>.</p></div></div>
      <div class="quick"><a class="btn" id="bkDown" href="${API}?a=backup" download>${I.down}Preuzmi rezervnu kopiju</a><button type="button" class="btn" id="chPass">${I.edit}Promijeni lozinku</button></div>
      <p class="muted small">Rezervna kopija je jedan fajl sa svim proizvodima, porudžbinama, upitima i kretanjem robe. Preporuka: preuzmite je jednom mjesečno.</p></div></section>` : `    <section class="set-sec" id="s-data"><div class="card"><div class="card-h"><div><h3>Podaci i rezerva</h3><p>${db.demo ? 'Aplikacija trenutno sadrži <b>demo podatke</b> za prikaz.' : 'Aplikacija sadrži samo stvarne podatke.'}</p></div></div>
      <div class="quick"><button type="button" class="btn" id="bkCopy">${I.copy}Kopiraj rezervnu kopiju</button>${db.demo ? `<button type="button" class="btn danger" id="clrDemo">${I.trash}Obriši demo podatke</button>` : `<button type="button" class="btn" id="addDemo">${I.plus}Učitaj demo podatke</button>`}<button type="button" class="btn danger" id="resetAll">${I.undo}Vrati sve na početno</button></div>
      <p class="muted small">Na Hostingeru se podaci čuvaju u bazi na serveru i automatski prave rezervne kopije.</p></div></section>`}
    <div class="savebar" id="saveBar"><span>Imate nesačuvane izmjene</span><div class="quick"><button type="button" class="btn sm" id="setUndo" style="background:transparent;color:var(--cream);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)">Poništi</button><button type="submit" class="btn sm honey">${I.check}Sačuvaj izmjene</button></div></div>
  </form></div>`;
  const f = $('#setF'); let dirty = false;
  const lowPrev = () => { const n = Math.max(0, +f.lowStock.value || 0); const L = db.products.filter(p => p.active !== false && !isBundle(p) && p.stock <= (p.min != null && p.min !== '' ? +p.min : n)); $('#lowPrev').innerHTML = L.length ? `<span class="pill p-ship">${L.length} ${L.length === 1 ? 'proizvod je' : 'proizvoda je'} trenutno ispod granice</span>${L.map(p => `<span class="lp"><img src="${imgSrc(p)}" alt="">${esc(p.name.me)} ${esc(p.size)} · <b>${p.stock}</b></span>`).join('')}` : `<span class="pill p-done">Svi proizvodi su iznad granice</span>`; };
  lowPrev(); f.lowStock.addEventListener('input', lowPrev);
  const markDirty = () => { if (!dirty) { dirty = true; $('#saveBar').classList.add('on'); } };
  const grabML = () => { s.pauseMsg[setLang] = f.pauseMsg.value; s.hours[setLang] = f.hours.value; s.bar[setLang] = [0, 1, 2].map(i => f['bar' + i].value); };
  f.addEventListener('input', e => { markDirty(); if (e.target.name === 'open') $('#openTxt').textContent = e.target.checked ? 'uključena' : 'pauzirana'; });
  $$('[data-lt]', f).forEach(t => t.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; grabML(); setLang = b.dataset.l; $$('[data-lt] button', f).forEach(x => x.classList.toggle('on', x.dataset.l === setLang)); f.pauseMsg.value = s.pauseMsg[setLang] || ''; f.hours.value = s.hours[setLang] || ''; [0, 1, 2].forEach(i => f['bar' + i].value = (s.bar[setLang] || [])[i] || ''); }));
  f.addEventListener('submit', e => {
    e.preventDefault(); grabML();
    Object.assign(s, { lowStock: Math.max(0, +f.lowStock.value || 0), siteLowFrom: Math.max(0, +f.siteLowFrom.value || 0), paused: !f.open.checked, shippingPrice: +f.shippingPrice.value || 0, freeShippingFrom: +f.freeShippingFrom.value || 0, courierCost: +f.courierCost.value || 0, vat: +f.vat.value || 0, phone: f.phone.value.trim(), email: f.email.value.trim(), instagram: f.instagram.value.trim(), facebook: f.facebook.value.trim(), tiktok: f.tiktok.value.trim() });
    ['name', 'person', 'address', 'city', 'pib', 'pdv', 'crps', 'bank', 'courier'].forEach(k => s.company[k] = f['c_' + k].value.trim());
    db.settings = s; save(); dirty = false; $('#saveBar').classList.remove('on'); toast('Sačuvano — sajt prikazuje nove podatke'); navRender();
  });
  $('#setUndo').onclick = () => render();
  $$('.set-nav a').forEach(a => a.onclick = e => { e.preventDefault(); $$('.set-nav a').forEach(x => x.classList.toggle('on', x === a)); document.getElementById(a.dataset.to).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const bk = $('#bkCopy'); if (bk) bk.onclick = () => copy(JSON.stringify(db), 'Rezervna kopija kopirana (JSON)');
  const cp = $('#chPass'); if (cp) cp.onclick = passDrawer;
  const cd = $('#clrDemo'); if (cd) cd.onclick = () => confirmBox('Obrisati sve demo porudžbine, upite, troškove i kretanje robe? Proizvodi i podešavanja ostaju.', 'Obriši demo podatke', () => { db.orders = db.orders.filter(o => o.source !== 'demo'); db.b2b = db.b2b.filter(o => o.source !== 'demo'); db.inquiries = db.inquiries.filter(o => o.source !== 'demo'); db.withdrawals = db.withdrawals.filter(o => o.source !== 'demo'); db.moves = db.moves.filter(m => m.type === 'prodaja' && db.orders.some(o => o.no === m.ref)); db.expenses = []; db.demo = false; save(); render(); toast('Demo podaci obrisani'); });
  const ad = $('#addDemo'); if (ad) ad.onclick = () => { seedDemo(); save(); render(); toast('Demo podaci učitani'); };
  const ra = $('#resetAll'); if (ra) ra.onclick = () => confirmBox('Vratiti aplikaciju i sajt na početno stanje? Brišu se sve izmjene proizvoda, podešavanja i porudžbine.', 'Vrati na početno', () => { try { ['sofia_db', 'sofia_orders', 'sofia_inquiries', 'sofia_b2b', 'sofia_withdrawals'].forEach(k => localStorage.removeItem(k)); } catch (e) {} location.reload(); });
};

function passDrawer() {
  openDrawer(`${drH('Promjena lozinke', 'Lozinka za prijavu u ovu aplikaciju')}<div class="dr-b">
    <label class="in"><span>Trenutna lozinka</span><input id="pwO" type="password" autocomplete="current-password"></label>
    <label class="in"><span>Nova lozinka (najmanje 10 znakova)</span><input id="pwN" type="password" autocomplete="new-password"></label>
    <label class="in"><span>Ponovite novu lozinku</span><input id="pwN2" type="password" autocomplete="new-password"></label></div>
    <div class="dr-f"><button class="btn" data-close>Odustani</button><button class="btn primary" id="pwS">${I.check}Sačuvaj lozinku</button></div>`, d => {
    $('#pwS', d).onclick = async () => {
      const o = $('#pwO', d).value, n = $('#pwN', d).value;
      if (n.length < 10) return toast('Nova lozinka mora imati najmanje 10 znakova', 'warn');
      if (n !== $('#pwN2', d).value) return toast('Nove lozinke se ne poklapaju', 'warn');
      const j = await api('password', { old: o, new: n });
      if (j.ok) { closeDrawer(); toast('Lozinka je promijenjena'); }
      else toast({ credentials: 'Trenutna lozinka nije ispravna', weak: 'Nova lozinka mora imati najmanje 10 znakova', slow_down: 'Previše pokušaja — sačekajte 15 minuta' }[j.error] || 'Lozinka nije promijenjena — pokušajte ponovo', 'warn');
    };
  });
}

/* ---------- VIŠE (mobilni meni) ---------- */
VIEWS.vise = v => {
  v.innerHTML = `<div class="lines">${NAV.filter(([id]) => !['pregled', 'porudzbine', 'upiti', 'proizvodi'].includes(id)).map(([id, l, ic]) => `<a class="ln-i" href="#${id}" style="grid-template-columns:44px 1fr auto;padding:14px"><i style="width:44px;height:44px;border-radius:12px;background:var(--blush-2);display:grid;place-items:center">${ic.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:#23533B;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"')}</i><b style="font-size:16px">${l}</b><span class="muted">›</span></a>`).join('')}
    <a class="ln-i" href="${SITE}" target="_blank" style="grid-template-columns:44px 1fr auto;padding:14px"><i style="width:44px;height:44px;border-radius:12px;background:var(--honey-2);display:grid;place-items:center">${I.leaf.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:#23533B;stroke-width:1.8"')}</i><b style="font-size:16px">Otvori sajt</b><span class="muted">↗</span></a>
    <button class="ln-i" id="logout2" style="grid-template-columns:44px 1fr;padding:14px;text-align:left"><i style="width:44px;height:44px;border-radius:12px;background:var(--bad-bg);display:grid;place-items:center">${I.undo.replace('<svg', '<svg style="width:20px;height:20px;fill:none;stroke:#b4442c;stroke-width:1.8"')}</i><b style="font-size:16px">Odjava</b></button></div>`;
  $('#logout2').onclick = logout;
};

/* =========================================================
   POKRETANJE
   ========================================================= */
function paintLogos() { const L = window.SOFIA_LOGO; $$('.js-logo').forEach(svg => { svg.setAttribute('viewBox', L.vb); svg.innerHTML = L.paths.map(d => `<path fill="#23533B" fill-rule="evenodd" d="${d}"/>`).join(''); }); }
async function logout() {
  if (API) { if (pending()) { await syncNow(); if (pending()) return toast('Sačekajte da se izmjene sačuvaju, pa se odjavite.', 'warn'); } await api('logout', {}); }
  try { sessionStorage.removeItem('sofia_admin'); } catch (e) {}
  location.hash = ''; location.reload();
}
$('#logout').onclick = logout;
function startShell() {
  $('#login').hidden = true; $('#shell').hidden = false;
  route = location.hash.slice(1) || 'pregled'; render(true);
  const lows = db.products.filter(p => p.active !== false && !isBundle(p) && p.stock <= minOf(p));
  if (lows.length) setTimeout(() => toast(`<b>${lows.length === 1 ? 'Jedan proizvod je pri kraju' : lows.length + ' proizvoda je pri kraju'}</b>${lows.slice(0, 3).map(p => esc(p.name.me) + ' ' + esc(p.size) + ' (' + p.stock + ')').join(', ')}`, 'warn', true), 1400);
  anim($('.side'), [{ transform: 'translateX(-30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700 });
}
function showLogin() {
  $('#login').hidden = false;
  $$('#login .lg-side > *').forEach((el, i) => anim(el, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 100 + i * 70 }));
  anim($('.lg-form'), [{ opacity: 0, transform: 'translateX(20px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 200 });
}
async function boot() {
  paintLogos();
  const f = $('#loginForm');
  let logged = false, bootErr = '';
  if (API) {
    // server: pravi nalog i lozinka; demo napomena i upisani podaci se ne prikazuju
    const note = $('#loginNote'); if (note) note.textContent = 'Lozinku možete promijeniti u Podešavanja sajta → Podaci i rezerva.';
    const me = await api('me');
    if (me.ok) { csrf = me.csrf; adminEmail = me.email; logged = await loadServer(); if (!logged) bootErr = 'Podaci nisu učitani — provjerite vezu i osvježite stranicu.'; }
    else if (me.error === 'not_installed') bootErr = 'Prodavnica još nije postavljena. Otvorite /install/ i završite postavljanje.';
    else if (me.error !== 'auth') bootErr = 'Server trenutno nije dostupan. Pokušajte ponovo za minut.';
  } else {
    f.email.value = 'admin@sofia.me'; f.pass.value = 'sofia2026';
    loadDB();
    try { logged = sessionStorage.getItem('sofia_admin') === '1'; } catch (e) {}
  }
  const sp = $('#splash');
  anim($('#splashLogo'), [{ opacity: 0, transform: 'translateY(14px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 700 });
  anim($('.splash-bar i'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: API ? 500 : 1100, easing: 'cubic-bezier(.7,0,.2,1)' }).onfinish = () => {
    if (logged) startShell(); else showLogin();
    anim(sp, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 750, easing: 'cubic-bezier(.7,0,.2,1)' }).onfinish = () => sp.remove();
    document.body.classList.remove('booting');
    if (bootErr) toast('<b>Aplikacija nije spremna</b>' + esc(bootErr), 'warn', true);
  };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!f.email.value.trim() || f.pass.value.length < 4) return toast('Unesite email i lozinku', 'warn');
    const enter = () => anim($('#login'), [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }).onfinish = startShell;
    if (!API) { try { sessionStorage.setItem('sofia_admin', '1'); } catch (x) {} return enter(); }
    const btn = $('button[type=submit]', f); if (btn.disabled) return; btn.disabled = true; btn.textContent = 'Prijavljujem…';
    const j = await api('login', { email: f.email.value.trim(), pass: f.pass.value });
    if (j.ok) { csrf = j.csrf; adminEmail = j.email; if (await loadServer()) { f.pass.value = ''; btn.disabled = false; btn.textContent = 'Prijavi se'; return enter(); } }
    btn.disabled = false; btn.textContent = 'Prijavi se';
    toast({ credentials: '<b>Prijava nije uspjela</b>Email ili lozinka nisu ispravni.', slow_down: '<b>Previše pokušaja</b>Sačekajte 15 minuta pa pokušajte ponovo.', not_installed: '<b>Prodavnica nije postavljena</b>Otvorite /install/ i završite postavljanje.' }[j.error] || '<b>Server nije dostupan</b>Provjerite vezu i pokušajte ponovo.', 'warn', true);
    anim(f, [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 380, fill: 'none' });
  });
  if (API) {
    // uživo veza sa sajtom: nove porudžbine i upiti stižu sami, bez osvježavanja stranice
    setInterval(pollNow, 12000);
    addEventListener('focus', pollNow); document.addEventListener('visibilitychange', () => { if (!document.hidden) pollNow(); });
    addEventListener('online', () => { pollNow(); syncNow(); });
    addEventListener('beforeunload', e => { if (pending()) { e.preventDefault(); e.returnValue = ''; } });
  } else {
    addEventListener('storage', e => { if (['sofia_orders', 'sofia_inquiries', 'sofia_b2b', 'sofia_withdrawals'].includes(e.key)) ingest(false); });
    setInterval(() => { if (!$('#shell').hidden) ingest(false); }, 3000);
  }
  addEventListener('resize', (() => { let t; return () => { clearTimeout(t); t = setTimeout(() => { if (['pregled', 'finansije'].includes(route) && !$('#shell').hidden) render(); }, 250); }; })());
}
boot();
})();
