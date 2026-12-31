import { expect, test, type Page } from '@playwright/test'

const boxes = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().toJSON() as DOMRect))
const same = (values: number[]) => Math.max(...values) - Math.min(...values) <= 1

test('no desktop os quatro contatos do hero ficam numa linha, da mesma altura', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const links = await boxes(page, '.intro .contacts a')
  expect(links).toHaveLength(4)
  expect(same(links.map((box) => box.top))).toBe(true)
  expect(same(links.map((box) => box.height))).toBe(true)
  const clipped = await page.locator('.intro .contacts a').evaluateAll((nodes) => nodes.filter((node) => node.scrollWidth > node.clientWidth).length)
  expect(clipped).toBe(0)
})

test('no celular os contatos viram uma grade 2×2', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/')
  const links = await boxes(page, '.intro .contacts a')
  expect(new Set(links.map((box) => Math.round(box.top))).size).toBe(2)
  expect(same(links.map((box) => box.width))).toBe(true)
})

test('"Mais projetos" alinha cartões, texto, fichas e botões', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await page.locator('details.more > summary').click()
  const cards = await boxes(page, '.more-list > li')
  const perRow = cards.filter((card) => Math.abs(card.top - cards[0]!.top) <= 1).length
  expect(perRow).toBeGreaterThan(1)
  for (const [selector, edge] of [['.more-list > li', 'height'], ['.more-list > li > p', 'top'], ['.more-list > li > .chips', 'top'], ['.more-list > li > .links', 'bottom']] as const) {
    const row = (await boxes(page, selector)).slice(0, perRow)
    expect(same(row.map((box) => box[edge])), `${selector} ${edge}`).toBe(true)
  }
})

for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
  test(`nada encosta na borda de um cartão em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.locator('details').evaluateAll((all) => all.forEach((node) => node.setAttribute('open', '')))
    const touching = await page.evaluate(() =>
      [...document.querySelectorAll('.card, .tile')].flatMap((card) => {
        const edge = card.getBoundingClientRect()
        return [...card.querySelectorAll('h1, h2, h3, h4, p, a, .chips li, dt, dd, .entries li, .bullets li, .screen')]
          .filter((node) => !node.closest('.bubble, .sr-only'))
          .filter((node) => {
            const box = node.getBoundingClientRect()
            return box.width > 0 && (box.left - edge.left < 11 || edge.right - box.right < 11 || box.top - edge.top < 6 || edge.bottom - box.bottom < 6)
          })
          .map((node) => `${card.className}: ${node.textContent?.trim().slice(0, 30)}`)
      }),
    )
    expect(touching).toEqual([])
  })

  test(`as fichas respiram: longe do texto de cima e da borda em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.locator('details').evaluateAll((all) => all.forEach((node) => node.setAttribute('open', '')))
    const tight = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.card .chips, .tile .chips')].flatMap((list) => {
        const box = list.getBoundingClientRect()
        const card = list.closest('.card, .tile')!.getBoundingClientRect()
        let above: Element | null = list
        while (above && !above.previousElementSibling && !above.matches('.card, .tile')) above = above.parentElement
        above = above?.previousElementSibling ?? null
        const found: string[] = []
        const where = `${list.getAttribute('aria-label')}`
        // o título do grupo é rótulo das fichas e fica junto delas
        if (above && !above.matches('h3, h4') && box.top - above.getBoundingClientRect().bottom < 11.5) found.push(`${where}: texto acima`)
        if (card.bottom - box.bottom < 11.5) found.push(`${where}: borda`)
        return found
      }),
    )
    expect(tight).toEqual([])
  })

  test(`o contato tem quatro ações com nome e o rodapé não as repete, em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const contact = page.locator('.sec-contact')
    await expect(contact.getByRole('heading', { name: 'Vamos conversar?' })).toBeVisible()
    for (const name of ['Enviar e-mail', 'LinkedIn', 'GitHub', 'Currículo (PDF)']) await expect(contact.getByRole('link', { name, exact: true })).toBeVisible()
    await expect(contact.getByRole('link', { name: 'Enviar e-mail' })).toHaveAttribute('href', /^mailto:/)
    await expect(contact.getByRole('link', { name: 'Currículo em inglês (PDF)' })).toHaveAttribute('href', /-en\.pdf$/)
    for (const box of await boxes(page, '.talk .contacts a')) expect(box.height).toBeGreaterThanOrEqual(44)
    expect(await page.locator('.talk .contacts a').evaluateAll((nodes) => nodes.filter((node) => node.scrollWidth > node.clientWidth).length)).toBe(0)
    await expect(page.locator('footer a[href^="mailto:"], footer a[href*="linkedin"], footer a[href$=".pdf"]')).toHaveCount(0)
    const [box] = await boxes(page, '.site-footer')
    expect(box!.height).toBeLessThanOrEqual(viewport.width < 700 ? 220 : 110)
  })

  test(`barra e rodapé ocupam a largura toda em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const width = await page.evaluate(() => document.documentElement.clientWidth)
    for (const selector of ['.site-header', '.site-footer']) {
      const [box] = await boxes(page, selector)
      expect(Math.abs(box!.width - width), selector).toBeLessThanOrEqual(1)
      expect(Math.abs(box!.left), selector).toBeLessThanOrEqual(1)
    }
    const footer = page.locator('footer')
    await expect(footer).toContainText('Raabe Sampaio')
    await expect(footer).toContainText('Disponível para vagas remotas')
    await expect(footer).toContainText(`© ${new Date().getFullYear()}`)
    await expect(footer.locator('a[href*="devplay"]')).toHaveCount(0)
  })
}

