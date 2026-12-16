import { c as createComponent, a as createAstro, d as renderComponent, r as renderTemplate, b as addAttribute, m as maybeRenderHead, u as unescapeHTML } from '../astro.BxJClE24.js';
import 'kleur/colors';
import { $ as $$Layout } from './404.astro.mtk-5Yld.js';
/* empty css                                               */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$DisenoWebEmpresasMineria = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$DisenoWebEmpresasMineria;
  const servicios = [
    { icon: "building-factory", t: "Sitios Web Corporativos", d: "Dise\xF1o profesional que refleja la solidez y experiencia de su empresa minera.", li: ["Imagen corporativa", "Dise\xF1o industrial", "Navegaci\xF3n profesional"] },
    { icon: "certificate", t: "Certificaciones y Normas", d: "Destacamos sus certificaciones ISO, normas de seguridad y est\xE1ndares mineros.", li: ["ISO 9001, 14001, 45001", "Normas de seguridad", "Acreditaciones"] },
    { icon: "users", t: "Portal de Proveedores", d: "\xC1rea privada para proveedores con documentos, licitaciones y procesos.", li: ["Acceso restringido", "Documentos seguros", "Proceso de registro"] },
    { icon: "leaf", t: "Sustentabilidad", d: "Secciones dedicadas a mostrar sus compromisos ambientales y sociales.", li: ["Reportes ambientales", "Responsabilidad social", "Proyectos comunitarios"] },
    { icon: "shield-lock", t: "Seguridad Avanzada", d: "M\xE1xima seguridad para proteger informaci\xF3n sensible y corporativa.", li: ["SSL Premium", "Firewall avanzado", "Backup diario"] },
    { icon: "briefcase", t: "Portal de Empleos", d: "Sistema para publicar ofertas laborales y recibir postulaciones del sector.", li: ["Ofertas laborales", "CV online", "Filtros especializados"] }
  ];
  const tipos = [
    { icon: "mountain", t: "Mineras", d: "Empresas extractivas, faenas mineras" },
    { icon: "tools", t: "Contratistas", d: "Servicios especializados, mantenci\xF3n" },
    { icon: "truck", t: "Proveedores", d: "Equipos, insumos, tecnolog\xEDa" },
    { icon: "flask", t: "Laboratorios", d: "An\xE1lisis, ensayos, certificaci\xF3n" }
  ];
  const regiones = [
    { n: "01", t: "Norte Grande", d: "Arica, Tarapac\xE1, Antofagasta", m: ["Cobre", "Litio", "Oro"] },
    { n: "02", t: "Norte Chico", d: "Atacama, Coquimbo", m: ["Hierro", "Cobre", "Oro"] },
    { n: "03", t: "Centro Sur", d: "O'Higgins, Maule, Biob\xEDo", m: ["Cobre", "Carb\xF3n"] }
  ];
  const proyectos = [
    { img: "emcl", t: "Est\xE1ndares Mineros Chile", d: "Control de calidad minero", u: "emcl.cl" },
    { img: "wps", t: "WPS Pipelines", d: "Tuber\xEDas de pipeline y estaciones", u: "wps.cl" },
    { img: "hemmaquinaria", t: "HEM Maquinaria", d: "Arriendo de camiones y maquinaria", u: "hemmaquinaria.cl" }
  ];
  const razones = [
    { icon: "shield-check", t: "Experiencia Sectorial", d: "Conocemos las necesidades espec\xEDficas del sector minero chileno." },
    { icon: "lock", t: "Seguridad Corporativa", d: "M\xE1ximos est\xE1ndares de seguridad para informaci\xF3n sensible." },
    { icon: "award", t: "Imagen Profesional", d: "Sitios que proyectan solidez y confianza corporativa." },
    { icon: "headset", t: "Soporte Especializado", d: "Atenci\xF3n t\xE9cnica que comprende el sector minero." }
  ];
  const faq = [
    { q: "\xBFCu\xE1nto cuesta una p\xE1gina web para una empresa minera o contratista?", a: "Depende del alcance: un sitio corporativo simple parte en el rango de nuestras tarifas web, y los proyectos con portal de proveedores, portal de empleos o \xE1rea privada se cotizan a medida. Escr\xEDbenos y te enviamos una propuesta sin costo." },
    { q: "\xBFPueden mostrar nuestras certificaciones ISO y normas de seguridad?", a: "S\xED. Dise\xF1amos secciones dedicadas a certificaciones (ISO 9001, 14001, 45001), pol\xEDticas de seguridad, acreditaciones y reportes, de forma que sean f\xE1ciles de encontrar para mandantes y auditores." },
    { q: "\xBFSe puede crear un portal privado para proveedores?", a: "S\xED. Implementamos \xE1reas con acceso restringido para documentos, procesos de registro y licitaciones, con foco en la seguridad de la informaci\xF3n." },
    { q: "\xBFTrabajan con empresas de todo Chile, no solo del norte?", a: "S\xED. Atendemos empresas mineras, contratistas, proveedores y laboratorios de todo el pa\xEDs, desde Arica hasta el Biob\xEDo, y nos coordinamos por WhatsApp, correo o videollamada." },
    { q: "\xBFEl sitio quedar\xE1 optimizado para aparecer en Google?", a: 'Construimos cada sitio con SEO t\xE9cnico desde el inicio: carga r\xE1pida, estructura ordenada y textos pensados para b\xFAsquedas como "dise\xF1o web miner\xEDa". Tambi\xE9n ofrecemos posicionamiento web SEO si quieres destacar m\xE1s.' },
    { q: "\xBFCu\xE1nto demora el proyecto?", a: "Un sitio corporativo suele estar listo en pocas semanas, seg\xFAn la cantidad de secciones y de lo r\xE1pido que recibamos contenidos y materiales. Te damos un plazo claro en la cotizaci\xF3n." }
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
  const minerales = ["Cobre", "Litio", "Oro", "Hierro", "Plata", "Molibdeno", "Carb\xF3n", "Salitre"];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Dise\xF1o Web Empresas Miner\xEDa Chile | P\xE1ginas Web Sector Minero", "description": "Especialistas en dise\xF1o web para empresas mineras en Chile. P\xE1ginas web corporativas para miner\xEDa, contratistas y proveedores del sector. \xA1Consulta gratis!", "keywords": "dise\xF1o web miner\xEDa, p\xE1ginas web empresas mineras, sitios web sector minero Chile, dise\xF1o web corporativo miner\xEDa", "navItems": [
    { label: "Servicios", href: "#servicios" },
    { label: "Empresas", href: "#empresas" },
    { label: "Regiones", href: "#regiones" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Por qu\xE9 elegirnos", href: "#por-que" },
    { label: "Preguntas", href: "#faq" },
    { label: "Cotizar", href: "#contacto" }
  ], "breadcrumbs": [{ name: "Dise\xF1o Web Empresas Miner\xEDa", url: "https://dise\xF1opaginas.cl/diseno-web-empresas-mineria" }] }, { "default": ($$result2) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', "<\/script> ", '<div class="mn"> <!-- HERO --> <section class="mn-hero" id="inicio"> <div class="mn-wrap mn-hero__in"> <span class="mn-eyebrow">Especialistas en Sector Minero</span> <h1>Dise\xF1o Web para <em>Empresas de Miner\xEDa</em></h1> <p class="mn-lead">\nCreamos sitios web corporativos para empresas mineras, contratistas y proveedores del sector\n          que proyectan solidez, confianza y profesionalismo. M\xE1s de 13 a\xF1os especializados en el sector minero chileno.\n</p> <div class="mn-cta"> <a href="/contacto" class="mn-btn mn-btn--cu">Consulta Gratuita <i class="ti ti-arrow-right"></i></a> <a href="#portafolio-mineria" class="mn-btn mn-btn--ghost">Ver Trabajos</a> </div> <ul class="mn-chips"> <li><i class="ti ti-clock-check"></i> +13 a\xF1os de experiencia</li> <li><i class="ti ti-bolt"></i> Sitios ultrarr\xE1pidos con Astro</li> <li><i class="ti ti-lock"></i> Seguridad corporativa</li> </ul> </div> </section> <!-- CINTA DE MINERALES --> <div class="mn-band" aria-hidden="true"> <div class="mn-band__t"> ', ' </div> </div> <!-- SERVICIOS --> <section class="mn-sec" id="servicios"> <div class="mn-wrap"> <header class="mn-head"> <h2>Servicios Web Especializados para Miner\xEDa</h2> <p>Soluciones digitales dise\xF1adas espec\xEDficamente para el sector minero</p> </header> <div class="mn-grid mn-grid--3"> ', ' </div> </div> </section> <!-- TIPOS DE EMPRESAS --> <section class="mn-sec mn-sec--dark" id="empresas"> <div class="mn-wrap mn-split"> <div class="mn-split__txt"> <header class="mn-head mn-head--left"> <h2>Tipos de Empresas del Sector Minero</h2> <p>Atendemos todo tipo de empresas relacionadas con la miner\xEDa</p> </header> <div class="mn-grid mn-grid--2"> ', ' </div> </div> <figure class="mn-photo"> <img src="/assets/img/mineria/excavadora.webp" alt="Excavadora y cami\xF3n minero en faena" loading="lazy" width="640" height="480"> </figure> </div> </section> <!-- REGIONES --> <section class="mn-sec" id="regiones"> <div class="mn-wrap"> <header class="mn-head"> <h2>Principales Regiones Mineras de Chile</h2> <p>Especializados en empresas de las principales zonas mineras del pa\xEDs</p> </header> <div class="mn-grid mn-grid--3"> ', ' </div> </div> </section> <!-- PROYECTOS DEL SECTOR --> <section class="mn-sec mn-sec--soft" id="proyectos"> <span id="portafolio-mineria"></span> <div class="mn-wrap"> <header class="mn-head"> <h2>Proyectos Web para el Sector Industrial y Minero</h2> <p>Sitios reales que hemos desarrollado para empresas del rubro</p> </header> <div class="mn-grid mn-grid--3"> ', ' </div> <p class="mn-more"><a href="/portafolio">Ver todo el portafolio <i class="ti ti-arrow-right"></i></a></p> </div> </section> <!-- POR QU\xC9 ELEGIRNOS --> <section class="mn-sec" id="por-que"> <div class="mn-wrap mn-split mn-split--rev"> <figure class="mn-photo mn-photo--tall"> <img src="/assets/img/mineria/camion-aljibe.webp" alt="Operaci\xF3n minera en faena" loading="lazy" width="675" height="585"> </figure> <div class="mn-split__txt"> <header class="mn-head mn-head--left"> <h2>\xBFPor qu\xE9 elegir nuestros servicios para su empresa minera?</h2> </header> <div class="mn-list"> ', ' </div> </div> </div> </section> <!-- FAQ --> <section class="mn-sec mn-sec--soft" id="faq"> <div class="mn-wrap mn-wrap--narrow"> <header class="mn-head"> <h2>Preguntas frecuentes sobre dise\xF1o web para miner\xEDa</h2> </header> <div class="mn-faq"> ', ` </div> </div> </section> <!-- CTA FINAL --> <section class="mn-final" id="contacto"> <div class="mn-wrap"> <h2>\xBFListo para proyectar la solidez de su empresa minera?</h2> <p>D\xE9jenos sus datos y le escribimos por WhatsApp para una consulta gratuita</p> <form class="mn-form" id="mn-form" novalidate> <label class="mn-f"><span>Empresa</span><input type="text" name="empresa" autocomplete="organization" required placeholder="Nombre de su empresa"></label> <label class="mn-f"><span>Tel\xE9fono</span><input type="tel" name="fono" autocomplete="tel" inputmode="tel" required placeholder="+56 9 1234 5678"></label> <label class="mn-f"><span>Correo</span><input type="email" name="correo" autocomplete="email" required placeholder="contacto@empresa.cl"></label> <button type="submit" class="mn-btn mn-btn--cu"><i class="ti ti-brand-whatsapp"></i> Enviar por WhatsApp</button> <p class="mn-form__err" id="mn-form-err" role="alert" hidden>Complete empresa, tel\xE9fono y un correo v\xE1lido.</p> </form> <div class="mn-cta mn-cta--c"> <a href="tel:+56961765268" class="mn-btn mn-btn--ghost"><i class="ti ti-phone"></i> (+56) 9 61765268</a> </div> </div> </section> </div> <script>
  (function(){
    var links=[].slice.call(document.querySelectorAll('#disenopaginasNav a.nav-link[href^="#"]')).filter(function(a){return a.getAttribute('href')!=='#contacto'});
    var map=links.map(function(a){return{a:a,el:document.querySelector(a.getAttribute('href'))}}).filter(function(x){return x.el});
    function upd(){var y=window.scrollY+140,cur=null;map.forEach(function(x){var t=x.el.getBoundingClientRect().top+window.scrollY;if(t<=y)cur=x});links.forEach(function(a){a.classList.toggle('on',!!cur&&cur.a===a)})}
    window.addEventListener('scroll',upd,{passive:true});upd();
    document.querySelectorAll('#disenopaginasNav a').forEach(function(a){a.addEventListener('click',function(){var c=document.getElementById('disenopaginasNav');if(c&&c.classList.contains('show'))c.classList.remove('show')})});
  })();
<\/script> <script>
  (function(){
    var f=document.getElementById('mn-form');if(!f)return;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return f.elements[n].value.trim()};
      var emp=v('empresa'),fono=v('fono'),mail=v('correo');
      var ok=emp.length>1&&fono.replace(/\\D/g,'').length>=8&&/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(mail);
      ['empresa','fono','correo'].forEach(function(n){f.elements[n].classList.remove('bad')});
      if(!ok){if(emp.length<2)f.elements.empresa.classList.add('bad');if(fono.replace(/\\D/g,'').length<8)f.elements.fono.classList.add('bad');if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(mail))f.elements.correo.classList.add('bad');document.getElementById('mn-form-err').hidden=false;return}
      document.getElementById('mn-form-err').hidden=true;
      var t='Hola, vengo de dise\xF1opaginas.cl (p\xE1gina Miner\xEDa) y quiero una consulta gratuita.\\nEmpresa: '+emp+'\\nTel\xE9fono: '+fono+'\\nCorreo: '+mail;
      window.open('https://api.whatsapp.com/send?phone=56961765268&text='+encodeURIComponent(t),'_blank','noopener');
    });
  })();
