import { useState } from "react";

import { QuoteButton } from "@/components/contact/quote-button";
import { Arrow, Heading, Section } from "@/components/layout/section";

const options = [
  "Caixas",
  "Peças pequenas",
  "Ferramentas",
  "Produtos de loja",
  "Documentos",
  "Itens volumosos",
];

/** Escolha do que será guardado no mini porta pallet; já preenche o formulário. */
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
          eyebrow="PEDIDO RÁPIDO"
          title="O que você vai guardar?"
          text="Marque uma ou mais opções e o formulário já vai preenchido."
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
          <QuoteButton
            product="Mini Porta Pallet"
            details={chosen.length ? `Vou guardar: ${chosen.join(", ")}` : ""}
          >
            Continuar pedido <Arrow />
          </QuoteButton>
        </div>
      </div>
    </Section>
  );
}
