import { renderToString } from 'vue/server-renderer'
import { buildApp } from './app'
import { dictionaries } from './i18n'
import type { Route } from './routes'
import { about, seoFor } from './seo'

export { buildCv } from './content/cv'
export { routes } from './routes'
export { email } from './content/profile'
export { llms, robots, sitemap } from './seo'

export async function render(route: Route) {
  const app = await buildApp(route, true)
  const dictionary = dictionaries[route.lang]
  const { title } = dictionary[route.page]
  // a descrição do DevPlay ainda é texto da Raabe por vir; nas metas vai a do perfil
  const description = route.page === 'notFound' ? dictionary.notFound.description : about(route.lang)
  return { html: await renderToString(app), htmlLang: dictionary.htmlLang, title, description, seo: seoFor(route) }
}
