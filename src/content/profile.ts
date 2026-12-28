import { metrics } from './metrics'
import type { Profile } from './types'

const { years } = metrics

export const profile: Profile = {
  name: 'Raabe Sampaio',
  role: { pt: 'Desenvolvedora Full Stack', en: 'Full Stack Developer' },
  level: { pt: 'Pleno / Sênior', en: 'Mid / Senior' },
  availability: { pt: 'Disponível para vagas remotas', en: 'Available for remote roles' },
  tagline: {
    pt: `Há mais de ${years} anos construindo SaaS, APIs, pagamentos e integrações.`,
    en: `${years}+ years building SaaS, APIs, payments and integrations.`,
  },
  headline: {
    pt: 'PHP, Laravel, Vue.js, JavaScript/TypeScript | APIs, Integrações e Pagamentos',
    en: 'PHP, Laravel, Vue.js, JavaScript/TypeScript | APIs, Integrations and Payments',
  },
  summary: {
    pt: `Desenvolvedora com mais de ${years} anos de experiência em plataformas SaaS, pagamentos e turismo. Trabalho com PHP, Laravel, Vue.js e TypeScript, da modelagem de dados e integração de APIs à entrega de interfaces e ao monitoramento em produção. Tenho experiência com processamento assíncrono, cobrança recorrente e IA generativa em produtos digitais.`,
    en: `Developer with ${years}+ years of experience in SaaS platforms, payments and travel. I work with PHP, Laravel, Vue.js and TypeScript, from data modelling and API integration to shipping interfaces and monitoring production. I have experience with asynchronous processing, recurring billing and generative AI in digital products.`,
  },
  contactInvite: {
    pt: 'Vaga remota, projeto ou um papo sobre livros e mapas? Manda um sinal.',
    en: 'A remote role, a project or a chat about books and maps? Send a signal.',
  },
  mainStack: ['PHP', 'Laravel', 'Vue.js', 'TypeScript'],
  email: { user: 'raabesmps', domain: 'gmail.com' },
  linkedin: 'https://www.linkedin.com/in/ssampaior',
  github: 'https://github.com/raabesmps',
  website: 'https://aquifunciona.dev.br',
  languages: [
    { pt: 'Português (nativo)', en: 'Portuguese (native)' },
    { pt: 'Inglês (avançado, C2)', en: 'English (advanced, C2)' },
    { pt: 'Espanhol (intermediário)', en: 'Spanish (intermediate)' },
  ],
}

export const email = `${profile.email.user}@${profile.email.domain}`
