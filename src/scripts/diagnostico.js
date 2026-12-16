// Diagnóstico web gratis: analiza con Google PageSpeed, arma el PDF y lo envía por correo
// (PHP + Resend). Lo usan el modal del hero y la landing /diagnostico-web-gratis.
const KEY = import.meta.env.PUBLIC_PSI_KEY;
const ENDPOINT = '/enviar-diagnostico.php';

// Llama a PageSpeed (móvil). Lanza Error si Google no puede cargar el sitio.
async function runPsi(url) {
  const api = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', url);
  api.searchParams.set('strategy', 'mobile');
  api.searchParams.set('locale', 'es');
  ['performance', 'accessibility', 'best-practices', 'seo'].forEach(c => api.searchParams.append('category', c));
  if (KEY) api.searchParams.set('key', KEY);
  // La respuesta de PageSpeed es grande (cientos de KB) y tarda ~20 s: en algunas redes
  // llega cortada ("Content-Length ... exceeds response body"). Si pasa, se reintenta.
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise(r => setTimeout(r, 1500 * attempt));
    try {
      const res = await fetch(api, { cache: 'no-store' });
      const data = await res.json();
      if (res.ok) return data;
      const err = new Error(data?.error?.message || 'Error ' + res.status);
      if (res.status < 500) throw Object.assign(err, { fatal: true }); // 4xx: reintentar no sirve
      lastErr = err;
    } catch (err) {
      if (err.fatal) throw err;
      lastErr = err; // corte de red, JSON incompleto o error 5xx: se reintenta
    }
  }
  throw lastErr;
}

