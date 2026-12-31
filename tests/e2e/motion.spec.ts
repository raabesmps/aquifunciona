import { expect, test, type Page } from '@playwright/test'

// a animação corre por quadro: em máquina cheia ela leva mais tempo
test.describe.configure({ timeout: 90_000 })

// Falas de teste no tamanho máximo. As de verdade só entram depois de aprovadas.
const line = 'Fala de teste com o tamanho-teto'

const open = async (page: Page) => {
  await page.goto('/')
  await page.evaluate((text) => {
    for (const perch of document.querySelectorAll<HTMLElement>('.perch[data-line]')) {
      perch.dataset.line = text
    }
  }, line)
}

/** Rola até o poleiro de um bloco e espera o gato pousar nele. */
const visit = async (page: Page, id: string) => {
  await page.evaluate((target) => {
    const perch = document.querySelector(`.perch[data-perch="${target}"]`)!
    // o pouso na altura de quem está lendo, sem o seguinte à vista; o hero é o topo
    const box = perch.getBoundingClientRect()
    const top = target === 'hero' ? 0 : box.bottom + scrollY - innerHeight * 0.65 + 4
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
      other.width > 0 && boxes.some((box) => other.left < box.right - 0.5 && other.right > box.left + 0.5 && other.top < box.bottom - 0.5 && other.bottom > box.top + 0.5)
    const found: string[] = []
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let node = texts.nextNode(); node; node = texts.nextNode()) {
      if (!node.textContent?.trim() || node.parentElement?.closest('.sr-only, .bubble, .site-header, details:not([open]) > :not(summary)')) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      if ([...range.getClientRects()].some(hits)) found.push(node.textContent.trim())
    }
    for (const control of document.querySelectorAll('a, button, summary, label')) {
      // o que está dentro de um menu fechado ainda tem caixa, mas não aparece nem recebe toque
      if (control.checkVisibility() && hits(control.getBoundingClientRect())) found.push(control.textContent?.trim() || control.tagName)
    }
    return found
  })

const sections = ['projects', 'experience', 'stack', 'education', 'contact']
const blocks = ['projects', 'project-0', 'project-1', 'project-2', 'experience', 'stack', 'education', 'contact']

for (const viewport of [{ width: 360, height: 640 }, { width: 412, height: 823 }, { width: 1280, height: 800 }]) {
  test(`o gato pula de um lado a outro e nunca cobre texto nem botão em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await open(page)
    const landings: number[] = []
    for (const id of blocks) {
      await visit(page, id)
      const cat = (await page.locator('.cat-hopper .sitting').boundingBox())!
      const center = cat.x + cat.width / 2
      if (sections.includes(id)) {
        await expect(page.locator('.bubble')).toHaveText(line)
        await expect(page.locator('.bubble')).toBeInViewport({ ratio: 0.99 })
        const bubble = (await page.locator('.bubble').boundingBox())!
        // o balão abre para o lado oposto ao do pouso; sem largura ali, fica acima e cresce para o mesmo lado
        const above = (await page.locator('.cat-hopper').getAttribute('data-bubble')) === 'above'
        const middle = bubble.x + bubble.width / 2
        if (above) expect(center > viewport.width / 2 ? middle < center : middle > center, id).toBe(true)
        else if (center > viewport.width / 2) expect(bubble.x + bubble.width, id).toBeLessThanOrEqual(center)
        else expect(bubble.x, id).toBeGreaterThanOrEqual(center)
      }
      expect(await covered(page), id).toEqual([])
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
    for (const id of [...blocks, 'hero']) {
      await visit(page, id)
      const gap = await page.evaluate((target) => {
        const perch = document.querySelector(`.perch[data-perch="${target}"]`)!
        const paws = document.querySelector('.cat-hopper')!.getBoundingClientRect().bottom
        const row = perch.parentElement!
        const top = (selector: string) => row.closest('article, .welcome')!.querySelector(selector)!.getBoundingClientRect().top
        if (row.classList.contains('head')) return row.getBoundingClientRect().bottom - parseFloat(getComputedStyle(row).borderBottomWidth) - paws
        if (row.classList.contains('project-head')) return top('.screen') - paws
        // no hero o chão é a prateleira do cartão do gato
        return row.getBoundingClientRect().bottom - parseFloat(getComputedStyle(row).borderBottomWidth) - paws
      }, id)
      expect(Math.abs(gap), id).toBeLessThanOrEqual(2)
    }
  })
}

for (const [id, act, pose] of [
  ['projects', 'yarn', '.yarn'],
  ['contact', 'roll', '.belly'],
] as const) {
  for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
    test(`parado em ${id} o gato faz "${act}" sem cobrir nada, em ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport)
      await open(page)
      await visit(page, id)
      await expect(page.locator('.cat-hopper')).toHaveAttribute('data-act', act, { timeout: 20_000 })
      await expect(page.locator(pose)).toBeVisible()
      await expect(page.locator('.bubble')).toBeHidden()
      expect(await covered(page)).toEqual([])
    })
  }
}

// em 320px sobra pouco lado do título: vale o que se publica, as falas reais
test('com as falas publicadas, o gato não cobre texto nem botão em 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const path of ['/', '/en']) {
    await page.goto(path)
    for (const id of blocks) {
      await visit(page, id)
      expect(await covered(page), `${path} ${id}`).toEqual([])
      // legível: o balão nunca vira uma coluna de uma palavra cortada
      const width = await page.locator('.bubble').evaluate((bubble: HTMLElement) => (bubble.hidden ? null : bubble.offsetWidth))
      if (width !== null) expect(width, `${path} ${id}`).toBeGreaterThanOrEqual(72)
    }
  }
})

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

