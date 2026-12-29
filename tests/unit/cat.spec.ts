import { describe, expect, it } from 'vitest'
import { CAT_LINE_LIMIT, catLines } from '../../src/content/catLines'
import { profile } from '../../src/content/profile'
import { stack } from '../../src/content/stack'
import { stackGroups } from '../../src/content/stackGroups'

describe('falas do gato', () => {
  it('cabem no balão, nos dois idiomas', () => {
    expect(Object.keys(catLines)).toHaveLength(6)
    for (const line of Object.values(catLines)) {
      expect(line.pt.length).toBeLessThanOrEqual(CAT_LINE_LIMIT)
      expect(line.en.length).toBeLessThanOrEqual(CAT_LINE_LIMIT)
    }
  })
})

describe('agrupamento da stack', () => {
  it.each(stack)('$id: todo item fora do núcleo aparece em um grupo, uma vez só', (area) => {
    const grouped = stackGroups[area.id]!.flatMap((group) => group.items)
    const expected = area.items.map((item) => item.pt).filter((name) => !profile.mainStack.includes(name))
    expect([...grouped].sort()).toEqual([...expected].sort())
  })
})
