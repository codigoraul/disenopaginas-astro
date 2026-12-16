<?php
/**
 * Diagnóstico web gratis: revisa desde afuera lo que cualquiera puede ver de un sitio
 * (candado forzado, protecciones del navegador, versión de PHP, plataforma, diseño y
 * complementos de WordPress, página de privacidad). No entra al sitio ni prueba claves.
 *
 * Protecciones: solo POST, mismo origen, límite por IP, solo http/https en puertos 80/443,
 * nunca a direcciones privadas o internas (se valida cada IP y cada redirección),
 * tiempo y tamaño acotados.
 */

const UA          = 'Mozilla/5.0 (compatible; DiagnosticoWeb/1.0; +https://xn--diseopaginas-dhb.cl/diagnostico-web-gratis)';
const MAX_BODY    = 1572864;   // 1,5 MB de HTML como máximo
const REQ_TIMEOUT = 6;         // segundos por petición
const DEADLINE    = 22;        // segundos en total
const MAX_PLUGINS = 6;
const LIMIT_IP_HR = 8;         // revisiones por IP por hora

$GLOBALS['dp_start'] = microtime(true);
function dp_time_left(): float { return DEADLINE - (microtime(true) - $GLOBALS['dp_start']); }

/** IP pública (no privada, no reservada, no local). */
function dp_ip_ok(string $ip): bool {
    return (bool) filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE);
}

/** Resuelve un host y devuelve una IP pública, o null si alguna es interna. */
function dp_resolve(string $host): ?string {
    if (filter_var($host, FILTER_VALIDATE_IP)) return dp_ip_ok($host) ? $host : null;
    $ips = [];
    foreach ((array) @dns_get_record($host, DNS_A | DNS_AAAA) as $r) {
        if (!empty($r['ip'])) $ips[] = $r['ip'];
        if (!empty($r['ipv6'])) $ips[] = $r['ipv6'];
    }
    if (!$ips) { $v4 = @gethostbynamel($host); if ($v4) $ips = $v4; }
    if (!$ips) return null;
    foreach ($ips as $ip) if (!dp_ip_ok($ip)) return null;
    return $ips[0];
}

/**
 * GET a una URL pública, sin seguir redirecciones (las sigue quien llama, validando cada una).
 * Devuelve ['code','headers'(minúsculas),'body','location'] o null.
 */
function dp_get(string $url, bool $wantBody = true): ?array {
    if (dp_time_left() < 1) return null;
    $p = parse_url($url);
    $scheme = strtolower($p['scheme'] ?? '');
    $host = strtolower($p['host'] ?? '');
    if (!in_array($scheme, ['http', 'https'], true) || $host === '' || isset($p['user']) || isset($p['pass'])) return null;
    $port = (int) ($p['port'] ?? ($scheme === 'https' ? 443 : 80));
    if (!in_array($port, [80, 443], true)) return null;
    $ip = dp_resolve($host);
    if ($ip === null) return null;

    $headers = []; $body = '';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RESOLVE => [$host . ':' . $port . ':' . (strpos($ip, ':') !== false ? '[' . $ip . ']' : $ip)],
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => (int) max(1, min(REQ_TIMEOUT, dp_time_left())),
        CURLOPT_USERAGENT => UA,
        CURLOPT_HTTPHEADER => ['Accept: text/html,*/*;q=0.8', 'Accept-Language: es-CL,es;q=0.9'],
        CURLOPT_ENCODING => '',
        CURLOPT_NOBODY => !$wantBody,
        CURLOPT_HEADERFUNCTION => function ($ch, $line) use (&$headers) {
            $parts = explode(':', $line, 2);
            if (count($parts) === 2) $headers[strtolower(trim($parts[0]))] = trim($parts[1]);
            return strlen($line);
        },
        CURLOPT_WRITEFUNCTION => function ($ch, $chunk) use (&$body) {
            $body .= $chunk;
            return strlen($body) > MAX_BODY ? 0 : strlen($chunk); // corta si es demasiado grande
        },
    ]);
    curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    if ($code === 0) return null;
    $loc = $headers['location'] ?? '';
    if ($loc !== '' && !preg_match('#^https?://#i', $loc)) {
        // Redirección relativa
        $base = $scheme . '://' . $host . ($port !== ($scheme === 'https' ? 443 : 80) ? ':' . $port : '');
        $loc = $base . ($loc[0] === '/' ? $loc : '/' . $loc);
    }
    return ['code' => $code, 'headers' => $headers, 'body' => $body, 'location' => $loc, 'url' => $url];
}

