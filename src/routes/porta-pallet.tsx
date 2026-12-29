import { createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/contact/closing";
import { OrderBuilder } from "@/components/interactive/order-builder";
import { RackSimulator } from "@/components/interactive/rack-simulator";
import { PageLayout } from "@/components/layout/page-layout";
import { Picture } from "@/components/layout/picture";
import { Heading, ItemList, Section } from "@/components/layout/section";
import { Architect } from "@/components/sections/architect";
import { Faq } from "@/components/sections/faq";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Specs } from "@/components/sections/highlights";
import { Mezzanine } from "@/components/sections/mezzanine";
import { Parts } from "@/components/sections/parts";
import { applications, benefits, gallery, questions, seo } from "@/content/porta-pallet";
import { portaPalletSpecs } from "@/content/specs";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/porta-pallet")({
  head: () => pageHead({ ...seo, path: "/porta-pallet/" }),
  component: PortaPalletPage,
});

function PortaPalletPage() {
  return (
    <PageLayout product="Porta Pallet">
      <Hero
        title="Porta pallet em Goiânia e região, sob medida para o seu galpão"
        subtitle="Antes de alugar outro galpão, use a altura do seu."
        text="O porta pallet guarda sua carga em níveis, com acesso direto a cada palete. Cabe mais no mesmo piso, e o corredor volta a ser corredor."
        cta="Quero saber quanto cabe"
        product="Porta Pallet"
        photo="porta-pallet-galpao-alto"
      />
      <Specs items={portaPalletSpecs} />
      <RackSimulator />
      <Section tone="dark">
        <div className="lado">
          <Heading eyebrow="Na prática" title="O que melhora na rotina" />
          <ItemList items={benefits} />
        </div>
      </Section>
      <Section>
        <Heading title="Onde se aplica" />
        <div className="aplica">
          {applications.map(({ photo, title, text }) => (
            <article key={photo}>
              <Picture name={photo} alt="" sizes="(min-width: 700px) 24vw, 46vw" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Parts photo="porta-pallet-montantes" alt="Montantes e longarinas de um porta pallet">
        <li>
          <b>Montantes</b> são os quadros verticais, com colunas e travamentos.
        </li>
        <li>
          <b>Longarinas</b> são as vigas que apoiam os paletes em cada nível.
        </li>
        <li>
          <b>Sapatas</b> apoiam e fixam os montantes no piso.
        </li>
      </Parts>
      <Architect />
      <Mezzanine />
      <Gallery title="Do pneu à caixa, cada carga no seu nível" items={gallery} />
      <OrderBuilder />
      <Faq items={questions} />
      <Closing
        product="Porta Pallet"
        title="Peça o orçamento do seu porta pallet"
        text="Chame com o que você já souber. As medidas podem vir depois, na conversa."
      />
    </PageLayout>
  );
}
