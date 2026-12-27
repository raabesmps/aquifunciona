import { buildApp } from './app'
import { resolveRoute } from './routes'
import './style.css'

const root = document.querySelector('#app')
if (root) {
  // No build há HTML pré-renderizado para hidratar; no `vite dev` o #app vem vazio.
  const app = await buildApp(resolveRoute(location.pathname), root.firstElementChild !== null)
  app.mount(root)
}
