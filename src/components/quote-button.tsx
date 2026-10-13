import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getWhatsAppUrl } from "@/lib/site-config";

export function ContactUnavailableDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="contact-dialog">
        <DialogHeader>
          <span className="eyebrow">CONTATO COM A OTIMIZA</span>
          <DialogTitle>WhatsApp em breve</DialogTitle>
          <DialogDescription>O número comercial ainda não foi disponibilizado. O atendimento pelo WhatsApp estará disponível assim que o contato oficial for confirmado.</DialogDescription>
        </DialogHeader>
        <Button variant="industrial" onClick={() => onOpenChange(false)}>ENTENDI</Button>
      </DialogContent>
    </Dialog>
  );
}

export function QuoteButton({ children = "SOLICITAR ORÇAMENTO", product, variant = "industrial", className = "", icon = "arrow" }: {
  children?: React.ReactNode;
  product?: string;
  variant?: "industrial" | "industrialLink" | "industrialOutline";
  className?: string;
  icon?: "arrow" | "whatsapp";
}) {
  const [open, setOpen] = useState(false);
  const url = getWhatsAppUrl(product);
  const Icon = icon === "whatsapp" ? MessageCircle : ArrowUpRight;
  return <>
    {url ? <Button asChild variant={variant} className={className}><a href={url} target="_blank" rel="noopener noreferrer">{children}<Icon aria-hidden="true" /></a></Button>
      : <Button variant={variant} className={className} onClick={() => setOpen(true)}>{children}<Icon aria-hidden="true" /></Button>}
    <ContactUnavailableDialog open={open} onOpenChange={setOpen} />
  </>;
}
