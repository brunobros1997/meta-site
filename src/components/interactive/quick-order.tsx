import { useState } from "react";

import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { Heading, Section } from "@/components/layout/section";

const options = [
  "Caixas",
  "Peças pequenas",
  "Ferramentas",
  "Produtos de loja",
  "Documentos",
  "Itens volumosos",
];

/** Escolha do que será guardado no mini porta pallet; já entra na mensagem do WhatsApp. */
export function QuickOrder() {
  const [chosen, setChosen] = useState<string[]>([]);
  const toggle = (option: string) =>
    setChosen((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
    );
  return (
    <Section tone="soft">
      <div className="split mid">
        <Heading
          eyebrow="Pedido rápido"
          title="O que você vai guardar?"
          text="Marque uma ou mais opções e a mensagem já sai pronta."
        />
        <div>
          <div className="chips">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                className="chip"
                aria-pressed={chosen.includes(option)}
                onClick={() => toggle(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <WhatsAppLink
            product="Mini Porta Pallet"
            details={chosen.length ? [`Vou guardar: ${chosen.join(", ")}`] : []}
          >
            Enviar pelo WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </Section>
  );
}
