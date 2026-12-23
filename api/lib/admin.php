<?php
/* Administracija: prijava, učitavanje stanja, upis izmjena, osvježavanje uživo. */
declare(strict_types=1);

function api_login(): void {
    same_origin();
    $in = body(4000);
    $email = strtolower(one_line($in['email'] ?? '', 190));
    $pass = is_string($in['pass'] ?? null) ? $in['pass'] : '';
    $k1 = ip_key('login'); $k2 = 'login:' . substr(hash('sha256', $email), 0, 24);
    if (!throttle($k1, 10, 900, false) || !throttle($k2, 10, 900, false)) fail(429, 'slow_down');
    $u = q('SELECT * FROM sf_admins WHERE email = ?', [$email])->fetch();
    $okPass = $u ? password_verify($pass, $u['pass_hash']) : (password_hash($pass, PASSWORD_DEFAULT) === '');   // ista količina posla i kad nalog ne postoji
    if (!$u || !$okPass) {
        throttle($k1, 10, 900); throttle($k2, 10, 900);
        usleep(random_int(150000, 400000));
        fail(401, 'credentials');
    }
    if (password_needs_rehash($u['pass_hash'], PASSWORD_DEFAULT)) q('UPDATE sf_admins SET pass_hash = ? WHERE id = ?', [password_hash($pass, PASSWORD_DEFAULT), $u['id']]);
    session_boot();
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$u['id'];
    $_SESSION['email'] = $u['email'];
    $_SESSION['csrf'] = bin2hex(random_bytes(24));
    out(['ok' => true, 'email' => $u['email'], 'csrf' => $_SESSION['csrf']]);
}
function api_logout(): void {
    session_boot();
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail(405, 'method');
    same_origin();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) { $p = session_get_cookie_params(); setcookie(session_name(), '', ['expires' => time() - 42000, 'path' => $p['path'], 'secure' => $p['secure'], 'httponly' => true, 'samesite' => 'Strict']); }
    session_destroy();
    out(['ok' => true]);
}
function api_me(): void {
    $id = admin_id();
    if (!$id) out(['ok' => false, 'error' => 'auth']);          // 200: aplikacija samo pita „jesam li prijavljen“
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(24));
    out(['ok' => true, 'email' => $_SESSION['email'] ?? '', 'csrf' => $_SESSION['csrf']]);
}

/** Cijelo stanje za aplikaciju, u istom obliku koji aplikacija koristi u memoriji. */
function api_state(): void {
    require_admin();
    $P = []; foreach (q('SELECT * FROM sf_products ORDER BY sort, id') as $r) $P[] = product_row($r);
    $D = array_fill_keys(SF_DOC_KINDS, []);
    foreach (q('SELECT * FROM sf_docs ORDER BY created_at DESC, id DESC') as $r) $D[$r['kind']][] = doc_row($r);
    $M = []; foreach (q('SELECT * FROM sf_moves ORDER BY created_at DESC, seq DESC LIMIT 1500') as $r) $M[] = move_row($r);
    out(['ok' => true, 'rev' => rev(), 'email' => $_SESSION['email'] ?? '', 'db' => [
        'v' => 1, 'demo' => false, 'server' => true,
        'products' => $P, 'settings' => settings(),
        'orders' => $D['order'], 'b2b' => $D['b2b'], 'inquiries' => $D['inq'], 'withdrawals' => $D['wd'], 'expenses' => $D['exp'],
        'moves' => $M,
    ]]);
}

