<?php
/* SOFIA Crna Gora — API (jedna ulazna tačka: api/?a=<akcija>)
   Javne akcije:  boot, stock, img, order, form
   Administracija: login, logout, me, state, sync, poll, password, backup */
declare(strict_types=1);
require __DIR__ . '/lib/core.php';
require __DIR__ . '/lib/public.php';
require __DIR__ . '/lib/admin.php';

$a = (string)($_GET['a'] ?? '');
set_exception_handler(function (Throwable $e) use ($a) {
    error_log('SOFIA api[' . $a . ']: ' . $e->getMessage() . ' @ ' . basename($e->getFile()) . ':' . $e->getLine());
    if (db_in_tx()) { try { db()->rollBack(); } catch (Throwable $x) {} }
    if ($a === 'boot') { header('Content-Type: application/javascript; charset=utf-8'); header('Cache-Control: no-store'); echo 'window.SOFIA_BOOT=null;'; exit; }
    fail(500, 'server');
});
function db_in_tx(): bool { try { return sf_config() !== null && db()->inTransaction(); } catch (Throwable $e) { return false; } }

if (!sf_installed()) {
    if ($a === 'boot') { header('Content-Type: application/javascript; charset=utf-8'); header('Cache-Control: no-store'); echo 'window.SOFIA_BOOT=null;'; exit; }
    fail(503, 'not_installed');
}

switch ($a) {
    case 'boot':     api_boot(); break;
    case 'stock':    api_stock(); break;
    case 'img':      api_img(); break;
    case 'order':    api_order(); break;
    case 'form':     api_form(); break;
    case 'login':    api_login(); break;
    case 'logout':   api_logout(); break;
    case 'me':       api_me(); break;
    case 'state':    api_state(); break;
    case 'sync':     api_sync(); break;
    case 'poll':     api_poll(); break;
    case 'password': api_password(); break;
    case 'backup':   api_backup(); break;
    default:         fail(404, 'unknown_action');
}
