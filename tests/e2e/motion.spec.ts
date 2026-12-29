import { expect, test, type Page } from '@playwright/test'

// a animação corre por quadro: em máquina cheia ela leva mais tempo
test.describe.configure({ timeout: 90_000 })

// Falas de teste no tamanho máximo. As de verdade só entram depois de aprovadas.
const line = 'Fala de teste com o tamanho-teto'

const open = async (page: Page) => {
  await page.goto('/')
  await page.evaluate((text) => {
    for (const perch of document.querySelectorAll<HTMLElement>('.perch:not([data-perch="between"])')) {
      perch.dataset.line = text
    }
  }, line)
}

/** Rola até o poleiro de um bloco e espera o gato pousar nele. */
const visit = async (page: Page, id: string) => {
  await page.evaluate((target) => {
    const perch = document.querySelector(`.perch[data-perch="${target}"]`)!
    // o bloco um pouco abaixo do alto, como fica em quem está lendo; o hero é o topo
    const top = target === 'hero' ? 0 : perch.getBoundingClientRect().top + scrollY - 200
    window.scrollTo({ top, behavior: 'instant' })
  }, id)
  const cat = page.locator('.cat-hopper')
  await expect(cat).toHaveAttribute('data-perch', id, { timeout: 20_000 })
  await expect(cat).toHaveAttribute('data-state', 'sit', { timeout: 20_000 })
}

/** Textos e controles que o gato ou o balão estejam cobrindo. */
const covered = (page: Page) =>
  page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.cat-hopper svg, .bubble')].map((node) => node.getBoundingClientRect()).filter((box) => box.width > 0)
    const hits = (other: DOMRect) =>
      other.width > 0 && boxes.some((box) => other.left < box.right && other.right > box.left && other.top < box.bottom && other.bottom > box.top)
    const found: string[] = []
    const texts = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
    for (let node = texts.nextNode(); node; node = texts.nextNode()) {
      if (!node.textContent?.trim() || node.parentElement?.closest('.sr-only, .bubble, details:not([open]) > :not(summary)')) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      if ([...range.getClientRects()].some(hits)) found.push(node.textContent.trim())
    }
    for (const control of document.querySelectorAll('a, button, summary, label')) {
      if (hits(control.getBoundingClientRect())) found.push(control.textContent?.trim() || control.tagName)
    }
    return found
  })

const blocks = ['projects', 'experience', 'stack', 'education', 'contact']

for (const viewport of [{ width: 360, height: 640 }, { width: 412, height: 823 }, { width: 1280, height: 800 }]) {
  test(`o gato pula de um lado a outro e nunca cobre texto nem botão em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await open(page)
    const landings: number[] = []
    for (const id of blocks) {
      await visit(page, id)
      await expect(page.locator('.bubble')).toHaveText(line)
      await expect(page.locator('.bubble')).toBeInViewport({ ratio: 0.99 })
      expect(await covered(page), id).toEqual([])
      const cat = (await page.locator('.cat-hopper .sitting').boundingBox())!
      const bubble = (await page.locator('.bubble').boundingBox())!
      const center = cat.x + cat.width / 2
      // o balão abre para o lado oposto ao do pouso
      if (center > viewport.width / 2) expect(bubble.x + bubble.width, id).toBeLessThanOrEqual(center)
      else expect(bubble.x, id).toBeGreaterThanOrEqual(center)
      landings.push(Math.round(center))
    }
    for (let index = 1; index < landings.length; index++) {
      expect(Math.abs(landings[index]! - landings[index - 1]!), `pouso ${blocks[index]}`).toBeGreaterThan(viewport.width * 0.1)
    }
    await visit(page, 'hero')
    expect(await covered(page), 'hero').toEqual([])
  })
}

for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
  test(`o gato pousa em cima de uma superfície, sem flutuar, em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await open(page)
    for (const id of blocks) {
      await visit(page, id)
      const gap = await page.evaluate((target) => {
        const perch = document.querySelector(`.perch[data-perch="${target}"]`)!
        const paws = document.querySelector('.cat-hopper')!.getBoundingClientRect().bottom
        const heading = perch.previousElementSibling
        // no desktop o pouso divide a linha do título: a superfície é o traço dele
        if (heading?.tagName === 'H2' && perch.getBoundingClientRect().top < heading.getBoundingClientRect().bottom) {
          return heading.getBoundingClientRect().bottom - 2 - paws
        }
        return perch.nextElementSibling!.getBoundingClientRect().top - paws
      }, id)
      expect(Math.abs(gap), id).toBeLessThanOrEqual(2)
    }
  })
}

