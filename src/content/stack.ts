import type { StackArea, Text } from './types'

/** Nome de tecnologia, igual nos dois idiomas. */
const same = (...names: string[]): Text[] => names.map((name) => ({ pt: name, en: name }))

export const stack: readonly StackArea[] = [
  {
    id: 'back-end',
    title: { pt: 'Back-end', en: 'Back-end' },
    items: same('PHP', 'Laravel (Eloquent, migrations)', 'REST APIs', 'GraphQL', 'SOAP/XML', 'Python'),
  },
  {
    id: 'front-end',
    title: { pt: 'Front-end', en: 'Front-end' },
    items: same('Vue.js', 'React', 'JavaScript', 'TypeScript', 'Bootstrap', 'Web Workers', 'WordPress'),
  },
  {
    id: 'databases',
    title: { pt: 'Bancos de dados', en: 'Databases' },
    items: [
      ...same('MySQL', 'PostgreSQL', 'SQL Server'),
      { pt: 'Índices, transações e consultas complexas', en: 'Indexes, transactions and complex queries' },
      { pt: 'Migração e auditoria de dados', en: 'Data migration and auditing' },
    ],
  },
  {
    id: 'messaging',
    title: { pt: 'Mensageria e arquitetura', en: 'Messaging and architecture' },
    items: [...same('AWS SQS', 'RabbitMQ', 'MVC'), { pt: 'Integração de APIs', en: 'API integration' }],
  },
  {
    id: 'quality',
    title: { pt: 'Testes e qualidade', en: 'Testing and quality' },
    items: [
      ...same('PHPUnit', 'Code review', 'LGPD'),
      { pt: 'Revisão de segurança', en: 'Security review' },
    ],
  },
  {
    id: 'devops',
    title: { pt: 'DevOps e infraestrutura', en: 'DevOps and infrastructure' },
    items: [
      ...same('Docker', 'Kubernetes', 'Azure', 'Git', 'GitLab', 'CI/CD'),
      { pt: 'Gestão de SMTP', en: 'SMTP management' },
    ],
  },
  {
    id: 'monitoring',
    title: { pt: 'Monitoramento', en: 'Monitoring' },
    items: same('Sentry', 'Grafana'),
  },
  {
    id: 'payments',
    title: { pt: 'Integrações e pagamentos', en: 'Integrations and payments' },
    items: [
      { pt: 'Gateways de pagamento e checkout', en: 'Payment gateways and checkout' },
      { pt: 'Parcelamento e tokenização de cartão', en: 'Installments and card tokenization' },
      ...same('Meta API', 'Google', 'Pinterest', 'Tumblr', 'Twitter/X'),
    ],
  },
  {
    id: 'ai',
    title: { pt: 'IA aplicada', en: 'Applied AI' },
    items: [
      { pt: 'Desenvolvimento assistido por IA (Claude)', en: 'AI-assisted development (Claude)' },
      { pt: 'Criação de skills do Claude', en: 'Building Claude skills' },
      { pt: 'Engenharia de prompts', en: 'Prompt engineering' },
    ],
  },
  {
    id: 'methods',
    title: { pt: 'Metodologias e documentação', en: 'Methodologies and documentation' },
    items: [...same('Scrum'), { pt: 'Documentação técnica e de negócio', en: 'Technical and business documentation' }],
  },
]
