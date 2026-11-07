import { projectGallery } from "@/content/home";
import { SectionHeading } from "./section-heading";

export function Projects() {
  return (
    <section className="section" id="projetos" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="PLANEJAMENTO QUE FAZ A DIFERENÇA"
          title={
            <>
              Soluções planejadas
              <br />
              para cada espaço.
            </>
          }
        >
          Cada operação possui necessidades específicas. Conheça as possibilidades e solicite uma
          proposta adequada à sua necessidade.
        </SectionHeading>
        <div className="project-gallery">
          {projectGallery.map((item) => (
            <figure className="gallery-figure" key={item.caption}>
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={item.width}
                height={item.height}
              />
              <figcaption>
                {item.caption}
                <span>{item.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="image-disclaimer">
          Referências ilustrativas de configuração e estrutura. Não representam projetos executados
          pela Otimiza.
        </p>
      </div>
    </section>
  );
}
