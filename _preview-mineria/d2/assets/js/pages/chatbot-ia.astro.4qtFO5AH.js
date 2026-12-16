import { a as createAstro, c as createComponent, r as renderTemplate, b as addAttribute, m as maybeRenderHead, d as renderComponent } from '../astro.BxJClE24.js';
import 'kleur/colors';
import 'clsx';
import { $ as $$Layout } from './404.astro.600N3cPp.js';
/* empty css                              */
/* empty css                              */

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$1 = createAstro();
const $$Formulario = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Formulario;
  const {
    title = "Formulario de Contacto",
    subtitle = "No dudes en contactarnos, no enviamos spam a tu email",
    selectPlaceholder = "Selecciona un plan",
    planOptions = [
      { value: "Plan B\xE1sico", label: "Plan B\xE1sico - $260.000" },
      { value: "Plan Medio", label: "Plan Medio - $360.000" },
      { value: "Plan Avanzado", label: "Plan Avanzado - desde $420.000" },
      { value: "No s\xE9 a\xFAn / Quiero asesor\xEDa", label: "No s\xE9 a\xFAn, quiero asesor\xEDa" }
    ]
  } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<div class="faq-contact-section style-two bg-light p-4 p-lg-5 rounded-3" data-astro-cid-fosgczaw> <div class="text-center mb-5" data-astro-cid-fosgczaw> <h3 class="text-dark" data-astro-cid-fosgczaw>', '</h3> <p class="text-muted mb-0" data-astro-cid-fosgczaw>', '</p> </div> <!-- Contact Form --> <form id="contactForm" class="faq-contact-form style-two" method="POST" data-astro-cid-fosgczaw> <div class="row g-4" data-astro-cid-fosgczaw> <div class="col-lg-6" data-astro-cid-fosgczaw> <input type="text" name="nombre" placeholder="Nombre" required class="form-control" data-astro-cid-fosgczaw> </div> <div class="col-lg-6" data-astro-cid-fosgczaw> <input type="tel" name="fono" placeholder="Tel\xE9fono" required class="form-control" data-astro-cid-fosgczaw> </div> <div class="col-lg-6" data-astro-cid-fosgczaw> <input type="email" name="email" placeholder="Email" required class="form-control" data-astro-cid-fosgczaw> </div> <div class="col-lg-6" data-astro-cid-fosgczaw> <select name="presupuesto" required class="form-select" data-astro-cid-fosgczaw> <option value="" data-astro-cid-fosgczaw>', "</option> ", ` </select> </div> <div class="col-12" data-astro-cid-fosgczaw> <textarea name="mensaje" placeholder="Mensaje" required class="form-control" rows="5" data-astro-cid-fosgczaw></textarea> </div> <div class="col-12" data-astro-cid-fosgczaw> <!-- Contenedor de reCAPTCHA --> <div id="recaptcha-container" class="mb-3 d-flex justify-content-center" data-astro-cid-fosgczaw></div> <!-- Mensajes de error/\xE9xito --> <div id="formMessage" style="display: none;" data-astro-cid-fosgczaw> <div class="alert alert-success success-message" style="display: none;" data-astro-cid-fosgczaw></div> <div class="alert alert-danger error-message" style="display: none;" data-astro-cid-fosgczaw></div> </div> <button type="submit" class="btn btn-primary w-100" data-astro-cid-fosgczaw>Enviar Mensaje</button> </div> </div> </form> </div>  <script>
  // @ts-nocheck
  // Desactivar verificaci\xF3n de tipos para este script
  const SITE_KEY = "6Lc1VBsTAAAAAJ94jzAhw1B3-Cgi3G6TRnoeejLF";
  
  // Funci\xF3n para mostrar mensajes de error
  function showError(message) {
    const errorElement = document.querySelector('.error-message');
    if (errorElement instanceof HTMLElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
    }
  }
  
  // Funci\xF3n para mostrar mensajes de \xE9xito
  function showSuccess(message) {
    const successElement = document.querySelector('.success-message');
    if (successElement instanceof HTMLElement) {
      successElement.textContent = message;
      successElement.style.display = 'block';
    }
  }
  
  // Funci\xF3n para ocultar mensajes
  function hideMessages() {
    const messages = document.querySelectorAll('.error-message, .success-message');
    messages.forEach(msg => {
      msg.style.display = 'none';
    });
  }
  
  // Funci\xF3n para cargar reCAPTCHA
  function loadRecaptcha() {
    return new Promise((resolve, reject) => {
      if (window.grecaptcha) {
        resolve();
        return;
      }
      
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = resolve;
      script.onerror = () => {
        showError('Error al cargar reCAPTCHA. Por favor, recarga la p\xE1gina.');
      };
      
      document.head.appendChild(script);
    });
  }
  
  // Inicializaci\xF3n cuando el DOM est\xE9 listo
  document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const recaptchaContainer = document.getElementById('recaptcha-container');
    
    if (!(form instanceof HTMLFormElement) || !recaptchaContainer) {
      console.error('No se pudo encontrar el formulario o el contenedor de reCAPTCHA');
      return;
    }
    
    // Cargar reCAPTCHA cuando se interact\xFAe con el formulario
    const formFields = form.querySelectorAll('input, textarea, select');
    let recaptchaWidget;
    let recaptchaLoaded = false;
    
    const initRecaptcha = () => {
      if (recaptchaLoaded) return;
      
      loadRecaptcha().then(() => {
        if (window.grecaptcha && !recaptchaContainer.hasChildNodes()) {
          // @ts-ignore
          recaptchaWidget = window.grecaptcha.render('recaptcha-container', {
            sitekey: SITE_KEY,
            callback: (token) => {
              // Callback opcional cuando se completa el reCAPTCHA
              console.log('reCAPTCHA completado:', token);
            },
            'expired-callback': () => {
              showError('El reCAPTCHA ha expirado. Por favor, verifica que no eres un robot.');
            },
            'error-callback': () => {
              showError('Error en la verificaci\xF3n reCAPTCHA. Por favor, int\xE9ntalo de nuevo.');
            }
          });
          recaptchaLoaded = true;
        }
      });
    };
    
    // Inicializar reCAPTCHA al interactuar con el formulario
    formFields.forEach(field => {
      field.addEventListener('focus', initRecaptcha, { once: true });
    });
    
    // Manejar el env\xEDo del formulario
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      hideMessages();
      
      // Verificar reCAPTCHA
      if (!recaptchaLoaded || !window.grecaptcha) {
        showError('Por favor, verifica que no eres un robot.');
        return;
      }
      
      const recaptchaResponse = window.grecaptcha.getResponse(recaptchaWidget);
      if (!recaptchaResponse) {
        showError('Por favor, completa la verificaci\xF3n reCAPTCHA.');
        return;
      }
      
      // Mostrar mensaje de carga
      const formMessage = document.getElementById('formMessage');
      if (formMessage) formMessage.style.display = 'block';
      showSuccess('Enviando mensaje...');
      
      // Obtener datos del formulario
      const formData = new FormData(form);
      formData.append('g-recaptcha-response', recaptchaResponse);
      
      try {
        // Enviar datos al servidor
        const response = await fetch('../procesar-formulario.php', {
          method: 'POST',
          body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
          // \xC9xito: mostrar mensaje y limpiar formulario
          const successMessage = '\xA1Mensaje enviado con \xE9xito! Nos pondremos en contacto contigo pronto.';
          const formMessage = document.getElementById('formMessage');
          if (formMessage) {
            formMessage.style.display = 'block';
            const successElement = formMessage.querySelector('.success-message');
            if (successElement) {
              successElement.textContent = successMessage;
              successElement.style.display = 'block';
              // Desplazarse al mensaje
              formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
          form.reset();
          if (window.grecaptcha && recaptchaWidget) {
            // @ts-ignore
            window.grecaptcha.reset(recaptchaWidget);
          }
        } else {
          // Error: mostrar mensaje de error
          showError(result.error || 'Error al enviar el mensaje. Por favor, int\xE9ntalo de nuevo.');
        }
      } catch (error) {
        console.error('Error al enviar el formulario:', error);
        showError('Error de conexi\xF3n. Por favor, int\xE9ntalo de nuevo m\xE1s tarde.');
      }
    });
  });
