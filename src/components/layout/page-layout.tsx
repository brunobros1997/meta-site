import type { ReactNode } from "react";

import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type Props = {
  children: ReactNode;
  /** Produto da página, citado na mensagem do WhatsApp. */
  product?: string | undefined;
};

/** Estrutura comum: cabeçalho, conteúdo, rodapé e balão do WhatsApp. */
export function PageLayout({ children, product }: Props) {
  return (
    <>
      <SiteHeader product={product} />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppLink className="float" product={product} label="Chamar no WhatsApp" />
    </>
  );
}