// ---------- Informe: textos y criterios (todo en lenguaje simple) ----------
// Cada punto revisado vale 1 (cumple), 0,5 (a medias) o 0 (no cumple); si no aplica, no cuenta.
const T = {
  https:    { label: 'Certificado de seguridad (https)', head: 'Sin certificado de seguridad',
    bad: 'Sin candado: el navegador marca el sitio como «No seguro».', half: 'Hay archivos que cargan sin seguridad dentro del sitio.', ok: 'El sitio tiene candado de seguridad.',
    good: 'El sitio tiene certificado de seguridad (candado).', fix: 'Instalar el certificado de seguridad (https) y hacer que todo el sitio cargue por ahí.' },
  speed:    { label: 'Velocidad en celular', head: 'El sitio carga lento en el celular',
    bad: 'Carga lento en un celular: se pierden visitas.', half: 'Carga a velocidad normal, pero se puede acelerar.', ok: 'Carga rápido en celular.',
    good: 'La velocidad de carga en celular es buena.', fix: 'Acelerar la carga: optimizar imágenes, quitar código que no se usa y revisar el hosting.' },
  title:    { label: 'Título para Google (meta title)', head: 'Falta el título que ve Google',
    bad: 'Sin título: Google mostrará uno cualquiera.', half: 'El título existe, pero se puede mejorar.', ok: 'La página tiene título para Google.',
    good: 'La página tiene título para Google.', fix: 'Escribir un título claro en cada página, con el servicio y la ciudad.' },
  desc:     { label: 'Descripción para Google (meta description)', head: 'Falta la descripción que ve Google',
    bad: 'Sin descripción: Google arma un texto al azar bajo tu título.', half: 'La descripción existe, pero se puede mejorar.', ok: 'La página tiene descripción para Google.',
    good: 'La página tiene descripción para Google.', fix: 'Agregar una descripción de una o dos frases que invite a hacer clic.' },
  viewport: { label: 'Se adapta al celular', head: 'El sitio no se adapta al celular',
    bad: 'El sitio no está preparado para pantallas chicas.', half: 'Se adapta solo en parte al celular.', ok: 'El sitio se adapta al tamaño del celular.',
    good: 'El sitio se adapta al tamaño del celular.', fix: 'Hacer el sitio adaptable a celular (diseño responsive).' },
  images:   { label: 'Imágenes livianas', head: 'Imágenes demasiado pesadas',
    bad: 'Las imágenes pesan demasiado.', half: 'Algunas imágenes se pueden aligerar.', ok: 'Las imágenes están bien optimizadas.',
    good: 'Las imágenes están bien optimizadas.', fix: 'Comprimir las imágenes y usar formatos modernos (WebP) con el tamaño justo.' },
  font:     { label: 'Textos legibles', head: 'Letra demasiado chica en celular',
    bad: 'La letra es muy chica para leer en celular.', half: 'Parte de la letra es muy chica en celular.', ok: 'La letra se lee bien en celular.',
    good: 'La letra se lee bien en celular.', fix: 'Aumentar el tamaño de la letra en celular (mínimo 16 px).' },
  taps:     { label: 'Botones fáciles de tocar', head: 'Botones difíciles de tocar',
    bad: 'Botones y enlaces muy juntos o chicos para tocar.', half: 'Algunos botones están muy juntos.', ok: 'Los botones se tocan sin errores.',
    good: 'Los botones y enlaces se tocan con facilidad.', fix: 'Separar y agrandar botones y enlaces para que se toquen bien con el dedo.' },
  crawl:    { label: 'Google puede leer la página', head: 'Google no puede listar la página',
    bad: 'Google tiene bloqueado leer esta página.', half: 'Google la lee con restricciones.', ok: 'Google puede leer y listar la página.',
    good: 'Google puede leer y listar la página.', fix: 'Quitar el bloqueo que impide que Google muestre la página.' },
  alt:      { label: 'Imágenes con descripción', head: 'Imágenes sin descripción',
    bad: 'Hay imágenes sin descripción: Google y los lectores de pantalla no las entienden.', half: 'Algunas imágenes no tienen descripción.', ok: 'Las imágenes tienen descripción.',
    good: 'Las imágenes tienen descripción.', fix: 'Agregar una descripción corta a cada imagen.' },
  contrast: { label: 'Contraste de colores', head: 'Textos con poco contraste',
    bad: 'Hay textos con poco contraste, difíciles de leer.', half: 'Algunos textos tienen poco contraste.', ok: 'Los colores se leen con buen contraste.',
    good: 'Los colores se leen con buen contraste.', fix: 'Aumentar el contraste entre el texto y el fondo.' },
  links:    { label: 'Enlaces con texto claro', head: 'Enlaces con textos vagos',
    bad: 'Hay enlaces con textos vagos, como «clic aquí».', half: 'Algunos enlaces tienen textos vagos.', ok: 'Los enlaces tienen texto claro.',
    good: 'Los enlaces tienen texto claro.', fix: 'Cambiar textos como «clic aquí» por frases que describan el destino.' },
  lang:     { label: 'Idioma del sitio declarado', head: 'No se declara el idioma del sitio',
    bad: 'No se indica en qué idioma está el sitio.', half: 'El idioma está declarado con errores.', ok: 'El idioma del sitio está declarado.',
    good: 'El idioma del sitio está declarado.', fix: 'Declarar el idioma español en el código del sitio.' },
  favicon:  { label: 'Ícono de la pestaña (favicon)', head: 'Falta el ícono de la pestaña',
    bad: 'Falta el ícono que aparece en la pestaña del navegador.', half: 'El ícono tiene problemas.', ok: 'Tiene ícono en la pestaña del navegador.',
    good: 'Tiene ícono en la pestaña del navegador.', fix: 'Agregar el ícono (favicon) del sitio.' },
};
const ORDER = ['https', 'speed', 'title', 'desc', 'viewport', 'images', 'font', 'taps', 'crawl', 'alt', 'contrast', 'links', 'lang', 'favicon'];
const sKey = (v) => (v === 1 ? 'ok' : v === 0.5 ? 'half' : 'bad');
const fmt = (n, d = 1) => n.toFixed(d).replace('.', ',');

