import { experienceClaim, experienceSpan } from './metrics'
import type { Profile } from './types'

export const profile: Profile = {
  name: 'Raabe Sampaio',
  role: { pt: 'Desenvolvedora Full Stack', en: 'Full Stack Developer' },
  focus: { pt: 'Backend, arquitetura e integrações', en: 'Backend systems, software architecture and integrations' },
  availability: { pt: 'Disponível para vagas remotas', en: 'Available for remote roles' },
  headline: {
    pt: 'PHP, Laravel, Vue.js, JavaScript/TypeScript | APIs, Integrações e Pagamentos',
    en: 'PHP, Laravel, Vue.js, JavaScript/TypeScript | APIs, Integrations and Payments',
  },
  summary: {
    pt: `Desenvolvedora com ${experienceClaim.pt} em plataformas SaaS, pagamentos e turismo. Trabalho com PHP, Laravel, Vue.js e TypeScript, da modelagem de dados e integração de APIs à entrega de interfaces e ao monitoramento em produção. Tenho experiência com processamento assíncrono, cobrança recorrente e IA generativa em produtos digitais.`,
    en: `Developer with ${experienceClaim.en} in SaaS platforms, payments and travel. I work with PHP, Laravel, Vue.js and TypeScript, from data modeling and API integration to shipping interfaces and monitoring production. I have experience with asynchronous processing, recurring billing and generative AI in digital products.`,
  },
  // resumo pessoal do hero; o inglês aguarda a aprovação dela
  about: {
    pt: `Há ${experienceSpan.pt}, desenvolvo software. Já trabalhei com pagamentos, turismo, redes sociais e inteligência artificial. Nas horas vagas, leio fantasia, escrevo, invento projetos e transformo mapas de livros em experiências interativas. Tenho um gato, uma curiosidade inconveniente e certa dificuldade em ter um hobby que não envolva código.`,
    en: `I've been developing software for ${experienceSpan.en}, working across payments, travel, social media, and artificial intelligence. In my spare time, I read fantasy, write, start new projects, and turn fictional maps into interactive experiences. I have a cat, an inconvenient sense of curiosity, and a hard time keeping my hobbies code-free.`,
  },
  mainStack: ['PHP', 'Laravel', 'Vue.js', 'TypeScript'],
  email: { user: 'raabesmps', domain: 'gmail.com' },
  linkedin: 'https://www.linkedin.com/in/ssampaior',
  github: 'https://github.com/raabesmps',
  devto: 'https://dev.to/raabesmps',
  medium: 'https://medium.com/@raabesmps',
  website: 'https://aquifunciona.dev.br',
  languages: [
    { pt: 'Português (nativo)', en: 'Portuguese (native)' },
    { pt: 'Inglês (proficiente, C2)', en: 'English (proficient, C2)' },
    { pt: 'Espanhol (intermediário)', en: 'Spanish (intermediate)' },
  ],
}

export const email = `${profile.email.user}@${profile.email.domain}`
