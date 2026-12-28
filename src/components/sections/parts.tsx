import type { ReactNode } from "react";

import { Picture } from "@/components/layout/picture";
import { Heading, Section } from "@/components/layout/section";
import type { PhotoName } from "@/content/images";

type Props = { photo: PhotoName; alt: string; children: ReactNode };

/** "Do que é feito": foto da estrutura e a função de cada peça. */
export function Parts({ photo, alt, children }: Props) {
  return (
    <Section tone="soft">
      <div className="split">
        <figure className="pic">
          <Picture name={photo} alt={alt} />
        </figure>
        <div>
          <Heading eyebrow="INFORMAÇÕES TÉCNICAS" title="Do que é feito" />
          <ul className="pecas">{children}</ul>
          <p className="fino">
            Capacidade, altura e medidas dependem da sua carga e do seu espaço.
          </p>
        </div>
      </div>
    </Section>
  );
}
