# CLAUDE.md

Contexto para as sessões do Claude Code neste repositório (usadas pelo Antonio e pelo Bruno).

## O projeto

Site da **Meta Porta Pallet** (antes Otimiza Porta Pallet), empresa de soluções de armazenagem: porta
pallets, mini porta pallets, mezaninos e projetos. O objetivo do site é gerar pedidos de orçamento
pelo WhatsApp. Não há backend, banco de dados nem variáveis de ambiente: não há formulário, e
todo contato é um link que abre o WhatsApp com a mensagem pronta (`src/lib/whatsapp.ts`).

Escreva tudo em **português do Brasil**: textos do site, commits, pull requests, comentários e
documentação.

## Stack

- React 19 + TypeScript
- TanStack Start (TanStack Router) em modo pré-renderizado, com Vite. O build gera HTML estático.
- Tailwind CSS 4 + CSS próprio em `src/styles`
- Componente base no padrão shadcn/ui (Radix): só `Dialog`, em `src/components/ui`
- Blog em Markdown (`src/content/blog`), convertido com `marked`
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

| O quê                                                      | Onde                                                           |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| Dados da empresa, domínio, parceiros e códigos de anúncios | `src/config/site.ts`                                           |
| Textos de cada página, segmentos e menu                    | `src/content`                                                  |
| Artigos do blog (como publicar: README)                    | `src/content/blog`                                             |
| Lista de fotos e medidas                                   | `src/content/images.ts`                                        |
| Páginas e SEO de cada uma                                  | `src/routes`                                                   |
| Cabeçalho, rodapé, seção, foto, aviso de cookies           | `src/components/layout`                                        |
| Seções das páginas                                         | `src/components/sections`                                      |
| Simuladores e pedidos rápidos                              | `src/components/interactive`                                   |
| Link do WhatsApp e faixa final das páginas                 | `src/components/contact`                                       |
| Desenhos técnicos da página Projetos (SVG embutido)        | `src/assets/drawings`                                          |
| Logo (rodapé) e versão para o cabeçalho                    | `src/assets/brand`                                             |
| Cores, fontes e raios do tema                              | `src/styles/tokens.css`                                        |
| Visual (cinza-aço, painéis, balão) e animações             | `src/styles/visual.css`, `movimento.css` e `src/lib/motion.ts` |
| WhatsApp, SEO, rastreamento, blog                          | `src/lib`                                                      |
| Testes                                                     | `src/test`                                                     |
| Copiados como estão (.htaccess, 404, robots, favicon)      | `public`                                                       |

`src/routeTree.gen.ts` é gerado pelo TanStack Router: não edite à mão.

Convenções:

- Listas e perguntas ficam em `src/content/<página>.ts`; títulos e chamadas, na página ou na seção.
- Links internos sempre com barra no final (`/porta-pallet/`), como o servidor entrega.
- Página nova: arquivo em `src/routes` e item em `src/content/navigation.ts`. Ela só é
  pré-renderizada se houver um link para ela no site.
- Primeiro o celular: confira em 360 px antes do computador.
- Imports com o alias `@/` (aponta para `src`).
- Prettier: 100 colunas, aspas duplas, ponto e vírgula, vírgula no fim.

## Dados que ainda faltam

O Bruno ainda não passou: **CNPJ e razão social, parceiros, códigos do Google Analytics e do Meta Pixel
(o do Google Ads já está em uso) e foto real de mezanino**. Nunca invente esses dados nem coloque
exemplos que pareçam reais. Campo vazio em `src/config/site.ts` fica oculto. O WhatsApp atual é
provisório.

As medidas do balão de cada produto (`src/content/specs.ts`) e as cidades atendidas foram informadas por
ele em 29/12/2026, assim como a origem das estruturas: novas e direto da fábrica.

A política de privacidade (`src/routes/politica-de-privacidade.tsx`) descreve o que o site faz. Ao mudar
medição, cookies ou formas de contato, atualize o texto e a data.

As fotos de porta pallet e mini são de obras do Bruno, com uso autorizado (informado por ele em
27/12/2026). As imagens do mezanino são ilustrativas e devem manter esse aviso. Os
desenhos da página Projetos usam medidas de exemplo, também avisadas na página. As fotos de obras e
das galerias não levam legenda, a pedido do Bruno: a descrição vai só no `alt`.

## Deploy

- `bun run build` gera `dist/client`, que é enviado para `public_html` da hospedagem compartilhada
  da Hostinger. O sistema de orçamentos fica em `app.metaportapallet.com.br`: não apague a pasta dele
  nem crie regras no `public/.htaccess` que possam afetá-la.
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
