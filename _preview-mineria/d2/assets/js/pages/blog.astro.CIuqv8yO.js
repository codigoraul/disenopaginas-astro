import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../astro.BxJClE24.js';
import 'kleur/colors';
import { $ as $$Layout } from './404.astro.600N3cPp.js';
import { $ as $$Breadcrumb } from './_slug_.astro.9PT_CoGU.js';
/* empty css                        */

// ---------------------------------------------------------------
// Conexión con WordPress headless (diseñopaginas.cl/admin)
// Se usa el dominio en formato punycode porque Node/fetch maneja
// mejor las URLs sin la ñ.
// ---------------------------------------------------------------

const WP_URL = 'https://xn--diseopaginas-dhb.cl/admin/wp-json/wp/v2';

/**
 * Trae todas las entradas publicadas, con imagen destacada y categoría
 * incrustadas (_embed) para no hacer una petición extra por post.
 */
async function getPosts(perPage = 100) {
  const res = await fetch(`${WP_URL}/posts?per_page=${perPage}&_embed`);
  if (!res.ok) throw new Error(`WordPress respondió ${res.status} al pedir las entradas`);
  const posts = await res.json();
  return posts.map(normalizePost);
}

/**
 * Convierte la respuesta cruda de WordPress a un objeto simple y
 * predecible para usar en las plantillas Astro.
 */
function normalizePost(post) {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const terms = post._embedded?.['wp:term']?.[0] || [];

  // Yoast expone su SEO en yoast_head_json (título, meta description,
  // canonical y Open Graph). Lo usamos para el <head> de Astro.
  const yoast = post.yoast_head_json || {};

  return {
    id: post.id,
    slug: post.slug,
    title: decodeEntities(post.title?.rendered || ''),
    excerpt: stripTags(post.excerpt?.rendered || ''),
    content: post.content?.rendered || '',
    date: post.date,
    dateFormatted: formatDate(post.date),
    image: media?.source_url || null,
    imageAlt: media?.alt_text || decodeEntities(post.title?.rendered || ''),
    category: terms[0]?.name ? decodeEntities(terms[0].name) : 'Blog',
    readingTime: readingTime(post.content?.rendered || ''),

    // --- SEO desde Yoast (con respaldo si algún campo viene vacío) ---
    seoTitle: yoast.title || decodeEntities(post.title?.rendered || ''),
    seoDescription:
      yoast.description || stripTags(post.excerpt?.rendered || ''),
    seoKeyword: yoast.focus_keyword || null,
    ogImage: yoast.og_image?.[0]?.url || media?.source_url || null,
  };
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, '').trim());
}

function decodeEntities(str) {
  return str
    .replace(/&#8217;|&#039;|&#39;/g, "'")
    .replace(/&#8220;|&#8221;|&quot;/g, '"')
    .replace(/&#8211;/g, '–')
    .replace(/&#8230;/g, '…')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function readingTime(html) {
  const words = stripTags(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const wordpress = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  WP_URL,
  getPosts
}, Symbol.toStringTag, { value: 'Module' }));

const $$Blog = createComponent(async ($$result, $$props, $$slots) => {
  const wpPosts = await getPosts();
  const posts = wpPosts.map((post) => ({
    title: post.title,
    url: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    category: post.category,
    dateFormatted: post.dateFormatted
  }));
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Blog - Dise\xF1o Web y Tecnolog\xEDa", "data-astro-cid-ijnerlr2": true }, { "default": ($$result2) => renderTemplate`  ${renderComponent($$result2, "Breadcrumb", $$Breadcrumb, { "title": "Blog", "currentPage": "Blog Grid", "data-astro-cid-ijnerlr2": true })}  ${maybeRenderHead()}<div class="blog-section bg-white" data-astro-cid-ijnerlr2> <div class="container" data-astro-cid-ijnerlr2> <!-- Section Heading --> <div class="row" data-astro-cid-ijnerlr2> <div class="col-12 text-center mb-5" data-astro-cid-ijnerlr2> <h2 class="section-title" data-astro-cid-ijnerlr2>Artículos Destacados</h2> </div> </div> <div class="row g-4 g-xxl-5 justify-content-center" data-astro-cid-ijnerlr2> ${posts.map((post, i) => renderTemplate`<div class="col-12 col-sm-6 col-lg-4" data-astro-cid-ijnerlr2> <div class="blog-card wow fadeInUp" data-wow-duration="400ms"${addAttribute(`${Math.min(i, 5) * 60}ms`, "data-wow-delay")} data-astro-cid-ijnerlr2> <!-- Post Image --> <div class="post-img" data-astro-cid-ijnerlr2> ${post.image && renderTemplate`<a${addAttribute(post.url, "href")} data-astro-cid-ijnerlr2> <img loading="lazy"${addAttribute(post.image, "src")}${addAttribute(post.imageAlt, "alt")} data-astro-cid-ijnerlr2> </a>`} </div> <!-- Post Body --> <div class="post-body" data-astro-cid-ijnerlr2> <div class="blog-meta flex-wrap d-flex align-items-center gap-2" data-astro-cid-ijnerlr2> <span class="cat" data-astro-cid-ijnerlr2>${post.category}</span> <div class="dot" data-astro-cid-ijnerlr2></div> <span data-astro-cid-ijnerlr2>${post.dateFormatted}</span> </div> <a class="post-title h4"${addAttribute(post.url, "href")} data-astro-cid-ijnerlr2>${post.title}</a> <a class="read-more-btn"${addAttribute(post.url, "href")} data-astro-cid-ijnerlr2>
Leer más <i class="ti ti-arrow-right" data-astro-cid-ijnerlr2></i> </a> </div> </div> </div>`)} </div> </div> <!-- Divider --> <div class="divider" data-astro-cid-ijnerlr2></div> </div> ` })} `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/blog.astro", void 0);

const $$file = "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/blog.astro";
const $$url = "/./blog";

const blog = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Blog,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { blog as b, wordpress as w };
