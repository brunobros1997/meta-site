import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { Heading, Section } from "@/components/layout/section";
import { segments } from "@/content/segments";
import { segmentMessage } from "@/lib/whatsapp";

export function Segments({ tone = "light" }: { tone?: "light" | "soft" }) {
  return (
    <Section tone={tone} id="segmentos">
      <div className="lado">
        <Heading
          title="Cada segmento pede uma solução"
          text="Escolha o seu e veja o que pesa no projeto."
        />
        <div className="faq seg">
          {segments.map((segment, index) => (
            <details key={segment.name} name="segmento" open={index === 0}>
              <summary>{segment.name}</summary>
              <dl>
                <dt>O desafio</dt>
                <dd>{segment.challenge}</dd>
                <dt>O que o projeto prioriza</dt>
                <dd>{segment.priority}</dd>
                <dt>Ponto de partida</dt>
                <dd>{segment.start}</dd>
              </dl>
              <WhatsAppLink
                className="link"
                message={segmentMessage(segment.name)}
                trackParams={{ segmento: segment.name }}
              >
                Falar sobre este segmento
              </WhatsAppLink>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
