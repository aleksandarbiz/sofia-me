<?php
/* SOFIA Crna Gora — zajedničke funkcije API-ja.
   Ovaj fajl se nikad ne otvara direktno (zabranjeno u api/lib/.htaccess). */
declare(strict_types=1);

const SF_VERSION = '1.0.0';
const SF_DOC_KINDS = ['order', 'b2b', 'inq', 'wd', 'exp'];

error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('log_errors', '1');
date_default_timezone_set('Europe/Podgorica');
mb_internal_encoding('UTF-8');

/* ---------- konfiguracija ---------- */
/** Privatni folder IZNAD javnog (public_html): podešavanja, fotografije dodate kroz aplikaciju i sesije.
    Tu ih objava nove verzije sajta iz Gita ne može obrisati ni pregaziti. */
function sf_root(): string { return dirname(__DIR__, 2); }
function sf_data_dir(bool $create = false): ?string {
    static $dir = false;
    if ($dir !== false && !$create) return $dir;
    $d = dirname(sf_root()) . '/sofia-data';
    if (!@is_dir($d) && $create) { @mkdir($d, 0750, true); }
    return $dir = (@is_dir($d) && @is_writable($d)) ? $d : null;
}
function sf_config_paths(): array {
    return [dirname(sf_root()) . '/sofia-data/config.php',   // iznad javnog foldera (poželjno)
            sf_root() . '/api/config.php'];                   // rezerva: api/config.php (zaštićen .htaccess-om)
}
function sf_uploads_dir(): string {
    $d = sf_data_dir();
    $u = $d ? $d . '/uploads' : sf_root() . '/uploads';
    if (!@is_dir($u)) @mkdir($u, 0755, true);
    return $u;
}
function sf_config(): ?array {
    static $cfg = false;
    if ($cfg !== false) return $cfg;
    foreach (sf_config_paths() as $p) {
        if (is_file($p)) { $c = include $p; if (is_array($c) && !empty($c['db'])) return $cfg = $c; }
    }
    return $cfg = null;
}
function sf_installed(): bool { $c = sf_config(); return $c !== null && !empty($c['installed']); }

/* ---------- baza ---------- */
function sf_connect(array $d): PDO {
    $dsn = 'mysql:host=' . ($d['host'] ?? 'localhost') . ';port=' . (int)($d['port'] ?? 3306) . ';dbname=' . $d['name'] . ';charset=utf8mb4';
    $pdo = new PDO($dsn, $d['user'], $d['pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_STRINGIFY_FETCHES => false,
    ]);
    $pdo->exec("SET time_zone = '+00:00'");
    return $pdo;
}
function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = sf_config();
    if (!$c) fail(503, 'not_installed');
    try { $pdo = sf_connect($c['db']); }
    catch (Throwable $e) { error_log('SOFIA db: ' . $e->getMessage()); fail(503, 'db_unavailable'); }
    return $pdo;
}
function q(string $sql, array $args = []): PDOStatement { $st = db()->prepare($sql); $st->execute($args); return $st; }

function sf_schema(): array {
    $o = ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    return [
        "CREATE TABLE IF NOT EXISTS sf_products (
            id VARCHAR(64) NOT NULL PRIMARY KEY,
            sort INT NOT NULL DEFAULT 0,
            active TINYINT(1) NOT NULL DEFAULT 1,
            stock INT NOT NULL DEFAULT 0,
            data MEDIUMTEXT NOT NULL,
            updated_at DATETIME NOT NULL
        )$o",
        "CREATE TABLE IF NOT EXISTS sf_docs (
            kind VARCHAR(12) NOT NULL,
            id VARCHAR(64) NOT NULL,
            created_at DATETIME(3) NOT NULL,
            status VARCHAR(16) NOT NULL DEFAULT '',
            data MEDIUMTEXT NOT NULL,
            PRIMARY KEY (kind, id),
            KEY k_created (kind, created_at)
        )$o",
        "CREATE TABLE IF NOT EXISTS sf_moves (
            id VARCHAR(40) NOT NULL PRIMARY KEY,
            seq BIGINT UNSIGNED NOT NULL AUTO_INCREMENT UNIQUE,
            created_at DATETIME(3) NOT NULL,
            pid VARCHAR(64) NOT NULL,
            qty INT NOT NULL,
            type VARCHAR(16) NOT NULL,
            note VARCHAR(255) NOT NULL DEFAULT '',
            ref VARCHAR(120) NOT NULL DEFAULT '',
            cost DECIMAL(10,2) NOT NULL DEFAULT 0,
            KEY k_pid (pid), KEY k_created (created_at)
        )$o",
        "CREATE TABLE IF NOT EXISTS sf_kv (
            k VARCHAR(40) NOT NULL PRIMARY KEY,
            v MEDIUMTEXT NOT NULL
        )$o",
        "CREATE TABLE IF NOT EXISTS sf_changes (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            kind VARCHAR(12) NOT NULL,
            ref VARCHAR(64) NOT NULL,
            t DATETIME NOT NULL
        )$o",
        "CREATE TABLE IF NOT EXISTS sf_admins (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(190) NOT NULL UNIQUE,
            pass_hash VARCHAR(255) NOT NULL,
            created_at DATETIME NOT NULL
        )$o",
        "CREATE TABLE IF NOT EXISTS sf_throttle (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            k VARCHAR(80) NOT NULL,
            t INT UNSIGNED NOT NULL,
            KEY k_kt (k, t)
        )$o",
    ];
}

