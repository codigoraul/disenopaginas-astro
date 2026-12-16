<?php
/**
 * Recibe el informe PDF del "Diagnóstico web gratis" (hero) y lo envía por
 * correo al dueño del sitio usando la API de Resend. Copia oculta (BCC) a Raul.
 *
 * Protecciones: solo POST, mismo origen, campo trampa (honeypot), tiempo mínimo,
 * correo válido, PDF real y de tamaño acotado, límites por IP / por correo / globales.
 * La clave vive en resend-key.php (fuera de git).
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const FROM_EMAIL   = 'Diagnóstico web <diagnostico@disenopaginas.cl>';
const OWNER_COPY   = 'codigoraul@gmail.com';   // copia de cada diagnóstico enviado
const MAX_PDF      = 3 * 1024 * 1024;           // 3 MB
const MIN_SECONDS  = 8;                         // un humano tarda más que esto (el análisis dura 10-30 s)
const LIMIT_IP_HR  = 3;                         // envíos por IP por hora
const LIMIT_MAIL_D = 2;                         // envíos por correo por día
const LIMIT_ALL_D  = 150;                       // tope global diario (cuida el plan de Resend)

function fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['success' => false, 'error' => $msg]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail(405, 'Método no permitido.');

// Mismo origen
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host = strtolower((string) parse_url($origin, PHP_URL_HOST));
// El sitio publicado es diseñopaginas.cl: el navegador envía el Origin en punycode (xn--...).
// Se aceptan ambas formas, con y sin www, el dominio sin ñ y localhost para pruebas.
$allowedHosts = ['xn--diseopaginas-dhb.cl', 'diseñopaginas.cl', 'disenopaginas.cl', 'localhost', '127.0.0.1'];
$okHost = in_array(preg_replace('/^www\./', '', $host), $allowedHosts, true);
if (!$okHost) fail(403, 'Solicitud no permitida.');

// Honeypot y tiempo mínimo (si es un bot, respondemos "ok" sin enviar nada)
if (trim((string) ($_POST['empresa_web'] ?? '')) !== '') { echo json_encode(['success' => true]); exit; }
$elapsed = time() - (int) (($_POST['t'] ?? 0) / 1000);
if ($elapsed < MIN_SECONDS) { echo json_encode(['success' => true]); exit; }

// Datos
$email = trim((string) ($_POST['email'] ?? ''));
$site  = trim((string) ($_POST['url'] ?? ''));
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 120) fail(400, 'El correo no es válido.');
if (!preg_match('#^https?://[^\s<>"]{3,300}$#i', $site)) fail(400, 'La dirección del sitio no es válida.');

if (empty($_FILES['pdf']) || $_FILES['pdf']['error'] !== UPLOAD_ERR_OK) fail(400, 'Falta el informe.');
$size = (int) $_FILES['pdf']['size'];
if ($size < 1000 || $size > MAX_PDF) fail(400, 'El informe no es válido.');
$pdf = file_get_contents($_FILES['pdf']['tmp_name']);
if (substr($pdf, 0, 5) !== '%PDF-') fail(400, 'El informe no es válido.');

// Límites (archivo JSON en el directorio temporal, con bloqueo)
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$file = sys_get_temp_dir() . '/dp_diag_limits.json';
$fh = fopen($file, 'c+');
if (!$fh) fail(500, 'No pudimos procesar la solicitud.');
flock($fh, LOCK_EX);
$raw = stream_get_contents($fh);
$log = $raw ? (json_decode($raw, true) ?: []) : [];
$now = time();
$log = array_values(array_filter($log, fn($r) => $now - $r[0] < 86400));
$byIp   = count(array_filter($log, fn($r) => $r[1] === hash('sha256', $ip) && $now - $r[0] < 3600));
$byMail = count(array_filter($log, fn($r) => $r[2] === hash('sha256', strtolower($email))));
if ($byIp >= LIMIT_IP_HR || $byMail >= LIMIT_MAIL_D || count($log) >= LIMIT_ALL_D) {
    flock($fh, LOCK_UN); fclose($fh);
    fail(429, 'Ya enviamos varios diagnósticos. Inténtalo más tarde o escríbenos por WhatsApp.');
}

// Clave de Resend
$keyFile = __DIR__ . '/resend-key.php';
if (!is_file($keyFile)) { flock($fh, LOCK_UN); fclose($fh); fail(500, 'El envío no está configurado.'); }
require $keyFile;

$domain = preg_replace('/^www\./i', '', (string) parse_url($site, PHP_URL_HOST));
if ($domain === '') $domain = $site;
$siteHtml = htmlspecialchars($site, ENT_QUOTES, 'UTF-8');
// Botones: WhatsApp con mensaje listo y "Cotiza tu web" (tablas para que se vean bien en Gmail y Outlook)
$waUrl = 'https://api.whatsapp.com/send?phone=56961765268&text='
  . rawurlencode('Hola, recibí el diagnóstico web de ' . $domain . ' y quiero conversar cómo mejorarlo.');
$btn = function (string $href, string $label, string $bg, string $color, string $border): string {
    return '<td style="padding:0 10px 10px 0"><a href="' . htmlspecialchars($href, ENT_QUOTES, 'UTF-8') . '" target="_blank" '
      . 'style="display:inline-block;background:' . $bg . ';color:' . $color . ';border:2px solid ' . $border . ';'
      . 'border-radius:24px;padding:11px 22px;font-weight:bold;font-size:15px;text-decoration:none;font-family:Arial,sans-serif">'
      . $label . '</a></td>';
};
$html = '<div style="font-family:Arial,sans-serif;color:#1E2536;max-width:560px">'
  . '<h2 style="color:#2F5FA8">Tu diagnóstico web gratis</h2>'
  . '<p>Hola, adjuntamos el informe del análisis de <strong>' . $siteHtml . '</strong>: velocidad, Google, seguridad, contacto y privacidad, y si conviene arreglarlo o hacerlo nuevo.</p>'
  . '<p>Si quieres que lo mejoremos o crear tu sitio nuevo con IA, cotiza tu web sin costo: te respondo en el día.</p>'
  . '<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>'
  . $btn($waUrl, 'Escríbeme por WhatsApp', '#25D366', '#ffffff', '#25D366')
  . $btn('https://xn--diseopaginas-dhb.cl/contacto', 'Cotiza tu web', '#ffffff', '#2F5FA8', '#2F5FA8')
  . '</tr></table>'
  . '<p>También puedes responder este correo.</p>'
  . '<p style="color:#5b6478">— Equipo diseñopaginas.cl</p></div>';

$payload = json_encode([
    'from' => FROM_EMAIL,
    'to' => [$email],
    'bcc' => [OWNER_COPY],
    'reply_to' => OWNER_COPY,
    'subject' => 'Tu diagnóstico web: ' . $domain,
    'html' => $html,
    'attachments' => [['filename' => 'diagnostico-web-disenopaginas.pdf', 'content' => base64_encode($pdf)]],
]);

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . RESEND_API_KEY, 'Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 20,
]);
$resp = curl_exec($ch);
$code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($code >= 200 && $code < 300) {
    $log[] = [$now, hash('sha256', $ip), hash('sha256', strtolower($email))];
    ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($log));
    flock($fh, LOCK_UN); fclose($fh);
    echo json_encode(['success' => true]);
    exit;
}
flock($fh, LOCK_UN); fclose($fh);
error_log('enviar-diagnostico: Resend HTTP ' . $code . ' ' . substr((string) $resp, 0, 300));
fail(502, 'No pudimos enviar el correo. Inténtalo de nuevo en unos minutos.');