<\/script> `], [' <script type="application/ld+json">', "<\/script> ", '<div class="mn"> <!-- HERO --> <section class="mn-hero" id="inicio"> <div class="mn-wrap mn-hero__in"> <span class="mn-eyebrow">Especialistas en Sector Minero</span> <h1>Dise\xF1o Web para <em>Empresas de Miner\xEDa</em></h1> <p class="mn-lead">\nCreamos sitios web corporativos para empresas mineras, contratistas y proveedores del sector\n          que proyectan solidez, confianza y profesionalismo. M\xE1s de 13 a\xF1os especializados en el sector minero chileno.\n</p> <div class="mn-cta"> <a href="/contacto" class="mn-btn mn-btn--cu">Consulta Gratuita <i class="ti ti-arrow-right"></i></a> <a href="#portafolio-mineria" class="mn-btn mn-btn--ghost">Ver Trabajos</a> </div> <ul class="mn-chips"> <li><i class="ti ti-clock-check"></i> +13 a\xF1os de experiencia</li> <li><i class="ti ti-bolt"></i> Sitios ultrarr\xE1pidos con Astro</li> <li><i class="ti ti-lock"></i> Seguridad corporativa</li> </ul> </div> </section> <!-- CINTA DE MINERALES --> <div class="mn-band" aria-hidden="true"> <div class="mn-band__t"> ', ' </div> </div> <!-- SERVICIOS --> <section class="mn-sec" id="servicios"> <div class="mn-wrap"> <header class="mn-head"> <h2>Servicios Web Especializados para Miner\xEDa</h2> <p>Soluciones digitales dise\xF1adas espec\xEDficamente para el sector minero</p> </header> <div class="mn-grid mn-grid--3"> ', ' </div> </div> </section> <!-- TIPOS DE EMPRESAS --> <section class="mn-sec mn-sec--dark" id="empresas"> <div class="mn-wrap mn-split"> <div class="mn-split__txt"> <header class="mn-head mn-head--left"> <h2>Tipos de Empresas del Sector Minero</h2> <p>Atendemos todo tipo de empresas relacionadas con la miner\xEDa</p> </header> <div class="mn-grid mn-grid--2"> ', ' </div> </div> <figure class="mn-photo"> <img src="/assets/img/mineria/excavadora.webp" alt="Excavadora y cami\xF3n minero en faena" loading="lazy" width="640" height="480"> </figure> </div> </section> <!-- REGIONES --> <section class="mn-sec" id="regiones"> <div class="mn-wrap"> <header class="mn-head"> <h2>Principales Regiones Mineras de Chile</h2> <p>Especializados en empresas de las principales zonas mineras del pa\xEDs</p> </header> <div class="mn-grid mn-grid--3"> ', ' </div> </div> </section> <!-- PROYECTOS DEL SECTOR --> <section class="mn-sec mn-sec--soft" id="proyectos"> <span id="portafolio-mineria"></span> <div class="mn-wrap"> <header class="mn-head"> <h2>Proyectos Web para el Sector Industrial y Minero</h2> <p>Sitios reales que hemos desarrollado para empresas del rubro</p> </header> <div class="mn-grid mn-grid--3"> ', ' </div> <p class="mn-more"><a href="/portafolio">Ver todo el portafolio <i class="ti ti-arrow-right"></i></a></p> </div> </section> <!-- POR QU\xC9 ELEGIRNOS --> <section class="mn-sec" id="por-que"> <div class="mn-wrap mn-split mn-split--rev"> <figure class="mn-photo mn-photo--tall"> <img src="/assets/img/mineria/camion-aljibe.webp" alt="Operaci\xF3n minera en faena" loading="lazy" width="675" height="585"> </figure> <div class="mn-split__txt"> <header class="mn-head mn-head--left"> <h2>\xBFPor qu\xE9 elegir nuestros servicios para su empresa minera?</h2> </header> <div class="mn-list"> ', ' </div> </div> </div> </section> <!-- FAQ --> <section class="mn-sec mn-sec--soft" id="faq"> <div class="mn-wrap mn-wrap--narrow"> <header class="mn-head"> <h2>Preguntas frecuentes sobre dise\xF1o web para miner\xEDa</h2> </header> <div class="mn-faq"> ', ` </div> </div> </section> <!-- CTA FINAL --> <section class="mn-final" id="contacto"> <div class="mn-wrap"> <h2>\xBFListo para proyectar la solidez de su empresa minera?</h2> <p>D\xE9jenos sus datos y le escribimos por WhatsApp para una consulta gratuita</p> <form class="mn-form" id="mn-form" novalidate> <label class="mn-f"><span>Empresa</span><input type="text" name="empresa" autocomplete="organization" required placeholder="Nombre de su empresa"></label> <label class="mn-f"><span>Tel\xE9fono</span><input type="tel" name="fono" autocomplete="tel" inputmode="tel" required placeholder="+56 9 1234 5678"></label> <label class="mn-f"><span>Correo</span><input type="email" name="correo" autocomplete="email" required placeholder="contacto@empresa.cl"></label> <button type="submit" class="mn-btn mn-btn--cu"><i class="ti ti-brand-whatsapp"></i> Enviar por WhatsApp</button> <p class="mn-form__err" id="mn-form-err" role="alert" hidden>Complete empresa, tel\xE9fono y un correo v\xE1lido.</p> </form> <div class="mn-cta mn-cta--c"> <a href="tel:+56961765268" class="mn-btn mn-btn--ghost"><i class="ti ti-phone"></i> (+56) 9 61765268</a> </div> </div> </section> </div> <script>
  (function(){
    var links=[].slice.call(document.querySelectorAll('#disenopaginasNav a.nav-link[href^="#"]')).filter(function(a){return a.getAttribute('href')!=='#contacto'});
    var map=links.map(function(a){return{a:a,el:document.querySelector(a.getAttribute('href'))}}).filter(function(x){return x.el});
    function upd(){var y=window.scrollY+140,cur=null;map.forEach(function(x){var t=x.el.getBoundingClientRect().top+window.scrollY;if(t<=y)cur=x});links.forEach(function(a){a.classList.toggle('on',!!cur&&cur.a===a)})}
    window.addEventListener('scroll',upd,{passive:true});upd();
    document.querySelectorAll('#disenopaginasNav a').forEach(function(a){a.addEventListener('click',function(){var c=document.getElementById('disenopaginasNav');if(c&&c.classList.contains('show'))c.classList.remove('show')})});
  })();
