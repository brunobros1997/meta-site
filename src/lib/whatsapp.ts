import { siteConfig } from "@/config/site";

export const PROJECT = "Projeto de armazenagem";

/**
 * Mensagem que chega no WhatsApp. `details` são as respostas das perguntas rápidas, uma por linha.
 */
export function productMessage(product?: string, details: string[] = []) {
  const greeting = `Olá! Vi o site da ${siteConfig.name} e quero`;
  let request = "um orçamento";
  if (product === PROJECT) request = "um projeto de armazenagem para o meu galpão";
  else if (product) request += ` de ${product}`;
  return [`${greeting} ${request}.`, ...details].join("\n");
}

export function segmentMessage(segment: string) {
  return `Olá! Vi o site da ${siteConfig.name} e quero falar sobre armazenagem para o segmento: ${segment}.`;
}

/** Monta o link wa.me. Retorna null quando o número está vazio. */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string | null {
  const digits = phoneNumber.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}
