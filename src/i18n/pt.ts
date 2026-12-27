/**
 * Textos do esqueleto. Só há rótulos de interface; o conteúdo da Raabe
 * entra na issue #4. Onde falta texto dela, há um marcador [PLACEHOLDER].
 */
export const pt = {
  htmlLang: 'pt-BR',
  skipToContent: 'Pular para o conteúdo',
  languageSwitch: { label: 'Read in English', lang: 'en' },
  home: {
    title: 'Raabe Sampaio',
    description: '[PLACEHOLDER: descrição da página inicial]',
    heading: 'Raabe Sampaio',
    body: '[PLACEHOLDER: apresentação, nível, stack e contatos]',
    devplayLink: 'Abrir o /devplay',
  },
  devplay: {
    title: 'DevPlay · Raabe Sampaio',
    description: '[PLACEHOLDER: descrição do DevPlay]',
    heading: 'DevPlay',
    body: '[PLACEHOLDER: o livro da stack]',
    homeLink: 'Voltar ao início',
  },
  notFound: {
    title: 'Página não encontrada · Raabe Sampaio',
    description: 'Página não encontrada.',
    heading: 'Página não encontrada',
    homeLink: 'Voltar ao início',
    devplayLink: 'Abrir o /devplay',
  },
}

export type Dictionary = typeof pt