/* ---------- odgovori ---------- */
function out($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function fail(int $code, string $err, array $extra = []): void { out(['ok' => false, 'error' => $err] + $extra, $code); }

function body(int $max = 4000000): array {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail(405, 'method');
    $ct = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
    if (strpos($ct, 'application/json') !== 0) fail(415, 'content_type');   // obični HTML obrasci sa drugih sajtova ne prolaze
    $raw = file_get_contents('php://input', false, null, 0, $max + 1);
    if ($raw === false || strlen($raw) > $max) fail(413, 'too_large');
    $j = json_decode($raw, true);
    if (!is_array($j)) fail(400, 'json');
    return $j;
}
function same_origin(): void {
    $o = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($o === '') return;                              // stariji pregledači ne šalju Origin za isti sajt
    $h = parse_url($o, PHP_URL_HOST);
    $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    if (!$h || strcasecmp($h, $host) !== 0) fail(403, 'origin');
}

/* ---------- pomoćne ---------- */
function jd(?string $s): array { $a = json_decode((string)$s, true); return is_array($a) ? $a : []; }
function je($v): string { return json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); }
function now_iso(): string { return gmdate('Y-m-d\TH:i:s') . '.' . sprintf('%03d', (int)(fmod(microtime(true), 1) * 1000)) . 'Z'; }
function iso_to_sql(?string $iso, int $maxFuture = 86400): string {
    $t = $iso ? strtotime($iso) : false;
    if ($t === false || $t < 946684800 || $t > time() + $maxFuture) { $t = time(); $iso = null; }
    $ms = ($iso && preg_match('/\.(\d{3})/', $iso, $m)) ? $m[1] : '000';
    return gmdate('Y-m-d H:i:s', $t) . '.' . $ms;
}
function sql_to_iso(string $s): string { return str_replace(' ', 'T', strlen($s) > 19 ? substr($s, 0, 23) : $s . '.000') . 'Z'; }
function str_clean($v, int $max): string {
    if (!is_scalar($v)) return '';
    $s = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string)$v) ?? '');
    return mb_substr($s, 0, $max);
}
function one_line($v, int $max): string { return str_clean(preg_replace('/\s+/u', ' ', is_scalar($v) ? (string)$v : '') ?? '', $max); }
function valid_id($v): bool { return is_string($v) && preg_match('/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/', $v) === 1; }
function client_ip(): string { return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'; }
function ip_key(string $scope): string {
    $c = sf_config();
    return $scope . ':' . substr(hash('sha256', client_ip() . '|' . ($c['secret'] ?? '')), 0, 24);
}
/** Najviše $max pokušaja u $window sekundi; vraća false kad je granica pređena. */
function throttle(string $key, int $max, int $window, bool $count = true): bool {
    $now = time();
    if (random_int(1, 50) === 1) q('DELETE FROM sf_throttle WHERE t < ?', [$now - 86400]);
    $n = (int)q('SELECT COUNT(*) FROM sf_throttle WHERE k = ? AND t > ?', [$key, $now - $window])->fetchColumn();
    if ($n >= $max) return false;
    if ($count) q('INSERT INTO sf_throttle (k, t) VALUES (?, ?)', [$key, $now]);
    return true;
}
function change(string $kind, string $ref): void { q('INSERT INTO sf_changes (kind, ref, t) VALUES (?, ?, UTC_TIMESTAMP())', [$kind, $ref]); }
function rev(): int { return (int)q('SELECT COALESCE(MAX(id), 0) FROM sf_changes')->fetchColumn(); }

function settings(): array { $v = q("SELECT v FROM sf_kv WHERE k = 'settings'")->fetchColumn(); return jd($v ?: '{}'); }

/** Proizvod iz baze u oblik koji koriste sajt i aplikacija (stanje iz kolone je mjerodavno). */
function product_row(array $r): array {
    $p = jd($r['data']);
    $p['id'] = $r['id']; $p['stock'] = (int)$r['stock']; $p['active'] = (bool)$r['active']; $p['order'] = (int)$r['sort'];
    return $p;
}
/* ---------- setovi ----------
   Set je proizvod kategorije „set“ sa spiskom proizvoda koje sadrži (items).
   stockMode 'items' (podrazumijevano): set nema svoje stanje — pakuje se iz zaliha proizvoda u njemu.
   stockMode 'own': set je unaprijed upakovan i vodi se kao zaseban artikal. */
function clean_items($items, string $selfId): array {
    $out = []; $seen = [];
    foreach ((is_array($items) ? $items : []) as $it) {
        $id = is_array($it) ? ($it['id'] ?? null) : null; $qty = is_array($it) ? (int)($it['q'] ?? 0) : 0;
        if (!valid_id($id) || $id === $selfId || isset($seen[$id]) || $qty < 1 || $qty > 99) continue;
        $seen[$id] = 1; $out[] = ['id' => $id, 'q' => $qty];
        if (count($out) >= 30) break;
    }
    return $out;
}
/** Proizvodi čije se stanje skida kad se proda jedan komad ovog artikla (null = običan artikal sa svojim stanjem). */
function bundle_parts(array $p): ?array {
    if (($p['cat'] ?? '') !== 'set' || ($p['stockMode'] ?? 'items') === 'own') return null;
    $items = clean_items($p['items'] ?? [], (string)($p['id'] ?? ''));
    return $items ?: null;
}

function doc_row(array $r): array {
    $d = jd($r['data']);
    $d[$r['kind'] === 'order' ? 'no' : 'id'] = $r['id'];
    $d['date'] = sql_to_iso($r['created_at']);
    if ($r['status'] !== '') $d['status'] = $r['status'];
    return $d;
}
function move_row(array $r): array {
    return ['id' => $r['id'], 'date' => sql_to_iso($r['created_at']), 'pid' => $r['pid'], 'qty' => (int)$r['qty'], 'type' => $r['type'], 'note' => $r['note'], 'ref' => $r['ref'], 'cost' => (float)$r['cost']];
}
function stock_map(): array {
    $m = [];
    foreach (q('SELECT id, stock FROM sf_products') as $r) $m[$r['id']] = (int)$r['stock'];
    return $m;
}

/* ---------- sesija administratora ---------- */
function session_boot(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $life = 60 * 60 * 24 * 30;
    ini_set('session.gc_maxlifetime', (string)$life);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    $d = sf_data_dir();
    if ($d) {                                           // vlastiti folder za sesije: prijava traje 30 dana, bez obzira na podešavanja hostinga
        $sp = $d . '/sessions';
        if (@is_dir($sp) || @mkdir($sp, 0700, true)) { session_save_path($sp); ini_set('session.gc_probability', '1'); ini_set('session.gc_divisor', '100'); }
    }
    session_name('sofia_admin');
    session_set_cookie_params(['lifetime' => $life, 'path' => '/', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Strict']);
    session_start();
}
function admin_id(): ?int { session_boot(); return isset($_SESSION['uid']) ? (int)$_SESSION['uid'] : null; }
function require_admin(bool $write = false): int {
    $id = admin_id();
    if (!$id) fail(401, 'auth');
    if ($write) {
        same_origin();
        $t = $_SERVER['HTTP_X_CSRF'] ?? '';
        if (!is_string($t) || $t === '' || !hash_equals((string)($_SESSION['csrf'] ?? ''), $t)) fail(403, 'csrf');
    }
    return $id;
}

/* ---------- e-pošta ---------- */
function mail_from(): string {
    $c = sf_config();
    if (!empty($c['mail_from'])) return $c['mail_from'];
    $host = preg_replace('/^www\./', '', preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? 'localhost'));
    return 'porudzbine@' . $host;
}
function send_mail(string $to, string $subject, string $text, string $replyTo = ''): bool {
    $to = one_line($to, 190);
    if (!filter_var($to, FILTER_VALIDATE_EMAIL)) return false;
    $c = sf_config();
    $from = mail_from();
    $h = ['MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit',
          'From: =?UTF-8?B?' . base64_encode('SOFIA Crna Gora') . '?= <' . $from . '>'];
    $replyTo = one_line($replyTo, 190);
    if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $h[] = 'Reply-To: ' . $replyTo;
    $subj = '=?UTF-8?B?' . base64_encode(one_line($subject, 150)) . '?=';
    if (!empty($c['mail_log'])) {                       // lokalno testiranje: poruke se upisuju u fajl umjesto slanja
        @file_put_contents($c['mail_log'], je(['to' => $to, 'subject' => one_line($subject, 150), 'text' => $text, 'reply' => $replyTo]) . "\n", FILE_APPEND);
        return true;
    }
    try { return @mail($to, $subj, str_replace("\r\n", "\n", $text), implode("\r\n", $h), '-f' . $from); }
    catch (Throwable $e) { error_log('SOFIA mail: ' . $e->getMessage()); return false; }
}
function eur($n): string { return number_format((float)$n, 2, ',', '.') . ' €'; }
