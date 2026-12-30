import { metrics } from './metrics'
import type { Job } from './types'

export const experience: readonly Job[] = [
  {
    id: 'kinghost',
    company: 'KingHost / Etus · Grupo LWSA',
    role: { pt: 'Analista de Sistemas II', en: 'Systems Analyst II' },
    start: '2021-12',
    end: '2026-11',
    focus: { pt: 'Desenvolvimento full stack', en: 'Full stack development' },
    tech: ['PHP', 'Laravel', 'Vue.js', 'Vindi', 'eNotas', 'RabbitMQ', 'Amazon SQS', 'Python', 'Apache Airflow', 'Figma', 'Sentry', 'Grafana', 'OpenAI', 'Claude Code', 'PHPUnit', 'GitLab CI/CD', 'Azure DevOps'],
    highlights: [
      { value: { pt: metrics.newPurchasesShare, en: metrics.newPurchasesShare }, label: { pt: 'das novas compras via PIX e boleto', en: 'of new purchases via PIX and boleto' } },
      { value: { pt: metrics.schedulingErrorsCut, en: metrics.schedulingErrorsCut }, label: { pt: 'em erros de agendamento por desconexão', en: 'in scheduling errors due to disconnected accounts' } },
      { value: { pt: '10', en: '10' }, label: { pt: 'plataformas com renovação de conexão implementada em 10 dias', en: 'platforms with connection renewal implemented in 10 days' } },
      { value: metrics.payingCustomers, label: { pt: 'clientes pagantes', en: 'paying customers' } },
      { value: { pt: '100+', en: '100+' }, label: { pt: 'repositórios em migração no GitLab que apoiei', en: 'repositories in a GitLab migration I supported' } },
    ],
    details: [
      {
        pt: 'Implementei pagamentos via PIX e boleto, eliminando a dependência exclusiva do cartão de crédito e ampliando as possibilidades de conversão. Após a implementação, os novos meios de pagamento passaram a representar aproximadamente 70% das novas compras.',
        en: 'Implemented PIX and boleto payment integrations, removing the platform\'s reliance on credit cards and expanding purchase opportunities. Following implementation, the new payment methods accounted for approximately 70% of new purchases.',
      },
      {
        pt: 'Evoluí o checkout em Laravel e Vue.js com dois gateways de pagamento, tokenização de cartões, Pix, boleto e parcelamento com e sem juros.',
        en: 'Evolved the Laravel and Vue.js checkout with two payment gateways, card tokenization, Pix, boleto and installments with and without interest.',
      },
      {
        pt: 'Implementei assinaturas recorrentes com a Vindi, incluindo retentativas de cobrança, suspensão por inadimplência e cálculo proporcional na troca de plano. Usei bloqueios no banco e validações de estado para evitar cobranças duplicadas no reprocessamento de webhooks.',
        en: 'Implemented recurring subscriptions with Vindi, including billing retries, suspension for non-payment and proration on plan changes. Used database locks and state checks to prevent duplicate charges when webhooks were reprocessed.',
      },
      {
        pt: 'Automatizei a identificação de NFS-e pendentes com a API da eNotas. Ampliei o painel de emissão, cancelamento e reemissão e treinei o Financeiro para operar o fluxo sem depender da Engenharia.',
        en: 'Automated the detection of pending service invoices (NFS-e) with the eNotas API. Extended the panel for issuing, cancelling and reissuing them and trained the Finance team to run the flow without depending on Engineering.',
      },
      {
        pt: 'Implementei a renovação de conexões de 10 plataformas sociais em 10 dias, automatizando a reconexão quando suportada por refresh tokens e notificando clientes nos demais casos. A solução contribuiu para uma redução de aproximadamente 60% nos erros de agendamento por desconexão, conforme acompanhamento de três meses via Power BI.',
        en: 'Implemented connection renewal across 10 social media platforms in 10 days, enabling automatic reconnection where refresh tokens were supported and notifying customers otherwise. The solution contributed to an approximately 60% reduction in scheduling errors related to disconnected accounts, as measured through Power BI over three months.',
      },
      {
        pt: 'Criei uma skill no Claude Code, usada na implementação das renovações de conexão.',
        en: 'Built a skill in Claude Code that was used to implement the connection renewals.',
      },
      {
        pt: 'Desenvolvi rotinas assíncronas com RabbitMQ e Amazon SQS. Estruturei quatro fluxos em Python com Apache Airflow para processar métricas de mais de 5 mil contas, com retentativas e isolamento de falhas por conta.',
        en: 'Built asynchronous jobs with RabbitMQ and Amazon SQS. Structured four Python workflows with Apache Airflow to process metrics for more than 5,000 accounts, with retries and per-account failure isolation.',
      },
      {
        pt: 'Transformei layouts do Figma em componentes Vue.js e trabalhei com uma equipe externa na atualização do cabeçalho e do menu lateral. Validei a navegação por teclado e leitores de tela e usei feature flags para liberar as mudanças gradualmente.',
        en: 'Turned Figma layouts into Vue.js components and worked with an external team to update the header and side menu. Validated keyboard and screen reader navigation and used feature flags to release the changes gradually.',
      },
      {
        pt: 'Investiguei falhas na coleta de métricas do Facebook com Sentry, Grafana e logs. Comparei respostas da API com registros no banco e substituí o SDK que interrompia o processamento.',
        en: 'Investigated failures in Facebook metrics collection with Sentry, Grafana and logs. Compared API responses with database records and replaced the SDK that was interrupting processing.',
      },
      {
        pt: 'Mantive o Etus AI em produção, ajustando a integração com a OpenAI, os prompts e a interface de criação de personas e publicações. Adaptei uma skill de revisão de segurança para detectar riscos de exposição de tokens em logs.',
        en: 'Kept Etus AI running in production, tuning the OpenAI integration, the prompts and the interface for creating personas and posts. Adapted a security review skill to detect risks of token exposure in logs.',
      },
      {
        pt: 'Escrevi testes com PHPUnit, revisei código e orientei desenvolvedores juniores em Git e deploys. Mantive pipelines de CI/CD e apoiei a migração de mais de 100 repositórios no GitLab.',
        en: 'Wrote PHPUnit tests, reviewed code and mentored junior developers in Git and deployments. Maintained CI/CD pipelines and supported the migration of more than 100 repositories on GitLab.',
      },
      {
        pt: 'Desenvolvimento e manutenção de sistemas de produção em uma plataforma SaaS com aproximadamente 5 mil clientes pagantes.',
        en: 'Developed and maintained production systems for a SaaS platform serving approximately 5,000 paying customers.',
      },
      {
        pt: 'Apoiei a migração de clientes entre plataformas. Realizei auditorias em SQL para verificar a integridade dos dados e documentei processos técnicos e de negócio no Azure DevOps.',
        en: 'Supported the migration of customers between platforms. Ran SQL audits to verify data integrity and documented technical and business processes in Azure DevOps.',
      },
    ],
  },
  {
    id: 'montenegro',
    company: 'Montenegro Empresas Virtuais',
    role: { pt: 'Desenvolvedora de Software Júnior', en: 'Junior Software Developer' },
    start: '2017-02',
    end: '2021-12',
    tech: ['PHP', 'SQL', 'REST', 'SOAP/XML', 'Amadeus', 'Flytour', 'EHTL', 'PayPal', 'ClearSale', 'Locaweb API', 'SMTP', 'WordPress'],
    highlights: [
      { value: { pt: '50+', en: '50+' }, label: { pt: 'sites ativos no CMS que mantive', en: 'live sites on the CMS I maintained' } },
    ],
    details: [
      {
        pt: 'Desenvolvi sistemas de reservas de voos, hotéis e veículos para agências de turismo. Integrei Amadeus, Flytour e EHTL por meio de APIs REST e serviços SOAP/XML, da consulta de disponibilidade à confirmação da reserva.',
        en: 'Built flight, hotel and car booking systems for travel agencies. Integrated Amadeus, Flytour and EHTL through REST APIs and SOAP/XML services, from availability search to booking confirmation.',
      },
      {
        pt: 'Implementei emissão, remarcação, cancelamento e reembolso de passagens conforme as regras tarifárias. Integrei PayPal e ClearSale e tratei cenários de recusa, expiração de reservas e falha na emissão após aprovação do pagamento.',
        en: 'Implemented ticket issuing, rebooking, cancellation and refunds according to fare rules. Integrated PayPal and ClearSale and handled declined payments, expired bookings and issuing failures after payment approval.',
      },
      {
        pt: 'Criei um editor de campanhas integrado à API da Locaweb. Modernizei a plataforma de e-mail marketing e gerenciei a infraestrutura SMTP.',
        en: 'Created a campaign editor integrated with the Locaweb API. Modernised the email marketing platform and managed the SMTP infrastructure.',
      },
      {
        pt: 'Investiguei as causas de bounces e refinei os fluxos de disparo de e-mails, melhorando a taxa de entrega.',
        en: 'Investigated email bounce causes and improved email sending workflows, increasing the email delivery rate.',
      },
      {
        pt: 'Processei arquivos CSV de contatos em lotes para limitar o consumo de memória. Modelei tabelas, otimizei consultas SQL e implementei paginação nos sistemas de reservas.',
        en: 'Processed contact CSV files in batches to limit memory use. Modelled tables, optimised SQL queries and implemented pagination in the booking systems.',
      },
      {
        pt: 'Desenvolvi temas e plugins personalizados em WordPress e componentes que permitiam aos clientes montar páginas. Mantive um CMS proprietário usado por mais de 50 sites ativos.',
        en: 'Developed custom WordPress themes and plugins and components that let clients assemble pages. Maintained an in-house CMS used by more than 50 live sites.',
      },
    ],
  },
]
