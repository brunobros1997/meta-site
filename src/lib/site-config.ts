/** Set the real commercial number here, including country and area codes (digits only). */
export const siteConfig = {
  whatsappNumber: "",
  phone: "",
  email: "",
  cnpj: "",
  commercialInfo: "",
  /** Names of companies already served. The "Clientes atendidos" section only appears when this list has entries. */
  clients: [] as string[],
};

export function getWhatsAppUrl(product?: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  const message = product
    ? `Olá! Conheci a Otimiza Porta Pallet pelo site e gostaria de solicitar um orçamento para ${product}.`
    : "Olá! Conheci a Otimiza Porta Pallet pelo site e gostaria de solicitar um orçamento. Preciso de informações sobre as soluções de armazenagem disponíveis.";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
