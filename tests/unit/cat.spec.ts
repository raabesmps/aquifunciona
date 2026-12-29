import { describe, expect, it } from 'vitest'
import { CAT_LINE_LIMIT, catLines } from '../../src/content/catLines'

describe('falas do gato', () => {
  it('cabem no balão, nos dois idiomas', () => {
    for (const line of Object.values(catLines)) {
      expect(line.pt.length).toBeLessThanOrEqual(CAT_LINE_LIMIT)
      expect(line.en.length).toBeLessThanOrEqual(CAT_LINE_LIMIT)
    }
  })
})
