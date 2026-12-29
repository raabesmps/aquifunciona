import { expect, test } from '@playwright/test'

// Um celular pequeno: o que o recrutador vê sem rolar.
const small = { width: 360, height: 640 }

for (const [path, cv] of [
  ['/', 'Baixar currículo (PDF)'],
  ['/en', 'Download résumé (PDF)'],
] as const) {
  test.describe(`hero de ${path} em 360×640`, () => {
    test.use({ viewport: small })

    test('nome, nível, resumo, stack, remoto, contatos e o primeiro número aparecem sem rolar', async ({ page }) => {
      await page.goto(path)
      const hero = page.locator('.hero')
      const visible = [
        hero.getByRole('heading', { level: 1 }),
        hero.locator('.role'),
        hero.locator('.level'),
        hero.locator('.available'),
        hero.locator('.summary'),
        hero.locator('.chips'),
        // o resumo pessoal ocupa mais que a frase antiga: os outros dois números vêm logo abaixo
        hero.locator('.proof li').first(),
        hero.getByRole('link', { name: cv }),
        hero.getByRole('link', { name: 'LinkedIn' }),
        hero.getByRole('link', { name: /e-?mail/i }),
      ]
      for (const item of visible) await expect(item).toBeInViewport({ ratio: 1 })
      // o cartão do gato e a porta do /devplay vêm logo abaixo, a um toque de rolagem
      await expect(hero.locator('.devplay-door')).toBeVisible()
    })

    test('nada estoura a largura', async ({ page }) => {
      await page.goto(path)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(small.width)
    })

    test('nome, títulos e linhas de identificação ficam em uma linha só', async ({ page }) => {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const wrapped = await page.evaluate(() =>
        [...document.querySelectorAll('h1, h2, h3, .hero .role, .hero .level, .hero .available, .hero .proof li')]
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

test('os detalhes da experiência abrem sem JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/')
  const details = page.locator('.job details').first()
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
