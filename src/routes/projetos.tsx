import { createFileRoute } from "@tanstack/react-router";

import sectionDrawing from "@/assets/drawings/corte-galpao.svg?raw";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { LayoutComparison } from "@/components/interactive/layout-comparison";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { Survey } from "@/components/sections/survey";
import { checklist, seo } from "@/content/projetos";
import { pageHead } from "@/lib/seo";
import { PROJECT } from "@/lib/whatsapp";

export const Route = createFileRoute("/projetos")({
  head: () => pageHead({ ...seo, path: "/projetos/" }),
  component: ProjetosPage,
});

function ProjetosPage() {
  return (
    <PageLayout product={PROJECT}>
      <section className="prancha dt-escuro">
        <div className="wrap prancha-topo">
          <h1>O projeto do seu galpão, antes da primeira longarina.</h1>
          <div>
            <p className="lead">
              Sou arquiteto e trabalho há mais de 10 anos com verticalização de estoque. Desenho
              onde cada palete fica e por onde a máquina passa, para você decidir olhando a planta.
            </p>
            <div className="actions">
              <WhatsAppLink product={PROJECT}>Quero o projeto do meu galpão</WhatsAppLink>
            </div>
          </div>
        </div>
        {/* Desenho do próprio repositório, em src/assets/drawings. */}
        <div
          className="corte"
          tabIndex={0}
          role="region"
          aria-label="Desenho do galpão em corte"
          dangerouslySetInnerHTML={{ __html: sectionDrawing }}
        />
        <p className="wrap legenda">
          Corte de estudo, com medidas ilustrativas.<span> Arraste para ver o galpão inteiro.</span>
        </p>
      </section>
      <Survey />
      <LayoutComparison />
      <Section>
        <div className="comecar">
          <div>
            <h2 className="titulo">Para começar, me mande o que tiver</h2>
            <p className="texto-curto">Faltou alguma coisa? A gente resolve na conversa.</p>
            <WhatsAppLink className="btn dk" product={PROJECT}>
              Mandar pelo WhatsApp
            </WhatsAppLink>
          </div>
          <ul className="mande">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Section>
    </PageLayout>
  );
}
