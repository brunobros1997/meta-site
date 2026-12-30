# Meta Porta Pallet — site

Site da **Meta Porta Pallet** (antes Otimiza): porta pallets, mini porta pallets, mezaninos e projetos
de armazenagem. O objetivo do site é gerar pedidos de orçamento pelo WhatsApp.

O site é gerado como **HTML estático** e pode ser hospedado em qualquer servidor comum, como a
hospedagem compartilhada da Hostinger. Não há backend, banco de dados nem variáveis de ambiente.

## Tecnologias

| Para quê         | O quê                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| Interface        | [React 19](https://react.dev) + TypeScript                                                       |
| Rotas e build    | [TanStack Start](https://tanstack.com/start) em modo pré-renderizado + [Vite](https://vite.dev)  |
| Estilo           | [Tailwind CSS 4](https://tailwindcss.com) + CSS próprio em `src/styles`                          |
| Componentes base | `Dialog` no padrão [shadcn/ui](https://ui.shadcn.com) (Radix UI)                                 |
| Blog             | Artigos em Markdown, convertidos com [marked](https://marked.js.org)                             |
| Ícones           | [lucide-react](https://lucide.dev)                                                               |
| Fontes           | Manrope e Barlow Condensed via [Fontsource](https://fontsource.org) (servidas pelo próprio site) |
| Testes           | Vitest + Testing Library                                                                         |
| Gerenciador      | [Bun](https://bun.sh)                                                                            |

## Começando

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
├── config/site.ts          WhatsApp, e-mail, CNPJ, região, parceiros, domínio e códigos de anúncios
├── content/                textos e listas de cada página, fotos (images.ts) e menu (navigation.ts)
│   └── blog/               artigos do blog, um arquivo .md por artigo
├── routes/                 uma página por arquivo: início, porta-pallet, mini-porta-pallet,
│                           projetos, blog (lista) e blog.$slug (artigo)
├── components/
│   ├── layout/             estrutura comum: cabeçalho, rodapé, seção, foto, aviso de cookies
│   ├── sections/           seções das páginas (abertura, obras, galeria, mezanino, segmentos, dúvidas…)
│   ├── interactive/        simulador de níveis, comparação de layouts e pedidos rápidos
│   ├── contact/            link do WhatsApp e faixa final das páginas
│   ├── blog/               cartão de artigo
│   └── ui/                 Dialog (Radix)
├── lib/                    WhatsApp, SEO, rastreamento e leitura do blog
├── styles/                 tokens.css (cores e fontes), base.css e site.css
├── assets/                 fotos (images), desenhos técnicos (drawings) e logo (brand)
└── test/                   testes
public/                     copiados como estão: .htaccess, 404, robots, favicon, compartilhar.jpg
```

## Publicar um artigo no blog

Crie um arquivo em `src/content/blog`, ex.: `como-calcular-corredor.md`. O nome do arquivo vira o
endereço: `/blog/como-calcular-corredor/`. Use letras minúsculas, sem acento e com hífens.

```md
---
titulo: Como calcular a largura do corredor
resumo: Uma frase que aparece na lista do blog e no Google.
categoria: Planejamento
data: 2027-01-15
capa: porta-pallet-corredor
produto: porta-pallet
---

Primeiro parágrafo.

## Um subtítulo

Outro parágrafo, com **negrito** e [link](/porta-pallet/).

- item de lista
```

- `capa`: nome de uma foto de `src/content/images.ts` ou o endereço de um arquivo novo em
  `public/blog`, ex.: `/blog/corredor.jpg` (até 1200 px de largura).
- `produto`: `porta-pallet` ou `mini-porta-pallet`. Define a chamada no fim do artigo.
- Se faltar um campo, o build para e diz qual é.

O artigo entra no site no próximo deploy.

## Tarefas comuns

**Trocar WhatsApp, e-mail, CNPJ ou região.** Edite `src/config/site.ts`. Campo vazio fica oculto.

**Ligar Google Analytics, Google Ads ou Meta Pixel.** Preencha `trackingConfig` em
`src/config/site.ts`. Com algum código preenchido, o aviso de cookies aparece sozinho. As tags do Google
carregam em toda visita com o consentimento negado (Consent Mode v2) e passam a gravar cookies só depois
do aceite; o Meta Pixel só carrega depois do aceite. Cada clique em um link de WhatsApp envia uma
conversão ao Google Ads. Eventos: `page_view` e `whatsapp_click` (o contato, contado como
conversão), os dois com a página e as UTMs do anúncio.

**Mostrar parceiros no rodapé.** Coloque os logos em `public/parceiros` e preencha `partners`.

**Adicionar uma foto.** Salve `nome.webp` (até 1200 px) e `nome-p.webp` (640 px) em
`src/assets/images` e registre as medidas em `src/content/images.ts`. Foto de abertura de página pode ter
também `nome-abertura.webp` (828 × 552 px, deitada), que é a versão usada no celular.

**Criar uma página de produto.** Copie `src/routes/mini-porta-pallet.tsx` e
`src/content/mini-porta-pallet.ts`, ajuste os textos e inclua a página em
`src/content/navigation.ts`. O sitemap é atualizado no build.

**Mudar cores ou fontes.** Edite `src/styles/tokens.css`.

## Deploy na Hostinger

O build gera uma pasta `dist/client` com tudo o que o site precisa. Basta enviar o **conteúdo**
dessa pasta para `public_html` do domínio.

### Manual

1. `bun run build`
2. No hPanel, abra o Gerenciador de Arquivos do domínio e envie o conteúdo de `dist/client` para
   `public_html` (ou use um cliente FTP como o FileZilla).

**Não apague a pasta do sistema de orçamentos** (`app.metaportapallet.com.br`) se ela estiver dentro
de `public_html`.

### Automático (GitHub Actions)

O workflow `.github/workflows/deploy.yml` faz o build e envia por FTP a cada push na `main`. Para
ativar, em **Settings → Secrets and variables → Actions** do repositório (só o dono, o Bruno, tem
acesso a essa tela):

- **Secrets:** `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (dados de uma conta FTP do hPanel)
- **Variables:** `HOSTINGER_DEPLOY` = `true` e, se necessário, `FTP_SERVER_DIR` (padrão
  `public_html/`)

O `public/.htaccess` força HTTPS, leva o endereço sem `www` para o oficial e mostra a página 404. O
cache longo fica só em `public/assets/.htaccess`, para não afetar o sistema em subpasta. Lembre de
ativar o SSL gratuito do domínio no hPanel.

`public/sw.js` limpa o cache do sistema de orçamentos no navegador de quem o usou em
`www.metaportapallet.com.br`. Pode ser apagado depois de alguns meses.

## Qualidade

A CI (`.github/workflows/ci.yml`) roda tipos, lint, testes e build em todo push e pull request.
Antes de abrir um PR, rode `bun run check`. As regras de branch, commit e pull request estão no
[CONTRIBUTING.md](CONTRIBUTING.md).

## Histórico

O projeto começou no Lovable, no repositório `antonioinaciodev/otimiza-solutions-hub` (já
apagado). A versão do Lovable está guardada na tag `v0-lovable`. Depois o código foi refeito sem
nenhuma dependência do Lovable em `antonioinaciodev/otimiza-site` e, em dezembro de 2026, mudou para
este repositório, `brunobros1997/meta-site`, com todo o histórico de commits.
