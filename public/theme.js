/*
 * Tema claro ou escuro. Na primeira visita vale a preferência do sistema; o que
 * a pessoa escolher no botão fica guardado neste navegador. Carrega antes da
 * folha de estilo para a página não piscar no tema errado.
 */
;(() => {
  const root = document.documentElement
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved
  } catch {
    // sem armazenamento, segue o sistema
  }
  addEventListener('click', (event) => {
    if (!event.target.closest?.('[data-theme-toggle]')) return
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {
      // a escolha vale só nesta página
    }
  })
})()
