/* SOFIA Crna Gora — sadržaj i prevodi (ME / EN / RU)
   Cijene, kontakt i uslovi dostave su PRIMJER — mijenjaju se iz aplikacije. */

window.SOFIA_SHOP = {
  currency: '€',
  freeShippingFrom: 50,   // besplatna dostava od ovog iznosa (€)
  shippingPrice: 4,       // cijena dostave ispod tog iznosa (€)
  phone: '+382 67 000 000',
  email: 'info@sofia.me',
  instagram: 'https://www.instagram.com/sofiabiologika/',
  facebook: 'https://www.facebook.com/sofiabiologika',
  tiktok: 'https://www.tiktok.com/@sofiaeco',
  // PODACI O PRODAVCU — popuniti podacima klijenta (prikazuju se u pravnim stranicama i futeru)
  company: {
    name: 'DOO „Family Tour“',
    city: 'Bar',
    address: '85000 Bar, Crna Gora',     // dodati ulicu i broj kad klijent dostavi
    person: 'Antoneta Pepđonović',      // odgovorno lice
    pib: '',      // PIB — popuniti
    pdv: '',      // PDV broj — popuniti
    crps: '',     // registarski broj CRPS — popuniti
    bank: '',     // žiro račun — popuniti
    courier: ''   // naziv kurirske službe — popuniti
  },
  legalDate: { me: '17. novembra 2026', en: '17 November 2026', ru: '17 ноября 2026 г.' }
};

window.SOFIA_PRODUCTS = [
  {
    id: 'set', img: 'assets/img/set.webp', cat: 'set', size: '5 kom', price: 19.90, old: 21.80, stock: 0, badge: 'best', wide: true,
    // SET: spisak proizvoda u setu; stanje seta se računa iz njihovog stanja (stockMode 'items'). Setovi se prave i mijenjaju u aplikaciji.
    items: [{ id: 'kuhinja', q: 1 }, { id: 'kupatilo', q: 1 }, { id: 'staklo', q: 1 }, { id: 'podovi', q: 1 }, { id: 'sudovi-1l', q: 1 }], stockMode: 'items', feat: true,
    name: { me: 'Set za čišćenje cijele kuće', en: 'Whole-home cleaning set', ru: 'Набор для уборки всего дома' },
    short: { me: 'Pet proizvoda za svaki kutak doma — kuhinja, kupatilo, staklo, podovi i posuđe.', en: 'Five products for every corner of your home — kitchen, bathroom, glass, floors and dishes.', ru: 'Пять средств для каждого уголка дома — кухня, ванная, стекло, полы и посуда.' },
    desc: { me: 'Kompletna SOFIA linija u jednom paketu. Sredstvo za podove 950 ml, staklo 750 ml, kupatilo 750 ml, kuhinju 750 ml i posuđe 1 l. Blaga formula sa više od 98% sastojaka prirodnog porijekla, nježna prema koži i bezbjedna za udisanje.', en: 'The complete SOFIA line in one package: floor cleaner 950 ml, glass 750 ml, bathroom 750 ml, kitchen 750 ml and dish liquid 1 l. A mild formula with over 98% ingredients of natural origin, gentle on skin and safe to breathe.', ru: 'Вся линейка SOFIA в одном наборе: средство для полов 950 мл, для стекла 750 мл, для ванной 750 мл, для кухни 750 мл и для посуды 1 л. Мягкая формула: более 98% ингредиентов природного происхождения, бережна к коже и безопасна при вдыхании.' },
    use: { me: 'Svaki proizvod koristite prema uputstvu na etiketi. Čuvati van domašaja djece, na temperaturi od 5 do 25 °C.', en: 'Use each product according to its label. Keep out of reach of children, store at 5–25 °C.', ru: 'Используйте каждое средство согласно этикетке. Хранить в недоступном для детей месте при температуре 5–25 °C.' }
  },
  {
    id: 'kuhinja', img: 'assets/img/kuhinja-v2.webp', cat: 'kitchen', size: '750 ml', price: 4.20, stock: 38,
    name: { me: 'Sredstvo za čišćenje kuhinje', en: 'Kitchen cleaner', ru: 'Средство для кухни' },
    short: { me: 'Uklanja masnoću sa radnih površina, šporeta i sudopere — bez oštrih isparenja.', en: 'Lifts grease from worktops, hobs and sinks — without harsh fumes.', ru: 'Удаляет жир со столешниц, плит и моек — без резких испарений.' },
    desc: { me: 'Prirodno sredstvo za svakodnevno čišćenje kuhinje. Efikasno uklanja masnoću i nečistoće sa radnih ploča, šporeta, aspiratora, sudopera i pločica, a pritom ne ostavlja jak hemijski miris u prostoru gdje pripremate hranu.', en: 'A natural everyday kitchen cleaner. It effectively removes grease and dirt from worktops, hobs, hoods, sinks and tiles — without leaving a strong chemical smell where you cook.', ru: 'Натуральное средство для ежедневной уборки кухни. Эффективно удаляет жир и загрязнения со столешниц, плит, вытяжек, моек и плитки, не оставляя резкого химического запаха там, где вы готовите.' },
    use: { me: 'Poprskajte površinu, ostavite nekoliko sekundi da djeluje i obrišite vlažnom krpom.', en: 'Spray the surface, leave for a few seconds and wipe with a damp cloth.', ru: 'Распылите на поверхность, оставьте на несколько секунд и протрите влажной салфеткой.' }
  },
  {
    id: 'kupatilo', img: 'assets/img/kupatilo-v2.webp', group: 'kupatilo', cat: 'bath', size: '750 ml', price: 4.40, stock: 31, scent: true,
    name: { me: 'Sredstvo za čišćenje kupatila', en: 'Bathroom cleaner', ru: 'Средство для ванной' },
    short: { me: 'Lavanda. Za lavabo, kadu, tuš kabinu i pločice — sjaj bez agresivne hemije.', en: 'Lavender. For basins, tubs, showers and tiles — shine without aggressive chemicals.', ru: 'Лаванда. Для раковин, ванн, душевых и плитки — блеск без агрессивной химии.' },
    desc: { me: 'Prirodno sredstvo za čišćenje sanitarija sa nježnim mirisom lavande. Uklanja kamenac i svakodnevne naslage sa lavaboa, kade, tuš kabine, slavina i pločica, bez hlora i izbjeljivača.', en: 'A natural sanitary cleaner with a soft lavender scent. Removes limescale and everyday build-up from basins, tubs, showers, taps and tiles — without chlorine or bleach.', ru: 'Натуральное средство для сантехники с нежным ароматом лаванды. Удаляет известковый налёт и бытовые загрязнения с раковин, ванн, душевых, смесителей и плитки — без хлора и отбеливателей.' },
    use: { me: 'Nanesite na površinu, ostavite 1–2 minuta, prebrišite i isperite vodom.', en: 'Apply, leave for 1–2 minutes, wipe and rinse with water.', ru: 'Нанесите, оставьте на 1–2 минуты, протрите и смойте водой.' }
  },
  {
    id: 'staklo', img: 'assets/img/staklo-v2.webp', group: 'staklo', cat: 'glass', size: '750 ml', price: 3.90, stock: 27, scent: true,
    name: { me: 'Sredstvo za pranje stakla', en: 'Glass cleaner', ru: 'Средство для стекла' },
    short: { me: 'Lavanda. Prozori, ogledala i staklene površine bez tragova i mrlja.', en: 'Lavender. Windows, mirrors and glass — streak-free.', ru: 'Лаванда. Окна, зеркала и стекло — без разводов.' },
    desc: { me: 'Prirodno sredstvo za staklene površine sa mirisom lavande. Ostavlja prozore, ogledala, staklene stolove i vitrine kristalno čistim, bez tragova i bez jakog mirisa alkohola.', en: 'A natural lavender glass cleaner. Leaves windows, mirrors, glass tables and cabinets crystal clear, streak-free and without a strong alcohol smell.', ru: 'Натуральное средство для стекла с ароматом лаванды. Окна, зеркала, стеклянные столы и витрины — кристально чистые, без разводов и резкого запаха спирта.' },
    use: { me: 'Poprskajte staklo i obrišite suvom krpom od mikrofibera.', en: 'Spray onto glass and wipe with a dry microfibre cloth.', ru: 'Распылите на стекло и протрите сухой салфеткой из микрофибры.' }
  },
  {
    id: 'podovi', img: 'assets/img/podovi-v2.webp', group: 'podovi', cat: 'floor', size: '950 ml', price: 4.90, stock: 22, scent: true,
    name: { me: 'Sredstvo za čišćenje podova', en: 'Floor cleaner', ru: 'Средство для полов' },
    short: { me: 'Lavanda. Za parket, laminat i pločice — bezbjedno tamo gdje se djeca i ljubimci igraju.', en: 'Lavender. For parquet, laminate and tiles — safe where kids and pets play.', ru: 'Лаванда. Для паркета, ламината и плитки — безопасно там, где играют дети и питомцы.' },
    desc: { me: 'Koncentrovano prirodno sredstvo za sve vrste podova sa mirisom lavande. Čisti bez ostavljanja ljepljivog sloja i bezbjedno je za površine po kojima puze bebe i šetaju kućni ljubimci.', en: 'A concentrated natural cleaner for all floor types, with a lavender scent. Cleans without a sticky film and is safe for surfaces where babies crawl and pets walk.', ru: 'Концентрированное натуральное средство для всех типов полов с ароматом лаванды. Не оставляет липкого слоя и безопасно для поверхностей, по которым ползают малыши и ходят питомцы.' },
    use: { me: 'Razblažite 1 čep (oko 30 ml) u 5 l mlake vode i perite pod kao i obično.', en: 'Dilute 1 cap (about 30 ml) in 5 l of lukewarm water and mop as usual.', ru: 'Разведите 1 колпачок (около 30 мл) в 5 л тёплой воды и мойте пол как обычно.' }
  },
  {
    id: 'sudovi-1l', img: 'assets/img/sudovi1l-v2.webp', group: 'sudovi', cat: 'dish', size: '1 l', price: 4.40, stock: 45,
    name: { me: 'Sredstvo za pranje posuđa', en: 'Dishwashing liquid', ru: 'Средство для мытья посуды' },
    short: { me: 'Bogata pjena, nježno prema rukama. Posuđe sjajno, ruke zahvalne.', en: 'Rich foam, gentle on hands. Sparkling dishes, grateful hands.', ru: 'Густая пена, бережно к рукам. Блестящая посуда, благодарные руки.' },
    desc: { me: 'Prirodno sredstvo za ručno pranje posuđa. Lako uklanja masnoću, ispira se bez ostataka i ne isušuje kožu ruku — idealno i za flašice i posuđe za bebe.', en: 'A natural hand-dishwashing liquid. Cuts grease easily, rinses clean without residue and does not dry out your hands — ideal for baby bottles and baby dishes too.', ru: 'Натуральное средство для ручного мытья посуды. Легко удаляет жир, смывается без остатка и не сушит кожу рук — подходит и для детских бутылочек и посуды.' },
    use: { me: 'Nanesite nekoliko kapi na mokar sunđer, operite posuđe i dobro isperite vodom.', en: 'Put a few drops on a wet sponge, wash and rinse well with water.', ru: 'Нанесите несколько капель на влажную губку, вымойте посуду и тщательно сполосните водой.' }
  },
  {
    id: 'sudovi-05', img: 'assets/img/sudovi05-v2.webp', group: 'sudovi', cat: 'dish', size: '500 ml', price: 2.80, stock: 6,
    name: { me: 'Sredstvo za pranje posuđa', en: 'Dishwashing liquid', ru: 'Средство для мытья посуды' },
    short: { me: 'Isti nježni sastav u manjem pakovanju — savršeno za probu ili vikendicu.', en: 'The same gentle formula in a smaller bottle — perfect to try or for the holiday home.', ru: 'Та же мягкая формула в меньшей упаковке — чтобы попробовать или для дачи.' },
    desc: { me: 'Prirodno sredstvo za ručno pranje posuđa u pakovanju od 500 ml. Lako uklanja masnoću, ispira se bez ostataka i ne isušuje kožu ruku.', en: 'Natural hand-dishwashing liquid in a 500 ml bottle. Cuts grease easily, rinses clean without residue and does not dry out your hands.', ru: 'Натуральное средство для ручного мытья посуды в упаковке 500 мл. Легко удаляет жир, смывается без остатка и не сушит кожу рук.' },
    use: { me: 'Nanesite nekoliko kapi na mokar sunđer, operite posuđe i dobro isperite vodom.', en: 'Put a few drops on a wet sponge, wash and rinse well with water.', ru: 'Нанесите несколько капель на влажную губку, вымойте посуду и тщательно сполосните водой.' }
  }
];

