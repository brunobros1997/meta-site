import { siteConfig } from "@/config/site";
import { SectionHeading } from "./section-heading";

/** Só aparece quando `siteConfig.clients` tiver nomes. */
export function Clients() {
  if (siteConfig.clients.length === 0) return null;

  return (
    <section className="section clients-section" aria-labelledby="clients-title">
      <div className="container">
        <SectionHeading
          id="clients-title"
          eyebrow="QUEM JÁ CONTOU COM A OTIMIZA"
          title="Clientes atendidos"
        >
          Empresas que já organizaram sua armazenagem com a Otimiza Porta Pallet.
        </SectionHeading>
        <ul className="clients-grid">
          {siteConfig.clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
