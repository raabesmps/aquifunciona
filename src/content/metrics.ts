/** Números usados em mais de um lugar. Mudou aqui, mudou na página e no currículo. */
export const metrics = {
  /** Participação de PIX e boleto nas novas compras; não é aumento de conversão. */
  newPurchasesShare: '70%',
  schedulingErrorsCut: '−60%',
  payingCustomers: { pt: '5 mil', en: '5K' },
}

/** Tempo de experiência, escrito à mão: não se calcula pelas datas. */
export const experienceSpan = { pt: 'quase 10 anos', en: 'nearly 10 years' }
export const experienceClaim = {
  pt: `${experienceSpan.pt} de experiência`,
  en: `${experienceSpan.en} of experience`,
}

/** A mesma frase no começo de uma sentença. */
export const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
