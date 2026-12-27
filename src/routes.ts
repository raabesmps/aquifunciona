export type Lang = 'pt' | 'en'
export type PageId = 'home' | 'devplay' | 'notFound'

export interface Route {
  page: PageId
  lang: Lang
  /** Caminho público, sem barra no final (exceto a raiz). */
  path: string
  /** Arquivo gerado em dist/. */
  file: string
}

export const routes: readonly Route[] = [
  { page: 'home', lang: 'pt', path: '/', file: 'index.html' },
  { page: 'devplay', lang: 'pt', path: '/devplay', file: 'devplay.html' },
  { page: 'home', lang: 'en', path: '/en', file: 'en.html' },
  { page: 'devplay', lang: 'en', path: '/en/devplay', file: 'en/devplay.html' },
  { page: 'notFound', lang: 'pt', path: '/404', file: '404.html' },
  { page: 'notFound', lang: 'en', path: '/en/404', file: 'en/404.html' },
]

export function routeFor(page: PageId, lang: Lang): Route {
  const route = routes.find((r) => r.page === page && r.lang === lang)
  if (!route) throw new Error(`Rota não declarada: ${page} (${lang})`)
  return route
}

/** Qualquer caminho desconhecido é a página 404 do idioma correspondente. */
export function resolveRoute(pathname: string): Route {
  const clean = pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/'
  const found = routes.find((r) => r.path === clean)
  if (found) return found
  return routeFor('notFound', clean.startsWith('/en/') ? 'en' : 'pt')
}