/** Izmjene nastale poslije $since (nove porudžbine sa sajta, izmjene sa drugog uređaja …). */
function changes_since(int $since): array {
    $seen = []; $out = [];
    foreach (q('SELECT kind, ref FROM sf_changes WHERE id > ? ORDER BY id LIMIT 2000', [$since]) as $c) {
        $key = $c['kind'] . '|' . $c['ref'];
        if (isset($seen[$key])) continue; $seen[$key] = 1;
        if ($c['kind'] === 'settings') { $out[] = ['kind' => 'settings', 'id' => '', 'doc' => settings()]; continue; }
        if ($c['kind'] === 'product') { $r = q('SELECT * FROM sf_products WHERE id = ?', [$c['ref']])->fetch(); $out[] = ['kind' => 'product', 'id' => $c['ref'], 'doc' => $r ? product_row($r) : null]; continue; }
        if ($c['kind'] === 'move') { $r = q('SELECT * FROM sf_moves WHERE id = ?', [$c['ref']])->fetch(); if ($r) $out[] = ['kind' => 'move', 'id' => $c['ref'], 'doc' => move_row($r)]; continue; }
        if (in_array($c['kind'], SF_DOC_KINDS, true)) {
            $r = q('SELECT * FROM sf_docs WHERE kind = ? AND id = ?', [$c['kind'], $c['ref']])->fetch();
            $out[] = ['kind' => $c['kind'], 'id' => $c['ref'], 'doc' => $r ? doc_row($r) : null];
            if ($c['kind'] === 'order' && $r) {         // uz novu web porudžbinu idu i njene stavke kretanja robe
                foreach (q('SELECT * FROM sf_moves WHERE ref = ? ORDER BY seq', [$c['ref']]) as $m) if (!isset($seen['move|' . $m['id']])) { $seen['move|' . $m['id']] = 1; $out[] = ['kind' => 'move', 'id' => $m['id'], 'doc' => move_row($m)]; }
            }
        }
    }
    return $out;
}
function api_poll(): void {
    require_admin();
    $since = max(0, (int)($_GET['since'] ?? 0));
    $rev = rev();
    out(['ok' => true, 'rev' => $rev, 'changes' => $rev > $since ? changes_since($since) : [], 'stock' => stock_map()]);
}

/** Sliku koju aplikacija pošalje kao data: URL provjerava i čuva kao fajl u /uploads. */
function save_image(string $dataUrl, string $pid): string {
    if (!preg_match('#^data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=\s]+)$#', $dataUrl, $m)) fail(422, 'image');
    $bin = base64_decode($m[2], true);
    if ($bin === false || strlen($bin) < 100 || strlen($bin) > 3000000) fail(422, 'image');
    $info = @getimagesizefromstring($bin);
    $ext = $info ? ([IMAGETYPE_PNG => 'png', IMAGETYPE_JPEG => 'jpg', IMAGETYPE_WEBP => 'webp'][$info[2]] ?? null) : null;
    if (!$ext || $info[0] < 20 || $info[1] < 20 || $info[0] > 6000 || $info[1] > 6000) fail(422, 'image');
    $dir = sf_uploads_dir();
    if (!is_dir($dir) || !is_writable($dir)) fail(500, 'uploads_dir');
    $name = 'p-' . preg_replace('/[^a-z0-9]+/', '-', strtolower($pid)) . '-' . bin2hex(random_bytes(5)) . '.' . $ext;
    if (@file_put_contents($dir . '/' . $name, $bin, LOCK_EX) === false) fail(500, 'uploads_write');
    return 'uploads/' . $name;
}
function drop_upload(?string $path): void {
    if (!$path || !preg_match('#^uploads/p-[a-z0-9-]+\.(png|jpg|webp)$#', $path)) return;
    $n = (int)q('SELECT COUNT(*) FROM sf_products WHERE data LIKE ?', ['%' . str_replace(['%', '_'], ['\%', '\_'], $path) . '%'])->fetchColumn();
    if ($n === 0) @unlink(sf_uploads_dir() . '/' . basename($path));
}

