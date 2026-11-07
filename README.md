# Otimiza Porta Pallet — site

Landing page da **Otimiza Porta Pallet**: porta pallets, mini porta pallets, mezaninos e soluções de
armazenagem. O objetivo do site é gerar pedidos de orçamento pelo WhatsApp.

O site é gerado como **HTML estático** e pode ser hospedado em qualquer servidor comum, como a
hospedagem compartilhada da Hostinger. Não há backend, banco de dados nem variáveis de ambiente.

## Tecnologias

| Para quê         | O quê                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| Interface        | [React 19](https://react.dev) + TypeScript                                                       |
| Rotas e build    | [TanStack Start](https://tanstack.com/start) em modo pré-renderizado + [Vite](https://vite.dev)  |
| Estilo           | [Tailwind CSS 4](https://tailwindcss.com) + CSS próprio em `src/styles`                          |
| Componentes base | `Button` e `Dialog` no padrão [shadcn/ui](https://ui.shadcn.com) (Radix UI)                      |
| Ícones           | [lucide-react](https://lucide.dev)                                                               |
| Fontes           | Manrope e Barlow Condensed via [Fontsource](https://fontsource.org) (servidas pelo próprio site) |
| Testes           | Vitest + Testing Library                                                                         |
| Gerenciador      | [Bun](https://bun.sh)                                                                            |

## Começando

### Sem instalar nada na máquina (Dev Container)

O repositório tem uma configuração em `.devcontainer/` que roda o projeto dentro de um container
com Node e Bun prontos:

- **No navegador:** no GitHub, clique em **Code → Codespaces → Create codespace on main**.
- **No VS Code local:** com o Docker rodando e a extensão _Dev Containers_, abra a pasta e
  escolha **Reopen in Container**.

Quando o container terminar de preparar, rode `bun run dev` no terminal. O VS Code redireciona a
porta 5173 e abre o site.

### Na própria máquina

Instale o [Bun](https://bun.sh) e rode:

```sh
bun install
bun run dev        # http://localhost:5173
```

| Comando             | O que faz                                                 |
| ------------------- | --------------------------------------------------------- |
| `bun run dev`       | Servidor de desenvolvimento com recarregamento automático |
| `bun run build`     | Gera o site estático em `dist/client`                     |
| `bun run preview`   | Abre localmente o resultado do build                      |
| `bun run test`      | Roda os testes                                            |
| `bun run lint`      | Verifica o código (ESLint + Prettier)                     |
| `bun run format`    | Formata todos os arquivos                                 |
| `bun run typecheck` | Verifica os tipos do TypeScript                           |
| `bun run check`     | Tudo acima, na ordem em que a CI roda                     |

## Estrutura

```
src/
├── config/site.ts          dados da empresa: WhatsApp, telefone, e-mail, CNPJ, clientes, URL do site
├── content/home.ts         textos, listas e imagens da página inicial
├── routes/
│   ├── __root.tsx          HTML base, metatags globais, páginas 404 e de erro
│   └── index.tsx           página inicial: só monta as seções na ordem
├── components/
│   ├── sections/           uma seção da página por arquivo (hero, soluções, projetos…)
│   ├── layout/             cabeçalho, rodapé e página de status (404/erro)
│   ├── contact/            botão de orçamento, botão flutuante e aviso de WhatsApp
│   ├── brand/              logo
│   └── ui/                 componentes base (Button, Dialog)
├── lib/                    funções utilitárias (link do WhatsApp, URLs de SEO, cn)
├── styles/
│   ├── tokens.css          fontes, cores e raios do tema (identidade visual)
│   ├── base.css            estilos globais de HTML
│   └── site.css            estilos das seções e componentes
├── assets/
│   ├── images/             fotos usadas na página
│   └── brand/              logo oficial (ver abaixo)
├── test/                   testes
└── routeTree.gen.ts        gerado automaticamente pelo TanStack Router (não editar)
public/                     arquivos copiados como estão: favicon, robots.txt, .htaccess
```

## Tarefas comuns

**Configurar WhatsApp, telefone, e-mail e CNPJ.** Edite `src/config/site.ts`. Campos vazios ficam
ocultos no site. Enquanto `whatsappNumber` estiver vazio, os botões de orçamento mostram o aviso
"WhatsApp em breve".

**Adicionar o logo oficial.** Coloque o arquivo em `src/assets/brand/logo.svg` (ou `logo.png` /
`logo.webp`). O cabeçalho e o rodapé passam a usá-lo automaticamente; sem o arquivo, aparece o
símbolo + nome em texto.

**Trocar fotos.** Substitua os arquivos em `src/assets/images` mantendo o nome, ou adicione novos e
atualize os imports em `src/content/home.ts`. Prefira imagens com no máximo ~1920 px de largura e
em WebP ou JPG comprimido.

**Editar textos e produtos.** Os textos das listas (produtos, diferenciais, etapas) ficam em
`src/content/home.ts`. Os títulos de cada seção ficam no componente da seção em
`src/components/sections`.

**Mostrar clientes atendidos.** Preencha `clients` em `src/config/site.ts`. A seção aparece sozinha.

**Criar uma seção nova.** Crie `src/components/sections/minha-secao.tsx`, use `SectionHeading`
para o título, coloque os dados em `src/content/home.ts` e adicione o componente em
`src/routes/index.tsx` na posição desejada.

**Criar uma página nova.** Crie um arquivo em `src/routes` (ex.: `src/routes/sobre.tsx` vira
`/sobre`). Ela é pré-renderizada no build se houver um link para ela no site.

**Mudar cores ou fontes.** Edite `src/styles/tokens.css`.

## Deploy na Hostinger

O build gera uma pasta `dist/client` com tudo o que o site precisa. Basta enviar o **conteúdo**
dessa pasta para `public_html` do domínio.

### Manual

1. `bun run build`
2. No hPanel, abra o Gerenciador de Arquivos do domínio e envie o conteúdo de `dist/client` para
   `public_html` (ou use um cliente FTP como o FileZilla).

### Automático (GitHub Actions)

O workflow `.github/workflows/deploy.yml` faz o build e envia por FTP a cada push na `main`. Para
ativar, em **Settings → Secrets and variables → Actions** do repositório:

- **Secrets:** `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (dados de uma conta FTP do hPanel)
- **Variables:** `HOSTINGER_DEPLOY` = `true` e, se necessário, `FTP_SERVER_DIR` (padrão
  `public_html/`)

O arquivo `public/.htaccess` força HTTPS e configura cache para os arquivos estáticos. Lembre de
ativar o SSL gratuito do domínio no hPanel.

Depois de definir o domínio, preencha `url` em `src/config/site.ts` para gerar as tags de SEO com
endereço absoluto (`canonical`, `og:url`, `og:image`).

## Qualidade

A CI (`.github/workflows/ci.yml`) roda tipos, lint, testes e build em todo push e pull request.
Antes de abrir um PR, rode `bun run check`.

## Histórico

O projeto começou no Lovable, no repositório
[otimiza-solutions-hub](https://github.com/antonioinaciodev/otimiza-solutions-hub), que fica como
backup. Este repositório é a versão independente, sem nenhuma dependência do Lovable.
