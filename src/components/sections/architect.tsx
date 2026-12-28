import { Link } from "@tanstack/react-router";

import { Picture } from "@/components/layout/picture";
import { Arrow, Heading, Section } from "@/components/layout/section";

export function Architect() {
  return (
    <Section>
      <div className="split mid">
        <figure className="pic plana">
          <Picture name="projeto-layout-3d" alt="Estudo de layout em 3D (imagem ilustrativa)" />
        </figure>
        <div>
          <Heading
            eyebrow="PROJETO"
            title="Quem desenha o seu estoque é arquiteto"
            text="São mais de 10 anos de experiência em verticalização de estoque aplicados ao seu espaço, à sua carga e à sua rotina."
          />
          <Link className="btn dk" to="/projetos/">
            Ver como o projeto é feito <Arrow />
          </Link>
        </div>
      </div>
    </Section>
  );
}
