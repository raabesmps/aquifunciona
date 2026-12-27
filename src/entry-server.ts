import { renderToString } from 'vue/server-renderer'
import { buildApp } from './app'
import { profile } from './content/profile'
import { dictionaries } from './i18n'
import type { Route } from './routes'

export { buildCv } from './content/cv'
export { routes } from './routes'

export async function render(route: Route) {
  const app = await buildApp(route, true)
  const dictionary = dictionaries[route.lang]
  const { title } = dictionary[route.page]
  const description =
    route.page === 'home'
      ? `${profile.name}, ${profile.role[route.lang]}. ${profile.tagline[route.lang]} ${profile.availability[route.lang]}.`
      : dictionary[route.page].description
  return { html: await renderToString(app), htmlLang: dictionary.htmlLang, title, description }
}
