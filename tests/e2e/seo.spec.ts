import { expect, test } from '@playwright/test'
import { profile } from '../../src/content/profile'
import { hasForbidden } from '../unit/forbidden'
import { pages } from './pages'

const SITE = 'https://aquifunciona.dev.br'
const address = `${profile.email.user}@${profile.email.domain}`
const indexable = pages.filter((page) => page.status === 200 && !page.path.includes('devplay'))
const unlisted = pages.filter((page) => page.path.includes('devplay'))

for (const page of indexable) {
  test(`${page.path}: canonical, idiomas, cartão de rede social e JSON-LD`, async ({ page: tab, request }) => {
    await tab.goto(page.path)
    const attr = (selector: string, name = 'content') => tab.locator(selector).getAttribute(name)
    const url = new URL(page.path, `${SITE}/`).href
    const pt = new URL(page.path.replace(/^\/en(\/|$)/, '/'), `${SITE}/`).href
    const en = new URL(page.path.startsWith('/en') ? page.path : `/en${page.path === '/' ? '' : page.path}`, `${SITE}/`).href

    expect(await attr('link[rel="canonical"]', 'href')).toBe(url)
    expect(await attr('link[hreflang="pt-BR"]', 'href')).toBe(pt)
    expect(await attr('link[hreflang="en"]', 'href')).toBe(en)
    expect(await attr('link[hreflang="x-default"]', 'href')).toBe(pt)
    await expect(tab.locator('meta[name="robots"]')).toHaveCount(0)

    for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'og:locale', 'og:type', 'og:site_name']) {
      expect(await attr(`meta[property="${name}"]`), name).toBeTruthy()
    }
    for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'description']) {
      expect(await attr(`meta[name="${name}"]`), name).toBeTruthy()
    }
    expect(await attr('meta[property="og:description"]')).not.toContain('PLACEHOLDER')
    expect(await attr('meta[property="og:locale"]')).toBe(page.lang === 'en' ? 'en_US' : 'pt_BR')
    await expect(tab.locator('meta[name="theme-color"]')).toHaveCount(2)

    // a imagem existe e mede 1200×630 (largura e altura no cabeçalho do PNG)
    const image = await request.get(new URL((await attr('meta[property="og:image"]'))!).pathname)
    expect(image.status()).toBe(200)
    const png = await image.body()
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])

    const data = (await tab.locator('script[type="application/ld+json"]').textContent())!
    const graph = (JSON.parse(data) as { '@graph': Record<string, unknown>[] })['@graph']
    expect(graph.map((node) => node['@type'])).toEqual(['Person', 'WebSite'])
    expect(graph[0]).toMatchObject({ name: profile.name, sameAs: [profile.linkedin, profile.github, profile.devto, profile.medium], knowsAbout: profile.mainStack })
    expect(data).not.toMatch(/telephone|address|homeLocation/)
    expect(data).not.toContain(address)
  })

  test(`${page.path}: um h1, imagens com alt e o conteúdo já no HTML`, async ({ request }) => {
    const html = await (await request.get(page.path)).text()
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(html.match(/<img(?![^>]*\salt=)[^>]*>/g)).toBeNull()
    expect(html).toContain(profile.name)
    expect(html).not.toContain(address)
    expect(html).not.toMatch(/\sstyle="/)
  })
}

for (const page of unlisted) {
  test(`${page.path}: abre direto, pede para não ser indexada e não tem marcador`, async ({ page: tab }) => {
    const response = await tab.goto(page.path)
    expect(response?.status()).toBe(200)
    await expect(tab.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    await expect(tab.locator('link[rel="canonical"], meta[property^="og:"], script[type="application/ld+json"]')).toHaveCount(0)
    expect(await tab.content()).not.toContain('PLACEHOLDER')
  })
}

test('robots.txt, sitemap.xml e llms.txt acessíveis e sem dado pessoal', async ({ request }) => {
  const read = async (path: string) => {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    const text = await response.text()
    expect(hasForbidden(text), path).toBe(false)
    expect(text, path).not.toContain(address)
    return text
  }

  const robots = await read('/robots.txt')
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`)
  // o noindex só vale se o rastreador puder ler a página
  expect(robots).not.toContain('Disallow')

  const sitemap = await read('/sitemap.xml')
  for (const page of indexable) expect(sitemap).toContain(`<loc>${new URL(page.path, `${SITE}/`).href}</loc>`)
  expect(sitemap.match(/<loc>/g)).toHaveLength(indexable.length)
  expect(sitemap.match(/hreflang="x-default"/g)).toHaveLength(indexable.length)
  expect(sitemap).not.toContain('404')
  expect(sitemap).not.toContain('devplay')

  const llms = await read('/llms.txt')
  expect(llms).toContain(`# ${profile.name}`)
  for (const url of [profile.linkedin, profile.github, 'https://howler.aquifunciona.dev.br']) expect(llms).toContain(url)
})

test('favicon, ícones e manifest presentes', async ({ page, request }) => {
  await page.goto('/')
  const links = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')!))
  expect(links).toEqual(['/favicon.svg', '/favicon-32.png', '/apple-touch-icon.png', '/site.webmanifest'])
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200)
})

for (const page of pages.filter((p) => p.status === 404)) {
  test(`${page.path}: 404 de verdade, sem indexação, com gato e atalhos`, async ({ page: tab }) => {
    const response = await tab.goto(page.path)
    expect(response?.status()).toBe(404)
    await expect(tab.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    await expect(tab.locator('link[rel="canonical"]')).toHaveCount(0)
    await expect(tab.locator('.lost .sitting')).toBeVisible()
    await expect(tab.locator('.lost a')).toHaveCount(3)
  })
}

test('os links abrem na mesma aba; se um dia abrirem em outra, sem acesso à origem', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('a[target="_blank"]:not([rel~="noopener"][rel~="noreferrer"])')).toHaveCount(0)
})

test('o link de e-mail funciona para quem usa o site', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'E-mail' }).first()).toHaveAttribute('href', `mailto:${address}`)
})

test('a CSP não bloqueia nada do próprio site', async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      document.documentElement.dataset.csp = `${event.violatedDirective} ${event.blockedURI}`
    })
  })
  await page.goto('/')
  await page.locator('.screen').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(1500)
  await expect(page.locator('html')).not.toHaveAttribute('data-csp', /./)
})