<\/script> <script>
  (function(){
    var f=document.getElementById('mn-form');if(!f)return;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return f.elements[n].value.trim()};
      var emp=v('empresa'),fono=v('fono'),mail=v('correo');
      var ok=emp.length>1&&fono.replace(/\\\\D/g,'').length>=8&&/^[^@\\\\s]+@[^@\\\\s]+\\\\.[^@\\\\s]+$/.test(mail);
      ['empresa','fono','correo'].forEach(function(n){f.elements[n].classList.remove('bad')});
      if(!ok){if(emp.length<2)f.elements.empresa.classList.add('bad');if(fono.replace(/\\\\D/g,'').length<8)f.elements.fono.classList.add('bad');if(!/^[^@\\\\s]+@[^@\\\\s]+\\\\.[^@\\\\s]+$/.test(mail))f.elements.correo.classList.add('bad');document.getElementById('mn-form-err').hidden=false;return}
      document.getElementById('mn-form-err').hidden=true;
      var t='Hola, vengo de dise\xF1opaginas.cl (p\xE1gina Miner\xEDa) y quiero una consulta gratuita.\\\\nEmpresa: '+emp+'\\\\nTel\xE9fono: '+fono+'\\\\nCorreo: '+mail;
      window.open('https://api.whatsapp.com/send?phone=56961765268&text='+encodeURIComponent(t),'_blank','noopener');
    });
  })();
