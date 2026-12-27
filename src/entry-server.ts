import { renderToString } from 'vue/server-renderer'
import { buildApp } from './app'
import { dictionaries } from './i18n'
import type { Route } from './routes'

export { routes } from './routes'

export async function render(route: Route) {
  const app = await buildApp(route, true)
  const dictionary = dictionaries[route.lang]
  const { title, description } = dictionary[route.page]
  return { html: await renderToString(app), htmlLang: dictionary.htmlLang, title, description }
}