window.SOFIA_I18N = {
  me: {
    'meta.title': 'SOFIA Crna Gora — prirodna sredstva za čišćenje doma',
    'bar.1': 'Besplatna dostava širom Crne Gore za porudžbine preko {free}',
    'bar.2': 'Više od 98% sastojaka prirodnog porijekla',
    'bar.3': 'Zvanični distributer SOFIA proizvoda za Crnu Goru',
    'nav.home': 'Početna', 'nav.shop': 'Proizvodi', 'nav.about': 'O brendu', 'nav.contact': 'Kontakt', 'nav.cart': 'Korpa',
    'tag.official': 'Zvanični distributer za Crnu Goru',
    'hero.kicker': 'Prirodno · Nježno · Bezbjedno',
    'hero.title': 'Čist dom, bez kompromisa.',
    'hero.lead': 'SOFIA sredstva za čišćenje sa više od 98% sastojaka prirodnog porijekla — bezbjedna za bebe, djecu, trudnice i kućne ljubimce. Sada i u Crnoj Gori.',
    'hero.cta1': 'Pogledaj proizvode', 'hero.cta2': 'Set za cijelu kuću',
    'hero.b1': 'prirodnog porijekla', 'hero.b2': 'veganski sastav', 'hero.b3': 'dana do vaših vrata',
    'ring': 'PRIRODNO • NJEŽNO • VEGANSKO • BEZBJEDNO • ',
    'free.1': 'Bez fosfata', 'free.2': 'Bez parabena', 'free.3': 'Bez hlora', 'free.4': 'Bez izbjeljivača', 'free.5': 'Bez ftalata', 'free.6': 'Bez VOC isparenja', 'free.7': 'Bez vještačkih boja', 'free.8': 'Bez vještačkih mirisa',
    'rooms.kicker': 'Za svaki kutak doma', 'rooms.title': 'Izaberite prostor, mi imamo rješenje.',
    'room.kitchen': 'Kuhinja', 'room.bath': 'Kupatilo', 'room.glass': 'Staklo', 'room.floor': 'Podovi', 'room.dish': 'Posuđe',
    'cta.add': 'Dodaj u korpu', 'cta.added': 'Dodato', 'cta.more': 'Detaljnije', 'cta.all': 'Svi proizvodi',
    'stats.kicker': 'Nauka iza nježnosti', 'stats.title': 'Biotehnologija u službi prirode.',
    'stats.lead': 'SOFIA nastaje u laboratoriji kompanije sa više od dvije decenije iskustva u mikrobiologiji i biotehnologiji. Rezultat: formule koje čiste efikasno, a ne opterećuju vaš dom ni planetu.',
    'stats.1': 'sastojaka prirodnog porijekla', 'stats.2': 'godina iskustva u biotehnologiji', 'stats.3': 'proizvoda za cijeli dom', 'stats.4': 'testiranja na životinjama',
    'life.title': 'Samo ono što treba. Ništa što ne treba.',
    'feat.kicker': 'Najprodavanije', 'feat.title': 'Mali izbor, veliki efekat.',
    'set.kicker': 'Najbolja vrijednost', 'set.title': 'Set za čišćenje cijele kuće',
    'set.lead': 'Svih pet SOFIA proizvoda u jednom paketu — za kuhinju, kupatilo, staklo, podove i posuđe. Uz besplatnu dostavu na vašu adresu.',
    'set.save': 'Ušteda', 'set.free': 'Besplatna dostava',
    'safe.kicker': 'Bezbjedno za one koje volite', 'safe.title': 'Čistoća koja ne ostavlja posljedice.',
    'safe.1t': 'Bebe i djeca', 'safe.1d': 'Bez toksičnih isparenja i bez iritacije kože — i tamo gdje mališani puze.',
    'safe.2t': 'Trudnice', 'safe.2d': 'Blage formule bez agresivnih hemikalija, bezbjedne za udisanje.',
    'safe.3t': 'Kućni ljubimci', 'safe.3d': 'Bez sintetičkih mirisa i štetnih toksina za šape i njuške.',
    'safe.4t': 'Osjetljiva koža', 'safe.4d': 'Hipoalergeni sastav i balansiran pH — nježno prema rukama.',
    'how.kicker': 'Od laboratorije do vašeg doma', 'how.title': 'Kako nastaje SOFIA',
    'how.1t': 'Istraživanje', 'how.1d': 'Formule razvijene uz znanje iz mikrobiologije i biotehnologije.',
    'how.2t': 'Biljni sastojci', 'how.2d': 'Više od 98% sastojaka prirodnog porijekla, bez opasnih hemikalija.',
    'how.3t': 'Bez kompromisa', 'how.3d': 'Nekorozivno, ne oštećuje cijevi, septičke jame ni vodeni svijet.',
    'how.4t': 'Do vaših vrata', 'how.4d': 'Zvanični distributer za Crnu Goru — brza dostava i podrška na našem jeziku.',
    'faq.kicker': 'Pitanja i odgovori', 'faq.title': 'Sve što vas zanima',
    'faq.q1': 'Kako mogu da platim porudžbinu?', 'faq.a1': 'Trenutno nudimo plaćanje pouzećem — gotovinom kuriru prilikom preuzimanja paketa. Plaćanje karticom uskoro.',
    'faq.q2': 'Koliko košta i koliko traje dostava?', 'faq.a2': 'Dostava je besplatna za porudžbine preko {free}, a za manje porudžbine iznosi {ship}. Paket stiže za 1–3 radna dana na teritoriji cijele Crne Gore.',
    'faq.q3': 'Da li su proizvodi bezbjedni za djecu i ljubimce?', 'faq.a3': 'Da. Proizvodi ne sadrže toksične hemikalije, bezbjedni su za udisanje i pogodni za domove sa djecom i kućnim ljubimcima.',
    'faq.q4': 'Da li su proizvodi veganski?', 'faq.a4': 'Svi SOFIA proizvodi su veganski — ne sadrže sastojke životinjskog porijekla i nikada se ne testiraju na životinjama.',
    'faq.q5': 'Prodajete li veleprodajno?', 'faq.a5': 'Da. Kao zvanični distributer za Crnu Goru sarađujemo sa prodavnicama, apotekama, hotelima, restoranima i firmama. Pošaljite upit i javićemo vam se sa ponudom.',
    'b2b.kicker': 'Za partnere', 'b2b.title': 'Prodavnice, hoteli, restorani i firme',
    'b2b.lead': 'Naručite SOFIA proizvode za vaš objekat uz plaćanje preko fakture. Veleprodajni uslovi, redovne isporuke i marketinška podrška.',
    'b2b.cta': 'Naruči preko fakture',
    'shop.kicker': 'Prodavnica', 'shop.title': 'SOFIA proizvodi', 'shop.lead': 'Kompletna linija prirodnih sredstava za čišćenje — dostupno odmah, sa dostavom širom Crne Gore.',
    'f.all': 'Sve', 'f.set': 'Setovi',
    'sort.label': 'Sortiraj', 'sort.rec': 'Preporučeno', 'sort.asc': 'Cijena: niža prvo', 'sort.desc': 'Cijena: viša prvo',
    'stock.in': 'Na stanju', 'stock.low': 'Još samo {n} kom', 'stock.out': 'Nema na stanju',
    'badge.best': 'Najbolja vrijednost', 'badge.lav': 'Lavanda',
    'p.desc': 'Opis', 'p.use': 'Upotreba', 'p.free': 'Bez čega je', 'p.qty': 'Količina', 'p.related': 'Možda vam se dopadne', 'p.back': 'Nazad na proizvode',
    'p.t1': 'Besplatna dostava preko {free}', 'p.t2': 'Plaćanje pouzećem', 'p.t3': 'Proizvedeno u Srbiji · Biounik d.o.o.',
    'p.freelist': 'Fosfati, parabeni, hlor, izbjeljivači, ftalati, VOC isparenja, vještačke boje i vještački mirisi.',
    'about.kicker': 'O brendu', 'about.title': 'Nježnost prirode. Preciznost nauke.',
    'about.lead': 'SOFIA je linija ekoloških sredstava za čišćenje brenda Sofia Biologika — nastala iz želje da čist dom ne znači opterećen dom.',
    'about.p1': 'Iza SOFIA proizvoda stoji tim koji se više od dvadeset godina bavi istraživanjem u oblasti biotehnologije i mikrobiologije. To znanje pretočeno je u formule koje su efikasne protiv prljavštine, a blage prema ljudima, životinjama i prirodi.',
    'about.p2': 'Misija je jednostavna: stvoriti sredstva za čišćenje koja su efikasna, nježna i održiva — bez opasnih hemikalija, bez sintetičkih mirisa i bez testiranja na životinjama.',
    'about.me.t': 'SOFIA u Crnoj Gori', 'about.me.d': 'Kao zvanični distributer, donosimo kompletnu SOFIA liniju u Crnu Goru — uz brzu domaću dostavu, lokalnu podršku i veleprodajne uslove za partnere.',
    'v.1t': 'Bezbjedno za porodicu', 'v.1d': 'Bez opasnih hemikalija — za domove sa djecom.',
    'v.2t': 'Hipoalergeno', 'v.2d': 'Nježno prema koži, pogodno i za alergičare.',
    'v.3t': 'Prijatelj ljubimaca', 'v.3d': 'Bez sintetičkih mirisa i štetnih toksina.',
    'v.4t': 'Bez okrutnosti', 'v.4d': 'Veganski i nikada testirano na životinjama.',
    'contact.kicker': 'Kontakt', 'contact.title': 'Tu smo za vas.', 'contact.lead': 'Pitanje o proizvodu, porudžbini ili saradnji? Pišite nam — odgovaramo istog radnog dana.',
    'c.phone': 'Telefon / Viber / WhatsApp', 'c.mail': 'Email', 'c.hours': 'Radno vrijeme', 'c.hoursv': 'Pon–Pet 08–17h · Sub 09–13h', 'c.area': 'Dostava', 'c.areav': 'Cijela Crna Gora',
    'form.title': 'Pošaljite upit', 'form.name': 'Ime i prezime', 'form.phone': 'Telefon', 'form.email': 'Email', 'form.type': 'Vrsta upita', 'form.msg': 'Poruka',
    'form.t1': 'Pitanje o proizvodu', 'form.t2': 'Veleprodaja / prodavnica', 'form.t3': 'Hotel, restoran, kafić', 'form.t4': 'Firma / kancelarija', 'form.t5': 'Ostalo',
    'form.send': 'Pošalji upit', 'form.ok': 'Hvala! Vaš upit je poslat — javićemo vam se uskoro.', 'form.req': 'Molimo popunite obavezna polja.', 'form.fmtMail': 'Provjerite e-mail adresu — izgleda da nije ispravno upisana.', 'form.fmtPhone': 'Provjerite broj telefona — potreban nam je da potvrdimo porudžbinu.', 'form.fmtPib': 'PIB ima 8 cifara (preduzetnici: JMB, 13 cifara).',
    'cart.title': 'Vaša korpa', 'cart.empty': 'Korpa je prazna.', 'cart.emptycta': 'Pogledaj proizvode', 'cart.sub': 'Međuzbir', 'cart.ship': 'Dostava', 'cart.total': 'Ukupno', 'cart.checkout': 'Nastavi na plaćanje',
    'cart.free': 'Besplatna', 'cart.toFree': 'Još {x} do besplatne dostave', 'cart.gotFree': 'Ostvarili ste besplatnu dostavu!', 'cart.remove': 'Ukloni',
    'co.kicker': 'Završetak porudžbine', 'co.title': 'Podaci za dostavu', 'co.address': 'Adresa', 'co.city': 'Grad', 'co.note': 'Napomena (opciono)', 'co.pay': 'Način plaćanja', 'co.cod': 'Plaćanje pouzećem', 'co.codd': 'Gotovinom kuriru prilikom preuzimanja',
    'co.card': 'Platna kartica', 'co.cardd': 'Uskoro', 'co.summary': 'Pregled porudžbine', 'co.place': 'Potvrdi porudžbinu', 'co.terms': 'Potvrdom porudžbine prihvatate uslove kupovine.',
    'ok.title': 'Porudžbina je primljena!', 'ok.lead': 'Hvala vam. Broj porudžbine je {n}. Kontaktiraćemo vas telefonom radi potvrde.', 'ok.cta': 'Nazad na početnu',
    'foot.lead': 'Prirodna sredstva za čišćenje doma. Zvanični distributer SOFIA proizvoda za Crnu Goru.',
    'foot.shop': 'Prodavnica', 'foot.info': 'Informacije', 'foot.ship': 'Dostava i plaćanje', 'foot.terms': 'Uslovi kupovine', 'foot.privacy': 'Politika privatnosti', 'foot.follow': 'Pratite nas',
    'foot.maker': 'Proizvođač: Biounik d.o.o., Šimanovci, Srbija', 'foot.rights': 'Sva prava zadržana.', 'foot.by': 'Dizajn i izrada'
  },
  en: {
    'meta.title': 'SOFIA Montenegro — natural home cleaning products',
    'bar.1': 'Free delivery across Montenegro on orders over {free}',
    'bar.2': 'Over 98% ingredients of natural origin',
    'bar.3': 'Official SOFIA distributor for Montenegro',
    'nav.home': 'Home', 'nav.shop': 'Products', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.cart': 'Cart',
    'tag.official': 'Official distributor for Montenegro',
    'hero.kicker': 'Natural · Gentle · Safe',
    'hero.title': 'A clean home, no compromise.',
    'hero.lead': 'SOFIA cleaning products with over 98% ingredients of natural origin — safe for babies, children, expectant mothers and pets. Now in Montenegro.',
    'hero.cta1': 'Shop products', 'hero.cta2': 'Whole-home set',
    'hero.b1': 'natural origin', 'hero.b2': 'vegan formula', 'hero.b3': 'days to your door',
    'ring': 'NATURAL • GENTLE • VEGAN • SAFE • ',
    'free.1': 'No phosphates', 'free.2': 'No parabens', 'free.3': 'No chlorine', 'free.4': 'No bleach', 'free.5': 'No phthalates', 'free.6': 'No VOCs', 'free.7': 'No artificial colours', 'free.8': 'No artificial fragrance',
    'rooms.kicker': 'For every corner of your home', 'rooms.title': 'Pick a room, we have the answer.',
    'room.kitchen': 'Kitchen', 'room.bath': 'Bathroom', 'room.glass': 'Glass', 'room.floor': 'Floors', 'room.dish': 'Dishes',
    'cta.add': 'Add to cart', 'cta.added': 'Added', 'cta.more': 'Details', 'cta.all': 'All products',
    'stats.kicker': 'The science behind gentle', 'stats.title': 'Biotechnology working for nature.',
    'stats.lead': 'SOFIA is made in the lab of a company with more than two decades of experience in microbiology and biotechnology. The result: formulas that clean effectively without burdening your home or the planet.',
    'stats.1': 'ingredients of natural origin', 'stats.2': 'years of biotech experience', 'stats.3': 'products for the whole home', 'stats.4': 'animal testing',
    'life.title': 'Only what you need. Nothing you don\'t.',
    'feat.kicker': 'Bestsellers', 'feat.title': 'Small range, big impact.',
    'set.kicker': 'Best value', 'set.title': 'Whole-home cleaning set',
    'set.lead': 'All five SOFIA products in one package — for kitchen, bathroom, glass, floors and dishes. Delivered free to your door.',
    'set.save': 'You save', 'set.free': 'Free delivery',
    'safe.kicker': 'Safe for the ones you love', 'safe.title': 'Clean that leaves nothing behind.',
    'safe.1t': 'Babies & kids', 'safe.1d': 'No toxic fumes and no skin irritation — even where little ones crawl.',
    'safe.2t': 'Expectant mothers', 'safe.2d': 'Mild formulas without aggressive chemicals, safe to breathe.',
    'safe.3t': 'Pets', 'safe.3d': 'No synthetic fragrances or harmful toxins for paws and noses.',
    'safe.4t': 'Sensitive skin', 'safe.4d': 'Hypoallergenic and pH-balanced — gentle on hands.',
    'how.kicker': 'From the lab to your home', 'how.title': 'How SOFIA is made',
    'how.1t': 'Research', 'how.1d': 'Formulas developed with expertise in microbiology and biotechnology.',
    'how.2t': 'Plant power', 'how.2d': 'Over 98% ingredients of natural origin, no hazardous chemicals.',
    'how.3t': 'No compromise', 'how.3d': 'Non-corrosive, safe for pipes, septic tanks and aquatic life.',
    'how.4t': 'To your door', 'how.4d': 'Official distributor for Montenegro — fast delivery and local support.',
    'faq.kicker': 'Questions & answers', 'faq.title': 'Everything you want to know',
    'faq.q1': 'How can I pay?', 'faq.a1': 'We currently offer cash on delivery — pay the courier when you receive the parcel. Card payments coming soon.',
    'faq.q2': 'How much is delivery and how long does it take?', 'faq.a2': 'Delivery is free on orders over {free}; smaller orders cost {ship}. Parcels arrive in 1–3 working days anywhere in Montenegro.',
    'faq.q3': 'Are the products safe for children and pets?', 'faq.a3': 'Yes. The products contain no toxic chemicals, are safe to breathe and suit homes with children and pets.',
    'faq.q4': 'Are the products vegan?', 'faq.a4': 'All SOFIA products are vegan — no animal-derived ingredients and never tested on animals.',
    'faq.q5': 'Do you sell wholesale?', 'faq.a5': 'Yes. As the official distributor for Montenegro we work with shops, pharmacies, hotels, restaurants and companies. Send an enquiry and we will reply with an offer.',
    'b2b.kicker': 'For partners', 'b2b.title': 'Shops, hotels, restaurants and companies',
    'b2b.lead': 'Order SOFIA products for your business and pay on invoice. Wholesale terms, regular deliveries and marketing support.',
    'b2b.cta': 'Order on invoice',
    'shop.kicker': 'Shop', 'shop.title': 'SOFIA products', 'shop.lead': 'The complete line of natural cleaning products — in stock now, delivered across Montenegro.',
    'f.all': 'All', 'f.set': 'Sets',
    'sort.label': 'Sort', 'sort.rec': 'Recommended', 'sort.asc': 'Price: low to high', 'sort.desc': 'Price: high to low',
    'stock.in': 'In stock', 'stock.low': 'Only {n} left', 'stock.out': 'Out of stock',
    'badge.best': 'Best value', 'badge.lav': 'Lavender',
    'p.desc': 'Description', 'p.use': 'How to use', 'p.free': 'Free from', 'p.qty': 'Quantity', 'p.related': 'You may also like', 'p.back': 'Back to products',
    'p.t1': 'Free delivery over {free}', 'p.t2': 'Cash on delivery', 'p.t3': 'Made in Serbia · Biounik d.o.o.',
    'p.freelist': 'Phosphates, parabens, chlorine, bleach, phthalates, VOCs, artificial colours and artificial fragrances.',
    'about.kicker': 'About', 'about.title': 'Gentle as nature. Precise as science.',
    'about.lead': 'SOFIA is the eco cleaning line by Sofia Biologika — born from the belief that a clean home should not be a burdened one.',
    'about.p1': 'Behind SOFIA is a team with more than twenty years of research in biotechnology and microbiology. That knowledge became formulas that are tough on dirt yet mild to people, animals and nature.',
    'about.p2': 'The mission is simple: cleaning products that are effective, gentle and sustainable — no hazardous chemicals, no synthetic fragrances and no animal testing.',
    'about.me.t': 'SOFIA in Montenegro', 'about.me.d': 'As the official distributor, we bring the complete SOFIA line to Montenegro — with fast local delivery, local support and wholesale terms for partners.',
    'v.1t': 'Family safe', 'v.1d': 'No hazardous chemicals — made for homes with kids.',
    'v.2t': 'Hypoallergenic', 'v.2d': 'Gentle on skin, suitable for allergy sufferers.',
    'v.3t': 'Pet friendly', 'v.3d': 'No synthetic fragrances or harmful toxins.',
    'v.4t': 'Cruelty free', 'v.4d': 'Vegan and never tested on animals.',
    'contact.kicker': 'Contact', 'contact.title': 'We are here for you.', 'contact.lead': 'A question about a product, an order or partnership? Write to us — we reply the same working day.',
    'c.phone': 'Phone / Viber / WhatsApp', 'c.mail': 'Email', 'c.hours': 'Working hours', 'c.hoursv': 'Mon–Fri 8am–5pm · Sat 9am–1pm', 'c.area': 'Delivery', 'c.areav': 'All of Montenegro',
    'form.title': 'Send an enquiry', 'form.name': 'Full name', 'form.phone': 'Phone', 'form.email': 'Email', 'form.type': 'Enquiry type', 'form.msg': 'Message',
    'form.t1': 'Product question', 'form.t2': 'Wholesale / shop', 'form.t3': 'Hotel, restaurant, café', 'form.t4': 'Company / office', 'form.t5': 'Other',
    'form.send': 'Send enquiry', 'form.ok': 'Thank you! Your enquiry has been sent — we will be in touch soon.', 'form.req': 'Please fill in the required fields.', 'form.fmtMail': 'Please check the e-mail address — it does not look right.', 'form.fmtPhone': 'Please check the phone number — we need it to confirm your order.', 'form.fmtPib': 'The tax ID (PIB) has 8 digits (sole traders: 13-digit JMB).',
    'cart.title': 'Your cart', 'cart.empty': 'Your cart is empty.', 'cart.emptycta': 'Shop products', 'cart.sub': 'Subtotal', 'cart.ship': 'Delivery', 'cart.total': 'Total', 'cart.checkout': 'Proceed to checkout',
    'cart.free': 'Free', 'cart.toFree': '{x} more for free delivery', 'cart.gotFree': 'You have unlocked free delivery!', 'cart.remove': 'Remove',
    'co.kicker': 'Checkout', 'co.title': 'Delivery details', 'co.address': 'Address', 'co.city': 'City', 'co.note': 'Note (optional)', 'co.pay': 'Payment method', 'co.cod': 'Cash on delivery', 'co.codd': 'Pay the courier on receipt',
    'co.card': 'Payment card', 'co.cardd': 'Coming soon', 'co.summary': 'Order summary', 'co.place': 'Place order', 'co.terms': 'By placing the order you accept the terms of purchase.',
    'ok.title': 'Order received!', 'ok.lead': 'Thank you. Your order number is {n}. We will call you to confirm.', 'ok.cta': 'Back to home',
    'foot.lead': 'Natural home cleaning products. Official SOFIA distributor for Montenegro.',
    'foot.shop': 'Shop', 'foot.info': 'Information', 'foot.ship': 'Delivery & payment', 'foot.terms': 'Terms of purchase', 'foot.privacy': 'Privacy policy', 'foot.follow': 'Follow us',
    'foot.maker': 'Manufacturer: Biounik d.o.o., Šimanovci, Serbia', 'foot.rights': 'All rights reserved.', 'foot.by': 'Design & development'
  },
  ru: {
    'meta.title': 'SOFIA Черногория — натуральные средства для уборки дома',
    'bar.1': 'Бесплатная доставка по Черногории при заказе от {free}',
    'bar.2': 'Более 98% ингредиентов природного происхождения',
    'bar.3': 'Официальный дистрибьютор SOFIA в Черногории',
    'nav.home': 'Главная', 'nav.shop': 'Продукция', 'nav.about': 'О бренде', 'nav.contact': 'Контакты', 'nav.cart': 'Корзина',
    'tag.official': 'Официальный дистрибьютор в Черногории',
    'hero.kicker': 'Натурально · Бережно · Безопасно',
    'hero.title': 'Чистый дом без компромиссов.',
    'hero.lead': 'Средства для уборки SOFIA с более чем 98% ингредиентов природного происхождения — безопасны для малышей, детей, беременных и домашних питомцев. Теперь и в Черногории.',
    'hero.cta1': 'Смотреть продукцию', 'hero.cta2': 'Набор для всего дома',
    'hero.b1': 'природного происхождения', 'hero.b2': 'веганский состав', 'hero.b3': 'дня до вашей двери',
    'ring': 'НАТУРАЛЬНО • БЕРЕЖНО • ВЕГАН • БЕЗОПАСНО • ',
    'free.1': 'Без фосфатов', 'free.2': 'Без парабенов', 'free.3': 'Без хлора', 'free.4': 'Без отбеливателей', 'free.5': 'Без фталатов', 'free.6': 'Без ЛОС', 'free.7': 'Без искусственных красителей', 'free.8': 'Без искусственных ароматов',
    'rooms.kicker': 'Для каждого уголка дома', 'rooms.title': 'Выберите комнату — решение у нас есть.',
    'room.kitchen': 'Кухня', 'room.bath': 'Ванная', 'room.glass': 'Стекло', 'room.floor': 'Полы', 'room.dish': 'Посуда',
    'cta.add': 'В корзину', 'cta.added': 'Добавлено', 'cta.more': 'Подробнее', 'cta.all': 'Вся продукция',
    'stats.kicker': 'Наука бережности', 'stats.title': 'Биотехнологии на службе природы.',
    'stats.lead': 'SOFIA создаётся в лаборатории компании с более чем двадцатилетним опытом в микробиологии и биотехнологиях. Результат — формулы, которые эффективно очищают, не нагружая ни ваш дом, ни планету.',
    'stats.1': 'ингредиентов природного происхождения', 'stats.2': 'лет опыта в биотехнологиях', 'stats.3': 'средств для всего дома', 'stats.4': 'тестов на животных',
    'life.title': 'Только то, что нужно. Ничего лишнего.',
    'feat.kicker': 'Хиты продаж', 'feat.title': 'Небольшой выбор, большой эффект.',
    'set.kicker': 'Лучшая цена', 'set.title': 'Набор для уборки всего дома',
    'set.lead': 'Все пять средств SOFIA в одном наборе — для кухни, ванной, стекла, полов и посуды. С бесплатной доставкой до двери.',
    'set.save': 'Экономия', 'set.free': 'Бесплатная доставка',
    'safe.kicker': 'Безопасно для тех, кого вы любите', 'safe.title': 'Чистота без последствий.',
    'safe.1t': 'Малыши и дети', 'safe.1d': 'Без токсичных испарений и раздражения кожи — даже там, где ползают малыши.',
    'safe.2t': 'Беременные', 'safe.2d': 'Мягкие формулы без агрессивной химии, безопасны при вдыхании.',
    'safe.3t': 'Домашние питомцы', 'safe.3d': 'Без синтетических ароматов и вредных токсинов для лап и носов.',
    'safe.4t': 'Чувствительная кожа', 'safe.4d': 'Гипоаллергенно и pH-сбалансировано — бережно к рукам.',
    'how.kicker': 'Из лаборатории в ваш дом', 'how.title': 'Как создаётся SOFIA',
    'how.1t': 'Исследования', 'how.1d': 'Формулы разработаны на основе знаний в микробиологии и биотехнологиях.',
    'how.2t': 'Сила растений', 'how.2d': 'Более 98% ингредиентов природного происхождения, без опасной химии.',
    'how.3t': 'Без компромиссов', 'how.3d': 'Не вызывает коррозии, безопасно для труб, септиков и водной среды.',
    'how.4t': 'До вашей двери', 'how.4d': 'Официальный дистрибьютор в Черногории — быстрая доставка и местная поддержка.',
    'faq.kicker': 'Вопросы и ответы', 'faq.title': 'Всё, что вас интересует',
    'faq.q1': 'Как оплатить заказ?', 'faq.a1': 'Сейчас доступна оплата при получении — наличными курьеру. Оплата картой — скоро.',
    'faq.q2': 'Сколько стоит и сколько длится доставка?', 'faq.a2': 'Доставка бесплатна при заказе от {free}, для заказов меньше — {ship}. Посылка приходит за 1–3 рабочих дня по всей Черногории.',
    'faq.q3': 'Безопасны ли средства для детей и животных?', 'faq.a3': 'Да. Средства не содержат токсичной химии, безопасны при вдыхании и подходят для домов с детьми и питомцами.',
    'faq.q4': 'Средства веганские?', 'faq.a4': 'Вся продукция SOFIA веганская — без ингредиентов животного происхождения и никогда не тестируется на животных.',
    'faq.q5': 'Есть ли оптовые продажи?', 'faq.a5': 'Да. Как официальный дистрибьютор в Черногории мы работаем с магазинами, аптеками, отелями, ресторанами и компаниями. Отправьте запрос — мы пришлём предложение.',
    'b2b.kicker': 'Для партнёров', 'b2b.title': 'Магазины, отели, рестораны и компании',
    'b2b.lead': 'Заказывайте продукцию SOFIA для вашего бизнеса с оплатой по счёту. Оптовые условия, регулярные поставки и маркетинговая поддержка.',
    'b2b.cta': 'Заказать по счёту',
    'shop.kicker': 'Магазин', 'shop.title': 'Продукция SOFIA', 'shop.lead': 'Полная линейка натуральных средств для уборки — в наличии, с доставкой по всей Черногории.',
    'f.all': 'Все', 'f.set': 'Наборы',
    'sort.label': 'Сортировка', 'sort.rec': 'Рекомендуемые', 'sort.asc': 'Сначала дешевле', 'sort.desc': 'Сначала дороже',
    'stock.in': 'В наличии', 'stock.low': 'Осталось {n} шт.', 'stock.out': 'Нет в наличии',
    'badge.best': 'Лучшая цена', 'badge.lav': 'Лаванда',
    'p.desc': 'Описание', 'p.use': 'Применение', 'p.free': 'Не содержит', 'p.qty': 'Количество', 'p.related': 'Вам может понравиться', 'p.back': 'Назад к продукции',
    'p.t1': 'Бесплатная доставка от {free}', 'p.t2': 'Оплата при получении', 'p.t3': 'Произведено в Сербии · Biounik d.o.o.',
    'p.freelist': 'Фосфаты, парабены, хлор, отбеливатели, фталаты, ЛОС, искусственные красители и ароматизаторы.',
    'about.kicker': 'О бренде', 'about.title': 'Бережность природы. Точность науки.',
    'about.lead': 'SOFIA — экологичная линейка средств для уборки бренда Sofia Biologika, созданная с мыслью, что чистый дом не должен быть перегружен химией.',
    'about.p1': 'За SOFIA стоит команда с более чем двадцатилетним опытом исследований в биотехнологиях и микробиологии. Эти знания воплощены в формулы, которые справляются с грязью, но мягки к людям, животным и природе.',
    'about.p2': 'Миссия проста: эффективные, бережные и экологичные средства для уборки — без опасной химии, синтетических ароматов и тестов на животных.',
    'about.me.t': 'SOFIA в Черногории', 'about.me.d': 'Как официальный дистрибьютор, мы привозим полную линейку SOFIA в Черногорию — с быстрой доставкой, местной поддержкой и оптовыми условиями для партнёров.',
    'v.1t': 'Безопасно для семьи', 'v.1d': 'Без опасной химии — для домов с детьми.',
    'v.2t': 'Гипоаллергенно', 'v.2d': 'Бережно к коже, подходит аллергикам.',
    'v.3t': 'Для питомцев', 'v.3d': 'Без синтетических ароматов и вредных токсинов.',
    'v.4t': 'Без жестокости', 'v.4d': 'Веган и никогда не тестируется на животных.',
    'contact.kicker': 'Контакты', 'contact.title': 'Мы рядом.', 'contact.lead': 'Вопрос о продукте, заказе или сотрудничестве? Напишите нам — ответим в тот же рабочий день.',
    'c.phone': 'Телефон / Viber / WhatsApp', 'c.mail': 'Email', 'c.hours': 'Часы работы', 'c.hoursv': 'Пн–Пт 08–17 · Сб 09–13', 'c.area': 'Доставка', 'c.areav': 'Вся Черногория',
    'form.title': 'Отправить запрос', 'form.name': 'Имя и фамилия', 'form.phone': 'Телефон', 'form.email': 'Email', 'form.type': 'Тип запроса', 'form.msg': 'Сообщение',
    'form.t1': 'Вопрос о продукте', 'form.t2': 'Опт / магазин', 'form.t3': 'Отель, ресторан, кафе', 'form.t4': 'Компания / офис', 'form.t5': 'Другое',
    'form.send': 'Отправить запрос', 'form.ok': 'Спасибо! Ваш запрос отправлен — мы скоро свяжемся с вами.', 'form.req': 'Пожалуйста, заполните обязательные поля.', 'form.fmtMail': 'Проверьте e-mail — похоже, адрес указан с ошибкой.', 'form.fmtPhone': 'Проверьте номер телефона — он нужен для подтверждения заказа.', 'form.fmtPib': 'ИНН (PIB) состоит из 8 цифр (для предпринимателей — JMB, 13 цифр).',
    'cart.title': 'Ваша корзина', 'cart.empty': 'Корзина пуста.', 'cart.emptycta': 'Смотреть продукцию', 'cart.sub': 'Подытог', 'cart.ship': 'Доставка', 'cart.total': 'Итого', 'cart.checkout': 'Перейти к оформлению',
    'cart.free': 'Бесплатно', 'cart.toFree': 'Ещё {x} до бесплатной доставки', 'cart.gotFree': 'Вам доступна бесплатная доставка!', 'cart.remove': 'Удалить',
    'co.kicker': 'Оформление заказа', 'co.title': 'Данные для доставки', 'co.address': 'Адрес', 'co.city': 'Город', 'co.note': 'Комментарий (необязательно)', 'co.pay': 'Способ оплаты', 'co.cod': 'Оплата при получении', 'co.codd': 'Наличными курьеру',
    'co.card': 'Банковская карта', 'co.cardd': 'Скоро', 'co.summary': 'Ваш заказ', 'co.place': 'Подтвердить заказ', 'co.terms': 'Подтверждая заказ, вы принимаете условия покупки.',
    'ok.title': 'Заказ принят!', 'ok.lead': 'Спасибо. Номер вашего заказа — {n}. Мы позвоним вам для подтверждения.', 'ok.cta': 'На главную',
    'foot.lead': 'Натуральные средства для уборки дома. Официальный дистрибьютор SOFIA в Черногории.',
    'foot.shop': 'Магазин', 'foot.info': 'Информация', 'foot.ship': 'Доставка и оплата', 'foot.terms': 'Условия покупки', 'foot.privacy': 'Политика конфиденциальности', 'foot.follow': 'Мы в соцсетях',
    'foot.maker': 'Производитель: Biounik d.o.o., Шимановци, Сербия', 'foot.rights': 'Все права защищены.', 'foot.by': 'Дизайн и разработка'
  }
};

