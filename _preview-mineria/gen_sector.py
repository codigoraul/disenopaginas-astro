#!/usr/bin/env python3
# Genera páginas de sector (dental / salud) usando el CSS+scripts de la página de minería como base.
import re, json, sys, os
SRC = os.environ['SRC']  # carpeta src/pages
base = open(f'{SRC}/diseno-web-empresas-mineria.astro', encoding='utf-8').read()
css = re.search(r'<style is:global>(.*?)</style>', base, re.S).group(1)
scripts = re.findall(r'<script is:inline>.*?</script>', base, re.S)
assert len(scripts) == 2

def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'")

def js(v):
    return json.dumps(v, ensure_ascii=False)

def recolor(css, p):
    c = css
    c = c.replace('#0B111B', p['ink']).replace('#121A28', p['ink2']).replace('#1B2536', p['ink3']).replace('#16213A', p['ink3'])
    c = c.replace('#1d2738', p['line']).replace('#161f2e', p['line'])
    c = c.replace('#E08A3C', p['cu']).replace('#F4B26E', p['cu2']).replace('#1A1209', p['btn'])
    c = c.replace('#FFF3E4', p['tint']).replace('#FFE2C2', p['tint2']).replace('#B9651D', p['dk1']).replace('#9A5416', p['dk2'])
    c = c.replace('rgba(224,138,60,', 'rgba(' + p['cu_rgb'] + ',').replace('rgba(244,178,110,', 'rgba(' + p['cu2_rgb'] + ',')
    c = c.replace('rgba(11,17,27,', 'rgba(' + p['ink_rgb'] + ',')
    return c

SHOTS_CSS = '''
  /* CAPTURAS */
  .mn-shots{margin:0;display:grid;gap:1rem;align-content:center}
  .mn-shots img{width:100%;height:auto;border-radius:16px;border:1px solid rgba(255,255,255,.18);box-shadow:0 24px 50px -24px rgba(0,0,0,.55);background:#fff;display:block}
  .mn-shots img:nth-child(odd){transform:translateX(-4%) rotate(-1.2deg)}
  .mn-shots img:nth-child(even){transform:translateX(4%) rotate(1.2deg)}
  .mn-sec:not(.mn-sec--dark) .mn-shots img{border-color:#E3E7EE;box-shadow:0 24px 50px -28px rgba(11,17,27,.45)}
  @media (max-width:860px){.mn-shots img:nth-child(odd),.mn-shots img:nth-child(even){transform:none}}
  .mn-xlink{margin:1.6rem 0 0;font-size:.98rem}
  .mn-xlink a{color:inherit;text-decoration:underline;text-underline-offset:3px}
'''