/** Upis izmjena iz aplikacije. Sve operacije iz jednog poziva idu u jednu transakciju. */
function api_sync(): void {
    require_admin(true);
    $in = body(12000000);
    $ops = is_array($in['ops'] ?? null) ? $in['ops'] : [];
    if (count($ops) > 3000) fail(413, 'too_many');
    $since = max(0, (int)($in['since'] ?? 0));
    $pdo = db(); $imgs = []; $dropped = [];
    $pdo->beginTransaction();
    foreach ($ops as $op) {
        if (!is_array($op)) fail(422, 'op');
        $t = (string)($op['op'] ?? '');
        if ($t === 'settings') {
            if (!is_array($op['data'] ?? null)) fail(422, 'settings');
            q("INSERT INTO sf_kv (k, v) VALUES ('settings', ?) ON DUPLICATE KEY UPDATE v = VALUES(v)", [je($op['data'])]);
            change('settings', '');
        } elseif ($t === 'product.put') {
            $id = $op['id'] ?? null; $d = $op['data'] ?? null;
            if (!valid_id($id) || !is_array($d)) fail(422, 'product');
            $old = q('SELECT data FROM sf_products WHERE id = ? FOR UPDATE', [$id])->fetchColumn();
            $oldImg = $old !== false ? (jd($old)['img'] ?? '') : '';
            $img = (string)($d['img'] ?? '');
            if (strpos($img, 'data:') === 0) { $d['img'] = $imgs[$id] = save_image($img, $id); }
            elseif ($img !== '' && !preg_match('#^(assets/img|uploads)/[A-Za-z0-9._-]+$#', $img)) fail(422, 'image_path');
            if ($oldImg !== '' && $oldImg !== ($d['img'] ?? '')) $dropped[] = $oldImg;
            foreach (['price', 'old', 'cost'] as $k) $d[$k] = round(max(0, (float)($d[$k] ?? 0)), 2);
            $d['min'] = (isset($d['min']) && $d['min'] !== '' && $d['min'] !== null) ? max(0, (int)$d['min']) : null;
            if (($d['cat'] ?? '') === 'set') { $d['items'] = clean_items($d['items'] ?? [], $id); $d['stockMode'] = ($d['stockMode'] ?? '') === 'own' ? 'own' : 'items'; $d['feat'] = !empty($d['feat']); }
            else unset($d['items'], $d['stockMode'], $d['feat']);
            $active = !isset($d['active']) || $d['active'] !== false ? 1 : 0; $sort = (int)($d['order'] ?? 0);
            unset($d['id'], $d['stock'], $d['active'], $d['order']);          // ove vrijednosti žive u kolonama
            if ($old === false) q('INSERT INTO sf_products (id, sort, active, stock, data, updated_at) VALUES (?, ?, ?, 0, ?, UTC_TIMESTAMP())', [$id, $sort, $active, je($d)]);
            else q('UPDATE sf_products SET sort = ?, active = ?, data = ?, updated_at = UTC_TIMESTAMP() WHERE id = ?', [$sort, $active, je($d), $id]);
            change('product', $id);
        } elseif ($t === 'product.del') {
            $id = $op['id'] ?? null; if (!valid_id($id)) fail(422, 'product');
            $old = q('SELECT data FROM sf_products WHERE id = ?', [$id])->fetchColumn();
            q('DELETE FROM sf_products WHERE id = ?', [$id]);
            if ($old !== false) $dropped[] = jd($old)['img'] ?? '';
            change('product', $id);
        } elseif ($t === 'move') {
            // stanje se mijenja isključivo razlikom (+/−), nikad upisom gotovog broja — zato istovremene prodaje sa sajta ne mogu biti „pregažene“
            $id = $op['id'] ?? null; $pid = $op['pid'] ?? null; $qty = $op['qty'] ?? null;
            if (!valid_id($id) || !valid_id($pid) || !is_int($qty) || abs($qty) > 1000000) fail(422, 'move');
            $type = in_array($op['type'] ?? '', ['prijem', 'prodaja', 'otpis', 'korekcija', 'povrat'], true) ? $op['type'] : 'korekcija';
            try {
                q('INSERT INTO sf_moves (id, created_at, pid, qty, type, note, ref, cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                  [$id, iso_to_sql($op['date'] ?? null), $pid, $qty, $type, one_line($op['note'] ?? '', 255), one_line($op['ref'] ?? '', 120), round((float)($op['cost'] ?? 0), 2)]);
            } catch (PDOException $e) { if ($e->getCode() === '23000') continue; throw $e; }   // već upisano (ponovljen zahtjev)
            q('UPDATE sf_products SET stock = GREATEST(0, stock + ?) WHERE id = ?', [$qty, $pid]);
            change('move', $id);
        } elseif ($t === 'doc.put') {
            $kind = $op['kind'] ?? ''; $id = $op['id'] ?? null; $d = $op['data'] ?? null;
            if (!in_array($kind, SF_DOC_KINDS, true) || !valid_id($id) || !is_array($d)) fail(422, 'doc');
            $status = one_line($d['status'] ?? '', 16); $date = iso_to_sql($d['date'] ?? null, 63072000);
            unset($d['no'], $d['id'], $d['date'], $d['status']);
            q('INSERT INTO sf_docs (kind, id, created_at, status, data) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status), data = VALUES(data), created_at = VALUES(created_at)', [$kind, $id, $date, $status, je($d)]);
            change($kind, $id);
        } elseif ($t === 'doc.del') {
            $kind = $op['kind'] ?? ''; $id = $op['id'] ?? null;
            if (!in_array($kind, SF_DOC_KINDS, true) || !valid_id($id)) fail(422, 'doc');
            q('DELETE FROM sf_docs WHERE kind = ? AND id = ?', [$kind, $id]);
            change($kind, $id);
        } else fail(422, 'op');
    }
    $pdo->commit();
    foreach ($dropped as $p) drop_upload($p);
    out(['ok' => true, 'rev' => rev(), 'changes' => changes_since($since), 'stock' => stock_map(), 'imgs' => (object)$imgs]);
}

function api_password(): void {
    $uid = require_admin(true);
    $in = body(4000);
    $old = is_string($in['old'] ?? null) ? $in['old'] : ''; $new = is_string($in['new'] ?? null) ? $in['new'] : '';
    if (!throttle(ip_key('pass'), 8, 900)) fail(429, 'slow_down');
    $u = q('SELECT * FROM sf_admins WHERE id = ?', [$uid])->fetch();
    if (!$u || !password_verify($old, $u['pass_hash'])) fail(403, 'credentials');
    if (mb_strlen($new) < 10 || mb_strlen($new) > 200) fail(422, 'weak');
    q('UPDATE sf_admins SET pass_hash = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $uid]);
    session_regenerate_id(true);
    out(['ok' => true]);
}

/** Rezervna kopija: svi podaci prodavnice kao jedan JSON fajl (bez lozinki). */
function api_backup(): void {
    require_admin();
    $P = []; foreach (q('SELECT * FROM sf_products ORDER BY sort, id') as $r) $P[] = product_row($r);
    $D = array_fill_keys(SF_DOC_KINDS, []);
    foreach (q('SELECT * FROM sf_docs ORDER BY created_at DESC') as $r) $D[$r['kind']][] = doc_row($r);
    $M = []; foreach (q('SELECT * FROM sf_moves ORDER BY created_at DESC, seq DESC') as $r) $M[] = move_row($r);
    header('Content-Type: application/json; charset=utf-8');
    header('Content-Disposition: attachment; filename="sofia-rezerva-' . date('Y-m-d') . '.json"');
    header('Cache-Control: no-store');
    echo json_encode(['made' => now_iso(), 'version' => SF_VERSION, 'products' => $P, 'settings' => settings(), 'orders' => $D['order'], 'b2b' => $D['b2b'], 'inquiries' => $D['inq'], 'withdrawals' => $D['wd'], 'expenses' => $D['exp'], 'moves' => $M], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    exit;
}