window.SOFIA_CITIES = ['Podgorica', 'Nikšić', 'Budva', 'Bar', 'Herceg Novi', 'Kotor', 'Tivat', 'Ulcinj', 'Cetinje', 'Bijelo Polje', 'Berane', 'Pljevlja', 'Danilovgrad', 'Rožaje', 'Kolašin', 'Mojkovac', 'Plav', 'Žabljak', 'Andrijevica', 'Šavnik', 'Plužine', 'Gusinje', 'Petnjica', 'Tuzi', 'Zeta'];

/* ---------- dodatni prevodi: pravne stranice, pravna lica, saglasnosti ---------- */
Object.assign(window.SOFIA_I18N.me, {
  'nav.b2b': 'Za firme',
  'foot.cookies': 'Politika kolačića', 'foot.withdraw': 'Odustanak od kupovine', 'foot.b2b': 'Za pravna lica', 'foot.legal': 'Pravne informacije',
  'lg.updated': 'Posljednje ažuriranje', 'lg.toc': 'Sadržaj', 'lg.more': 'Ostale informacije', 'lg.note': '',
  'ck.text': 'Koristimo samo neophodno lokalno skladište (korpa i jezik) — bez kolačića za praćenje.', 'ck.ok': 'U redu', 'ck.more': 'Saznaj više',
  'co.agree1': 'Pročitao/la sam i prihvatam', 'co.terms_l': 'Uslove kupovine', 'co.and': 'i', 'co.privacy_l': 'Politiku privatnosti',
  'co.wd': 'Kao potrošač imate pravo da odustanete od kupovine u roku od 14 dana od prijema robe.', 'co.b2b': 'Kupujete za firmu? Naručite preko fakture →', 'co.agreeErr': 'Potrebno je da prihvatite uslove kupovine.',
  'form.privacy1': 'Slanjem upita prihvatate obradu podataka u skladu sa', 'form.privacy2': 'Politikom privatnosti',
  'wd.title': 'Online izjava o odustanku', 'wd.order': 'Broj porudžbine', 'wd.date': 'Datum prijema robe', 'wd.items': 'Proizvodi koje vraćate', 'wd.account': 'Tekući račun za povraćaj (ako ste platili pouzećem)', 'wd.send': 'Pošalji izjavu o odustanku', 'wd.ok': 'Izjava o odustanku je primljena. Potvrdu prijema šaljemo vam bez odlaganja.',
  'fz.kicker': 'Za pravna lica i preduzetnike', 'fz.title': 'Naručite preko fakture.', 'fz.lead': 'Prodavnice, apoteke, hoteli, restorani, kancelarije i servisi za čišćenje — pošaljite narudžbu, a mi vam šaljemo ponudu i predračun. Plaćanje virmanski, isporuka na adresu firme uz fakturu.',
  'fz.cta': 'Popuni narudžbu', 'fz.call': 'ili pozovite',
  'fz.b1t': 'Veleprodajne cijene', 'fz.b1d': 'Cijene i rabat zavise od količine i dinamike narudžbi.',
  'fz.b2t': 'Plaćanje preko fakture', 'fz.b2d': 'Virmanski, avansno po predračunu ili sa odloženim plaćanjem za stalne partnere.',
  'fz.b3t': 'Dostava do vrata firme', 'fz.b3d': 'Isporuka širom Crne Gore, uz fakturu i otpremnicu.',
  'fz.b4t': 'Podrška za vaš objekat', 'fz.b4d': 'Promo materijal, edukacija osoblja i redovne isporuke po dogovoru.',
  'fz.how': 'Kako funkcioniše', 'fz.s1t': 'Pošaljite narudžbu', 'fz.s1d': 'Izaberite proizvode i količine u formi ispod.', 'fz.s2t': 'Dobijate ponudu', 'fz.s2d': 'U roku od jednog radnog dana šaljemo ponudu i predračun.', 'fz.s3t': 'Potvrda i uplata', 'fz.s3d': 'Potvrdite ponudu i izvršite uplatu po predračunu.', 'fz.s4t': 'Isporuka sa fakturom', 'fz.s4d': 'Robu dostavljamo na vašu adresu uz fakturu.',
  'fz.formT': 'Narudžba za pravna lica', 'fz.sec1': 'Podaci o firmi', 'fz.sec2': 'Proizvodi i količine', 'fz.sec3': 'Plaćanje i isporuka',
  'fz.company': 'Naziv firme', 'fz.pib': 'PIB', 'fz.pdv': 'PDV broj (opciono)', 'fz.address': 'Adresa sjedišta', 'fz.person': 'Kontakt osoba', 'fz.sector': 'Djelatnost', 'fz.deliv': 'Adresa isporuke (ako je drugačija)',
  'fz.sec.retail': 'Maloprodaja / prodavnica', 'fz.sec.pharm': 'Apoteka', 'fz.sec.hotel': 'Hotel / apartmani', 'fz.sec.horeca': 'Restoran / kafić', 'fz.sec.office': 'Kancelarija / firma', 'fz.sec.clean': 'Servis za čišćenje', 'fz.sec.other': 'Ostalo',
  'fz.pcs': 'kom', 'fz.totalPcs': 'Ukupno komada', 'fz.priceNote': 'Cijene za pravna lica dobijate u ponudi — zavise od količine.',
  'fz.pay': 'Način plaćanja', 'fz.pay1': 'Avansno, po predračunu', 'fz.pay2': 'Odloženo plaćanje (za stalne partnere)',
  'fz.freq': 'Dinamika narudžbi', 'fz.freq1': 'Jednokratno', 'fz.freq2': 'Mjesečno', 'fz.freq3': 'Po dogovoru',
  'fz.note': 'Napomena', 'fz.send': 'Pošalji narudžbu', 'fz.ok': 'Hvala! Narudžba je primljena — ponudu i predračun šaljemo na vaš email u roku od jednog radnog dana.', 'fz.qtyErr': 'Unesite količinu za bar jedan proizvod.'
});
Object.assign(window.SOFIA_I18N.en, {
  'nav.b2b': 'For business',
  'foot.cookies': 'Cookie policy', 'foot.withdraw': 'Right of withdrawal', 'foot.b2b': 'For companies', 'foot.legal': 'Legal',
  'lg.updated': 'Last updated', 'lg.toc': 'Contents', 'lg.more': 'More information', 'lg.note': 'This is a translation. In case of any discrepancy, the Montenegrin version prevails.',
  'ck.text': 'We only use strictly necessary local storage (cart and language) — no tracking cookies.', 'ck.ok': 'OK', 'ck.more': 'Learn more',
  'co.agree1': 'I have read and accept the', 'co.terms_l': 'Terms of purchase', 'co.and': 'and the', 'co.privacy_l': 'Privacy policy',
  'co.wd': 'As a consumer you may withdraw from the purchase within 14 days of receiving the goods.', 'co.b2b': 'Buying for a company? Order on invoice →', 'co.agreeErr': 'Please accept the terms of purchase.',
  'form.privacy1': 'By sending an enquiry you accept data processing in line with our', 'form.privacy2': 'Privacy policy',
  'wd.title': 'Online withdrawal statement', 'wd.order': 'Order number', 'wd.date': 'Date goods received', 'wd.items': 'Products you are returning', 'wd.account': 'Bank account for refund (if paid cash on delivery)', 'wd.send': 'Send withdrawal statement', 'wd.ok': 'Your withdrawal statement has been received. We will confirm receipt without delay.',
  'fz.kicker': 'For companies and sole traders', 'fz.title': 'Order on invoice.', 'fz.lead': 'Shops, pharmacies, hotels, restaurants, offices and cleaning services — send your order and we will reply with an offer and pro-forma invoice. Pay by bank transfer, delivered to your business with an invoice.',
  'fz.cta': 'Fill in the order', 'fz.call': 'or call',
  'fz.b1t': 'Wholesale prices', 'fz.b1d': 'Prices and discounts depend on quantity and order frequency.',
  'fz.b2t': 'Pay on invoice', 'fz.b2d': 'Bank transfer — in advance on a pro-forma invoice, or deferred payment for regular partners.',
  'fz.b3t': 'Delivered to your door', 'fz.b3d': 'Delivery across Montenegro with invoice and delivery note.',
  'fz.b4t': 'Support for your business', 'fz.b4d': 'Promo materials, staff training and regular deliveries by arrangement.',
  'fz.how': 'How it works', 'fz.s1t': 'Send your order', 'fz.s1d': 'Choose products and quantities in the form below.', 'fz.s2t': 'Receive an offer', 'fz.s2d': 'Within one working day we send an offer and pro-forma invoice.', 'fz.s3t': 'Confirm and pay', 'fz.s3d': 'Confirm the offer and pay the pro-forma invoice.', 'fz.s4t': 'Delivery with invoice', 'fz.s4d': 'We deliver to your address together with the invoice.',
  'fz.formT': 'Business order', 'fz.sec1': 'Company details', 'fz.sec2': 'Products and quantities', 'fz.sec3': 'Payment and delivery',
  'fz.company': 'Company name', 'fz.pib': 'Tax ID (PIB)', 'fz.pdv': 'VAT number (optional)', 'fz.address': 'Registered address', 'fz.person': 'Contact person', 'fz.sector': 'Business type', 'fz.deliv': 'Delivery address (if different)',
  'fz.sec.retail': 'Retail / shop', 'fz.sec.pharm': 'Pharmacy', 'fz.sec.hotel': 'Hotel / apartments', 'fz.sec.horeca': 'Restaurant / café', 'fz.sec.office': 'Office / company', 'fz.sec.clean': 'Cleaning service', 'fz.sec.other': 'Other',
  'fz.pcs': 'pcs', 'fz.totalPcs': 'Total pieces', 'fz.priceNote': 'Business prices are given in the offer and depend on quantity.',
  'fz.pay': 'Payment method', 'fz.pay1': 'In advance, on pro-forma invoice', 'fz.pay2': 'Deferred payment (regular partners)',
  'fz.freq': 'Order frequency', 'fz.freq1': 'One-off', 'fz.freq2': 'Monthly', 'fz.freq3': 'By arrangement',
  'fz.note': 'Note', 'fz.send': 'Send order', 'fz.ok': 'Thank you! Your order has been received — we will email you an offer and pro-forma invoice within one working day.', 'fz.qtyErr': 'Enter a quantity for at least one product.'
});
Object.assign(window.SOFIA_I18N.ru, {
  'nav.b2b': 'Для бизнеса',
  'foot.cookies': 'Политика cookie', 'foot.withdraw': 'Отказ от покупки', 'foot.b2b': 'Для юр. лиц', 'foot.legal': 'Правовая информация',
  'lg.updated': 'Последнее обновление', 'lg.toc': 'Содержание', 'lg.more': 'Другая информация', 'lg.note': 'Это перевод. В случае расхождений преимущественную силу имеет версия на черногорском языке.',
  'ck.text': 'Мы используем только необходимое локальное хранилище (корзина и язык) — без отслеживающих cookie.', 'ck.ok': 'Понятно', 'ck.more': 'Подробнее',
  'co.agree1': 'Я прочитал(а) и принимаю', 'co.terms_l': 'Условия покупки', 'co.and': 'и', 'co.privacy_l': 'Политику конфиденциальности',
  'co.wd': 'Как потребитель вы вправе отказаться от покупки в течение 14 дней с момента получения товара.', 'co.b2b': 'Покупаете для компании? Закажите по счёту →', 'co.agreeErr': 'Необходимо принять условия покупки.',
  'form.privacy1': 'Отправляя запрос, вы соглашаетесь на обработку данных в соответствии с', 'form.privacy2': 'Политикой конфиденциальности',
  'wd.title': 'Онлайн-заявление об отказе', 'wd.order': 'Номер заказа', 'wd.date': 'Дата получения товара', 'wd.items': 'Товары, которые вы возвращаете', 'wd.account': 'Счёт для возврата (при оплате наличными)', 'wd.send': 'Отправить заявление об отказе', 'wd.ok': 'Заявление об отказе получено. Мы незамедлительно подтвердим его получение.',
  'fz.kicker': 'Для юридических лиц и ИП', 'fz.title': 'Заказ по счёту.', 'fz.lead': 'Магазины, аптеки, отели, рестораны, офисы и клининговые службы — отправьте заказ, и мы пришлём предложение и проформу-счёт. Оплата безналичным переводом, доставка в вашу компанию со счётом-фактурой.',
  'fz.cta': 'Заполнить заказ', 'fz.call': 'или позвоните',
  'fz.b1t': 'Оптовые цены', 'fz.b1d': 'Цены и скидки зависят от объёма и регулярности заказов.',
  'fz.b2t': 'Оплата по счёту', 'fz.b2d': 'Безналичный расчёт — предоплата по проформе или отсрочка для постоянных партнёров.',
  'fz.b3t': 'Доставка до двери', 'fz.b3d': 'Доставка по всей Черногории со счётом-фактурой и накладной.',
  'fz.b4t': 'Поддержка вашего бизнеса', 'fz.b4d': 'Промоматериалы, обучение персонала и регулярные поставки по договорённости.',
  'fz.how': 'Как это работает', 'fz.s1t': 'Отправьте заказ', 'fz.s1d': 'Выберите товары и количество в форме ниже.', 'fz.s2t': 'Получите предложение', 'fz.s2d': 'В течение одного рабочего дня мы пришлём предложение и проформу.', 'fz.s3t': 'Подтверждение и оплата', 'fz.s3d': 'Подтвердите предложение и оплатите проформу.', 'fz.s4t': 'Доставка со счётом', 'fz.s4d': 'Доставляем товар по вашему адресу вместе со счётом-фактурой.',
  'fz.formT': 'Заказ для юридических лиц', 'fz.sec1': 'Данные компании', 'fz.sec2': 'Товары и количество', 'fz.sec3': 'Оплата и доставка',
  'fz.company': 'Название компании', 'fz.pib': 'ИНН (PIB)', 'fz.pdv': 'Номер НДС (необязательно)', 'fz.address': 'Юридический адрес', 'fz.person': 'Контактное лицо', 'fz.sector': 'Вид деятельности', 'fz.deliv': 'Адрес доставки (если другой)',
  'fz.sec.retail': 'Розница / магазин', 'fz.sec.pharm': 'Аптека', 'fz.sec.hotel': 'Отель / апартаменты', 'fz.sec.horeca': 'Ресторан / кафе', 'fz.sec.office': 'Офис / компания', 'fz.sec.clean': 'Клининговая служба', 'fz.sec.other': 'Другое',
  'fz.pcs': 'шт.', 'fz.totalPcs': 'Всего штук', 'fz.priceNote': 'Цены для бизнеса указываются в предложении и зависят от объёма.',
  'fz.pay': 'Способ оплаты', 'fz.pay1': 'Предоплата по проформе', 'fz.pay2': 'Отсрочка платежа (постоянные партнёры)',
  'fz.freq': 'Регулярность заказов', 'fz.freq1': 'Разово', 'fz.freq2': 'Ежемесячно', 'fz.freq3': 'По договорённости',
  'fz.note': 'Комментарий', 'fz.send': 'Отправить заказ', 'fz.ok': 'Спасибо! Заказ получен — предложение и проформу мы отправим на ваш email в течение одного рабочего дня.', 'fz.qtyErr': 'Укажите количество хотя бы для одного товара.'
});

