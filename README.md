# aquifunciona

Portfólio de Raabe Sampaio em duas portas: uma página para quem recruta e um livro jogável sobre a stack para quem desenvolve. [Read in English](README.en.md).

> Em construção. Este repositório **ainda não publica** o site: a produção atual segue no Netlify por upload manual.

## Rotas

| Rota | Idioma | Conteúdo |
|---|---|---|
| `/` | PT | Página para recrutadores |
| `/devplay` | PT | O livro que o gato quer virar |
| `/en` | EN | Página para recrutadores |
| `/en/devplay` | EN | DevPlay |
| qualquer outra | PT ou EN (`/en/*`) | 404 com status 404 |

A página de recrutadores está completa nos dois idiomas. O livro do `/devplay` ainda não foi escrito ([issue #6](https://github.com/raabesmps/aquifunciona/issues/6)): a rota abre, mas não é anunciada nem indexada.

## Conteúdo

Tudo o que é fato (perfil, stack, projetos, experiência, formação e certificados) está em [`src/content/`](src/content), com os dois idiomas lado a lado. Os rótulos de interface ficam em [`src/i18n/`](src/i18n). Faltou um idioma, o typecheck quebra.

O currículo em PDF (PT e EN) é gerado no build a partir do mesmo conteúdo, em `dist/cv/`. Não há PDF versionado.

## Como rodar

Requer Node 26 (veja `.nvmrc`).

```bash
npm ci
npm run dev      # desenvolvimento
npm run build    # gera dist/ com as páginas pré-renderizadas
npm run serve    # serve dist/ em http://localhost:4173, com headers e 404 do netlify.toml
```

## Verificações (as mesmas do CI)

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
npm run test:a11y
npm run lighthouse
npm run links
```

`test:e2e`, `test:a11y`, `lighthouse` e `links` usam o `dist/` do último `build`. O orçamento do Lighthouse fica em [`lighthouserc.json`](lighthouserc.json); aumentar um teto é uma decisão explícita, feita em PR.

Os testes barram telefone no site e no currículo. Há também uma lista de termos bloqueados, lida da variável `FORBIDDEN_TERMS` (um por linha). No CI ela vem de um segredo, cadastrado no Actions e no Dependabot, e a falta dele reprova os testes. PR de fork não recebe segredos e reprova em `unit`.

## Estrutura

Vue 3, TypeScript e Vite. Sem router: cada rota é um HTML próprio, gerado por [`scripts/prerender.mjs`](scripts/prerender.mjs). Só o `/devplay` hidrata no navegador. Todas as páginas carregam [`public/theme.js`](public/theme.js), que aplica o tema claro ou escuro. As de recrutadores levam também um script pequeno e sem Vue ([`src/companion.ts`](src/companion.ts)), que leva o gato de bloco em bloco e carrega os vídeos; sem script a página continua completa.

As imagens de compartilhamento e os ícones do site são gerados por `node scripts/make-images.mjs`; os arquivos resultantes são versionados. A investigação sobre o desempenho medido no CI está em [`docs/investigacoes/`](docs/investigacoes).

As falas do gato ficam em [`src/content/catLines.ts`](src/content/catLines.ts) e só entram ali depois de aprovadas.

Os vídeos em [`src/media/`](src/media) são telas dos projetos, com teto de peso por arquivo em [`tests/unit/media.spec.ts`](tests/unit/media.spec.ts). Os ícones de marca vêm do [simple-icons](https://simpleicons.org) (CC0).

## Como o deploy vai funcionar

Ainda **não está ligado** (issue [#9](https://github.com/raabesmps/aquifunciona/issues/9)). O plano:

1. Pull request gera um preview no Netlify, com `noindex`.
2. Merge na `main`, só com o CI verde, publica a produção.
3. O último deploy manual fica como rollback.

A configuração já está versionada em [`netlify.toml`](netlify.toml).

## Legado

A auditoria do site anterior está em [`docs/legado/INVENTARIO.md`](docs/legado/INVENTARIO.md).
