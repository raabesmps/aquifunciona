import type { Project } from './types'

const HOWLER_VERSION = '1.1.0'
const site = (name: string) => `https://${name}.aquifunciona.dev.br`
const repo = (name: string) => `https://github.com/raabesmps/${name}`
const same = (name: string) => ({ pt: name, en: name })

// Textos do currículo da Raabe. O do Erilea também aparece na página.
const mesCertoText = {
  pt: 'Desenvolvi um plugin WordPress que gera o melhor mês, atrações, mapa e roteiro de qualquer cidade com dados abertos, cache e fallback. Tem 41 testes PHPUnit no CI e checagem de contraste WCAG nas cores do tema.',
  en: 'Built a WordPress plugin that generates the best month, attractions, map and itinerary for any city using open data, caching and fallback. It has 41 PHPUnit tests in CI and checks theme colors for WCAG contrast.',
}
const studyplanText = {
  pt: 'Implementei rotas no servidor para gerar planos de estudo com base em metas e prazos. Configurei a troca automática entre Gemini e Claude em caso de falha e desenvolvi o acompanhamento de progresso.',
  en: 'Implemented server routes that generate study plans from goals and deadlines. Set up automatic failover between Gemini and Claude and built progress tracking.',
}
const howlerText = {
  pt: 'Desenvolvi uma aplicação de mensagens de voz de reprodução única por link. Integrei a OpenAI. Refinei os fluxos de interação a partir de testes próprios, identificando oportunidades de melhoria antes da validação externa.',
  en: 'Built an app for voice messages that play only once from a link. Integrated OpenAI. Refined interaction flows through hands-on testing, identifying opportunities for improvement before external validation.',
}
const erileaText = {
  pt: 'Construí um mapa interativo e medi o impacto das camadas visuais na renderização. No código, 342 testes Vitest e 49 de navegador com Playwright, entre regressão visual e ponta a ponta.',
  en: 'Built an interactive map and measured the rendering impact of its visual layers. The code has 342 Vitest tests and 49 Playwright browser tests, from visual regression to end-to-end.',
}

export const projects: readonly Project[] = [
  {
    id: 'mes-certo',
    name: same('Mês Certo'),
    summary: {
      pt: 'Plugin que mostra o melhor mês, atrações, mapa e roteiro de qualquer cidade.',
      en: 'A plugin showing the best month, attractions, map and itinerary for any city.',
    },
    tech: ['PHP 8', 'React', 'WordPress', 'PHPUnit'],
    cv: { text: mesCertoText, tech: { pt: 'PHP 8, React e WordPress', en: 'PHP 8, React and WordPress' } },
    url: site('mes-certo'),
    repo: repo('mes-certo'),
    story: {
      challenge: {
        pt: 'Agências montam à mão quando ir e o que fazer em cada destino.',
        en: 'Agencies work out by hand when to go and what to do at each destination.',
      },
      solution: {
        pt: 'Plugin que gera o melhor mês, atrações, mapa e roteiro com dados abertos, cache e fallback.',
        en: 'A plugin that generates the best month, attractions, map and itinerary using open data, caching and fallback.',
      },
      outcome: {
        kind: 'result',
        text: {
          pt: '41 testes PHPUnit no CI, buscas em cache e cores do tema com checagem de contraste WCAG.',
          en: '41 PHPUnit tests in CI, cached searches and theme colors checked for WCAG contrast.',
        },
      },
    },
  },
  {
    id: 'howler',
    name: same('Howler'),
    summary: howlerText,
    cv: { text: howlerText, tech: same('Laravel, PostgreSQL, OpenAI') },
    tech: ['Laravel 13', 'Vue 3', 'TypeScript', 'PostgreSQL'],
    url: site('howler'),
    repo: repo('howler'),
    version: HOWLER_VERSION,
    story: {
      challenge: {
        pt: 'Um recado que só toca uma vez, mesmo que várias pessoas abram o link ao mesmo tempo.',
        en: 'A message that plays only once, even if several people open the link at the same time.',
      },
      solution: {
        pt: 'Link de uso único com trava de linha no PostgreSQL, token guardado só como hash e voz gerada no servidor.',
        en: 'Single-use link with a PostgreSQL row lock, token stored only as a hash and server-generated voice.',
      },
      outcome: {
        kind: 'result',
        text: {
          pt: `No ar na versão ${HOWLER_VERSION}, com testes em PHPUnit, Vitest e Playwright e deploy com rollback automático. Projeto de fã.`,
          en: `Live as version ${HOWLER_VERSION}, tested with PHPUnit, Vitest and Playwright, with automatic rollback on deploy. Fan project.`,
        },
      },
    },
  },
  {
    id: 'erilea',
    name: { pt: 'Mapa de Erilea', en: 'Erilea Map' },
    summary: {
      pt: 'Mapa interativo e sem spoilers do universo de Trono de Vidro. Projeto de fã, em evolução, com diário público.',
      en: 'Spoiler-free interactive map of the Throne of Glass universe. A fan project in progress, with a public devlog.',
    },
    tech: ['Vue 3', 'TypeScript', 'Leaflet', 'Python'],
    url: site('demo-erilea'),
    // Commit em que os testes citados rodaram e de onde a demo publicada foi gerada.
    repo: `${repo('erilea-map')}/tree/1c74c3b`,
    devlog: site('erilea'),
    cv: { text: erileaText, tech: { pt: 'Vue 3, TypeScript e Leaflet', en: 'Vue 3, TypeScript and Leaflet' } },
    inProgress: true,
    story: {
      challenge: {
        pt: 'Explorar um mundo de fantasia sem receber spoiler dos livros que você ainda não leu.',
        en: 'Explore a fantasy world without spoilers from books you haven’t read yet.',
      },
      solution: {
        pt: 'Mapa interativo em Vue e Leaflet, com seletor por livro, rotas animadas e versões em português e inglês.',
        en: 'Interactive Vue and Leaflet map with a per-book selector, animated routes and Portuguese and English versions.',
      },
      outcome: { kind: 'result', text: erileaText },
    },
  },
  {
    id: 'browser-image-editor',
    name: same('Browser Image Editor'),
    summary: {
      pt: 'Recorta, ajusta e comprime imagens no próprio navegador, sem enviar arquivos.',
      en: 'Crops, adjusts and compresses images in the browser, without uploading files.',
    },
    tech: ['React', 'TypeScript', 'WebAssembly'],
    url: site('browse-editor'),
    repo: repo('browser-image-editor'),
  },
  {
    id: 'hand-tracker',
    name: same('Hand Tracker'),
    summary: {
      pt: 'Rastreia a mão pela webcam para desenhar no ar ou usar como mouse.',
      en: 'Tracks your hand through the webcam to draw in the air or use it as a mouse.',
    },
    tech: ['JavaScript', 'MediaPipe'],
    url: site('hand-tracker'),
    repo: repo('hand-tracker'),
  },
  {
    id: 'studyplan-ai',
    name: same('StudyPlan AI'),
    summary: studyplanText,
    cv: { text: studyplanText, tech: { pt: 'Node.js, Next.js, React e TypeScript', en: 'Node.js, Next.js, React and TypeScript' } },
    tech: ['Node.js', 'Next.js', 'React', 'TypeScript', 'Claude', 'Gemini'],
    url: site('studyplan'),
    repo: repo('studyplan-ai'),
  },
]
