import { useState } from "react";

import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { Heading, Section } from "@/components/layout/section";

type Question = {
  key: string;
  label: string;
  inputMode?: "numeric" | "decimal";
  options?: string[];
};

const questions: Question[] = [
  { key: "Paletes", label: "Quantos paletes quer guardar?", inputMode: "numeric" },
  { key: "Peso máximo (kg)", label: "Peso do palete mais pesado (kg)", inputMode: "numeric" },
  { key: "Altura livre (m)", label: "Altura livre do galpão (m)", inputMode: "decimal" },
  {
    key: "Equipamento",
    label: "Equipamento",
    options: ["Empilhadeira a combustão", "Empilhadeira elétrica", "Ainda não tenho"],
  },
  {
    key: "Mezanino",
    label: "Quer incluir mezanino?",
    options: ["Sim, junto com o porta pallet", "Quero avaliar", "Não"],
  },
];

/** Perguntas rápidas sobre o galpão; as respostas vão prontas na mensagem do WhatsApp. */
export function OrderBuilder() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const details = questions
    .filter(({ key }) => answers[key]?.trim())
    .map(({ key }) => `${key}: ${answers[key]?.trim()}`);
  const answer = (key: string) => (event: { target: { value: string } }) =>
    setAnswers((current) => ({ ...current, [key]: event.target.value }));

  return (
    <Section tone="dark">
      <div className="split">
        <Heading
          eyebrow="Monte seu pedido"
          title="Passe o que souber. O resto a gente levanta com você."
          text="As respostas já vão prontas na mensagem."
        />
        <div className="pedido">
          {questions.map(({ key, label, inputMode, options }) => (
            <label key={key} className={key === "Mezanino" ? "toda" : undefined}>
              {label}
              {options ? (
                <select value={answers[key] ?? ""} onChange={answer(key)}>
                  <option value="">Selecione</option>
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input inputMode={inputMode} value={answers[key] ?? ""} onChange={answer(key)} />
              )}
            </label>
          ))}
          <WhatsAppLink product="Porta Pallet" details={details}>
            Enviar pelo WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </Section>
  );
}
