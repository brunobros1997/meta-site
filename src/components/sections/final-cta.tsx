import { QuoteButton } from "@/components/contact/quote-button";

export function FinalCta() {
  return (
    <section className="final-cta" id="contato" aria-labelledby="contact-title">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">O PRÓXIMO PASSO COMEÇA AQUI</p>
          <h2 id="contact-title">Vamos encontrar a solução ideal para sua armazenagem?</h2>
        </div>
        <div className="cta-aside">
          <p>
            Entre em contato com a Otimiza Porta Pallet e apresente sua necessidade. Nossa equipe
            poderá orientar você sobre os próximos passos para desenvolver uma proposta.
          </p>
          <QuoteButton icon="whatsapp">SOLICITAR ORÇAMENTO PELO WHATSAPP</QuoteButton>
        </div>
      </div>
    </section>
  );
}
