import { createFileRoute } from "@tanstack/react-router";

import { QuoteForm } from "@/components/contact/quote-form";
import { LayoutComparison } from "@/components/interactive/layout-comparison";
import { PageLayout } from "@/components/layout/page-layout";
import { Heading, ItemList, Section } from "@/components/layout/section";
import { Hero } from "@/components/sections/hero";
import { Segments } from "@/components/sections/segments";
import { considerations, seo, steps } from "@/content/projetos";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projetos")({
  head: () => pageHead({ ...seo, path: "/projetos/" }),
  component: ProjetosPage,
});

function ProjetosPage() {
  return (
    <PageLayout product="Projeto de armazenagem">
      <Hero
        eyebrow="PROJETOS DE ARMAZENAGEM"
        title={
          <>
            Seu estoque projetado por <span>arquiteto.</span>
          </>
        }
        text="Mais de 10 anos de experiência em verticalização de estoque para definir o layout antes da estrutura."
        cta="Solicitar projeto"
        product="Projeto de armazenagem"
        photo="projeto-galpao-3d"
        mobilePhoto="projeto-galpao-3d-celular"
        wide
        illustrative
      />
      <LayoutComparison />
      <Section tone="dark">
        <div className="split mid">
          <Heading eyebrow="QUEM PROJETA" title="Arquitetura aplicada à armazenagem" />
          <div>
            <p className="big">
              Um estoque é um espaço de trabalho. Tem circulação, pé-direito, piso, iluminação e
              gente. O projeto parte disso, e a estrutura vem depois.
            </p>
            <dl className="specs">
              <div>
                <dt>Formação</dt>
                <dd>Arquiteto</dd>
              </div>
              <div>
                <dt>Experiência</dt>
                <dd>Mais de 10 anos em verticalização de estoque</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
      <Section>
        <div className="lado">
          <Heading title="O que entra na prancheta" />
          <ItemList items={considerations} />
        </div>
      </Section>
      <Section tone="soft">
        <Heading title="Do levantamento à proposta" />
        <ol className="etapas">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Segments />
      <QuoteForm
        title="Mostre o seu espaço"
        text="Descreva o galpão em poucas palavras. A planta e as fotos você envia depois, na própria conversa do WhatsApp."
      />
    </PageLayout>
  );
}