/* ---------- "bez čega je" — periodni sistem ---------- */
window.SOFIA_FREE = [
  { sym: 'PO<sub>4</sub>', n: 15 }, { sym: 'C<sub>8</sub>H<sub>8</sub>O<sub>3</sub>', n: 99, small: true }, { sym: 'Cl<sub>2</sub>', n: 17 }, { sym: 'NaClO', n: 11 },
  { sym: 'DEHP', n: 27 }, { sym: 'VOC', n: 6 }, { sym: 'E1xx', n: 100 }, { sym: 'Parfum', n: 0, small: true }
];
Object.assign(window.SOFIA_I18N.me, {
  'ff.meter': 'sastojaka iz ove liste u SOFIA proizvodima', 'ff.meter0': 'Nula. Nijedan.', 'ff.hint': 'Pređite mišem ili dodirnite karticu za objašnjenje.',
  'ff.d1': 'Ne hrane alge — rijeke i more ostaju čisti.', 'ff.d2': 'Bez konzervansa koji mogu iritirati kožu.', 'ff.d3': 'Bez oštrog mirisa i isparenja koja peku oči.', 'ff.d4': 'Nježno prema rukama, tkaninama i površinama.',
  'ff.d5': 'Bez plastifikatora u formuli.', 'ff.d6': 'Vazduh u domu ostaje čist za disanje.', 'ff.d7': 'Bez sintetičkih boja — samo ono što čisti.', 'ff.d8': 'Blaga lavanda, bez sintetičkih parfema.'
});
Object.assign(window.SOFIA_I18N.en, {
  'ff.meter': 'ingredients from this list in SOFIA products', 'ff.meter0': 'Zero. None.', 'ff.hint': 'Hover or tap a card for the explanation.',
  'ff.d1': 'They do not feed algae — rivers and the sea stay clean.', 'ff.d2': 'No preservatives that can irritate skin.', 'ff.d3': 'No harsh smell or fumes that sting the eyes.', 'ff.d4': 'Gentle on hands, fabrics and surfaces.',
  'ff.d5': 'No plasticisers in the formula.', 'ff.d6': 'The air at home stays clean to breathe.', 'ff.d7': 'No synthetic dyes — only what cleans.', 'ff.d8': 'Soft lavender, no synthetic perfumes.'
});
Object.assign(window.SOFIA_I18N.ru, {
  'ff.meter': 'ингредиентов из этого списка в продукции SOFIA', 'ff.meter0': 'Ноль. Ни одного.', 'ff.hint': 'Наведите курсор или нажмите на карточку, чтобы узнать больше.',
  'ff.d1': 'Не питают водоросли — реки и море остаются чистыми.', 'ff.d2': 'Без консервантов, раздражающих кожу.', 'ff.d3': 'Без резкого запаха и испарений, щиплющих глаза.', 'ff.d4': 'Бережно к рукам, тканям и поверхностям.',
  'ff.d5': 'Без пластификаторов в формуле.', 'ff.d6': 'Воздух в доме остаётся чистым.', 'ff.d7': 'Без синтетических красителей — только то, что чистит.', 'ff.d8': 'Мягкая лаванда, без синтетических духов.'
});

