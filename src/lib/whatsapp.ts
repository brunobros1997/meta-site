import { siteConfig } from "@/config/site";

const GENERIC_MESSAGE =
  "Olá! Conheci a Otimiza Porta Pallet pelo site e gostaria de solicitar um orçamento. Preciso de informações sobre as soluções de armazenagem disponíveis.";

function productMessage(product: string) {
  return `Olá! Conheci a Otimiza Porta Pallet pelo site e gostaria de solicitar um orçamento para ${product}.`;
}

/** Monta o link wa.me para um número. Retorna null quando o número está vazio. */
export function buildWhatsAppUrl(phoneNumber: string, product?: string): string | null {
  const digits = phoneNumber.replace(/\D/g, "");
  if (!digits) return null;
  const message = product ? productMessage(product) : GENERIC_MESSAGE;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Link do WhatsApp comercial configurado em `siteConfig`. */
export function getWhatsAppUrl(product?: string): string | null {
  return buildWhatsAppUrl(siteConfig.whatsappNumber, product);
}
