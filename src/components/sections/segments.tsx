import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { Picture } from "@/components/layout/picture";
import { Section } from "@/components/layout/section";
import { segments } from "@/content/segments";
import { segmentMessage } from "@/lib/whatsapp";

function SegmentLink({ name }: { name: string }) {
  return (
    <WhatsAppLink className="link" message={segmentMessage(name)} trackParams={{ segmento: name }}>
      Falar sobre este segmento
    </WhatsAppLink>
  );
}

export function Segments() {
  return (
    <Section tone="soft" id="segmentos">
      <h2 className="titulo">Cada segmento pede uma solução</h2>
      <div className="segs" tabIndex={0} role="region" aria-label="Segmentos, arraste para o lado">
        {segments.map(
          ({ name, challenge, priority, photo }) =>
            photo && (
              <article key={name}>
                <Picture
                  name={photo}
                  alt=""
                  sizes="(min-width: 960px) 390px, (min-width: 700px) 40vw, 78vw"
                />
                <h3>{name}</h3>
                <p>{challenge}</p>
                <p className="prioridade">{priority}</p>
                <SegmentLink name={name} />
              </article>
            ),
        )}
      </div>
      <div className="lado outros-segmentos">
        <h3>Também projetamos para</h3>
        <div className="faq seg">
          {segments
            .filter((segment) => !segment.photo)
            .map((segment) => (
              <details key={segment.name} name="segmento">
                <summary>{segment.name}</summary>
                <dl>
                  <dt>O desafio</dt>
                  <dd>{segment.challenge}</dd>
                  <dt>O que o projeto prioriza</dt>
                  <dd>{segment.priority}</dd>
                  <dt>Ponto de partida</dt>
                  <dd>{segment.start}</dd>
                </dl>
                <SegmentLink name={segment.name} />
              </details>
            ))}
        </div>
      </div>
    </Section>
  );
}