test('o pulo agacha, sai do chão e amassa no pouso', async ({ page }) => {
  await open(page)
  const cat = page.locator('.cat-hopper')
  await cat.evaluate((element) => {
    new MutationObserver(() => {
      element.dataset.seen = `${element.dataset.seen ?? ''} ${element.dataset.state}`
    }).observe(element, { attributeFilter: ['data-state'] })
  })
  await visit(page, 'stack')
  await expect(cat).toHaveAttribute('data-seen', /crouch.*jump.*land.*sit/)
})

test('bloco sem fala aprovada fica sem balão', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.querySelectorAll('.perch').forEach((perch) => perch.removeAttribute('data-line')))
  await visit(page, 'stack')
  await expect(page.locator('.bubble')).toBeHidden()
})

test('com "Pausar animações" o gato fica onde está, sem balão', async ({ page }) => {
  await open(page)
  await visit(page, 'projects')
  // marca sem rolar até o cabeçalho, para o gato não voltar ao topo antes da pausa
  await page.locator('#pause-motion').evaluate((box: HTMLInputElement) => {
    box.checked = true
    box.dispatchEvent(new Event('change'))
  })
  await expect(page.getByRole('checkbox', { name: 'Pausar animações' })).toBeChecked()
  await expect(page.locator('.bubble')).toBeHidden()

  await page.locator('[data-perch="stack"]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await expect(page.locator('.cat-hopper')).toHaveAttribute('data-perch', 'projects')
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0)
})

test('com movimento reduzido o gato fica parado no hero, sem balão', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  await page.locator('[data-perch="stack"]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await expect(page.locator('.cat-hopper')).toHaveAttribute('data-perch', 'hero')
  await expect(page.locator('.bubble')).toBeHidden()
  await page.locator('.screen').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  await expect(page.locator('video')).toHaveCount(0)
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})

test('"Mais projetos" começa fechado e abre sob demanda', async ({ page }) => {
  await page.goto('/')
  const more = page.locator('details.more')
  await expect(more.getByRole('link').first()).toBeHidden()
  await more.locator('summary').click()
  await expect(more.getByRole('link')).toHaveCount(6)
  await expect(more.getByRole('link').first()).toBeVisible()
})

test('vídeo não pesa na abertura no celular e só carrega quando o projeto chega à tela', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  const videos: string[] = []
  page.on('request', (request) => {
    if (/\.(webm|mp4)$/.test(request.url())) videos.push(request.url())
  })

  await page.goto('/')
  await page.waitForTimeout(500)
  expect(videos).toEqual([])
  await expect(page.locator('video')).toHaveCount(0)

  await page.locator('.screen').first().scrollIntoViewIfNeeded()
  await expect(page.locator('.screen video')).toHaveCount(1)
  await expect(page.locator('.screen video source')).toHaveCount(2)
})

test('o botão do vídeo pausa e retoma', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'o servidor de teste não atende pedido de trecho (range)')
  await page.goto('/')
  const screen = page.locator('.screen').first()
  await screen.scrollIntoViewIfNeeded()
  await expect(screen).toHaveAttribute('data-playing', 'true')
  await screen.getByRole('button', { name: 'Pausar vídeo: Mês Certo' }).click()
  await expect(screen).toHaveAttribute('data-playing', 'false')
  await screen.getByRole('button', { name: 'Tocar vídeo: Mês Certo' }).click()
  await expect(screen).toHaveAttribute('data-playing', 'true')
})

test('sem JavaScript a página fica completa, com o gato parado e sem botão de tema', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('.screen img')).toHaveCount(3)
  await expect(page.locator('.screen button').first()).toBeHidden()
  await expect(page.locator('.cat-hopper')).toBeVisible()
  await expect(page.locator('.bubble')).toBeHidden()
  await expect(page.locator('[data-theme-toggle]')).toBeHidden()
  await context.close()
})
