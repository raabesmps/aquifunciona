import type { Dictionary } from './pt'

// O tipo exige as mesmas chaves do português: faltou uma, o typecheck quebra.
export const en: Dictionary = {
  htmlLang: 'en',
  skipToContent: 'Skip to content',
  languageSwitch: { label: 'Ler em português', lang: 'pt-BR' },
  sections: {
    summary: 'Summary',
    stack: 'Stack',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    certificates: 'Certificates',
    languages: 'Languages',
    contact: 'Contact',
  },
  labels: {
    mainStack: 'Main stack',
    downloadCv: 'Download résumé (PDF)',
    email: 'Email',
    moreProjects: 'More projects',
    challenge: 'Challenge',
    solution: 'Solution',
    result: 'Result',
    now: 'Now',
    inProgress: 'in progress',
    enrolled: 'enrolled',
    startsIn: 'starts',
    live: 'View live',
    code: 'Code',
    devlog: 'Read the devlog',
    tech: 'Technologies',
    details: 'See details',
  },
  home: {
    title: 'Raabe Sampaio · Full Stack Developer',
    devplayLink: 'Open /devplay',
  },
  devplay: {
    title: 'DevPlay · Raabe Sampaio',
    description: '[PLACEHOLDER: DevPlay description]',
    heading: 'DevPlay',
    body: '[PLACEHOLDER: opening of the stack book]',
    homeLink: 'Back to home',
  },
  notFound: {
    title: 'Page not found · Raabe Sampaio',
    description: 'Page not found.',
    heading: 'Page not found',
    homeLink: 'Back to home',
    devplayLink: 'Open /devplay',
  },
}
