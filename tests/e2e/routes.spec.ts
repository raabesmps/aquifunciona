import { expect, test } from '@playwright/test'
import { pages } from './pages'

for (const page of pages) {
  test(`${page.path}: status, idioma, título e sem erro no console`, async ({ page: tab }) => {
    const errors: string[] = []
    tab.on('pageerror', (error) => errors.push(error.message))
    tab.on('console', (message) => {
      // O próprio 404 do documento aparece no console de alguns navegadores.
      if (message.type() === 'error' && !(page.status === 404 && message.text().includes('404'))) {
        errors.push(message.text())
      }
    })

    const response = await tab.goto(page.path)

    expect(response?.status()).toBe(page.status)
    expect(response?.headers()['content-security-policy']).toContain("default-src 'self'")
    await expect(tab.locator('html')).toHaveAttribute('lang', page.lang)
    await expect(tab.getByRole('heading', { level: 1 })).toHaveText(page.heading)
    // "rede ociosa" estoura o tempo com a máquina cheia; meio segundo basta para os erros aparecerem
    await tab.waitForTimeout(500)
    expect(errors).toEqual([])
  })
}

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const page of pages) {
    test(`${page.path} continua legível`, async ({ page: tab }) => {
      await tab.goto(page.path)
      await expect(tab.getByRole('heading', { level: 1 })).toHaveText(page.heading)
    })
  }
})

for (const [path, file] of [
  ['/', '/cv/cv-raabe-sampaio-pt.pdf'],
  ['/en', '/cv/cv-raabe-sampaio-en.pdf'],
] as const) {
  test(`${path} oferece o currículo do idioma`, async ({ page, request }) => {
    await page.goto(path)
    const links = page.locator(`a[download][href="${file}"]`)
    await expect(links.first()).toBeVisible()

    const response = await request.get(file)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toBe('application/pdf')
  })
}

for (const path of ['/', '/en']) {
  test(`${path} baixa só o tema e o script leve do gato`, async ({ page }) => {
    const scripts: string[] = []
    page.on('request', (request) => {
      if (request.resourceType() === 'script') scripts.push(request.url())
    })

    await page.goto(path)
    await page.waitForTimeout(500)

    expect(scripts).toHaveLength(2)
    expect(scripts.some((url) => url.endsWith('/theme.js'))).toBe(true)
    expect(scripts.some((url) => url.includes('/_app/companion-'))).toBe(true)
  })
}

test('a 404 baixa só o tema', async ({ page }) => {
  const scripts: string[] = []
  page.on('request', (request) => {
    if (request.resourceType() === 'script') scripts.push(request.url())
  })

  await page.goto('/nao-existe')
  await page.waitForTimeout(500)

  expect(scripts.map((url) => new URL(url).pathname)).toEqual(['/theme.js'])
})

test('o /devplay carrega o próprio código', async ({ page }) => {
  const scripts: string[] = []
  page.on('request', (request) => {
    if (request.resourceType() === 'script') scripts.push(request.url())
  })

  await page.goto('/devplay')
  await page.waitForLoadState('networkidle')

  expect(scripts.some((url) => url.includes('DevPlayPage'))).toBe(true)
})

test('a troca de idioma preserva a página', async ({ page }) => {
  await page.goto('/devplay')
  await page.getByRole('link', { name: 'Read in English' }).click()
  await expect(page).toHaveURL('/en/devplay')
  await page.getByRole('link', { name: 'Ler em português' }).click()
  await expect(page).toHaveURL('/devplay')
})

test('os endereços antigos dos currículos redirecionam para os novos', async ({ request }) => {
  for (const lang of ['pt', 'en']) {
    const old = await request.get(`/assets/docs/cv-raabe-sampaio-${lang}.pdf`, { maxRedirects: 0 })
    expect(old.status()).toBe(301)
    expect(old.headers()['location']).toBe(`/cv/cv-raabe-sampaio-${lang}.pdf`)
    expect((await request.get(`/assets/docs/cv-raabe-sampaio-${lang}.pdf`)).headers()['content-type']).toBe('application/pdf')
  }
})
