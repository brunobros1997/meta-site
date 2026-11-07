import { advantages } from "@/content/home";
import { SectionHeading } from "./section-heading";

export function Differentials() {
  return (
    <section className="section differentials" aria-labelledby="advantages-title">
      <div className="container">
        <SectionHeading
          id="advantages-title"
          eyebrow="UM OLHAR TÉCNICO PARA SUA OPERAÇÃO"
          title={
            <>
              Mais do que estruturas.
              <br />
              Soluções para sua operação.
            </>
          }
        >
          Espaço, produtos e rotina de trabalho.
          <br />
          Cada detalhe importa na escolha da estrutura.
        </SectionHeading>
        <div className="differential-grid">
          {advantages.map(({ icon: Icon, title, text }) => (
            <article key={title} className="differential">
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
