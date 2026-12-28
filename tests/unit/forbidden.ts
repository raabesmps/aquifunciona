/**
 * O que não pode aparecer no site nem no currículo.
 *
 * Os telefones são barrados por padrão. A lista de termos (um por linha) vem da
 * variável FORBIDDEN_TERMS, que no CI é um segredo: os termos não ficam no
 * repositório. As funções devolvem só verdadeiro ou falso para que uma falha
 * não imprima o texto encontrado no log, que é público.
 */
const PHONE = String.raw`\+\s?55|\(?\b\d{2}\)?[\s.-]?9\d{4}[\s.-]?\d{4}\b`

const escape = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const parseTerms = (value = '') =>
  value
    .split(/[\n,]/)
    .map((term) => term.trim())
    .filter(Boolean)

export function matcher(terms: readonly string[]) {
  const pattern = new RegExp([PHONE, ...terms.map(escape)].join('|'), 'i')
  return (text: string) => pattern.test(text)
}

export const terms = parseTerms(process.env.FORBIDDEN_TERMS)
export const hasForbidden = matcher(terms)
