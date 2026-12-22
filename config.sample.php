<?php
/* PRIMJER — pravi fajl pravi stranica /install/ (sama upisuje podatke koje unesete).
   Čuva se IZNAD javnog foldera kao sofia-data/config.php (uz fotografije i sesije),
   ili kao api/config.php ako hosting to ne dozvoljava.
   Ovaj primjer služi samo kao podsjetnik šta fajl sadrži. */
return [
    'installed' => true,
    'db' => ['host' => 'localhost', 'port' => 3306, 'name' => 'u123456789_sofia', 'user' => 'u123456789_sofia', 'pass' => '********'],
    'secret' => '64 nasumična heksadecimalna znaka',
    'mail_from' => '',          // prazno = porudzbine@<domen>; adresa mora postojati na hostingu
];
