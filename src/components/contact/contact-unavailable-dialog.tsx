import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

/** Aviso exibido pelos botões de orçamento enquanto o WhatsApp comercial não estiver configurado. */
export function ContactUnavailableDialog({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="contact-dialog">
        <DialogHeader>
          <span className="eyebrow">CONTATO COM A OTIMIZA</span>
          <DialogTitle>WhatsApp em breve</DialogTitle>
          <DialogDescription>
            O número comercial ainda não foi disponibilizado. O atendimento pelo WhatsApp estará
            disponível assim que o contato oficial for confirmado.
          </DialogDescription>
        </DialogHeader>
        <Button variant="industrial" onClick={() => onOpenChange(false)}>
          ENTENDI
        </Button>
      </DialogContent>
    </Dialog>
  );
}
