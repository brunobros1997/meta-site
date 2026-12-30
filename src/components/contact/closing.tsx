import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./whatsapp-link";

type Props = { title: string; text: string; product?: string | undefined };

/** Faixa final das páginas, com o convite para o WhatsApp. */
export function Closing({ title, text, product }: Props) {
  return (
    <section className="sec sec-dark fecho">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div>
          <WhatsAppLink product={product}>Pedir orçamento no WhatsApp</WhatsAppLink>
          <small>{siteConfig.whatsappLabel}</small>
        </div>
      </div>
    </section>
  );
}
