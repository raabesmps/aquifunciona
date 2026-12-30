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

  test(`o rodapé é baixo, só com ícones de contato, em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const footer = page.locator('footer')
    const links = footer.locator('.contacts a')
    await expect(links).toHaveCount(4)
    for (const box of await boxes(page, 'footer .contacts a')) expect([box.width, box.height]).toEqual([44, 44])
    expect(same((await boxes(page, 'footer .contacts a')).map((box) => box.top))).toBe(true)
    for (const name of ['Baixar currículo (PDF)', 'LinkedIn', 'E-mail', 'GitHub']) await expect(footer.getByRole('link', { name })).toBeVisible()
    await links.first().hover()
    await expect(links.first().locator('.tip')).toBeVisible()
    const [box] = await boxes(page, '.site-footer')
    expect(box!.height).toBeLessThanOrEqual(viewport.width < 700 ? 330 : 230)
  })

  test(`barra e rodapé ocupam a largura toda em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const width = await page.evaluate(() => document.documentElement.clientWidth)
    for (const selector of ['.site-header', '.site-footer', '.foot-body']) {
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
