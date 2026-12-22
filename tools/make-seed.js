#!/usr/bin/env node
/* Pravi api/seed/seed.json (početni katalog i podešavanja za instalaciju) iz assets/js/data.js.
   Pokretanje: node tools/make-seed.js   — poslije svake izmjene kataloga u data.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const win = {}; const ctx = vm.createContext({ window: win, console });
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8'), ctx);
const S = win.SOFIA_SHOP, T = win.SOFIA_I18N;
// nabavne cijene iz probne verzije — koriste se samo ako se pri instalaciji izabere „probne količine“
const COST = { set: 9.4, kuhinja: 1.85, kupatilo: 1.95, staklo: 1.7, podovi: 2.15, 'sudovi-1l': 1.95, 'sudovi-05': 1.2, 'podovi-5l': 10.4, 'staklo-5l': 9.8, 'kupatilo-5l': 10.5, 'sudovi-5l': 8.6, 'nerosept-1l': 11.6, 'nerosept-5l': 51.5, 'nerolipo-1l': 12.4, 'nerolipo-5l': 50.2 };
const products = win.SOFIA_PRODUCTS.map((p, i) => Object.assign(JSON.parse(JSON.stringify(p)), { cost: COST[p.id] ?? +(p.price * .55).toFixed(2), min: null, active: true, order: i }));
const settings = {
  paused: false, lowStock: 20, siteLowFrom: 10, shippingPrice: S.shippingPrice, freeShippingFrom: S.freeShippingFrom, courierCost: 2.5, vat: 21,
  phone: S.phone, email: S.email, instagram: S.instagram, facebook: S.facebook, tiktok: S.tiktok, company: Object.assign({}, S.company),
  bar: { me: [1, 2, 3].map(i => T.me['bar.' + i]), en: [1, 2, 3].map(i => T.en['bar.' + i]), ru: [1, 2, 3].map(i => T.ru['bar.' + i]) },
  hours: { me: T.me['c.hoursv'], en: T.en['c.hoursv'], ru: T.ru['c.hoursv'] },
  pauseMsg: { me: T.me['pause.msg'], en: T.en['pause.msg'], ru: T.ru['pause.msg'] }
};
fs.mkdirSync(path.join(root, 'api/seed'), { recursive: true });
fs.writeFileSync(path.join(root, 'api/seed/seed.json'), JSON.stringify({ catalogV: S.catalogV, products, settings }, null, 1));
console.log('seed.json:', products.length, 'proizvoda ·', products.map(p => p.id).join(', '));
