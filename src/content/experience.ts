import { metrics } from './metrics'
import type { Job } from './types'

export const experience: readonly Job[] = [
  {
    id: 'kinghost',
    company: 'KingHost',
    role: { pt: 'Analista de Sistemas II', en: 'Systems Analyst II' },
    start: '2021-12',
    end: '2026-11',
    context: {
      pt: `Plataforma SaaS de gestão de redes sociais, com mais de ${metrics.customers.pt} clientes.`,
      en: `Social media management SaaS with more than ${metrics.customers.en} customers.`,
    },
    tech: ['PHP', 'Laravel', 'Vue.js', 'GraphQL', 'REST', 'AWS SQS', 'RabbitMQ', 'Docker', 'Kubernetes', 'PHPUnit', 'Sentry', 'Grafana', 'GitLab', 'Azure'],
    highlights: [
      { value: metrics.paymentConversion, label: { pt: 'de conversão em pagamentos', en: 'payment conversion' } },
      { value: metrics.productionIncidents, label: { pt: 'de incidentes em produção', en: 'production incidents' } },
      { value: '5 mil', label: { pt: 'clientes em uma migração que apoiei', en: 'customers in a migration I supported' } },
      { value: '100+', label: { pt: 'repositórios migrados no GitLab', en: 'repositories migrated on GitLab' } },
    ],
    details: [
      {
        title: { pt: 'Pagamentos', en: 'Payments' },
        text: {
          pt: 'Implementei o checkout com várias formas de pagamento e parcelamento com e sem juros, integrando 2 gateways, com tokenização de cartão e dados sensíveis tratados conforme a LGPD.',
          en: 'Built the checkout with multiple payment methods and installments with and without interest, integrating 2 gateways, with card tokenization and sensitive data handled under Brazil’s LGPD.',
        },
      },
      {
        title: { pt: 'Produção e incidentes', en: 'Production and incidents' },
        text: {
          pt: 'Sustentei agendamento e relatórios via API da Meta (GraphQL), chegando à causa raiz com Sentry, logs no Grafana e logs bem definidos no código. Resolvi incidentes críticos e evoluí sistemas em PHP e Vue.js.',
          en: 'Maintained scheduling and reporting on the Meta API (GraphQL), reaching root causes with Sentry, Grafana logs and well-defined logging in the code. Fixed critical incidents and evolved PHP and Vue.js systems.',
        },
      },
      {
        title: { pt: 'Integrações', en: 'Integrations' },
        text: {
          pt: 'Desenvolvi e mantive integrações com Meta, Google, Pinterest, Tumblr e Twitter/X usando APIs REST e GraphQL.',
          en: 'Built and maintained integrations with Meta, Google, Pinterest, Tumblr and Twitter/X using REST and GraphQL APIs.',
        },
      },
      {
        title: { pt: 'Renovação de tokens', en: 'Token renewal' },
        text: {
          pt: 'Liderei a renovação de tokens de 10 das 12 redes sociais integradas, reduzindo chamados e reclamações, e documentei todas no Azure, com padrão técnico e de negócio.',
          en: 'Led token renewal for 10 of the 12 integrated social networks, reducing tickets and complaints, and documented all of them in Azure to technical and business standards.',
        },
      },
      {
        title: { pt: 'Aplicação e filas', en: 'Application and queues' },
        text: {
          pt: 'Trabalhei com filas AWS SQS e RabbitMQ na aplicação Laravel (MVC) rodando em Kubernetes, com Eloquent, migrations e Docker em desenvolvimento e deploy.',
          en: 'Worked with AWS SQS and RabbitMQ queues in the Laravel (MVC) application running on Kubernetes, with Eloquent, migrations and Docker for development and deploys.',
        },
      },
      {
        title: { pt: 'CI/CD e GitLab', en: 'CI/CD and GitLab' },
        text: {
          pt: 'Mantive os pipelines da squad, com cerca de 10 deploys por sprint, migrei mais de 100 repositórios no GitLab e segui administrando todos. Usei Azure na operação do SaaS.',
          en: 'Maintained the squad’s pipelines, with about 10 deploys per sprint, migrated more than 100 repositories on GitLab and kept administering them. Used Azure to operate the SaaS.',
        },
      },
      {
        title: { pt: 'IA no code review', en: 'AI in code review' },
        text: {
          pt: 'Criei, a partir do fork de uma skill existente, uma skill do Claude para code review com revisão de segurança. A squad adotou e segue usando, com menos falhas de segurança passando despercebidas.',
          en: 'Forked an existing skill to create a Claude skill for code review with security checks. The squad adopted it and still uses it, with fewer security flaws slipping through.',
        },
      },
      {
        title: { pt: 'Qualidade, dados e time', en: 'Quality, data and team' },
        text: {
          pt: 'Testes com PHPUnit, Scrum (daily, planning e retro) e code reviews feitos e recebidos. Apoiei a migração de 5 mil clientes entre plataformas, auditando os dados em SQL.',
          en: 'PHPUnit tests, Scrum (daily, planning and retro) and code reviews given and received. Supported the migration of 5,000 customers between platforms, auditing data with SQL.',
        },
      },
    ],
  },
  {
    id: 'montenegro',
    company: 'Montenegro Empresas Virtuais',
    role: { pt: 'Programadora Júnior', en: 'Junior Developer' },
    start: '2017-02',
    end: '2021-12',
    tech: ['PHP', 'PostgreSQL', 'SOAP/XML', 'REST', 'PHPUnit', 'WordPress', 'Joomla', 'Bootstrap'],
    highlights: [
      { value: metrics.emailDelivery, label: { pt: 'na taxa de entrega de e-mails', en: 'email delivery rate' } },
      { value: '15+', label: { pt: 'clientes com sites, temas e plugins', en: 'clients with sites, themes and plugins' } },
      { value: '50+', label: { pt: 'sites ativos no CMS que mantive', en: 'live sites on the CMS I maintained' } },
    ],
    details: [
      {
        title: { pt: 'E-mail marketing', en: 'Email marketing' },
        text: {
          pt: 'Modernizei plataformas de e-mail marketing e geri a infraestrutura SMTP, com mais estabilidade e capacidade de envio.',
          en: 'Modernised email marketing platforms and managed the SMTP infrastructure, improving stability and sending capacity.',
        },
      },
      {
        title: { pt: 'Passagens aéreas e APIs', en: 'Flight tickets and APIs' },
        text: {
          pt: 'Desenvolvi um sistema de passagens com XML/SOAP para consulta e reservas, e criei e consumi APIs REST e SOAP ligando sistemas de terceiros às plataformas internas.',
          en: 'Built a flight ticketing system using XML/SOAP for search and bookings, and created and consumed REST and SOAP APIs connecting third-party systems to internal platforms.',
        },
      },
      {
        title: { pt: 'Banco de dados e testes', en: 'Database and testing' },
        text: {
          pt: 'PostgreSQL com índices, transações e consultas complexas com joins, além de testes automatizados com PHPUnit.',
          en: 'PostgreSQL with indexes, transactions and complex join queries, plus automated tests with PHPUnit.',
        },
      },
      {
        title: { pt: 'Sites e CMS', en: 'Sites and CMS' },
        text: {
          pt: 'Entreguei sites, temas e plugins sob medida em WordPress, Joomla e Bootstrap e mantive um CMS proprietário.',
          en: 'Delivered custom sites, themes and plugins with WordPress, Joomla and Bootstrap and maintained an in-house CMS.',
        },
      },
    ],
  },
]
