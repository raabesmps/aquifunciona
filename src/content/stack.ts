import type { StackArea, Text } from './types'

/** Nome de tecnologia, igual nos dois idiomas. */
const same = (...names: string[]): Text[] => names.map((name) => ({ pt: name, en: name }))

export const stack: readonly StackArea[] = [
  {
    id: 'back-end',
    title: { pt: 'Backend e dados', en: 'Back-end and data' },
    items: [
      ...same('PHP', 'Laravel', 'CodeIgniter', 'Node.js', 'Python', 'REST', 'GraphQL', 'OAuth 2.0'),
      ...same('MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis'),
      { pt: 'Modelagem relacional', en: 'Relational modelling' },
    ],
  },
  {
    id: 'front-end',
    title: { pt: 'Frontend', en: 'Front-end' },
    items: [
      ...same('JavaScript', 'TypeScript', 'Vue.js', 'Nuxt.js', 'React', 'HTML', 'CSS', 'Tailwind CSS'),
      { pt: 'Acessibilidade', en: 'Accessibility' },
    ],
  },
  {
    id: 'operations',
    title: { pt: 'Arquitetura e operação', en: 'Architecture and operations' },
    items: [
      ...same('DDD', 'SOLID'),
      { pt: 'Mensageria', en: 'Messaging' },
      ...same('RabbitMQ', 'AWS (SQS, S3, EC2, IAM)', 'Docker', 'GitLab CI/CD', 'Azure DevOps'),
      ...same('Grafana', 'Sentry', 'PHPUnit', 'Vitest', 'Playwright'),
    ],
  },
]
