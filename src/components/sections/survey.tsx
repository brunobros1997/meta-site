import type { CSSProperties, ReactNode } from "react";

import { Picture } from "@/components/layout/picture";
import { Section } from "@/components/layout/section";
import { getPhoto, type PhotoName } from "@/content/images";

type Point = [number, number];

/** Linha de cota desenhada sobre a foto, nas coordenadas da foto grande. */
function Dimension({
  photo,
  from,
  to,
  label,
}: {
  photo: PhotoName;
  from: Point;
  to: Point;
  label: string;
}) {
  const { width, height } = getPhoto(photo);
  const vertical = from[0] === to[0];
  const tick = ([x, y]: Point) => `M${x - 8} ${y + 8}L${x + 8} ${y - 8}`;
  return (
    <svg className="sobre" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path d={`M${from.join(" ")}L${to.join(" ")}${tick(from)}${tick(to)}`} />
      <text
        x={vertical ? from[0] + 16 : (from[0] + to[0]) / 2}
        y={vertical ? from[1] + (to[1] - from[1]) * 0.75 : from[1] - 16}
        textAnchor={vertical ? "start" : "middle"}
      >
        {label}
      </text>
    </svg>
  );
}

type FindingProps = {
  photo: PhotoName;
  alt: string;
  title: string;
  text: string;
  wide?: boolean;
  children?: ReactNode;
};

function Finding({ photo, alt, title, text, wide, children }: FindingProps) {
  const { width, height } = getPhoto(photo);
  return (
    <figure
      className={wide ? "achado achado-largo" : "achado"}
      style={{ "--r": (width / height).toFixed(3) } as CSSProperties}
    >
      <div className="foto">
        <Picture
          name={photo}
          alt={alt}
          sizes={wide ? "(min-width: 960px) 740px, 100vw" : "(min-width: 700px) 33vw, 100vw"}
        />
        {children}
      </div>
      <figcaption>
        <h3>{title}</h3>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}

/** O que o arquiteto observa no galpão, com fotos de obra. */
export function Survey() {
  return (
    <Section>
      <h2 className="titulo">Quatro coisas que eu olho no seu galpão antes de desenhar</h2>
      <Finding
        wide
        photo="projeto-piso"
        alt="Sapata de porta pallet ao lado de uma junta aberta no piso de concreto"
        title="O piso"
        text="Trinca, junta e desnível mudam o lugar da coluna. A sapata precisa apoiar inteira, então eu olho o chão antes de riscar a primeira fileira."
      />
      <div className="achados">
        <Finding
          photo="projeto-altura"
          alt="Porta pallets altos chegando perto da tesoura do telhado"
          title="A altura que sobra de verdade"
          text="Vale até a tesoura, não até a telha. Luminária e tubulação de incêndio também descontam."
        >
          <Dimension photo="projeto-altura" from={[383, 579]} to={[383, 961]} label="altura útil" />
        </Finding>
        <Finding
          photo="projeto-corredor"
          alt="Corredor central entre porta pallets carregados, com protetores amarelos"
          title="O corredor"
          text="Quem define a largura é a sua empilhadeira. Com o modelo dela na mão, a medida deixa de ser chute."
        >
          <Dimension photo="projeto-corredor" from={[147, 790]} to={[730, 790]} label="corredor" />
        </Finding>
        <Finding
          photo="projeto-pontas"
          alt="Protetor de coluna e guarda lateral amarelos na ponta da fileira"
          title="As pontas"
          text="É onde a máquina faz a curva e bate. O protetor de coluna entra no desenho, não depois do amassado."
        />
      </div>
    </Section>
  );
}
