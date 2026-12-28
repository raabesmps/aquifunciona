import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { describe, expect, it } from 'vitest'
import { renderCv } from '../../scripts/cv-pdf.mjs'
import { buildCv } from '../../src/content/cv'
import { certificates, education } from '../../src/content/education'
import { experience } from '../../src/content/experience'
import { email, profile } from '../../src/content/profile'
import { projects } from '../../src/content/projects'
import type { Lang } from '../../src/routes'
import { hasForbidden } from './forbidden'

/** Lê o PDF de verdade, como um leitor ou um sistema de triagem faria. */
async function read(lang: Lang) {
  const document = await getDocument({ data: new Uint8Array(await renderCv(buildCv(lang))), verbosity: 0 }).promise
  const pages: string[] = []
  for (let n = 1; n <= document.numPages; n++) {
    const { items } = await (await document.getPage(n)).getTextContent()
    pages.push(items.map((item) => ('str' in item ? item.str : '')).join(' '))
  }
  return { text: pages.join(' ').replace(/\s+/g, ' '), pages: document.numPages }
}

describe.each(['pt', 'en'] as Lang[])('currículo em PDF (%s)', (lang) => {
  it('confere com o conteúdo da página', async () => {
    const { text, pages } = await read(lang)
    expect(pages).toBeLessThanOrEqual(3)
    expect(text).toContain(profile.name)
    expect(text).toContain(email)
    for (const job of experience) expect(text).toContain(job.company)
    for (const project of projects) if (project.cv) expect(text).toContain(project.name[lang])
    for (const item of education) expect(text).toContain(item.institution)
    for (const item of certificates) expect(text).toContain(item.name[lang])
  })

  it('não traz telefone nem termo bloqueado', async () => {
    expect(hasForbidden((await read(lang)).text)).toBe(false)
  })
})
