import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { renderCv } from './cv-pdf.mjs'
import { buildHead, shouldNoindex } from './head.mjs'

const { buildCv, render, routes } = await import('../dist-server/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))

// Só o /devplay hidrata (issue #6). A home leva um script pequeno, sem Vue
// (src/companion.ts); a 404 não leva JavaScript.
const hydrated = new Set(['devplay'])
const clientScript = /\s*<(script type="module"[^>]*><\/script|link rel="modulepreload"[^>]*)>/g

// A fonte dos títulos chega antes da pintura, junto com a folha de estilo.
const fonts = Object.values(manifest)
  .map((entry) => entry.file)
  .filter((file) => file.endsWith('.woff2'))
if (fonts.length === 0) throw new Error('Fonte ausente no manifest')

const companion = manifest['src/companion.ts']
if (!companion) throw new Error('Script do gato ausente no manifest')

// Falas do gato ainda não aprovadas entram só no preview local, apontadas por
// esta variável. O CI e o deploy não a definem.
const preview = process.env.CAT_LINES_PREVIEW ? JSON.parse(await readFile(process.env.CAT_LINES_PREVIEW, 'utf8')) : null
const withPreview = (html, lang) =>
  preview
    ? html.replace(/data-perch="(\w+)"( data-line="[^"]*")?/g, (all, id) =>
        preview[id] ? `data-perch="${id}" data-line="${preview[id][lang].replaceAll('"', '&quot;')}"` : all,
      )
    : html

const pageSources = {
  home: 'src/pages/HomePage.vue',
  devplay: 'src/pages/DevPlayPage.vue',
  notFound: 'src/pages/NotFoundPage.vue',
}

for (const route of routes) {
  const { html, htmlLang, title, description } = await render(route)
  const chunk = manifest[pageSources[route.page]]
  if (!chunk) throw new Error(`Chunk ausente no manifest: ${pageSources[route.page]}`)

  const head = buildHead({
    title,
    description,
    noindex: shouldNoindex(route.page, process.env.CONTEXT),
    styles: chunk.css,
    fonts,
    scripts: route.page === 'home' ? [companion.file] : [],
    preloads: hydrated.has(route.page) ? [chunk.file] : [],
  })
  const base = hydrated.has(route.page) ? template : template.replace(clientScript, '')
  const page = base
    .replace('<html lang="pt-BR">', `<html lang="${htmlLang}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => withPreview(html, route.lang))

  const target = `dist/${route.file}`
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, page)
  console.log(`pré-renderizada ${route.path} -> ${target}`)
}

for (const lang of ['pt', 'en']) {
  const cv = buildCv(lang)
  await mkdir(dirname(`dist/${cv.fileName}`), { recursive: true })
  await writeFile(`dist/${cv.fileName}`, await renderCv(cv))
  console.log(`currículo gerado -> dist/${cv.fileName}`)
}

await rm('dist/.vite', { recursive: true })
await rm('dist-server', { recursive: true })
