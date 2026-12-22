<?php
/* SOFIA Crna Gora — jednokratno postavljanje prodavnice.
   Radi samo dok prodavnica nije postavljena; poslije toga stranica ništa ne mijenja. */
declare(strict_types=1);
require __DIR__ . '/../api/lib/core.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
session_name('sofia_install'); session_start();
if (empty($_SESSION['tok'])) $_SESSION['tok'] = bin2hex(random_bytes(16));

$done = sf_installed(); $err = ''; $ok = false; $where = '';
$f = ['host' => 'localhost', 'name' => '', 'user' => '', 'email' => '', 'shop' => 'info@sofia.me', 'stock' => 'zero'];
$seedFile = __DIR__ . '/../api/seed/seed.json';

if (!$done && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    foreach ($f as $k => $v) $f[$k] = one_line($_POST[$k] ?? $v, 190);
    $pass = (string)($_POST['pass'] ?? ''); $pass2 = (string)($_POST['pass2'] ?? ''); $dbpass = (string)($_POST['dbpass'] ?? '');
    try {
        if (!hash_equals($_SESSION['tok'], (string)($_POST['tok'] ?? ''))) throw new RuntimeException('Stranica je istekla — osvježite je i pokušajte ponovo.');
        if ($f['name'] === '' || $f['user'] === '') throw new RuntimeException('Upišite naziv baze i korisnika baze.');
        if (!filter_var($f['email'], FILTER_VALIDATE_EMAIL)) throw new RuntimeException('E-mail za prijavu u aplikaciju nije ispravan.');
        if (!filter_var($f['shop'], FILTER_VALIDATE_EMAIL)) throw new RuntimeException('E-mail na koji stižu porudžbine nije ispravan.');
        if (mb_strlen($pass) < 10) throw new RuntimeException('Lozinka za aplikaciju mora imati najmanje 10 znakova.');
        if ($pass !== $pass2) throw new RuntimeException('Lozinke se ne poklapaju.');
        $seed = jd((string)@file_get_contents($seedFile));
        if (empty($seed['products'])) throw new RuntimeException('Nedostaje početni katalog (api/seed/seed.json).');

        $dbc = ['host' => $f['host'] ?: 'localhost', 'port' => 3306, 'name' => $f['name'], 'user' => $f['user'], 'pass' => $dbpass];
        if (strpos($dbc['host'], ':') !== false) { [$h, $p] = explode(':', $dbc['host'], 2); $dbc['host'] = $h; $dbc['port'] = (int)$p ?: 3306; }
        try { $pdo = sf_connect($dbc); }
        catch (Throwable $e) { throw new RuntimeException('Ne mogu da se povežem na bazu. Provjerite naziv baze, korisnika i lozinku (hPanel → Baze podataka).'); }

        foreach (sf_schema() as $sql) $pdo->exec($sql);
        // baza već sadrži prodavnicu (npr. podešavanja su izgubljena pri premještanju sajta): samo ponovo povezujemo, podatke ne diramo
        $reconnect = (int)$pdo->query('SELECT COUNT(*) FROM sf_admins')->fetchColumn() > 0;

        if (!$reconnect) {
        $pdo->beginTransaction();
        if ((int)$pdo->query('SELECT COUNT(*) FROM sf_products')->fetchColumn() === 0) {
            $demo = $f['stock'] === 'demo';
            $insP = $pdo->prepare('INSERT INTO sf_products (id, sort, active, stock, data, updated_at) VALUES (?, ?, 1, ?, ?, UTC_TIMESTAMP())');
            $insM = $pdo->prepare('INSERT INTO sf_moves (id, created_at, pid, qty, type, note, ref, cost) VALUES (?, UTC_TIMESTAMP(3), ?, ?, ?, ?, ?, ?)');
            foreach ($seed['products'] as $i => $p) {
                $id = (string)$p['id']; $stock = $demo ? max(0, (int)($p['stock'] ?? 0)) : 0;
                if (!$demo) $p['cost'] = 0;                 // prava nabavna cijena se upisuje pri prvom prijemu robe
                unset($p['id'], $p['stock'], $p['active'], $p['order']);
                $insP->execute([$id, $i, $stock, je($p)]);
                if ($stock > 0) $insM->execute(['MV-' . bin2hex(random_bytes(8)), $id, $stock, 'prijem', 'Početno stanje pri postavljanju', '', (float)($p['cost'] ?? 0)]);
            }
        }
        $set = $seed['settings']; $set['email'] = $f['shop'];
        $pdo->prepare("INSERT INTO sf_kv (k, v) VALUES ('settings', ?) ON DUPLICATE KEY UPDATE v = VALUES(v)")->execute([je($set)]);
        $pdo->prepare('INSERT INTO sf_changes (kind, ref, t) VALUES (?, ?, UTC_TIMESTAMP())')->execute(['settings', '']);
        $pdo->prepare('INSERT INTO sf_admins (email, pass_hash, created_at) VALUES (?, ?, UTC_TIMESTAMP())')->execute([strtolower($f['email']), password_hash($pass, PASSWORD_DEFAULT)]);
        $pdo->commit();
        }

        sf_data_dir(true);
        $cfg = "<?php\n/* SOFIA Crna Gora — podešavanja servera. Ovaj fajl se ne dijeli i ne ide u Git. */\nreturn " . var_export(['installed' => true, 'db' => $dbc, 'secret' => bin2hex(random_bytes(32)), 'mail_from' => ''], true) . ";\n";
        foreach (sf_config_paths() as $p) { if (@file_put_contents($p, $cfg, LOCK_EX) !== false) { @chmod($p, 0640); $where = $p; break; } }
        if ($where === '') {
            if (!$reconnect) $pdo->exec('DELETE FROM sf_admins');
            throw new RuntimeException('Ne mogu da sačuvam podešavanja na serveru (folder nema dozvolu za upis). Javite ovo onome ko postavlja sajt.');
        }
        if (function_exists('opcache_invalidate')) @opcache_invalidate($where, true);
        $ok = true; unset($_SESSION['tok']);
    } catch (Throwable $e) {
        if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
        $err = $e instanceof RuntimeException ? $e->getMessage() : 'Greška pri postavljanju: ' . $e->getMessage();
    }
}
$h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
?><!DOCTYPE html>
<html lang="sr-ME"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SOFIA · Postavljanje prodavnice</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{--green:#23533B;--deep:#163A29;--cream:#FBF7EF;--blush:#F4ECE0;--honey:#E8D4A2;--ink:#1d2b24;--muted:#6b7a71;--bad:#b4442c}
*{box-sizing:border-box}body{margin:0;font-family:Manrope,system-ui,sans-serif;background:var(--cream);color:var(--ink);line-height:1.55}
.wrap{max-width:720px;margin:0 auto;padding:44px 20px 80px}
.logo{height:34px;display:block;margin-bottom:26px}h1{font-family:"Cormorant Garamond",serif;font-size:44px;line-height:1.05;margin:0 0 10px;color:var(--deep)}
.lead{color:var(--muted);margin:0 0 30px;font-size:16px}
.card{background:#fff;border-radius:22px;padding:26px;box-shadow:0 1px 0 rgba(22,58,41,.06),0 18px 40px -28px rgba(22,58,41,.35);margin-bottom:18px}
h2{font-family:"Cormorant Garamond",serif;font-size:26px;margin:0 0 4px;color:var(--deep)}.card>p{margin:0 0 18px;color:var(--muted);font-size:14px}
label{display:block;font-weight:600;font-size:13px;margin-bottom:14px}label span{display:block;margin-bottom:6px}
input[type=text],input[type=email],input[type=password]{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #e3dccd;background:var(--cream);font:inherit;font-weight:500}
input:focus{outline:none;border-color:var(--green);background:#fff}.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:560px){.g2{grid-template-columns:1fr}h1{font-size:36px}}
.opt{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:14px;background:var(--blush);margin-bottom:10px;font-weight:500;cursor:pointer}.opt input{margin-top:4px;accent-color:var(--green)}.opt b{display:block}.opt small{color:var(--muted)}
button{width:100%;padding:16px;border:0;border-radius:999px;background:var(--green);color:var(--cream);font:inherit;font-weight:700;font-size:16px;cursor:pointer}button:hover{background:var(--deep)}
.err{background:#f8e4dd;color:var(--bad);padding:14px 16px;border-radius:14px;font-weight:600;margin-bottom:18px}
.okb{background:var(--green);color:var(--cream);border-radius:22px;padding:30px}.okb h2{color:var(--cream);font-size:34px}.okb p{color:rgba(251,247,239,.85)}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.btns a{flex:1;min-width:200px;text-align:center;padding:14px 18px;border-radius:999px;background:var(--honey);color:var(--deep);font-weight:700;text-decoration:none}.btns a.g{background:transparent;box-shadow:inset 0 0 0 1.5px rgba(251,247,239,.4);color:var(--cream)}
small.h{display:block;color:var(--muted);font-weight:500;margin-top:6px}
</style></head><body><div class="wrap">
<svg class="logo js-logo" xmlns="http://www.w3.org/2000/svg"></svg>
<?php if ($ok): ?>
<?php if (!empty($reconnect)): ?>
  <div class="okb"><h2>Prodavnica je ponovo povezana.</h2>
  <p>U ovoj bazi je već postojala postavljena prodavnica — proizvodi, porudžbine i nalog za prijavu nisu mijenjani. Prijavite se podacima koje ste i do sada koristili.</p>
  <div class="btns"><a href="../admin/">Otvori aplikaciju</a><a class="g" href="../">Otvori sajt</a></div></div>
<?php else: ?>
  <div class="okb"><h2>Prodavnica je postavljena.</h2>
  <p>Baza je napravljena, katalog od <?= count($seed['products']) ?> proizvoda je upisan i nalog za aplikaciju je otvoren. Porudžbine sa sajta od sada stižu u aplikaciju i na <?= $h($f['shop']) ?>.</p>
  <?php if ($f['stock'] !== 'demo'): ?><p><b>Sljedeći korak:</b> u aplikaciji otvorite Zalihe → Prijem robe i upišite stvarne količine i nabavne cijene. Dok to ne uradite, proizvodi su na sajtu označeni kao rasprodati.</p><?php endif; ?>
  <div class="btns"><a href="../admin/">Otvori aplikaciju</a><a class="g" href="../">Otvori sajt</a></div></div>
<?php endif; ?>
<?php elseif ($done): ?>
  <h1>Već postavljeno.</h1><p class="lead">Ova prodavnica je već postavljena i ova stranica više ništa ne mijenja.</p>
  <div class="card"><div class="btns" style="margin:0"><a href="../admin/">Otvori aplikaciju</a><a href="../" style="background:var(--blush)">Otvori sajt</a></div></div>
<?php else: ?>
  <h1>Postavljanje prodavnice</h1>
  <p class="lead">Jednom, na početku. Podatke o bazi nalazite u Hostinger hPanelu → Baze podataka. Lozinke upisujete vi — niko drugi ih ne vidi.</p>
  <?php if ($err): ?><div class="err"><?= $h($err) ?></div><?php endif; ?>
  <form method="post" autocomplete="off">
    <input type="hidden" name="tok" value="<?= $h($_SESSION['tok']) ?>">
    <div class="card"><h2>1 · Baza podataka</h2><p>MySQL baza u kojoj se čuvaju proizvodi, porudžbine i stanje robe.</p>
      <div class="g2"><label><span>Naziv baze</span><input type="text" name="name" value="<?= $h($f['name']) ?>" placeholder="u123456789_sofia" required></label>
      <label><span>Korisnik baze</span><input type="text" name="user" value="<?= $h($f['user']) ?>" placeholder="u123456789_sofia" required></label></div>
      <div class="g2"><label><span>Lozinka baze</span><input type="password" name="dbpass" autocomplete="new-password" required></label>
      <label><span>Server baze</span><input type="text" name="host" value="<?= $h($f['host']) ?>"><small class="h">Na Hostingeru ostaje „localhost“.</small></label></div></div>
    <div class="card"><h2>2 · Nalog za aplikaciju</h2><p>Ovim podacima se prijavljujete na <?= $h(preg_replace('#/install/?.*$#', '/admin/', strtok($_SERVER['REQUEST_URI'] ?? '/install/', '?'))) ?></p>
      <label><span>E-mail za prijavu</span><input type="email" name="email" value="<?= $h($f['email']) ?>" required></label>
      <div class="g2"><label><span>Lozinka (najmanje 10 znakova)</span><input type="password" name="pass" minlength="10" autocomplete="new-password" required></label>
      <label><span>Ponovite lozinku</span><input type="password" name="pass2" minlength="10" autocomplete="new-password" required></label></div></div>
    <div class="card"><h2>3 · Prodavnica</h2><p>Može se kasnije promijeniti u aplikaciji → Podešavanja sajta.</p>
      <label><span>E-mail na koji stižu porudžbine i upiti</span><input type="email" name="shop" value="<?= $h($f['shop']) ?>" required></label>
      <label style="margin-bottom:8px"><span>Početno stanje robe</span></label>
      <label class="opt"><input type="radio" name="stock" value="zero" <?= $f['stock'] !== 'demo' ? 'checked' : '' ?>><span><b>Prazno — stvarne količine upisujem sam/a</b><small>Preporučeno. Stanje je 0 dok u aplikaciji ne upišete prijem robe, pa niko ne može poručiti nešto čega nema.</small></span></label>
      <label class="opt"><input type="radio" name="stock" value="demo" <?= $f['stock'] === 'demo' ? 'checked' : '' ?>><span><b>Probne količine iz prikaza</b><small>Samo za isprobavanje. Količine i nabavne cijene nisu stvarne i treba ih ispraviti prije prve prave porudžbine.</small></span></label></div>
    <button type="submit">Postavi prodavnicu</button>
  </form>
<?php endif; ?>
</div>
<script src="../assets/js/logo.js"></script>
<script>(function(){var L=window.SOFIA_LOGO;if(!L)return;document.querySelectorAll('.js-logo').forEach(function(s){s.setAttribute('viewBox',L.vb);s.innerHTML=L.paths.map(function(d){return '<path fill="#23533B" fill-rule="evenodd" d="'+d+'"/>'}).join('')})})();</script>
</body></html>
