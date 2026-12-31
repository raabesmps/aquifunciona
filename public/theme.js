/*
 * Tema claro ou escuro. Na primeira visita vale a preferência do sistema; o que
 * a pessoa escolher no botão fica guardado neste navegador. Carrega antes da
 * folha de estilo para a página não piscar no tema errado.
 */
;(() => {
  const root = document.documentElement
  // a barra do navegador acompanha o tema escolhido no botão
  const paint = () => {
    if (!root.dataset.theme) return
    const color = root.dataset.theme === 'dark' ? '#140d1e' : '#f5f1fa'
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = color
  }
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved
  } catch {
    // sem armazenamento, segue o sistema
  }
  addEventListener('DOMContentLoaded', paint)
  // copiar o e-mail: recurso do próprio navegador; se ele recusar, deixa o texto selecionado
  addEventListener('DOMContentLoaded', () => {
    for (const button of document.querySelectorAll('[data-copy]')) button.hidden = false
  })
  addEventListener('click', async (event) => {
    const button = event.target.closest?.('[data-copy]')
    if (!button) return
    const status = document.querySelector('.copy-status')
    status.textContent = ''
    try {
      await navigator.clipboard.writeText(button.dataset.copy)
      status.textContent = button.dataset.done
    } catch {
      getSelection().selectAllChildren(button.previousElementSibling)
      status.textContent = button.dataset.fallback
    }
  })
  // menu do celular: fecha ao escolher um destino, ao tocar fora e com Esc
  const openMenu = () => document.querySelector('.menu[open]')
  addEventListener('click', (event) => {
    const menu = openMenu()
    if (menu && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false
  })
  addEventListener('keydown', (event) => {
    const menu = openMenu()
    if (!menu || event.key !== 'Escape') return
    menu.open = false
    menu.querySelector('summary').focus()
  })
  addEventListener('click', (event) => {
    if (!event.target.closest?.('[data-theme-toggle]')) return
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
    paint()
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {
      // a escolha vale só nesta página
    }
  })
})()
