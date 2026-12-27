import { describe, expect, it } from 'vitest'
import { buildHead, shouldNoindex } from '../../scripts/head.mjs'
import { render } from '../../src/entry-server'
import { routes } from '../../src/routes'

// Codificada para o termo proibido não aparecer no próprio repositório.
const forbidden = new RegExp(Buffer.from('dGVybW8tcmVtb3ZpZG8=', 'base64').toString(), 'i')

describe('pré-renderização', () => {
  it.each(routes)('$path sai com um único h1 e o idioma certo', async (route) => {
    const page = await render(route)
    expect(page.html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(page.htmlLang).toBe(route.lang === 'pt' ? 'pt-BR' : 'en')
    expect(page.title).not.toBe('')
  })

  it.each(routes)('$path não cita a cidade que deve ficar de fora', async (route) => {
    const page = await render(route)
    expect(`${page.title} ${page.description} ${page.html}`).not.toMatch(forbidden)
  })
})

describe('head', () => {
  it('marca noindex na 404 e em previews, e só neles', () => {
    expect(shouldNoindex('notFound', undefined)).toBe(true)
    expect(shouldNoindex('home', 'deploy-preview')).toBe(true)
    expect(shouldNoindex('home', 'branch-deploy')).toBe(true)
    expect(shouldNoindex('home', 'production')).toBe(false)
    expect(shouldNoindex('home', undefined)).toBe(false)
  })

  it('escapa o texto', () => {
    const head = buildHead({ title: 'a<b', description: '"x" & y', noindex: false })
    expect(head).toContain('<title>a&lt;b</title>')
    expect(head).toContain('content="&quot;x&quot; &amp; y"')
  })
})