/* ---------- upsell u korpi ---------- */
Object.assign(window.SOFIA_I18N.me, {
  'up.unlock': 'Besplatna dostava ✓', 'up.after': 'još {x} do besplatne', 'up.listT': 'Dopunite korpu', 'up.pairT': 'Često kupljeno zajedno',
  'up.comboT': 'Najbrži put do besplatne dostave', 'up.comboD': 'Dodajte ovo (+{x}) i ne plaćate dostavu od {s}.', 'up.addAll': 'Dodaj sve',
  'up.swapK': 'Pametnija kupovina', 'up.swapT': 'Imate {n} od 5 proizvoda iz seta', 'up.swapD': 'Za samo +{x} uzmite cijeli set i dobijate još {m} proizvoda.', 'up.swapBtn': 'Zamijeni za set'
});
Object.assign(window.SOFIA_I18N.en, {
  'up.unlock': 'Free delivery ✓', 'up.after': '{x} more for free delivery', 'up.listT': 'Complete your cart', 'up.pairT': 'Frequently bought together',
  'up.comboT': 'Fastest way to free delivery', 'up.comboD': 'Add these (+{x}) and skip the {s} delivery fee.', 'up.addAll': 'Add all',
  'up.swapK': 'Smarter buy', 'up.swapT': 'You have {n} of the 5 set products', 'up.swapD': 'For just +{x} get the whole set and {m} more products.', 'up.swapBtn': 'Switch to the set'
});
Object.assign(window.SOFIA_I18N.ru, {
  'up.unlock': 'Бесплатная доставка ✓', 'up.after': 'ещё {x} до бесплатной', 'up.listT': 'Дополните корзину', 'up.pairT': 'Часто покупают вместе',
  'up.comboT': 'Быстрый путь к бесплатной доставке', 'up.comboD': 'Добавьте это (+{x}) и не платите {s} за доставку.', 'up.addAll': 'Добавить всё',
  'up.swapK': 'Выгоднее', 'up.swapT': 'У вас {n} из 5 товаров набора', 'up.swapD': 'Всего +{x} — и весь набор ваш, плюс ещё {m} товара.', 'up.swapBtn': 'Заменить на набор'
});