/** Sigue hasta 4 redirecciones validando cada salto. */
function dp_get_follow(string $url, bool $wantBody = true): ?array {
    for ($i = 0; $i < 5; $i++) {
        $r = dp_get($url, $wantBody);
        if (!$r) return null;
        if ($r['code'] >= 300 && $r['code'] < 400 && $r['location'] !== '') { $url = $r['location']; continue; }
        return $r;
    }
    return null;
}

/** Consulta pública de versiones vigentes (wordpress.org, php.net). Respuesta JSON o null. */
function dp_json(string $url): ?array {
    if (dp_time_left() < 1) return null;
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 5, CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_USERAGENT => UA, CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
    ]);
    $out = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    if ($code !== 200 || !$out) return null;
    $j = json_decode($out, true);
    return is_array($j) ? $j : null;
}

/** true si $have es más antigua que $latest (compara solo hasta donde ambas tienen números). */
function dp_older(?string $have, ?string $latest): ?bool {
    if (!$have || !$latest) return null;
    return version_compare($have, $latest, '<');
}

/** Lee la versión de PHP que declara el servidor y si aún recibe arreglos de seguridad. */
function dp_php(array $headers): array {
    $out = ['version' => null, 'supported' => null];
    $src = ($headers['x-powered-by'] ?? '') . ' ' . ($headers['server'] ?? '');
    if (!preg_match('#PHP/(\d+\.\d+(?:\.\d+)?)#i', $src, $m)) return $out;
    $out['version'] = $m[1];
    $branch = implode('.', array_slice(explode('.', $m[1]), 0, 2));
    // php.net publica las ramas que todavía reciben arreglos
    $active = dp_json('https://www.php.net/releases/active.php');
    if ($active) {
        $branches = [];
        foreach ($active as $major => $list) if (is_array($list)) $branches = array_merge($branches, array_keys($list));
        if ($branches) $out['supported'] = in_array($branch, array_map('strval', $branches), true);
    }
    // Sin respuesta de php.net: las ramas anteriores a 8.2 ya no reciben arreglos (dic. 2026)
    if ($out['supported'] === null && version_compare($branch, '8.2', '<')) $out['supported'] = false;
    return $out;
}