// Convierte el resultado de Lighthouse en un informe simple (sin mostrarlo en pantalla)
function buildReport(data, url, httpsFallback) {
  const lr = data.lighthouseResult, a = lr.audits;
  const sc = (id) => (a[id] && typeof a[id].score === 'number' ? a[id].score : null);
  const map = (s) => (s === null ? null : s >= 0.9 ? 1 : s >= 0.5 ? 0.5 : 0);
  const finalUrl = lr.finalUrl || url;

  // Imágenes: promedio de las revisiones de imágenes que Google entregó
  const imgScores = ['uses-optimized-images', 'modern-image-formats', 'uses-responsive-images', 'offscreen-images']
    .map(sc).filter((s) => s !== null).map(map);
  const imgAvg = imgScores.length ? imgScores.reduce((x, y) => x + y, 0) / imgScores.length : null;

  const secure = !httpsFallback && /^https:/i.test(finalUrl);
  const v = {
    https: secure ? (sc('is-on-https') === 0 ? 0.5 : 1) : 0,
    speed: map(lr.categories.performance?.score ?? null),
    title: map(sc('document-title')),
    desc: map(sc('meta-description')),
    viewport: map(sc('viewport')),
    images: imgAvg === null ? null : imgAvg >= 0.75 ? 1 : imgAvg >= 0.25 ? 0.5 : 0,
    font: map(sc('font-size')),
    taps: map(sc('tap-targets')),
    crawl: map(sc('is-crawlable')),
    alt: map(sc('image-alt')),
    contrast: map(sc('color-contrast')),
    links: map(sc('link-text')),
    lang: map(sc('html-has-lang')),
    favicon: map(sc('favicon')),
  };
  const items = ORDER.map((k) => ({ k, label: T[k].label, v: v[k] }));
  const applicable = items.filter((i) => i.v !== null);
  const full = applicable.filter((i) => i.v === 1).length;
  const half = applicable.filter((i) => i.v === 0.5).length;
  const N = applicable.length;
  const pts = full + half * 0.5;
  const nota = N ? Math.round((pts / N) * 100) : 0;

  // Hallazgos más importantes (primero lo que no cumple, en orden de importancia)
  const bad = applicable.filter((i) => i.v < 1).sort((x, y) => x.v - y.v || ORDER.indexOf(x.k) - ORDER.indexOf(y.k));
  const findings = bad.slice(0, 3).map((i) => ({ head: T[i.k].head, body: T[i.k][sKey(i.v)] }));
  applicable.filter((i) => i.v === 1).forEach((i) => {
    if (findings.length < 3) findings.push({ head: 'Buen punto de partida', body: T[i.k].good });
  });

  // Métricas de velocidad (estado según la escala de Google)
  const st = (s) => (s === null ? ['-', [138, 147, 166]] : s >= 0.9 ? ['Correcto', [12, 160, 90]] : s >= 0.5 ? ['Por mejorar', [230, 140, 0]] : ['Atrasado', [220, 60, 50]]);
  const dv = (id) => a[id]?.displayValue ?? '-';
  const metrics = [
    ['Primer contenido visible', 'first-contentful-paint', 'Algo aparece en pantalla a los ' + dv('first-contentful-paint') + '.'],
    ['Contenido principal', 'largest-contentful-paint', 'Lo más importante de la página se ve a los ' + dv('largest-contentful-paint') + ' (ideal: menos de 2,5 s).'],
    ['Respuesta al toque', 'total-blocking-time', 'La página queda "congelada" ' + dv('total-blocking-time') + ' mientras carga.'],
    ['Estabilidad visual', 'cumulative-layout-shift', 'Qué tanto "salta" el contenido al cargar: ' + dv('cumulative-layout-shift') + '.'],
    ['Llenado de pantalla', 'speed-index', 'Qué tan rápido se va completando la pantalla: ' + dv('speed-index') + '.'],
  ].map(([label, id, simple]) => { const [text, color] = st(sc(id)); return { label, simple, text, color }; });

  // Viñetas "En el celular"
  const cel = [];
  const lcp = a['largest-contentful-paint']?.numericValue;
  if (lcp) {
    const sec = lcp / 1000;
    cel.push([`El contenido principal aparece en ${fmt(sec)} segundos`, sec <= 2.5 ? 'Buena velocidad: la visita no se impacienta.' : sec <= 4 ? 'Mejorable: Google recomienda menos de 2,5 segundos.' : 'Lento: muchas personas se van si la espera pasa de 4 segundos.']);
  }
  const bytes = a['total-byte-weight']?.numericValue;
  if (bytes) {
    const mb = bytes / 1048576;
    cel.push([`La página pesa ${fmt(mb)} MB`, mb <= 1.5 ? 'Liviana: carga bien incluso con datos móviles.' : mb <= 3 ? 'Peso medio: con datos móviles puede tardar un poco.' : 'Pesada: con datos móviles tarda y gasta el plan de tus visitas.']);
  }
  if (v.font !== null) cel.push([v.font === 1 ? 'La letra se lee bien en celular' : 'La letra es muy chica en celular', v.font === 1 ? 'Nadie tiene que hacer zoom para leer.' : 'Hay que hacer zoom para leer, y muchas visitas se van.']);
  if (v.viewport !== null) cel.push([v.viewport === 1 ? 'El sitio se adapta al celular' : 'El sitio no se adapta al celular', v.viewport === 1 ? 'Se ve ordenado en pantallas chicas.' : 'Se ve como en un computador, muy pequeño.']);
  if (v.taps !== null) cel.push([v.taps === 1 ? 'Los botones se tocan sin errores' : 'Botones difíciles de tocar', v.taps === 1 ? 'Tienen buen tamaño y separación.' : 'Están muy juntos o son muy chicos para el dedo.']);

  // Viñetas "En Google"
  const goo = ['https', 'title', 'desc', 'crawl'].filter((k) => v[k] !== null)
    .map((k) => [v[k] === 1 ? T[k].label : T[k].head, T[k][sKey(v[k])]]);

  const goodList = applicable.filter((i) => i.v === 1).map((i) => T[i.k].good);
  const fixes = bad.slice(0, 8).map((i) => [T[i.k].label, T[i.k].fix]);

  let domain = finalUrl;
  try { domain = new URL(finalUrl).hostname.replace(/^www\./, ''); } catch { /* usa la url tal cual */ }
  return {
    url: finalUrl, domain,
    date: new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }),
    nota, full, half, N, pts, items, findings, metrics, cel, goo, goodList, fixes,
    screenshot: a['final-screenshot']?.details?.data || null,
  };
}

