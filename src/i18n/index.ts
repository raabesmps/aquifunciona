import type { Lang } from '../routes'
import { en } from './en'
import { pt, type Dictionary } from './pt'

export const dictionaries: Record<Lang, Dictionary> = { pt, en }
