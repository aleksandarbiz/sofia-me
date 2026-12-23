<?php
/* Javni dio API-ja: katalog za sajt, stanje, porudžbine i obrasci. */
declare(strict_types=1);

const SF_PUBLIC_SETTINGS = ['paused', 'siteLowFrom', 'shippingPrice', 'freeShippingFrom', 'phone', 'email', 'instagram', 'facebook', 'tiktok', 'company', 'bar', 'hours', 'pauseMsg'];

function public_product(array $p): array {
    unset($p['cost'], $p['min']);                      // nabavne cijene i interne granice ne izlaze na sajt
    return $p;
}
function public_catalog(): array {
    $P = []; $hidden = []; $stock = []; $need = [];
    foreach (q('SELECT * FROM sf_products ORDER BY sort, id') as $r) {
        $p = product_row($r); $stock[$r['id']] = (int)$r['stock'];
        if ($p['active']) { $P[] = public_product($p); if (($p['cat'] ?? '') === 'set') foreach (clean_items($p['items'] ?? [], $r['id']) as $c) $need[$c['id']] = 1; }
        else $hidden[$r['id']] = $p;
    }
    // proizvodi koji su sakriveni sa sajta, ali ulaze u neki set: sajt ih treba samo da bi prikazao sastav seta
    $parts = [];
    foreach ($hidden as $id => $p) if (isset($need[$id])) $parts[] = ['id' => $id, 'name' => $p['name'] ?? [], 'size' => $p['size'] ?? '', 'img' => $p['img'] ?? '', 'price' => (float)($p['price'] ?? 0)];
    $s = settings(); $pub = [];
    foreach (SF_PUBLIC_SETTINGS as $k) if (array_key_exists($k, $s)) $pub[$k] = $s[$k];
    return ['products' => $P, 'parts' => $parts, 'stock' => $stock, 'settings' => $pub, 'v' => catalog_version(), 't' => (int)round(microtime(true) * 1000)];
}

