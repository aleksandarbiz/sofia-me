/* =========================================================
   SOFIA Crna Gora — app.js
   Sve animacije idu preko requestAnimationFrame i Web Animations API-ja,
   bez provjere prefers-reduced-motion, pa rade i kad je na telefonu
   uključeno smanjenje pokreta (zahtjev klijenta).
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.SOFIA_PRODUCTS, D = window.SOFIA_I18N, SHOP = window.SOFIA_SHOP, LOGO = window.SOFIA_LOGO;
  const NS = 'http://www.w3.org/2000/svg';
  const EASE = 'cubic-bezier(.2,.75,.15,1)', EASE_IO = 'cubic-bezier(.7,0,.2,1)';
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* SERVER: kad je podešen window.SOFIA_ENV.api, porudžbine, obrasci i stanje idu kroz bazu na serveru.
     Bez toga (demo prikaz) sve ostaje u pregledaču. */
  const API = (window.SOFIA_ENV || {}).api || null;
  async function post(action, payload) {
    try {
      const r = await fetch(API + '?a=' + action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(payload) });
      let j = null; try { j = await r.json(); } catch (e) {}
      return j || { ok: false, error: 'server' };
    } catch (e) { return { ok: false, error: 'network' }; }
  }
  const failKey = j => ({ phone: 'form.fmtPhone', email: 'form.fmtMail', pib: 'form.fmtPib', slow_down: 'form.slow', fields: 'form.req', paused: 'pause.toast' })[j && j.error] || 'form.fail';
  function busyBtn(b, on) { if (!b) return; b.classList.toggle('busy', on); b.disabled = on; }

  let lang = store.get('sofia_lang', 'me'); if (!D[lang]) lang = 'me';
  const eur = n => Number.isInteger(n) ? (lang === 'en' ? '€' + n : n + ' €') : (lang === 'en' ? '€' + n.toFixed(2) : n.toFixed(2).replace('.', ',') + ' €');
  const t = (k, vars) => { let s = (D[lang] && D[lang][k]) || D.me[k] || k; if (vars) for (const x in vars) s = s.split('{' + x + '}').join(vars[x]); return s.split('{free}').join(eur(SHOP.freeShippingFrom)).split('{ship}').join(eur(SHOP.shippingPrice)); };
  const money = n => lang === 'en' ? '€' + n.toFixed(2) : n.toFixed(2).replace('.', ',') + ' €';
  const byId = id => P.find(p => p.id === id);
  const lerp = (a, b, n) => a + (b - a) * n;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const easeIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const easeOut = x => 1 - Math.pow(1 - x, 3);
  const anim = (el, kf, o) => el.animate(kf, Object.assign({ duration: 900, easing: EASE, fill: 'both' }, o));

  const ICON = {
    kitchen: '<svg viewBox="0 0 24 24"><path d="M4 11h16M5 11v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M8 11V8a4 4 0 0 1 8 0v3M12 4V2"/></svg>',
    bath: '<svg viewBox="0 0 24 24"><path d="M3 12h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2ZM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2"/></svg>',
    glass: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16M7 6l3 3M14 14l3 3"/></svg>',
    floor: '<svg viewBox="0 0 24 24"><path d="M14 3l-3 11M7 14h8l2 7H5l2-7ZM9 17h4"/></svg>',
    dish: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M2 5v5a2 2 0 0 0 2 2M2 5v14M22 5c-2 1-2 4-2 6h2v8"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/></svg>',
    factory: '<svg viewBox="0 0 24 24"><path d="M3 20V10l5 3V10l5 3V5h4l1 15H3Z"/><path d="M7 17h2M12 17h2"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>'
  };
  const ROOMS = [
    { key: 'kitchen', id: 'kuhinja' }, { key: 'bath', id: 'kupatilo' }, { key: 'glass', id: 'staklo' },
    { key: 'floor', id: 'podovi' }, { key: 'dish', id: 'sudovi-1l' }
  ];
  const CAT_LABEL = { kitchen: 'room.kitchen', bath: 'room.bath', glass: 'room.glass', floor: 'room.floor', dish: 'room.dish', set: 'f.set', nero: 'room.nero' };
  const isNero = p => p && (p.brand === 'nero' || p.cat === 'nero');
  const litres = p => { const m = /^([\d.,]+)\s*(ml|l)$/i.exec((p.size || '').trim()); if (!m) return 0; const n = parseFloat(m[1].replace(',', '.')); return m[2].toLowerCase() === 'ml' ? n / 1000 : n; };
  const perLitre = p => { const l = litres(p); return l ? p.price / l : 0; };
  const pctOff = p => p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
  /* ---------------- SETOVI ----------------
     Set je proizvod kategorije „set“ sa spiskom proizvoda (items) — pravi se i mijenja u aplikaciji.
     Redovna (precrtana) cijena seta je zbir pojedinačnih cijena; stanje seta se računa iz stanja proizvoda u njemu
     (osim kad je set unaprijed upakovan: stockMode 'own'). */
  const PARTS = window.SOFIA_PARTS || {};
  const partInfo = id => byId(id) || PARTS[id] || null;
  const isSet = p => !!p && p.cat === 'set';
  const setItems = p => isSet(p) && Array.isArray(p.items) ? p.items.filter(i => i && i.q > 0 && partInfo(i.id)) : [];
  const setComplete = p => isSet(p) && Array.isArray(p.items) && p.items.length > 0 && p.items.every(i => i && i.q > 0 && partInfo(i.id));
  const bundleParts = p => (isSet(p) && p.stockMode !== 'own' && Array.isArray(p.items) && p.items.length) ? p.items : null;
  const setPieces = p => setItems(p).reduce((a, i) => a + i.q, 0);
  const setSum = p => +setItems(p).reduce((a, i) => a + partInfo(i.id).price * i.q, 0).toFixed(2);
  const sizeOf = p => setComplete(p) ? t('set.n', { n: setPieces(p) }) : p.size;
  const allSets = () => P.filter(p => isSet(p) && setComplete(p));
  const featSet = () => { const a = P.filter(isSet); return a.find(p => p.feat) || a[0] || null; };
  function normSets() { P.forEach(p => { if (setComplete(p)) { const sum = setSum(p); p.old = sum > p.price + 0.004 ? sum : 0; } }); }
  normSets();
  const siblings = p => p.group ? P.filter(x => x.group === p.group).sort((a, b) => litres(a) - litres(b)) : [];

  /* ---------------- logo ---------------- */
  function paintLogo(svg) {
    svg.setAttribute('viewBox', LOGO.vb);
    svg.innerHTML = LOGO.paths.map(d => `<path fill="#23533B" fill-rule="evenodd" d="${d}"/>`).join('');
  }
  $$('.js-logo').forEach(paintLogo);

  function ringSVG(uid, key) {
    return `<svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${uid}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#${uid}" textLength="486" lengthAdjust="spacingAndGlyphs">${t(key || 'ring')}</textPath></text><g transform="translate(100 100)"><path d="M-14 12C-14-4-3-14 15-14c0 17-10 27-27 27M-14 12c6-8 12-13 21-17" fill="none" stroke="#23533B" stroke-width="2.6" stroke-linecap="round"/></g></svg>`;
  }

  /* ---------------- bubbles (canvas) ---------------- */
  function Bubbles(canvas, opt) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = Math.min(2, devicePixelRatio || 1), list = [], running = true;
    const o = Object.assign({ count: 22, colors: ['255,255,255'], min: 4, max: 26, speed: .35, alpha: .55 }, opt);
    function size() { const r = canvas.getBoundingClientRect(); w = r.width; h = r.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function make(init) { const r = o.min + Math.random() * (o.max - o.min); return { x: Math.random() * w, y: init ? Math.random() * h : h + r + Math.random() * 80, r, s: o.speed * (.4 + Math.random()) * (1 + r / o.max), ph: Math.random() * 6.28, c: o.colors[(Math.random() * o.colors.length) | 0] }; }
    size(); for (let i = 0; i < o.count; i++) list.push(make(true));
    addEventListener('resize', size);
    let last = performance.now();
    function frame(now) {
      if (!running) return;
      const dt = Math.min(50, now - last) / 16.67; last = now;
      ctx.clearRect(0, 0, w, h);
      for (const b of list) {
        b.y -= b.s * dt; b.ph += .02 * dt; const x = b.x + Math.sin(b.ph) * 10;
        if (b.y < -b.r - 10) Object.assign(b, make(false));
        const g = ctx.createRadialGradient(x - b.r * .35, b.y - b.r * .35, b.r * .1, x, b.y, b.r);
        g.addColorStop(0, `rgba(255,255,255,${o.alpha})`); g.addColorStop(.6, `rgba(${b.c},${o.alpha * .18})`); g.addColorStop(1, `rgba(${b.c},${o.alpha * .5})`);
        ctx.beginPath(); ctx.arc(x, b.y, b.r, 0, 6.283); ctx.fillStyle = g; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = `rgba(${b.c},${o.alpha * .6})`; ctx.stroke();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return { stop() { running = false; } };
  }

  /* ---------------- PRELOADER ---------------- */
  function runPreloader() {
    return new Promise(resolve => {
      const pl = $('#preloader'), svg = $('#pl-logo');
      svg.setAttribute('viewBox', LOGO.vb);
      const clip = LOGO.paths.map(d => `<path clip-rule="evenodd" d="${d}"/>`).join('');
      const strokes = LOGO.paths.map(d => `<path class="pl-s" fill="none" stroke="#23533B" stroke-width="1.6" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="${d}"/>`).join('');
      svg.innerHTML = `<defs><clipPath id="plClip">${clip}</clipPath><linearGradient id="plGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E6B4C"/><stop offset="1" stop-color="#163A29"/></linearGradient></defs>
        <g clip-path="url(#plClip)"><rect x="0" y="0" width="820" height="240" fill="#EDE3CF"/><path id="plW2" fill="#9D86C9" opacity=".55"/><path id="plW1" fill="url(#plGrad)"/></g><g>${strokes}</g>`;
      $('#pl-tag').textContent = ({ me: 'PRIRODNO · NJEŽNO · BEZBJEDNO', en: 'NATURAL · GENTLE · SAFE', ru: 'НАТУРАЛЬНО · БЕРЕЖНО · БЕЗОПАСНО' })[lang];
      const bub = Bubbles($('#pl-bubbles'), { count: 26, colors: ['232,212,154', '157,134,201', '35,83,59'], alpha: .5, speed: .55 });
      const strokesEl = $$('.pl-s', svg), w1 = $('#plW1', svg), w2 = $('#plW2', svg), num = $('#pl-num');
      const T = 2500, start = performance.now();
      const wave = (level, amp, phase, freq) => {
        let d = `M0 ${level}`;
        for (let x = 0; x <= 820; x += 20) d += ` L${x} ${(level + Math.sin(x / freq + phase) * amp).toFixed(1)}`;
        return d + ' L820 260 L0 260Z';
      };
      anim($('#pl-tag'), [{ opacity: 0, letterSpacing: '.9em' }, { opacity: 1, letterSpacing: '.42em' }], { duration: 1200, delay: 1000 });
      let loaded = document.readyState === 'complete';
      addEventListener('load', () => loaded = true);
      let done = false;
      function frame(now) {
        const el = now - start;
        strokesEl.forEach((s, i) => { const p = clamp((el - 80 - i * 120) / 900, 0, 1); s.setAttribute('stroke-dashoffset', (1 - easeIO(p)).toFixed(3)); });
        const lp = easeIO(clamp((el - 650) / 1500, 0, 1));
        const level = lerp(215, 6, lp), amp = 9 * (1 - lp * .6);
        w1.setAttribute('d', wave(level, amp, el / 260, 46));
        w2.setAttribute('d', wave(level - 10, amp * 1.2, el / 200 + 2, 38));
        num.textContent = Math.round(easeIO(clamp(el / (T - 200), 0, 1)) * 100);
        if (el > T && loaded && !done) { done = true; exit(); return; }
        if (!done) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
      // sigurnosni izlaz ako 'load' kasni (spore slike)
      setTimeout(() => { loaded = true; }, 5000);
      function exit() {
        anim($('.pl-center', pl), [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.92) translateY(-30px)', opacity: 0 }], { duration: 600, easing: EASE_IO });
        anim($('.pl-foot', pl), [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
        const a = anim(pl, [{ clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)' }, { clipPath: 'inset(0% 0% 100% 0% round 0px 0px 50vw 50vw)' }], { duration: 1100, delay: 350, easing: EASE_IO });
        setTimeout(() => { document.body.classList.remove('is-loading'); resolve(); }, 650);
        a.onfinish = () => { bub.stop(); pl.remove(); };
      }
    });
  }

  /* ---------------- i18n ---------------- */
  function applyI18n() {
    document.documentElement.lang = { me: 'sr-ME', en: 'en', ru: 'ru' }[lang];
    document.title = t('meta.title');
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    const ring = $('#ringText'); if (ring) ring.textContent = t('ring');
    $$('.js-phone').forEach(e => e.textContent = SHOP.phone);
    $$('.js-mail').forEach(e => e.textContent = SHOP.email);
    $$('.js-co-name').forEach(e => e.textContent = CO.name + (CO.city ? ', ' + CO.city : '')); $$('.js-co-pib').forEach(e => { e.textContent = CO.pib ? ' · PIB ' + CO.pib : ''; });
    $$('.js-cities').forEach(sel => { const v = sel.value; sel.innerHTML = window.SOFIA_CITIES.map(c => `<option>${c}</option>`).join(''); if (v) sel.value = v; });
    $('.js-ig').href = SHOP.instagram; $('.js-fb').href = SHOP.facebook; $('.js-tt').href = SHOP.tiktok;
    $$('#lang button').forEach((b, i) => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); if (on) $('.lang-pill').style.transform = `translateX(${b.offsetLeft - 4}px)`; });
    splitHero();
    buildMarquee();
    renderStatic();
    renderDynamic();
    if (window.csSync) csSync();
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; store.set('sofia_lang', l);
    const app = $('#app');
    anim(app, [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(6px)' }], { duration: 220, easing: 'ease-in' }).onfinish = () => {
      applyI18n(); $$('.view.on [data-r]').forEach(e => e.classList.add('in'));
      showHeroWords(true);
      anim(app, [{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 420 }).onfinish = function () { this.cancel(); };
    };
  }
  $$('#lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* hero title split */
  function splitHero() {
    const h = $('#heroTitle'); const words = t('hero.title').split(' ');
    h.innerHTML = words.map((w, i) => { const inner = i >= words.length - 2 ? `<em>${w}</em>` : w; return `<span class="w"><span>${inner}</span></span>`; }).join(' ');
  }
  function showHeroWords(fast) {
    $$('#heroTitle .w>span').forEach((s, i) => anim(s, [{ transform: 'translateY(110%) rotate(4deg)' }, { transform: 'translateY(0) rotate(0)' }], { duration: fast ? 700 : 1200, delay: (fast ? 40 : 90) * i, easing: EASE }));
  }

  /* ---------------- marquee ---------------- */
  let mq = { x: 0, w: 0, v: 0 };
  function buildMarquee() {
    const tr = $('#marquee'); const items = [1, 2, 3, 4, 5, 6, 7, 8].map(i => `<span>${t('free.' + i)}</span>`).join('');
    tr.innerHTML = items + items + items; mq.w = tr.scrollWidth / 3;
  }
  let lastY = scrollY, vel = 0;
  function tickMarquee() {
    const tr = $('#marquee');
    if (tr && tr.offsetParent) {
      mq.x -= (0.6 + Math.min(8, Math.abs(vel) * .12));
      if (mq.w && -mq.x >= mq.w) mq.x += mq.w;
      tr.style.transform = `translate3d(${mq.x}px,0,0)`;
    }
  }

  /* ---------------- product cards ---------------- */
  function stockLabel(p, big) {
    if (p.stock <= 0) return `<span class="stock out">${t('stock.out')}</span>`;
    const lf = +SHOP.lowFrom || 0;
    if (lf && p.stock < lf) {
      if (big) return `<span class="stock left big"><span class="sl-t"><i></i>${t('stock.hurry', { n: p.stock })}</span><span class="sl-bar">${Array.from({ length: Math.min(lf, 20) }, (_, i) => `<b class="${i < p.stock ? 'f' : ''}"></b>`).join('')}</span></span>`;
      return `<span class="stock left"><i></i>${t('stock.low', { n: p.stock })}</span>`;
    }
    return `<span class="stock">${t('stock.in')}</span>`;
  }
  function card(p) {
    const badges = [];
    if (p.badge === 'best') badges.push(`<span class="badge">${t('badge.best')}</span>`);
    if (p.old > p.price && (p.badge !== 'best' || isSet(p))) badges.push(`<span class="badge badge-sale">${t(isSet(p) ? 'badge.set' : 'badge.sale')} −${pctOff(p)}%</span>`);
    if (p.big && !isNero(p)) badges.push(`<span class="badge badge-big">${t('badge.big')}</span>`);
    if (p.scent && !p.big) badges.push(`<span class="badge badge-lav">${t('badge.lav')}</span>`);
    return `<article class="pcard${p.wide ? ' wide' : ''}${p.big ? ' big' : ''}${isNero(p) ? ' is-nero' : ''}" data-r="up" data-id="${p.id}">
      <div class="pc-media" data-open="${p.id}"><div class="pc-badges">${badges.join('')}</div><img src="${p.img}" alt="${p.name[lang]}" loading="lazy"></div>
      <div class="pc-body">
        <div class="pc-top"><span>${sizeOf(p)}</span>${stockLabel(p)}</div>
        <h3 class="pc-name" data-open="${p.id}">${p.name[lang]}</h3>
        <p class="pc-short">${p.short[lang]}</p>
        <div class="pc-foot"><span class="pc-price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ''}</span>
          <button class="add-btn${p.stock <= 0 ? ' off' : ''}" data-add="${p.id}">${ICON.plus}<span>${p.stock <= 0 ? t('stock.out') : t('cta.add')}</span></button></div>
      </div></article>`;
  }

  /* ---------------- rooms ---------------- */
  let roomIdx = 0, roomTimer = null, roomUser = false;
  function renderRoomTabs() {
    $('#roomTabs').innerHTML = ROOMS.map((r, i) => `<button class="rtab${i === roomIdx ? ' on' : ''}" data-room="${i}"><i>${ICON[r.key]}</i><span>${t('room.' + r.key)}</span></button>`).join('');
  }
  function roomHTML(i) {
    const r = ROOMS[i], p = byId(r.id);
    return `<div class="room-copy"><p class="kicker">${t('room.' + r.key)}</p><h3 class="h-md">${p.name[lang]}</h3><p class="lead">${p.desc[lang]}</p>
      <div class="room-meta"><span class="price">${money(p.price)}</span><span class="size-pill">${p.size}</span>${p.scent ? `<span class="lav-pill">${t('badge.lav')}</span>` : ''}</div>
      <div class="hero-ctas" style="margin:0"><button class="btn btn-primary magnetic" data-add="${p.id}"><span>${t('cta.add')}</span></button><a href="#proizvod-${p.id}" data-go="proizvod-${p.id}" class="btn btn-ghost"><span>${t('cta.more')}</span></a></div></div>
      <div class="room-visual"><span class="disc"></span><img src="${p.img}" alt="${p.name[lang]}"></div><span class="room-num">0${i + 1}</span>`;
  }
  function setRoom(i, animate) {
    const stage = $('#roomStage');
    roomIdx = (i + ROOMS.length) % ROOMS.length;
    $$('.rtab').forEach((b, k) => b.classList.toggle('on', k === roomIdx));
    if (!animate) { stage.innerHTML = roomHTML(roomIdx); bindMagnetic(stage); return; }
    const oldImg = $('.room-visual img', stage), oldCopy = $('.room-copy', stage);
    const out = [];
    if (oldImg) out.push(anim(oldImg, [{ transform: 'translateY(0) rotate(0)', opacity: 1 }, { transform: 'translateY(-60px) rotate(-8deg)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.6,0,.8,.4)' }).finished);
    if (oldCopy) out.push(anim(oldCopy, [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(-30px)' }], { duration: 380, easing: 'ease-in' }).finished);
    Promise.all(out).then(() => {
      stage.innerHTML = roomHTML(roomIdx); bindMagnetic(stage);
      anim($('.room-visual img', stage), [{ transform: 'translateY(90px) rotate(8deg) scale(.9)', opacity: 0 }, { transform: 'translateY(0) rotate(0) scale(1)', opacity: 1 }], { duration: 1000 });
      anim($('.room-visual .disc', stage), [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: .75 }], { duration: 900 });
      $$('.room-copy > *', stage).forEach((e, k) => anim(e, [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 800, delay: 60 * k }));
      anim($('.room-num', stage), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 900 });
    });
  }
  $('#roomTabs').addEventListener('click', e => { const b = e.target.closest('.rtab'); if (!b) return; roomUser = true; setRoom(+b.dataset.room, true); });
  function roomAuto() {
    clearInterval(roomTimer);
    roomTimer = setInterval(() => {
      if (roomUser || document.hidden) return;
      const st = $('#roomStage'); if (!st.offsetParent) return;
      const r = st.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      setRoom(roomIdx + 1, true);
    }, 6000);
  }

  /* ---------------- static lists ---------------- */
  function renderStatic() {
    $('#freeList').innerHTML = (window.SOFIA_FREE || []).map((f, i) => `<button class="ff" type="button" style="--i:${i}" aria-label="${t('free.' + (i + 1))}">
      <span class="ff-in"><span class="ff-front"><i class="ff-n">${String(i + 1).padStart(2, '0')}</i><b class="ff-sym${f.small ? ' sm' : ''}">${f.sym}</b><span class="ff-name">${t('free.' + (i + 1)).replace(/^(Bez|No|Без)\s+/i, '').replace(/^./, c => c.toUpperCase())}</span><svg class="ff-x" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M8 92 L92 8" pathLength="1"/></svg><span class="ff-tag">0%</span></span>
      <span class="ff-back"><svg viewBox="0 0 24 24"><path d="M4 20C4 11 10 5 20 4c-1 10-7 16-16 16Zm0 0 9-9"/></svg><b>${t('free.' + (i + 1))}</b><span>${t('ff.d' + (i + 1))}</span></span></span></button>`).join('');
    ffObserve();
    $('#faq').innerHTML = [1, 2, 3, 4, 5].map(i => `<div class="faq-item" data-r="up"><button class="faq-q"><span>${t('faq.q' + i)}</span><span class="pm"></span></button><div class="faq-a"><p>${t('faq.a' + i)}</p></div></div>`).join('');
    $('#ftrProducts').innerHTML = P.filter(p => p.id !== 'sudovi-05' && !p.big).map(p => `<li><a href="#proizvod-${p.id}" data-go="proizvod-${p.id}">${p.name[lang]}</a></li>`).join('');
    renderSetBanner();
    renderRoomTabs();
    setRoom(roomIdx, false);
    renderNero();
    $('#citySel').innerHTML = window.SOFIA_CITIES.map(c => `<option>${c}</option>`).join('');
    observeNew(document);
  }
  $('#faq').addEventListener('click', e => {
    const q = e.target.closest('.faq-q'); if (!q) return;
    const it = q.parentElement, a = $('.faq-a', it), open = !it.classList.contains('open');
    $$('.faq-item.open').forEach(o => { if (o !== it) toggleFaq(o, false); });
    toggleFaq(it, open);
  });
  function toggleFaq(it, open) {
    const a = $('.faq-a', it); const from = a.offsetHeight; it.classList.toggle('open', open);
    a.style.height = open ? 'auto' : '0px'; const to = a.offsetHeight; a.style.height = from + 'px';
    a.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 550, easing: EASE }).onfinish = () => { a.style.height = open ? 'auto' : '0px'; };
    a.style.height = open ? 'auto' : '0px';
  }


  /* ---------------- FREE-FROM periodic tiles ---------------- */
  let ffIO = null, ffDone = false;
  function ffObserve() {
    const grid = $('#freeList'); if (!grid) return;
    if (ffDone) { $$('.ff', grid).forEach(f => f.classList.add('struck')); $('#ffCount').textContent = '0'; return; }
    if (ffIO) ffIO.disconnect();
    ffIO = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; ffIO.disconnect(); ffDone = true;
      const tiles = $$('.ff', grid), cnt = $('#ffCount');
      tiles.forEach((tile, i) => {
        anim(tile, [{ opacity: 0, transform: 'translateY(30px) rotateX(-25deg)' }, { opacity: 1, transform: 'translateY(0) rotateX(0)' }], { duration: 800, delay: i * 70 }).onfinish = function () { this.cancel(); };
        setTimeout(() => {
          tile.classList.add('struck'); cnt.textContent = String(tiles.length - i - 1);
          anim(cnt, [{ transform: 'scale(1.35)', color: '#9D86C9' }, { transform: 'scale(1)', color: '' }], { duration: 420, fill: 'none' });
          if (i === tiles.length - 1) { const z = $('.ff-zero'); z.classList.add('done'); anim(z, [{ transform: 'scale(.8) rotate(-6deg)' }, { transform: 'scale(1.08) rotate(2deg)' }, { transform: 'scale(1) rotate(0)' }], { duration: 700, fill: 'none' }); }
        }, 700 + i * 260);
      });
    }), { threshold: .35 });
    ffIO.observe(grid);
  }
  document.addEventListener('click', e => { const f = e.target.closest('.ff'); if (!f) return; const was = f.classList.contains('flip'); $$('.ff.flip').forEach(x => x.classList.remove('flip')); if (!was) f.classList.add('flip'); });


  /* ---------------- IZA SCENE — deck gallery ---------------- */
  const BTS = window.SOFIA_BTS || [];
  let btsI = 0, btsTimer = null, btsBusy = false, btsVisible = false;
  const pad2 = n => String(n).padStart(2, '0');
  function btsRender() {
    const deck = $('#btsDeck'); if (!deck || !BTS.length) return;
    deck.innerHTML = BTS.map((b, i) => `<figure class="bts-card" data-i="${i}"><div class="bts-img"><img src="${b.img}" alt="${b.t[lang]}" draggable="false" loading="lazy"></div>
      <span class="bts-no">${pad2(i + 1)}</span><span class="bts-place"><svg viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>${b.place}</span>
      <figcaption><svg class="leaf" viewBox="0 0 24 24"><path d="M4 20C4 11 10 5 20 4c-1 10-7 16-16 16Zm0 0 9-9"/></svg><b>${b.t[lang]}</b><span>${b.d[lang]}</span></figcaption></figure>`).join('');
    $('#btsChapters').innerHTML = BTS.map((b, i) => `<li><button data-bts="${i}"><i>${pad2(i + 1)}</i><span>${b.t[lang]}</span><em class="bar"><u></u></em></button></li>`).join('');
    $('#btsAll').textContent = pad2(BTS.length);
    btsLayout(false); btsBind();
  }
  function btsLayout(animate) {
    const cards = $$('#btsDeck .bts-card'), n = cards.length;
    cards.forEach(c => {
      const k = (+c.dataset.i - btsI + n) % n; // 0 = top
      c.style.zIndex = n - k;
      const tr = k === 0 ? 'translate(0,0) rotate(-1.5deg) scale(1)' : k === 1 ? 'translate(5%,-4%) rotate(4deg) scale(.95)' : k === 2 ? 'translate(9%,-8%) rotate(8deg) scale(.9)' : 'translate(11%,-10%) rotate(10deg) scale(.86)';
      const op = k > 2 ? 0 : 1;
      c.classList.toggle('top', k === 0);
      if (animate) c.animate([{ transform: c.style.transform || tr, opacity: c.style.opacity || 1 }, { transform: tr, opacity: op }], { duration: 650, easing: EASE, fill: 'none' });
      c.style.transform = tr; c.style.opacity = op;
    });
    $('#btsNow').textContent = pad2(btsI + 1);
    anim($('#btsNow'), [{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 500, fill: 'none' });
    $$('#btsChapters button').forEach((b, i) => { b.classList.toggle('on', i === btsI); b.classList.toggle('past', i < btsI); });
    const ch = $('#btsChapters'), onb = $('#btsChapters button.on'); if (ch && onb && innerWidth < 900) ch.scrollTo({ left: onb.parentElement.offsetLeft - 16, behavior: 'smooth' });
    btsProgress();
  }
  function btsProgress() {
    $$('#btsChapters .bar u').forEach(u => u.getAnimations().forEach(a => a.cancel()));
    const u = $(`#btsChapters button[data-bts="${btsI}"] .bar u`);
    if (u && btsVisible) { const a = u.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 5500, easing: 'linear', fill: 'forwards' }); a.onfinish = () => btsGo(btsI + 1, 1); }
  }
  function btsGo(i, dir = 1) {
    if (btsBusy || !BTS.length) return;
    const n = BTS.length, next = (i + n) % n; if (next === btsI) return;
    const top = $(`#btsDeck .bts-card[data-i="${btsI}"]`);
    btsBusy = true;
    if (dir > 0 && top) {
      const a = top.animate([{ transform: top.style.transform, opacity: 1 }, { transform: 'translate(-120%, 12%) rotate(-24deg) scale(.9)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.5,0,.75,0)' });
      a.onfinish = () => { btsI = next; top.style.opacity = 0; btsLayout(true); btsBusy = false; };
    } else {
      btsI = next; const nt = $(`#btsDeck .bts-card[data-i="${btsI}"]`); btsLayout(false);
      nt.animate([{ transform: 'translate(-120%, 12%) rotate(-24deg) scale(.9)', opacity: 0 }, { transform: nt.style.transform, opacity: 1 }], { duration: 650, easing: EASE });
      setTimeout(() => btsBusy = false, 650);
    }
  }
  function btsBind() {
    const deck = $('#btsDeck'); if (!deck || deck._b) return; deck._b = 1;
    let sx = 0, sy = 0, dx = 0, drag = false, card = null, base = '';
    deck.addEventListener('pointerdown', e => {
      card = e.target.closest('.bts-card.top'); if (!card || btsBusy) return;
      drag = true; sx = e.clientX; sy = e.clientY; dx = 0; base = card.style.transform; card.setPointerCapture(e.pointerId); card.classList.add('drag');
      $$('#btsChapters .bar u').forEach(u => u.getAnimations().forEach(a => a.pause()));
    });
    deck.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - sx; const dy = (e.clientY - sy) * .3; card.style.transform = `translate(${dx}px,${dy}px) rotate(${-1.5 + dx / 18}deg)`; });
    const end = () => {
      if (!drag) return; drag = false; card.classList.remove('drag');
      if (Math.abs(dx) > 90) {
        const dirX = dx < 0 ? -1 : 1; const c = card; btsBusy = true;
        c.animate([{ transform: c.style.transform, opacity: 1 }, { transform: `translate(${dirX * 140}%, 10%) rotate(${dirX * 26}deg)`, opacity: 0 }], { duration: 420, easing: 'ease-in' }).onfinish = () => { btsI = (btsI + (dirX < 0 ? 1 : -1) + BTS.length) % BTS.length; c.style.opacity = 0; btsLayout(true); btsBusy = false; };
      } else { card.animate([{ transform: card.style.transform }, { transform: base }], { duration: 500, easing: 'cubic-bezier(.3,1.6,.5,1)' }); card.style.transform = base; if (Math.abs(dx) < 6) btsGo(btsI + 1, 1); else btsProgress(); }
    };
    deck.addEventListener('pointerup', end); deck.addEventListener('pointercancel', end);
    $('#btsChapters').addEventListener('click', e => { const b = e.target.closest('[data-bts]'); if (!b) return; const i = +b.dataset.bts; btsGo(i, i > btsI ? 1 : -1); });
    $('#btsNext').addEventListener('click', () => btsGo(btsI + 1, 1));
    $('#btsPrev').addEventListener('click', () => btsGo(btsI - 1, -1));
    new IntersectionObserver(es => es.forEach(en => { btsVisible = en.isIntersecting; if (btsVisible) btsProgress(); else $$('#btsChapters .bar u').forEach(u => u.getAnimations().forEach(a => a.pause())); }), { threshold: .4 }).observe($('.bts-stage'));
    // mouse tilt on top card
    if (fine) $('.bts-stage').addEventListener('pointermove', e => { if (drag) return; const r = deck.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; deck.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`; });
    if (fine) $('.bts-stage').addEventListener('pointerleave', () => deck.style.transform = '');
  }

  /* ---------------- Nero Sept (početna) ---------------- */
  const neroPick = {};
  function renderNero() {
    const box = $('#neroCards'); if (!box) return;
    const sec = box.closest('.nero-sec'); const groups = ['nerosept', 'nerolipo'].map(g => P.filter(p => p.group === g).sort((a, b) => litres(a) - litres(b))).filter(g => g.length);
    sec.hidden = !groups.length; if (!groups.length) return;
    box.innerHTML = groups.map((g, gi) => {
      const p = g.find(x => x.id === neroPick[g[0].group]) || g[0];
      return `<article class="ncard" data-id="${p.id}" data-group="${p.group}">
        <span class="nc-tag">${t(gi === 0 ? 'nero.tagA' : 'nero.tagB')}</span>
        <div class="nc-media" data-open="${p.id}"><span class="nc-disc"></span><img src="${p.img}" alt="${p.name[lang]}" loading="lazy"></div>
        <div class="nc-body"><h3 data-open="${p.id}">${p.name[lang]}</h3><p>${p.short[lang]}</p>
          <div class="var-row sm">${g.map(x => `<button type="button" class="var${x.id === p.id ? ' on' : ''}" data-npick="${x.id}"><b>${x.size}</b></button>`).join('')}</div>
          <div class="nc-foot"><span class="nc-price"><b>${money(p.price)}</b>${p.old > p.price ? `<s>${money(p.old)}</s><em>${t('nero.save', { x: money(p.old - p.price) })}</em>` : ''}</span>
            <button class="add-btn${p.stock <= 0 ? ' off' : ''}" data-add="${p.id}">${ICON.plus}<span>${p.stock <= 0 ? t('stock.out') : t('cta.add')}</span></button></div></div></article>`;
    }).join('');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-npick]'); if (!b) return;
    const p = byId(b.dataset.npick); if (!p) return; neroPick[p.group] = p.id;
    const card = b.closest('.ncard'), oldImg = $('.nc-media img', card);
    anim(oldImg, [{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(-30px) scale(.92)' }], { duration: 260, easing: 'ease-in' }).onfinish = () => {
      renderNero(); const nc = $(`.ncard[data-group="${p.group}"]`);
      anim($('.nc-media img', nc), [{ opacity: 0, transform: 'translateY(50px) scale(.9) rotate(4deg)' }, { opacity: 1, transform: 'none' }], { duration: 700 });
      anim($('.nc-price', nc), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 500 });
    };
  });

  /* ---------------- shop ---------------- */
  let filter = 'all', sort = 'rec';
  function renderChips() {
    const cats = ['all', 'set', 'kitchen', 'bath', 'glass', 'floor', 'dish', 'nero'].filter(c => c === 'all' || P.some(p => p.cat === c));
    $('#chips').innerHTML = cats.map(c => { const n = c === 'all' ? P.length : P.filter(p => p.cat === c).length; return `<button class="chip${c === filter ? ' on' : ''}" data-f="${c}">${c === 'all' ? t('f.all') : t(CAT_LABEL[c])}<sup>${n}</sup></button>`; }).join('');
    $$('#sort option').forEach(o => o.textContent = t(o.dataset.i18n)); $('#sort').value = sort;
  }
  function renderShop(animate) {
    let list = P.filter(p => filter === 'all' || p.cat === filter);
    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    const g = $('#shopGrid');
    const sepAt = filter === 'all' && sort === 'rec' ? list.findIndex(isNero) : -1;
    g.innerHTML = list.map((p, i) => (i === sepAt && i > 0 ? `<div class="grid-sep" data-r="up"><span class="gs-line"></span><p class="kicker">${t('shop.sepK')}</p><h2 class="h-md">${t('shop.sepT')}</h2><p>${t('shop.sepD')}</p></div>` : '') + card(p)).join('');
    if (animate) { $$('.grid-sep', g).forEach(c => c.classList.add('in')); $$('.pcard', g).forEach((c, i) => { c.classList.add('in'); anim(c, [{ opacity: 0, translate: '0 40px', scale: '.96' }, { opacity: 1, translate: '0 0', scale: '1' }], { duration: 800, delay: 60 * i }).onfinish = function () { this.cancel(); }; }); }
    else observeNew(g);
    bindTilt(g);
  }
  $('#chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; filter = c.dataset.f; renderChips(); renderShop(true); });
  $('#sort').addEventListener('change', e => { sort = e.target.value; renderShop(true); });

  /* ---------------- product page ---------------- */
  let pdQty = 1, pdTab = 'desc';
  function renderPD(id) {
    const p = byId(id) || P[1]; const room = CAT_LABEL[p.cat];
    const sib = siblings(p), pl = perLitre(p), nero = isNero(p);
    $('#pd').innerHTML = `<div class="pd-media${nero ? ' is-nero' : ''}${p.big ? ' big' : ''}" data-r="clip-img">${ringSVG('ringPd', nero ? 'ring.nero' : 'ring')}${nero ? '' : '<svg class="lav"><use href="#lavender"/></svg>'}<img src="${p.img}" alt="${p.name[lang]}"></div>
      <div class="pd-info">
        <a href="#proizvodi" data-go="proizvodi" class="pd-back" data-r="up">${ICON.arrowL}<span>${t('p.back')}</span></a>
        <p class="kicker" data-r="up">${t(room)}</p>
        <h1 class="h-xl" data-r="clip">${p.name[lang]}</h1>
        <div class="pd-meta" data-r="up"><span class="size-pill">${sizeOf(p)}</span>${p.scent ? `<span class="lav-pill">${t('badge.lav')}</span>` : ''}${pctOff(p) ? `<span class="sale-pill">${t(isSet(p) ? 'badge.set' : 'badge.sale')} −${pctOff(p)}%</span>` : ''}${stockLabel(p, true)}</div>
        <p class="lead" data-r="up">${p.short[lang]}</p>
        ${sib.length > 1 ? `<div class="pd-var" data-r="up"><small>${t('p.pack')}</small><div class="var-row">${sib.map(x => `<a href="#proizvod-${x.id}" data-go="proizvod-${x.id}" class="var${x.id === p.id ? ' on' : ''}"><b>${x.size}</b><span>${money(x.price)}</span></a>`).join('')}</div></div>` : ''}
        <div class="price" data-r="up">${money(p.price)}${p.old ? ` <s style="font-size:20px;color:var(--muted);font-family:var(--sans)">${money(p.old)}</s>` : ''}${pl && litres(p) !== 1 ? `<small class="perl">${t('p.perl', { x: money(pl) })}</small>` : ''}</div>
        <div class="pd-buy" data-r="up" style="margin-top:22px"><div class="qty"><button data-q="-1">−</button><span id="pdQty">${pdQty}</span><button data-q="1">+</button></div>
          <button class="btn btn-primary magnetic" data-add="${p.id}" data-qty="pd"><span>${t('cta.add')}</span>${ICON.bag.replace('<svg', '<svg style="stroke-width:1.8"')}</button></div>
        ${setBoxHTML(p)}
        <div data-r="up"><div class="tabs-h">${['desc', 'use', 'free'].map(k => `<button data-tab="${k}" class="${k === pdTab ? 'on' : ''}">${t(k === 'free' && p.comp ? 'p.comp' : 'p.' + k)}</button>`).join('')}</div>
        <div class="tab-body" id="tabBody">${tabText(p, pdTab)}</div></div>
        <ul class="trust" data-r="up"><li>${ICON.truck}${t('p.t1')}</li><li>${ICON.cash}${t('p.t2')}</li><li>${ICON.factory}${t('p.t3')}</li></ul>
      </div>`;
    $('#pd').dataset.id = p.id;
    const rel = P.filter(x => x.id !== p.id && (nero ? isNero(x) : (!isNero(x) && !x.big && !isSet(x) && x.id !== 'sudovi-05'))).slice(0, 4);
    $('#related').innerHTML = rel.map(card).join('');
    bindMagnetic($('#pd')); bindTilt($('#related'));
  }
  /* sastav seta na stranici proizvoda: šta je unutra, koliko košta pojedinačno i kolika je ušteda */
  function setBoxHTML(p) {
    const its = setItems(p); if (!its.length) return '';
    const sum = setSum(p), save = +(sum - p.price).toFixed(2);
    return `<div class="set-box" data-r="up"><p class="set-box-h"><b>${t('set.in')}</b><span>${t('set.n', { n: setPieces(p) })}</span></p>
      <ul class="set-list">${its.map(i => { const c = partInfo(i.id), live = !!byId(i.id); return `<li>${live ? `<a href="#proizvod-${c.id}" data-go="proizvod-${c.id}">` : '<span class="sl-row">'}<img src="${c.img}" alt="" loading="lazy"><i>${i.q}×</i><span><b>${c.name[lang] || c.name.me}</b><small>${c.size}</small></span><em>${money(c.price * i.q)}</em>${live ? '</a>' : '</span>'}</li>`; }).join('')}</ul>
      ${save > 0.004 ? `<div class="set-math"><span>${t('set.sep')} <s>${money(sum)}</s></span><b>${t('set.you')} ${money(save)}</b></div>` : ''}</div>`;
  }
  function tabText(p, k) { return `<p>${k === 'desc' ? p.desc[lang] : k === 'use' ? p.use[lang] : p.comp ? (p.comp[lang] || p.comp.me) : t('p.freelist')}</p>`; }
  $('#pd').addEventListener('click', e => {
    const q = e.target.closest('[data-q]');
    if (q) {
      const id = $('#pd').dataset.id; syncStock(); const max = Math.max(1, room(id)), want = pdQty + +q.dataset.q;
      if (+q.dataset.q > 0 && want > max) { toast(room(id) <= 0 ? t('stock.max', { n: capOf(id) }) : t('stock.only', { n: room(id) })); anim($('.pd-buy .qty'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 360, fill: 'none' }); }
      pdQty = clamp(want, 1, Math.min(20, max)); $('#pdQty').textContent = pdQty; anim($('#pdQty'), [{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 400 });
    }
    const tb = e.target.closest('[data-tab]');
    if (tb) {
      pdTab = tb.dataset.tab; $$('.tabs-h button').forEach(b => b.classList.toggle('on', b === tb));
      const body = $('#tabBody'); const p = byId($('#pd').dataset.id);
      anim(body, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(8px)' }], { duration: 180 }).onfinish = () => { body.innerHTML = tabText(p, pdTab); anim(body, [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 400 }); };
    }
  });

  /* traka sa setom na početnoj: istaknuti set iz aplikacije (ili prvi po redu); ostali setovi ispod nje */
  function renderSetBanner() {
    normSets();
    const s = featSet(), sb = $('.set-banner'), sec = sb && (sb.closest('section') || sb);
    if (!sb) return;
    if (sec) sec.hidden = !s;
    if (!s) return;
    $('[data-i18n="set.title"]', sb).textContent = s.name[lang] || s.name.me;
    $('[data-i18n="set.lead"]', sb).textContent = s.short[lang] || s.short.me;
    $('.js-set-price').textContent = money(s.price); $('.js-set-old').textContent = s.old > s.price ? money(s.old) : '';
    const sv = $('.js-set-save'); sv.textContent = money(Math.max(0, s.old - s.price)); sv.closest('.pill-save').hidden = !(s.old > s.price);
    if (s.img) $('#setImg').src = s.img;
    $('[data-add]', sb).dataset.add = s.id;
    const more = $('a[data-go]', sb); more.dataset.go = 'proizvod-' + s.id; more.setAttribute('href', '#proizvod-' + s.id);
    const rest = P.filter(p => isSet(p) && p !== s).slice(0, 3), box = $('#moreSets');
    if (box) { box.hidden = !rest.length; box.innerHTML = rest.length ? `<p class="kicker">${t('set.more')}</p><div class="grid-products">${rest.map(card).join('')}</div>` : ''; if (rest.length) { $$('[data-r]', box).forEach(e => e.classList.add('in')); bindTilt(box); } }
  }

  /* ---------------- dynamic render ---------------- */
  function renderDynamic() {
    const feat = [featSet(), byId('kuhinja'), byId('podovi')].filter(Boolean); P.forEach(p => { if (feat.length < 3 && !feat.includes(p) && !p.big) feat.push(p); });
    $('#featured').innerHTML = feat.map(card).join('');
    renderSetBanner();
    bindTilt($('#featured'));
    renderChips(); renderShop(false);
    if (current.startsWith('proizvod-')) renderPD(current.slice(9));
    if (LEGAL[current]) renderLegal(current);
    renderFz();
    btsRender();
    renderCart(); renderCheckout();
    observeNew(document);
  }

  /* ---------------- reveal on scroll ---------------- */
  let io = null, revealReady = false, batch = [], batchT = 0;
  function reveal(el, delay) {
    const type = el.dataset.r;
    let a;
    if (type === 'clip') a = anim(el, [{ opacity: 0, clipPath: 'inset(0 0 100% 0)', translate: '0 40px' }, { opacity: 1, clipPath: 'inset(0 0 -20% 0)', translate: '0 0' }], { duration: 1100, delay });
    else if (type === 'scale') a = anim(el, [{ opacity: 0, scale: '.92', translate: '0 60px' }, { opacity: 1, scale: '1', translate: '0 0' }], { duration: 1200, delay });
    else if (type === 'clip-img') {
      a = anim(el, [{ opacity: 1, clipPath: 'inset(18% 18% 18% 18% round 32px)' }, { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)' }], { duration: 1400, delay, easing: EASE_IO });
      const img = $('img', el); if (img) anim(img, [{ scale: '1.35' }, { scale: '1' }], { duration: 1800, delay, easing: EASE }).onfinish = function () { this.cancel(); };
    }
    else if (type === 'letters') {
      a = anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay });
      $$('path', el).forEach((p, i) => anim(p, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: 1400, delay: delay + i * 110, easing: EASE }));
    }
    else a = anim(el, [{ opacity: 0, translate: '0 44px' }, { opacity: 1, translate: '0 0' }], { duration: 1000, delay });
    a.onfinish = () => { el.classList.add('in'); a.cancel(); };
  }
  function observeNew(root) {
    if (!io) return;
    $$('[data-r]:not(.in)', root).forEach(el => io.observe(el));
  }
  function initReveal() {
    io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target; io.unobserve(el);
        if (!el.closest('.view.on') && el.closest('.view')) return;
        batch.push(el);
      });
      clearTimeout(batchT);
      batchT = setTimeout(() => { batch.forEach((el, i) => reveal(el, i * 85)); batch = []; }, 16);
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    revealReady = true;
    observeNew(document);
  }
  function resetView(view) {
    $$('[data-r]', view).forEach(el => { el.getAnimations().forEach(a => a.cancel()); el.classList.remove('in'); });
    observeNew(view);
  }

  /* counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, st = performance.now(), dur = 1800;
    (function f(n) { const p = clamp((n - st) / dur, 0, 1); el.textContent = Math.round(easeOut(p) * to); if (p < 1) requestAnimationFrame(f); })(st);
  }), { threshold: .5 });

  /* ---------------- hero motion ---------------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { pointer.tx = (e.clientX / innerWidth - .5) * 2; pointer.ty = (e.clientY / innerHeight - .5) * 2; });
  const depthEls = $$('#heroVisual [data-depth]');
  const baseRot = { lav1: -18, lav2: 22 };
  function tickHero(now) {
    if (!$('#heroVisual').offsetParent) return;
    pointer.x = lerp(pointer.x, pointer.tx, .06); pointer.y = lerp(pointer.y, pointer.ty, .06);
    const sy = Math.min(scrollY, innerHeight);
    depthEls.forEach((el, i) => {
      const d = +el.dataset.depth; const fl = Math.sin(now / 1100 + i * 1.7) * 7 * d;
      const x = pointer.x * 16 * d, y = pointer.y * 12 * d + fl - sy * .08 * d;
      const rk = el.classList.contains('lav1') ? 'lav1' : el.classList.contains('lav2') ? 'lav2' : null;
      const rot = rk ? baseRot[rk] + Math.sin(now / 900 + i) * 4 : Math.sin(now / 1600 + i) * 1.4;
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${rot.toFixed(2)}deg)`;
    });
  }
  function heroIntro() {
    showHeroWords(false);
    const items = $$('#heroVisual .hv-bottle'); const other = $$('#heroVisual .lav, #heroVisual .hv-chip');
    anim($('#heroVisual .hv-circle'), [{ scale: '.4', opacity: 0 }, { scale: '1', opacity: 1 }], { duration: 1400, easing: EASE });
    anim($('#heroVisual .ring'), [{ scale: '0', opacity: 0 }, { scale: '1', opacity: 1 }], { duration: 1200, delay: 500, easing: 'cubic-bezier(.3,1.5,.5,1)' });
    items.forEach((b, i) => anim(b, [{ translate: '0 140px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 1400, delay: 200 + i * 140, easing: EASE }));
    other.forEach((b, i) => anim(b, [{ scale: '0', opacity: 0 }, { scale: '1', opacity: 1 }], { duration: 900, delay: 800 + i * 120, easing: 'cubic-bezier(.3,1.6,.5,1)' }));
  }

  /* ---------------- scroll ---------------- */
  const hdr = $('#hdr');
  let hdrHold = 0;
  function peekHeader() { hdrHold = performance.now() + 2800; hdr.classList.remove('hide'); }
  function onScroll() {
    const y = scrollY; vel = y - lastY;
    hdr.classList.toggle('scrolled', y > 20);
    if (y > 400 && vel > 4 && !document.body.classList.contains('menu-open') && performance.now() > hdrHold) hdr.classList.add('hide'); else if (vel < -4 || y < 400) hdr.classList.remove('hide');
    lastY = y;
    const how = $('.how');
    if (how && how.offsetParent) { const r = how.getBoundingClientRect(); const p = clamp((innerHeight * .8 - r.top) / (r.height * .8), 0, 1); $('#howProgress').style.transform = `scaleX(${p})`; }
    const setImg = $('#setImg'); if (setImg && setImg.offsetParent) { const r = setImg.getBoundingClientRect(); const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; setImg.style.transform = `translateY(${(p * 40).toFixed(1)}px) rotate(${(p * -3).toFixed(2)}deg)`; }
    const life = $('.life-img img'); if (life && life.offsetParent) { const r = life.parentElement.getBoundingClientRect(); const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; life.style.transform = `scale(1.15) translateY(${(p * -40).toFixed(1)}px)`; }
  }
  addEventListener('scroll', onScroll, { passive: true });

  function loop(now) { tickHero(now); tickMarquee(); vel *= .9; requestAnimationFrame(loop); }

  /* ---------------- magnetic + tilt ---------------- */
  function bindMagnetic(root) {
    if (!fine) return;
    $$('.magnetic', root).forEach(b => {
      if (b._mg) return; b._mg = 1;
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transition = 'transform .6s cubic-bezier(.2,.75,.15,1)'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 600); });
    });
  }
  function bindTilt(root) {
    if (!fine) return;
    $$('.pcard', root).forEach(c => {
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`; });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  /* ---------------- router ---------------- */
  let current = '';
  const LEGAL = window.SOFIA_LEGAL || {};
  const VIEW_OF = r => r.startsWith('proizvod-') ? 'proizvod' : LEGAL[r] ? 'legal' : r;
  function valid(r) { return ['pocetna', 'proizvodi', 'o-brendu', 'kontakt', 'korpa', 'za-firme'].includes(r) || !!LEGAL[r] || (r.startsWith('proizvod-') && byId(r.slice(9))); }
  function show(route) {
    const v = VIEW_OF(route);
    $$('.view').forEach(x => x.classList.toggle('on', x.dataset.view === v));
    if (route.startsWith('proizvod-')) { pdQty = 1; pdTab = 'desc'; renderPD(route.slice(9)); }
    if (route === 'korpa') { stockWatch(); renderCheckout(); }
    if (LEGAL[route]) renderLegal(route);
    $$('.nav a, .mmenu nav a').forEach(a => a.classList.toggle('active', a.dataset.go === route || (route.startsWith('proizvod') && a.dataset.go === 'proizvodi')));
    current = route;
    window.scrollTo(0, 0);
    if (pendingSec) { const sec = pendingSec; pendingSec = null; setTimeout(() => scrollToSec(sec), 60); }
    const view = $(`.view[data-view="${v}"]`);
    if (revealReady) resetView(view);
    $$('.count', view).forEach(c => { c.textContent = '0'; cio.observe(c); });
    onScroll();
    setTimeout(() => window.csSync && window.csSync(), 0);
  }
  let busy = false;
  let pendingGo = null;
  function go(route, push = true) {
    route = valid(route) ? route : 'pocetna';
    // klik ili Back usred prelaza: zapamti posljednju rutu i otvori je čim se prelaz završi
    if (busy) { pendingGo = { route, push }; return; }
    closeMenu(); closeCart();
    if (route === current) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    busy = true;
    const w = $('#wipe');
    const mark = $('.wipe-mark', w);
    anim(mark, [{ transform: 'scale(.4) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1) rotate(0)', opacity: 1 }], { duration: 700, delay: 200 });
    w.style.visibility = 'visible';
    anim(w, [{ transform: 'translateY(130%)' }, { transform: 'translateY(0%)' }], { duration: 560, easing: EASE_IO }).onfinish = () => {
      show(route);
      if (push && location.hash.slice(1) !== route) { ignoreHash = true; location.hash = route; }
      if (route === 'pocetna') heroIntro();
      const out = anim(w, [{ transform: 'translateY(0%)' }, { transform: 'translateY(-130%)' }], { duration: 700, delay: 120, easing: EASE_IO });
      out.onfinish = () => { w.style.visibility = ''; out.cancel(); w.getAnimations().forEach(a => a.cancel()); busy = false; if (pendingGo) { const n = pendingGo; pendingGo = null; if (n.route !== current) go(n.route, n.push); } };
    };
  }
  let ignoreHash = false;
  addEventListener('hashchange', () => { if (ignoreHash) { ignoreHash = false; return; } go(location.hash.slice(1) || 'pocetna', false); });
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); if (g.dataset.filter) { filter = g.dataset.filter; sort = 'rec'; renderChips(); renderShop(false); } if (g.dataset.type) pendingType = g.dataset.type; if (g.dataset.sec) pendingSec = g.dataset.sec; if (g.dataset.go === current && pendingSec) { const sc = pendingSec; pendingSec = null; closeMenu(); closeCart(); scrollToSec(sc); return; } go(g.dataset.go); return; }
    const o = e.target.closest('[data-open]');
    if (o) { go('proizvod-' + o.dataset.open); return; }
    const a = e.target.closest('[data-add]');
    if (a) { const q = a.dataset.qty === 'pd' ? pdQty : 1; addToCart(a.dataset.add, q, a); }
  });
  let pendingType = null, pendingSec = null;

  /* ---------------- mobile menu ---------------- */
  function openMenu() {
    document.body.classList.add('menu-open');
    $$('.mmenu nav a').forEach((a, i) => anim(a, [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 800, delay: 250 + i * 80 }));
  }
  function closeMenu() { document.body.classList.remove('menu-open'); }
  $('#burger').addEventListener('click', () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu());

  /* ---------------- top bar ---------------- */
  let tb = 0;
  setInterval(() => {
    const m = $$('.tb-msg'); const cur = m[tb]; tb = (tb + 1) % m.length; const nx = m[tb];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 650);
    nx.classList.add('is-on');
  }, 4200);

  /* ---------------- cart ---------------- */
  let cart = store.get('sofia_cart', {});
  const cartList = () => Object.entries(cart).filter(([id, q]) => byId(id) && q > 0).map(([id, q]) => ({ p: byId(id), q }));
  const subtotal = () => cartList().reduce((s, i) => s + i.p.price * i.q, 0);
  const shipping = () => { const s = subtotal(); return s === 0 || s >= SHOP.freeShippingFrom ? 0 : SHOP.shippingPrice; };
  function saveCart() { store.set('sofia_cart', cart); renderCart(); renderCheckout(); }

  /* ---------------- STANJE ROBE (uživo) ----------------
     Demo: stanje = stanje iz aplikacije − porudžbine sa sajta koje aplikacija još nije obradila.
     Na Hostingeru ovo radi server: provjera i skidanje sa stanja u jednoj transakciji
     (UPDATE … SET stock = stock − q WHERE stock >= q) — ko prvi potvrdi, taj dobija robu. */
  const BASE = Object.fromEntries(P.map(p => [p.id, +p.stock || 0]));
  let srvStock = (window.SOFIA_BOOT || {}).stock || null, catV = (window.SOFIA_BOOT || {}).v ?? null, lastPull = 0;
  /* stvarno (fizičko) stanje po proizvodu — setovi koji se pakuju iz zaliha ovdje nemaju svoj broj */
  function stockMap() {
    if (API) return srvStock ? Object.assign({}, srvStock) : Object.assign({}, BASE);
    const db = store.get('sofia_db', null);
    const done = new Set(db && db.imported ? db.imported.orders : []);
    const m = Object.assign({}, db && Array.isArray(db.products) ? Object.fromEntries(db.products.map(p => [p.id, +p.stock || 0])) : BASE);
    store.get('sofia_orders', []).forEach(o => { if (!done.has(o.no)) (o.items || []).forEach(i => (i.parts || [{ id: i.id, q: 1 }]).forEach(c => { if (m[c.id] != null) m[c.id] -= i.q * c.q; })); });
    Object.keys(m).forEach(k => m[k] = Math.max(0, m[k]));
    return m;
  }
  const partsOf = p => bundleParts(p) || [{ id: p.id, q: 1 }];
  const fitIn = (p, rem) => Math.max(0, Math.min(...partsOf(p).map(c => Math.floor((rem[c.id] || 0) / c.q))));
  const takeFrom = (p, n, rem) => partsOf(p).forEach(c => { rem[c.id] = (rem[c.id] || 0) - n * c.q; });
  /* šta ostaje na stanju kad se odbije sve što je već u korpi (set i pojedinačni proizvodi dijele isto stanje) */
  function remaining(extra) {
    const rem = stockMap();
    Object.keys(cart).forEach(id => { const p = byId(id); if (p) takeFrom(p, cart[id], rem); });
    if (extra) Object.entries(extra).forEach(([id, n]) => { const p = byId(id); if (p) takeFrom(p, n, rem); });
    return rem;
  }
  const fits = extra => Object.values(remaining(extra)).every(n => n >= 0);
  function syncStock() {
    const m = stockMap(); let changed = false; const adj = [];
    P.forEach(p => { const n = fitIn(p, m); if (n !== p.stock) { p.stock = n; changed = true; } });
    // korpa se svodi na ono što stvarno postoji — redom kojim je punjena
    const rem = Object.assign({}, m);
    Object.keys(cart).forEach(id => {
      const p = byId(id); if (!p) return;
      const can = Math.min(cart[id], fitIn(p, rem));
      if (can < cart[id]) { adj.push({ id, want: cart[id], have: can }); if (can > 0) cart[id] = can; else delete cart[id]; }
      takeFrom(p, can, rem);
    });
    if (adj.length) store.set('sofia_cart', cart);
    if (changed || adj.length) refreshStockUI();
    return adj;
  }
  /* koliko komada još može u korpu / najviše koliko ovaj red u korpi može da naraste */
  const room = id => { const p = byId(id); return p ? fitIn(p, remaining()) : 0; };
  const capOf = id => (cart[id] || 0) + room(id);
  P.forEach(p => { p.stock = fitIn(p, stockMap()); });
  function refreshStockUI() {
    $$('.pcard[data-id]').forEach(c => {
      const p = byId(c.dataset.id); if (!p) return;
      const st = $('.pc-top .stock', c); if (st) st.outerHTML = stockLabel(p);
      const b = $('.add-btn', c); if (b && !b.classList.contains('done')) { b.classList.toggle('off', p.stock <= 0); $('span', b).textContent = p.stock <= 0 ? t('stock.out') : t('cta.add'); }
    });
    const pd = $('#pd'); if (pd && pd.dataset.id && byId(pd.dataset.id)) { const p = byId(pd.dataset.id), m = $('.pd-meta .stock', pd); if (m) m.outerHTML = stockLabel(p, true); pdQty = clamp(pdQty, 1, Math.max(1, room(p.id))); const q = $('#pdQty'); if (q) q.textContent = pdQty; }
    renderCart(); renderCheckout();
  }
  function stockWatch() { const adj = syncStock(); if (adj.length) toast(t('stock.changed')); if (API) pullStock(); }
  /* server: svježe stanje iz baze (najviše jednom u 5 s; redovno na 30 s dok je kartica otvorena) */
  async function pullStock(force) {
    if (!API || SHOP.offline || (!force && Date.now() - lastPull < 5000)) return;
    lastPull = Date.now();
    try {
      const j = await (await fetch(API + '?a=stock', { cache: 'no-store', credentials: 'same-origin' })).json();
      if (!j || !j.ok) return;
      srvStock = j.stock;
      if (!!j.paused !== !!SHOP.paused) { location.reload(); return; }
      if (catV !== null && j.v !== catV) { catV = j.v; await refreshCatalog(); return; }
      catV = j.v;
      const adj = syncStock(); if (adj.length) toast(t('stock.changed'));
    } catch (e) {}
  }
  /* server: u aplikaciji je promijenjen proizvod, cijena ili podešavanje → osvježi katalog bez ponovnog učitavanja stranice */
  async function refreshCatalog() {
    try {
      const j = await (await fetch(API + '?a=boot&json=1', { cache: 'no-store', credentials: 'same-origin' })).json();
      if (!j || !Array.isArray(j.products)) return false;
      const ids = new Set(j.products.map(p => p.id));
      for (let i = P.length - 1; i >= 0; i--) if (!ids.has(P[i].id)) P.splice(i, 1);
      j.products.forEach(n => { const p = byId(n.id); if (p) { Object.keys(p).forEach(k => { if (!(k in n)) delete p[k]; }); Object.assign(p, n); } else P.push(n); });
      P.sort((a, b) => (a.order || 0) - (b.order || 0));
      const wasPaused = !!SHOP.paused;
      window.SOFIA_APPLY_SETTINGS(j.settings || {});
      if (wasPaused !== !!SHOP.paused) { location.reload(); return true; }
      srvStock = j.stock || Object.fromEntries(j.products.map(p => [p.id, p.stock])); catV = j.v ?? catV;
      Object.keys(PARTS).forEach(k => delete PARTS[k]); (j.parts || []).forEach(x => { PARTS[x.id] = x; });
      Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
      store.set('sofia_cart', cart); normSets(); syncStock();
      applyI18n(); $$('.view.on [data-r]').forEach(e => e.classList.add('in'));
      renderCart(); renderCheckout();
      if (current.startsWith('proizvod-') && !byId(current.slice(9))) go('proizvodi');
      return true;
    } catch (e) { return false; }
  }
  if (API) { setInterval(() => { if (!document.hidden) pullStock(); }, 30000); addEventListener('focus', () => pullStock()); document.addEventListener('visibilitychange', () => { if (!document.hidden) pullStock(); }); }
  else {
    addEventListener('storage', e => { if (e.key === 'sofia_db' || e.key === 'sofia_orders') stockWatch(); });
    setInterval(() => { if (!document.hidden) stockWatch(); }, 4000);
    addEventListener('focus', stockWatch);
  }
  function showConflict(adj) {
    const m = document.createElement('div'); m.className = 'sk-modal';
    m.innerHTML = `<div class="sk-bg"></div><div class="sk-card" role="dialog" aria-modal="true"><div class="sk-ic">${ICON.bag}</div><p class="kicker">${t('stock.cfK')}</p><h3>${t('stock.cfT')}</h3><p class="sk-d">${t('stock.cfD')}</p>
      <div class="sk-list">${adj.map(a => { const p = byId(a.id); return `<div class="sk-l"><img src="${p.img}" alt=""><span><b>${p.name[lang]}</b><small>${p.size}</small></span><em class="${a.have ? '' : 'gone'}">${a.have ? t('stock.cfLine', { w: a.want, h: a.have }) : t('stock.cfGone')}</em></div>`; }).join('')}</div>
      <div class="sk-act"><button class="btn btn-ghost" data-skcart><span>${t('stock.cfCart')}</span></button><button class="btn btn-primary" data-skok><span>${t('stock.cfOk')}</span></button></div></div>`;
    document.body.appendChild(m);
    anim($('.sk-bg', m), [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    anim($('.sk-card', m), [{ opacity: 0, transform: 'translateY(40px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 700 });
    $$('.sk-l', m).forEach((l, i) => anim(l, [{ opacity: 0, transform: 'translateX(-16px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 300 + i * 90 }));
    const close = then => { anim($('.sk-card', m), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(20px) scale(.97)' }], { duration: 300, easing: 'ease-in' }); anim($('.sk-bg', m), [{ opacity: 1 }, { opacity: 0 }], { duration: 320 }).onfinish = () => { m.remove(); then && then(); }; };
    $('.sk-bg', m).onclick = () => close(); $('[data-skok]', m).onclick = () => close(); $('[data-skcart]', m).onclick = () => close(openCart);
  }
  function addToCart(id, q, srcEl) {
    const pp = byId(id); if (!pp) return;
    peekHeader();
    if (SHOP.paused) { toast(t('pause.toast')); return; }
    syncStock();
    if (pp.stock <= 0) { toast(t('stock.out')); return; }
    const r = room(id);
    if (r <= 0) { toast(t('stock.max', { n: capOf(id) })); bumpCart(); if (srcEl) anim(srcEl, [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 360, fill: 'none' }); return; }
    const capped = q > r; if (capped) q = r;
    cart[id] = (cart[id] || 0) + q; saveCart();
    if (capped) { setTimeout(() => toast(`<img src="${pp.img}" alt="">${t('stock.capped', { q })}`), 0); }
    const p = byId(id);
    let img = srcEl && srcEl.closest('.pcard, .ncard, .room-stage, .pd, .set-banner');
    img = img ? $('img', img) : null;
    if (img) flyToCart(img);
    else bumpCart();
    if (srcEl && srcEl.classList.contains('add-btn')) { const sp = $('span', srcEl); srcEl.classList.add('done'); sp.textContent = t('cta.added'); setTimeout(() => { srcEl.classList.remove('done'); sp.textContent = t('cta.add'); }, 1600); }
    if (!capped) toast(`<img src="${p.img}" alt="">${p.name[lang]} · ${t('cta.added')}`);
  }
  function flyToCart(img) {
    const r = img.getBoundingClientRect(), c0 = $('#cartBtn').getBoundingClientRect();
    let off = 0; try { off = new DOMMatrix(getComputedStyle(hdr).transform).m42; } catch (e) {}
    const c = { left: c0.left, width: c0.width, height: c0.height, top: c0.top - off };
    const f = img.cloneNode(); f.className = 'fly'; f.removeAttribute('style');
    Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(f);
    const dx = c.left + c.width / 2 - (r.left + r.width / 2), dy = c.top + c.height / 2 - (r.top + r.height / 2);
    f.animate([
      { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * .45}px,${dy * .45 - 120}px) scale(.55) rotate(-12deg)`, opacity: 1, offset: .5 },
      { transform: `translate(${dx}px,${dy}px) scale(.08) rotate(10deg)`, opacity: .2 }
    ], { duration: 900, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { f.remove(); bumpCart(); };
  }
  function bumpCart() {
    anim($('#cartBtn'), [{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 650, fill: 'none' });
    anim($('#cartCount'), [{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 500, fill: 'none' });
  }
  function rows() {
    const s = subtotal(), sh = shipping();
    return `<div class="sum-row"><span>${t('cart.sub')}</span><span>${money(s)}</span></div>
      <div class="sum-row"><span>${t('cart.ship')}</span><span class="${sh === 0 && s > 0 ? 'free' : ''}">${s === 0 ? '—' : sh === 0 ? t('cart.free') : money(sh)}</span></div>
      <div class="sum-row total"><span>${t('cart.total')}</span><span>${money(s + sh)}</span></div>`;
  }
  function renderCart() {
    const list = cartList(), n = list.reduce((a, i) => a + i.q, 0);
    $('#cartCount').textContent = n;
    $('#cartItems').innerHTML = list.length ? list.map(({ p, q }) => `<div class="ci"><img src="${p.img}" alt=""><div class="ci-info"><b>${p.name[lang]}</b><small>${sizeOf(p)}</small>
      <div class="ci-row"><div class="qty"><button data-cq="${p.id}" data-d="-1">−</button><span>${q}</span><button data-cq="${p.id}" data-d="1" class="${room(p.id) <= 0 ? 'max' : ''}">+</button></div><span class="ci-price">${money(p.price * q)}</span></div>
      ${room(p.id) <= 0 ? `<small class="ci-max"><i></i>${t('stock.cartMax', { n: q })}</small>` : (+SHOP.lowFrom && p.stock < +SHOP.lowFrom) ? `<small class="ci-max soft"><i></i>${t('stock.low', { n: p.stock })}</small>` : ''}
      <button class="ci-rm" data-rm="${p.id}">${t('cart.remove')}</button></div></div>`).join('')
      : `<div class="empty">${ICON.bag}<p>${t('cart.empty')}</p><a href="#proizvodi" data-go="proizvodi" class="btn btn-primary"><span>${t('cart.emptycta')}</span></a></div>`;
    if (list.length) $('#cartItems').insertAdjacentHTML('beforeend', upsellHTML());
    $('#cartRows').innerHTML = rows();
    const s = subtotal(), left = SHOP.freeShippingFrom - s;
    $('#shipMsg').textContent = left > 0 ? t('cart.toFree', { x: money(left) }) : t('cart.gotFree');
    $('#shipBar').style.width = clamp(s / SHOP.freeShippingFrom * 100, 0, 100) + '%';
    $('#toCheckout').style.display = list.length ? '' : 'none';
  }
  $('#cartItems').addEventListener('click', e => {
    const b = e.target.closest('[data-cq]');
    if (b) {
      const id = b.dataset.cq, d = +b.dataset.d;
      if (d > 0) { syncStock(); if (room(id) <= 0) { toast(t('stock.max', { n: capOf(id) })); const row = b.closest('.ci'); const mx = row && $('.ci-max', row); if (mx) anim(mx, [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 360, fill: 'none' }); return; } }
      cart[id] = clamp((cart[id] || 0) + d, 0, d > 0 ? capOf(id) : 999); if (!cart[id]) delete cart[id]; saveCart();
    }
    const r = e.target.closest('[data-rm]'); if (r) { const ci = r.closest('.ci'); anim(ci, [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(60px)' }], { duration: 350 }).onfinish = () => { delete cart[r.dataset.rm]; saveCart(); }; }
  });

  /* ---------------- CART UPSELL ---------------- */
  const COMPLEMENT = { kitchen: ['dish', 'glass'], bath: ['floor', 'glass'], glass: ['bath', 'kitchen'], floor: ['bath', 'kitchen'], dish: ['kitchen', 'glass'], set: ['dish'], nero: ['nero'] };
  function bestCombo(left) {
    // najmanji iznos ≥ preostalog, do 4 proizvoda; prednost: bez ponavljanja, proizvodi kojih nema u korpi, manje komada
    const pool = upPool().filter(p => room(p.id) > 0); let best = null; const cnt = {};
    const walk = (start, picked, sum) => {
      if (sum >= left) {
        const ids = picked.map(p => p.id), dup = ids.length - new Set(ids).size, inCart = ids.filter(id => cart[id]).length;
        const score = sum + dup * 1.5 + inCart * 0.6 + picked.length * 0.15;
        if (!best || score < best.score) best = { items: picked.slice(), sum, score };
        return;
      }
      if (picked.length >= 4) return;
      for (let i = start; i < pool.length; i++) { const id = pool[i].id; if ((cnt[id] || 0) >= room(id)) continue; cnt[id] = (cnt[id] || 0) + 1; picked.push(pool[i]); walk(i, picked, sum + pool[i].price); picked.pop(); cnt[id]--; }
    };
    walk(0, [], 0); return best;
  }
  const upShort = p => isSet(p) ? ({ me: 'Set', en: 'Set', ru: 'Набор' })[lang] : isNero(p) ? p.name[lang].replace('Nero Sept ', '') + ' ' + p.size : t(CAT_LABEL[p.cat]) + (p.cat === 'dish' || p.big ? ' ' + p.size : '');
  // predlozi u korpi ostaju u „svijetu“ onoga što je već u korpi: Nero Sept i kanisteri od 5 l nude se samo kupcima koji ih već uzimaju
  function upPool() { const c = cartList().map(i => i.p), hasNero = c.some(isNero), hasBig = c.some(p => p.big && !isNero(p)); return P.filter(p => (isNero(p) ? hasNero : true) && (p.big && !isNero(p) ? hasBig : true)); }
  function upCard(p, left) {
    const unlock = left > 0 && p.price >= left;
    const after = left > 0 && !unlock ? t('up.after', { x: money(left - p.price) }) : '';
    return `<div class="up-card${unlock ? ' unlock' : ''}"><img src="${p.img}" alt=""><b>${p.name[lang]}</b><small>${sizeOf(p)}</small>
      ${unlock ? `<span class="up-badge">${t('up.unlock')}</span>` : after ? `<span class="up-after">${after}</span>` : ''}
      <div class="up-foot"><span>${money(p.price)}</span><button class="up-add" data-upadd="${p.id}" aria-label="${t('cta.add')}">${ICON.plus}</button></div></div>`;
  }
  /* koji set najviše vrijedi ponuditi umjesto pojedinačnih proizvoda u korpi */
  function swapPlan(set) {
    const take = {}; let haveN = 0, haveSum = 0;
    setItems(set).forEach(i => { const n = Math.min(cart[i.id] || 0, i.q); if (n > 0) { take[i.id] = n; haveN += n; haveSum += byId(i.id).price * n; } });
    return { set, take, haveN, pieces: setPieces(set), diff: +(set.price - haveSum).toFixed(2) };
  }
  function canSwap(pl) { const extra = { [pl.set.id]: 1 }; Object.entries(pl.take).forEach(([id, n]) => extra[id] = -n); return fits(extra); }
  function bestSwap() {
    const c = allSets().filter(s => !cart[s.id] && s.stock > 0).map(swapPlan)
      .filter(pl => pl.haveN >= 2 && pl.diff <= pl.set.price * 0.6 && (pl.pieces > pl.haveN || pl.diff < 0) && Object.keys(pl.take).every(id => byId(id)) && canSwap(pl))
      .sort((a, b) => (b.haveN / b.pieces - a.haveN / a.pieces) || (a.diff - b.diff));
    return c[0] || null;
  }
  function upsellHTML() {
    const s = subtotal(), left = +(SHOP.freeShippingFrom - s).toFixed(2);
    let html = '';
    // 1) zamjena za set: u korpi su već proizvodi iz nekog seta → ponudi cijeli set (bira se set sa najviše poklapanja)
    const sw = bestSwap();
    if (sw) {
      const k = sw.pieces - sw.haveN, kTxt = k === 1 ? t('up.swapP1') : t('up.swapP', { k });
      html += `<div class="up-swap"><img src="${sw.set.img}" alt=""><div><small>${t('up.swapK')}</small><b>${t('up.swapT2', { n: sw.haveN, m: sw.pieces, s: sw.set.name[lang] || sw.set.name.me })}</b><span>${sw.diff > 0.004 ? t('up.swapD2', { x: money(sw.diff), k: kTxt }) : t('up.swapD0', { x: money(-sw.diff) })}</span>
        <button class="up-swap-btn" data-upswap="${sw.set.id}">${t('up.swapBtn')}</button></div></div>`;
    }
    // 2) najbrži put do besplatne dostave
    if (left > 0) {
      const c = bestCombo(left);
      if (c) {
        const grouped = {}; c.items.forEach(p => grouped[p.id] = (grouped[p.id] || 0) + 1);
        html += `<div class="up-combo"><div class="up-combo-h"><svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg><span><b>${t('up.comboT')}</b><small>${t('up.comboD', { x: money(c.sum), s: money(SHOP.shippingPrice) })}</small></span></div>
          <div class="up-combo-items">${Object.entries(grouped).map(([id, q]) => { const p = byId(id); return `<span class="uci"><img src="${p.img}" alt=""><i>${q > 1 ? q + '×' : ''}</i><em>${upShort(p)}</em></span>`; }).join('<span class="plus">+</span>')}</div>
          <button class="btn btn-primary btn-block up-all" data-upall="${c.items.map(p => p.id).join(',')}"><span>${t('up.addAll')} · +${money(c.sum)}</span></button></div>`;
      }
    }
    // 3) karusel predloga
    const notIn = upPool().filter(p => !cart[p.id] && room(p.id) > 0);
    let list;
    if (left > 0) {
      list = notIn.slice().sort((a, b) => { const ua = a.price >= left, ub = b.price >= left; if (ua !== ub) return ua ? -1 : 1; return ua ? a.price - b.price : b.price - a.price; });
    } else {
      const cats = new Set(cartList().map(i => i.p.cat)); const want = new Set([...cats].flatMap(c => COMPLEMENT[c] || []));
      list = notIn.slice().sort((a, b) => (want.has(b.cat) - want.has(a.cat)) || (a.price - b.price));
    }
    list = list.filter(p => !(p.id === 'sudovi-05' && (cart['sudovi-1l'] || notIn.find(x => x.id === 'sudovi-1l')))).slice(0, 5);
    if (list.length) html += `<div class="up-list"><p class="up-h">${left > 0 ? t('up.listT') : t('up.pairT')}</p><div class="up-row">${list.map(p => upCard(p, left)).join('')}</div></div>`;
    return html ? `<div class="upsell">${html}</div>` : '';
  }
  $('#cartItems').addEventListener('click', e => {
    const a = e.target.closest('[data-upadd]');
    if (a) { const id = a.dataset.upadd; syncStock(); if (room(id) <= 0) { toast(t('stock.max', { n: byId(id).stock })); return; } const before = SHOP.freeShippingFrom - subtotal(); cart[id] = (cart[id] || 0) + 1; saveCart(); upFeedback(before, id); return; }
    const all = e.target.closest('[data-upall]');
    if (all) { syncStock(); const need = {}; all.dataset.upall.split(',').forEach(id => need[id] = (need[id] || 0) + 1); if (!fits(need)) { toast(t('stock.changed')); renderCart(); return; } const before = SHOP.freeShippingFrom - subtotal(); Object.entries(need).forEach(([id, n]) => cart[id] = (cart[id] || 0) + n); saveCart(); upFeedback(before); return; }
    const sw = e.target.closest('[data-upswap]');
    if (sw) {
      syncStock(); const set = byId(sw.dataset.upswap); if (!set) return;
      const pl = swapPlan(set);
      if (!canSwap(pl)) { toast(t('stock.changed')); renderCart(); return; }
      const before = SHOP.freeShippingFrom - subtotal();
      Object.entries(pl.take).forEach(([id, n]) => { cart[id] -= n; if (cart[id] <= 0) delete cart[id]; });
      cart[set.id] = (cart[set.id] || 0) + 1; saveCart(); upFeedback(before, set.id);
    }
  });
  function upFeedback(beforeLeft, id) {
    bumpCart();
    const nowLeft = SHOP.freeShippingFrom - subtotal();
    const meter = $('.ship-meter');
    anim(meter, [{ transform: 'scale(1)' }, { transform: 'scale(1.03)' }, { transform: 'scale(1)' }], { duration: 500, fill: 'none' });
    if (beforeLeft > 0 && nowLeft <= 0) {
      meter.classList.add('won'); setTimeout(() => meter.classList.remove('won'), 2600);
      toast(`🎉 ${t('cart.gotFree')}`);
    } else if (id) { const p = byId(id); toast(`<img src="${p.img}" alt="">${p.name[lang]} · ${t('cta.added')}`); }
    if (id) { const row = [...$$('#cartItems .ci')].find(r => r.querySelector(`[data-cq="${id}"]`)); if (row) anim(row, [{ background: 'rgba(232,212,154,.55)' }, { background: 'rgba(232,212,154,0)' }], { duration: 1400, fill: 'none' }); }
  }
  function openCart() { stockWatch(); document.body.classList.add('cart-open'); $$('#cartItems .ci').forEach((c, i) => anim(c, [{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'translateX(0)' }], { duration: 700, delay: 200 + i * 70 }).onfinish = function () { this.cancel(); }); }
  function closeCart() { document.body.classList.remove('cart-open'); }
  $('#cartBtn').addEventListener('click', openCart);
  $('#drawerClose').addEventListener('click', closeCart);
  $('#drawerBg').addEventListener('click', closeCart);
  $('#toCheckout').addEventListener('click', () => go('korpa'));
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMenu(); } });

  /* ---------------- checkout ---------------- */
  function renderCheckout() {
    const list = cartList();
    $('#coItems').innerHTML = list.length ? list.map(({ p, q }) => `<div class="co-line"><img src="${p.img}" alt=""><div>${p.name[lang]}<small>${sizeOf(p)} × ${q}</small></div><b>${money(p.price * q)}</b></div>`).join('') : `<div class="empty">${ICON.bag}<p>${t('cart.empty')}</p></div>`;
    $('#coRows').innerHTML = rows();
    $('#placeOrder').disabled = !list.length; $('#placeOrder').style.opacity = list.length ? 1 : .5;
  }
  function validate(form) {
    let ok = true;
    const fe = $(':scope > .form-err', form) || $('.form-err', form); if (fe && fe.dataset.i18n) fe.textContent = t(fe.dataset.i18n);
    $$('[required]', form).forEach(i => { const bad = !i.value.trim(); i.closest('.fld').classList.toggle('err', bad); if (bad) ok = false; });
    // format: e-mail, telefon i PIB (i kad polje nije obavezno, ako je popunjeno mora biti ispravno)
    if (ok) {
      const rules = { email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'form.fmtMail'], phone: [v => v.replace(/\D/g, '').length >= 8 && /^[+\d\s()\/.-]+$/.test(v), 'form.fmtPhone'], pib: [v => /^(\d{8}|\d{13})$/.test(v.replace(/\s/g, '')), 'form.fmtPib'] };
      for (const n in rules) { const i = form.elements[n]; if (!i || !i.value || !i.value.trim()) continue; if (!rules[n][0](i.value.trim())) { i.closest('.fld').classList.add('err'); if (fe) fe.textContent = t(rules[n][1]); ok = false; break; } }
    }
    form.classList.toggle('show-err', !ok);
    if (!ok) anim(form, [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(0)' }], { duration: 420, fill: 'none' });
    return ok;
  }
  $('#placeOrder').addEventListener('click', () => {
    if (SHOP.paused) { toast(t('pause.toast')); return; }
    const f = $('#coForm'); if (!cartList().length || !validate(f)) return;
    if (!$('#agree').checked) { const l = $('#agreeLbl'); l.classList.add('err'); f.classList.add('show-err'); $('.form-err', f).textContent = t('co.agreeErr'); anim(l, [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 400, fill: 'none' }); return; }
    $('#agreeLbl').classList.remove('err');
    // provjera stanja u trenutku potvrde (na serveru: jedna atomska transakcija)
    const adj = syncStock(); if (adj.length) { showConflict(adj); return; }
    if (!cartList().length) return;
    const fd = Object.fromEntries(new FormData(f));
    const done = no => {
      cart = {}; saveCart(); f.reset(); $('#agree').checked = false;
      $('#okLead').innerHTML = t('ok.lead', { n: `<b style="white-space:nowrap;color:var(--green-deep)">${no}</b>` });
      const m = $('#okModal'); m.classList.add('on');
      anim($('.ok-card', m), [{ opacity: 0, transform: 'translateY(40px) scale(.94)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 800 });
      drawCheck($('.ok-check', m)); confetti($('#confetti'));
    };
    if (API) {
      const btn = $('#placeOrder'); if (btn.classList.contains('busy')) return;
      busyBtn(btn, true); toast(t('co.sending'));
      post('order', { customer: fd, lang, agree: true, total: +(subtotal() + shipping()).toFixed(2), items: cartList().map(i => ({ id: i.p.id, q: i.q })) }).then(async j => {
        busyBtn(btn, false);
        if (j.stock) srvStock = j.stock;
        if (j.ok) { syncStock(); done(j.no); return; }
        if (j.error === 'stock') { let a2 = syncStock(); if (!a2.length) a2 = (j.conflict || []).map(c => ({ id: c.id, want: c.want, have: c.have })).filter(c => byId(c.id)); if (a2.length) showConflict(a2); else toast(t('stock.changed')); return; }
        if (j.error === 'changed') { await refreshCatalog(); toast(t('co.changed')); return; }
        if (j.error === 'paused') { location.reload(); return; }
        const fe = $('.form-err', f); f.classList.add('show-err'); fe.textContent = t(failKey(j));
        if (j.error === 'phone' || j.error === 'email') { const i = f.elements[j.error]; if (i) i.closest('.fld').classList.add('err'); }
        toast(t(failKey(j)));
      });
      return;
    }
    const no = 'SO-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);
    const orders = store.get('sofia_orders', []);
    orders.push({ no, date: new Date().toISOString(), customer: fd, lang, items: cartList().map(i => { const it = { id: i.p.id, q: i.q, price: i.p.price, name: i.p.name.me, size: i.p.size }, bp = bundleParts(i.p); if (bp) it.parts = bp.map(c => { const x = partInfo(c.id) || { name: { me: c.id }, size: '' }; return { id: c.id, q: c.q, name: x.name.me, size: x.size }; }); return it; }), subtotal: subtotal(), shipping: shipping(), total: subtotal() + shipping() });
    store.set('sofia_orders', orders);
    done(no);
  });
  $('#okHome').addEventListener('click', () => { $('#okModal').classList.remove('on'); go('pocetna'); });
  $$('.pay').forEach(p => p.addEventListener('click', () => { if (p.classList.contains('disabled')) return; $$('.pay').forEach(x => x.classList.toggle('on', x === p)); }));

  /* slanje obrasca: demo → pregledač, server → baza + e-mail obavještenje */
  function sendForm(f, type, data, key, onSent) {
    const sent = () => { f.classList.add('sent'); anim($('.form-ok', f), [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }); drawCheck($('.form-ok svg', f)); onSent && onSent(); };
    if (!API) { const list = store.get(key, []); list.push(Object.assign({ date: new Date().toISOString() }, data)); store.set(key, list); sent(); return; }
    const btn = $('button[type=submit]', f); if (btn && btn.classList.contains('busy')) return;
    busyBtn(btn, true);
    post('form', { type, lang, data }).then(j => {
      busyBtn(btn, false);
      if (j.ok) { sent(); return; }
      const fe = $(':scope > .form-err', f) || $('.form-err', f); if (fe) fe.textContent = t(failKey(j)); f.classList.add('show-err');
      if (['phone', 'email', 'pib'].includes(j.error) && f.elements[j.error]) f.elements[j.error].closest('.fld').classList.add('err');
    });
  }

  /* inquiry */
  $('#inqForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target; if (!validate(f)) return;
    sendForm(f, 'inq', Object.fromEntries(new FormData(f)), 'sofia_inquiries', () => setTimeout(() => { f.classList.remove('sent'); f.reset(); }, 7000));
  });
  function drawCheck(svg) {
    anim($('circle', svg), [{ strokeDashoffset: 160 }, { strokeDashoffset: 0 }], { duration: 900, easing: EASE_IO });
    anim($('path', svg), [{ strokeDashoffset: 40 }, { strokeDashoffset: 0 }], { duration: 600, delay: 600, easing: EASE });
  }

  /* confetti (listići i mjehurići) */
  function confetti(cv) {
    const ctx = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr; ctx.setTransform(1, 0, 0, 1, 0, 0);
    const cols = ['#23533B', '#2E6B4C', '#9D86C9', '#E8D49A', '#EEDFD9'];
    const parts = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .45, vx: (Math.random() - .5) * 26 * dpr, vy: (-Math.random() * 22 - 8) * dpr, r: (5 + Math.random() * 7) * dpr, a: Math.random() * 6.28, va: (Math.random() - .5) * .3, c: cols[(Math.random() * cols.length) | 0], leaf: Math.random() > .35 }));
    const st = performance.now();
    (function f(n) {
      ctx.clearRect(0, 0, W, H);
      const el = n - st;
      parts.forEach(p => { p.vy += .55 * dpr; p.vx *= .985; p.x += p.vx; p.y += p.vy * .6; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = clamp(1 - (el - 2200) / 800, 0, 1); ctx.fillStyle = p.c;
        ctx.beginPath(); if (p.leaf) ctx.ellipse(0, 0, p.r, p.r * .45, 0, 0, 6.283); else ctx.arc(0, 0, p.r * .5, 0, 6.283); ctx.fill(); ctx.restore(); });
      if (el < 3000) requestAnimationFrame(f); else ctx.clearRect(0, 0, W, H);
    })(st);
  }

  /* toast */
  let toastT;
  function toast(html) { const el = $('#toast'); el.innerHTML = html; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2400); }

  /* contact type preselect */
  // kad se ide na kontakt iz B2B dugmeta, unaprijed izaberi tip upita
  new MutationObserver(() => { if (current === 'kontakt' && pendingType) { $('#inqType').value = pendingType; pendingType = null; } }).observe($('[data-view="kontakt"]'), { attributes: true, attributeFilter: ['class'] });


  /* ---------------- LEGAL PAGES ---------------- */
  const CO = SHOP.company || {};
  function ph(v) { return typeof v === 'string' && v.startsWith('[') ? `<mark class="ph">${v}</mark>` : v; }
  const money0 = n => Number.isInteger(n) ? (lang === 'en' ? '€' + n : n + ' €') : money(n);
  function fillTokens(html) {
    const map = { name: CO.name, address: CO.address, courier: CO.courier ? ' ' + CO.courier : '',
      phone: SHOP.phone, email: SHOP.email, free: money0(SHOP.freeShippingFrom), ship: money0(SHOP.shippingPrice), date: (SHOP.legalDate || {})[lang] || '',
      withdrawForm: wdFormHTML(), sellerCard: coCard(false), controllerCard: coCard(true), wdTemplate: wdTemplate() };
    return html.replace(/\{\{(\w+)\}\}/g, (m, k) => map[k] == null ? m : map[k]);
  }
  function wdFormHTML() {
    return `<form class="form card wd-form" id="wdForm" novalidate><h3 class="h-md">${t('wd.title')}</h3>
      <div class="f2"><label class="fld"><input name="order" required placeholder=" "><span>${t('wd.order')}</span></label><label class="fld"><input name="received" type="date" placeholder=" "><span>${t('wd.date')}</span></label></div>
      <div class="f2"><label class="fld"><input name="name" required placeholder=" "><span>${t('form.name')}</span></label><label class="fld"><input name="email" type="email" required placeholder=" "><span>${t('form.email')}</span></label></div>
      <label class="fld"><input name="address" required placeholder=" "><span>${t('co.address')}</span></label>
      <label class="fld"><textarea name="items" rows="2" required placeholder=" "></textarea><span>${t('wd.items')}</span></label>
      <label class="fld"><input name="account" placeholder=" "><span>${t('wd.account')}</span></label>
      <p class="form-err" data-i18n="form.req">${t('form.req')}</p>
      <button class="btn btn-primary btn-block" type="submit"><span>${t('wd.send')}</span></button>
      <div class="form-ok"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><p>${t('wd.ok')}</p></div></form>`;
  }

  const CO_L = {
    me: { seat: 'Sjedište', person: 'Odgovorno lice', pib: 'PIB', pdv: 'PDV broj', crps: 'Registarski broj (CRPS)', bank: 'Žiro račun', phone: 'Telefon', email: 'Email', priv: 'Email za pitanja o privatnosti', role: 'Zvanični distributer i uvoznik SOFIA proizvoda za Crnu Goru' },
    en: { seat: 'Registered office', person: 'Responsible person', pib: 'Tax ID (PIB)', pdv: 'VAT no.', crps: 'Registration no. (CRPS)', bank: 'Bank account', phone: 'Phone', email: 'Email', priv: 'Privacy enquiries', role: 'Official distributor and importer of SOFIA products for Montenegro' },
    ru: { seat: 'Юридический адрес', person: 'Ответственное лицо', pib: 'ИНН (PIB)', pdv: 'Номер НДС', crps: 'Рег. номер (CRPS)', bank: 'Расчётный счёт', phone: 'Телефон', email: 'Email', priv: 'Вопросы о конфиденциальности', role: 'Официальный дистрибьютор и импортёр продукции SOFIA в Черногории' }
  };
  function coCard(privacy) {
    const l = CO_L[lang] || CO_L.me;
    const rows = [[l.seat, CO.address], [l.person, CO.person], [l.pib, CO.pib], [l.pdv, CO.pdv], [l.crps, CO.crps], [l.bank, CO.bank], [l.phone, SHOP.phone], [privacy ? l.priv : l.email, SHOP.email]].filter(r => r[1]);
    return `<div class="lg-card co-card"><div class="co-head"><svg class="co-logo" viewBox="${LOGO.vb}">${LOGO.paths.map(d => `<path fill="#23533B" fill-rule="evenodd" d="${d}"/>`).join('')}</svg><div><b>${CO.name}</b><small>${l.role}</small></div></div>
      <dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>`;
  }
  const WD_L = {
    me: { to: 'Prima', text: 'Ovim obavještavam da jednostrano raskidam ugovor o kupoprodaji sljedećih proizvoda:', f: ['Proizvodi', 'Broj porudžbine', 'Datum porudžbine / prijema robe', 'Ime i prezime potrošača', 'Adresa potrošača', 'Tekući račun za povraćaj (ako je plaćeno pouzećem)', 'Potpis (samo za papirni obrazac)', 'Datum'] },
    en: { to: 'To', text: 'I hereby give notice that I withdraw from the contract of sale of the following products:', f: ['Products', 'Order number', 'Ordered on / received on', 'Consumer’s name', 'Consumer’s address', 'Bank account for refund (if paid cash on delivery)', 'Signature (paper form only)', 'Date'] },
    ru: { to: 'Кому', text: 'Настоящим уведомляю об отказе от договора купли-продажи следующих товаров:', f: ['Товары', 'Номер заказа', 'Дата заказа / получения', 'Имя и фамилия потребителя', 'Адрес потребителя', 'Счёт для возврата (при оплате наличными)', 'Подпись (только для бумажной формы)', 'Дата'] }
  };
  function wdTemplate() {
    const l = WD_L[lang] || WD_L.me;
    return `<div class="lg-form-template"><p class="wt-to"><span>${l.to}:</span> <b>${CO.name}</b>, ${CO.address} · ${SHOP.email}</p><p class="wt-text">${l.text}</p>
      <div class="wt-fields">${l.f.map((x, i) => `<div class="wt-f${i === 0 || i === 5 ? ' wide' : ''}"><span>${x}</span><i></i></div>`).join('')}</div></div>`;
  }
  const LEGAL_ORDER = ['uslovi-kupovine', 'dostava-i-placanje', 'politika-privatnosti', 'kolacici'];
  const LEGAL_ICON = {
    'uslovi-kupovine': '<svg viewBox="0 0 24 24"><path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/></svg>',
    'dostava-i-placanje': ICON.truck,
    'politika-privatnosti': '<svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    'kolacici': '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3-3 3 3 0 0 1-3-3 3 3 0 0 1-3-3Z"/><circle cx="8.5" cy="11" r="1"/><circle cx="12" cy="16" r="1"/><circle cx="15.5" cy="13" r="1"/></svg>'
  };
  function renderLegal(route) {
    const doc = LEGAL[route]; if (!doc) return; const d = doc[lang] || doc.me;
    $('#lgKicker').textContent = d.kicker; $('#lgTitle').textContent = d.title; $('#lgLead').textContent = d.lead;
    $('#lgDate').textContent = (SHOP.legalDate || {})[lang] || '';
    const note = (D[lang] || {})['lg.note'] || ''; $('#lgNote').textContent = note; $('#lgNote').style.display = note ? '' : 'none';
    $('#lgToc').innerHTML = d.sections.map((s, i) => `<li><a href="#${route}" data-sec="${s.id || 'sec-' + (i + 1)}"><i>${String(i + 1).padStart(2, '0')}</i><span>${s.h}</span></a></li>`).join('');
    $('#lgBody').innerHTML = d.sections.map((s, i) => `<section class="lg-sec" id="${s.id || 'sec-' + (i + 1)}" data-r="up"><h2><i>${String(i + 1).padStart(2, '0')}</i>${s.h}</h2>${fillTokens(s.html)}</section>`).join('');
    $('#lgLinks').innerHTML = LEGAL_ORDER.filter(k => k !== route && LEGAL[k]).map(k => { const x = LEGAL[k][lang] || LEGAL[k].me; return `<a class="lg-link" href="#${k}" data-go="${k}"><i>${LEGAL_ICON[k]}</i><span><small>${x.kicker}</small><b>${x.title}</b></span><svg class="arr" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`; }).join('');
    observeNew($('[data-view="legal"]'));
    tocSpy();
  }
  function scrollToSec(id) {
    const el = document.getElementById(id); if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY - 110;
    window.scrollTo({ top: y, behavior: 'smooth' });
    el.classList.add('in');
    anim(el, [{ background: 'rgba(232,212,154,.45)' }, { background: 'rgba(232,212,154,0)' }], { duration: 1800, delay: 500, fill: 'none' });
  }
  $('#lgToc').addEventListener('click', e => { const a = e.target.closest('[data-sec]'); if (!a) return; e.preventDefault(); scrollToSec(a.dataset.sec); });
  function tocSpy() {
    const v = $('[data-view="legal"]'); if (!v.classList.contains('on')) return;
    const secs = $$('.lg-sec', v); let cur = secs[0];
    secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .35) cur = s; });
    $$('#lgToc a').forEach(a => a.classList.toggle('on', cur && a.dataset.sec === cur.id));
  }
  addEventListener('scroll', tocSpy, { passive: true });

  /* withdrawal form (delegated, because it is re-rendered) */
  document.addEventListener('submit', e => {
    if (e.target.id !== 'wdForm') return;
    e.preventDefault(); const f = e.target; if (!validate(f)) return;
    sendForm(f, 'wd', Object.fromEntries(new FormData(f)), 'sofia_withdrawals');
  });

  /* ---------------- ZA FIRME ---------------- */
  let fzQty = {};
  function renderFz() {
    const box = $('#fzProducts'); if (!box) return;
    box.innerHTML = P.map(p => `<div class="fzp${fzQty[p.id] ? ' on' : ''}" data-id="${p.id}"><img src="${p.img}" alt=""><div class="fzp-i"><b>${p.name[lang]}</b><small>${p.size}</small></div>
      <div class="qty"><button type="button" data-fq="-1">−</button><input type="number" min="0" max="9999" inputmode="numeric" value="${fzQty[p.id] || 0}" aria-label="${p.name[lang]}"><button type="button" data-fq="1">+</button></div><span class="fzp-u">${t('fz.pcs')}</span></div>`).join('');
    fzTotal();
  }
  function fzTotal() { const n = Object.values(fzQty).reduce((a, b) => a + (+b || 0), 0); const el = $('#fzTotal'); if (el) el.textContent = n; }
  $('#fzProducts').addEventListener('click', e => {
    const b = e.target.closest('[data-fq]'); if (!b) return;
    const row = b.closest('.fzp'), id = row.dataset.id, inp = $('input', row);
    const step = 1;
    const v = clamp((+inp.value || 0) + (+b.dataset.fq) * step, 0, 9999); inp.value = v; fzQty[id] = v;
    row.classList.toggle('on', v > 0); anim(inp, [{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 350, fill: 'none' }); fzTotal();
  });
  $('#fzProducts').addEventListener('input', e => { const row = e.target.closest('.fzp'); if (!row) return; const v = clamp(Math.round(+e.target.value || 0), 0, 9999); fzQty[row.dataset.id] = v; row.classList.toggle('on', v > 0); fzTotal(); });
  $('#fzJump').addEventListener('click', () => { const f = $('#fzForm'); window.scrollTo({ top: f.getBoundingClientRect().top + scrollY - 100, behavior: 'smooth' }); });
  $('#fzForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target; if (!validate(f)) return;
    const items = Object.entries(fzQty).filter(([, q]) => q > 0);
    if (!items.length) { f.classList.add('show-err'); $('#fzErr').textContent = t('fz.qtyErr'); anim($('#fzProducts'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 400, fill: 'none' }); return; }
    sendForm(f, 'b2b', Object.assign({ items: items.map(([id, q]) => ({ id, q })) }, Object.fromEntries(new FormData(f))), 'sofia_b2b', () => {
      window.scrollTo({ top: f.getBoundingClientRect().top + scrollY - 100, behavior: 'smooth' });
      setTimeout(() => { f.classList.remove('sent'); f.reset(); fzQty = {}; renderFz(); }, 9000);
    });
  });

  /* clear field error as soon as the user types */
  document.addEventListener('input', e => { const f = e.target.closest && e.target.closest('.fld'); if (f && e.target.value.trim()) f.classList.remove('err'); });
  document.addEventListener('change', e => { if (e.target.id === 'agree' && e.target.checked) $('#agreeLbl').classList.remove('err'); });

  /* ---------------- COOKIE NOTICE ---------------- */
  function cookieNotice() {
    const c = store.get('sofia_consent', null);
    if (c && Date.now() - c.t < 365 * 864e5) return;
    const el = $('#cookie'); el.classList.add('on');
    anim(el, [{ opacity: 0, transform: 'translateY(40px) scale(.96)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 800, delay: 900 });
    $('#ckOk').addEventListener('click', () => { store.set('sofia_consent', { t: Date.now(), necessary: true }); anim(el, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(40px)' }], { duration: 450, easing: 'ease-in' }).onfinish = () => el.classList.remove('on'); });
    $('a', el).addEventListener('click', () => {});
  }


  /* ---------------- BRANDED SELECT ---------------- */
  const CS_T = { me: { search: 'Pretraži…', none: 'Nema rezultata' }, en: { search: 'Search…', none: 'No results' }, ru: { search: 'Поиск…', none: 'Ничего не найдено' } };
  const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  let csOpen = null;
  function enhanceSelects() {
    $$('.fld.sel select, .sort select').forEach(sel => {
      if (sel._cs) return; sel._cs = 1;
      const pill = !!sel.closest('.sort');
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cs-btn' + (pill ? ' cs-pill' : '');
      btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = `<span class="cs-val"></span>${pill ? '<i class="cs-chev"></i>' : ''}`;
      sel.parentNode.insertBefore(btn, sel); sel.classList.add('cs-native'); sel.tabIndex = -1; sel._btn = btn; btn._sel = sel;
      btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); csOpen && csOpen.sel === sel ? csClose() : csOpenFor(sel); });
      btn.addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); if (!csOpen) csOpenFor(sel); } });
      sel.addEventListener('change', () => csSyncOne(sel));
      csSyncOne(sel);
    });
  }
  function csSyncOne(sel) { const b = sel._btn; if (!b) return; const o = sel.options[sel.selectedIndex]; $('.cs-val', b).textContent = o ? o.text : ''; }
  window.csSync = () => { enhanceSelects(); $$('select.cs-native').forEach(csSyncOne); };
  function csOpenFor(sel) {
    csClose(true);
    const btn = sel._btn, opts = [...sel.options], mobile = innerWidth < 600, searchable = opts.length > 8;
    const lab = sel.parentNode.querySelector(':scope > span');
    const pop = document.createElement('div'); pop.className = 'cs-pop' + (mobile ? ' sheet' : '');
    pop.innerHTML = `${mobile ? `<div class="cs-sheet-h"><span>${lab ? lab.textContent : ''}</span><button type="button" class="cs-x" aria-label="×">${'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>'}</button></div>` : ''}
      ${searchable ? `<div class="cs-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="text" placeholder="${(CS_T[lang] || CS_T.me).search}" autocomplete="off"></div>` : ''}
      <ul role="listbox">${opts.map((o, i) => `<li role="option" data-i="${i}" class="${i === sel.selectedIndex ? 'on' : ''}" style="--d:${Math.min(i, 12)}"><span>${o.text}</span>${CHECK}</li>`).join('')}<li class="cs-none">${(CS_T[lang] || CS_T.me).none}</li></ul>`;
    document.body.appendChild(pop);
    let bg = null;
    if (mobile) { bg = document.createElement('div'); bg.className = 'cs-bg'; document.body.appendChild(bg); bg.addEventListener('click', () => csClose()); anim(bg, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); anim(pop, [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 550 }); }
    else {
      const r = btn.getBoundingClientRect(), maxH = 340, below = innerHeight - r.bottom - 12, up = below < 260 && r.top > below;
      pop.style.left = r.left + 'px'; pop.style.width = Math.max(r.width, 220) + 'px';
      if (up) { pop.style.bottom = (innerHeight - r.top + 8) + 'px'; pop.style.maxHeight = Math.min(maxH, r.top - 16) + 'px'; pop.classList.add('up'); }
      else { pop.style.top = (r.bottom + 8) + 'px'; pop.style.maxHeight = Math.min(maxH, below) + 'px'; }
      anim(pop, [{ opacity: 0, transform: `translateY(${up ? 10 : -10}px) scale(.97)` }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 380 });
    }
    btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
    const ul = $('ul', pop), items = $$('li[data-i]', pop);
    let act = sel.selectedIndex;
    const setAct = i => { act = i; items.forEach(li => li.classList.toggle('act', +li.dataset.i === i)); const li = items.find(x => +x.dataset.i === i); if (li) li.scrollIntoView({ block: 'nearest' }); };
    const on = items.find(li => li.classList.contains('on')); if (on) ul.scrollTop = on.offsetTop - ul.clientHeight / 2 + on.offsetHeight / 2;
    const choose = i => { sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); csClose(); btn.focus({ preventScroll: true }); anim($('.cs-val', btn), [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 350, fill: 'none' }); };
    pop.addEventListener('click', e => { e.stopPropagation(); const li = e.target.closest('li[data-i]'); if (li) choose(+li.dataset.i); if (e.target.closest('.cs-x')) csClose(); });
    const inp = $('.cs-search input', pop);
    const visible = () => items.filter(li => !li.hidden);
    if (inp) {
      inp.addEventListener('input', () => { const q = inp.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); items.forEach(li => { li.hidden = q && !li.textContent.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q); }); pop.classList.toggle('empty', !visible().length); const v = visible(); if (v.length) setAct(+v[0].dataset.i); });
      if (!mobile) setTimeout(() => inp.focus({ preventScroll: true }), 30);
    }
    const key = e => {
      if (e.key === 'Escape') { csClose(); btn.focus(); return; }
      const v = visible(), idx = v.findIndex(li => +li.dataset.i === act);
      if (e.key === 'ArrowDown') { e.preventDefault(); setAct(+v[Math.min(v.length - 1, idx + 1)].dataset.i); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setAct(+v[Math.max(0, idx - 1)].dataset.i); }
      if (e.key === 'Enter') { e.preventDefault(); if (v.length) choose(act); }
    };
    document.addEventListener('keydown', key, true);
    const away = e => { if (!pop.contains(e.target) && e.target !== btn) csClose(); };
    const scrollAway = e => { if (!mobile && !pop.contains(e.target)) csClose(); };
    setTimeout(() => { document.addEventListener('pointerdown', away, true); }, 0);
    addEventListener('scroll', scrollAway, true); addEventListener('resize', scrollAway);
    csOpen = { sel, pop, bg, btn, off() { document.removeEventListener('keydown', key, true); document.removeEventListener('pointerdown', away, true); removeEventListener('scroll', scrollAway, true); removeEventListener('resize', scrollAway); } };
  }
  function csClose(instant) {
    if (!csOpen) return; const { pop, bg, btn } = csOpen; csOpen.off(); csOpen = null;
    btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
    if (instant) { pop.remove(); bg && bg.remove(); return; }
    const sheet = pop.classList.contains('sheet');
    anim(pop, sheet ? [{ transform: 'translateY(0)' }, { transform: 'translateY(100%)' }] : [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.97)' }], { duration: sheet ? 380 : 220, easing: 'ease-in' }).onfinish = () => pop.remove();
    if (bg) anim(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).onfinish = () => bg.remove();
  }
  document.addEventListener('reset', () => setTimeout(() => window.csSync(), 0), true);

  syncStock();
  if (SHOP.paused) { document.body.classList.add('paused'); const tb = $('.topbar-in'); if (tb) tb.innerHTML = `<span class="tb-msg is-on" data-i18n="pause.msg"></span>`; }
  /* ---------------- boot ---------------- */
  history.scrollRestoration = 'manual';
  const startRoute = valid(location.hash.slice(1)) ? location.hash.slice(1) : 'pocetna';
  current = startRoute;
  applyI18n();
  show(startRoute);
  Bubbles($('#hero-bubbles'), { count: 10, colors: ['157,134,201', '232,212,154', '255,255,255'], alpha: .6, speed: .3, min: 6, max: 30 });
  bindMagnetic(document);
  requestAnimationFrame(loop);
  addEventListener('resize', () => { buildMarquee(); const b = $('#lang button.on'); if (b) $('.lang-pill').style.transform = `translateX(${b.offsetLeft - 4}px)`; });
  roomAuto();
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { buildMarquee(); const b = $('#lang button.on'); if (b) $('.lang-pill').style.transform = `translateX(${b.offsetLeft - 4}px)`; });
  runPreloader().then(() => {
    initReveal();
    $$('.view.on .count').forEach(c => cio.observe(c));
    if (startRoute === 'pocetna') heroIntro();
    cookieNotice();
  });
})();
