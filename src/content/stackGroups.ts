import type { Text } from './types'

/**
 * Como o repertório é agrupado na página. Os itens são os de stack.ts; o núcleo
 * (profile.mainStack) aparece à parte e não se repete aqui.
 */
export const stackGroups: Record<string, readonly { title: Text; items: readonly string[] }[]> = {
  'back-end': [
    { title: { pt: 'Linguagens e frameworks', en: 'Languages and frameworks' }, items: ['CodeIgniter', 'Node.js', 'Python'] },
    { title: { pt: 'APIs', en: 'APIs' }, items: ['REST', 'GraphQL', 'OAuth 2.0'] },
    { title: { pt: 'Dados', en: 'Data' }, items: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'Modelagem relacional'] },
  ],
  'front-end': [
    { title: { pt: 'Base', en: 'Foundations' }, items: ['JavaScript', 'HTML', 'CSS'] },
    { title: { pt: 'Frameworks e estilo', en: 'Frameworks and styling' }, items: ['Nuxt.js', 'React', 'Tailwind CSS'] },
    { title: { pt: 'Qualidade', en: 'Quality' }, items: ['Acessibilidade'] },
  ],
  operations: [
    { title: { pt: 'Arquitetura', en: 'Architecture' }, items: ['DDD', 'SOLID', 'Mensageria', 'RabbitMQ'] },
    { title: { pt: 'Nuvem e entrega', en: 'Cloud and delivery' }, items: ['AWS (SQS, S3, EC2, IAM)', 'Docker', 'GitLab CI/CD', 'Azure DevOps'] },
    { title: { pt: 'Observabilidade e testes', en: 'Observability and testing' }, items: ['Grafana', 'Sentry', 'PHPUnit', 'Vitest', 'Playwright'] },
  ],
}
