import { useState } from "react";

import { QuoteButton } from "@/components/contact/quote-button";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { Picture } from "@/components/layout/picture";
import { Arrow, Heading, Section } from "@/components/layout/section";

export function Mezzanine() {
  const [withFloor, setWithFloor] = useState(true);
  return (
    <Section tone="soft" id="mezanino">
      <div className="split mid">
        <div>
          <figure className="pic plana">
            {withFloor ? (
              <Picture
                name="mezanino-em-porta-pallet"
                alt="Porta pallet com piso de mezanino, escada e guarda-corpo (imagem ilustrativa)"
              />
            ) : (
              <Picture
                name="mezanino-antes"
                alt="O mesmo porta pallet, sem o piso de mezanino (imagem ilustrativa)"
              />
            )}
          </figure>
          <div className="chips opc mz" role="group" aria-label="Comparar">
            <button
              type="button"
              className="chip"
              aria-pressed={!withFloor}
              onClick={() => setWithFloor(false)}
            >
              Só o porta pallet
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={withFloor}
              onClick={() => setWithFloor(true)}
            >
              Com mezanino
            </button>
          </div>
        </div>
        <div>
          <Heading
            eyebrow="MEZANINO EM PORTA PALLET"
            title="Seu porta pallet pode ganhar um segundo andar."
            text="O piso encaixa na estrutura do próprio porta pallet e cobre os corredores. Quem sustenta o andar de cima são os mesmos montantes e longarinas que guardam a sua carga."
          />
          <ul className="pecas">
            <li>
              <b>Embaixo:</b> os corredores e os níveis continuam em uso.
            </li>
            <li>
              <b>Em cima:</b> sua equipe caminha entre as estruturas e alcança a mercadoria com as
              mãos.
            </li>
            <li>
              <b>No acesso:</b> escada e guarda-corpo fazem parte do projeto.
            </li>
          </ul>
          <div className="actions">
            <QuoteButton product="Mezanino">
              Quero um segundo andar <Arrow />
            </QuoteButton>
            <WhatsAppLink className="btn dk" product="Porta Pallet com Mezanino">
              Tirar dúvidas
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