test('as tecnologias da experiência têm nome à vista; o resto abre por clique ou teclado', async ({ page }) => {
  await page.goto('/')
  const job = page.locator('.job').first()
  await expect(job.locator('.job-side > .chips').getByText('Laravel', { exact: true })).toBeVisible()
  const more = job.locator('details.more-tech')
  const sentry = more.getByText('Sentry', { exact: true })
  await expect(sentry).toBeHidden()
  await more.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(sentry).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(sentry).toBeHidden()
})

test('a tecnologia secundária abre no toque', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 360, height: 640 } })
  const page = await context.newPage()
  await page.goto('/')
  const more = page.locator('.job details.more-tech').first()
  await more.locator('summary').tap()
  await expect(more.getByText('Sentry', { exact: true })).toBeVisible()
  await context.close()
})

for (const width of [320, 360, 390]) {
  test(`no celular o menu leva a projetos e contato, e fecha sozinho, em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 640 })
    await page.goto('/')
    const menu = page.locator('.menu')
    const link = (id: string) => menu.locator(`a[href="#${id}"]`)
    await expect(link('projects')).toBeHidden()
    await menu.locator('summary').click()
    for (const id of ['projects', 'experience', 'stack', 'contact']) await expect(link(id)).toBeVisible()
    await link('contact').click()
    await expect(link('contact')).toBeHidden()
    await expect(page.locator('#contact')).toBeInViewport()

    await menu.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(link('projects')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(link('projects')).toBeHidden()
    await expect(menu.locator('summary')).toBeFocused()

    await menu.locator('summary').click()
    await page.locator('main').click({ position: { x: 4, y: 400 } })
    await expect(link('projects')).toBeHidden()

    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
    await expect(page.getByRole('link', { name: 'Read in English' })).toBeVisible()
  })
}

test('no desktop o menu do celular não existe', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await expect(page.locator('.menu')).toBeHidden()
  await expect(page.locator('.bar > nav')).toBeVisible()
})

for (const [path, name, done] of [['/', 'Copiar endereço de e-mail', 'E-mail copiado.'], ['/en', 'Copy email address', 'Email copied.']] as const) {
  test(`o e-mail aparece escrito e o botão copia, pelo teclado, em ${path}`, async ({ page }) => {
    // a área de transferência de verdade exige permissão diferente em cada motor: aqui se confere o que é pedido
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => void (document.documentElement.dataset.clip = text) } })
    })
    await page.goto(path)
    const address = (await page.locator('.mail').textContent())!
    expect(address).toMatch(/^[^@ ]+@[^@ ]+\.com$/)
    await expect(page.getByRole('link', { name: /Enviar e-mail|Send an email/ })).toHaveAttribute('href', `mailto:${address}`)
    const button = page.getByRole('button', { name })
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('.copy-status')).toHaveText(done)
    await expect(page.locator('html')).toHaveAttribute('data-clip', address)
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  })
}

test('se o navegador recusa a cópia, o endereço fica selecionado', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('negado')) } })
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Copiar endereço de e-mail' }).click()
  await expect(page.locator('.copy-status')).toContainText('selecionado')
  expect(await page.evaluate(() => getSelection()!.toString())).toBe(await page.locator('.mail').textContent())
})

test('sem JavaScript o endereço continua legível e o botão de copiar não aparece', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('.mail')).toBeVisible()
  await expect(page.locator('.copy')).toBeHidden()
  await context.close()
})

for (const [path, title] of [['/', 'Além do código'], ['/en', 'Beyond the code']] as const) {
  for (const width of [320, 390, 1280]) {
    test(`publicações: entre formação e contato, com os dois canais, em ${path} a ${width}px`, async ({ page, browserName }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(path)
      expect(await page.locator('main > section').evaluateAll((nodes) => nodes.slice(-3).map((n) => n.querySelector('h2')!.id))).toEqual(['education', 'writing', 'contact'])
      const section = page.locator('.sec-writing')
      await expect(section.getByRole('heading', { name: title })).toBeVisible()
      await expect(section.getByRole('link', { name: 'DEV.to' })).toHaveAttribute('href', 'https://dev.to/raabesmps')
      await expect(section.getByRole('link', { name: 'Medium' })).toHaveAttribute('href', 'https://medium.com/@raabesmps')
      await expect(section.locator('a svg')).toHaveCount(2)
      for (const box of await boxes(page, '.writing .contacts a')) expect(box.height).toBeGreaterThanOrEqual(44)
      expect(await section.locator('a, p, h2').evaluateAll((nodes) => nodes.filter((n) => n.clientWidth && n.scrollWidth > n.clientWidth + 1).length)).toBe(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)

      await section.getByRole('link', { name: 'DEV.to' }).focus()
      // o WebKit não leva o Tab a links (é opção do Safari): nele confere-se só que o link aceita foco
      if (browserName === 'webkit') await section.getByRole('link', { name: 'Medium' }).focus()
      else await page.keyboard.press('Tab')
      await expect(section.getByRole('link', { name: 'Medium' })).toBeFocused()
    })
  }
}

test('a página não pede nada a DEV.to nem a Medium, e os perfis estão nos dados estruturados', async ({ page }) => {
  const outside: string[] = []
  page.on('request', (request) => {
    if (/dev\.to|medium\.com/.test(request.url())) outside.push(request.url())
  })
  await page.goto('/')
  await page.locator('.sec-writing').scrollIntoViewIfNeeded()
  await page.waitForLoadState('networkidle')
  expect(outside).toEqual([])
  const data = await page.locator('script[type="application/ld+json"]').textContent()
  for (const url of ['https://dev.to/raabesmps', 'https://medium.com/@raabesmps']) {
    expect(data).toContain(url)
    expect(await (await page.request.get('/llms.txt')).text()).toContain(url)
  }
})
