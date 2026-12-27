import type { Project } from './types'

const HOWLER_VERSION = '1.0.0'
const site = (name: string) => `https://${name}.aquifunciona.dev.br`
const repo = (name: string) => `https://github.com/raabesmps/${name}`
const same = (name: string) => ({ pt: name, en: name })

export const projects: readonly Project[] = [
  {
    id: 'mes-certo',
    name: same('Mês Certo'),
    summary: {
      pt: 'Plugin que mostra o melhor mês, atrações, mapa e roteiro de qualquer cidade.',
      en: 'A plugin showing the best month, attractions, map and itinerary for any city.',
    },
    tech: ['PHP 8', 'React', 'WordPress', 'PHPUnit'],
    url: site('mes-certo'),
    repo: repo('mes-certo'),
    story: {
      challenge: {
        pt: 'Agências montam à mão quando ir e o que fazer em cada destino.',
        en: 'Agencies put together by hand when to go and what to do at each destination.',
      },
      solution: {
        pt: 'Plugin que gera melhor mês, atrações, mapa e roteiro com dados abertos, cache e fallback.',
        en: 'A plugin that generates best month, attractions, map and itinerary using open data, caching and fallback.',
      },
      outcome: {
        kind: 'result',
        text: {
          pt: 'Busca em cerca de 0,25 s com cache, 33 testes PHPUnit, CI e interface WCAG AA.',
          en: 'Search in about 0.25 s when cached, 33 PHPUnit tests, CI and a WCAG AA interface.',
        },
      },
    },
  },
  {
    id: 'howler',
    name: same('Howler'),
    summary: {
      pt: 'Recado de uso único: o link toca uma vez, o envelope queima e a mensagem é apagada.',
      en: 'One-time message: the link plays once, the envelope burns and the message is deleted.',
    },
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
    repo: repo('erilea-map'),
    devlog: site('erilea'),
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
      outcome: {
        kind: 'now',
        text: {
          pt: 'Construindo em Python o grafo que liga os lugares, ponto a ponto.',
          en: 'Building the point-to-point graph that connects the places, in Python.',
        },
      },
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
    summary: {
      pt: 'Cria planos de estudo de 1 a 30 dias com IA e exporta em Markdown, calendário ou PDF.',
      en: 'Builds 1 to 30 day study plans with AI and exports to Markdown, calendar or PDF.',
    },
    tech: ['Next.js', 'TypeScript', 'Claude', 'Gemini'],
    url: site('studyplan'),
    repo: repo('studyplan-ai'),
  },
]
