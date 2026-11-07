import { useState, type ReactNode } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ContactUnavailableDialog } from "./contact-unavailable-dialog";

type QuoteButtonProps = {
  children?: ReactNode;
  /** Produto citado na mensagem pré-preenchida do WhatsApp. */
  product?: string;
  variant?: "industrial" | "industrialLink" | "industrialOutline";
  className?: string;
  icon?: "arrow" | "whatsapp";
};

/** Botão de orçamento: abre o WhatsApp comercial ou, se ainda não houver número, um aviso. */
export function QuoteButton({
  children = "SOLICITAR ORÇAMENTO",
  product,
  variant = "industrial",
  className = "",
  icon = "arrow",
}: QuoteButtonProps) {
  const [open, setOpen] = useState(false);
  const url = getWhatsAppUrl(product);
  const Icon = icon === "whatsapp" ? MessageCircle : ArrowUpRight;

  if (url) {
    return (
      <Button asChild variant={variant} className={className}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {children}
          <Icon aria-hidden="true" />
        </a>
      </Button>
    );
  }

  return (
    <>
      <Button variant={variant} className={className} onClick={() => setOpen(true)}>
        {children}
        <Icon aria-hidden="true" />
      </Button>
      <ContactUnavailableDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