test('com a página travada no meio do voo, o pouso ainda aparece', async ({ page }) => {
  await open(page)
  const cat = page.locator('.cat-hopper')
  await cat.evaluate((element) => {
    new MutationObserver(() => {
      element.dataset.seen = `${element.dataset.seen ?? ''} ${element.dataset.state}`
    }).observe(element, { attributeFilter: ['data-state'] })
    // trava por mais que o voo inteiro, pouco depois de ele sair do chão
    new MutationObserver((_, observer) => {
      if (element.dataset.state !== 'jump') return
      observer.disconnect()
      setTimeout(() => {
        const end = performance.now() + 900
        while (performance.now() < end);
      }, 100)
    }).observe(element, { attributeFilter: ['data-state'] })
  })
  await visit(page, 'stack')
  await expect(cat).toHaveAttribute('data-seen', /crouch.*jump.*land.*sit/)
})

for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
  const area = viewport.width < 700 ? '.menu' : '.bar > nav'
  test(`o gato vai junto para a seção escolhida no menu em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await open(page)
    const cat = page.locator('.cat-hopper')
    for (const id of ['projects', 'experience', 'stack']) {
      if (area === '.menu') await page.locator('.menu summary').click()
      await page.locator(`${area} a[href="#${id}"]`).click()
      await expect(cat).toHaveAttribute('data-perch', id)
      await expect(cat).toHaveAttribute('data-state', 'sit', { timeout: 20_000 })
      await expect(page.locator('.bubble')).toHaveText(line)
      await expect(cat.locator('.sitting')).toBeInViewport()
      // terminada a rolagem suave, ele continua no destino, sem cobrir nada
      await page.waitForTimeout(600)
      await expect(cat).toHaveAttribute('data-perch', id)
      expect(await covered(page), id).toEqual([])
    }
  })
}

test('abrindo a página numa âncora, o gato está na seção', async ({ page }) => {
  for (const id of ['projects', 'experience', 'stack', 'contact']) {
    await page.goto(`/en#${id}`)
    await expect(page.locator('.cat-hopper')).toHaveAttribute('data-perch', id)
    await expect(page.locator('.cat-hopper')).toHaveAttribute('data-state', 'sit', { timeout: 20_000 })
    await page.goto('about:blank')
  }
})

test('rolando por conta própria no meio do caminho, o gato se adapta', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await open(page)
  await page.locator('.bar > nav a[href="#stack"]').click()
  await expect(page.locator('.cat-hopper')).toHaveAttribute('data-perch', 'stack')
  // o salto instantâneo interrompe a rolagem suave, como a roda do mouse faria
  await page.evaluate(() => {
    dispatchEvent(new WheelEvent('wheel'))
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await expect(page.locator('.cat-hopper')).toHaveAttribute('data-perch', 'hero', { timeout: 20_000 })
})

test('rolar logo depois do clique, antes do hashchange, também desfaz a escolha', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await open(page)
  // tudo na mesma tarefa: o hashchange do clique só é entregue depois da rolagem
  await page.evaluate(() => {
    document.querySelector<HTMLAnchorElement>('.bar > nav a[href="#stack"]')!.click()
    dispatchEvent(new WheelEvent('wheel'))
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await expect(page.locator('.cat-hopper')).toHaveAttribute('data-perch', 'hero', { timeout: 20_000 })
})

for (const how of ['pausa', 'movimento reduzido']) {
  test(`com ${how}, o menu leva o gato já sentado, sem viagem`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    if (how === 'movimento reduzido') await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page)
    if (how === 'pausa') await page.getByRole('checkbox', { name: 'Pausar animações' }).check({ force: true })
    await page.locator('.bar > nav a[href="#experience"]').click()
    const cat = page.locator('.cat-hopper')
    expect(await cat.getAttribute('data-perch')).toBe('experience')
    expect(await cat.getAttribute('data-state')).toBe('sit')
    await expect(page.locator('.bubble')).toBeHidden()
  })
}

for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
  test(`o gato passeia pelo poleiro, com as patas alternando e sem cobrir nada, em ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await open(page)
    await visit(page, 'projects')
    const cat = page.locator('.cat-hopper')
    await expect(cat).toHaveAttribute('data-state', 'walk', { timeout: 30_000 })
    await expect(cat.locator('.walk')).toBeVisible()
    await expect(page.locator('.bubble')).toBeHidden()
    // o passeio é parado e conferido em momentos fixos: máquina lenta não muda o que se mede
    const places = new Set<number>()
    for (const part of [0.05, 0.2, 0.35, 0.5, 0.65, 0.8, 0.95]) {
      await cat.evaluate((element, fraction) => {
        const walk = element.getAnimations()[0]!
        walk.pause()
        walk.currentTime = Number(walk.effect!.getTiming().duration) * fraction
      }, part)
      expect(await covered(page), `em ${part}`).toEqual([])
      places.add(Math.round((await cat.boundingBox())!.x))
    }
    expect(places.size).toBeGreaterThan(2)
    await cat.evaluate((element) => element.getAnimations()[0]!.play())
    const steps = await cat.locator('.step-a, .step-b').evaluateAll((legs) => new Set(legs.map((leg) => getComputedStyle(leg).rotate)).size)
    expect(steps).toBeGreaterThan(1)
    await expect(cat).toHaveAttribute('data-state', 'sit', { timeout: 30_000 })
  })
}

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
  await expect(page.locator('.cat-hopper')).toHaveAttribute('data-act', 'idle')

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

test('o botão do vídeo pausa e retoma', async ({ page }) => {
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
