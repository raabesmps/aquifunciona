import { readdirSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Teto por arquivo. Quem assiste baixa um formato de vídeo por projeto.
const limits = { webm: 220_000, mp4: 400_000, webp: 25_000 }

describe('peso das telas dos projetos', () => {
  const files = readdirSync('src/media').filter((file) => !file.endsWith('.ts'))

  it.each(files)('%s fica dentro do teto', (file) => {
    const limit = limits[file.split('.').pop() as keyof typeof limits]
    expect(statSync(`src/media/${file}`).size).toBeLessThanOrEqual(limit)
  })
})
