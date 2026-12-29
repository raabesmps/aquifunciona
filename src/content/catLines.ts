import { experienceSpan, sentence } from './metrics'
import type { Text } from './types'

export type PerchId = 'hero' | 'projects' | 'experience' | 'stack' | 'education' | 'contact'

/**
 * O que o gato fala em cada bloco. É texto da Raabe: só entra aqui o que ela
 * aprovar (lote aprovado em 29/12/2026).
 */
export const catLines: Record<PerchId, Text> = {
  hero: { pt: 'Oi! Me segue que eu mostro.', en: "Hi! Follow me, I'll show you." },
  projects: { pt: 'Tudo no ar, pode clicar.', en: 'All live, go ahead and click.' },
  // encurtada para caber no balão com o tempo de experiência atual
  experience: { pt: `${sentence(experienceSpan.pt)}, número e tudo.`, en: `${sentence(experienceSpan.en)}, with numbers.` },
  stack: { pt: 'Minha caixa de ferramentas.', en: 'This is my toolbox.' },
  education: { pt: 'Nunca parei de estudar.', en: 'I never stopped studying.' },
  contact: { pt: 'Bora conversar? Manda um sinal.', en: "Let's talk? Send a signal." },
}

/** Cabe no balão a 360px. */
export const CAT_LINE_LIMIT = 32
