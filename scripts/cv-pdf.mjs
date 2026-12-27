/** Desenha o currículo (modelo de src/content/cv.ts) em um PDF com texto selecionável. */
import PDFDocument from 'pdfkit'

// As fontes padrão do PDF não têm o sinal de menos tipográfico.
const safe = (text) => text.replaceAll('−', '-')

export function renderCv(cv) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 48,
    lang: cv.lang,
    displayTitle: true,
    info: { Title: `${cv.name} · ${cv.role}`, Author: cv.name },
  })
  const chunks = []
  const done = new Promise((resolve, reject) => {
    doc.on('data', (chunk) => chunks.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)
  })

  const write = (text, { font = 'Helvetica', size = 10, ...options } = {}) =>
    doc.font(font).fontSize(size).text(safe(text), options)
  const bold = 'Helvetica-Bold'

  write(cv.name, { font: bold, size: 20 })
  write(cv.role, { font: bold, size: 12 })
  write(cv.headline)
  doc.moveDown(0.4)
  for (const contact of cv.contacts) write(contact.text, contact.url ? { link: contact.url } : {})

  for (const section of cv.sections) {
    doc.moveDown(0.9)
    // Evita título órfão no fim da página.
    if (doc.y > doc.page.height - 130) doc.addPage()
    write(section.title.toUpperCase(), { font: bold, size: 11 })
    for (const entry of section.entries) {
      doc.moveDown(0.3)
      // Cargo e período não podem ficar sozinhos no pé da página.
      if (entry.heading && doc.y > doc.page.height - 130) doc.addPage()
      if (entry.heading) write(entry.heading, { font: bold })
      if (entry.subheading) write(entry.subheading, { font: 'Helvetica-Oblique', size: 9 })
      for (const line of entry.lines) write(line, { lineGap: 1.5 })
      for (const bullet of entry.bullets) write(`•  ${bullet}`, { indent: 6, lineGap: 1.5 })
    }
  }

  doc.end()
  return done
}