def build(cfg):
    p = cfg['pal']
    c = recolor(css, p)
    # hero
    if cfg.get('hero_img'):
        c = re.sub(r"url\('/assets/img/mineria/hero-mineria\.webp'\) center/cover no-repeat",
                   "url('" + cfg['hero_img'] + "') " + cfg.get('hero_pos', 'center') + "/cover no-repeat", c, 1)
    else:
        rep = ",radial-gradient(60%% 90%% at 85%% 20%%,rgba(%s,.22),transparent 70%%),linear-gradient(160deg,%s,%s)" % (p['cu_rgb'], p['ink'], p['ink3'])
        c = re.sub(r",url\('/assets/img/mineria/hero-mineria\.webp'\) center/cover no-repeat", lambda m: rep, c, 1)
    if cfg.get('hero_video'):
        vcss = '\n  .mn-hero__vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}\n  .mn-hero__ov{position:absolute;inset:0;z-index:0;background:linear-gradient(90deg,rgba(INK,.94) 0%,rgba(INK,.8) 48%,rgba(INK,.55) 100%)}\n  .mn-hero__in{z-index:1}\n  @media (prefers-reduced-motion:reduce){.mn-hero__vid{display:none}}\n'
        c += vcss.replace('INK', p['ink_rgb'])
    c = c.replace('</style>', '')
    c += SHOTS_CSS
    c += cfg.get('extra_css', '')
    nav = ',\n'.join('    { label: "%s", href: "#%s" }' % (l, h) for l, h in cfg['nav'])
    fm = f"""---
import Layout from '../layouts/Layout.astro';

const servicios = {js(cfg['servicios'])};
const tipos = {js(cfg['tipos'])};
const regiones = {js(cfg['regiones'])};
const proyectos = {js(cfg['proyectos'])};
const razones = {js(cfg['razones'])};
const faq = {js(cfg['faq'])};
const faqLd = {{
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(f => ({{ '@type': 'Question', name: f.q, acceptedAnswer: {{ '@type': 'Answer', text: f.a }} }})),
}};
const banda = {js(cfg['banda'])};
---
"""
    shots1 = ''.join(f'<img src="/assets/img/portafolio/{i}.webp" alt="{a}" loading="lazy" width="480" height="285" />' for i, a in cfg['shots1'])
    shots2 = ''.join(f'<img src="/assets/img/portafolio/{i}.webp" alt="{a}" loading="lazy" width="480" height="285" />' for i, a in cfg['shots2'])
    def fig(key, shots, cls=''):
        if cfg.get(key):
            src, alt, w, h = cfg[key]
            return f'<figure class="mn-photo{cls}"><img src="{src}" alt="{alt}" loading="lazy" width="{w}" height="{h}" /></figure>'
        return f'<figure class="mn-shots">{shots}</figure>'
    import html as _h
    planes_html = ''
    if cfg.get('planes'):
        cards = ''
        for pl in cfg['planes']:
            lis = ''.join('<li><i class="ti ti-check"></i>%s</li>' % _h.escape(x) for x in pl['li'])
            feat = ' mn-plan--feat' if pl.get('feat') else ''
            badge = '<span class="mn-plan__badge">%s</span>' % _h.escape(pl['badge']) if pl.get('badge') else ''
            cards += ('<article class="mn-plan%s">%s<h3>%s</h3><p class="mn-plan__d">%s</p>'
                      '<p class="mn-plan__p"><small>Desde</small> %s</p><p class="mn-plan__n">%s</p>'
                      '<ul>%s</ul><a class="mn-btn mn-btn--cu" href="#contacto">%s</a></article>') % (
                feat, badge, _h.escape(pl['t']), _h.escape(pl['d']), _h.escape(pl['precio']), _h.escape(pl['nota']), lis, _h.escape(pl['cta']))
        planes_html = ('<section class="mn-sec mn-sec--soft" id="tarifas"><div class="mn-wrap"><header class="mn-head"><h2>%s</h2><p>%s</p></header>'
                       '<div class="mn-plans">%s</div><p class="mn-plans__n">%s</p></div></section>') % (
            _h.escape(cfg['h_planes']), _h.escape(cfg['p_planes']), cards, _h.escape(cfg.get('n_planes', '')))
    seo_html = ''
    if cfg.get('seo'):
        sd = cfg['seo']
        paras = ''.join('<p>%s</p>' % x for x in sd['paras'])
        links = ''.join('<li><a href="%s">%s</a></li>' % (u, _h.escape(t)) for t, u in sd['links'])
        tags = ''.join('<span>%s</span>' % _h.escape(t) for t in sd.get('tags', []))
        tags = '<div class="mn-tags mn-seo__t">%s</div>' % tags if tags else ''
        seo_html = ('<section class="mn-sec" id="tienda-online-chile"><div class="mn-wrap mn-wrap--narrow mn-seo"><h2>%s</h2>%s%s<ul class="mn-seo__l">%s</ul></div></section>') % (
            _h.escape(sd['h']), paras, tags, links)
    ld_html = ''
    if cfg.get('ld_extra'):
        ld_html = '<script type="application/ld+json" set:html={%s} />' % js(json.dumps(cfg['ld_extra'], ensure_ascii=False))
    vid = ''
    if cfg.get('hero_video'):
        vid = '<video class="mn-hero__vid" autoplay muted loop playsinline preload="metadata" aria-hidden="true"><source src="%s" type="video/mp4"></video><div class="mn-hero__ov"></div>' % cfg['hero_video']
    fig1 = fig('photo1', shots1)
    fig2 = fig('photo2', shots2, ' mn-photo--tall')
    chips = ''.join(f'<li><i class="ti ti-{i}"></i> {t}</li>' for i, t in cfg['chips'])
    body = f"""
<Layout
  title="{cfg['title']}"
  description="{cfg['desc']}"
  keywords="{cfg['kw']}"
  navItems={{[
{nav},
  ]}}
  breadcrumbs={{[{{ name: "{cfg['bc']}", url: "https://diseñopaginas.cl/{cfg['slug']}" }}]}}
>
  <script type="application/ld+json" set:html={{JSON.stringify(faqLd)}} />
  {ld_html}

  <div class="mn">
    <!-- HERO -->
    <section class="mn-hero" id="inicio">
      {vid}
      <div class="mn-wrap mn-hero__in">
        <span class="mn-eyebrow">{cfg['eyebrow']}</span>
        <h1>{cfg['h1']}</h1>
        <p class="mn-lead">
          {cfg['lead']}
        </p>
        <div class="mn-cta">
          <a href="#contacto" class="mn-btn mn-btn--cu">Consulta Gratuita <i class="ti ti-arrow-right"></i></a>
          <a href="#proyectos" class="mn-btn mn-btn--ghost">Ver Trabajos</a>
        </div>
        <ul class="mn-chips">{chips}</ul>
      </div>
    </section>

    <!-- CINTA -->
    <div class="mn-band" aria-hidden="true">
      <div class="mn-band__t">
        {{[...banda, ...banda, ...banda].map(m => <span>{{m}}</span>)}}
      </div>
    </div>

    <!-- SERVICIOS -->
    <section class="mn-sec" id="servicios">
      <div class="mn-wrap">
        <header class="mn-head">
          <h2>{cfg['h_serv']}</h2>
          <p>{cfg['p_serv']}</p>
        </header>
        <div class="mn-grid mn-grid--3">
          {{servicios.map((s, i) => (
            <article class="mn-card">
              <span class="mn-num">{{String(i + 1).padStart(2, '0')}}</span>
              <div class="mn-ico"><i class={{`ti ti-${{s.icon}}`}}></i></div>
              <h3>{{s.t}}</h3>
              <p>{{s.d}}</p>
              <ul>{{s.li.map(x => <li><i class="ti ti-check"></i>{{x}}</li>)}}</ul>
            </article>
          ))}}
        </div>
      </div>
    </section>

    {planes_html}

    <!-- TIPOS -->
    <section class="mn-sec mn-sec--dark" id="empresas">
      <div class="mn-wrap mn-split">
        <div class="mn-split__txt">
          <header class="mn-head mn-head--left">
            <h2>{cfg['h_tipos']}</h2>
            <p>{cfg['p_tipos']}</p>
          </header>
          <div class="mn-grid mn-grid--2">
            {{tipos.map(t => (
              <div class="mn-tile">
                <i class={{`ti ti-${{t.icon}}`}}></i>
                <h3>{{t.t}}</h3>
                <p>{{t.d}}</p>
              </div>
            ))}}
          </div>
        </div>
        {fig1}
      </div>
    </section>

    <!-- COBERTURA -->
    <section class="mn-sec" id="regiones">
      <div class="mn-wrap">
        <header class="mn-head">
          <h2>{cfg['h_reg']}</h2>
          <p>{cfg['p_reg']}</p>
        </header>
        <div class="mn-grid mn-grid--3">
          {{regiones.map(r => (
            <article class="mn-reg">
              <span class="mn-reg__n">{{r.n}}</span>
              <h3>{{r.t}}</h3>
              <p>{{r.d}}</p>
              <div class="mn-tags">{{r.m.map(x => <span>{{x}}</span>)}}</div>
            </article>
          ))}}
        </div>
      </div>
    </section>

    <!-- PROYECTOS -->
    <section class="mn-sec mn-sec--soft" id="proyectos">
      <span id="{cfg['anchor_old']}"></span>
      <div class="mn-wrap">
        <header class="mn-head">
          <h2>{cfg['h_proy']}</h2>
          <p>Sitios reales que hemos desarrollado para el rubro</p>
        </header>
        <div class="mn-grid mn-grid--3">
          {{proyectos.map(p => (
            <a class="mn-proj" href={{`https://${{p.u}}`}} target="_blank" rel="noopener noreferrer">
              <div class="mn-proj__img"><img src={{`/assets/img/portafolio/${{p.img}}.webp`}} alt={{`Diseño web ${{p.t}}`}} loading="lazy" width="480" height="285" /></div>
              <div class="mn-proj__t"><strong>{{p.t}}</strong><span>{{p.d}}</span><em>{{p.u}} <i class="ti ti-arrow-up-right"></i></em></div>
            </a>
          ))}}
        </div>
        <p class="mn-more"><a href="/portafolio">Ver todo el portafolio <i class="ti ti-arrow-right"></i></a></p>
      </div>
    </section>

    <!-- POR QUÉ -->
    <section class="mn-sec" id="por-que">
      <div class="mn-wrap mn-split mn-split--rev">
        {fig2}
        <div class="mn-split__txt">
          <header class="mn-head mn-head--left">
            <h2>{cfg['h_why']}</h2>
          </header>
          <div class="mn-list">
            {{razones.map(r => (
              <div class="mn-li">
                <div class="mn-ico mn-ico--sm"><i class={{`ti ti-${{r.icon}}`}}></i></div>
                <div><h3>{{r.t}}</h3><p>{{r.d}}</p></div>
              </div>
            ))}}
          </div>
          <p class="mn-xlink">{cfg['xlink']}</p>
        </div>
      </div>
    </section>

    {seo_html}

    <!-- FAQ -->
    <section class="mn-sec mn-sec--soft" id="faq">
      <div class="mn-wrap mn-wrap--narrow">
        <header class="mn-head">
          <h2>{cfg['h_faq']}</h2>
        </header>
        <div class="mn-faq">
          {{faq.map(f => (
            <details class="mn-faq__i">
              <summary>{{f.q}}</summary>
              <p>{{f.a}}</p>
            </details>
          ))}}
        </div>
      </div>
    </section>

    <!-- CTA FINAL -->
    <section class="mn-final" id="contacto">
      <div class="mn-wrap">
        <h2>{cfg['h_final']}</h2>
        <p>Déjenos sus datos y le escribimos por WhatsApp para una consulta gratuita</p>
        <form class="mn-form" id="mn-form" novalidate>
          <label class="mn-f"><span>{cfg['lbl_emp']}</span><input type="text" name="empresa" autocomplete="organization" required placeholder="{cfg['ph_emp']}" /></label>
          <label class="mn-f"><span>Teléfono</span><input type="tel" name="fono" autocomplete="tel" inputmode="tel" required placeholder="+56 9 1234 5678" /></label>
          <label class="mn-f"><span>Correo</span><input type="email" name="correo" autocomplete="email" required placeholder="contacto@{cfg['ph_dom']}.cl" /></label>
          <button type="submit" class="mn-btn mn-btn--cu"><i class="ti ti-brand-whatsapp"></i> Enviar por WhatsApp</button>
          <p class="mn-form__err" id="mn-form-err" role="alert" hidden>Complete nombre, teléfono y un correo válido.</p>
        </form>
        <div class="mn-cta mn-cta--c">
          <a href="/contacto" class="mn-btn mn-btn--ghost"><i class="ti ti-mail"></i> Formulario completo de contacto</a>
          <a href="tel:+56961765268" class="mn-btn mn-btn--ghost"><i class="ti ti-phone"></i> (+56) 9 61765268</a>
        </div>
      </div>
    </section>
  </div>

"""
    sc = '\n'.join(s.replace('página Minería', cfg['wa_tag']).replace('Empresa: ', cfg['wa_emp']) for s in scripts)
    return fm + body + sc + '\n</Layout>\n\n<style is:global>' + c + '</style>\n'

if __name__ == '__main__':
    cfg = json.load(open(sys.argv[1], encoding='utf-8'))
    out = build(cfg)
    open(f"{SRC}/{cfg['slug']}.astro", 'w', encoding='utf-8').write(out)
    print('ok', cfg['slug'], len(out))
