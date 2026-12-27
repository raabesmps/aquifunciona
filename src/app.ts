import { createApp, createSSRApp, type Component } from 'vue'
import App from './App.vue'
import type { PageId, Route } from './routes'

/** Cada página é um chunk próprio: o código do /devplay não chega à home. */
const pages: Record<PageId, () => Promise<{ default: Component }>> = {
  home: () => import('./pages/HomePage.vue'),
  devplay: () => import('./pages/DevPlayPage.vue'),
  notFound: () => import('./pages/NotFoundPage.vue'),
}

export async function buildApp(route: Route, hydrate: boolean) {
  const { default: page } = await pages[route.page]()
  const factory = hydrate ? createSSRApp : createApp
  return factory(App, { route, page })
}
