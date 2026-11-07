# Como contribuir

Vale para todo mundo que mexe no repositório: Antonio, Bruno e as sessões do Claude Code.

## Branches

O repositório tem uma branch fixa, a `main`. Ela é o site no ar: cada merge na `main` vira deploy
na Hostinger (quando o deploy automático estiver ligado, veja o [README](README.md#deploy-na-hostinger)).

Ninguém faz push direto na `main`. Uma tarefa, uma branch, um pull request para a `main`, sempre a
partir da `main` atualizada:

```bash
git checkout main
git pull
git checkout -b feat/12-secao-depoimentos
```

Nome: `tipo/numero-da-issue-descricao-curta`, em minúsculas, sem acento e com hífens. Exemplos:
`feat/12-secao-depoimentos`, `fix/15-menu-celular`, `chore/61-atualiza-dependencias`. Se a tarefa
não tem issue, fica só `tipo/descricao-curta` (ex.: `docs/guia-de-deploy`).

| Tipo       | Quando usar                                               |
| ---------- | --------------------------------------------------------- |
| `feat`     | Algo novo no site: seção, página, botão, conteúdo novo    |
| `fix`      | Correção de bug ou de texto errado                        |
| `chore`    | Configuração, dependências, CI, deploy                    |
| `docs`     | Só documentação (README, este arquivo, CLAUDE.md)         |
| `refactor` | Reorganiza código sem mudar o que aparece no site         |
| `style`    | Só visual: cores, espaçamentos, fontes, ajustes de layout |
| `test`     | Só testes                                                 |

## Commits

Mensagem curta, em português, com o tipo na frente e o verbo no presente:
`feat: cria a seção de depoimentos`, `fix: corrige o menu no celular`,
`chore: atualiza o Vite`. Um assunto por commit.

## Pull requests

- **Base:** `main`.
- **Título:** no mesmo formato do commit, `tipo: o que muda`. Exemplo:
  `feat: seção de depoimentos dos clientes`. Ele vira a mensagem do commit na `main` e a linha do
  histórico de versões, então escreva pensando em quem vai ler depois.
- **Descrição:** siga o modelo que o GitHub abre (`.github/pull_request_template.md`): o que mudou,
  por quê, como conferir e `Closes #N` quando houver issue, para ela fechar no merge. Se muda algo
  visível, coloque um print antes/depois.
- Um pull request por assunto. Se ficou grande, divida.
- Antes de abrir, rode `bun run check` (tipos, lint, testes e build, na mesma ordem da CI).
- Mantenha como **rascunho** (draft) enquanto não estiver pronto para revisão.

### Revisão e merge

- **Quem aprova e faz o merge é o Antonio.** Ninguém (nem o Claude) faz merge do próprio pull
  request ou de qualquer outro sem a aprovação dele.
- Merge só com a CI verde e as conversas da revisão resolvidas.
- Use **Squash and merge**, mantendo o título do pull request como mensagem (o GitHub adiciona o
  `(#N)` no fim). Depois do merge, apague a branch.

## Releases

Quando um conjunto de mudanças que vale anunciar estiver na `main` e conferido no site:

1. Abra um pull request `chore: release vX.Y.Z` que atualiza a `version` do `package.json`.
2. Depois do merge, crie a tag e a release `vX.Y.Z` no GitHub a partir da `main`, com a lista dos
   pull requests que entraram (o botão **Generate release notes** ajuda).
3. Confira o site publicado.

Versão: `X` muda com uma reformulação grande do site, `Y` com algo novo (seção, página), `Z` só
com correções.

## Deploy

O deploy acontece sozinho a cada merge na `main`, pelo workflow `.github/workflows/deploy.yml`.
Enquanto as credenciais de FTP da Hostinger não forem configuradas, ele fica desligado e o deploy é
manual (`bun run build` e enviar o conteúdo de `dist/client` para `public_html`). O passo a passo
está no [README](README.md#deploy-na-hostinger).

## Segredos e dados

- Senhas, usuários de FTP e chaves ficam só nos **Secrets** do GitHub. Nunca em código, commit,
  issue ou pull request.
- Não invente dados da empresa (telefone, CNPJ, clientes, números). Campo sem a informação oficial
  fica vazio em `src/config/site.ts` e some do site.
