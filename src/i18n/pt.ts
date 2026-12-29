/**
 * Rótulos de interface. O conteúdo (perfil, projetos, experiência etc.) fica em
 * src/content. Onde falta texto da Raabe, há um marcador [PLACEHOLDER].
 */
export const pt = {
  htmlLang: 'pt-BR',
  skipToContent: 'Pular para o conteúdo',
  languageSwitch: { label: 'Read in English', lang: 'en' },
  sections: {
    summary: 'Resumo',
    stack: 'Stack',
    projects: 'Projetos',
    experience: 'Experiência',
    education: 'Formação',
    certificates: 'Certificados',
    languages: 'Idiomas',
    contact: 'Contato',
  },
  labels: {
    mainStack: 'Stack principal',
    downloadCv: 'Baixar currículo (PDF)',
    email: 'E-mail',
    moreProjects: 'Mais projetos',
    challenge: 'Problema',
    solution: 'Solução',
    result: 'Resultado',
    now: 'Agora',
    inProgress: 'em andamento',
    enrolled: 'matrícula ativa',
    startsIn: 'início em',
    live: 'Ver ao vivo',
    code: 'Código',
    devlog: 'Ler o devlog',
    tech: 'Tecnologias',
    details: 'Ver detalhes',
    theme: 'Tema claro ou escuro',
    proof: 'Resultados em números',
    cvShort: 'Currículo (PDF)',
    core: 'Núcleo',
    moreDetails: 'Mais resultados do período',
    pauseMotion: 'Pausar animações',
    playVideo: 'Tocar vídeo',
    pauseVideo: 'Pausar vídeo',
    screenOf: 'Tela do projeto',
    sections: 'Seções',
  },
  home: {
    title: 'Raabe Sampaio · Desenvolvedora Full Stack',
    devplayLink: 'Abrir o /devplay',
  },
  devplay: {
    title: 'DevPlay · Raabe Sampaio',
    description: '[PLACEHOLDER: descrição do DevPlay]',
    heading: 'DevPlay',
    body: '[PLACEHOLDER: abertura do livro da stack]',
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
