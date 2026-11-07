/**
 * Dados da empresa usados em todo o site.
 * Preencha os campos vazios assim que as informações oficiais estiverem disponíveis.
 * Campos vazios são simplesmente ocultados na página (nada é inventado).
 */
export const siteConfig = {
  name: "Otimiza Porta Pallet",
  /** Endereço público do site, sem barra no final (ex.: "https://otimizaportapallet.com.br"). Usado em SEO. */
  url: "",
  /** Número comercial do WhatsApp, com DDI e DDD, ex.: "5586999999999". */
  whatsappNumber: "",
  phone: "",
  email: "",
  cnpj: "",
  commercialInfo: "",
  /** Empresas já atendidas. A seção "Clientes atendidos" só aparece quando houver nomes aqui. */
  clients: [] as string[],
};

export type SiteConfig = typeof siteConfig;
