# Publicação e rollback

Nada daqui é executado sem homologação final e autorização expressa. O repositório não está ligado a nenhum serviço que publique sozinho: não há webhook, deployment do GitHub nem projeto na Vercel, e o site atual no Netlify recebe upload manual.

## O que está no ar

O ZIP descrito em [`legado/INVENTARIO.md`](legado/INVENTARIO.md), conferido de novo em 31/12/2026: os assets são idênticos e a página só difere pelo que a borda injeta (ofuscação de e-mail, desafio JavaScript e beacon do Cloudflare, script do Netlify).

## Estado atual e desejado

Observado de fora em 31/12/2026 (DNS público e cabeçalhos). Os painéis do Netlify e do Cloudflare não foram abertos: confirme e anote cada valor atual **antes** de mudar.

| Item | Hoje | Desejado | Como se sabe |
|---|---|---|---|
| DNS | Nameservers do Cloudflare; apex e `www` passam pelo proxy | Sem mudança | observado |
| Domínio principal no Netlify | `www` (o apex responde 301 para `www`) | apex (ver a decisão abaixo) | inferido dos cabeçalhos |
| Publicação no Netlify | Upload manual | Repositório ligado, branch `main`, publicação travada até a conferência | inventário |
| Ofuscação de e-mail (Cloudflare) | Ligada | Desligada nos dois hosts do portfólio | observado no HTML |
| JavaScript Detections (Cloudflare) | Script injetado | Sem injeção | observado no HTML |
| Web Analytics (Cloudflare) | Beacon injetado | Sem injeção | observado no HTML |
| CSP e HSTS | CSP antiga, HSTS de 1 ano | CSP do `netlify.toml`, HSTS igual | observado |

### Decisão antes de mexer no domínio

A [documentação da Netlify](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) recomenda, com DNS externo, o `www` como domínio principal. O canônico homologado é o apex.

- **Manter o apex:** trocar o domínio principal no Netlify. O Cloudflare resolve o apex por CNAME flattening. Exige mudança no painel e, no rollback, desfazê-la.
- **Mudar o canônico para `www` (recomendado):** mudança pequena no código, nenhuma no domínio, e o rollback fica mais simples. Contraria a decisão anterior.

## Sequência de merges

Os PRs são empilhados. Merge com commit, sem squash e sem rebase, nesta ordem: #15, #16, #17, #19, #21, #22 e #23.

A proteção de `main` exige branch atualizada e CI verde. Então, depois de cada merge, no PR seguinte:

```bash
gh pr edit <n> --base main
gh pr update-branch <n>
gh pr checks <n> --watch
gh pr merge <n> --merge
```

Cada atualização roda o CI de novo (cerca de 10 minutos). Não apague os branches até o fim da homologação.

Se algum merge falhar ou o CI ficar vermelho, pare: nada foi publicado, e a produção continua como está.

## Ordem de execução

Só depois de autorização expressa. Cada passo tem o efeito e como desfazer.

| # | Onde e o quê | Efeito | Como desfazer |
|---|---|---|---|
| 1 | Netlify, **Deploys**: **Lock to stop auto publishing** no deploy atual e anotar qual é | Nada novo vai ao ar sozinho | Destravar |
| 2 | Conferir o backup do ZIP (SHA-256 do inventário) | Nenhum | Não se aplica |
| 3 | GitHub: merges na ordem da seção acima | Nada é publicado | Reverter no Git, se preciso; a produção não depende disso |
| 4 | Netlify, **Project configuration → Continuous deployment → Link repository**, branch `main` | Gera um build; travado, não publica. Passa a haver prévia por PR | Desligar o repositório |
| 5 | Netlify: abrir a prévia desse deploy e conferir. O build pede Node 26 | Nenhum no domínio | Não se aplica |
| 6 | Cloudflare: **Email Address Obfuscation** desligada por Configuration Rule nos hosts `aquifunciona.dev.br` e `www` | Só o portfólio muda | Apagar a regra |
| 7 | Cloudflare: desligar a injeção do **Web Analytics** (**Manage site**) | Para de contar visitas, inclusive no site antigo | Religar a injeção |
| 8 | Cloudflare: desligar o **Bot Fight Mode** (no plano gratuito, as JavaScript Detections não saem com ele ligado) | **Vale para a zona inteira, inclusive os subdomínios dos projetos**: menos proteção contra robôs | Religar |
| 9 | Netlify: domínio principal (conforme a decisão acima) | Um host passa a redirecionar para o outro; pode haver minutos de ajuste de certificado | Voltar para `www` |
| 10 | Netlify: **Publish deploy** no deploy conferido | O site novo vai ao ar | Rollback abaixo |

Os nomes dos menus mudam com o tempo; se algum não bater, pare e confira na documentação antes de clicar.

Se quiser manter o Bot Fight Mode, o custo é um erro de CSP no console por causa do script bloqueado, e o passo 8 sai da lista. O `pos-deploy.mjs` vai apontar a injeção.

## Depois de publicar

- [ ] `node scripts/pos-deploy.mjs https://aquifunciona.dev.br` termina com "Tudo certo".
- [ ] Console do navegador sem erro de CSP, em PT e EN.
- [ ] Copiar o e-mail, abrir os dois currículos e o LinkedIn, num computador e num celular.
- [ ] Prévia de compartilhamento das duas páginas no [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/) (ele também limpa o cache antigo).
- [ ] Os subdomínios dos projetos, listados no inventário, seguem respondendo 200.
- [ ] Só então voltar a permitir publicação automática, se for essa a decisão.

## Rollback

1. No Netlify, em **Deploys**, abrir o deploy anotado no passo 1 e clicar em **Publish deploy**. Manter travado.
2. Se o painel não tiver mais esse deploy, enviar o ZIP guardado por upload manual. Ele já traz o próprio `netlify.toml`, com os cabeçalhos antigos.
3. Voltar o domínio principal para `www`, se tiver sido trocado.
4. Se quiser o estado anterior do Cloudflare: religar Web Analytics e Bot Fight Mode e apagar a regra de ofuscação.
5. Rodar o Post Inspector de novo, se a prévia já tiver sido atualizada.
6. Conferir que a página antiga abre e que os dois currículos baixam.

O código em `main` não precisa ser revertido: a publicação é independente do repositório.

O ZIP foi extraído e aberto num servidor local em 31/12/2026, sem arquivo faltando nem erro de script. A restauração dentro do Netlify não foi ensaiada.

## Manutenção com data

- Em fevereiro de 2027 a graduação começa: atualizar `src/content/education.ts`.
