import { processSteps } from "@/content/home";

export function Process() {
  return (
    <section className="section process-section" aria-labelledby="process-title">
      <div className="container process-inner">
        <p className="eyebrow">DO PRIMEIRO CONTATO À PROPOSTA</p>
        <h2 id="process-title">Como funciona o atendimento</h2>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article key={step}>
              <div className="process-number">{String(index + 1).padStart(2, "0")}</div>
              <h3>{step}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
