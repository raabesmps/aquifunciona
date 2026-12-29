import type { Text } from './types'

export type PerchId = 'hero' | 'projects' | 'experience' | 'stack' | 'education' | 'contact'

/**
 * O que o gato fala em cada bloco. É texto da Raabe: só entra aqui o que ela
 * aprovar (lote aprovado em 29/12/2026).
 */
export const catLines: Record<PerchId, Text> = {
  hero: { pt: 'Oi! Me segue que eu mostro.', en: "Hi! Follow me, I'll show you." },
  projects: { pt: 'Tudo no ar, pode clicar.', en: 'All live, go ahead and click.' },
  experience: { pt: '8+ anos, com número e tudo.', en: '8+ years, numbers included.' },
  stack: { pt: 'Minha caixa de ferramentas.', en: 'This is my toolbox.' },
  education: { pt: 'Nunca parei de estudar.', en: 'I never stopped studying.' },
  contact: { pt: 'Bora conversar? Manda um sinal.', en: "Let's talk? Send a signal." },
}

/** Cabe no balão a 360px. */
export const CAT_LINE_LIMIT = 32
