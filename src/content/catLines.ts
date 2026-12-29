import type { Text } from './types'

export type PerchId = 'hero' | 'projects' | 'experience' | 'stack' | 'education' | 'contact'

/**
 * O que o gato fala em cada bloco. É texto da Raabe: só entra aqui o que ela
 * aprovar. Bloco sem fala aprovada fica sem balão.
 */
export const catLines: Partial<Record<PerchId, Text>> = {}

/** Cabe no balão a 360px. */
export const CAT_LINE_LIMIT = 32
