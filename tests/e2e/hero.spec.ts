import { expect, test } from '@playwright/test'

// Um celular pequeno: o que o recrutador vê sem rolar.
const small = { width: 360, height: 640 }

for (const [path, cv] of [
  ['/', 'Baixar currículo (PDF)'],
  ['/en', 'Download résumé (PDF)'],
] as const) {
  test.describe(`hero de ${path} em 360×640`, () => {
    test.use({ viewport: small })

    test('nome, especialidade, resumo, stack, remoto e contatos aparecem sem rolar', async ({ page }) => {
      await page.goto(path)
      const hero = page.locator('.hero')
      const visible = [
        hero.getByRole('heading', { level: 1 }),
        hero.locator('.role'),
        hero.locator('.focus'),
        hero.locator('.available'),
        hero.locator('.summary'),
        hero.locator('.chips'),
        hero.getByRole('link', { name: cv }),
        hero.getByRole('link', { name: 'LinkedIn' }),
        hero.getByRole('link', { name: /e-?mail/i }),
      ]
      for (const item of visible) await expect(item).toBeInViewport({ ratio: 1 })
      // os números vêm logo abaixo, no fluxo da página; o game não é anunciado
      await expect(hero.locator('.proof li')).toHaveCount(3)
      await expect(page.locator('a[href*="devplay"]')).toHaveCount(0)
    })

    test('nada estoura a largura', async ({ page }) => {
      await page.goto(path)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(small.width)
    })

    test('nome, títulos e linhas de identificação ficam em uma linha só', async ({ page }) => {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const wrapped = await page.evaluate(() =>
        [...document.querySelectorAll('h1, h2, h3, .hero .role, .hero .available, .hero .proof strong')]
          .filter((node) => {
            const style = getComputedStyle(node)
            const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
            // clientHeight ignora a borda e a inclinação das etiquetas
            return node.clientHeight - padding > parseFloat(style.lineHeight) * 1.5
          })
          .map((node) => node.textContent),
      )
      expect(wrapped).toEqual([])
    })
  })
}

// as frases dos números são maiores que as antigas: podem quebrar, sem virar parágrafo nem serem cortadas
for (const width of [320, 360, 390, 414, 768, 1280, 1440, 1920]) {
  for (const path of ['/', '/en']) {
    test(`números e especialidade legíveis em ${path}, ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const found = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        cut: [...document.querySelectorAll('.hero *')].filter((n) => n.clientWidth && n.scrollWidth > n.clientWidth + 1 && !n.closest('.welcome, .chip, .contacts')).map((n) => n.textContent),
        lines: [...document.querySelectorAll('.hero .proof span, .hero .focus')].map((n) => Math.round(n.getBoundingClientRect().height / parseFloat(getComputedStyle(n).lineHeight))),
      }))
      expect(found.overflow).toBeLessThanOrEqual(0)
      // o que sai pela esquerda não aumenta a rolagem: a marca é conferida à parte
      expect(await page.locator('.site-header .brand').evaluate((n) => n.getBoundingClientRect().left)).toBeGreaterThanOrEqual(0)
      // com espaço, a marca fica em uma linha; só em telas estreitas pode quebrar
      if (width >= 414) expect(await page.locator('.site-header .brand').evaluate((n) => {
        const text = document.createRange()
        text.selectNodeContents(n)
        return new Set([...text.getClientRects()].map((r) => Math.round(r.top))).size
      })).toBe(1)
      const cv = await page.locator('.hero-contacts a.primary').evaluate((n) => {
        const inside = document.createRange()
        inside.selectNodeContents(n)
        const out = n.getBoundingClientRect()
        const content = inside.getBoundingClientRect()
        return Math.min(content.left - out.left, out.right - content.right)
      })
      expect(cv, 'folga do ícone do currículo').toBeGreaterThanOrEqual(4)
      if (width >= 360) expect(await page.locator('h1').evaluate((n) => Math.round(n.getBoundingClientRect().height / parseFloat(getComputedStyle(n).lineHeight)))).toBe(1)
      expect(found.cut).toEqual([])
      expect(Math.max(...found.lines)).toBeLessThanOrEqual(width < 360 ? 4 : 3)
    })
  }
}

test('os detalhes da experiência abrem sem JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/')
  const details = page.locator('.job-main details').first()
  await expect(details.locator('li').first()).toBeHidden()
  await details.locator('summary').click()
  await expect(details.locator('li').first()).toBeVisible()
  await context.close()
})

test('a fonte que chega atrasada não empurra a página', async ({ page }) => {
  await page.route('**/*.woff2', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    await route.continue()
  })
  const font = page.waitForResponse('**/*.woff2')
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const section = page.locator('main > section').first()
  const top = () => section.evaluate((element) => element.getBoundingClientRect().top)
  const before = await top()
  await (await font).finished()
  await page.evaluate(() => document.fonts.ready)
  expect(await top()).toBe(before)
})