/* ---------- Iza scene: galerija proizvodnje (fotografije: Agrounik d.o.o.) ---------- */
window.SOFIA_BTS = [
  { img: 'assets/img/g-lab.webp', place: 'Šimanovci, RS', t: { me: 'Laboratorija', en: 'Laboratory', ru: 'Лаборатория' }, d: { me: 'Svaka formula nastaje u laboratoriji — mikrobiologija i biotehnologija prije svega.', en: 'Every formula starts in the lab — microbiology and biotechnology first.', ru: 'Каждая формула рождается в лаборатории — прежде всего микробиология и биотехнологии.' } },
  { img: 'assets/img/g-cjevovod.webp', place: 'Šimanovci, RS', t: { me: 'Zatvoreni sistem', en: 'Closed system', ru: 'Закрытая система' }, d: { me: 'Cjevovodi i ventili od nerđajućeg čelika — čisto od tanka do flaše.', en: 'Stainless-steel pipes and valves — clean from tank to bottle.', ru: 'Трубы и клапаны из нержавеющей стали — чистота от резервуара до бутылки.' } },
  { img: 'assets/img/g-tank.webp', place: 'Tank 07', t: { me: 'Tank „SOFIA“', en: 'The “SOFIA” tank', ru: 'Резервуар «SOFIA»' }, d: { me: 'Ovdje sazrijeva SOFIA — tank broj 7, namijenjen samo našoj liniji.', en: 'This is where SOFIA is made — tank no. 7, dedicated to our line.', ru: 'Здесь создаётся SOFIA — резервуар № 7, только для нашей линейки.' } },
  { img: 'assets/img/g-linija.webp', place: 'Šimanovci, RS', t: { me: 'Linija za punjenje', en: 'Filling line', ru: 'Линия розлива' }, d: { me: 'Automatizovano punjenje i zatvaranje — bez dodira ruke.', en: 'Automated filling and capping — untouched by hand.', ru: 'Автоматический розлив и укупорка — без касания рук.' } },
  { img: 'assets/img/g-skladiste.webp', place: 'Šimanovci, RS', t: { me: 'Skladište', en: 'Warehouse', ru: 'Склад' }, d: { me: 'Paletno skladište odakle roba kreće put Crne Gore.', en: 'The pallet warehouse where goods set off for Montenegro.', ru: 'Паллетный склад, откуда товар отправляется в Черногорию.' } },
  { img: 'assets/img/g-fabrika.webp', place: 'Šimanovci, RS', t: { me: 'Fabrika i logistika', en: 'Factory & logistics', ru: 'Завод и логистика' }, d: { me: 'Moderni proizvodni pogon i sopstveni vozni park.', en: 'A modern production plant with its own fleet.', ru: 'Современное производство и собственный автопарк.' } },
  { img: 'assets/img/g-sjediste.webp', place: 'Šimanovci, RS', t: { me: 'Sjedište proizvođača', en: 'Manufacturer HQ', ru: 'Штаб-квартира производителя' }, d: { me: 'Više od 20 godina istraživanja pod jednim krovom.', en: 'Over 20 years of research under one roof.', ru: 'Более 20 лет исследований под одной крышей.' } }
];
Object.assign(window.SOFIA_I18N.me, { 'set.n': '{n} proizvoda u setu', 'set.in': 'U setu', 'set.sep': 'Pojedinačno', 'set.you': 'Štedite', 'set.more': 'Još setova', 'badge.set': 'Ušteda', 'up.swapT2': 'Imate {n} od {m} proizvoda iz seta „{s}“', 'up.swapD2': 'Za samo +{x} uzmite cijeli set i dobijate još {k}.', 'up.swapD0': 'Isti proizvodi u setu koštaju {x} manje.', 'up.swapP': '{k} proizvoda', 'up.swapP1': 'jedan proizvod', 'bts.kicker': 'Iza scene', 'bts.title': 'Od laboratorije do vaše police.', 'bts.lead': 'Zavirite u proizvodnju SOFIA linije — tamo gdje nauka postaje čist dom.', 'bts.hint': 'Prevucite karticu ili kliknite poglavlje', 'bts.credit': 'Fotografije: Agrounik d.o.o., Šimanovci' });
Object.assign(window.SOFIA_I18N.en, { 'set.n': '{n} products in the set', 'set.in': 'In the set', 'set.sep': 'Bought separately', 'set.you': 'You save', 'set.more': 'More sets', 'badge.set': 'Save', 'up.swapT2': 'You have {n} of the {m} products in the “{s}” set', 'up.swapD2': 'For just +{x} get the whole set and {k} more.', 'up.swapD0': 'The same products cost {x} less as a set.', 'up.swapP': '{k} products', 'up.swapP1': 'one product', 'bts.kicker': 'Behind the scenes', 'bts.title': 'From the lab to your shelf.', 'bts.lead': 'Take a look inside SOFIA production — where science becomes a clean home.', 'bts.hint': 'Swipe the card or tap a chapter', 'bts.credit': 'Photos: Agrounik d.o.o., Šimanovci' });
Object.assign(window.SOFIA_I18N.ru, { 'set.n': 'Товаров в наборе: {n}', 'set.in': 'В наборе', 'set.sep': 'По отдельности', 'set.you': 'Экономия', 'set.more': 'Ещё наборы', 'badge.set': 'Выгода', 'up.swapT2': 'У вас {n} из {m} товаров набора «{s}»', 'up.swapD2': 'Всего +{x} — и весь набор ваш: ещё {k}.', 'up.swapD0': 'Те же товары в наборе стоят на {x} дешевле.', 'up.swapP': 'товаров: {k}', 'up.swapP1': 'один товар', 'bts.kicker': 'За кулисами', 'bts.title': 'Из лаборатории — на вашу полку.', 'bts.lead': 'Загляните на производство SOFIA — туда, где наука превращается в чистый дом.', 'bts.hint': 'Смахните карточку или выберите главу', 'bts.credit': 'Фото: Agrounik d.o.o., Шимановци' });

Object.assign(window.SOFIA_I18N.me, { 'form.fail': 'Poruka nije poslata — provjerite internet vezu i pokušajte ponovo, ili nas pozovite.', 'form.slow': 'Previše pokušaja za kratko vrijeme. Sačekajte nekoliko minuta pa pokušajte ponovo.', 'co.changed': 'Cijene ili dostava su upravo ažurirani — provjerite iznos pa potvrdite ponovo.', 'co.sending': 'Šaljemo porudžbinu…', 'shop.offline': 'Prodavnica se trenutno ažurira — porudžbine primamo za nekoliko minuta. Pozovite nas ako je hitno.', 'pause.msg': 'Online prodaja je trenutno pauzirana — porudžbine primamo uskoro. Hvala na strpljenju!', 'pause.toast': 'Prodaja je trenutno pauzirana.' });
Object.assign(window.SOFIA_I18N.en, { 'form.fail': 'Your message was not sent — check your connection and try again, or give us a call.', 'form.slow': 'Too many attempts in a short time. Please wait a few minutes and try again.', 'co.changed': 'Prices or delivery have just been updated — please check the total and confirm again.', 'co.sending': 'Sending your order…', 'shop.offline': 'The shop is being updated — we will be taking orders again in a few minutes. Call us if it is urgent.', 'pause.msg': 'Online sales are paused for now — we will be taking orders again soon. Thank you!', 'pause.toast': 'Sales are currently paused.' });
Object.assign(window.SOFIA_I18N.ru, { 'form.fail': 'Сообщение не отправлено — проверьте подключение и попробуйте ещё раз или позвоните нам.', 'form.slow': 'Слишком много попыток за короткое время. Подождите несколько минут и попробуйте снова.', 'co.changed': 'Цены или доставка только что обновились — проверьте сумму и подтвердите ещё раз.', 'co.sending': 'Отправляем заказ…', 'shop.offline': 'Магазин обновляется — через несколько минут снова принимаем заказы. Позвоните нам, если срочно.', 'pause.msg': 'Онлайн-продажи временно приостановлены — скоро снова принимаем заказы. Спасибо!', 'pause.toast': 'Продажи временно приостановлены.' });

