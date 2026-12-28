import { siteConfig } from "@/config/site";

/** Opção do formulário para quem ainda não escolheu o produto. */
export const UNDECIDED = "Ainda não sei";

export const quoteProducts = [
  "Porta Pallet",
  "Mini Porta Pallet",
  "Mezanino",
  "Projeto de armazenagem",
  UNDECIDED,
];

export function productMessage(product?: string) {
  const subject = product && product !== UNDECIDED ? ` de ${product}` : "";
  return `Olá! Vi o site da ${siteConfig.name} e quero um orçamento${subject}.`;
}

export function segmentMessage(segment: string) {
  return `Olá! Vi o site da ${siteConfig.name} e quero falar sobre armazenagem para o segmento: ${segment}.`;
}

export type QuoteRequest = {
  name: string;
  phone: string;
  city: string;
  product: string;
  details: string;
};

export function quoteMessage({ name, phone, city, product, details }: QuoteRequest) {
  const lines = [
    "Olá! Quero um orçamento.",
    `Nome: ${name.trim()}`,
    `WhatsApp: ${phone.trim()}`,
    `Cidade: ${city.trim()}`,
    `Produto: ${product}`,
  ];
  if (details.trim()) lines.push(`Detalhes: ${details.trim()}`);
  return lines.join("\n");
}

/** Monta o link wa.me. Retorna null quando o número está vazio. */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string | null {
  const digits = phoneNumber.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}
