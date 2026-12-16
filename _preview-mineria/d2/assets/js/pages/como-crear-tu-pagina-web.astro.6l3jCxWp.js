import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, u as unescapeHTML } from '../astro.BxJClE24.js';
import 'kleur/colors';
import 'clsx';
import { $ as $$Layout } from './404.astro.600N3cPp.js';
import { $ as $$Breadcrumb } from './_slug_.astro.9PT_CoGU.js';
/* empty css                                            */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$ComoCrearTuPaginaWeb = createComponent(($$result, $$props, $$slots) => {
  const pasos = [
    {
      n: "1",
      titulo: "Conversamos sobre tu negocio",
      texto: "Una reuni\xF3n corta, por WhatsApp o videollamada. Me cuentas qu\xE9 haces, a qui\xE9n le vendes y qu\xE9 te gustar\xEDa lograr con el sitio. No necesitas saber nada t\xE9cnico.",
      tuya: "Contarme de tu negocio",
      mia: "Proponerte una estructura"
    },
    {
      n: "2",
      titulo: "Reunimos el contenido",
      texto: "Textos, fotos y logo. Si no tienes textos, los redactamos juntos. Si no tienes logo, lo dise\xF1amos. Esta es la etapa donde m\xE1s participas y la que m\xE1s acelera el proyecto.",
      tuya: "Enviar fotos y datos",
      mia: "Redactar y ordenar"
    },
    {
      n: "3",
      titulo: "Dise\xF1o tu sitio",
      texto: "Te muestro una primera versi\xF3n y la ajustamos hasta que quede como quieres. Ver\xE1s el sitio en un enlace privado antes de publicarlo, en computador y en celular.",
      tuya: "Revisar y comentar",
      mia: "Dise\xF1ar y corregir"
    },
    {
      n: "4",
      titulo: "Publicamos",
      texto: "Registramos el dominio (tunegocio.cl), configuramos el hosting y el correo, y dejamos el sitio en l\xEDnea. De esto me encargo yo por completo.",
      tuya: "Elegir el dominio",
      mia: "Todo lo t\xE9cnico"
    },
    {
      n: "5",
      titulo: "Google empieza a mostrarte",
      texto: "Configuro tu ficha de Google, el mapa y las herramientas para medir visitas. Aparecer en Google no es inmediato: toma entre 2 y 8 semanas seg\xFAn la competencia de tu rubro.",
      tuya: "Tener paciencia",
      mia: "SEO y seguimiento"
    }
  ];
  const faqs = [
    {
      p: "\xBFCu\xE1nto cuesta hacer una p\xE1gina web en Chile?",
      r: "En dise\xF1opaginas.cl los sitios parten desde $290.000, pago \xFAnico en dos cuotas, con hosting y dominio incluidos el primer a\xF1o. El precio final depende de cu\xE1ntas secciones necesites y si requieres tienda online o reservas. Puedes ver el detalle en la p\xE1gina de tarifas."
    },
    {
      p: "\xBFCu\xE1nto se demora?",
      r: "Entre 2 y 4 semanas para un sitio corporativo. El plazo depende casi por completo de lo r\xE1pido que llegue el contenido: es la etapa donde m\xE1s se demoran los proyectos."
    },
    {
      p: "\xBFNecesito saber de computaci\xF3n?",
      r: "No. La parte t\xE9cnica la hago yo. T\xFA aportas el conocimiento de tu negocio, que es lo que yo no tengo. Si quieres editar el sitio despu\xE9s, te ense\xF1o a hacerlo en una sesi\xF3n de media hora."
    },
    {
      p: "\xBFQu\xE9 es un dominio y qu\xE9 es el hosting?",
      r: "El dominio es la direcci\xF3n de tu sitio (tunegocio.cl). El hosting es el espacio donde vive el sitio, como un arriendo. Ambos se pagan una vez al a\xF1o y en el primer a\xF1o van incluidos."
    },
    {
      p: "\xBFPuedo modificar el sitio yo mismo despu\xE9s?",
      r: "S\xED. Los sitios quedan autoadministrables: puedes cambiar textos, fotos, precios o agregar publicaciones sin depender de nadie."
    },
    {
      p: "\xBFQu\xE9 pasa si no tengo fotos ni textos?",
      r: "Es lo m\xE1s com\xFAn y no es un problema. Trabajamos con bancos de im\xE1genes profesionales y redactamos los textos en conjunto a partir de lo que me cuentes en la primera reuni\xF3n."
    },
    {
      p: "\xBFMi sitio va a aparecer primero en Google?",
      r: "El sitio nace optimizado para SEO, pero nadie puede garantizar la primera posici\xF3n. Lo que s\xED se puede asegurar es que Google lo encuentre, lo entienda y lo indexe r\xE1pido, que es la base para posicionar. En rubros con poca competencia local se logra en semanas; en rubros muy competidos toma meses de trabajo sostenido."
    }
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.p,
      acceptedAnswer: { "@type": "Answer", text: f.r }
    }))
  };
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "C\xF3mo crear tu p\xE1gina web en Chile",
    description: "Los 5 pasos para crear tu primera p\xE1gina web profesional en Chile, explicados sin tecnicismos.",
    step: pasos.map((p, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: p.titulo,
      text: p.texto
    }))
  };
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "C\xF3mo crear tu p\xE1gina web en Chile: los 5 pasos, sin tecnicismos", "description": "\xBFEs tu primera p\xE1gina web? Te explicamos paso a paso qu\xE9 necesitas, cu\xE1nto demora y cu\xE1nto cuesta crear un sitio web profesional en Chile. Desde $290.000.", "keywords": "crear pagina web chile, como hacer una pagina web, cuanto cuesta una pagina web en chile, primera pagina web, pasos para crear un sitio web", "breadcrumbs": [{ name: "C\xF3mo crear tu p\xE1gina web", url: "https://dise\xF1opaginas.cl/como-crear-tu-pagina-web" }], "data-astro-cid-lbogdrm5": true }, { "default": ($$result2) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', '<\/script> <script type="application/ld+json">', "<\/script> ", "  ", '<section class="intro-section pt-5 pb-4" data-astro-cid-lbogdrm5> <div class="container" data-astro-cid-lbogdrm5> <div class="row justify-content-center" data-astro-cid-lbogdrm5> <div class="col-12 col-lg-9" data-astro-cid-lbogdrm5> <h1 class="page-h1" data-astro-cid-lbogdrm5>\xBFEs tu primera p\xE1gina web?</h1> <p class="lead-text" data-astro-cid-lbogdrm5>\nSi nunca has tenido un sitio, lo m\xE1s probable es que no sepas por d\xF3nde partir\n            ni qu\xE9 te van a pedir. Es normal. Esta p\xE1gina explica el proceso completo en\n            palabras simples: qu\xE9 necesitas tener listo, qu\xE9 hago yo, cu\xE1nto demora y\n            cu\xE1nto cuesta.\n</p> <p class="lead-text mb-0" data-astro-cid-lbogdrm5>\nSpoiler: no necesitas saber nada t\xE9cnico. Lo \xFAnico indispensable es que\n            conozcas tu negocio.\n</p> </div> </div> </div> </section>  <section class="pasos-section pb-5" data-astro-cid-lbogdrm5> <div class="container" data-astro-cid-lbogdrm5> <div class="row justify-content-center" data-astro-cid-lbogdrm5> <div class="col-12 col-lg-9" data-astro-cid-lbogdrm5> <h2 class="section-h2" data-astro-cid-lbogdrm5>El proceso, paso a paso</h2> ', ' </div> </div> </div> </section>  <section class="checklist-section pb-5" data-astro-cid-lbogdrm5> <div class="container" data-astro-cid-lbogdrm5> <div class="row justify-content-center" data-astro-cid-lbogdrm5> <div class="col-12 col-lg-9" data-astro-cid-lbogdrm5> <div class="checklist-box" data-astro-cid-lbogdrm5> <h2 class="section-h2 mb-3" data-astro-cid-lbogdrm5>Lo que necesitas tener a mano</h2> <p class="mb-4" data-astro-cid-lbogdrm5>Nada de esto tiene que estar perfecto. Si te falta algo, lo resolvemos juntos.</p> <ul class="checklist" data-astro-cid-lbogdrm5> <li data-astro-cid-lbogdrm5>El nombre de tu negocio y a qu\xE9 se dedica</li> <li data-astro-cid-lbogdrm5>Qu\xE9 servicios o productos ofreces</li> <li data-astro-cid-lbogdrm5>Fotos de tu trabajo, tu local o tu equipo (si las tienes)</li> <li data-astro-cid-lbogdrm5>Tu logo (si no tienes, lo dise\xF1amos)</li> <li data-astro-cid-lbogdrm5>Datos de contacto: tel\xE9fono, correo, direcci\xF3n, redes</li> <li data-astro-cid-lbogdrm5>Dos o tres sitios que te gusten, para entender tu estilo</li> </ul> </div> </div> </div> </div> </section>  <section class="precio-section pb-5" data-astro-cid-lbogdrm5> <div class="container" data-astro-cid-lbogdrm5> <div class="row justify-content-center" data-astro-cid-lbogdrm5> <div class="col-12 col-lg-9" data-astro-cid-lbogdrm5> <div class="precio-box" data-astro-cid-lbogdrm5> <p class="precio-label" data-astro-cid-lbogdrm5>Sitios web profesionales</p> <p class="precio-monto" data-astro-cid-lbogdrm5>desde $290.000</p> <p class="precio-nota" data-astro-cid-lbogdrm5>\nPago \xFAnico, en dos cuotas. Incluye hosting y dominio el primer a\xF1o,\n              sitio autoadministrable y optimizaci\xF3n SEO inicial.\n</p> <a href="/tarifas" class="btn-secundario" data-astro-cid-lbogdrm5>Ver los tres planes</a> </div> </div> </div> </div> </section>  <section class="faq-section pb-5" data-astro-cid-lbogdrm5> <div class="container" data-astro-cid-lbogdrm5> <div class="row justify-content-center" data-astro-cid-lbogdrm5> <div class="col-12 col-lg-9" data-astro-cid-lbogdrm5> <h2 class="section-h2" data-astro-cid-lbogdrm5>Preguntas frecuentes</h2> ', ' </div> </div> </div> </section>  <section class="cta-section pb-5" data-astro-cid-lbogdrm5> <div class="container" data-astro-cid-lbogdrm5> <div class="row justify-content-center" data-astro-cid-lbogdrm5> <div class="col-12 col-lg-9" data-astro-cid-lbogdrm5> <div class="cta-box" data-astro-cid-lbogdrm5> <h2 class="cta-title" data-astro-cid-lbogdrm5>\xBFPartimos?</h2> <p class="cta-text" data-astro-cid-lbogdrm5>\nLa primera conversaci\xF3n no tiene costo ni compromiso. Me cuentas qu\xE9\n              necesitas y te digo con franqueza si puedo ayudarte y cu\xE1nto costar\xEDa.\n</p> <div class="cta-buttons" data-astro-cid-lbogdrm5> <a href="/contacto" class="btn-principal" data-astro-cid-lbogdrm5>Conversemos</a> <a href="/portafolio" class="btn-secundario" data-astro-cid-lbogdrm5>Ver trabajos anteriores</a> </div> </div> </div> </div> </div> </section> '])), unescapeHTML(JSON.stringify(faqSchema)), unescapeHTML(JSON.stringify(howToSchema)), renderComponent($$result2, "Breadcrumb", $$Breadcrumb, { "title": "C\xF3mo crear tu p\xE1gina web", "currentPage": "C\xF3mo crear tu p\xE1gina web", "data-astro-cid-lbogdrm5": true }), maybeRenderHead(), pasos.map((p) => renderTemplate`<div class="paso-card" data-astro-cid-lbogdrm5> <div class="paso-num" data-astro-cid-lbogdrm5>${p.n}</div> <div class="paso-body" data-astro-cid-lbogdrm5> <h3 class="paso-title" data-astro-cid-lbogdrm5>${p.titulo}</h3> <p class="paso-text" data-astro-cid-lbogdrm5>${p.texto}</p> <div class="paso-tags" data-astro-cid-lbogdrm5> <span class="tag tag-tuya" data-astro-cid-lbogdrm5><strong data-astro-cid-lbogdrm5>Tú:</strong> ${p.tuya}</span> <span class="tag tag-mia" data-astro-cid-lbogdrm5><strong data-astro-cid-lbogdrm5>Yo:</strong> ${p.mia}</span> </div> </div> </div>`), faqs.map((f) => renderTemplate`<div class="faq-item" data-astro-cid-lbogdrm5> <h3 class="faq-q" data-astro-cid-lbogdrm5>${f.p}</h3> <p class="faq-r" data-astro-cid-lbogdrm5>${f.r}</p> </div>`)) })} `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/como-crear-tu-pagina-web.astro", void 0);

const $$file = "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/como-crear-tu-pagina-web.astro";
const $$url = "/./como-crear-tu-pagina-web";

export { $$ComoCrearTuPaginaWeb as default, $$file as file, $$url as url };