window.SOFIA_SHOP.lowFrom = 10; // ispod ovoga sajt prikazuje „Još samo X kom“ (mijenja se u aplikaciji)
Object.assign(window.SOFIA_I18N.me, {
  'stock.hurry': 'Požurite — na stanju je još samo {n} kom', 'stock.max': 'Na stanju je {n} kom i svi su već u vašoj korpi.',
  'stock.only': 'Na stanju je još samo {n} kom.', 'stock.capped': 'Dodato {q} kom — toliko je još bilo na stanju.',
  'stock.cartMax': 'Maksimum — na stanju je {n} kom', 'stock.changed': 'Stanje se promijenilo dok ste birali — korpa je prilagođena.',
  'stock.cfK': 'Stanje se upravo promijenilo', 'stock.cfT': 'Neko vas je preduhitrio',
  'stock.cfD': 'Dok ste popunjavali porudžbinu, dio robe je upravo prodat drugom kupcu. Korpu smo prilagodili onome što je zaista na stanju — provjerite je i potvrdite ponovo.',
  'stock.cfLine': 'tražili ste {w}, dostupno je {h}', 'stock.cfGone': 'rasprodato — uklonjeno iz korpe', 'stock.cfOk': 'U redu, nastavljam', 'stock.cfCart': 'Pogledaj korpu'
});
Object.assign(window.SOFIA_I18N.en, {
  'stock.hurry': 'Hurry — only {n} left in stock', 'stock.max': 'We have {n} in stock and they are all in your cart.',
  'stock.only': 'Only {n} left in stock.', 'stock.capped': 'Added {q} — that is all we had left.',
  'stock.cartMax': 'Maximum — {n} in stock', 'stock.changed': 'Stock changed while you were shopping — your cart has been adjusted.',
  'stock.cfK': 'Stock just changed', 'stock.cfT': 'Someone got there first',
  'stock.cfD': 'While you were filling in your order, some items were just bought by another customer. We adjusted your cart to what is actually in stock — please check it and confirm again.',
  'stock.cfLine': 'you wanted {w}, {h} available', 'stock.cfGone': 'sold out — removed from cart', 'stock.cfOk': 'OK, continue', 'stock.cfCart': 'View cart'
});
Object.assign(window.SOFIA_I18N.ru, {
  'stock.low': 'Осталось всего {n} шт.', 'stock.hurry': 'Спешите — осталось всего {n} шт.', 'stock.max': 'В наличии {n} шт., и все они уже в вашей корзине.',
  'stock.only': 'В наличии осталось всего {n} шт.', 'stock.capped': 'Добавлено {q} шт. — больше в наличии нет.',
  'stock.cartMax': 'Максимум — в наличии {n} шт.', 'stock.changed': 'Пока вы выбирали, наличие изменилось — корзина обновлена.',
  'stock.cfK': 'Наличие только что изменилось', 'stock.cfT': 'Кто-то оказался быстрее',
  'stock.cfD': 'Пока вы оформляли заказ, часть товара купил другой покупатель. Мы привели корзину в соответствие с наличием — проверьте её и подтвердите заказ ещё раз.',
  'stock.cfLine': 'вы хотели {w}, доступно {h}', 'stock.cfGone': 'распродано — удалено из корзины', 'stock.cfOk': 'Хорошо, продолжить', 'stock.cfCart': 'Открыть корзину'
});

/* =========================================================
   KATALOG v2 — SOFIA pakovanja od 5 l + linija NERO SEPT
   Cijene iz cjenovnika klijenta (decembar 2026). Kod Nero Sept proizvoda
   'price' je novogodišnja akcijska cijena, a 'old' redovna.
   ========================================================= */
(function () {
  var P = window.SOFIA_PRODUCTS;
  var byId = function (id) { return P.filter(function (p) { return p.id === id; })[0]; };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var bigShort = {
    me: 'Ekonomično pakovanje od 5 l — za domaćinstva koja troše više, apartmane i ugostiteljske objekte.',
    en: 'Economy 5 l pack — for busy households, rental apartments and hospitality.',
    ru: 'Экономичная упаковка 5 л — для больших семей, апартаментов и заведений.'
  };
  var bigDesc = { me: ' Kanister od 5 l sa ručkom.', en: ' 5 l canister with handle.', ru: ' Канистра 5 л с ручкой.' };
  [['podovi', 'podovi-5l', 'podovi5l', 23.50, 24], ['staklo', 'staklo-5l', 'staklo5l', 22.20, 22],
   ['kupatilo', 'kupatilo-5l', 'kupatilo5l', 23.70, 26], ['sudovi-1l', 'sudovi-5l', 'sudovi5l', 19.30, 30]].forEach(function (r) {
    var b = clone(byId(r[0]));
    b.id = r[1]; b.img = 'assets/img/' + r[2] + '.webp'; b.size = '5 l'; b.price = r[3]; b.stock = r[4]; b.big = true; delete b.old; delete b.badge;
    b.short = clone(bigShort);
    ['me', 'en', 'ru'].forEach(function (l) { b.desc[l] += bigDesc[l]; });
    P.push(b);
  });
  var sept = {
    cat: 'nero', brand: 'nero', group: 'nerosept',
    name: { me: 'Nero Sept', en: 'Nero Sept', ru: 'Nero Sept' },
    short: { me: 'Biološki preparat za septičke jame — razgrađuje otpad, smanjuje mulj i uklanja neprijatne mirise.', en: 'Biological treatment for septic tanks — breaks down waste, reduces sludge and removes odours.', ru: 'Биопрепарат для септиков — разлагает отходы, уменьшает количество ила и устраняет запахи.' },
    desc: { me: 'Nero Sept je biološki preparat za tretman otpadnih voda iz septičkih jama i mješovitih otpadnih sistema. Aktivira prirodno razlaganje otpada: smanjuje količinu mulja, razgrađuje čvrste taloge, eliminiše amonijak i neprijatne mirise, poboljšava protok vode i olakšava pražnjenje. Održava biološku ravnotežu u jami i sprečava zapušenja i curenje. Bezbjedan je za ljude, životinje i životnu sredinu.', en: 'Nero Sept is a biological treatment for wastewater from septic tanks and mixed waste systems. It activates the natural breakdown of waste: reduces sludge, dissolves solid deposits, eliminates ammonia and unpleasant odours, improves water flow and makes emptying easier. It keeps the biological balance in the tank and prevents clogging and leaks. Safe for people, animals and the environment.', ru: 'Nero Sept — биологический препарат для очистки сточных вод септиков и смешанных систем. Он запускает естественное разложение отходов: уменьшает количество ила, растворяет твёрдые отложения, устраняет аммиак и неприятные запахи, улучшает проток воды и облегчает откачку. Поддерживает биологический баланс в септике, предотвращает засоры и протечки. Безопасен для людей, животных и окружающей среды.' },
    use: { me: 'Za septičke jame zapremine 8–10 m³. Zapuštena jama (početni tretman): sipajte 1000 ml, a naredna dva dana po 250 ml. Redovno održavanje: 250 ml na svakih 7–10 dana. Dobro promućkajte, sipajte u WC šolju i više puta pustite vodu iz kotlića. Lagune (stočarstvo, industrija): 1 l na 8–10 m³ vode. Čuvati na hladnom i tamnom mjestu, van domašaja djece. Rok upotrebe: 2 godine.', en: 'For septic tanks of 8–10 m³. Neglected tank (initial treatment): pour in 1000 ml, then 250 ml on each of the next two days. Regular maintenance: 250 ml every 7–10 days. Shake well, pour into the toilet bowl and flush several times. Lagoons (livestock, industry): 1 l per 8–10 m³ of water. Store in a cool, dark place, out of reach of children. Shelf life: 2 years.', ru: 'Для септиков объёмом 8–10 м³. Запущенный септик (первичная обработка): влейте 1000 мл, затем по 250 мл в следующие два дня. Регулярный уход: 250 мл каждые 7–10 дней. Хорошо взболтайте, вылейте в унитаз и несколько раз спустите воду. Лагуны (животноводство, промышленность): 1 л на 8–10 м³ воды. Хранить в прохладном тёмном месте, недоступном для детей. Срок годности: 2 года.' },
    comp: { me: 'Sadrži aerobne i anaerobne saprofitne bakterije koje razlažu proteine, celulozu, masti i ulja. Mikroorganizmi u preparatu proizvode enzime — proteaze, celulaze i lipaze — koji efikasno razgrađuju organski otpad iz septičkih jama i kanalizacionih sistema. Proizvođač: Agrounik d.o.o., Šimanovci.', en: 'Contains aerobic and anaerobic saprophytic bacteria that break down proteins, cellulose, fats and oils. The microorganisms produce enzymes — proteases, cellulases and lipases — that efficiently decompose organic waste from septic tanks and sewage systems. Manufacturer: Agrounik d.o.o., Šimanovci.', ru: 'Содержит аэробные и анаэробные сапрофитные бактерии, которые расщепляют белки, целлюлозу, жиры и масла. Микроорганизмы вырабатывают ферменты — протеазы, целлюлазы и липазы, — эффективно разлагающие органические отходы септиков и канализации. Производитель: Agrounik d.o.o., Шимановци.' }
  };
  var lipo = {
    cat: 'nero', brand: 'nero', group: 'nerolipo',
    name: { me: 'Nero Sept Lipo', en: 'Nero Sept Lipo', ru: 'Nero Sept Lipo' },
    short: { me: 'Specijalizovani dodatak za otpadne vode sa mastima i uljima — za kuhinje, restorane i ugostiteljske objekte.', en: 'A specialised additive for wastewater with fats and oils — for kitchens, restaurants and hospitality.', ru: 'Специальная добавка для сточных вод с жирами и маслами — для кухонь, ресторанов и заведений.' },
    desc: { me: 'Nero Sept Lipo je biološki preparat obogaćen enzimima za razgradnju masti, ulja i ostataka hrane u mješovitim otpadnim vodama. Namijenjen je sistemima u kojima se kuhinjski, restoranski i fekalni otpad sliva u zajedničku septičku jamu ili taložnik. Razlaže organske naslage, sprečava stvaranje masnih čepova, uklanja neprijatne mirise i štiti sistem od zapušenja. Koristi se kao dodatak osnovnom preparatu Nero Sept.', en: 'Nero Sept Lipo is a biological treatment enriched with enzymes that break down fats, oils and food residue in mixed wastewater. It is made for systems where kitchen, restaurant and sewage waste share one septic tank or grease trap. It dissolves organic build-up, prevents grease plugs, removes odours and protects the system from clogging. Used as an add-on to the base product Nero Sept.', ru: 'Nero Sept Lipo — биопрепарат, обогащённый ферментами для расщепления жиров, масел и остатков пищи в смешанных сточных водах. Предназначен для систем, где кухонные, ресторанные и фекальные стоки попадают в общий септик или отстойник. Разлагает органические отложения, предотвращает жировые пробки, устраняет запахи и защищает систему от засоров. Применяется как дополнение к основному препарату Nero Sept.' },
    use: { me: 'Početni tretman: 1000 ml na 10 m³ zapremine jame — rastvorite u mlakoj vodi i sipajte direktno u sistem. Redovno održavanje: 250 ml jednom nedjeljno; u restoranima i objektima sa većim opterećenjem do dva puta nedjeljno. Ne koristiti sa jakim hemikalijama (soda, varikina, jaka sredstva za odmašćivanje) neposredno prije ili poslije tretmana. Čuvati na suvom, hladnom i tamnom mjestu, van domašaja djece. Rok upotrebe: 2 godine.', en: 'Initial treatment: 1000 ml per 10 m³ of tank volume — dissolve in lukewarm water and pour directly into the system. Regular maintenance: 250 ml once a week; in restaurants and high-load sites up to twice a week. Do not use with strong chemicals (caustic soda, bleach, heavy degreasers) right before or after treatment. Store in a dry, cool, dark place, out of reach of children. Shelf life: 2 years.', ru: 'Первичная обработка: 1000 мл на 10 м³ объёма септика — растворите в тёплой воде и влейте прямо в систему. Регулярный уход: 250 мл раз в неделю; в ресторанах и объектах с высокой нагрузкой — до двух раз в неделю. Не применять вместе с сильной химией (каустическая сода, хлорка, сильные обезжириватели) непосредственно до или после обработки. Хранить в сухом, прохладном, тёмном месте, недоступном для детей. Срок годности: 2 года.' },
    comp: { me: 'Kombinacija bakterija i enzima — lipaze, proteaze i amilaze — koji razlažu masti, ulja i organske naslage i povećavaju efikasnost osnovnog tretmana otpadnih voda. Uz Nero Sept Lipo proizvođač preporučuje SOFIA prirodna sredstva za posuđe, kuhinju, kupatilo i podove. Proizvođač: Agrounik d.o.o., Šimanovci.', en: 'A combination of bacteria and enzymes — lipases, proteases and amylases — that break down fats, oils and organic build-up and boost the base wastewater treatment. Alongside Nero Sept Lipo the manufacturer recommends SOFIA natural cleaners for dishes, kitchen, bathroom and floors. Manufacturer: Agrounik d.o.o., Šimanovci.', ru: 'Комбинация бактерий и ферментов — липаз, протеаз и амилаз, — которые расщепляют жиры, масла и органические отложения и повышают эффективность основной обработки стоков. Вместе с Nero Sept Lipo производитель рекомендует натуральные средства SOFIA для посуды, кухни, ванной и полов. Производитель: Agrounik d.o.o., Шимановци.' }
  };
  [[sept, 'nerosept-1l', 'nerosept1l', '1 l', 18.79, 22.75, 36], [sept, 'nerosept-5l', 'nerosept5l', '5 l', 82.23, 96.75, 12],
   [lipo, 'nerolipo-1l', 'nerolipo1l', '1 l', 20.00, 24.00, 28], [lipo, 'nerolipo-5l', 'nerolipo5l', '5 l', 79.79, 93.79, 9]].forEach(function (r) {
    var p = clone(r[0]);
    p.id = r[1]; p.img = 'assets/img/' + r[2] + '.webp'; p.size = r[3]; p.price = r[4]; p.old = r[5]; p.stock = r[6]; if (r[3] === '5 l') p.big = true;
    P.push(p);
  });
  window.SOFIA_SHOP.catalogV = 3;
  window.SOFIA_CATALOG = clone(P);   // netaknuta kopija kataloga (aplikacija iz nje dopunjava svoju bazu)
})();
Object.assign(window.SOFIA_I18N.me, {
  'room.nero': 'Nero Sept', 'badge.big': 'Veliko pakovanje', 'badge.sale': 'Akcija', 'p.pack': 'Pakovanje', 'p.perl': '{x} po litru', 'p.comp': 'Sastav i djelovanje',
  'ring.nero': 'BIOLOŠKI • ENZIMI • BEZ MIRISA • BEZBJEDNO • ',
  'shop.sepK': 'Posebna linija', 'shop.sepT': 'Nero Sept — biološka njega septičkih jama', 'shop.sepD': 'Korisne bakterije i enzimi koji razgrađuju otpad, smanjuju mulj i uklanjaju neprijatne mirise.',
  'nero.kicker': 'Nova linija · Nero Sept', 'nero.title': 'Čistoća i tamo gdje je ne vidite.',
  'nero.lead': 'Nero Sept je biološki preparat sa korisnim bakterijama i enzimima koji razgrađuje otpad u septičkim jamama — bez agresivne hemije.',
  'nero.b1': 'Manje mulja i lakše pražnjenje', 'nero.b2': 'Bez neprijatnih mirisa', 'nero.b3': 'Sprečava zapušenja i curenje', 'nero.b4': 'Bezbjedno za ljude, životinje i okolinu',
  'nero.doseK': 'Doziranje za jamu od 8–10 m³', 'nero.d1t': 'Početni tretman', 'nero.d1a': '1000 ml', 'nero.d1b': 'prvi dan', 'nero.d1c': '250 ml', 'nero.d1d': 'naredna dva dana',
  'nero.d2t': 'Redovno održavanje', 'nero.d2a': '250 ml', 'nero.d2b': 'na svakih 7–10 dana',
  'nero.note': 'Uz Nero Sept proizvođač preporučuje SOFIA prirodna sredstva. Jaku hemiju (soda, varikina) ne koristiti neposredno prije ili poslije tretmana.',
  'nero.cta': 'Pogledaj Nero Sept liniju', 'nero.tagA': 'Za domaćinstva', 'nero.tagB': 'Za ugostiteljstvo', 'nero.save': 'Ušteda {x}'
});
Object.assign(window.SOFIA_I18N.en, {
  'room.nero': 'Nero Sept', 'badge.big': 'Value size', 'badge.sale': 'Sale', 'p.pack': 'Size', 'p.perl': '{x} per litre', 'p.comp': 'Composition & action',
  'ring.nero': 'BIOLOGICAL • ENZYMES • NO ODOUR • SAFE • ',
  'shop.sepK': 'A separate line', 'shop.sepT': 'Nero Sept — biological care for septic tanks', 'shop.sepD': 'Beneficial bacteria and enzymes that break down waste, reduce sludge and remove odours.',
  'nero.kicker': 'New line · Nero Sept', 'nero.title': 'Clean where you can’t see it, too.',
  'nero.lead': 'Nero Sept is a biological treatment with beneficial bacteria and enzymes that breaks down waste in septic tanks — without aggressive chemicals.',
  'nero.b1': 'Less sludge, easier emptying', 'nero.b2': 'No unpleasant odours', 'nero.b3': 'Prevents clogging and leaks', 'nero.b4': 'Safe for people, animals and the environment',
  'nero.doseK': 'Dosage for an 8–10 m³ tank', 'nero.d1t': 'Initial treatment', 'nero.d1a': '1000 ml', 'nero.d1b': 'on day one', 'nero.d1c': '250 ml', 'nero.d1d': 'on the next two days',
  'nero.d2t': 'Regular maintenance', 'nero.d2a': '250 ml', 'nero.d2b': 'every 7–10 days',
  'nero.note': 'The manufacturer recommends SOFIA natural cleaners alongside Nero Sept. Do not use strong chemicals (caustic soda, bleach) right before or after treatment.',
  'nero.cta': 'See the Nero Sept line', 'nero.tagA': 'For households', 'nero.tagB': 'For hospitality', 'nero.save': 'Save {x}'
});
Object.assign(window.SOFIA_I18N.ru, {
  'room.nero': 'Nero Sept', 'badge.big': 'Большая упаковка', 'badge.sale': 'Акция', 'p.pack': 'Объём', 'p.perl': '{x} за литр', 'p.comp': 'Состав и действие',
  'ring.nero': 'БИОПРЕПАРАТ • ФЕРМЕНТЫ • БЕЗ ЗАПАХА • БЕЗОПАСНО • ',
  'shop.sepK': 'Отдельная линейка', 'shop.sepT': 'Nero Sept — биологический уход за септиком', 'shop.sepD': 'Полезные бактерии и ферменты, которые разлагают отходы, уменьшают количество ила и устраняют запахи.',
  'nero.kicker': 'Новая линейка · Nero Sept', 'nero.title': 'Чистота и там, где её не видно.',
  'nero.lead': 'Nero Sept — биопрепарат с полезными бактериями и ферментами, который разлагает отходы в септике без агрессивной химии.',
  'nero.b1': 'Меньше ила, проще откачка', 'nero.b2': 'Без неприятных запахов', 'nero.b3': 'Предотвращает засоры и протечки', 'nero.b4': 'Безопасно для людей, животных и природы',
  'nero.doseK': 'Дозировка для септика 8–10 м³', 'nero.d1t': 'Первичная обработка', 'nero.d1a': '1000 мл', 'nero.d1b': 'в первый день', 'nero.d1c': '250 мл', 'nero.d1d': 'в следующие два дня',
  'nero.d2t': 'Регулярный уход', 'nero.d2a': '250 мл', 'nero.d2b': 'каждые 7–10 дней',
  'nero.note': 'Вместе с Nero Sept производитель рекомендует натуральные средства SOFIA. Сильную химию (каустическая сода, хлорка) не применять непосредственно до или после обработки.',
  'nero.cta': 'Смотреть линейку Nero Sept', 'nero.tagA': 'Для дома', 'nero.tagB': 'Для заведений', 'nero.save': 'Экономия {x}'
});