/** Detecta la plataforma y, si es WordPress, su versión, el diseño y los complementos visibles. */
function dp_platform(string $html, string $base): array {
    $out = ['name' => null, 'version' => null, 'latest' => null, 'outdated' => null, 'managed' => false, 'theme' => null, 'plugins' => []];
    $gen = '';
    if (preg_match('#<meta[^>]+name=["\']generator["\'][^>]*content=["\']([^"\']+)#i', $html, $m)
        || preg_match('#<meta[^>]+content=["\']([^"\']+)["\'][^>]*name=["\']generator#i', $html, $m)) $gen = html_entity_decode($m[1]);

    $isWp = stripos($gen, 'wordpress') !== false || preg_match('#/wp-(content|includes)/#i', $html);
    if ($isWp) {
        $out['name'] = 'WordPress';
        if (preg_match('#WordPress\s+(\d+\.\d+(?:\.\d+)?)#i', $gen, $m)) $out['version'] = $m[1];
        elseif (preg_match('#/wp-includes/[^"\'\s]+\?ver=(\d+\.\d+(?:\.\d+)?)#i', $html, $m)) $out['version'] = $m[1];
        $core = dp_json('https://api.wordpress.org/core/version-check/1.7/');
        $out['latest'] = $core['offers'][0]['current'] ?? null;
        $out['outdated'] = dp_older($out['version'], $out['latest']);

        // Diseño (tema)
        if (preg_match('#/wp-content/themes/([a-z0-9_-]+)/#i', $html, $m)) {
            $slug = strtolower($m[1]);
            $t = ['slug' => $slug, 'version' => null, 'latest' => null, 'outdated' => null];
            $css = dp_get(rtrim($base, '/') . '/wp-content/themes/' . $slug . '/style.css');
            if ($css && $css['code'] === 200 && preg_match('#^\s*\*?\s*Version:\s*([0-9][0-9a-z.\-]*)#mi', substr($css['body'], 0, 8192), $v)) $t['version'] = $v[1];
            $info = dp_json('https://api.wordpress.org/themes/info/1.2/?action=theme_information&request%5Bslug%5D=' . rawurlencode($slug));
            $t['latest'] = isset($info['version']) ? (string) $info['version'] : null;
            $t['outdated'] = dp_older($t['version'], $t['latest']);
            $out['theme'] = $t;
        }

        // Complementos (plugins) que se ven en el código de la portada
        preg_match_all('#/wp-content/plugins/([a-z0-9_-]+)/[^"\'\s>]*#i', $html, $mm);
        $slugs = array_slice(array_values(array_unique(array_map('strtolower', $mm[1]))), 0, MAX_PLUGINS);
        foreach ($slugs as $slug) {
            if (dp_time_left() < 3) break;
            $p = ['slug' => $slug, 'name' => null, 'version' => null, 'latest' => null, 'outdated' => null];
            $readme = dp_get(rtrim($base, '/') . '/wp-content/plugins/' . $slug . '/readme.txt');
            if ($readme && $readme['code'] === 200 && preg_match('#^\s*Stable tag:\s*([0-9][0-9a-z.\-]*)#mi', substr($readme['body'], 0, 16384), $v)) $p['version'] = $v[1];
            // Sin readme: la versión que trae el archivo del complemento (si no es la de WordPress)
            if (!$p['version'] && preg_match('#/wp-content/plugins/' . preg_quote($slug, '#') . '/[^"\'\s>]*\?ver=(\d+(?:\.\d+)+)#i', $html, $v)
                && $v[1] !== $out['version']) $p['version'] = $v[1];
            $info = dp_json('https://api.wordpress.org/plugins/info/1.2/?action=plugin_information&request%5Bslug%5D=' . rawurlencode($slug) . '&request%5Bfields%5D%5Bsections%5D=0');
            if (isset($info['version'])) {
                $p['latest'] = (string) $info['version'];
                $p['name'] = isset($info['name']) ? html_entity_decode(strip_tags((string) $info['name']), ENT_QUOTES, 'UTF-8') : null;
            }
            $p['outdated'] = dp_older($p['version'], $p['latest']);
            $out['plugins'][] = $p;
        }
        return $out;
    }

    // Otras plataformas conocidas
    $known = [
        'Wix' => '#wix\.com|wixstatic\.com#i', 'Shopify' => '#cdn\.shopify\.com|shopify#i',
        'Squarespace' => '#squarespace#i', 'Webflow' => '#webflow#i', 'Jimdo' => '#jimdo#i',
        'Joomla' => '#joomla#i', 'Drupal' => '#drupal#i', 'PrestaShop' => '#prestashop#i',
    ];
    $managed = ['Wix', 'Shopify', 'Squarespace', 'Webflow', 'Jimdo'];
    foreach ($known as $name => $re) {
        if (preg_match($re, $gen) || preg_match($re, substr($html, 0, 300000))) {
            $out['name'] = $name;
            $out['managed'] = in_array($name, $managed, true);
            if (preg_match('#(\d+(?:\.\d+)+)#', $gen, $m) && stripos($gen, $name) !== false) $out['version'] = $m[1];
            break;
        }
    }
    return $out;
}

