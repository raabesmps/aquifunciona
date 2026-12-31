# Publicação e rollback

Nada daqui é executado sem homologação final e autorização expressa. O repositório não está ligado a nenhum serviço que publique sozinho: não há webhook, deployment do GitHub nem projeto na Vercel, e o site atual no Netlify recebe upload manual.

## O que está no ar

- O ZIP descrito em [`legado/INVENTARIO.md`](legado/INVENTARIO.md), conferido de novo em 31/12/2026: os assets são idênticos e a página só difere pelo que a borda injeta (ofuscação de e-mail, desafio JavaScript e beacon do Cloudflare, script do Netlify).
- `aquifunciona.dev.br` responde 301 para `www`. O site novo declara o domínio **sem** `www` como canônico.

## Antes dos merges

- [ ] No painel do Netlify, travar o deploy publicado (parar a publicação automática) e dar um nome a ele.
- [ ] Guardar o ZIP fora da pasta de downloads e conferir o SHA-256 com o do inventário.

## Sequência de merges

Os PRs são empilhados. Merge com commit, sem squash e sem rebase, nesta ordem: #15, #16, #17, #19, #21, #22 e o da R6.1.

A proteção de `main` exige branch atualizada e CI verde. Então, depois de cada merge, no PR seguinte:

```bash
gh pr edit <n> --base main
gh pr update-branch <n>
gh pr checks <n> --watch
gh pr merge <n> --merge
```

Cada atualização roda o CI de novo (cerca de 10 minutos). Não apague os branches até o fim da homologação.

Se algum merge falhar ou o CI ficar vermelho, pare: nada foi publicado, e a produção continua como está.

## Publicação

Só depois de todos os merges, com `main` verde.

- [ ] Cloudflare: desligar **Email Address Obfuscation**, **JavaScript Detections / Bot Fight Mode** e a injeção automática do **Web Analytics**. A CSP do site novo bloqueia esses scripts, e a ofuscação reescreve o e-mail que o botão de copiar usa.
- [ ] Netlify: definir `aquifunciona.dev.br` (sem `www`) como domínio principal, para o `www` redirecionar para ele. Conferir no Cloudflare se não há regra no sentido contrário.
- [ ] Netlify: confirmar que o deploy atual segue travado e então ligar o repositório, branch `main` (build e pasta vêm do `netlify.toml`).
- [ ] Conferir o build e a prévia do deploy gerado, ainda sem publicar. O build pede Node 26.
- [ ] Publicar esse deploy manualmente.

## Depois de publicar

- [ ] `node scripts/pos-deploy.mjs https://aquifunciona.dev.br` termina com "Tudo certo".
- [ ] Console do navegador sem erro de CSP, em PT e EN.
- [ ] Copiar o e-mail, abrir os dois currículos e o LinkedIn, num computador e num celular.
- [ ] Prévia de compartilhamento das duas páginas no [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/) (ele também limpa o cache antigo).
- [ ] Os subdomínios dos projetos, listados no inventário, seguem respondendo 200.
- [ ] Só então voltar a permitir publicação automática, se for essa a decisão.

## Rollback

1. No Netlify, em **Deploys**, escolher o deploy nomeado antes dos merges e publicar. Mantenha a publicação travada.
2. Se o painel não tiver mais esse deploy, enviar o ZIP guardado por upload manual.
3. Voltar o domínio principal para `www`, como estava, se ele tiver sido trocado. O site antigo não depende das opções do Cloudflare desligadas acima.
4. Rodar o Post Inspector de novo, se a prévia já tiver sido atualizada.

O código em `main` não precisa ser revertido para o rollback: a publicação é independente do repositório.

## Manutenção com data

- Em fevereiro de 2027 a graduação começa: atualizar `src/content/education.ts`.
