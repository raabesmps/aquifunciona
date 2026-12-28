import type { Lang } from '../routes'
import type { Month } from './types'

function parts(month: Month): [number, number] {
  const [year, value] = month.split('-').map(Number)
  if (!year || !value || value > 12) throw new Error(`Mês inválido: ${month}`)
  return [year, value]
}

export function formatMonth(month: Month): string {
  const [year, value] = parts(month)
  return `${String(value).padStart(2, '0')}/${year}`
}

export const formatPeriod = (start: Month, end: Month) => `${formatMonth(start)} – ${formatMonth(end)}`

/** Período fechado, ou a matrícula ativa com o mês de início. */
export function formatStudy(start: Month, end: Month | undefined, labels: { enrolled: string; startsIn: string }) {
  return end ? formatPeriod(start, end) : `${labels.enrolled} · ${labels.startsIn} ${formatMonth(start)}`
}

/** Duração contando o mês inicial e o final. */
export function formatDuration(start: Month, end: Month, lang: Lang): string {
  const [startYear, startMonth] = parts(start)
  const [endYear, endMonth] = parts(end)
  const total = (endYear - startYear) * 12 + (endMonth - startMonth) + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  const words = lang === 'pt' ? { y: ['ano', 'anos'], m: ['mês', 'meses'], and: ' e ' } : { y: ['year', 'years'], m: ['month', 'months'], and: ' ' }
  const format = (count: number, [one, many]: string[]) => (count ? `${count} ${count === 1 ? one : many}` : '')
  return [format(years, words.y), format(months, words.m)].filter(Boolean).join(words.and)
}
