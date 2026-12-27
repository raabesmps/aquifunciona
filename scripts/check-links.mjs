/** Segue os links internos do site gerado. Links externos ficam de fora. */
import { LinkChecker } from 'linkinator'
import { startServer } from './serve.mjs'

const origin = 'http://localhost:4180'
const server = await startServer({ port: 4180 })

const result = await new LinkChecker().check({
  path: [`${origin}/`, `${origin}/en`],
  recurse: true,
  linksToSkip: [`^(?!${origin}|data:)`, '^data:'],
})
server.close()

const broken = result.links.filter((link) => link.state === 'BROKEN')
for (const link of result.links) console.log(`${link.state} ${link.status ?? '-'} ${link.url}`)
if (broken.length || result.links.length < 4) {
  console.error(`Falhou: ${broken.length} link(s) quebrado(s), ${result.links.length} verificado(s).`)
  process.exit(1)
}