<\/script>`])), maybeRenderHead(), title, subtitle, selectPlaceholder, planOptions.map((opt) => renderTemplate`<option${addAttribute(opt.value, "value")} data-astro-cid-fosgczaw>${opt.label}</option>`));
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/components/Formulario.astro", void 0);

const $$Astro = createAstro();
const $$DemoChatWidget = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$DemoChatWidget;
  const {
    botName = "Nova",
    botStatus = "Asistente IA \xB7 en l\xEDnea",
    welcomeMessage = "\xA1Hola! \u{1F44B} Soy Nova, tu asistente con inteligencia artificial. Puedo responder preguntas, tomar datos de contacto y atender a tus clientes 24/7. \xBFQu\xE9 te gustar\xEDa preguntarme?",
    quickReplies = [
      { label: "\xBFC\xF3mo funciona un chatbot con IA?", reply: "Conecto tu WhatsApp o tu sitio web a un modelo de inteligencia artificial entrenado con la informaci\xF3n de tu empresa: productos, precios, horarios y preguntas frecuentes. Respondo autom\xE1ticamente a tus clientes las 24 horas, y si la consulta es m\xE1s compleja, la derivo a una persona real de tu equipo. \u{1F916}" },
      { label: "\xBFCu\xE1nto cuesta implementarlo?", reply: "El valor depende de los canales que necesites (WhatsApp, sitio web o ambos) y el volumen de conversaciones. Cotizamos cada proyecto a medida \u2014 sin costos ocultos. Puedes dejarme tus datos en el formulario y te env\xEDan una propuesta sin compromiso \u{1F4AC}" },
      { label: "\xBFCu\xE1nto demora la implementaci\xF3n?", reply: "Normalmente entre 1 y 3 semanas, dependiendo de cu\xE1nta informaci\xF3n nos compartas sobre tu negocio y de si integramos con WhatsApp, tu sitio web o ambos. \u{1F680}" }
    ],
    disclaimer = "Respuestas orientativas de demostraci\xF3n. Un chatbot real se entrena con la informaci\xF3n de tu negocio."
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="demo-chat" id="demoChat"> <!-- Botón flotante --> <button type="button" class="demo-chat-bubble" id="demoChatBubble" aria-label="Abrir chat de demostración con IA"> <span class="demo-chat-bubble-icon"> <i class="ti ti-message-2"></i> </span> <span class="demo-chat-ping"></span> </button> <!-- Globo de invitación --> <div class="demo-chat-teaser" id="demoChatTeaser"> <span>👋 Prueba mi chat con IA aquí</span> </div> <!-- Panel de chat --> <div class="demo-chat-panel" id="demoChatPanel" role="dialog" aria-label="Chat de demostración con inteligencia artificial"> <div class="demo-chat-header"> <div class="demo-chat-avatar"> <img src="/assets/img/servicios/chatbot-robot-ia.webp" alt="Nova" width="42" height="42"> </div> <div class="demo-chat-header-text"> <strong>${botName}</strong> <span><span class="demo-chat-dot"></span>${botStatus}</span> </div> <button type="button" class="demo-chat-close" id="demoChatClose" aria-label="Cerrar chat"> <i class="ti ti-x"></i> </button> </div> <div class="demo-chat-body" id="demoChatBody"> <div class="demo-chat-row demo-chat-row-bot"> <div class="demo-chat-avatar-sm"><img src="/assets/img/servicios/chatbot-robot-ia.webp" alt="Nova" width="28" height="28"></div> <div class="demo-chat-bubble-wrap"> <div class="demo-chat-msg demo-chat-msg-bot">${welcomeMessage}</div> <span class="demo-chat-time" data-now></span> </div> </div> </div> <div class="demo-chat-quick" id="demoChatQuick"> ${quickReplies.map((qr) => renderTemplate`<button type="button" class="demo-chat-quick-btn"${addAttribute(qr.reply, "data-reply")}>${qr.label}</button>`)} </div> <p class="demo-chat-disclaimer">${disclaimer}</p> <p class="demo-chat-privacy">Si nos dejas tu nombre y contacto, los usamos solo para responderte. Puedes pedir que los eliminemos cuando quieras.</p> <form class="demo-chat-input-row" id="demoChatForm"> <textarea id="demoChatInput" placeholder="Escribe tu pregunta..." autocomplete="off" rows="1"></textarea> <button type="submit" aria-label="Enviar mensaje"> <i class="ti ti-send"></i> </button> </form> </div> </div>  `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/components/DemoChatWidget.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$ChatbotIa = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Chatbot con IA en Chile para tu Sitio Web | Atenci\xF3n al Cliente Autom\xE1tica 24/7", "description": "Chatbot con Inteligencia Artificial para tu sitio web en Chile: responde a tus visitantes 24/7, resuelve preguntas frecuentes y capta nuevos clientes de forma autom\xE1tica. Cotizaci\xF3n gratis.", "keywords": "chatbot con ia chile, chatbot inteligencia artificial, chatbot inteligencia artificial chile, chatbot ia sitio web, chat ia para pagina web, asistente virtual con ia, chatbot ia pymes chile", "canonical": "https://dise\xF1opaginas.cl/chatbot-ia/", "breadcrumbs": [{ name: "Chatbot con IA", url: "https://dise\xF1opaginas.cl/chatbot-ia/" }], "data-astro-cid-e5xgjkuf": true }, { "default": ($$result2) => renderTemplate(_a || (_a = __template(['  <script type="application/ld+json">\n  {\n    "@context": "https://schema.org",\n    "@graph": [\n      {\n        "@type": "Service",\n        "@id": "https://dise\xF1opaginas.cl/chatbot-ia/#servicio",\n        "name": "Chatbot con Inteligencia Artificial para Sitio Web",\n        "serviceType": "Atenci\xF3n al cliente automatizada con inteligencia artificial",\n        "description": "Implementaci\xF3n de chatbot con IA como widget de chat para el sitio web, con atenci\xF3n autom\xE1tica 24/7, respuestas a preguntas frecuentes y captura de leads para empresas chilenas.",\n        "provider": {\n          "@id": "https://dise\xF1opaginas.cl/#negocio"\n        },\n        "areaServed": {\n          "@type": "Country",\n          "name": "Chile"\n        },\n        "url": "https://dise\xF1opaginas.cl/chatbot-ia/"\n      },\n      {\n        "@type": "FAQPage",\n        "mainEntity": [\n          {\n            "@type": "Question",\n            "name": "\xBFC\xF3mo funciona un chatbot con IA en mi sitio web?",\n            "acceptedAnswer": {\n              "@type": "Answer",\n              "text": "Instalamos un widget de chat con inteligencia artificial en tu sitio web, entrenado con la informaci\xF3n real de tu empresa (productos, precios, horarios, preguntas frecuentes). Responde autom\xE1ticamente a tus visitantes las 24 horas y captura sus datos de contacto para que les hagas seguimiento."\n            }\n          },\n          {\n            "@type": "Question",\n            "name": "\xBFCu\xE1nto cuesta un chatbot con IA para mi sitio web?",\n            "acceptedAnswer": {\n              "@type": "Answer",\n              "text": "Tenemos dos planes fijos, sin costos ocultos: $10.000 CLP mensuales para pymes y emprendimientos, y $15.000 CLP mensuales para empresas. El pago es por transferencia bancaria."\n            }\n          },\n          {\n            "@type": "Question",\n            "name": "\xBFM\xE1s adelante puedo sumar WhatsApp?",\n            "acceptedAnswer": {\n              "@type": "Answer",\n              "text": "Por ahora el servicio est\xE1 enfocado 100% en tu sitio web. Si m\xE1s adelante quieres sumar atenci\xF3n por WhatsApp Business, lo evaluamos como una ampliaci\xF3n aparte."\n            }\n          },\n          {\n            "@type": "Question",\n            "name": "\xBFNecesito saber programar para usar el chatbot?",\n            "acceptedAnswer": {\n              "@type": "Answer",\n              "text": "No. Nosotros configuramos el chatbot completo, entrenamos la IA con la informaci\xF3n de tu negocio y te dejamos un panel simple para revisar conversaciones y actualizar respuestas cuando lo necesites."\n            }\n          }\n        ]\n      }\n    ]\n  }\n  <\/script>  ', '<section class="chatbot-hero bg-gradient-primary py-5" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row align-items-center min-vh-75" data-astro-cid-e5xgjkuf> <div class="col-lg-7 col-xl-6" data-astro-cid-e5xgjkuf> <div class="hero-content text-white" data-astro-cid-e5xgjkuf> <span class="hero-badge mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-message-chatbot" data-astro-cid-e5xgjkuf></i>\nAtenci\xF3n Autom\xE1tica 24/7\n</span> <h1 class="display-4 fw-bold mb-4" data-astro-cid-e5xgjkuf>\nChatbot con IA <span class="text-aqua" data-astro-cid-e5xgjkuf>para tu Sitio Web</span> </h1> <p class="lead mb-4 fs-5" data-astro-cid-e5xgjkuf>\nInstalamos un chatbot con inteligencia artificial en tu sitio web que responde a\n              tus visitantes las 24 horas del d\xEDa, resuelve dudas frecuentes y capta nuevos clientes\n              autom\xE1ticamente, sin que tengas que estar pendiente del celular.\n</p> <div class="hero-buttons" data-astro-cid-e5xgjkuf> <a href="#contacto" class="btn btn-hero-primary btn-lg me-3" data-astro-cid-e5xgjkuf>Cotizaci\xF3n Gratuita</a> <a href="#planes" class="btn btn-hero-outline btn-lg" data-astro-cid-e5xgjkuf>Ver Planes</a> </div> </div> </div> </div> </div> </section>  <nav class="chatbot-subnav" id="chatbotSubnav" aria-label="Secciones de esta p\xE1gina" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <ul data-astro-cid-e5xgjkuf> <li data-astro-cid-e5xgjkuf><a href="#como-funciona" data-astro-cid-e5xgjkuf>C\xF3mo funciona</a></li> <li data-astro-cid-e5xgjkuf><a href="#beneficios" data-astro-cid-e5xgjkuf>Beneficios</a></li> <li data-astro-cid-e5xgjkuf><a href="#planes" data-astro-cid-e5xgjkuf>Planes</a></li> <li data-astro-cid-e5xgjkuf><a href="#faqChatbot" data-astro-cid-e5xgjkuf>Preguntas frecuentes</a></li> <li data-astro-cid-e5xgjkuf><a href="#contacto" data-astro-cid-e5xgjkuf>Contacto</a></li> </ul> </div> </nav>  <section id="como-funciona" class="py-5" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row" data-astro-cid-e5xgjkuf> <div class="col-lg-8 mx-auto text-center mb-5" data-astro-cid-e5xgjkuf> <h2 class="display-5 fw-bold text-navy mb-4" data-astro-cid-e5xgjkuf>Un asistente de IA que atiende por ti</h2> <p class="lead text-muted" data-astro-cid-e5xgjkuf>Ideal para empresas que reciben muchas consultas repetitivas y no dan abasto respondiendo una a una</p> </div> </div> <div class="row g-4" data-astro-cid-e5xgjkuf> <div class="col-md-6 col-lg-4" data-astro-cid-e5xgjkuf> <div class="service-card h-100 p-4 bg-white shadow-sm rounded" data-astro-cid-e5xgjkuf> <div class="icon-tile mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-message-chatbot" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-3" data-astro-cid-e5xgjkuf>Chat con IA en tu Sitio Web</h4> <p class="text-muted mb-3" data-astro-cid-e5xgjkuf>Widget de chat integrado en tu p\xE1gina web que responde a los visitantes en tiempo real.</p> <ul class="list-unstyled" data-astro-cid-e5xgjkuf> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Captura de datos de contacto</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Disponible en m\xF3vil y escritorio</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Dise\xF1o acorde a tu marca</li> </ul> </div> </div> <div class="col-md-6 col-lg-4" data-astro-cid-e5xgjkuf> <div class="service-card h-100 p-4 bg-white shadow-sm rounded" data-astro-cid-e5xgjkuf> <div class="icon-tile mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-brain" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-3" data-astro-cid-e5xgjkuf>IA Entrenada con tu Negocio</h4> <p class="text-muted mb-3" data-astro-cid-e5xgjkuf>El chatbot conoce tus productos, servicios, precios y preguntas frecuentes reales.</p> <ul class="list-unstyled" data-astro-cid-e5xgjkuf> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Respuestas precisas y personalizadas</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Actualizable cuando lo necesites</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Tono acorde a tu empresa</li> </ul> </div> </div> <div class="col-md-6 col-lg-4" data-astro-cid-e5xgjkuf> <div class="service-card h-100 p-4 bg-white shadow-sm rounded" data-astro-cid-e5xgjkuf> <div class="icon-tile mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-users" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-3" data-astro-cid-e5xgjkuf>Captura Autom\xE1tica de Leads</h4> <p class="text-muted mb-3" data-astro-cid-e5xgjkuf>Cada conversaci\xF3n es una oportunidad: el chatbot pide nombre, tel\xE9fono e inter\xE9s del cliente.</p> <ul class="list-unstyled" data-astro-cid-e5xgjkuf> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Datos organizados para tu equipo</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Notificaci\xF3n de nuevos contactos</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>M\xE1s ventas, menos consultas perdidas</li> </ul> </div> </div> <div class="col-md-6 col-lg-4" data-astro-cid-e5xgjkuf> <div class="service-card h-100 p-4 bg-white shadow-sm rounded" data-astro-cid-e5xgjkuf> <div class="icon-tile mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-clock" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-3" data-astro-cid-e5xgjkuf>Atenci\xF3n Fuera de Horario</h4> <p class="text-muted mb-3" data-astro-cid-e5xgjkuf>Tus clientes escriben a cualquier hora: el chatbot responde aunque tu equipo no est\xE9 disponible.</p> <ul class="list-unstyled" data-astro-cid-e5xgjkuf> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Sin horarios de atenci\xF3n</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Menos clientes perdidos por demora</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Mejor experiencia de compra</li> </ul> </div> </div> <div class="col-md-6 col-lg-4" data-astro-cid-e5xgjkuf> <div class="service-card h-100 p-4 bg-white shadow-sm rounded" data-astro-cid-e5xgjkuf> <div class="icon-tile mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-settings" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-3" data-astro-cid-e5xgjkuf>Configuraci\xF3n e Integraci\xF3n</h4> <p class="text-muted mb-3" data-astro-cid-e5xgjkuf>Nosotros nos encargamos de todo el montaje t\xE9cnico, sin que tengas que programar nada.</p> <ul class="list-unstyled" data-astro-cid-e5xgjkuf> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Puesta en marcha guiada</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Panel simple de administraci\xF3n</li> <li data-astro-cid-e5xgjkuf><i class="ti ti-check text-success me-2" data-astro-cid-e5xgjkuf></i>Soporte post-implementaci\xF3n</li> </ul> </div> </div> </div> </div> </section>  <section class="py-5 bg-light" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row align-items-center" data-astro-cid-e5xgjkuf> <div class="col-lg-6" data-astro-cid-e5xgjkuf> <h2 class="display-5 fw-bold text-navy mb-4" data-astro-cid-e5xgjkuf>\xBFPor qu\xE9 automatizar tu atenci\xF3n al cliente?</h2> <div class="feature-list" data-astro-cid-e5xgjkuf> <div class="feature-item d-flex mb-4" data-astro-cid-e5xgjkuf> <div class="feature-icon me-3" data-astro-cid-e5xgjkuf> <i class="ti ti-bolt text-primary fs-2" data-astro-cid-e5xgjkuf></i> </div> <div data-astro-cid-e5xgjkuf> <h5 class="fw-bold mb-2" data-astro-cid-e5xgjkuf>Respuestas Instant\xE1neas</h5> <p class="text-muted mb-0" data-astro-cid-e5xgjkuf>Tus clientes reciben respuesta al segundo, sin esperar a que alguien de tu equipo est\xE9 disponible.</p> </div> </div> <div class="feature-item d-flex mb-4" data-astro-cid-e5xgjkuf> <div class="feature-icon me-3" data-astro-cid-e5xgjkuf> <i class="ti ti-trending-up text-primary fs-2" data-astro-cid-e5xgjkuf></i> </div> <div data-astro-cid-e5xgjkuf> <h5 class="fw-bold mb-2" data-astro-cid-e5xgjkuf>M\xE1s Conversi\xF3n de Ventas</h5> <p class="text-muted mb-0" data-astro-cid-e5xgjkuf>Menos consultas sin responder significa menos clientes que se van a la competencia.</p> </div> </div> <div class="feature-item d-flex mb-4" data-astro-cid-e5xgjkuf> <div class="feature-icon me-3" data-astro-cid-e5xgjkuf> <i class="ti ti-coin text-primary fs-2" data-astro-cid-e5xgjkuf></i> </div> <div data-astro-cid-e5xgjkuf> <h5 class="fw-bold mb-2" data-astro-cid-e5xgjkuf>Ahorra Tiempo de tu Equipo</h5> <p class="text-muted mb-0" data-astro-cid-e5xgjkuf>La IA resuelve las preguntas repetitivas, y tu equipo se enfoca solo en los casos que realmente lo necesitan.</p> </div> </div> <div class="feature-item d-flex" data-astro-cid-e5xgjkuf> <div class="feature-icon me-3" data-astro-cid-e5xgjkuf> <i class="ti ti-award text-primary fs-2" data-astro-cid-e5xgjkuf></i> </div> <div data-astro-cid-e5xgjkuf> <h5 class="fw-bold mb-2" data-astro-cid-e5xgjkuf>+13 A\xF1os Creando Soluciones Digitales</h5> <p class="text-muted mb-0" data-astro-cid-e5xgjkuf>La misma experiencia que aplicamos en dise\xF1o web la usamos para implementar tu chatbot con IA.</p> </div> </div> </div> </div> <div class="col-lg-6" data-astro-cid-e5xgjkuf> <div class="ps-lg-5 mt-5 mt-lg-0 d-flex align-items-center gap-4 flex-wrap flex-lg-nowrap" data-astro-cid-e5xgjkuf> <img src="/assets/img/servicios/chatbot-robot-ia.webp" alt="\xCDcono de chatbot con inteligencia artificial" class="whatsapp-hola-img flex-shrink-0" width="180" height="180" loading="lazy" data-astro-cid-e5xgjkuf> <div data-astro-cid-e5xgjkuf> <h3 class="fw-bold text-navy mb-3" data-astro-cid-e5xgjkuf>Un canal de ventas que nunca duerme</h3> <p class="text-muted" data-astro-cid-e5xgjkuf>\nCada mensaje sin responder es una venta que se puede perder. Un\n<strong data-astro-cid-e5xgjkuf>chatbot con inteligencia artificial</strong> atiende a tus visitantes al instante,\n                directamente en tu sitio web, mientras t\xFA te enfocas en hacer crecer tu negocio.\n</p> <p class="text-muted" data-astro-cid-e5xgjkuf>\nSi adem\xE1s necesitas renovar tu presencia digital, conoce nuestros\n<a href="/servicios" data-astro-cid-e5xgjkuf>servicios de dise\xF1o web</a> o revisa nuestras\n<a href="/tarifas" data-astro-cid-e5xgjkuf>tarifas y planes</a>.\n</p> <a href="#contacto" class="btn btn-primary btn-lg mt-3" data-astro-cid-e5xgjkuf>Solicitar Cotizaci\xF3n <i class="ti ti-arrow-up-right" data-astro-cid-e5xgjkuf></i></a> </div> </div> </div> </div> </div> </section>  <section id="planes" class="py-5" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row" data-astro-cid-e5xgjkuf> <div class="col-lg-8 mx-auto text-center mb-5" data-astro-cid-e5xgjkuf> <h2 class="display-6 fw-bold text-navy mb-4" data-astro-cid-e5xgjkuf>Planes de Chatbot con IA</h2> <p class="lead text-muted" data-astro-cid-e5xgjkuf>Cada empresa es distinta: cotizamos seg\xFAn los canales y el volumen de conversaciones que necesites</p> </div> </div> <div class="row g-4 justify-content-center" data-astro-cid-e5xgjkuf> <div class="col-md-6 col-lg-5" data-astro-cid-e5xgjkuf> <div class="service-card plan-card h-100 p-4 bg-white shadow-sm rounded text-center" data-astro-cid-e5xgjkuf> <div class="icon-tile icon-tile-teal mx-auto mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-building-store" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-2" data-astro-cid-e5xgjkuf>Pymes y Emprendimientos</h4> <p class="display-6 fw-bold plan-price mb-1" data-astro-cid-e5xgjkuf>$10.000<span class="fs-6 text-muted fw-normal" data-astro-cid-e5xgjkuf> CLP/mes</span></p> <p class="text-muted mb-4" data-astro-cid-e5xgjkuf>Chatbot con IA instalado en tu sitio web, entrenado con la informaci\xF3n de tu negocio.</p> <a href="#contacto" class="btn btn-outline-teal w-100" data-astro-cid-e5xgjkuf>Cotizar Plan</a> </div> </div> <div class="col-md-6 col-lg-5" data-astro-cid-e5xgjkuf> <div class="service-card plan-card plan-card-featured h-100 p-4 bg-white shadow rounded text-center" data-astro-cid-e5xgjkuf> <span class="plan-badge" data-astro-cid-e5xgjkuf>M\xE1s elegido</span> <div class="icon-tile mx-auto mb-3" data-astro-cid-e5xgjkuf> <i class="ti ti-building-skyscraper" data-astro-cid-e5xgjkuf></i> </div> <h4 class="fw-bold mb-2" data-astro-cid-e5xgjkuf>Empresas</h4> <p class="display-6 fw-bold plan-price mb-1" data-astro-cid-e5xgjkuf>$15.000<span class="fs-6 text-muted fw-normal" data-astro-cid-e5xgjkuf> CLP/mes</span></p> <p class="text-muted mb-4" data-astro-cid-e5xgjkuf>Mismo servicio, pensado para negocios con mayor volumen de consultas.</p> <a href="#contacto" class="btn btn-primary w-100" data-astro-cid-e5xgjkuf>Cotizar Plan</a> </div> </div> </div> <p class="text-center text-muted mt-4 mb-0" data-astro-cid-e5xgjkuf>Pago mensual por transferencia bancaria. Sin costos ocultos ni permanencia forzosa.</p> </div> </section>  <section class="py-5 bg-light" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row" data-astro-cid-e5xgjkuf> <div class="col-lg-8 mx-auto" data-astro-cid-e5xgjkuf> <h2 class="display-6 fw-bold text-navy mb-5 text-center" data-astro-cid-e5xgjkuf>Preguntas frecuentes</h2> <div class="accordion" id="faqChatbot" data-astro-cid-e5xgjkuf> <div class="accordion-item" data-astro-cid-e5xgjkuf> <h3 class="accordion-header" data-astro-cid-e5xgjkuf> <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqc1" data-astro-cid-e5xgjkuf>\n\xBFC\xF3mo funciona un chatbot con IA en mi sitio web?\n</button> </h3> <div id="faqc1" class="accordion-collapse collapse show" data-bs-parent="#faqChatbot" data-astro-cid-e5xgjkuf> <div class="accordion-body text-muted" data-astro-cid-e5xgjkuf>\nInstalamos un widget de chat con inteligencia artificial en tu sitio web, entrenado con la\n                  informaci\xF3n real de tu empresa (productos, precios, horarios, preguntas frecuentes).\n                  Responde autom\xE1ticamente a tus visitantes las 24 horas y captura sus datos de contacto\n                  para que les hagas seguimiento.\n</div> </div> </div> <div class="accordion-item" data-astro-cid-e5xgjkuf> <h3 class="accordion-header" data-astro-cid-e5xgjkuf> <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqc2" data-astro-cid-e5xgjkuf>\n\xBFCu\xE1nto cuesta un chatbot con IA para mi sitio web?\n</button> </h3> <div id="faqc2" class="accordion-collapse collapse" data-bs-parent="#faqChatbot" data-astro-cid-e5xgjkuf> <div class="accordion-body text-muted" data-astro-cid-e5xgjkuf>\nTenemos dos planes fijos, sin costos ocultos: $10.000 CLP mensuales para pymes y\n                  emprendimientos, y $15.000 CLP mensuales para empresas. El pago es por transferencia\n                  bancaria.\n</div> </div> </div> <div class="accordion-item" data-astro-cid-e5xgjkuf> <h3 class="accordion-header" data-astro-cid-e5xgjkuf> <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqc3" data-astro-cid-e5xgjkuf>\n\xBFM\xE1s adelante puedo sumar WhatsApp?\n</button> </h3> <div id="faqc3" class="accordion-collapse collapse" data-bs-parent="#faqChatbot" data-astro-cid-e5xgjkuf> <div class="accordion-body text-muted" data-astro-cid-e5xgjkuf>\nPor ahora el servicio est\xE1 enfocado 100% en tu sitio web. Si m\xE1s adelante quieres sumar\n                  atenci\xF3n por WhatsApp Business, lo evaluamos como una ampliaci\xF3n aparte.\n</div> </div> </div> <div class="accordion-item" data-astro-cid-e5xgjkuf> <h3 class="accordion-header" data-astro-cid-e5xgjkuf> <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqc4" data-astro-cid-e5xgjkuf>\n\xBFNecesito saber programar para usar el chatbot?\n</button> </h3> <div id="faqc4" class="accordion-collapse collapse" data-bs-parent="#faqChatbot" data-astro-cid-e5xgjkuf> <div class="accordion-body text-muted" data-astro-cid-e5xgjkuf>\nNo. Nosotros configuramos el chatbot completo, entrenamos la IA con la informaci\xF3n de tu\n                  negocio y te dejamos un panel simple para revisar conversaciones y actualizar respuestas\n                  cuando lo necesites.\n</div> </div> </div> </div> </div> </div> </div> </section>  <section id="contacto" class="py-5" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row" data-astro-cid-e5xgjkuf> <div class="col-lg-8 mx-auto" data-astro-cid-e5xgjkuf> ', ' </div> </div> </div> </section>  <section class="py-5 bg-gradient-primary text-white cta-section" data-astro-cid-e5xgjkuf> <div class="container" data-astro-cid-e5xgjkuf> <div class="row" data-astro-cid-e5xgjkuf> <div class="col-lg-8 mx-auto text-center" data-astro-cid-e5xgjkuf> <h2 class="display-5 fw-bold mb-4" data-astro-cid-e5xgjkuf>\xBFListo para automatizar tu atenci\xF3n al cliente?</h2> <p class="lead mb-4" data-astro-cid-e5xgjkuf>\nCotizaci\xF3n gratuita y sin compromiso. Te asesoramos sobre el mejor plan para tu empresa.\n</p> <div class="cta-buttons" data-astro-cid-e5xgjkuf> <a href="#contacto" class="btn btn-light btn-lg me-3" data-astro-cid-e5xgjkuf> <i class="ti ti-mail me-2" data-astro-cid-e5xgjkuf></i>Cotizaci\xF3n Gratuita\n</a> <a href="tel:+56961765268" class="btn btn-outline-light btn-lg" data-astro-cid-e5xgjkuf> <i class="ti ti-phone me-2" data-astro-cid-e5xgjkuf></i>(+56) 9 61765268\n</a> </div> </div> </div> </div> </section> ', " "])), maybeRenderHead(), renderComponent($$result2, "Formulario", $$Formulario, { "title": "Cotiza tu Chatbot con IA", "subtitle": "Cu\xE9ntanos sobre tu empresa y te enviamos una propuesta sin compromiso", "selectPlaceholder": "\xBFQu\xE9 necesitas?", "planOptions": [
    { value: "Plan Pyme - $10.000 CLP/mes", label: "Plan Pyme ($10.000 CLP/mes)" },
    { value: "Plan Empresa - $15.000 CLP/mes", label: "Plan Empresa ($15.000 CLP/mes)" },
    { value: "No estoy seguro, quiero asesor\xEDa", label: "No estoy seguro, quiero asesor\xEDa" }
  ], "data-astro-cid-e5xgjkuf": true }), renderComponent($$result2, "DemoChatWidget", $$DemoChatWidget, { "data-astro-cid-e5xgjkuf": true })) })}  `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/chatbot-ia.astro", void 0);

const $$file = "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/chatbot-ia.astro";
const $$url = "/./chatbot-ia";

const chatbotIa = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$ChatbotIa,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Formulario as $, chatbotIa as c };
