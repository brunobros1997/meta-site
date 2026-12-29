import { Link, createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/contact/closing";
import { QuickOrder } from "@/components/interactive/quick-order";
import { PageLayout } from "@/components/layout/page-layout";
import { Heading, ItemList, Section } from "@/components/layout/section";
import { Faq } from "@/components/sections/faq";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Specs } from "@/components/sections/highlights";
import { Parts } from "@/components/sections/parts";
import {
  audiences,
  benefits,
  comparison,
  gallery,
  questions,
  seo,
} from "@/content/mini-porta-pallet";
import { miniPortaPalletSpecs } from "@/content/specs";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mini-porta-pallet")({
  head: () => pageHead({ ...seo, path: "/mini-porta-pallet/" }),
  component: MiniPortaPalletPage,
});

function MiniPortaPalletPage() {
  return (
    <PageLayout product="Mini Porta Pallet">
      <Hero
        title="Mini porta pallet em Goiânia e região para organizar seu estoque"
        subtitle="Pare de comprar o que já tem no estoque."
        text="No mini porta pallet, cada item tem lugar certo e fica à vista. Sua equipe acha, separa e repõe com as mãos, sem empilhadeira."
        cta="Organizar meu estoque"
        product="Mini Porta Pallet"
        photo="mini-porta-pallet-caixas"
        position="40% 55%"
      />
      <Specs items={miniPortaPalletSpecs} />
      <QuickOrder />
      <Section>
        <Heading eyebrow="Para quem é" title="Feito para quem separa item por item" />
        <ItemList items={audiences} columns />
      </Section>
      <Section tone="dark">
        <div className="lado">
          <Heading eyebrow="Na prática" title="O que melhora na rotina" />
          <ItemList items={benefits} />
        </div>
      </Section>
      <Section>
        <Heading title="Mini porta pallet ou porta pallet?" />
        <table>
          <thead>
            <tr>
              <td />
              <th scope="col">Mini Porta Pallet</th>
              <th scope="col">Porta Pallet</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([feature, mini, full]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>{mini}</td>
                <td>{full}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="cross">
          Trabalha com paletes? <Link to="/porta-pallet/">Veja o Porta Pallet</Link>
        </p>
      </Section>
      <Parts
        photo="mini-porta-pallet-planos"
        alt="Mini porta pallet com planos brancos e longarinas laranja"
      >
        <li>
          <b>Colunas</b> sustentam o conjunto.
        </li>
        <li>
          <b>Longarinas</b> apoiam cada nível.
        </li>
        <li>
          <b>Planos</b> recebem as caixas e gavetas.
        </li>
      </Parts>
      <Gallery title="Do depósito à loja" items={gallery} />
      <Faq items={questions} />
      <Closing
        product="Mini Porta Pallet"
        title="Peça o orçamento do seu mini porta pallet"
        text="Diga o que vai guardar e, se puder, as medidas do espaço."
      />
    </PageLayout>
  );
}