/** Revisión completa de un sitio. */
function dp_check(string $url): array {
    $p = parse_url($url);
    $host = strtolower($p['host'] ?? '');
    $res = ['ok' => false, 'https' => ['works' => null, 'forced' => null], 'headers' => [], 'php' => null, 'platform' => null, 'privacy' => null, 'form' => null, 'consent' => null];
    if ($host === '') return $res;

    // 1 · Candado: ¿funciona https? ¿la dirección sin https lleva siempre a https?
    $sec = dp_get_follow('https://' . $host . '/');
    $res['https']['works'] = (bool) ($sec && $sec['code'] < 400 && stripos($sec['url'], 'https://') === 0);
    $plain = dp_get('http://' . $host . '/', false);
    if ($plain) {
        $res['https']['forced'] = $plain['code'] >= 300 && $plain['code'] < 400 && stripos($plain['location'], 'https://') === 0;
    }
    $page = $res['https']['works'] ? $sec : dp_get_follow('http://' . $host . '/');
    if (!$page || $page['code'] >= 400) return $res;
    $res['ok'] = true;

    // 2 · Protecciones del navegador (cabeceras)
    $h = $page['headers'];
    $res['headers'] = [
        'hsts'    => isset($h['strict-transport-security']),
        'frame'   => isset($h['x-frame-options']) || (isset($h['content-security-policy']) && stripos($h['content-security-policy'], 'frame-ancestors') !== false),
        'nosniff' => isset($h['x-content-type-options']),
    ];

    // 3 · PHP y plataforma
    $res['php'] = dp_php($h);
    $html = $page['body'];
    $base = preg_replace('#^(https?://[^/]+).*$#i', '$1', $page['url']);
    $res['platform'] = dp_platform($html, $base);

    // 4 · Contacto y privacidad (Ley 21.719): ¿formulario que pide datos? ¿enlace a la política?
    //     ¿casilla para aceptarla en el formulario? Solo lo que se ve en la portada.
    $res['form'] = false; $res['consent'] = false;
    if (preg_match_all('#<form\b.*?</form>#is', substr($html, 0, 600000), $forms)) {
        foreach (array_slice($forms[0], 0, 10) as $f) {
            if (!preg_match('#type=["\']?(email|tel)|<textarea#i', $f)) continue;   // no es un formulario de contacto
            $res['form'] = true;
            if (preg_match('#type=["\']?checkbox#i', $f) && preg_match('#privacidad|privacy|datos personales|acepto|consiento|autorizo#i', $f)) $res['consent'] = true;
        }
    }
    $res['privacy'] = (bool) preg_match('#<a\b[^>]*(href=["\'][^"\']*(privacidad|privacy|datos-personales)[^"\']*["\'][^>]*>|>[^<]{0,80}(privacidad|privacy|datos personales))#i', $html);
    return $res;
}

if (defined('DP_TEST')) return; // permite probar las funciones sin ejecutar la petición

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function dp_fail(int $code, string $msg): void { http_response_code($code); echo json_encode(['ok' => false, 'error' => $msg]); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') dp_fail(405, 'Método no permitido.');
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$oh = preg_replace('/^www\./', '', strtolower((string) parse_url($origin, PHP_URL_HOST)));
if (!in_array($oh, ['xn--diseopaginas-dhb.cl', 'diseñopaginas.cl', 'disenopaginas.cl', 'localhost', '127.0.0.1'], true)) dp_fail(403, 'Solicitud no permitida.');

$url = trim((string) ($_POST['url'] ?? ''));
if (!preg_match('#^https?://[^\s<>"]{3,300}$#i', $url)) dp_fail(400, 'La dirección no es válida.');

// Límite por IP (archivo en el directorio temporal, con bloqueo)
$ipHash = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '0');
$file = sys_get_temp_dir() . '/dp_revisar_limits.json';
$fh = fopen($file, 'c+');
if ($fh) {
    flock($fh, LOCK_EX);
    $log = json_decode((string) stream_get_contents($fh), true) ?: [];
    $now = time();
    $log = array_values(array_filter($log, fn($r) => $now - $r[0] < 3600));
    if (count(array_filter($log, fn($r) => $r[1] === $ipHash)) >= LIMIT_IP_HR) { flock($fh, LOCK_UN); fclose($fh); dp_fail(429, 'Demasiadas revisiones. Inténtalo más tarde.'); }
    $log[] = [$now, $ipHash];
    ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($log));
    flock($fh, LOCK_UN); fclose($fh);
}

echo json_encode(dp_check($url), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
