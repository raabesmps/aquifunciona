/**
 * Conferência depois de publicar: `node scripts/pos-deploy.mjs https://aquifunciona.dev.br`.
 * Só faz GET. Sai com código 1 se alguma verificação falhar.
 */
const base = (process.argv[2] ?? 'https://aquifunciona.dev.br').replace(/\/$/, '')
const canonical = 'https://aquifunciona.dev.br'
const failures = []
const check = (ok, what) => {
  console.log(`${ok ? 'OK   ' : 'FALHA'} ${what}`)
  if (!ok) failures.push(what)
}
const get = async (path) => {
  const response = await fetch(base + path, { redirect: 'manual' })
  return { status: response.status, headers: response.headers, body: await response.text() }
}
// o que a borda (CDN ou hospedagem) costuma injetar e a CSP do site bloqueia
const injected = /cdn-cgi\/|__cf_email__|challenge-platform|cloudflareinsights|\.netlify\/scripts/

for (const [path, other] of [['/', '/en'], ['/en', '/']]) {
  const page = await get(path)
  check(page.status === 200, `${path} responde 200 sem redirecionar (veio ${page.status})`)
  check(page.body.includes(`rel="canonical" href="${canonical}${path}"`), `${path} tem o canonical certo`)
  check(page.body.includes(`href="${canonical}${other}"`), `${path} aponta o outro idioma`)
  check(!injected.test(page.body), `${path} sem script ou link injetado pela borda`)
  check(!page.body.includes('devplay'), `${path} não leva ao DevPlay`)
  check(!/name="robots"[^>]*noindex/.test(page.body), `${path} pode ser indexada`)
  check(page.headers.get('content-security-policy')?.includes("script-src 'self'"), `${path} com a CSP do repositório`)
}
for (const path of ['/devplay', '/en/devplay']) {
  check(/noindex/.test((await get(path)).body), `${path} fora da indexação`)
}
for (const path of ['/nao-existe', '/en/nao-existe']) {
  check((await get(path)).status === 404, `${path} responde 404`)
}
for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/og/home-pt.png', '/og/home-en.png', '/cv/cv-raabe-sampaio-pt.pdf', '/cv/cv-raabe-sampaio-en.pdf']) {
  check((await get(path)).status === 200, `${path} responde 200`)
}
check(!(await get('/sitemap.xml')).body.includes('devplay'), 'sitemap sem DevPlay')
for (const lang of ['pt', 'en']) {
  const old = await get(`/assets/docs/cv-raabe-sampaio-${lang}.pdf`)
  check(old.status === 301 && old.headers.get('location')?.endsWith(`/cv/cv-raabe-sampaio-${lang}.pdf`), `link antigo do currículo (${lang}) redireciona`)
}

console.log(failures.length ? `\n${failures.length} falha(s).` : '\nTudo certo.')
process.exitCode = failures.length ? 1 : 0
