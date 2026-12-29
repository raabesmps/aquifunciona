import { describe, expect, it } from 'vitest'
import { formatDuration, formatPeriod, formatStudy } from '../../src/content/dates'
import { certificates, education } from '../../src/content/education'
import { experience } from '../../src/content/experience'
import { metrics } from '../../src/content/metrics'
import { profile } from '../../src/content/profile'
import { projects } from '../../src/content/projects'
import { stack } from '../../src/content/stack'
import { render } from '../../src/entry-server'
import { routeFor, type Lang } from '../../src/routes'
import { en } from '../../src/i18n/en'
import { pt } from '../../src/i18n/pt'
import { hasForbidden } from './forbidden'

const content = { profile, stack, projects, experience, education, certificates }

/** Percorre o conteúdo e devolve cada objeto que tenha a chave pt ou en. */
function translations(value: unknown, path = 'content'): [string, Record<string, unknown>][] {
  if (!value || typeof value !== 'object') return []
  const object = value as Record<string, unknown>
  if ('pt' in object || 'en' in object) return [[path, object]]
  return Object.entries(object).flatMap(([key, child]) => translations(child, `${path}.${key}`))
}

const keys = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' ? keys(child, `${prefix}${key}.`) : [`${prefix}${key}`],
  )

/** O HTML escapa aspas e "&"; desfaz para comparar com o texto do conteúdo. */
const plain = (html: string) => html.replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&')

describe('paridade PT/EN', () => {
  it('todo texto do conteúdo tem os dois idiomas preenchidos', () => {
    const found = translations(content)
    expect(found.length).toBeGreaterThan(80)
    for (const [path, text] of found) {
      expect(Object.keys(text).sort(), path).toEqual(['en', 'pt'])
      expect(String(text.pt).trim(), path).not.toBe('')
      expect(String(text.en).trim(), path).not.toBe('')
    }
  })

  it('os dicionários têm as mesmas chaves', () => {
    expect(keys(en).sort()).toEqual(keys(pt).sort())
  })
})

describe('conteúdo', () => {
  it('não traz telefone nem termo bloqueado', () => {
    expect(hasForbidden(JSON.stringify(content))).toBe(false)
  })

  it('ids são únicos', () => {
    for (const list of [stack, projects, experience, education, certificates]) {
      expect(new Set(list.map((item) => item.id)).size).toBe(list.length)
    }
  })

  it('todo link externo é https', () => {
    for (const p of projects) {
      for (const url of [p.url, p.repo, p.devlog ?? p.url]) expect(url).toMatch(/^https:\/\//)
    }
  })

  it('os números do resumo vêm da fonte única', () => {
    expect(profile.summary.pt).toContain(`mais de ${metrics.years} anos`)
    expect(profile.summary.en).toContain(`${metrics.years}+ years`)
  })

  it('mostra a matrícula ativa pelo mês de início, sem chamar de curso em andamento', () => {
    const labels = { enrolled: 'matrícula ativa', startsIn: 'início em' }
    expect(formatStudy('2027-02', undefined, labels)).toBe('matrícula ativa · início em 02/2027')
  })

  it('calcula período e duração contando os dois meses das pontas', () => {
    expect(formatPeriod('2026-11', '2030-12')).toBe('11/2026 – 12/2030')
    expect(formatDuration('2021-12', '2026-11', 'pt')).toBe('5 anos')
    expect(formatDuration('2017-02', '2021-12', 'pt')).toBe('4 anos e 11 meses')
    expect(formatDuration('2017-02', '2021-12', 'en')).toBe('4 years 11 months')
  })
})

const text = (html: string) => html.split(/<[^>]*>/).join('')

describe.each(['pt', 'en'] as Lang[])('o conteúdo chega às duas páginas (%s)', (lang) => {
  it.each(['home', 'devplay'] as const)('%s mostra todos os projetos e empregos', async (page) => {
    const html = plain((await render(routeFor(page, lang))).html)
    for (const project of projects) expect(html).toContain(project.summary[lang])
    for (const job of experience) {
      for (const detail of job.details) expect(text(html)).toContain(detail[lang])
    }
  })

  it('a home mostra formação e certificados; o devplay, a stack', async () => {
    const home = plain((await render(routeFor('home', lang))).html)
    for (const item of education) expect(home).toContain(item.course[lang])
    for (const item of certificates) expect(home).toContain(item.name[lang])

    const devplay = plain((await render(routeFor('devplay', lang))).html)
    for (const area of stack) {
      for (const item of area.items) expect(devplay).toContain(item[lang])
    }
  })
})

it('o hero mostra os três números atuais nos dois idiomas (redação a corrigir na R2)', () => {
  const [recent] = experience
  const proof = [0, 3, 1].map((index) => recent!.highlights[index]!)
  expect(proof.map((item) => `${item.value.pt} ${item.label.pt}`)).toEqual([
    '+70% na conversão de pagamentos',
    '5 mil+ clientes na migração que apoiei',
    '−60% em incidentes de desconexão',
  ])
  expect(proof.map((item) => `${item.value.en} ${item.label.en}`)).toEqual([
    '+70% in payment conversion',
    '5K+ customers in a migration I supported',
    '−60% in disconnection incidents',
  ])
})
