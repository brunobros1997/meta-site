import { useState } from "react";

import logo from "@/assets/brand/logo-curta-fundo-claro.svg";
import counterbalancePlan from "@/assets/drawings/planta-contrabalancada.svg?raw";
import reachPlan from "@/assets/drawings/planta-retratil.svg?raw";
import { Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";

/** Os números saem dos próprios desenhos: 10 módulos de 2 paletes por fileira. */
const plans = [
  {
    name: "Contrabalançada",
    drawing: counterbalancePlan,
    aisle: "3,60 m",
    pallets: "120",
    free: "3,70 m",
  },
  { name: "Retrátil", drawing: reachPlan, aisle: "2,80 m", pallets: "160", free: "0,90 m" },
];
const rows = [
  { label: "Corredor", key: "aisle" },
  { label: "Paletes por nível", key: "pallets" },
  { label: "Faixa livre no fundo", key: "free" },
] as const;

/** Duas plantas do mesmo galpão, com a tabela que mostra o que se ganha e o que se perde. */
export function LayoutComparison() {
  const [selected, setSelected] = useState(0);
  const mark = (index: number) => (index === selected ? "on" : undefined);
  return (
    <Section tone="soft">
      <div className="comparacao">
        <div>
          <h2 className="titulo">
            Mesmo galpão, outra empilhadeira: 40&nbsp;paletes a mais por nível
          </h2>
          <div className="troca" role="group" aria-label="Escolha a empilhadeira">
            {plans.map((plan, index) => (
              <button
                key={plan.name}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                {plan.name}
              </button>
            ))}
          </div>
          <table className="numeros">
            <thead>
              <tr>
                <td />
                {plans.map((plan, index) => (
                  <th key={plan.name} scope="col" className={mark(index)}>
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  <th scope="row">{row.label}</th>
                  {plans.map((plan, index) => (
                    <td key={plan.name} className={mark(index)}>
                      {plan[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="texto-curto">
            A retrátil ganha posição, mas come a área de conferência. Se o seu recebimento é
            apertado, talvez não valha. É essa conta que o projeto põe na mesa antes da compra.
          </p>
        </div>
        <div className="folha dt-claro">
          {plans.map((plan, index) => (
            // Desenho do próprio repositório, em src/assets/drawings.
            <div
              key={plan.name}
              hidden={index !== selected}
              dangerouslySetInnerHTML={{ __html: plan.drawing }}
            />
          ))}
          <dl className="carimbo">
            <div className="marca">
              <dt className="sr-only">Projeto</dt>
              <dd>
                <img src={logo} alt={siteConfig.name} width="72" height="26" />
              </dd>
            </div>
            <div>
              <dt>Conteúdo</dt>
              <dd>Planta de layout</dd>
            </div>
            <div>
              <dt>Galpão</dt>
              <dd>30 × 22 m, exemplo</dd>
            </div>
            <div>
              <dt>Folha</dt>
              <dd>{selected + 1}/2</dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
