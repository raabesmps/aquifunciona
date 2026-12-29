import { readdirSync, readFileSync } from 'node:fs'
import { parse } from 'smol-toml'
import { describe, expect, it } from 'vitest'

const netlify = parse(readFileSync('netlify.toml', 'utf8')) as unknown as {
  headers: { for: string; values: Record<string, string> }[]
}
const global = netlify.headers.find((block) => block.for === '/*')!.values

describe('headers de segurança no netlify.toml', () => {
  it('estão todos presentes', () => {
    for (const name of ['Content-Security-Policy', 'Strict-Transport-Security', 'Permissions-Policy', 'Cross-Origin-Opener-Policy', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy']) {
      expect(global[name], name).toBeTruthy()
    }
  })

  it('a CSP não libera terceiros nem código escrito na página', () => {
    const csp = global['Content-Security-Policy']!
    expect(csp).not.toMatch(/unsafe-|https?:|\*/)
    for (const directive of ["default-src 'self'", "style-src 'self'", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'"]) {
      expect(csp).toContain(directive)
    }
  })

  it('a Permissions-Policy nega o que o site não usa', () => {
    const policy = global['Permissions-Policy']!
    for (const feature of ['camera', 'microphone', 'geolocation', 'payment', 'usb', 'display-capture']) expect(policy).toContain(`${feature}=()`)
  })

  it('a imagem de compartilhamento pode ser lida de fora', () => {
    expect(global['Cross-Origin-Resource-Policy']).toBeUndefined()
    expect(netlify.headers.map((block) => block.for)).not.toContain('/og/*')
  })
})

describe('CI', () => {
  it('toda action está fixada por SHA', () => {
    for (const file of readdirSync('.github/workflows')) {
      const uses = readFileSync(`.github/workflows/${file}`, 'utf8').match(/uses:\s*\S+/g) ?? []
      for (const line of uses) expect(line, file).toMatch(/@[0-9a-f]{40}$/)
    }
  })

  it('audita as dependências', () => {
    expect(readFileSync('.github/workflows/ci.yml', 'utf8')).toContain('npm audit --audit-level=high')
  })
})
