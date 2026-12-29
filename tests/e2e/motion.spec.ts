import { expect, test, type Page } from '@playwright/test'

const small = { width: 360, height: 640 }

// a animação corre por quadro: em máquina cheia ela leva mais tempo
test.describe.configure({ timeout: 90_000 })

const scrollTo = (page: Page, ratio: number) =>
  page.evaluate((r) => {
    window.scrollTo({ top: r * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' })
  }, ratio)

const catTop = (page: Page) => page.locator('.climber').evaluate((cat) => cat.getBoundingClientRect().top)

/** Espera o gato parar de se deslocar (o balanço no lugar não conta). */
const settled = (page: Page) => expect(page.locator('.climber')).toHaveAttribute('data-state', /^(hang|land|hidden)$/, { timeout: 20_000 })

test('o gato cai quando a página desce e escala quando sobe', async ({ page }) => {
  await page.goto('/')
  const cat = page.locator('.climber')
  await expect(cat).toHaveAttribute('data-state', 'hidden')

  // registra por onde ele passou: a queda é curta demais para flagrar num instante
  await cat.evaluate((element) => {
    new MutationObserver(() => {
      element.dataset.seen = `${element.dataset.seen ?? ''} ${element.dataset.state}`
    }).observe(element, { attributeFilter: ['data-state'] })
  })
  const move = async (ratio: number, state: 'fall' | 'climb') => {
    await cat.evaluate((element) => (element.dataset.seen = ''))
    await scrollTo(page, ratio)
    await expect(cat).toHaveAttribute('data-seen', new RegExp(state), { timeout: 20_000 })
    await settled(page)
    return catTop(page)
  }

  const high = await move(0.3, 'fall')
  const low = await move(0.75, 'fall')
  expect(low).toBeGreaterThan(high)
  expect(await move(0.3, 'climb')).toBeLessThan(low)
})

test('no fim da página ele desce do fio e fica no mar do contato', async ({ page }) => {
  await page.goto('/')
  await scrollTo(page, 1)
  await expect(page.locator('.night-sea')).toHaveClass(/arrived/)
  await expect(page.locator('.climber')).toHaveAttribute('data-state', 'hidden')
  await expect(page.locator('.night-sea .cat')).toBeVisible()
})

for (const viewport of [small, { width: 412, height: 823 }, { width: 1280, height: 800 }]) {
  test(`o gato não cobre texto nem botão em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.evaluate(() => {
      for (const details of document.querySelectorAll('details')) details.open = true
    })

    const covered: string[] = []
    for (let step = 1; step <= 12; step++) {
      await scrollTo(page, step / 13)
      await page.waitForTimeout(150)
      await settled(page)
      covered.push(
        ...(await page.evaluate(() => {
          const cat = document.querySelector('.climber')!
          if ((cat as HTMLElement).dataset.state === 'hidden') return []
          const box = cat.getBoundingClientRect()
          const hits = (other: DOMRect) =>
            other.width > 0 && other.left < box.right && other.right > box.left && other.top < box.bottom && other.bottom > box.top
          const found: string[] = []
          const texts = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
          for (let node = texts.nextNode(); node; node = texts.nextNode()) {
            if (!node.textContent?.trim() || node.parentElement?.closest('.sr-only')) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            if ([...range.getClientRects()].some(hits)) found.push(node.textContent.trim())
          }
          for (const control of document.querySelectorAll('main a, main button, main summary')) {
            if (hits(control.getBoundingClientRect())) found.push(control.textContent?.trim() || control.tagName)
          }
          return found
        })),
      )
    }
    expect(covered).toEqual([])
  })
}

test('vídeo não pesa na abertura e só carrega quando o projeto chega à tela', async ({ page }) => {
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

test('"Pausar animações" para tudo o que se mexe', async ({ page, browserName }) => {
  await page.goto('/')
  await page.getByRole('checkbox', { name: 'Pausar animações' }).check()
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)
  await expect.poll(running).toBe(0)

  await page.locator('.screen').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  if (browserName === 'chromium') expect(await page.locator('video').count()).toBe(0)
  await expect.poll(running).toBe(0)
})

test('com movimento reduzido nada se mexe sozinho', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.climber')).toBeHidden()
  await page.locator('.screen').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  await expect(page.locator('video')).toHaveCount(0)
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})

test('sem JavaScript os projetos mostram a primeira tela e o gato do fio não aparece', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('.screen img')).toHaveCount(3)
  await expect(page.locator('.screen button').first()).toBeHidden()
  await expect(page.locator('.climber')).toBeHidden()
  await context.close()
})
