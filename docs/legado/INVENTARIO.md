# Inventário do legado

Fechamento da auditoria da [issue #2](https://github.com/raabesmps/aquifunciona/issues/2). O ZIP e os assets **não** estão neste repositório.

## Material auditado

| Item | Valor |
|---|---|
| Arquivo | `deploy-6b0c519b7da3ab39687de9cd` (ZIP baixado do Netlify) |
| SHA-256 do ZIP | `570bf98d0d1e1936f70a5b68100fa44de78a4636bae18a26485a5021b567ada6` |
| Conteúdo | 47 arquivos, 14.610.895 bytes descompactados |
| Comparado com | `https://www.aquifunciona.dev.br/` em 27/12/2026 |

O download de 08/12 tem o mesmo conteúdo, arquivo por arquivo, que o de 27/12 (só o contêiner ZIP difere).

## O ZIP é o que está no ar

Os 45 assets (todos menos `index.html` e `netlify.toml`, que não é servido) são **idênticos byte a byte** aos servidos.

O `index.html` servido tem 222.236 bytes e o do ZIP 220.618. A diferença de **1.618 bytes** vem inteira da borda:

| Alteração no HTML servido | Origem | Bytes |
|---|---|---:|
| 3 links `mailto:` trocados por `/cdn-cgi/l/email-protection#…` | Cloudflare | +126 |
| 1 texto de e-mail trocado por `<span class="__cf_email__">` | Cloudflare | +93 |
| Script `email-decode.min.js` | Cloudflare | +108 |
| Script inline do desafio JavaScript (`challenge-platform`) | Cloudflare | +1114 |
| Script `/.netlify/scripts/hud` depois de `</html>` | Netlify | +212 |
| Uma tag `<a>` reescrita em uma linha só | Cloudflare | −36 |
| Quebra de linha no fim do arquivo | borda | +1 |
| **Total** | | **+1618** |

Revertendo essas alterações, o HTML servido é igual ao do ZIP a menos de espaços em branco. Para repetir: `python docs/legado/conferir-borda.py <index do ZIP> <index servido>`.

Conclusão: o ZIP pode ser tratado como a fonte do que está no ar.

## O que a página no ar carrega (correção da auditoria inicial)

O `index.html` carrega só `assets/estilo.css`, `analytics.js`, `preact.min.js`, `base.js`, `portfolio.js` e o GTM. Há **20 arquivos sem uso, 8.889.837 bytes**:

- `css/` e `js/` são de uma versão anterior da página.
- As 8 fontes em `assets/fonts/` só são citadas por `css/styles.css`, que não é carregado. A página no ar usa Google Fonts.
- Os 3 GIFs (`assets/img/projects/`, ~8,6 MB) só são citados por `js/content/*.js`. **Não pesam na página no ar**, ao contrário do que o comentário inicial da issue indicava. O peso real de animação está nos `*-video.webp` (3,3 MB) e em `anda.webp` (424 KB).
- `assets/img/favicon.svg` não é referenciado por nenhuma página.

## Licenças, item a item

### Fontes

Licença lida da tabela `name` de cada arquivo. Todas apontam para a SIL OFL 1.1, com `fsType` 0 (incorporação liberada).

| Arquivos | Titular declarado | Licença | Pode reaproveitar? |
|---|---|---|---|
| `atkinson-hyperlegible-latin-{400,700}-normal.woff2` | Braille Institute of America, 2020 | OFL 1.1 | Sim, levando o texto da licença junto |
| `literata-latin-{400,500}-{normal,italic}.woff2`, `literata-latin-600-normal.woff2` | The Literata Project Authors, 2017 | OFL 1.1 | Sim, idem |
| `young-serif-latin-400-normal.woff2` | The Young Serif Project Authors, 2023 | OFL 1.1 | Sim, idem |

A página no ar carrega **Bricolage Grotesque, Instrument Serif e Figtree** pelo Google Fonts (não estão no ZIP). Para auto-hospedar (#7 e #8) é preciso baixá-las de origem oficial e versionar a OFL de cada uma.

### Código de terceiros

| Arquivo | Licença |
|---|---|
| `assets/js/preact.min.js` | MIT, texto em `assets/js/preact.license.txt`. Não será reaproveitado (o projeto novo é Vue). |

### Imagens

Nenhuma tem EXIF, XMP ou C2PA: **os arquivos não provam origem**. A coluna abaixo é o que se vê na imagem; o que depende de declaração está marcado.

| Arquivo(s) | O que é | Terceiros visíveis | Situação |
|---|---|---|---|
| `raabe.webp`, `senta-a.webp`, `senta-b.webp`, `anda.webp` | Ilustrações do avatar | Nenhum identificável | **Falta a Raabe declarar** como foram feitas (ferramenta ou artista) e se pode publicar em repo público |
| `og-image.png` | Mapa do portfólio antigo com o avatar | Nomes de tecnologias | Será refeita (#8); depende da declaração do avatar |
| `erilea-card.jpg`, `erilea-parado.jpg`, `erilea-video.webp` | Capturas do mapa de fã de Erilea | Erilea/*Trono de Vidro* pertence a Sarah J. Maas; o projeto se declara de fã, sem arte oficial | Capturas do projeto dela; manter o aviso de projeto de fã |
| `howler-card.webp`, `howler-parado.jpg`, `howler-video.webp` | Capturas do Howler | Aviso "sem ligação com Warner Bros. ou J.K. Rowling" na própria tela | Capturas do projeto dela |
| `mes-certo-card.jpg`, `mes-certo-parado.jpg`, `mes-certo-video.webp`, `mes-certo-*.gif` | Capturas do Mês Certo | Foto de Paraty creditada na imagem ("Lampiao3, domínio público") | Capturas do projeto dela |
| `editor-card.jpg`, `browser-editor-desktop.gif` | Capturas do editor de imagens (desenho geométrico) | Nenhum | Capturas do projeto dela |
| `vitrine/rota-aberta.jpg` | Captura de site de demonstração | Fotos do Wikimedia Commons que exigem crédito (CC BY / BY-SA); e-mail visível no topo | Sem uso hoje. **Não reaproveitar** sem novos créditos e nova captura |
| `favicon.svg` | Lua desenhada em SVG | Nenhum | Reaproveitável |

### Documentos

| Arquivo | Situação |
|---|---|
| `cv-raabe-sampaio-pt.pdf`, `cv-raabe-sampaio-en.pdf` | **Bloqueados para o repo por enquanto.** Trazem telefone pessoal, que ficaria no histórico público do Git. A formação também está desatualizada em relação à #4. |

## O que se reaproveita

| Item | Destino | Condição |
|---|---|---|
| Headers e cache de `netlify.toml` | #3, depois #7 | Nenhuma |
| Textos PT/EN de `assets/js/portfolio.js` | #4 | Raabe aprova em lote |
| Capturas e animações dos projetos | #5 e #6 | Recomprimir (#8) |
| Avatar ilustrado | A decidir (#5) | Declaração de origem |
| Fontes OFL | Se o design novo as usar | Versionar a licença |
| CVs PT/EN | #4 | Versão atualizada e decisão sobre o telefone |
| `robots.txt`, `sitemap.xml` | Refeitos na #8 | Não copiar |
| `css/`, `js/`, GIFs, Preact | Não reaproveitar | |

## Achados para as próximas issues

- O apex responde 301 para `www`, mas `og:url`, `sitemap.xml` e `robots.txt` apontam para o apex. O canônico precisa ser decidido (#7).
- O GTM carrega sem pedir consentimento (#7).
- A CSP atual não permite o script inline do desafio do Cloudflare (#7).
- O HTML sem JavaScript mostra só um aviso com o contato (#5).

## Rollback e subdomínios

- Rollback: o deploy publicado no Netlify, identificado pelo nome do ZIP acima. **Falta a Raabe travá-lo/nomeá-lo no painel**, que este trabalho não acessa.
- Subdomínios que **não serão tocados**, todos respondendo 200 em 27/12/2026: `browse-editor`, `demo-erilea`, `erilea`, `hand-tracker`, `howler`, `mes-certo`, `studyplan` (`.aquifunciona.dev.br`). A lista vem dos links da página; a zona DNS completa precisa ser conferida pela Raabe no Cloudflare.

## Segredos

Varredura da auditoria inicial (chaves AWS, GitHub e OpenAI, chave privada, atribuições de senha e token): nenhum achado.

## Manifesto
| Arquivo | Bytes | SHA-256 (16 primeiros) | A página no ar usa? |
|---|---:|---|---|
| `assets/docs/cv-raabe-sampaio-en.pdf` | 99501 | `0cffadd3b01a893d` | sim |
| `assets/docs/cv-raabe-sampaio-pt.pdf` | 100873 | `d2f351cc79bd9be6` | sim |
| `assets/estilo.css` | 27725 | `4eab2ba987dbd5a1` | sim |
| `assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2` | 17208 | `d64ba838ef5472bb` | **não** |
| `assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2` | 17524 | `140e2bd25a7315c8` | **não** |
| `assets/fonts/literata-latin-400-italic.woff2` | 21148 | `1e98bfbbb4eb8177` | **não** |
| `assets/fonts/literata-latin-400-normal.woff2` | 20420 | `a60c193b55766b68` | **não** |
| `assets/fonts/literata-latin-500-italic.woff2` | 22640 | `cecd19a63bdb6252` | **não** |
| `assets/fonts/literata-latin-500-normal.woff2` | 21712 | `29f2713a2f91da89` | **não** |
| `assets/fonts/literata-latin-600-normal.woff2` | 21860 | `99284fd89c86b8c5` | **não** |
| `assets/fonts/young-serif-latin-400-normal.woff2` | 26992 | `6ba68b9927ad2a64` | **não** |
| `assets/img/anda.webp` | 423730 | `de749c7c808575cb` | sim |
| `assets/img/editor-card.jpg` | 18980 | `5a4bbab15306003b` | sim |
| `assets/img/erilea-card.jpg` | 39360 | `564f7d05d2b6c9c7` | sim |
| `assets/img/erilea-parado.jpg` | 134040 | `14d6a98374c9d616` | sim |
| `assets/img/erilea-video.webp` | 1199758 | `3f7069474bf7688e` | sim |
| `assets/img/favicon.svg` | 349 | `80f654effeef8991` | **não** |
| `assets/img/howler-card.webp` | 47414 | `9610a2b30f6ed3f3` | sim |
| `assets/img/howler-parado.jpg` | 66149 | `38a8a2119af9fca8` | sim |
| `assets/img/howler-video.webp` | 602670 | `6907ae5a4951ea72` | sim |
| `assets/img/mes-certo-card.jpg` | 86567 | `0f356057e813ce46` | sim |
| `assets/img/mes-certo-parado.jpg` | 129031 | `690dcd03da48c84f` | sim |
| `assets/img/mes-certo-video.webp` | 1500684 | `d109ad74b99919bb` | sim |
| `assets/img/og-image.png` | 554359 | `6fc8b358b9c198ac` | sim |
| `assets/img/projects/browser-editor-desktop.gif` | 985109 | `67ffffa4784be190` | **não** |
| `assets/img/projects/mes-certo-desktop.gif` | 4493245 | `455c2e758dcefb43` | **não** |
| `assets/img/projects/mes-certo-mobile.gif` | 3106855 | `2d8a6e5fc7e7b935` | **não** |
| `assets/img/raabe.webp` | 241844 | `2f5f0a5ee6c88301` | sim |
| `assets/img/senta-a.webp` | 86168 | `4303266d867872f5` | sim |
| `assets/img/senta-b.webp` | 84794 | `795ae39eabea6a4c` | sim |
| `assets/img/vitrine/rota-aberta.jpg` | 82442 | `7f7f6fafcb815bb8` | **não** |
| `assets/js/analytics.js` | 214 | `64fe967a7ec99134` | sim |
| `assets/js/base.js` | 1799 | `c2e6cf3d695a2455` | sim |
| `assets/js/portfolio.js` | 41145 | `4b58cfa5e506b9e8` | sim |
| `assets/js/preact.license.txt` | 1087 | `1fe6958409c8c257` | licença |
| `assets/js/preact.min.js` | 11322 | `25aa00978fef96e4` | sim |
| `css/styles.css` | 10211 | `cf818bbbdda717c3` | **não** |
| `css/vitrine.css` | 4044 | `6cb1ff141d56a47c` | **não** |
| `index.html` | 220618 | `e8f55e91d5fda193` | sim |
| `js/content/en.js` | 10451 | `a77a19fb71b1ef97` | **não** |
| `js/content/pt.js` | 10700 | `224e210cee90f58b` | **não** |
| `js/main.js` | 4546 | `fd4766c8f0ba0ae5` | **não** |
| `js/render.js` | 2760 | `e39166f7a8b549fa` | **não** |
| `js/vitrine.js` | 9621 | `05266b4f27394d45` | **não** |
| `netlify.toml` | 990 | `16624bb3341b900c` | infraestrutura |
| `robots.txt` | 73 | `15a226011ea14235` | infraestrutura |
| `sitemap.xml` | 163 | `1161738cf5049349` | infraestrutura |