const loadImage = (src) => new Promise((resolve) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => resolve(null);
  img.src = src;
});

// Genera el PDF (marca diseñopaginas.cl) y lo devuelve como Blob
async function buildPdf(r) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, M = 16, CW = W - 2 * M, BOTTOM = 276;
  const blue = [47, 95, 168], dark = [30, 37, 54], grey = [91, 100, 120], line = [227, 231, 239];
  const green = [12, 160, 90], amber = [230, 140, 0], red = [220, 60, 50];
  const band = (n) => (n >= 80 ? green : n >= 50 ? amber : red);
  const PT = 0.3528, LH = 1.32;
  doc.setLineHeightFactor(LH);
  let y = 0;

  const font = (size, bold, color) => { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...color); };
  const lines = (s, w, size, bold) => { font(size, bold, dark); return doc.splitTextToSize(s, w); };
  const lh = (size) => size * PT * LH;
  const ensure = (h) => { if (y + h > BOTTOM) { doc.addPage(); y = 18; } };
  // Texto con su caja superior en y; devuelve alto usado
  const write = (s, x, w, size, bold, color) => {
    const ls = lines(s, w, size, bold); font(size, bold, color);
    doc.text(ls, x, y + size * PT * 0.9); return ls.length * lh(size);
  };
  const circleNum = (n, cx, cy, fill = blue) => {
    doc.setFillColor(...fill); doc.circle(cx, cy, 3.2, 'F');
    font(9, true, [255, 255, 255]); doc.text(String(n), cx, cy + 1.2, { align: 'center' });
  };
  const mark = (v, cx, cy) => {
    if (v === null) return;
    const fill = v === 1 ? green : v === 0.5 ? amber : red;
    doc.setFillColor(...fill); doc.circle(cx, cy, 2.8, 'F');
    doc.setDrawColor(255, 255, 255); doc.setLineWidth(0.55);
    if (v === 1) { doc.line(cx - 1.3, cy + 0.1, cx - 0.4, cy + 1.1); doc.line(cx - 0.4, cy + 1.1, cx + 1.5, cy - 1.2); }
    else if (v === 0) { doc.line(cx - 1.1, cy - 1.1, cx + 1.1, cy + 1.1); doc.line(cx + 1.1, cy - 1.1, cx - 1.1, cy + 1.1); }
    else { font(8, true, [255, 255, 255]); doc.text('½', cx, cy + 1.1, { align: 'center' }); }
  };
  const pill = (label, color, xRight, cy) => {
    font(7.5, true, [255, 255, 255]);
    const w = doc.getTextWidth(label) + 6;
    doc.setFillColor(...color); doc.roundedRect(xRight - w, cy - 2.7, w, 5.4, 2.7, 2.7, 'F');
    doc.text(label, xRight - w / 2, cy + 1.05, { align: 'center' });
  };
  const section = (num, kicker, title) => {
    ensure(24);
    font(8, true, blue); doc.text(num ? `${num} · ${kicker}` : kicker, M, y + 3);
    y += 6; y += write(title, M, CW, 16, true, dark) + 3;
  };
  const bullet = (head, body, x, w, dot = blue) => {
    const hl = lines(head, w - 6, 10, true), bl = lines(body, w - 6, 9, false);
    ensure(hl.length * lh(10) + bl.length * lh(9) + 3);
    doc.setFillColor(...dot); doc.circle(x + 1.3, y + 2.2, 1.1, 'F');
    let h = write(head, x + 5, w - 6, 10, true, dark);
    y += h; h = write(body, x + 5, w - 6, 9, false, grey); y += h + 2.2;
  };

  // 1 · Encabezado
  const logo = await loadImage('/assets/img/logo-disenopaginas.png');
  if (logo) {
    const c = document.createElement('canvas'); c.width = logo.naturalWidth; c.height = logo.naturalHeight;
    c.getContext('2d').drawImage(logo, 0, 0);
    doc.addImage(c.toDataURL('image/png'), 'PNG', M, 11, 40, 14.4);
  } else { font(16, true, blue); doc.text('diseñopaginas.cl', M, 20); }
  font(10, true, dark); doc.text('Informe para ' + r.domain, W - M, 16, { align: 'right' });
  font(9, false, grey); doc.text(r.date, W - M, 21.5, { align: 'right' });
  doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, 29, W - M, 29);

  // 2 · Título y bajada
  y = 38;
  y += write('Diagnóstico del sitio ' + r.domain, M, CW, 21, true, dark) + 1.5;
  y += write('Lo que se ve desde fuera, sin tecnicismos.', M, CW, 11, false, grey) + 7;

  // 3 · EN CORTO
  font(8, true, blue); doc.text('EN CORTO', M, y + 3); y += 6;
  const leftW = 54, gap = 5, rightX = M + leftW + gap, rightW = CW - leftW - gap;
  const fl = r.findings.map((f) => ({ h: lines(f.head, rightW - 16, 10, true), b: lines(f.body, rightW - 16, 8.5, false) }));
  const need = 12 + fl.reduce((s, f) => s + f.h.length * lh(10) + f.b.length * lh(8.5) + 4, 0);
  const boxH = Math.max(56, need);
  ensure(boxH + 4);
  doc.setFillColor(...dark); doc.roundedRect(M, y, leftW, boxH, 3, 3, 'F');
  font(46, true, [255, 255, 255]); doc.text(String(r.nota), M + leftW / 2, y + boxH / 2 + 4, { align: 'center' });
  doc.setFillColor(...band(r.nota)); doc.roundedRect(M + leftW / 2 - 9, y + boxH / 2 + 8, 18, 1.6, 0.8, 0.8, 'F');
  font(9, false, [200, 208, 225]);
  doc.text('de 100', M + leftW / 2, y + boxH / 2 + 16, { align: 'center' });
  doc.text('en nuestra revisión', M + leftW / 2, y + boxH / 2 + 20.5, { align: 'center' });
  doc.setFillColor(244, 246, 250); doc.roundedRect(rightX, y, rightW, boxH, 3, 3, 'F');
  font(8, true, grey); doc.text('LO MÁS IMPORTANTE', rightX + 6, y + 7);
  let fy = y + 12;
  fl.forEach((f, i) => {
    circleNum(i + 1, rightX + 9, fy + 2.6);
    font(10, true, dark); doc.text(f.h, rightX + 15, fy + 3.2);
    font(8.5, false, grey); doc.text(f.b, rightX + 15, fy + 3.2 + lh(10));
    fy += f.h.length * lh(10) + f.b.length * lh(8.5) + 4;
  });
  y += boxH + 9;

  // 4 · De dónde sale la nota
  section('', 'DE DÓNDE SALE LA NOTA', 'La nota, punto por punto');
  font(9, false, grey);
  y += write('Cada punto vale 1 si cumple, ½ si cumple a medias y 0 si no cumple. Lo que no aplica a tu sitio no cuenta.', M, CW, 9, false, grey) + 3;
  const cellW = (CW - 4) / 2, cellH = 12;
  for (let i = 0; i < r.items.length; i += 2) {
    ensure(cellH + 2);
    [r.items[i], r.items[i + 1]].forEach((it, c) => {
      if (!it) return;
      const x = M + c * (cellW + 4);
      doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.setFillColor(255, 255, 255);
      doc.roundedRect(x, y, cellW, cellH, 2, 2, 'FD');
      mark(it.v, x + 6, y + cellH / 2);
      const ls = lines(it.label, cellW - 30, 8.5, true); font(8.5, true, dark);
      doc.text(ls, x + 12, y + cellH / 2 - (ls.length - 1) * 1.7 + 1.1);
      if (it.v === null) { font(7.5, false, grey); doc.text('no aplica', x + cellW - 3, y + cellH / 2 + 1, { align: 'right' }); }
      else { font(11, true, it.v === 1 ? green : it.v === 0.5 ? amber : red); doc.text(it.v === 0.5 ? '½' : String(it.v), x + cellW - 4, y + cellH / 2 + 1.5, { align: 'right' }); }
    });
    y += cellH + 2;
  }
  y += 2;
  const sum = `${r.full} cumplidos + ${r.half} a medias = ${fmt(r.pts)} de ${r.N} puntos = nota ${r.nota} de 100`;
  const sl = lines(sum, CW - 12, 10.5, true);
  ensure(sl.length * lh(10.5) + 12);
  const sumH = sl.length * lh(10.5) + 8;
  doc.setFillColor(232, 239, 250); doc.roundedRect(M, y, CW, sumH, 2.5, 2.5, 'F');
  font(10.5, true, blue); doc.text(sl, M + 6, y + 6.2); y += sumH + 9;

  // 5 · En el celular (viñetas + captura) y tabla de velocidad
  section('1', 'EN EL CELULAR', 'Cómo se ve y qué tan rápido carga');
  let shot = null;
  if (r.screenshot) { const img = await loadImage(r.screenshot); if (img) shot = { src: r.screenshot, ratio: img.naturalWidth / img.naturalHeight }; }
  const shotH = 66, shotW = shot ? shotH * shot.ratio : 0;
  const colW = shot ? CW - shotW - 8 : CW;
  if (shot) ensure(shotH + 2);
  const yStart = y;
  r.cel.forEach(([h, b]) => bullet(h, b, M, colW));
  if (shot) {
    doc.setDrawColor(...line); doc.setLineWidth(0.3);
    const sx = W - M - shotW;
    doc.addImage(shot.src, 'JPEG', sx, yStart, shotW, shotH);
    doc.roundedRect(sx, yStart, shotW, shotH, 1.5, 1.5, 'S');
    font(7, false, grey); doc.text('Tu sitio en un celular', sx + shotW / 2, yStart + shotH + 3.5, { align: 'center' });
    y = Math.max(y, yStart + shotH + 6);
  }
  y += 3;

  // Tabla: Lo que revisamos / Estado / En simple
  ensure(14 + r.metrics.length * 11);
  doc.setFillColor(244, 246, 250); doc.rect(M, y, CW, 7, 'F');
  font(8, true, grey);
  doc.text('LO QUE REVISAMOS', M + 3, y + 4.8); doc.text('ESTADO', M + 58, y + 4.8); doc.text('EN SIMPLE', M + 86, y + 4.8);
  y += 7;
  r.metrics.forEach((m) => {
    const ls = lines(m.simple, CW - 90, 8.5, false);
    const h = Math.max(10, ls.length * lh(8.5) + 4);
    ensure(h);
    font(9, true, dark); doc.text(m.label, M + 3, y + h / 2 + 1.1);
    pill(m.text, m.color, M + 82, y + h / 2);
    font(8.5, false, grey); doc.text(ls, M + 86, y + h / 2 - (ls.length - 1) * 1.9 + 1);
    doc.setDrawColor(...line); doc.setLineWidth(0.25); doc.line(M, y + h, W - M, y + h);
    y += h;
  });
  y += 9;

  // 6 · En Google
  if (r.goo.length) {
    section('2', 'EN GOOGLE', 'Cómo te encuentra Google');
    r.goo.forEach(([h, b]) => bullet(h, b, M, CW));
    y += 5;
  }

  // 7 · Lo que está bien
  if (r.goodList.length) {
    const items = r.goodList.slice(0, 8);
    const gl = items.map((s) => lines(s, CW - 20, 9, false));
    const gh = 13 + gl.reduce((s, l) => s + l.length * lh(9) + 1.6, 0);
    ensure(gh + 4);
    doc.setFillColor(232, 247, 238); doc.roundedRect(M, y, CW, gh, 3, 3, 'F');
    doc.setDrawColor(...green); doc.setLineWidth(0.4); doc.roundedRect(M, y, CW, gh, 3, 3, 'S');
    font(10.5, true, [10, 110, 62]); doc.text('Lo que está bien:', M + 6, y + 7.5);
    let gy = y + 12;
    gl.forEach((l) => { mark(1, M + 8, gy + 1.6); font(9, false, dark); doc.text(l, M + 14, gy + 2.6); gy += l.length * lh(9) + 1.6; });
    y += gh + 9;
  }

  // 8 · Qué mejorar
  section('3', 'QUÉ MEJORAR', 'Arreglos concretos, en orden de importancia');
  if (r.fixes.length) {
    r.fixes.forEach(([h, b], i) => {
      const hl = lines(b, CW - 14, 9, false);
      ensure(lh(10) + hl.length * lh(9) + 4);
      circleNum(i + 1, M + 3.5, y + 3);
      let u = write(h, M + 11, CW - 12, 10, true, dark); y += u;
      u = write(b, M + 11, CW - 12, 9, false, grey); y += u + 3;
    });
  } else {
    y += write('No encontramos arreglos urgentes. El siguiente paso es mantener el sitio actualizado y seguir cuidando su velocidad.', M, CW, 10, false, grey) + 3;
  }
  y += 6;

  // 9 · Caja de cierre
  ensure(40);
  doc.setFillColor(...blue); doc.roundedRect(M, y, CW, 34, 3.5, 3.5, 'F');
  font(15, true, [255, 255, 255]); doc.text('¿Te ayudo a mejorarlo?', M + 8, y + 12);
  font(10, false, [226, 234, 248]); doc.text('Responde este correo o escríbenos por WhatsApp.', M + 8, y + 19);
  font(10.5, true, [255, 255, 255]); doc.text('diseñopaginas.cl   ·   +56 9 6176 5268', M + 8, y + 27.5);
  y += 34 + 9;

  // 10 · Cómo lo revisamos
  const how = `Revisión hecha el ${r.date}. Solo se analizó lo que es público de tu sitio, usando Google PageSpeed en su versión para celular. Es una revisión técnica orientativa: los resultados pueden variar entre mediciones y no reemplazan una auditoría completa.`;
  const hl = lines(how, CW, 8, false);
  ensure(hl.length * lh(8) + 9);
  doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, y, W - M, y); y += 4;
  font(8, true, grey); doc.text('CÓMO LO REVISAMOS', M, y + 2.5); y += 5.5;
  write(how, M, CW, 8, false, grey);

  // Pie de página con la marca
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, 285, W - M, 285);
    font(8, true, blue); doc.text('diseñopaginas.cl', M, 290);
    font(8, false, grey); doc.text(`Página ${p} de ${pages}`, W - M, 290, { align: 'right' });
  }
  return doc.output('blob');
}

