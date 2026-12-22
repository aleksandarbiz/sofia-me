/* SOFIA Crna Gora — pravne stranice (ME / EN / RU)
   Pravni osnov: Zakon o zaštiti potrošača („Sl. list CG“, br. 12/26),
   Zakon o zaštiti podataka o ličnosti („Sl. list CG“, br. 79/08, 70/09, 44/12, 22/17, 77/24).
   Oznake {{...}} se popunjavaju iz SOFIA_SHOP.company / SOFIA_SHOP (data.js).
   Mjerodavna je verzija na crnogorskom jeziku. */

window.SOFIA_LEGAL = {

/* =====================================================================
   DOSTAVA I PLAĆANJE
   ===================================================================== */
'dostava-i-placanje': {
  me: {
    kicker: 'Informacije', title: 'Dostava i plaćanje',
    lead: 'Kako, kada i po kojoj cijeni SOFIA proizvodi stižu do vas — i kako ih plaćate.',
    sections: [
      { h: 'Područje dostave', html: `<p>Isporučujemo na teritoriji cijele Crne Gore, na adresu koju navedete u porudžbini. Dostavu obavlja kurirska služba{{courier}}.</p>` },
      { h: 'Rok isporuke', html: `<p>Porudžbine obrađujemo radnim danima. Uobičajeni rok isporuke je <b>1–3 radna dana</b> od potvrde porudžbine. U periodu praznika i za udaljenija mjesta rok može biti nešto duži.</p>
        <p>U svakom slučaju, robu isporučujemo najkasnije u roku od 30 dana od zaključenja ugovora, u skladu sa članom 88 Zakona o zaštiti potrošača. Ako iz bilo kog razloga ne možemo da ispoštujemo rok, obavijestićemo vas pisanim putem bez odlaganja, a vi zadržavate sva prava propisana zakonom, uključujući raskid ugovora i povraćaj uplaćenog iznosa.</p>` },
      { h: 'Cijena dostave', html: `<div class="lg-table"><div><span>Vrijednost porudžbine</span><span>Cijena dostave</span></div><div><span>do {{free}}</span><b>{{ship}}</b></div><div><span>{{free}} i više</span><b>Besplatno</b></div></div>
        <p>Cijena dostave je jasno prikazana u korpi i na stranici za završetak porudžbine, prije nego što potvrdite kupovinu.</p>` },
      { h: 'Preuzimanje pošiljke', html: `<p>Prilikom preuzimanja provjerite da paket nije vidno oštećen. Ako jeste, sa kurirom sačinite zapisnik o oštećenju ili odbijte prijem i odmah nas kontaktirajte — poslaćemo vam novu pošiljku bez dodatnih troškova.</p>
        <p>Rizik slučajne propasti ili oštećenja robe prelazi na vas u trenutku kada je roba predata vama ili licu koje ste odredili, a koje nije prevoznik (član 89 Zakona o zaštiti potrošača).</p>
        <p>Ako kurir ne uspije da vas pronađe, kontaktiraće vas radi novog termina. Ako se pošiljka vrati nama, javićemo vam se radi ponovnog slanja.</p>` },
      { h: 'Načini plaćanja', html: `<ul><li><b>Plaćanje pouzećem</b> — gotovinom kuriru prilikom preuzimanja paketa.</li><li><b>Platna kartica</b> — uskoro dostupno.</li><li><b>Za pravna lica i preduzetnike</b> — virmanski, na osnovu predračuna ili fakture. Pogledajte stranicu <a href="#za-firme" data-go="za-firme">Za firme</a>.</li></ul>
        <p>Sve cijene su izražene u eurima (€) i sadrže PDV. Nema skrivenih troškova — iznos koji vidite prilikom potvrde porudžbine je iznos koji plaćate.</p>` },
      { h: 'Račun i potvrda porudžbine', html: `<p>Uz svaku pošiljku dobijate fiskalni račun. Potvrdu porudžbine sa podacima o proizvodima, cijeni, dostavi i vašim pravima šaljemo vam na trajnom nosaču podataka (email ili SMS) najkasnije u trenutku isporuke, u skladu sa članom 109 Zakona o zaštiti potrošača.</p>` },
      { h: 'Imate pitanje?', html: `<p>Pozovite nas na {{phone}} ili pišite na {{email}}. Odgovaramo istog radnog dana.</p>` }
    ]
  },
  en: {
    kicker: 'Information', title: 'Delivery & payment',
    lead: 'How, when and at what cost SOFIA products reach you — and how you pay for them.',
    sections: [
      { h: 'Delivery area', html: `<p>We deliver anywhere in Montenegro, to the address you provide in your order. Deliveries are made by the courier service{{courier}}.</p>` },
      { h: 'Delivery time', html: `<p>Orders are processed on working days. Delivery usually takes <b>1–3 working days</b> from order confirmation. During holidays and for remote locations it may take slightly longer.</p>
        <p>In any case, we deliver no later than 30 days from the conclusion of the contract, in line with Article 88 of the Consumer Protection Act. If for any reason we cannot meet the deadline, we will notify you in writing without delay, and you keep all your statutory rights, including termination of the contract and a refund of any amount paid.</p>` },
      { h: 'Delivery cost', html: `<div class="lg-table"><div><span>Order value</span><span>Delivery cost</span></div><div><span>under {{free}}</span><b>{{ship}}</b></div><div><span>{{free}} or more</span><b>Free</b></div></div>
        <p>The delivery cost is clearly shown in the cart and on the checkout page before you confirm your purchase.</p>` },
      { h: 'Receiving your parcel', html: `<p>When receiving the parcel, check that it is not visibly damaged. If it is, make a damage report with the courier or refuse delivery and contact us immediately — we will send a new parcel at no extra cost.</p>
        <p>The risk of accidental loss or damage passes to you when the goods are handed to you or to a person you designated who is not the carrier (Article 89 of the Consumer Protection Act).</p>
        <p>If the courier cannot reach you, they will contact you to arrange a new time. If the parcel is returned to us, we will contact you to resend it.</p>` },
      { h: 'Payment methods', html: `<ul><li><b>Cash on delivery</b> — pay the courier in cash when you receive the parcel.</li><li><b>Payment card</b> — coming soon.</li><li><b>Companies and sole traders</b> — bank transfer based on a pro-forma invoice or invoice. See the <a href="#za-firme" data-go="za-firme">For business</a> page.</li></ul>
        <p>All prices are in euros (€) and include VAT. There are no hidden costs — the amount you see when confirming your order is the amount you pay.</p>` },
      { h: 'Receipt and order confirmation', html: `<p>Every parcel comes with a fiscal receipt. We send you an order confirmation with details of the products, price, delivery and your rights on a durable medium (email or SMS) no later than at delivery, in line with Article 109 of the Consumer Protection Act.</p>` },
      { h: 'Questions?', html: `<p>Call us on {{phone}} or write to {{email}}. We reply the same working day.</p>` }
    ]
  },
  ru: {
    kicker: 'Информация', title: 'Доставка и оплата',
    lead: 'Как, когда и за какую стоимость продукция SOFIA приходит к вам — и как её оплатить.',
    sections: [
      { h: 'Зона доставки', html: `<p>Мы доставляем по всей территории Черногории, по адресу, указанному в заказе. Доставку осуществляет курьерская служба{{courier}}.</p>` },
      { h: 'Сроки доставки', html: `<p>Заказы обрабатываются в рабочие дни. Обычный срок доставки — <b>1–3 рабочих дня</b> с момента подтверждения заказа. В праздничные дни и в отдалённые места срок может быть немного больше.</p>
        <p>В любом случае мы доставляем товар не позднее 30 дней с момента заключения договора в соответствии со статьёй 88 Закона о защите прав потребителей. Если по какой-либо причине мы не можем соблюсти срок, мы незамедлительно уведомим вас в письменной форме, а за вами сохраняются все права, предусмотренные законом, включая расторжение договора и возврат уплаченной суммы.</p>` },
      { h: 'Стоимость доставки', html: `<div class="lg-table"><div><span>Сумма заказа</span><span>Стоимость доставки</span></div><div><span>до {{free}}</span><b>{{ship}}</b></div><div><span>от {{free}}</span><b>Бесплатно</b></div></div>
        <p>Стоимость доставки чётко указана в корзине и на странице оформления заказа до подтверждения покупки.</p>` },
      { h: 'Получение посылки', html: `<p>При получении проверьте, что посылка не имеет видимых повреждений. Если она повреждена, составьте с курьером акт о повреждении или откажитесь от получения и сразу свяжитесь с нами — мы отправим новую посылку без дополнительных затрат.</p>
        <p>Риск случайной гибели или повреждения товара переходит к вам в момент передачи товара вам или указанному вами лицу, не являющемуся перевозчиком (статья 89 Закона о защите прав потребителей).</p>
        <p>Если курьер не сможет вас застать, он свяжется с вами для согласования нового времени. Если посылка вернётся к нам, мы свяжемся с вами для повторной отправки.</p>` },
      { h: 'Способы оплаты', html: `<ul><li><b>Оплата при получении</b> — наличными курьеру.</li><li><b>Банковская карта</b> — скоро.</li><li><b>Для юридических лиц и ИП</b> — безналичный расчёт на основании проформы-счёта или счёта-фактуры. См. страницу <a href="#za-firme" data-go="za-firme">Для бизнеса</a>.</li></ul>
        <p>Все цены указаны в евро (€) и включают НДС. Скрытых платежей нет — сумма, которую вы видите при подтверждении заказа, и есть сумма к оплате.</p>` },
      { h: 'Чек и подтверждение заказа', html: `<p>К каждой посылке прилагается фискальный чек. Подтверждение заказа с данными о товарах, цене, доставке и ваших правах мы отправляем на долговременном носителе (email или SMS) не позднее момента доставки в соответствии со статьёй 109 Закона о защите прав потребителей.</p>` },
      { h: 'Есть вопросы?', html: `<p>Позвоните нам по номеру {{phone}} или напишите на {{email}}. Мы отвечаем в тот же рабочий день.</p>` }
    ]
  }
},

/* =====================================================================
   USLOVI KUPOVINE
   ===================================================================== */
'uslovi-kupovine': {
  me: {
    kicker: 'Pravne informacije', title: 'Uslovi kupovine',
    lead: 'Opšti uslovi prodaje na daljinu putem internet prodavnice sofia.me. Molimo vas da ih pročitate prije nego što pošaljete porudžbinu.',
    sections: [
      { h: 'Podaci o prodavcu', html: `{{sellerCard}}
        <p>Adresa za prijem prigovora i povraćaj robe je adresa sjedišta prodavca. Prodavac je zvanični distributer SOFIA proizvoda za Crnu Goru. Proizvođač proizvoda je Biounik d.o.o., Krnješevačka bb, 22310 Šimanovci, Srbija.</p>` },
      { h: 'Primjena uslova', html: `<p>Ovi uslovi uređuju prodaju robe na daljinu putem internet stranice sofia.me između prodavca i kupca. Na odnose sa potrošačima primjenjuje se Zakon o zaštiti potrošača („Službeni list Crne Gore“, br. 12/26) i drugi propisi Crne Gore.</p>
        <p>Slanjem porudžbine kupac potvrđuje da je upoznat sa ovim uslovima i da ih prihvata. Prodavac može izmijeniti uslove, a na svaku porudžbinu primjenjuju se uslovi koji su važili u trenutku njenog slanja.</p>` },
      { h: 'Proizvodi i cijene', html: `<p>Osnovne karakteristike, zapremina i cijena svakog proizvoda navedeni su na stranici proizvoda. Fotografije su ilustrativne i boja ili izgled ambalaže mogu neznatno odstupati.</p>
        <p>Sve cijene su izražene u eurima i sadrže PDV. Cijena dostave prikazuje se posebno, prije potvrde porudžbine. Mjerodavna je cijena važeća u trenutku slanja porudžbine. Ako je cijena očigledno pogrešno istaknuta, kontaktiraćemo vas prije isporuke, a vi možete odustati od porudžbine bez ikakvih troškova.</p>` },
      { h: 'Porudžbina i zaključenje ugovora', html: `<ol><li>Izaberite proizvode i dodajte ih u korpu.</li><li>Unesite podatke za dostavu i izaberite način plaćanja.</li><li>Provjerite pregled porudžbine i potvrdite je klikom na dugme <b>„Potvrdi porudžbinu“</b>, čime prihvatate obavezu plaćanja.</li></ol>
        <p>Ugovor je zaključen kada prodavac potvrdi porudžbinu (emailom, SMS-om ili telefonom). Potvrdu sa bitnim elementima ugovora dobijate na trajnom nosaču podataka najkasnije u trenutku isporuke (član 109 Zakona o zaštiti potrošača).</p>
        <p>Prodavac može odbiti porudžbinu ako proizvod nije dostupan ili ako su podaci za dostavu nepotpuni ili netačni. O tome vas obavještavamo bez odlaganja, a eventualno uplaćeni iznos vraćamo u cjelosti.</p>` },
      { h: 'Isporuka i plaćanje', html: `<p>Način, rok i cijena isporuke, kao i načini plaćanja, opisani su na stranici <a href="#dostava-i-placanje" data-go="dostava-i-placanje">Dostava i plaćanje</a>. Robu isporučujemo najkasnije u roku od 30 dana od zaključenja ugovora (član 88 Zakona o zaštiti potrošača).</p>` },
      { h: 'Pravo na odustanak (jednostrani raskid ugovora)', id: 'odustanak', html: `<div class="lg-callout"><b>14 dana</b><span>Kao potrošač imate pravo da u roku od 14 dana, bez navođenja razloga, jednostrano raskinete ugovor zaključen na daljinu (član 110 Zakona o zaštiti potrošača).</span></div>
        <p><b>Kada počinje rok.</b> Rok počinje da teče od dana kada je roba predata vama ili licu koje ste odredili, a koje nije prevoznik. Ako ste jednom porudžbinom naručili više proizvoda koji se isporučuju odvojeno, rok teče od dana predaje posljednjeg proizvoda.</p>
        <p><b>Kako odustajete.</b> Prije isteka roka pošaljite nam jasnu izjavu o odustanku — putem obrasca na ovoj stranici, emailom na {{email}} ili poštom na adresu prodavca. Možete koristiti i obrazac ispod, ali to nije obavezno (član 112). Prijem izjave potvrđujemo bez odlaganja.</p>
        <p><b>Vraćanje robe.</b> Robu vratite bez odlaganja, a najkasnije u roku od 14 dana od dana slanja izjave, na adresu prodavca (član 115). Rok je ispoštovan ako robu pošaljete prije njegovog isteka. Direktne troškove vraćanja robe snosite vi (član 116).</p>
        <p><b>Povraćaj novca.</b> Sve što ste platili, uključujući troškove standardne dostave, vraćamo bez odlaganja, a najkasnije u roku od 14 dana od prijema vaše izjave (član 114). Povraćaj vršimo istim sredstvom plaćanja, a za plaćanje pouzećem — uplatom na tekući račun koji navedete. Povraćaj možemo zadržati dok ne primimo robu ili dokaz da je roba poslata.</p>
        <p><b>Umanjena vrijednost.</b> Odgovarate za umanjenje vrijednosti robe nastalo rukovanjem koje nije neophodno da se utvrde priroda i karakteristike proizvoda — na primjer, ako je proizvod otvoren i djelimično potrošen (član 116 stav 3).</p>` },
      { h: 'Obrazac za odustanak od ugovora', id: 'obrazac', html: `{{wdTemplate}}
        <p>Izjavu možete poslati i online, putem obrasca ispod:</p>{{withdrawForm}}` },
      { h: 'Saobraznost robe i reklamacije', html: `<p>Prodavac odgovara za nesaobraznost robe ugovoru koja postoji u trenutku isporuke i koja se pokaže u roku od dvije godine od isporuke (član 51). Ako se nesaobraznost pokaže u roku od godinu dana od isporuke, pretpostavlja se da je postojala u trenutku isporuke (član 52).</p>
        <p>Nesaobraznost nam prijavite u roku od 90 dana od dana kada ste je otkrili (član 60). Reklamaciju možete podnijeti emailom na {{email}}, telefonom na {{phone}} ili pisanim putem na adresu prodavca. Uz reklamaciju priložite račun ili drugi dokaz o kupovini i, po mogućnosti, fotografije.</p>
        <p>Prijem reklamacije potvrđujemo, a pisani odgovor dajemo bez odlaganja, najkasnije u roku od 8 dana od prijema (član 29). Nesaobraznu robu zamjenjujemo bez naknade u razumnom roku, a najkasnije u roku od 15 dana (član 54), ili vam, u skladu sa zakonom, vraćamo novac. Evidenciju prigovora vodimo u elektronskom obliku i čuvamo je najmanje dvije godine (član 27).</p>` },
      { h: 'Vansudsko rješavanje sporova', html: `<p>Ako spor ne riješimo putem prigovora, možete se obratiti Odboru za vansudsko rješavanje potrošačkih sporova pri Privrednoj komori Crne Gore (Novaka Miloševa 29/II, Podgorica, <a href="https://komora.me" target="_blank" rel="noopener">komora.me</a>) ili drugom tijelu koje je za to ovlastilo nadležno ministarstvo. U odgovoru na pisani prigovor koji nismo mogli da riješimo navešćemo nadležna tijela i da li prihvatamo postupak pred njima (član 181).</p>
        <p>Pravo potrošača na sudsku zaštitu time nije ograničeno. Nadzor nad primjenom propisa o zaštiti potrošača vrše nadležni organi i inspekcije.</p>` },
      { h: 'Kupovina za pravna lica', html: `<p>Odredbe o zaštiti potrošača, uključujući pravo na odustanak, ne primjenjuju se na kupovinu za potrebe poslovne djelatnosti. Za pravna lica i preduzetnike važe uslovi iz ponude, predračuna ili ugovora, kao i opšti propisi o obligacionim odnosima. Narudžbu preko fakture možete poslati sa stranice <a href="#za-firme" data-go="za-firme">Za firme</a>.</p>` },
      { h: 'Zaštita podataka o ličnosti', html: `<p>Vaše podatke obrađujemo isključivo radi izvršenja porudžbine i zakonskih obaveza, u skladu sa <a href="#politika-privatnosti" data-go="politika-privatnosti">Politikom privatnosti</a>.</p>` },
      { h: 'Završne odredbe', html: `<p>Na ove uslove primjenjuje se pravo Crne Gore. Za sporove je nadležan stvarno i mjesno nadležni sud u Crnoj Gori. Ovi uslovi važe od {{date}}.</p>` }
    ]
  },
  en: {
    kicker: 'Legal information', title: 'Terms of purchase',
    lead: 'General terms for distance sales through the sofia.me online shop. Please read them before placing an order.',
    sections: [
      { h: 'Seller details', html: `{{sellerCard}}
        <p>The address for complaints and returns is the seller's registered office. The seller is the official distributor of SOFIA products for Montenegro. The products are manufactured by Biounik d.o.o., Krnješevačka bb, 22310 Šimanovci, Serbia.</p>` },
      { h: 'Scope', html: `<p>These terms govern distance sales of goods through sofia.me between the seller and the buyer. Relationships with consumers are governed by the Consumer Protection Act (Official Gazette of Montenegro no. 12/26) and other laws of Montenegro.</p>
        <p>By placing an order the buyer confirms that they have read and accept these terms. The seller may amend the terms; each order is governed by the terms in force when it was placed.</p>` },
      { h: 'Products and prices', html: `<p>The main characteristics, volume and price of each product are shown on its product page. Photos are illustrative and the colour or look of the packaging may differ slightly.</p>
        <p>All prices are in euros and include VAT. Delivery costs are shown separately before you confirm the order. The price valid at the moment of ordering applies. If a price is obviously displayed in error, we will contact you before delivery and you may cancel the order at no cost.</p>` },
      { h: 'Ordering and conclusion of the contract', html: `<ol><li>Choose products and add them to the cart.</li><li>Enter your delivery details and choose a payment method.</li><li>Review the order summary and confirm it by clicking <b>“Place order”</b>, which creates an obligation to pay.</li></ol>
        <p>The contract is concluded when the seller confirms the order (by email, SMS or phone). You receive a confirmation with the essential terms on a durable medium no later than at delivery (Article 109 of the Consumer Protection Act).</p>
        <p>The seller may decline an order if a product is unavailable or the delivery details are incomplete or incorrect. We will inform you without delay and refund any amount paid in full.</p>` },
      { h: 'Delivery and payment', html: `<p>Delivery method, time and cost, and payment methods are described on the <a href="#dostava-i-placanje" data-go="dostava-i-placanje">Delivery & payment</a> page. We deliver no later than 30 days from the conclusion of the contract (Article 88 of the Consumer Protection Act).</p>` },
      { h: 'Right of withdrawal', id: 'odustanak', html: `<div class="lg-callout"><b>14 days</b><span>As a consumer you have the right to withdraw from a distance contract within 14 days without giving any reason (Article 110 of the Consumer Protection Act).</span></div>
        <p><b>When the period starts.</b> The period runs from the day the goods are handed to you or to a person you designated who is not the carrier. If you ordered several products in one order that are delivered separately, it runs from delivery of the last product.</p>
        <p><b>How to withdraw.</b> Before the period expires, send us a clear statement of withdrawal — via the form on this page, by email to {{email}} or by post to the seller's address. You may use the model form below, but it is not mandatory (Article 112). We will confirm receipt without delay.</p>
        <p><b>Returning the goods.</b> Return the goods without delay and no later than 14 days after sending your statement, to the seller's address (Article 115). The deadline is met if you send the goods before it expires. You bear the direct cost of returning the goods (Article 116).</p>
        <p><b>Refund.</b> We refund everything you paid, including standard delivery costs, without delay and no later than 14 days after receiving your statement (Article 114). We refund using the same payment method; for cash on delivery, by transfer to the bank account you specify. We may withhold the refund until we receive the goods or proof that they were sent.</p>
        <p><b>Diminished value.</b> You are liable for any diminished value resulting from handling beyond what is necessary to establish the nature and characteristics of the product — for example, if the product has been opened and partly used (Article 116(3)).</p>` },
      { h: 'Model withdrawal form', id: 'obrazac', html: `{{wdTemplate}}
        <p>You can also send your statement online using the form below:</p>{{withdrawForm}}` },
      { h: 'Conformity and complaints', html: `<p>The seller is liable for any lack of conformity that exists at delivery and becomes apparent within two years of delivery (Article 51). A lack of conformity that becomes apparent within one year of delivery is presumed to have existed at delivery (Article 52).</p>
        <p>Notify us of a lack of conformity within 90 days of discovering it (Article 60). You can file a complaint by email to {{email}}, by phone on {{phone}} or in writing to the seller's address. Please enclose the receipt or other proof of purchase and, if possible, photos.</p>
        <p>We confirm receipt of the complaint and reply in writing without delay, no later than 8 days after receipt (Article 29). We replace non-conforming goods free of charge within a reasonable time and no later than 15 days (Article 54), or refund you in accordance with the law. We keep a register of complaints electronically for at least two years (Article 27).</p>` },
      { h: 'Out-of-court dispute resolution', html: `<p>If a dispute is not resolved through a complaint, you may turn to the Board for Out-of-Court Settlement of Consumer Disputes at the Chamber of Economy of Montenegro (Novaka Miloševa 29/II, Podgorica, <a href="https://komora.me" target="_blank" rel="noopener">komora.me</a>) or another body authorised by the competent ministry. In our reply to a written complaint we could not resolve, we will name the competent bodies and state whether we accept proceedings before them (Article 181).</p>
        <p>This does not limit the consumer's right to go to court. Compliance with consumer protection law is supervised by the competent authorities and inspectorates.</p>` },
      { h: 'Purchases by companies', html: `<p>Consumer protection rules, including the right of withdrawal, do not apply to purchases made for business purposes. Companies and sole traders are subject to the terms of the offer, pro-forma invoice or contract and general rules of contract law. You can place an order on invoice from the <a href="#za-firme" data-go="za-firme">For business</a> page.</p>` },
      { h: 'Personal data', html: `<p>We process your data solely to fulfil your order and our legal obligations, as described in our <a href="#politika-privatnosti" data-go="politika-privatnosti">Privacy policy</a>.</p>` },
      { h: 'Final provisions', html: `<p>These terms are governed by the law of Montenegro. Disputes fall under the competent court in Montenegro. These terms apply from {{date}}. In case of any discrepancy between language versions, the Montenegrin version prevails.</p>` }
    ]
  },
  ru: {
    kicker: 'Правовая информация', title: 'Условия покупки',
    lead: 'Общие условия дистанционной продажи через интернет-магазин sofia.me. Пожалуйста, ознакомьтесь с ними перед оформлением заказа.',
    sections: [
      { h: 'Сведения о продавце', html: `{{sellerCard}}
        <p>Адрес для претензий и возврата товара — юридический адрес продавца. Продавец является официальным дистрибьютором продукции SOFIA в Черногории. Производитель — Biounik d.o.o., Krnješevačka bb, 22310 Šimanovci, Сербия.</p>` },
      { h: 'Применение условий', html: `<p>Настоящие условия регулируют дистанционную продажу товаров через сайт sofia.me между продавцом и покупателем. К отношениям с потребителями применяется Закон о защите прав потребителей («Официальный вестник Черногории» № 12/26) и иные законы Черногории.</p>
        <p>Отправляя заказ, покупатель подтверждает, что ознакомлен с настоящими условиями и принимает их. Продавец вправе изменять условия; к каждому заказу применяются условия, действовавшие на момент его отправки.</p>` },
      { h: 'Товары и цены', html: `<p>Основные характеристики, объём и цена каждого товара указаны на странице товара. Фотографии носят иллюстративный характер; цвет и внешний вид упаковки могут незначительно отличаться.</p>
        <p>Все цены указаны в евро и включают НДС. Стоимость доставки указывается отдельно до подтверждения заказа. Применяется цена, действующая на момент оформления заказа. Если цена указана с очевидной ошибкой, мы свяжемся с вами до доставки, и вы сможете отказаться от заказа без каких-либо затрат.</p>` },
      { h: 'Оформление заказа и заключение договора', html: `<ol><li>Выберите товары и добавьте их в корзину.</li><li>Укажите данные для доставки и способ оплаты.</li><li>Проверьте заказ и подтвердите его кнопкой <b>«Подтвердить заказ»</b>, принимая на себя обязательство оплаты.</li></ol>
        <p>Договор считается заключённым, когда продавец подтверждает заказ (по email, SMS или телефону). Подтверждение с существенными условиями договора вы получаете на долговременном носителе не позднее момента доставки (статья 109 Закона о защите прав потребителей).</p>
        <p>Продавец может отклонить заказ, если товара нет в наличии или данные для доставки неполные либо неверные. Мы незамедлительно сообщим вам об этом и полностью вернём уплаченную сумму.</p>` },
      { h: 'Доставка и оплата', html: `<p>Способ, сроки и стоимость доставки, а также способы оплаты описаны на странице <a href="#dostava-i-placanje" data-go="dostava-i-placanje">Доставка и оплата</a>. Мы доставляем товар не позднее 30 дней с момента заключения договора (статья 88 Закона о защите прав потребителей).</p>` },
      { h: 'Право на отказ от договора', id: 'odustanak', html: `<div class="lg-callout"><b>14 дней</b><span>Как потребитель вы вправе в течение 14 дней без объяснения причин в одностороннем порядке расторгнуть договор, заключённый дистанционно (статья 110 Закона о защите прав потребителей).</span></div>
        <p><b>Начало срока.</b> Срок исчисляется со дня передачи товара вам или указанному вами лицу, не являющемуся перевозчиком. Если в одном заказе несколько товаров доставляются отдельно — со дня передачи последнего товара.</p>
        <p><b>Как отказаться.</b> До истечения срока направьте нам ясное заявление об отказе — через форму на этой странице, по email {{email}} или почтой по адресу продавца. Вы можете использовать образец ниже, но это не обязательно (статья 112). Мы незамедлительно подтвердим получение заявления.</p>
        <p><b>Возврат товара.</b> Верните товар без промедления, но не позднее 14 дней с момента отправки заявления, по адресу продавца (статья 115). Срок соблюдён, если товар отправлен до его истечения. Прямые расходы на возврат товара несёте вы (статья 116).</p>
        <p><b>Возврат денег.</b> Мы возвращаем всё уплаченное, включая стоимость стандартной доставки, без промедления и не позднее 14 дней с момента получения вашего заявления (статья 114). Возврат производится тем же способом оплаты, а при оплате наличными курьеру — переводом на указанный вами банковский счёт. Мы вправе задержать возврат до получения товара или доказательства его отправки.</p>
        <p><b>Снижение стоимости.</b> Вы несёте ответственность за снижение стоимости товара в результате обращения, выходящего за пределы необходимого для установления его свойств и характеристик, — например, если товар вскрыт и частично использован (статья 116, часть 3).</p>` },
      { h: 'Образец заявления об отказе', id: 'obrazac', html: `{{wdTemplate}}
        <p>Вы также можете отправить заявление онлайн через форму ниже:</p>{{withdrawForm}}` },
      { h: 'Соответствие товара и претензии', html: `<p>Продавец несёт ответственность за несоответствие товара договору, существовавшее на момент доставки и проявившееся в течение двух лет с момента доставки (статья 51). Если несоответствие проявилось в течение одного года, предполагается, что оно существовало на момент доставки (статья 52).</p>
        <p>Сообщите нам о несоответствии в течение 90 дней с момента его обнаружения (статья 60). Претензию можно направить по email {{email}}, по телефону {{phone}} или письменно по адресу продавца. Приложите чек или иное подтверждение покупки и, по возможности, фотографии.</p>
        <p>Мы подтверждаем получение претензии и даём письменный ответ без промедления, не позднее 8 дней с момента получения (статья 29). Несоответствующий товар заменяем бесплатно в разумный срок, но не позднее 15 дней (статья 54), либо возвращаем деньги в соответствии с законом. Журнал претензий ведётся в электронном виде и хранится не менее двух лет (статья 27).</p>` },
      { h: 'Внесудебное урегулирование споров', html: `<p>Если спор не удалось решить через претензию, вы можете обратиться в Комиссию по внесудебному урегулированию потребительских споров при Торгово-промышленной палате Черногории (Novaka Miloševa 29/II, Подгорица, <a href="https://komora.me" target="_blank" rel="noopener">komora.me</a>) или в иной орган, уполномоченный компетентным министерством. В ответе на письменную претензию, которую не удалось урегулировать, мы укажем компетентные органы и сообщим, согласны ли мы на рассмотрение спора ими (статья 181).</p>
        <p>Это не ограничивает право потребителя на судебную защиту. Надзор за соблюдением законодательства о защите прав потребителей осуществляют компетентные органы и инспекции.</p>` },
      { h: 'Покупки юридическими лицами', html: `<p>Нормы о защите прав потребителей, включая право на отказ, не применяются к покупкам для предпринимательской деятельности. Для юридических лиц и ИП действуют условия предложения, проформы-счёта или договора, а также общие нормы обязательственного права. Оформить заказ по счёту можно на странице <a href="#za-firme" data-go="za-firme">Для бизнеса</a>.</p>` },
      { h: 'Персональные данные', html: `<p>Мы обрабатываем ваши данные исключительно для выполнения заказа и исполнения требований закона в соответствии с <a href="#politika-privatnosti" data-go="politika-privatnosti">Политикой конфиденциальности</a>.</p>` },
      { h: 'Заключительные положения', html: `<p>К настоящим условиям применяется право Черногории. Споры рассматриваются компетентным судом Черногории. Условия действуют с {{date}}. В случае расхождений между языковыми версиями преимущественную силу имеет версия на черногорском языке.</p>` }
    ]
  }
},

/* =====================================================================
   POLITIKA PRIVATNOSTI
   ===================================================================== */
'politika-privatnosti': {
  me: {
    kicker: 'Privatnost', title: 'Politika privatnosti',
    lead: 'Koje podatke o ličnosti prikupljamo, zašto, koliko ih čuvamo i koja su vaša prava.',
    sections: [
      { h: 'Rukovalac podacima', html: `{{controllerCard}}` },
      { h: 'Pravni okvir', html: `<p>Podatke o ličnosti obrađujemo u skladu sa Zakonom o zaštiti podataka o ličnosti („Službeni list Crne Gore“, br. 79/08, 70/09, 44/12, 22/17 i 77/24) i drugim propisima Crne Gore, poštujući načela zakonitosti, svrsishodnosti, srazmjernosti i bezbjednosti obrade.</p>` },
      { h: 'Koje podatke obrađujemo', html: `<ul><li><b>Porudžbina:</b> ime i prezime, telefon, adresa i grad za dostavu, email (opciono), napomena i sadržaj porudžbine.</li><li><b>Upit putem kontakt forme:</b> ime i prezime, telefon, email, vrsta upita i poruka.</li><li><b>Narudžba za pravna lica:</b> naziv firme, PIB, PDV broj, adresa, ime kontakt osobe, telefon, email i tražene količine.</li><li><b>Odustanak i reklamacije:</b> podaci iz izjave ili prigovora i, ako je potrebno, broj tekućeg računa za povraćaj novca.</li><li><b>Tehnički podaci:</b> serverski zapisi (IP adresa, vrijeme pristupa) koje vodi hosting provajder radi bezbjednosti sajta.</li></ul>
        <p>Ne prikupljamo posebne kategorije podataka i ne vršimo profilisanje niti automatizovano odlučivanje.</p>` },
      { h: 'Svrhe i pravni osnov obrade', html: `<ul><li><b>Izvršenje ugovora</b> — obrada porudžbine, isporuka, komunikacija o porudžbini.</li><li><b>Zakonske obaveze</b> — izdavanje računa, vođenje poslovnih knjiga i evidencije prigovora, postupanje po odustanku i reklamacijama.</li><li><b>Vaš zahtjev</b> — odgovor na upit i priprema ponude za pravna lica.</li><li><b>Legitimni interes</b> — bezbjednost sajta i sprečavanje zloupotreba.</li><li><b>Saglasnost</b> — slanje promotivnih poruka, samo ako ste za to dali izričitu saglasnost. Saglasnost možete povući u svakom trenutku.</li></ul>` },
      { h: 'Ko ima pristup podacima', html: `<p>Podatke ne prodajemo i ne ustupamo u marketinške svrhe. Dostupni su samo:</p><ul><li>kurirskoj službi{{courier}} — ime, adresa i telefon, radi dostave;</li><li>knjigovodstvenoj službi — podaci sa računa;</li><li>pružaocu usluga hostinga i održavanja sajta — u mjeri potrebnoj za rad sajta;</li><li>nadležnim organima — kada to zakon nalaže.</li></ul><p>Svi obrađivači su obavezani na povjerljivost i zaštitu podataka.</p>` },
      { h: 'Prenos podataka van Crne Gore', html: `<p>Serveri pružaoca usluga hostinga mogu se nalaziti u državama Evropske unije, koje obezbjeđuju odgovarajući nivo zaštite podataka. Sajt učitava fontove sa servisa Google Fonts, pri čemu se vaša IP adresa prenosi kompaniji Google.</p>` },
      { h: 'Koliko čuvamo podatke', html: `<ul><li>porudžbine i računi — u rokovima propisanim propisima o računovodstvu i porezima;</li><li>evidencija prigovora — najmanje dvije godine od prijema prigovora (član 27 Zakona o zaštiti potrošača);</li><li>upiti — do 12 mjeseci od posljednje komunikacije;</li><li>podaci poslovnih partnera — tokom trajanja saradnje i u zakonskim rokovima nakon toga.</li></ul><p>Po isteku roka podatke brišemo ili trajno anonimizujemo.</p>` },
      { h: 'Vaša prava', html: `<p>Imate pravo da zatražite pristup svojim podacima, njihovu ispravku ili dopunu, brisanje, kao i da uložite prigovor na obradu i povučete datu saglasnost. Zahtjev pošaljite na {{email}}. Odgovaramo bez odlaganja, u rokovima propisanim zakonom.</p>` },
      { h: 'Pravo na pritužbu', html: `<p>Ako smatrate da su vaši podaci obrađivani suprotno zakonu, možete se obratiti Agenciji za zaštitu ličnih podataka i slobodan pristup informacijama (<a href="https://www.azlp.me" target="_blank" rel="noopener">azlp.me</a>).</p>` },
      { h: 'Bezbjednost', html: `<p>Sajt koristi šifrovanu (HTTPS) vezu. Pristup podacima imaju samo ovlašćena lica, a sistemi se redovno ažuriraju i štite od neovlašćenog pristupa.</p>` },
      { h: 'Lica mlađa od 18 godina', html: `<p>Kupovina na sajtu namijenjena je punoljetnim licima. Ne prikupljamo svjesno podatke lica mlađih od 18 godina.</p>` },
      { h: 'Izmjene politike', html: `<p>O izmjenama ove politike obavještavamo objavljivanjem nove verzije na ovoj stranici. Važi od {{date}}.</p>` }
    ]
  },
  en: {
    kicker: 'Privacy', title: 'Privacy policy',
    lead: 'What personal data we collect, why, how long we keep it and what your rights are.',
    sections: [
      { h: 'Data controller', html: `{{controllerCard}}` },
      { h: 'Legal framework', html: `<p>We process personal data in accordance with the Personal Data Protection Act (Official Gazette of Montenegro nos. 79/08, 70/09, 44/12, 22/17 and 77/24) and other laws of Montenegro, respecting the principles of lawfulness, purpose limitation, proportionality and security.</p>` },
      { h: 'What data we process', html: `<ul><li><b>Orders:</b> full name, phone, delivery address and city, email (optional), note and order contents.</li><li><b>Contact form enquiries:</b> full name, phone, email, enquiry type and message.</li><li><b>Business orders:</b> company name, tax ID, VAT number, address, contact person, phone, email and requested quantities.</li><li><b>Withdrawals and complaints:</b> details from the statement or complaint and, if needed, a bank account number for the refund.</li><li><b>Technical data:</b> server logs (IP address, access time) kept by the hosting provider for website security.</li></ul>
        <p>We do not collect special categories of data and do not carry out profiling or automated decision-making.</p>` },
      { h: 'Purposes and legal basis', html: `<ul><li><b>Performance of the contract</b> — processing orders, delivery, order communication.</li><li><b>Legal obligations</b> — issuing receipts, bookkeeping, complaints register, handling withdrawals and complaints.</li><li><b>Your request</b> — replying to enquiries and preparing business offers.</li><li><b>Legitimate interest</b> — website security and abuse prevention.</li><li><b>Consent</b> — promotional messages only if you have given explicit consent. You can withdraw consent at any time.</li></ul>` },
      { h: 'Who has access to data', html: `<p>We do not sell your data or share it for marketing. It is available only to:</p><ul><li>the courier service{{courier}} — name, address and phone, for delivery;</li><li>our accounting service — invoice data;</li><li>the hosting and website maintenance provider — as needed to run the website;</li><li>competent authorities — when required by law.</li></ul><p>All processors are bound by confidentiality and data protection obligations.</p>` },
      { h: 'Transfers outside Montenegro', html: `<p>The hosting provider's servers may be located in EU member states, which ensure an adequate level of data protection. The website loads fonts from Google Fonts, which transmits your IP address to Google.</p>` },
      { h: 'How long we keep data', html: `<ul><li>orders and invoices — for the periods required by accounting and tax regulations;</li><li>complaints register — at least two years from receipt of the complaint (Article 27 of the Consumer Protection Act);</li><li>enquiries — up to 12 months after the last communication;</li><li>business partner data — for the duration of the cooperation and statutory periods afterwards.</li></ul><p>After that, data is deleted or permanently anonymised.</p>` },
      { h: 'Your rights', html: `<p>You have the right to request access to your data, its correction or completion, deletion, to object to processing and to withdraw consent. Send your request to {{email}}. We reply without delay, within the statutory deadlines.</p>` },
      { h: 'Right to complain', html: `<p>If you believe your data has been processed unlawfully, you may contact the Agency for Personal Data Protection and Free Access to Information (<a href="https://www.azlp.me" target="_blank" rel="noopener">azlp.me</a>).</p>` },
      { h: 'Security', html: `<p>The website uses an encrypted (HTTPS) connection. Only authorised persons have access to data, and systems are regularly updated and protected against unauthorised access.</p>` },
      { h: 'Persons under 18', html: `<p>Purchases on the website are intended for adults. We do not knowingly collect data of persons under 18.</p>` },
      { h: 'Changes to this policy', html: `<p>We announce changes by publishing a new version on this page. Effective from {{date}}. In case of discrepancy, the Montenegrin version prevails.</p>` }
    ]
  },
  ru: {
    kicker: 'Конфиденциальность', title: 'Политика конфиденциальности',
    lead: 'Какие персональные данные мы собираем, зачем, как долго храним и какие у вас права.',
    sections: [
      { h: 'Оператор данных', html: `{{controllerCard}}` },
      { h: 'Правовая основа', html: `<p>Мы обрабатываем персональные данные в соответствии с Законом о защите персональных данных («Официальный вестник Черногории» № 79/08, 70/09, 44/12, 22/17 и 77/24) и иными законами Черногории, соблюдая принципы законности, целевого использования, соразмерности и безопасности.</p>` },
      { h: 'Какие данные мы обрабатываем', html: `<ul><li><b>Заказ:</b> имя и фамилия, телефон, адрес и город доставки, email (необязательно), комментарий и состав заказа.</li><li><b>Запрос через форму:</b> имя и фамилия, телефон, email, тип запроса и сообщение.</li><li><b>Заказ для юридических лиц:</b> название компании, ИНН, номер НДС, адрес, контактное лицо, телефон, email и количество.</li><li><b>Отказ и претензии:</b> данные из заявления или претензии и, при необходимости, номер счёта для возврата.</li><li><b>Технические данные:</b> серверные журналы (IP-адрес, время доступа), которые ведёт хостинг-провайдер для безопасности сайта.</li></ul>
        <p>Мы не собираем специальные категории данных и не осуществляем профилирование и автоматизированное принятие решений.</p>` },
      { h: 'Цели и основания обработки', html: `<ul><li><b>Исполнение договора</b> — обработка заказа, доставка, связь по заказу.</li><li><b>Требования закона</b> — выдача чеков, бухгалтерский учёт, журнал претензий, рассмотрение отказов и претензий.</li><li><b>Ваш запрос</b> — ответ на запрос и подготовка предложения для бизнеса.</li><li><b>Законный интерес</b> — безопасность сайта и предотвращение злоупотреблений.</li><li><b>Согласие</b> — рекламные сообщения только при вашем явном согласии. Согласие можно отозвать в любой момент.</li></ul>` },
      { h: 'Кто имеет доступ к данным', html: `<p>Мы не продаём данные и не передаём их в маркетинговых целях. Доступ имеют только:</p><ul><li>курьерская служба{{courier}} — имя, адрес и телефон для доставки;</li><li>бухгалтерская служба — данные из счетов;</li><li>провайдер хостинга и обслуживания сайта — в объёме, необходимом для работы сайта;</li><li>компетентные органы — когда этого требует закон.</li></ul><p>Все обработчики обязаны соблюдать конфиденциальность и защиту данных.</p>` },
      { h: 'Передача данных за пределы Черногории', html: `<p>Серверы хостинг-провайдера могут находиться в странах Европейского союза, обеспечивающих надлежащий уровень защиты данных. Сайт загружает шрифты с сервиса Google Fonts, при этом ваш IP-адрес передаётся компании Google.</p>` },
      { h: 'Сроки хранения', html: `<ul><li>заказы и счета — в сроки, установленные бухгалтерским и налоговым законодательством;</li><li>журнал претензий — не менее двух лет с момента получения претензии (статья 27 Закона о защите прав потребителей);</li><li>запросы — до 12 месяцев с момента последнего общения;</li><li>данные деловых партнёров — в течение сотрудничества и установленных законом сроков после него.</li></ul><p>По истечении срока данные удаляются или необратимо обезличиваются.</p>` },
      { h: 'Ваши права', html: `<p>Вы вправе запросить доступ к своим данным, их исправление или дополнение, удаление, возразить против обработки и отозвать согласие. Направьте запрос на {{email}}. Мы отвечаем без промедления в установленные законом сроки.</p>` },
      { h: 'Право на жалобу', html: `<p>Если вы считаете, что ваши данные обрабатывались незаконно, вы можете обратиться в Агентство по защите персональных данных и свободному доступу к информации (<a href="https://www.azlp.me" target="_blank" rel="noopener">azlp.me</a>).</p>` },
      { h: 'Безопасность', html: `<p>Сайт использует зашифрованное соединение (HTTPS). Доступ к данным имеют только уполномоченные лица, системы регулярно обновляются и защищаются от несанкционированного доступа.</p>` },
      { h: 'Лица младше 18 лет', html: `<p>Покупки на сайте предназначены для совершеннолетних. Мы сознательно не собираем данные лиц младше 18 лет.</p>` },
      { h: 'Изменения политики', html: `<p>Об изменениях мы сообщаем, публикуя новую версию на этой странице. Действует с {{date}}. В случае расхождений преимущественную силу имеет версия на черногорском языке.</p>` }
    ]
  }
},

/* =====================================================================
   POLITIKA KOLAČIĆA
   ===================================================================== */
'kolacici': {
  me: {
    kicker: 'Privatnost', title: 'Politika kolačića',
    lead: 'Sajt sofia.me ne koristi kolačiće za praćenje. Ovdje je sve što pamtimo u vašem pregledaču — i zašto.',
    sections: [
      { h: 'Šta su kolačići i lokalno skladište', html: `<p>Kolačići (cookies) i lokalno skladište su male datoteke ili zapisi koje sajt čuva u vašem pregledaču kako bi zapamtio određena podešavanja između posjeta.</p>` },
      { h: 'Šta koristimo', html: `<div class="lg-table three"><div><span>Naziv</span><span>Svrha</span><span>Trajanje</span></div><div><b>sofia_cart</b><span>Sadržaj korpe</span><span>Dok ga ne obrišete</span></div><div><b>sofia_lang</b><span>Izabrani jezik</span><span>Dok ga ne obrišete</span></div><div><b>sofia_consent</b><span>Da ste zatvorili obavještenje o kolačićima</span><span>12 mjeseci</span></div></div>
        <p>Ovi zapisi su <b>neophodni za rad sajta</b>, čuvaju se samo u vašem pregledaču i ne šalju se nama niti trećim licima. Ne koristimo analitičke ni marketinške kolačiće.</p>` },
      { h: 'Usluge trećih strana', html: `<p>Sajt učitava fontove sa servisa Google Fonts, pri čemu se vaša IP adresa prenosi kompaniji Google radi isporuke fontova. Linkovi ka društvenim mrežama (Instagram, Facebook, TikTok) su obični linkovi i ne postavljaju kolačiće dok ih ne otvorite.</p>` },
      { h: 'Ako uvedemo analitiku ili oglašavanje', html: `<p>Ako u budućnosti uvedemo alate za analitiku ili oglašavanje (npr. Google Analytics ili Meta Pixel), prije njihovog aktiviranja tražićemo vašu izričitu saglasnost, a ova stranica biće ažurirana.</p>` },
      { h: 'Kako da upravljate podacima', html: `<p>Sačuvane podatke možete obrisati u podešavanjima pregledača (opcija za brisanje podataka sajta). Nakon brisanja korpa će biti prazna, a jezik vraćen na podrazumijevani. Više o obradi podataka pročitajte u <a href="#politika-privatnosti" data-go="politika-privatnosti">Politici privatnosti</a>.</p><p>Važi od {{date}}.</p>` }
    ]
  },
  en: {
    kicker: 'Privacy', title: 'Cookie policy',
    lead: 'sofia.me does not use tracking cookies. Here is everything we store in your browser — and why.',
    sections: [
      { h: 'What cookies and local storage are', html: `<p>Cookies and local storage are small files or records a website keeps in your browser to remember certain settings between visits.</p>` },
      { h: 'What we use', html: `<div class="lg-table three"><div><span>Name</span><span>Purpose</span><span>Duration</span></div><div><b>sofia_cart</b><span>Cart contents</span><span>Until you clear it</span></div><div><b>sofia_lang</b><span>Selected language</span><span>Until you clear it</span></div><div><b>sofia_consent</b><span>That you closed the cookie notice</span><span>12 months</span></div></div>
        <p>These records are <b>strictly necessary for the website to work</b>, are kept only in your browser and are not sent to us or third parties. We use no analytics or marketing cookies.</p>` },
      { h: 'Third-party services', html: `<p>The website loads fonts from Google Fonts, which transmits your IP address to Google to deliver the fonts. Links to social networks (Instagram, Facebook, TikTok) are plain links and set no cookies unless you open them.</p>` },
      { h: 'If we introduce analytics or advertising', html: `<p>If we ever introduce analytics or advertising tools (e.g. Google Analytics or Meta Pixel), we will ask for your explicit consent before activating them and update this page.</p>` },
      { h: 'Managing your data', html: `<p>You can delete stored data in your browser settings (clear site data). Your cart will then be empty and the language reset to default. Read more in our <a href="#politika-privatnosti" data-go="politika-privatnosti">Privacy policy</a>.</p><p>Effective from {{date}}.</p>` }
    ]
  },
  ru: {
    kicker: 'Конфиденциальность', title: 'Политика cookie',
    lead: 'Сайт sofia.me не использует отслеживающие cookie. Здесь всё, что мы сохраняем в вашем браузере, — и зачем.',
    sections: [
      { h: 'Что такое cookie и локальное хранилище', html: `<p>Cookie и локальное хранилище — это небольшие файлы или записи, которые сайт сохраняет в вашем браузере, чтобы запоминать настройки между посещениями.</p>` },
      { h: 'Что мы используем', html: `<div class="lg-table three"><div><span>Название</span><span>Назначение</span><span>Срок</span></div><div><b>sofia_cart</b><span>Содержимое корзины</span><span>Пока вы не удалите</span></div><div><b>sofia_lang</b><span>Выбранный язык</span><span>Пока вы не удалите</span></div><div><b>sofia_consent</b><span>Что вы закрыли уведомление о cookie</span><span>12 месяцев</span></div></div>
        <p>Эти записи <b>строго необходимы для работы сайта</b>, хранятся только в вашем браузере и не передаются ни нам, ни третьим лицам. Аналитические и рекламные cookie мы не используем.</p>` },
      { h: 'Сторонние сервисы', html: `<p>Сайт загружает шрифты с Google Fonts, при этом ваш IP-адрес передаётся компании Google для доставки шрифтов. Ссылки на соцсети (Instagram, Facebook, TikTok) — обычные ссылки и не устанавливают cookie, пока вы их не откроете.</p>` },
      { h: 'Если мы добавим аналитику или рекламу', html: `<p>Если в будущем мы подключим инструменты аналитики или рекламы (например, Google Analytics или Meta Pixel), мы запросим ваше явное согласие до их активации и обновим эту страницу.</p>` },
      { h: 'Управление данными', html: `<p>Сохранённые данные можно удалить в настройках браузера (очистка данных сайта). После этого корзина будет пустой, а язык вернётся к значению по умолчанию. Подробнее — в <a href="#politika-privatnosti" data-go="politika-privatnosti">Политике конфиденциальности</a>.</p><p>Действует с {{date}}.</p>` }
    ]
  }
}
};
