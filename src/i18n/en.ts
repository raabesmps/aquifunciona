import type { Dictionary } from './pt'

// O tipo exige as mesmas chaves do português: faltou uma, o typecheck quebra.
export const en: Dictionary = {
  htmlLang: 'en',
  skipToContent: 'Skip to content',
  languageSwitch: { label: 'Ler em português', lang: 'pt-BR' },
  home: {
    title: 'Raabe Sampaio',
    description: '[PLACEHOLDER: home page description]',
    heading: 'Raabe Sampaio',
    body: '[PLACEHOLDER: introduction, level, stack and contacts]',
    devplayLink: 'Open /devplay',
  },
  devplay: {
    title: 'DevPlay · Raabe Sampaio',
    description: '[PLACEHOLDER: DevPlay description]',
    heading: 'DevPlay',
    body: '[PLACEHOLDER: the stack book]',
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
