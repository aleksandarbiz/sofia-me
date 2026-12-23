# SOFIA Crna Gora — sajt, prodavnica i aplikacija za upravljanje

Zvanični distributer: DOO „Family Tour“, Bar. Sajt na crnogorskom, engleskom i ruskom; porudžbine pouzećem;
aplikacija za porudžbine, upite, firme (faktura), zalihe, finansije i podešavanja sajta.

Ovaj repozitorijum je **tačno ono što stoji u `public_html`** — nema koraka „build“. Objavljuje se preko Gita.

## Šta je gdje

| Putanja | Šta je |
|---|---|
| `index.html`, `assets/` | Sajt (jedna stranica, rute preko `#`) |
| `admin/` | Aplikacija za upravljanje (prijava e-mailom i lozinkom) |
| `api/` | PHP + MySQL: katalog, stanje, porudžbine, obrasci, administracija |
| `api/seed/seed.json` | Početni katalog za instalaciju (pravi ga `node tools/make-seed.js`) |
| `install/` | Jednokratno postavljanje (baza, nalog, početno stanje) |
| `tools/` | Pomoćne skripte — nisu dostupne sa interneta |
| `../sofia-data/` (iznad `public_html`) | Nastaje pri instalaciji: `config.php`, fotografije iz aplikacije, sesije. **Nije u Gitu** i objava ga ne dira |

## Prva objava (Hostinger)

1. hPanel → **Baze podataka**: nova MySQL baza i korisnik (zapisati naziv, korisnika, lozinku).
2. hPanel → sajt → **Advanced → Git**: povezati GitHub, izabrati ovaj repozitorijum, granu `main`, odredište `public_html` (prazan folder).
3. Otvoriti `https://DOMEN/install/` i popuniti: podaci baze, e-mail i lozinka za aplikaciju, e-mail za porudžbine, početno stanje.
4. hPanel → **E-pošta**: napraviti adresu `porudzbine@DOMEN` (sa nje sajt šalje obavještenja i potvrde kupcima).
5. Aplikacija (`/admin/`) → **Zalihe → Prijem robe**: upisati stvarne količine i nabavne cijene. Dok je stanje 0, proizvod je na sajtu „Rasprodato“.
6. Aplikacija → **Podešavanja sajta**: telefon, PIB / PDV / CRPS, žiro račun, kurirska služba.
7. Ako domen nije `sofia.me`: promijeniti ga u `index.html` (og:image, og:url, canonical), `robots.txt`, `sitemap.xml`.

SSL uključiti u hPanelu; `.htaccess` sam preusmjerava na HTTPS i sa `www` na domen bez `www`.

## Izmjene poslije objave

Izmjena u repozitorijumu → `git push` na `main` → Hostinger sam povlači novu verziju. Podaci (baza, fotografije, lozinke) ostaju netaknuti.
Ako se promijeni katalog u `assets/js/data.js`: `node tools/make-seed.js` (utiče samo na buduće instalacije; postojeća prodavnica proizvode mijenja u aplikaciji).

## Kako radi (ukratko)

- **Stanje robe** se mijenja samo razlikom (+/−) u jednoj transakciji. Porudžbina prolazi samo ako svega ima; ako dvoje kupaca potvrde isti posljednji komad, jedan dobija poruku šta je preostalo.
- **Setovi** se prave u aplikaciji (Proizvodi → Novi set): izbor proizvoda i količina, cijena, opis, fotografija (ili je aplikacija sama složi od fotografija proizvoda). Set je proizvod kategorije `set` sa poljem `items`; precrtana cijena je zbir pojedinačnih cijena. Podrazumijevano set nema svoje stanje (`stockMode: items`): broj setova se računa iz stanja proizvoda u njemu, a prodaja skida te proizvode — set i pojedinačni proizvodi dijele istu zalihu. `stockMode: own` je za unaprijed upakovane setove sa svojim stanjem. Sajt sam prikazuje sastav, uštedu, istaknuti set na početnoj i ponudu „zamijeni za set“ u korpi.
- **Cijene** pri porudžbini uvijek dolaze iz baze; ako se cijena promijeni dok kupac gleda korpu, sajt osvježi iznos i traži novu potvrdu.
- **Aplikacija** radi nad kopijom podataka i serveru šalje samo razliku; nove porudžbine i upiti stižu sami (provjera na 12 s). Bez veze — izmjena se pamti i šalje kad se veza vrati.
- **Bezbjednost**: lozinke kao hash, sesijski kolačić HttpOnly + SameSite=Strict, CSRF žeton na svakom upisu, ograničenje pokušaja prijave (10 / 15 min) i slanja obrazaca, provjera fotografija prije čuvanja.
- **E-pošta**: prodavnica dobija svaku porudžbinu, upit, narudžbu firme i izjavu o odustanku; kupac dobija potvrdu porudžbine (ako ostavi e-mail) i potvrdu prijema izjave o odustanku.

## Demo prikaz (bez servera)

`python3 tools/make-demo.py /neki/folder` pravi verziju koja radi samo u pregledaču, sa probnim podacima — isti kod, bez `window.SOFIA_ENV`.

## Lokalna provjera

Apache + PHP 8.1+ (pdo_mysql, gd) + MySQL/MariaDB, `AllowOverride All`, korijen = ovaj folder; zatim `/install/`.
Za testiranje e-pošte u `config.php` dodati `'mail_log' => '/tmp/sofia-mail.log'` (poruke se upisuju u fajl umjesto slanja).
