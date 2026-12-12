# CLAUDE.md

Contexto para as sessões do Claude Code neste repositório (usadas pelo Antonio e pelo Bruno).

## O projeto

Landing page da **Otimiza Porta Pallet**, empresa de soluções de armazenagem: porta pallets, mini
porta pallets, mezaninos e projetos. O único objetivo do site é gerar pedidos de orçamento pelo
WhatsApp. Não há backend, banco de dados, formulário nem variáveis de ambiente.

Escreva tudo em **português do Brasil**: textos do site, commits, pull requests, comentários e
documentação.

## Stack

- React 19 + TypeScript
- TanStack Start (TanStack Router) em modo pré-renderizado, com Vite. O build gera HTML estático.
- Tailwind CSS 4 + CSS próprio em `src/styles`
- Componentes base no padrão shadcn/ui (Radix): só `Button` e `Dialog`, em `src/components/ui`
- Ícones `lucide-react`; fontes Manrope e Barlow Condensed via Fontsource
- Testes com Vitest + Testing Library (jsdom)
- Gerenciador de pacotes: **Bun**. Use sempre `bun`, nunca `npm install` (o lockfile é o
  `bun.lock` e o `npm install` quebra). O Antonio instala o Bun com `npm install -g bun` e não usa
  Dev Container nem Codespaces.

## Comandos

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # site estático em dist/client
bun run preview    # abre o resultado do build
bun run test       # testes (vitest run)
bun run lint       # ESLint + Prettier
bun run typecheck  # tsc --noEmit
bun run format     # formata tudo com Prettier
bun run check      # typecheck, lint, test e build, na ordem da CI
```

Rode `bun run check` antes de commitar.

## Onde fica cada coisa

| O quê                                                     | Onde                        |
| --------------------------------------------------------- | --------------------------- |
| Dados da empresa (WhatsApp, telefone, e-mail, CNPJ, URL)  | `src/config/site.ts`        |
| Textos, listas e imagens da página inicial                | `src/content/home.ts`       |
| Seções da página, uma por arquivo                         | `src/components/sections`   |
| Ordem das seções e SEO da página inicial                  | `src/routes/index.tsx`      |
| HTML base, metatags globais, 404 e erro                   | `src/routes/__root.tsx`     |
| Cabeçalho, rodapé, página de status                       | `src/components/layout`     |
| Botão de orçamento, botão flutuante, aviso sem WhatsApp   | `src/components/contact`    |
| Logo oficial                                              | `src/assets/brand/logo.svg` |
| Fotos                                                     | `src/assets/images`         |
| Cores, fontes e raios do tema                             | `src/styles/tokens.css`     |
| Link do WhatsApp, URLs de SEO, `cn`                       | `src/lib`                   |
| Testes                                                    | `src/test`                  |
| Arquivos copiados como estão (favicon, robots, .htaccess) | `public`                    |

`src/routeTree.gen.ts` é gerado pelo TanStack Router: não edite à mão.

Convenções:

- Texto novo vai em `src/content/home.ts`, não direto no componente (exceto o título da seção, que
  fica no componente com `SectionHeading`).
- Seção nova: crie `src/components/sections/<nome>.tsx`, dados em `src/content/home.ts` e adicione
  em `src/routes/index.tsx`.
- Página nova: arquivo em `src/routes` (ex.: `sobre.tsx` vira `/sobre`). Ela só é pré-renderizada
  se houver um link para ela no site.
- Imports com o alias `@/` (aponta para `src`).
- Prettier: 100 colunas, aspas duplas, ponto e vírgula, vírgula no fim.

## Dados que ainda faltam

O Bruno ainda não passou: **WhatsApp, telefone, e-mail, CNPJ, domínio, fotos reais e lista de
clientes**. Nunca invente esses dados nem coloque exemplos que pareçam reais. Campo vazio em
`src/config/site.ts` fica oculto no site; enquanto `whatsappNumber` estiver vazio, os botões de
orçamento abrem o aviso "WhatsApp em breve". As fotos atuais em `src/assets/images` são
provisórias. Com o domínio definido, preencha `url` para gerar `canonical`, `og:url` e `og:image`.

## Deploy

- `bun run build` gera `dist/client`, que é enviado para `public_html` da hospedagem compartilhada
  da Hostinger. `public/.htaccess` força HTTPS e configura cache.
- `.github/workflows/deploy.yml` faz o deploy por FTP a cada push na `main`, mas está **desligado**
  até alguém configurar a variável `HOSTINGER_DEPLOY=true` e os secrets `FTP_SERVER`,
  `FTP_USERNAME` e `FTP_PASSWORD`. Só o Bruno (dono do repositório) pode configurá-los. Até lá o
  deploy é manual.
- `.github/workflows/ci.yml` roda typecheck, lint, testes e build em todo push e pull request.

## Fluxo de trabalho

As regras completas estão no [CONTRIBUTING.md](CONTRIBUTING.md). O essencial:

- **Nunca faça push direto na `main`.** Uma branch por tarefa (`tipo/numero-da-issue-descricao`,
  ex.: `feat/12-secao-depoimentos`), um pull request para a `main`.
- Commits e títulos de pull request no formato `tipo: o que muda` (`feat`, `fix`, `chore`, `docs`,
  `refactor`, `style`, `test`).
- Descrição do pull request no modelo de `.github/pull_request_template.md`.
- **Nunca faça merge.** Quem aprova e faz o merge é o Antonio.
- Releases: tag `vX.Y.Z` na `main` + versão no `package.json`.

## Histórico

O site começou no Lovable, no repositório `antonioinaciodev/otimiza-solutions-hub` (já apagado; a
versão antiga está na tag `v0-lovable`). Foi refeito em `antonioinaciodev/otimiza-site` e, em
dezembro de 2026, mudou com todo o histórico para `brunobros1997/meta-site`, o repositório atual, do
Bruno (dono); o Antonio é colaborador. Este repositório não tem nenhuma dependência do Lovable; não
traga de volta pacotes `@lovable.dev`, `.lovable/` nem URLs `/__l5e/`.
