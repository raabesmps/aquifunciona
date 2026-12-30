/** Números e frases usados em mais de um lugar. */
/** A síntese do hero; o contexto de cada número está na experiência. */
export const heroProof = [
  {
    value: { pt: '70%', en: '70%' },
    label: { pt: 'das novas compras via PIX e boleto', en: 'of new purchases via PIX and boleto' },
  },
  {
    value: { pt: '5 mil', en: '5K' },
    label: { pt: 'clientes pagantes', en: 'paying customers' },
  },
  {
    value: { pt: '−60%', en: '−60%' },
    label: { pt: 'em erros de agendamento por desconexão', en: 'in scheduling errors due to disconnected accounts' },
  },
]

/** Tempo de experiência, escrito à mão: não se calcula pelas datas. */
export const experienceSpan = { pt: 'quase 10 anos', en: 'nearly 10 years' }
export const experienceClaim = {
  pt: `${experienceSpan.pt} de experiência`,
  en: `${experienceSpan.en} of experience`,
}

/** A mesma frase no começo de uma sentença. */
export const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