/* Podešavanja iz aplikacije → sajt (dostava, kontakt, firma, traka obavještenja, pauza prodaje) */
window.SOFIA_APPLY_SETTINGS = function (s) {
  ['shippingPrice', 'freeShippingFrom', 'phone', 'email', 'instagram', 'facebook', 'tiktok'].forEach(function (k) {
    if (s[k] !== undefined && s[k] !== '') window.SOFIA_SHOP[k] = s[k];
  });
  if (s.company) Object.assign(window.SOFIA_SHOP.company, s.company);
  window.SOFIA_SHOP.paused = !!s.paused;
  if (s.siteLowFrom !== undefined) window.SOFIA_SHOP.lowFrom = +s.siteLowFrom || 0;
  ['me', 'en', 'ru'].forEach(function (l) {
    var T = window.SOFIA_I18N[l];
    if (s.bar && s.bar[l]) s.bar[l].forEach(function (txt, i) { if (txt) T['bar.' + (i + 1)] = txt; });
    if (s.hours && s.hours[l]) T['c.hoursv'] = s.hours[l];
    if (s.pauseMsg && s.pauseMsg[l]) T['pause.msg'] = s.pauseMsg[l];
  });
};

/* =========================================================
   PODACI IZ ADMIN APLIKACIJE (/app)
   Aplikacija čuva proizvode i podešavanja pod ključem 'sofia_db'.
   Na serveru (window.SOFIA_ENV.api) iste podatke daje baza: api/?a=boot → window.SOFIA_BOOT.
   ========================================================= */
(function () {
  var db = null;
  var ENV = window.SOFIA_ENV || {};
  if (ENV.api) {
    // SERVER (Hostinger): proizvodi, cijene, stanje i podešavanja dolaze iz baze kroz api/?a=boot
    db = window.SOFIA_BOOT || null;
    if (!db) { window.SOFIA_SHOP.paused = true; window.SOFIA_SHOP.offline = true; window.SOFIA_PRODUCTS.forEach(function (p) { p.stock = 0; }); ['me', 'en', 'ru'].forEach(function (l) { var T = window.SOFIA_I18N[l]; T['pause.msg'] = T['shop.offline']; T['pause.toast'] = T['shop.offline']; }); return; }
    db.catalogV = window.SOFIA_SHOP.catalogV;
  } else {
    try { db = JSON.parse(localStorage.getItem('sofia_db') || 'null'); } catch (e) {}
  }
  if (!db) return;
  window.SOFIA_DB = db;
  // dopuna baze novim katalogom (v2: pakovanja od 5 l, Nero Sept, nove fotografije) — jednom, bez diranja cijena i stanja
  if (Array.isArray(db.products) && (db.catalogV || 1) < window.SOFIA_SHOP.catalogV) {
    var have = {}; db.products.forEach(function (p) { have[p.id] = p; });
    if ((db.catalogV || 1) < 2) window.SOFIA_CATALOG.forEach(function (c, i) {
      var p = have[c.id];
      if (!p) { p = JSON.parse(JSON.stringify(c)); p.cost = +(c.price * (c.brand === 'nero' ? 0.62 : 0.5)).toFixed(2); p.min = null; p.active = true; p.order = 100 + i; db.products.push(p); return; }
      if (/^assets\/img\/[a-z0-9]+\.webp$/.test(p.img || '') && p.img !== c.img) p.img = c.img;   // nije mijenjana u aplikaciji → nova fotografija
      if (c.group && !p.group) p.group = c.group;
      if (p.id === 'podovi' && p.size === '900 ml') p.size = '950 ml';
      if (p.id === 'set') ['me', 'en', 'ru'].forEach(function (l) { if (p.desc && p.desc[l]) p.desc[l] = p.desc[l].replace('900 ml', '950 ml').replace('900 мл', '950 мл'); });
    });
    // v3: setovi se sastavljaju u aplikaciji — postojeći set dobija spisak proizvoda i stanje iz njih
    db.products.forEach(function (p) {
      if (p.cat !== 'set' || (Array.isArray(p.items) && p.items.length)) return;
      var c = window.SOFIA_CATALOG.filter(function (x) { return x.id === p.id; })[0];
      p.items = c && c.items ? JSON.parse(JSON.stringify(c.items)).filter(function (i) { return have[i.id]; }) : [];
      p.stockMode = p.items.length ? 'items' : 'own'; p.feat = !!(c && c.feat);
    });
    db.catalogV = window.SOFIA_SHOP.catalogV;
    try { localStorage.setItem('sofia_db', JSON.stringify(db)); } catch (e) {}
  }
  // proizvodi sakriveni sa sajta koji ulaze u neki set — potrebni samo za prikaz sastava seta
  window.SOFIA_PARTS = {};
  (ENV.api ? (db.parts || []) : (db.products || []).filter(function (p) { return p.active === false; })).forEach(function (p) { window.SOFIA_PARTS[p.id] = p; });
  if (ENV.api && Array.isArray(db.products)) {
    window.SOFIA_PRODUCTS = db.products.filter(function (p) { return p.active !== false; });
  } else if (Array.isArray(db.products) && db.products.length) {
    window.SOFIA_PRODUCTS = db.products.filter(function (p) { return p.active !== false; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  }
  window.SOFIA_APPLY_SETTINGS(db.settings || {});
})();
