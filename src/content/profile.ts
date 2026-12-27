import { metrics } from './metrics'
import type { Profile } from './types'

const { years, customers, paymentConversion, productionIncidents } = metrics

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
    pt: `Desenvolvedora Full Stack com mais de ${years} anos de experiência em PHP, Laravel e Vue.js, atuando em plataformas SaaS com mais de ${customers.pt} clientes. Experiência em integração de APIs (REST, GraphQL, SOAP), sistemas de pagamento com tokenização de cartão e tratamento de dados sensíveis conforme a LGPD, filas (AWS SQS e RabbitMQ), Docker e CI/CD. Atuação em times Scrum com testes automatizados (PHPUnit), code review, sustentação de sistemas em produção (Sentry e Grafana) e documentação técnica. Resultados: ${paymentConversion} de conversão em pagamentos, ${productionIncidents} de incidentes em produção e migração de 5 mil clientes com auditoria de dados em SQL.`,
    en: `Full Stack Developer with ${years}+ years of experience in PHP, Laravel and Vue.js, working on SaaS platforms with more than ${customers.en} customers. Experience in API integration (REST, GraphQL, SOAP), payment systems with card tokenization and handling of sensitive data in compliance with LGPD (Brazilian data protection law), message queues (AWS SQS and RabbitMQ), Docker and CI/CD. Worked in Scrum teams with automated testing (PHPUnit), code review, production support (Sentry and Grafana) and technical documentation. Results: ${paymentConversion} payment conversion, ${productionIncidents} production incidents, and migration of 5,000 customers with SQL data audits.`,
  },
  contactInvite: {
    pt: 'Vaga remota, projeto ou um papo sobre livros e mapas? Manda um sinal.',
    en: 'A remote role, a project or a chat about books and maps? Send a signal.',
  },
  mainStack: ['PHP', 'Laravel', 'Vue.js', 'TypeScript'],
  email: { user: 'raabesmps', domain: 'gmail.com' },
  linkedin: 'https://www.linkedin.com/in/ssampaior',
  github: 'https://github.com/raabesmps',
  languages: [
    { pt: 'Português (nativo)', en: 'Portuguese (native)' },
    { pt: 'Inglês (avançado, C2)', en: 'English (advanced, C2)' },
    { pt: 'Espanhol (profissional)', en: 'Spanish (professional)' },
  ],
}

export const email = `${profile.email.user}@${profile.email.domain}`
