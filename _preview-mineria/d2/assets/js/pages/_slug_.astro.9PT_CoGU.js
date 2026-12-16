import { a as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, r as renderTemplate, d as renderComponent, u as unescapeHTML } from '../astro.BxJClE24.js';
import 'kleur/colors';
import { $ as $$Layout } from './404.astro.600N3cPp.js';
import 'clsx';
/* empty css                        */
/* empty css                          */

const $$Astro$1 = createAstro();
const $$Breadcrumb = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Breadcrumb;
  const { title, currentPage, bgImage = "/assets/img/bg-img/bg-title.webp" } = Astro2.props;
  return renderTemplate`<!-- Breadcrumb Section -->${maybeRenderHead()}<div class="breadcrumb-section"${addAttribute(`background-image: url('${bgImage}'); background-size: 100% auto; background-position: center 40px; background-repeat: no-repeat;`, "style")} data-astro-cid-qaanghzh> <div class="container" data-astro-cid-qaanghzh> <!-- Breadcrumb Content --> <div class="breadcrumb-content" data-astro-cid-qaanghzh> <p class="breadcrumb-title" style="font-size: 32px; font-weight: 500; letter-spacing: 0.05rem; color: #dadada; line-height: 1.25; text-shadow: 1px 1px 2px rgb(47, 95, 168);" data-astro-cid-qaanghzh> ${title} </p> <ul class="list-unstyled" style="color: #cdcdcd;" data-astro-cid-qaanghzh> <li data-astro-cid-qaanghzh><a href="/" style="color: #cdcdcd; text-decoration: none;" data-astro-cid-qaanghzh>Inicio</a></li> <li style="color: #cdcdcd; opacity: 0.8;" data-astro-cid-qaanghzh>${currentPage}</li> </ul> </div> </div> </div> `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/components/Breadcrumb.astro", void 0);

const $$Astro = createAstro();
async function getStaticPaths() {
  const { getPosts } = await import('./blog.astro.CIuqv8yO.js').then(n => n.w);
  const posts = await getPosts();
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post }
  }));
}
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { post } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": post.seoTitle, "description": post.seoDescription, "keywords": post.seoKeyword, "ogImage": post.ogImage, "ogType": "article", "data-astro-cid-4sn4zg3r": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Breadcrumb", $$Breadcrumb, { "title": "Blog", "currentPage": post.title, "data-astro-cid-4sn4zg3r": true })} ${maybeRenderHead()}<div class="blog-section" data-astro-cid-4sn4zg3r> <div class="post-container" data-astro-cid-4sn4zg3r> <article class="single-post" data-astro-cid-4sn4zg3r> <div class="post-meta-top d-flex flex-wrap align-items-center gap-2 mb-3" data-astro-cid-4sn4zg3r> <span class="cat" data-astro-cid-4sn4zg3r>${post.category}</span> <div class="dot" data-astro-cid-4sn4zg3r></div> <span data-astro-cid-4sn4zg3r>${post.dateFormatted}</span> <div class="dot" data-astro-cid-4sn4zg3r></div> <span data-astro-cid-4sn4zg3r>${post.readingTime} min de lectura</span> </div> <h1 class="post-heading mb-4" data-astro-cid-4sn4zg3r>${post.title}</h1> <div class="post-content" data-astro-cid-4sn4zg3r>${post.image && renderTemplate`<img class="post-cover"${addAttribute(post.image, "src")}${addAttribute(post.imageAlt, "alt")} loading="eager" data-astro-cid-4sn4zg3r>`} ${unescapeHTML(post.content)}</div> <div class="preferred-source-box" data-astro-cid-4sn4zg3r> <span class="preferred-source-text" data-astro-cid-4sn4zg3r>
¿Te sirvió este artículo? Agréganos como fuente preferida en Google 🔎
</span> <a class="preferred-source-btn" href="https://google.com/preferences/source?q=https://diseñopaginas.cl" target="_blank" rel="noopener" data-astro-cid-4sn4zg3r> <img src="/assets/img/badges/google-preferred-source.webp" alt="Añadir como fuente preferida en Google" width="169" height="53" data-astro-cid-4sn4zg3r> </a> </div> </article> </div> <div class="divider" data-astro-cid-4sn4zg3r></div> </div> ` })} `;
}, "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/blog/[slug].astro", void 0);

const $$file = "/sessions/rcw-01xarqpvti4jc9zfxtkwovze/build-main/src/pages/blog/[slug].astro";
const $$url = "/./blog/[slug]";

const _slug_ = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Breadcrumb as $, _slug_ as _ };
