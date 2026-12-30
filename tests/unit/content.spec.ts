import { describe, expect, it } from 'vitest'
import { formatDuration, formatPeriod, formatStudy } from '../../src/content/dates'
import { certificates, education } from '../../src/content/education'
import { experience } from '../../src/content/experience'
import { catLines } from '../../src/content/catLines'
import { buildCv } from '../../src/content/cv'
import { experienceClaim, heroProof } from '../../src/content/metrics'
import { profile } from '../../src/content/profile'
import { projects } from '../../src/content/projects'
import { stack } from '../../src/content/stack'
import { llms, render } from '../../src/entry-server'
import { routeFor, routes, type Lang } from '../../src/routes'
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

  it('o tempo de experiência do resumo vem da fonte única', () => {
    expect(profile.summary.pt).toContain(experienceClaim.pt)
    expect(profile.summary.en).toContain(experienceClaim.en)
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

it('o hero mostra os três números aprovados, com a redação exata', () => {
  const proof = heroProof
  expect(proof.map((item) => `${item.value.pt} ${item.label.pt}`)).toEqual([
    '70% das novas compras via PIX e boleto',
    '5 mil clientes pagantes',
    '−60% em erros de agendamento por desconexão',
  ])
  expect(proof.map((item) => `${item.value.en} ${item.label.en}`)).toEqual([
    '70% of new purchases via PIX and boleto',
    '5K paying customers',
    '−60% in scheduling errors due to disconnected accounts',
  ])
})

/** Redações que a R2 retirou: nenhuma saída pública pode voltar a trazê-las. */
const retired =
  /\b8\+? (anos|years)|8\+ |Pleno|Sênior|Mid \/ Senior|\+70%|\+30%|30% (na|increase)|conversão de pagamentos|payment conversion|incidentes de desconexão|disconnection incidents|migração de 5 mil|migration of 5,000|0,25 s|0\.25 s|WCAG AA|retorno de usuários|user feedback|PLACEHOLDER|100\+|100 repositórios|100 repositories|140 (testes|automated)/

describe.each(['pt', 'en'] as Lang[])('posicionamento e experiência em todas as saídas (%s)', (lang) => {
  const claim = lang === 'pt' ? 'quase 10 anos' : 'nearly 10 years'

  it('metadados, JSON-LD, llms.txt, currículo e fala usam a mesma declaração', async () => {
    const page = await render(routeFor('home', lang))
    const outputs = {
      description: page.description,
      jsonLd: page.seo!.jsonLd,
      llms: llms(),
      cv: JSON.stringify(buildCv(lang)),
      fala: catLines.experience[lang],
      hero: plain(page.html),
    }
    for (const [name, output] of Object.entries(outputs)) expect(output.toLowerCase(), name).toContain(claim)
  })

  it('nenhuma saída traz redação retirada', async () => {
    for (const route of routes.filter((r) => r.lang === lang)) {
      const page = await render(route)
      const output = [plain(page.html), page.description, page.seo?.jsonLd, llms(), JSON.stringify(buildCv(lang)), JSON.stringify(catLines)]
      expect(output.join('\n').match(retired)?.[0], route.path).toBeUndefined()
    }
  })

  it('o game não é anunciado em nenhuma página', async () => {
    for (const route of routes.filter((r) => r.lang === lang && r.page !== 'devplay')) {
      expect((await render(route)).html, route.path).not.toMatch(/href="[^"]*devplay/)
    }
    expect(llms()).not.toContain('devplay')
  })
})

describe('experiência', () => {
  it('não repete os números do hero nos destaques, e os conta nas frases à vista', () => {
    const shown = experience[0]!.details.slice(0, 4)
    for (const lang of ['pt', 'en'] as Lang[]) {
      const highlights = experience.flatMap((job) => job.highlights.map((item) => item.value[lang]))
      for (const item of heroProof) expect(highlights).not.toContain(item.value[lang])
      const text = shown.map((detail) => detail[lang]).join(' ')
      for (const figure of lang === 'pt' ? ['70%', '5 mil', '60%'] : ['70%', '5,000', '60%']) expect(text).toContain(figure)
    }
  })

  it('toda tecnologia em destaque faz parte das usadas no emprego', () => {
    for (const job of experience) {
      for (const name of job.mainTech) expect(job.tech).toContain(name)
      expect(job.tech.length).toBeGreaterThan(job.mainTech.length)
    }
  })
})
