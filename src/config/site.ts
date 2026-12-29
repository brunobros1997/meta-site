/**
 * Dados da empresa usados em todo o site.
 * Campo vazio fica oculto na página (nada é inventado).
 */

export type Partner = {
  name: string;
  /** Arquivo em `public/parceiros`, ex.: "/parceiros/empresa.svg". */
  logo: string;
  url?: string;
};

export const siteConfig = {
  name: "Meta Porta Pallet",
  /** Endereço público do site, sem barra no final. Usado em SEO, sitemap e compartilhamento. */
  url: "https://www.metaportapallet.com.br",
  /** Número do WhatsApp com DDI e DDD, só dígitos. Vazio esconde os botões de WhatsApp. */
  whatsappNumber: "5562993294009",
  /** O mesmo número, do jeito que aparece no rodapé. */
  whatsappLabel: "(62) 99329-4009",
  email: "metaportapallet@gmail.com",
  cnpj: "",
  /** Cidade e região atendida, ex.: "Cidade/UF e região". */
  region: "",
  /** A faixa "Nossos parceiros" só aparece quando houver itens aqui. */
  partners: [] as Partner[],
};

/**
 * Códigos de medição e anúncios. Com tudo vazio, nenhum script é carregado e o aviso de cookies não
 * aparece. Se usar o Tag Manager, preencha só `gtmId` e configure os outros dentro dele.
 */
export const trackingConfig = {
  /** Google Tag Manager, ex.: GTM-XXXXXXX */
  gtmId: "",
  /** Google Analytics 4, ex.: G-XXXXXXXXXX */
  ga4Id: "",
  /** Google Ads: ID da conversão (AW-...) e rótulo da conversão. */
  adsId: "AW-18661061163",
  adsLabel: "ReaBCM7QptcdEKvkpMJF",
  /** Meta Pixel (só números) */
  metaPixelId: "",
};
