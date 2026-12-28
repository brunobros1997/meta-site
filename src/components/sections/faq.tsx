import { Heading, Section } from "@/components/layout/section";

export type Question = { question: string; answer: string };

export function Faq({ items }: { items: Question[] }) {
  return (
    <Section>
      <div className="lado">
        <Heading title="Perguntas frequentes" />
        <div className="faq">
          {items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