<\/script> `])), unescapeHTML(JSON.stringify(faqLd)), maybeRenderHead(), [...minerales, ...minerales, ...minerales].map((m) => renderTemplate`<span>${m}</span>`), servicios.map((s, i) => renderTemplate`<article class="mn-card"> <span class="mn-num">${String(i + 1).padStart(2, "0")}</span> <div class="mn-ico"><i${addAttribute(`ti ti-${s.icon}`, "class")}></i></div> <h3>${s.t}</h3> <p>${s.d}</p> <ul>${s.li.map((x) => renderTemplate`<li><i class="ti ti-check"></i>${x}</li>`)}</ul> </article>`), tipos.map((t) => renderTemplate`<div class="mn-tile"> <i${addAttribute(`ti ti-${t.icon}`, "class")}></i> <h3>${t.t}</h3> <p>${t.d}</p> </div>`), regiones.map((r) => renderTemplate`<article class="mn-reg"> <span class="mn-reg__n">${r.n}</span> <h3>${r.t}</h3> <p>${r.d}</p> <div class="mn-tags">${r.m.map((x) => renderTemplate`<span>${x}</span>`)}</div> </article>`), proyectos.map((p) => renderTemplate`<a class="mn-proj"${addAttribute(`https://${p.u}`, "href")} target="_blank" rel="noopener noreferrer"> <div class="mn-proj__img"><img${addAttribute(`/assets/img/portafolio/${p.img}.webp`, "src")}${addAttribute(`Dise\xF1o web ${p.t}`, "alt")} loading="lazy" width="480" height="285"></div> <div class="mn-proj__t"><strong>${p.t}</strong><span>${p.d}</span><em>${p.u} <i class="ti ti-arrow-up-right"></i></em></div> </a>`), razones.map((r) => renderTemplate`<div class="mn-li"> <div class="mn-ico mn-ico--sm"><i${addAttribute(`ti ti-${r.icon}`, "class")}></i></div> <div><h3>${r.t}</h3><p>${r.d}</p></div> </div>`), faq.map((f) => renderTemplate`<details class="mn-faq__i"> <summary>${f.q}</summary> <p>${f.a}</p> </details>`)) })} `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/diseno-web-empresas-mineria.astro", void 0);

const $$file = "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/diseno-web-empresas-mineria.astro";
const $$url = "/./diseno-web-empresas-mineria";

export { $$DisenoWebEmpresasMineria as default, $$file as file, $$url as url };
