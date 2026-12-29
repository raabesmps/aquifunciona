/**
 * Gera as imagens que precisam ser PNG: os ícones e os cartões de
 * compartilhamento (1200×630). Roda à mão quando o conteúdo ou o gato mudam;
 * o resultado fica versionado em public/, então o build não depende de
 * navegador. Uso: node scripts/make-images.mjs
 */
import { chromium } from '@playwright/test'
import { mkdir, readFile } from 'node:fs/promises'
import { createServer } from 'vite'

const vite = await createServer({ logLevel: 'error', server: { middlewareMode: true } })
const { profile } = await vite.ssrLoadModule('/src/content/profile.ts')
const { dictionaries } = await vite.ssrLoadModule('/src/i18n/index.ts')
await vite.close()

const hopper = await readFile('src/components/CatHopper.vue', 'utf8')
const paints = hopper.match(/<defs>[\s\S]*?<\/defs>/)[0]
const cat = hopper.match(/<svg class="pose sitting"[\s\S]*?<\/svg>/)[0].replace('width="100%" height="100%"', 'width="330" height="330"')
const icon = await readFile('public/favicon.svg', 'utf8')
const font = (await readFile('node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2')).toString('base64')

const card = (lang, page) => {
  const title = page === 'home' ? profile.name : dictionaries[lang].devplay.heading
  const line = page === 'home' ? profile.role[lang] : profile.name
  return `<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: B; src: url(data:font/woff2;base64,${font}) }
    body { margin: 0; width: 1200px; height: 630px; display: flex; align-items: center; gap: 48px; padding: 0 80px; box-sizing: border-box;
      background: #f5f1fa radial-gradient(rgb(91 42 134 / 18%) 2px, transparent 3px) 0 0 / 32px 32px; color: #231433; font-family: 'Segoe UI', sans-serif }
    h1 { margin: 0; font: 800 76px/1.1 B; white-space: nowrap }
    h2 { margin: 8px 0 24px; font: 800 38px/1.2 B; color: #5b2a86 }
    p { margin: 0; font-size: 28px; line-height: 1.4 }
    .tag { display: inline-block; margin-top: 28px; padding: 8px 24px; border-radius: 99px; background: #f28c28; font-weight: 700; rotate: -2deg }
  </style><body><svg width="0" height="0">${paints}</svg>
    <div style="flex:1"><h1>${title}</h1><h2>${line}</h2><p>${profile.tagline[lang]}</p><p class="tag">${profile.availability[lang]}</p></div>${cat}</body>`
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await mkdir('public/og', { recursive: true })
for (const lang of ['pt', 'en']) {
  for (const id of ['home', 'devplay']) {
    await page.setContent(card(lang, id))
    await page.evaluate('document.fonts.ready')
    await page.screenshot({ path: `public/og/${id}-${lang}.png` })
  }
}
for (const [size, file] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
  await page.setViewportSize({ width: size, height: size })
  // o ícone do iPhone não tem transparência: ganha o fundo claro
  const background = size === 180 ? '#f5f1fa' : 'transparent'
  await page.setContent(`<body style="margin:0;background:${background}">${icon.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`)
  await page.screenshot({ path: `public/${file}`, omitBackground: size === 32 })
}
await browser.close()
