const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

/**
 * Só a home é indexada: a 404 nunca, e o DevPlay enquanto não for anunciado.
 * Builds de preview do Netlify (variável CONTEXT) também não.
 */
export function shouldNoindex(page, context) {
  return page !== 'home' || (context !== undefined && context !== 'production')
}

const meta = (key, name, value) => `<meta ${key}="${name}" content="${escape(value)}" />`

/** Canonical, idiomas, cartão de rede social e dados estruturados. */
function seoTags(seo, title, description) {
  if (!seo) return []
  return [
    `<link rel="canonical" href="${seo.canonical}" />`,
    ...seo.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', seo.siteName),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', seo.canonical),
    meta('property', 'og:image', seo.image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', title),
    meta('property', 'og:locale', seo.locale),
    meta('property', 'og:locale:alternate', seo.alternateLocale),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', seo.image),
    meta('name', 'twitter:image:alt', title),
    `<script type="application/ld+json">${seo.jsonLd}</script>`,
  ]
}

export function buildHead({ title, description, noindex, seo, styles = [], preloads = [], fonts = [], scripts = [] }) {
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '',
    ...seoTags(seo, title, description),
    ...fonts.map((href) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${href}" />`),
    ...styles.map((href) => `<link rel="stylesheet" crossorigin href="/${href}" />`),
    ...scripts.map((src) => `<script type="module" crossorigin src="/${src}"></script>`),
    ...preloads.map((href) => `<link rel="modulepreload" crossorigin href="/${href}" />`),
  ]
    .filter(Boolean)
    .join('\n    ')
}

/**
 * O endereço de e-mail vai como referências de caractere: o navegador lê e o
 * link funciona sem script, mas o coletor de spam que só varre texto não acha.
 */
export function hideEmail(html, address) {
  const encode = (text) => [...text].map((c) => `&#${c.codePointAt(0)};`).join('')
  return html.replaceAll(`mailto:${address}`, encode(`mailto:${address}`)).replaceAll(address, encode(address))
}
