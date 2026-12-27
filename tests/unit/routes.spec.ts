import { describe, expect, it } from 'vitest'
import { resolveRoute, routes } from '../../src/routes'

describe('rotas', () => {
  it('declara as quatro rotas do épico e a 404 nos dois idiomas', () => {
    expect(routes.map((r) => r.path)).toEqual(['/', '/devplay', '/en', '/en/devplay', '/404', '/en/404'])
  })

  it.each([
    ['/', 'home', 'pt'],
    ['/index.html', 'home', 'pt'],
    ['/devplay/', 'devplay', 'pt'],
    ['/en', 'home', 'en'],
    ['/en/devplay.html', 'devplay', 'en'],
    ['/nada', 'notFound', 'pt'],
    ['/en/nada', 'notFound', 'en'],
    ['/english', 'notFound', 'pt'],
  ])('resolve %s como %s (%s)', (path, page, lang) => {
    expect(resolveRoute(path)).toMatchObject({ page, lang })
  })
})