/** Sajt ovo učitava kao <script>, prije data.js — proizvodi, cijene, stanje i podešavanja iz baze. */
function api_boot(): void {
    if (!empty($_GET['json'])) out(public_catalog());     // isti podaci kao JSON — sajt ih povlači kad se katalog promijeni
    header('Content-Type: application/javascript; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo 'window.SOFIA_BOOT=' . json_encode(public_catalog(), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) . ';';
    exit;
}

/** Fotografije dodate kroz aplikaciju čuvaju se van javnog foldera; adresa uploads/<ime> stiže ovdje (.htaccess). */
function api_img(): void {
    $f = (string)($_GET['f'] ?? '');
    if (!preg_match('/^p-[a-z0-9-]+\.(png|jpg|webp)$/', $f, $m)) fail(404, 'not_found');
    $path = sf_uploads_dir() . '/' . $f;
    if (!is_file($path)) fail(404, 'not_found');
    header('Content-Type: ' . ['png' => 'image/png', 'jpg' => 'image/jpeg', 'webp' => 'image/webp'][$m[1]]);
    header('Content-Length: ' . filesize($path));
    header('Cache-Control: public, max-age=31536000, immutable');   // ime fajla je nasumično i nikad se ne mijenja
    header('X-Content-Type-Options: nosniff');
    readfile($path);
    exit;
}

/** Lagana provjera stanja koju sajt zove svakih pola minuta i prije potvrde porudžbine. */
function api_stock(): void {
    $s = settings();
    out(['ok' => true, 'stock' => stock_map(), 'paused' => !empty($s['paused']), 'v' => catalog_version()]);
}
/** Mijenja se kad se u aplikaciji promijeni proizvod ili podešavanje — sajt tada osvježi katalog. */
function catalog_version(): int {
    return (int)q("SELECT COALESCE(MAX(id), 0) FROM sf_changes WHERE kind IN ('product', 'settings')")->fetchColumn();
}

function valid_phone(string $p): bool { return preg_match('/^[+\d\s()\/.-]{6,30}$/', $p) === 1 && strlen(preg_replace('/\D/', '', $p)) >= 8; }
function valid_email(string $e): bool { return $e !== '' && strlen($e) <= 190 && filter_var($e, FILTER_VALIDATE_EMAIL) !== false; }

/* ---------- PORUDŽBINA ---------- */
function api_order(): void {
    same_origin();
    $in = body(60000);
    if (!empty($in['website'])) out(['ok' => true, 'no' => 'SO-' . gmdate('ymd') . '-' . random_int(1000, 9999)]);   // zamka za robote
    if (!throttle(ip_key('order'), 8, 600, false)) fail(429, 'slow_down');

    $c = is_array($in['customer'] ?? null) ? $in['customer'] : [];
    $cust = [
        'name' => one_line($c['name'] ?? '', 80), 'phone' => one_line($c['phone'] ?? '', 30),
        'address' => one_line($c['address'] ?? '', 160), 'city' => one_line($c['city'] ?? '', 60),
        'email' => strtolower(one_line($c['email'] ?? '', 190)), 'note' => str_clean($c['note'] ?? '', 500), 'pay' => 'cod',
    ];
    if (mb_strlen($cust['name']) < 2 || mb_strlen($cust['address']) < 3 || $cust['city'] === '') fail(422, 'fields');
    if (!valid_phone($cust['phone'])) fail(422, 'phone');
    if ($cust['email'] !== '' && !valid_email($cust['email'])) fail(422, 'email');
    if (empty($in['agree'])) fail(422, 'agree');
    $lang = in_array($in['lang'] ?? '', ['me', 'en', 'ru'], true) ? $in['lang'] : 'me';

    $want = [];
    foreach ((is_array($in['items'] ?? null) ? $in['items'] : []) as $it) {
        $id = $it['id'] ?? null; $qty = $it['q'] ?? 0;
        if (!valid_id($id) || !is_int($qty) || $qty < 1 || $qty > 999) fail(422, 'items');
        $want[$id] = ($want[$id] ?? 0) + $qty;
    }
    if (!$want || count($want) > 40) fail(422, 'items');

    $s = settings();
    if (!empty($s['paused'])) fail(409, 'paused');

    $pdo = db();
    $pdo->beginTransaction();
    // koje redove zaključavamo: poručene artikle i, za setove, proizvode od kojih se set pakuje
    $in_list = fn(array $ids) => implode(',', array_fill(0, count($ids), '?'));
    $ids = array_keys($want);
    foreach (q('SELECT id, data FROM sf_products WHERE id IN (' . $in_list($ids) . ')', $ids) as $r) {
        foreach ((bundle_parts(['id' => $r['id']] + jd($r['data'])) ?? []) as $c) $ids[] = $c['id'];
    }
    $ids = array_values(array_unique($ids));
    $rows = [];
    foreach (q('SELECT * FROM sf_products WHERE id IN (' . $in_list($ids) . ') FOR UPDATE', $ids) as $r) $rows[$r['id']] = $r;
    $more = [];                                          // sastav seta je izmijenjen baš u ovom trenutku → zaključaj i nove proizvode
    foreach ($want as $id => $qty) if (isset($rows[$id])) foreach ((bundle_parts(product_row($rows[$id])) ?? []) as $c) if (!isset($rows[$c['id']])) $more[$c['id']] = 1;
    if ($more) foreach (q('SELECT * FROM sf_products WHERE id IN (' . $in_list(array_keys($more)) . ') FOR UPDATE', array_keys($more)) as $r) $rows[$r['id']] = $r;

    // 1) stanje: niko ne može poručiti više nego što stvarno postoji, ni kad dvoje potvrde u istoj sekundi.
    //    Set i pojedinačni proizvodi dijele isto stanje, pa se potražnja sabira po proizvodu.
    $rem = []; foreach ($rows as $id => $r) $rem[$id] = max(0, (int)$r['stock']);
    $conflict = []; $lines = [];
    foreach ($want as $id => $qty) {
        $p = isset($rows[$id]) ? product_row($rows[$id]) : null;
        if (!$p || !$p['active']) { $conflict[] = ['id' => $id, 'want' => $qty, 'have' => 0]; continue; }
        $bundle = bundle_parts($p);
        $parts = $bundle ?? [['id' => $id, 'q' => 1]];
        $can = PHP_INT_MAX;
        foreach ($parts as $c) $can = min($can, isset($rem[$c['id']]) ? intdiv($rem[$c['id']], $c['q']) : 0);
        $take = min($qty, $can);
        foreach ($parts as $c) if (isset($rem[$c['id']])) $rem[$c['id']] -= $take * $c['q'];
        if ($take < $qty) $conflict[] = ['id' => $id, 'want' => $qty, 'have' => $take];
        $lines[$id] = ['p' => $p, 'q' => $qty, 'parts' => $parts, 'bundle' => $bundle !== null];
    }
    if ($conflict) { $pdo->rollBack(); out(['ok' => false, 'error' => 'stock', 'conflict' => $conflict, 'stock' => stock_map()], 409); }

    // 2) cijene su uvijek sa servera; ako se iznos razlikuje od onog koji je kupac vidio, ne naplaćujemo prećutno
    $items = []; $sub = 0.0;
    foreach ($lines as $id => $L) {
        $p = $L['p']; $price = round((float)($p['price'] ?? 0), 2);
        $it = ['id' => $id, 'q' => $L['q'], 'price' => $price, 'name' => (string)($p['name']['me'] ?? $id), 'size' => (string)($p['size'] ?? '')];
        if ($L['bundle']) {                              // sastav seta u trenutku prodaje — po njemu se pakuje i, ako zatreba, vraća roba
            $it['parts'] = [];
            foreach ($L['parts'] as $c) { $cp = product_row($rows[$c['id']]); $it['parts'][] = ['id' => $c['id'], 'q' => $c['q'], 'name' => (string)($cp['name']['me'] ?? $c['id']), 'size' => (string)($cp['size'] ?? '')]; }
        }
        $items[] = $it;
        $sub += $price * $L['q'];
    }
    $sub = round($sub, 2);
    $free = (float)($s['freeShippingFrom'] ?? 0);
    $ship = ($free > 0 && $sub >= $free) ? 0.0 : round((float)($s['shippingPrice'] ?? 0), 2);
    $total = round($sub + $ship, 2);
    if (isset($in['total']) && abs((float)$in['total'] - $total) > 0.009) { $pdo->rollBack(); out(['ok' => false, 'error' => 'changed', 'total' => $total], 409); }

    if (!throttle(ip_key('order'), 8, 600)) { $pdo->rollBack(); fail(429, 'slow_down'); }

    $now = now_iso();
    $doc = ['customer' => $cust, 'items' => $items, 'subtotal' => $sub, 'shipping' => $ship, 'total' => $total, 'pay' => 'cod',
            'source' => 'web', 'lang' => $lang, 'log' => [['t' => $now, 's' => 'Porudžbina primljena sa sajta']]];
    $no = null;
    for ($i = 0; $i < 8 && !$no; $i++) {
        $try = 'SO-' . date('ymd') . '-' . random_int(1000, 9999);
        try { q("INSERT INTO sf_docs (kind, id, created_at, status, data) VALUES ('order', ?, ?, 'new', ?)", [$try, iso_to_sql($now), je($doc)]); $no = $try; }
        catch (PDOException $e) { if ($e->getCode() !== '23000') throw $e; }
    }
    if (!$no) { $pdo->rollBack(); fail(500, 'number'); }

    foreach ($lines as $id => $L) {
        foreach ($L['parts'] as $c) {
            $n = $L['q'] * $c['q'];
            q('UPDATE sf_products SET stock = stock - ? WHERE id = ?', [$n, $c['id']]);
            $cost = (float)(jd($rows[$c['id']]['data'])['cost'] ?? 0);
            q('INSERT INTO sf_moves (id, created_at, pid, qty, type, note, ref, cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
              ['MV-' . bin2hex(random_bytes(8)), iso_to_sql($now), $c['id'], -$n, 'prodaja', one_line('Web porudžbina' . ($L['bundle'] ? ' · set: ' . ($L['p']['name']['me'] ?? $id) : ''), 255), $no, $cost]);
        }
    }
    change('order', $no);
    $pdo->commit();

    // obavještenja — poslije potvrde u bazi; greška u slanju pošte ne smije da poništi porudžbinu
    try { mail_order_shop($no, $doc, $s); if ($cust['email'] !== '') mail_order_customer($no, $doc, $s); }
    catch (Throwable $e) { error_log('SOFIA mail order: ' . $e->getMessage()); }

    out(['ok' => true, 'no' => $no, 'total' => $total, 'stock' => stock_map()]);
}

function order_lines(array $doc): string {
    $t = '';
    foreach ($doc['items'] as $i) {
        $t .= sprintf("  %d × %s %s — %s\n", $i['q'], $i['name'], $i['size'], eur($i['q'] * $i['price']));
        foreach (($i['parts'] ?? []) as $c) $t .= sprintf("        · %d × %s %s\n", $c['q'], $c['name'], $c['size']);
    }
    return $t;
}
function mail_order_shop(string $no, array $d, array $s): void {
    $c = $d['customer'];
    $text = "Nova porudžbina sa sajta: $no\n\n" . order_lines($d)
        . "\nMeđuzbir: " . eur($d['subtotal']) . "\nDostava: " . ($d['shipping'] > 0 ? eur($d['shipping']) : 'besplatna')
        . "\nZA NAPLATU (pouzeće): " . eur($d['total'])
        . "\n\nKupac: {$c['name']}\nTelefon: {$c['phone']}\nAdresa: {$c['address']}, {$c['city']}"
        . ($c['email'] !== '' ? "\nE-mail: {$c['email']}" : '') . ($c['note'] !== '' ? "\nNapomena: {$c['note']}" : '')
        . "\nJezik kupca: " . strtoupper($d['lang'])
        . "\n\nPorudžbinu potvrdite u aplikaciji: " . site_url('admin/#porudzbine') . "\n";
    send_mail((string)($s['email'] ?? ''), "Nova porudžbina $no · " . eur($d['total']), $text, $c['email']);
}
function mail_order_customer(string $no, array $d, array $s): void {
    $L = $d['lang']; $co = $s['company'] ?? [];
    $T = [
        'me' => ['Potvrda porudžbine', "Poštovani/a %s,\n\nhvala na porudžbini. Broj porudžbine: %s\n\n", 'Međuzbir', 'Dostava', 'besplatna', 'Ukupno za plaćanje (pouzećem, kuriru)', "Pozvaćemo vas telefonom radi potvrde, nakon čega šaljemo paket.\n\nPravo na odustanak: kao potrošač možete odustati od ugovora u roku od 14 dana od prijema robe, bez navođenja razloga. Obrazac i uslovi: %s\n", 'Prodavac'],
        'en' => ['Order confirmation', "Dear %s,\n\nthank you for your order. Order number: %s\n\n", 'Subtotal', 'Delivery', 'free', 'Total to pay (cash on delivery)', "We will call you to confirm the order and then ship your parcel.\n\nRight of withdrawal: as a consumer you may withdraw from the contract within 14 days of receiving the goods, without giving a reason. Form and terms: %s\n", 'Seller'],
        'ru' => ['Подтверждение заказа', "Здравствуйте, %s!\n\nСпасибо за заказ. Номер заказа: %s\n\n", 'Сумма товаров', 'Доставка', 'бесплатно', 'Итого к оплате (наложенным платежом, курьеру)', "Мы позвоним вам для подтверждения и затем отправим посылку.\n\nПраво на отказ: как потребитель вы можете отказаться от договора в течение 14 дней с момента получения товара без объяснения причин. Форма и условия: %s\n", 'Продавец'],
    ][$L];
    $text = sprintf($T[1], $d['customer']['name'], $no) . order_lines($d)
        . "\n{$T[2]}: " . eur($d['subtotal']) . "\n{$T[3]}: " . ($d['shipping'] > 0 ? eur($d['shipping']) : $T[4]) . "\n{$T[5]}: " . eur($d['total']) . "\n\n"
        . sprintf($T[6], site_url('#uslovi-kupovine'))
        . "\n{$T[7]}: " . ($co['name'] ?? '') . ', ' . ($co['address'] ?? '') . (!empty($co['pib']) && $co['pib'] !== '—' ? ', PIB ' . $co['pib'] : '')
        . "\n" . ($s['phone'] ?? '') . ' · ' . ($s['email'] ?? '') . "\n" . site_url('') . "\n";
    send_mail($d['customer']['email'], "{$T[0]} $no — SOFIA Crna Gora", $text, (string)($s['email'] ?? ''));
}
function site_url(string $path): string {
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $base = rtrim(str_replace('\\', '/', dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/api/index.php'))), '/');
    return ($https ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . $base . '/' . $path;
}

/* ---------- OBRASCI: upit, narudžba preko fakture, izjava o odustanku ---------- */
function api_form(): void {
    same_origin();
    $in = body(60000);
    $type = (string)($in['type'] ?? '');
    if (!in_array($type, ['inq', 'b2b', 'wd'], true)) fail(422, 'type');
    if (!empty($in['website'])) out(['ok' => true]);    // zamka za robote
    if (!throttle(ip_key('form'), 6, 600)) fail(429, 'slow_down');
    $f = is_array($in['data'] ?? null) ? $in['data'] : [];
    $s = settings(); $shop = (string)($s['email'] ?? ''); $now = now_iso();

    if ($type === 'inq') {
        $d = ['name' => one_line($f['name'] ?? '', 80), 'phone' => one_line($f['phone'] ?? '', 30), 'email' => strtolower(one_line($f['email'] ?? '', 190)),
              'type' => in_array($f['type'] ?? '', ['t1', 't2', 't3', 't4', 't5'], true) ? $f['type'] : 't5', 'msg' => str_clean($f['msg'] ?? '', 3000), 'source' => 'web'];
        if (mb_strlen($d['name']) < 2 || $d['msg'] === '') fail(422, 'fields');
        if (!valid_phone($d['phone'])) fail(422, 'phone');
        if ($d['email'] !== '' && !valid_email($d['email'])) fail(422, 'email');
        $id = 'INQ-' . strtoupper(bin2hex(random_bytes(5)));
        q("INSERT INTO sf_docs (kind, id, created_at, status, data) VALUES ('inq', ?, ?, 'new', ?)", [$id, iso_to_sql($now), je($d)]);
        change('inq', $id);
        try { send_mail($shop, 'Novi upit sa sajta — ' . $d['name'], "Upit sa sajta\n\nIme: {$d['name']}\nTelefon: {$d['phone']}\nE-mail: " . ($d['email'] ?: '—') . "\n\n{$d['msg']}\n\nOdgovorite iz aplikacije: " . site_url('admin/#upiti') . "\n", $d['email']); } catch (Throwable $e) {}
        out(['ok' => true]);
    }

    if ($type === 'b2b') {
        $d = ['source' => 'web', 'discount' => 0, 'invoiceNo' => ''];
        foreach (['company' => 120, 'pib' => 20, 'pdv' => 30, 'address' => 160, 'city' => 60, 'person' => 80, 'phone' => 30, 'email' => 190] as $k => $max) $d[$k] = one_line($f[$k] ?? '', $max);
        $d['email'] = strtolower($d['email']);
        $d['sector'] = in_array($f['sector'] ?? '', ['retail', 'pharm', 'hotel', 'horeca', 'office', 'clean', 'other'], true) ? $f['sector'] : 'other';
        $d['note'] = str_clean($f['note'] ?? '', 1500);
        $d['pib'] = preg_replace('/\s+/', '', $d['pib']);
        foreach (['company', 'address', 'city', 'person'] as $k) if ($d[$k] === '') fail(422, 'fields');
        if (!preg_match('/^(\d{8}|\d{13})$/', $d['pib'])) fail(422, 'pib');
        if (!valid_phone($d['phone'])) fail(422, 'phone');
        if (!valid_email($d['email'])) fail(422, 'email');
        $items = []; $ids = [];
        foreach ((is_array($f['items'] ?? null) ? $f['items'] : []) as $it) {
            $pid = $it['id'] ?? null; $qty = $it['q'] ?? 0;
            if (!valid_id($pid) || !is_int($qty) || $qty < 1 || $qty > 9999 || isset($ids[$pid])) fail(422, 'items');
            $ids[$pid] = 1; $items[] = ['id' => $pid, 'q' => $qty];
        }
        if (!$items || count($items) > 60) fail(422, 'items');
        $ph = implode(',', array_fill(0, count($ids), '?'));
        $names = [];
        foreach (q("SELECT * FROM sf_products WHERE active = 1 AND id IN ($ph)", array_keys($ids)) as $r) { $p = product_row($r); $names[$r['id']] = ($p['name']['me'] ?? $r['id']) . ' ' . ($p['size'] ?? ''); }
        if (count($names) !== count($ids)) fail(422, 'items');
        $d['items'] = $items; $d['log'] = [['t' => $now, 's' => 'Narudžba primljena sa sajta']];
        $id = 'B2B-' . strtoupper(bin2hex(random_bytes(5)));
        q("INSERT INTO sf_docs (kind, id, created_at, status, data) VALUES ('b2b', ?, ?, 'new', ?)", [$id, iso_to_sql($now), je($d)]);
        change('b2b', $id);
        $lines = ''; foreach ($items as $it) $lines .= "  {$it['q']} × {$names[$it['id']]}\n";
        try {
            send_mail($shop, 'Narudžba preko fakture — ' . $d['company'], "Firma: {$d['company']}\nPIB: {$d['pib']}" . ($d['pdv'] ? "\nPDV broj: {$d['pdv']}" : '') . "\nAdresa: {$d['address']}, {$d['city']}\nKontakt: {$d['person']}, {$d['phone']}, {$d['email']}\n\n$lines" . ($d['note'] ? "\nNapomena: {$d['note']}\n" : '') . "\nPonudu pripremite u aplikaciji: " . site_url('admin/#upiti') . "\n", $d['email']);
        } catch (Throwable $e) {}
        out(['ok' => true]);
    }

    // izjava o odustanku od ugovora
    $d = ['source' => 'web'];
    foreach (['order' => 40, 'name' => 80, 'email' => 190, 'address' => 200, 'account' => 60] as $k => $max) $d[$k] = one_line($f[$k] ?? '', $max);
    $d['email'] = strtolower($d['email']);
    $d['items'] = str_clean($f['items'] ?? '', 1500);
    $d['received'] = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)($f['received'] ?? '')) ? $f['received'] : '';
    foreach (['order', 'name', 'address', 'items'] as $k) if ($d[$k] === '') fail(422, 'fields');
    if (!valid_email($d['email'])) fail(422, 'email');
    $id = 'WD-' . strtoupper(bin2hex(random_bytes(5)));
    q("INSERT INTO sf_docs (kind, id, created_at, status, data) VALUES ('wd', ?, ?, 'new', ?)", [$id, iso_to_sql($now), je($d)]);
    change('wd', $id);
    $lang = in_array($in['lang'] ?? '', ['me', 'en', 'ru'], true) ? $in['lang'] : 'me';
    $when = date('d.m.Y. H:i');
    try {
        send_mail($shop, 'Izjava o odustanku — porudžbina ' . $d['order'], "Kupac: {$d['name']}\nE-mail: {$d['email']}\nPorudžbina: {$d['order']}" . ($d['received'] ? "\nRoba primljena: {$d['received']}" : '') . "\nAdresa: {$d['address']}\nProizvodi: {$d['items']}" . ($d['account'] ? "\nRačun za povraćaj: {$d['account']}" : '') . "\n\nRok za povraćaj novca je 14 dana od prijema ove izjave.\n" . site_url('admin/#upiti') . "\n", $d['email']);
        // potvrda prijema izjave kupcu na trajnom mediju (obaveza trgovca kad se izjava daje preko sajta)
        $T = [
            'me' => ['Potvrda prijema izjave o odustanku', "Poštovani/a %s,\n\npotvrđujemo da smo %s primili vašu izjavu o odustanku od ugovora za porudžbinu %s.\n\nProizvodi: %s\n\nRobu vratite u roku od 14 dana od dana slanja izjave. Novac vraćamo najkasnije u roku od 14 dana od prijema izjave, a možemo zadržati povraćaj dok ne primimo robu ili dokaz da je poslata.\n\n%s\n%s · %s\n"],
            'en' => ['Confirmation of receipt of your withdrawal', "Dear %s,\n\nwe confirm that on %s we received your statement of withdrawal from the contract for order %s.\n\nProducts: %s\n\nPlease return the goods within 14 days of sending the statement. We refund the payment no later than 14 days after receiving the statement, and may withhold the refund until we receive the goods or proof that they were sent.\n\n%s\n%s · %s\n"],
            'ru' => ['Подтверждение получения заявления об отказе', "Здравствуйте, %s!\n\nПодтверждаем, что %s мы получили ваше заявление об отказе от договора по заказу %s.\n\nТовары: %s\n\nВерните товар в течение 14 дней с момента отправки заявления. Деньги возвращаем не позднее 14 дней с момента получения заявления; мы вправе задержать возврат до получения товара или подтверждения его отправки.\n\n%s\n%s · %s\n"],
        ][$lang];
        send_mail($d['email'], $T[0] . ' — SOFIA Crna Gora', sprintf($T[1], $d['name'], $when, $d['order'], $d['items'], (string)(($s['company'] ?? [])['name'] ?? 'SOFIA Crna Gora'), (string)($s['phone'] ?? ''), $shop), $shop);
    } catch (Throwable $e) {}
    out(['ok' => true]);
}
