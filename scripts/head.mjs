const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

/**
 * 404 nunca é indexada. Builds de preview do Netlify (variável CONTEXT)
 * também não.
 */
export function shouldNoindex(page, context) {
  return page === 'notFound' || (context !== undefined && context !== 'production')
}

export function buildHead({ title, description, noindex, styles = [], preloads = [], fonts = [], scripts = [] }) {
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '',
    ...fonts.map((href) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${href}" />`),
    ...styles.map((href) => `<link rel="stylesheet" crossorigin href="/${href}" />`),
    ...scripts.map((src) => `<script type="module" crossorigin src="/${src}"></script>`),
    ...preloads.map((href) => `<link rel="modulepreload" crossorigin href="/${href}" />`),
  ]
    .filter(Boolean)
    .join('\n    ')
}