// Conecta un bloque <DiagnosticoForm> (root) con el análisis. Devuelve { reset, focus }.
export function initDiagnostico(root) {
  const q = (sel) => root.querySelector(sel);
  const form = q('[data-dx-form]');
  const input = q('[data-dx-url]');
  const emailInput = q('[data-dx-email]');
  const honeypot = q('[data-dx-hp]');
  const submit = q('[data-dx-submit]');
  const statusEl = q('[data-dx-status]');
  const stepForm = q('[data-dx-step-form]');
  const stepDone = q('[data-dx-step-done]');
  const doneMsg = q('[data-dx-done-msg]');
  let openedAt = Date.now();

  const setStatus = (msg, err) => { statusEl.textContent = msg; statusEl.classList.toggle('is-error', !!err); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let url = input.value.trim();
    const email = emailInput.value.trim();
    if (!url) { setStatus('Escribe la dirección de tu sitio web.', true); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setStatus('Escribe un correo válido para enviarte el informe.', true); return; }
    const hadScheme = /^https?:\/\//i.test(url);
    if (!hadScheme) url = 'https://' + url;
    try { new URL(url); } catch { setStatus('Esa dirección no parece válida.', true); return; }

    submit.disabled = true;
    try {
      setStatus('Analizando tu sitio… puede tardar hasta 30 segundos.');
      let data, httpsFallback = false;
      try {
        data = await runPsi(url);
      } catch (err) {
        // Sin esquema escrito: si https falla, probamos http para detectar que no tiene certificado
        if (hadScheme) throw err;
        data = await runPsi(url.replace(/^https:/, 'http:'));
        httpsFallback = true;
      }
      setStatus('Preparando tu informe en PDF…');
      const report = buildReport(data, url, httpsFallback);
      const pdf = await buildPdf(report);

      setStatus('Enviando el informe a tu correo…');
      const fd = new FormData();
      fd.append('url', report.url);
      fd.append('email', email);
      fd.append('empresa_web', honeypot.value);
      fd.append('t', String(openedAt));
      fd.append('pdf', pdf, 'diagnostico.pdf');
      const res = await fetch(ENDPOINT, { method: 'POST', body: fd });
      let out = null;
      try { out = await res.json(); } catch { /* respuesta no JSON */ }
      if (!res.ok || !out?.success) throw new Error(out?.error || 'No pudimos enviar el correo.');

      doneMsg.textContent = 'Te lo enviamos a ' + email + '. Si no lo ves en unos minutos, revisa tu carpeta de spam.';
      stepForm.hidden = true; stepDone.hidden = false;
      setStatus('');
    } catch (err) {
      setStatus('No pudimos completar el diagnóstico: ' + (err.message || 'error') + ' Revisa los datos e inténtalo de nuevo.', true);
    } finally {
      submit.disabled = false;
    }
  });

  return {
    reset() {
      openedAt = Date.now();
      stepForm.hidden = false; stepDone.hidden = true;
      setStatus('');
    },
    focus() { input.focus(); },
  };
}
