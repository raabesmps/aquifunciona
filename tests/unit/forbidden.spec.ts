import { describe, expect, it } from 'vitest'
import { matcher, parseTerms, terms } from './forbidden'

describe('bloqueio de dados pessoais', () => {
  // Fora do CI a lista é opcional; no CI, a falta do segredo reprova.
  it.runIf(process.env.CI)('o segredo FORBIDDEN_TERMS está configurado no CI', () => {
    expect(terms.length, 'configure o segredo FORBIDDEN_TERMS (um termo por linha)').toBeGreaterThan(0)
  })

  it('barra telefone mesmo sem lista nenhuma', () => {
    const has = matcher([])
    expect(has('+55 11 90000-0000')).toBe(true)
    expect(has('(11) 90000-0000')).toBe(true)
    expect(has('02/2017 – 12/2021, 5.000 clientes, 2026')).toBe(false)
  })

  it('barra os termos da lista, sem diferenciar maiúsculas', () => {
    const has = matcher(parseTerms('Cidade Exemplo\nOutro (Termo), terceiro\n'))
    expect(has('moro em CIDADE EXEMPLO')).toBe(true)
    expect(has('outro (termo)')).toBe(true)
    expect(has('Terceiro')).toBe(true)
    expect(has('texto comum')).toBe(false)
  })
})
