import { useState, type ReactNode } from "react";

import { QuoteContext } from "@/components/contact/quote-context";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { track } from "@/lib/tracking";
import { UNDECIDED } from "@/lib/whatsapp";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type Props = {
  children: ReactNode;
  /** Produto da página: vem marcado no formulário e citado no WhatsApp. */
  product?: string;
};

/** Estrutura comum: cabeçalho, conteúdo, rodapé e balão do WhatsApp. */
export function PageLayout({ children, product: pageProduct = UNDECIDED }: Props) {
  const [product, setProduct] = useState(pageProduct);
  const [details, setDetails] = useState("");

  function openQuote(nextProduct?: string, nextDetails?: string) {
    const chosen = nextProduct ?? pageProduct;
    setProduct(chosen);
    if (nextDetails) setDetails(nextDetails);
    track("orcamento_click", { produto: chosen });
    document.getElementById("orcamento")?.scrollIntoView();
  }

  return (
    <QuoteContext value={{ product, details, setProduct, setDetails, openQuote }}>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppLink className="float" product={pageProduct} label="Chamar no WhatsApp" />
    </QuoteContext>
  );
}
