import { useState } from "react";

import { Heading, Section } from "@/components/layout/section";

const SCALE = 10;
const LEFT = 26;
const TOP = 14;
const RACK_DEPTH = 1.2;
const BAY = 2.4;
const BAYS = 10;
const INK = "#3a3d42";

const plans = {
  counterbalance: {
    label: "Empilhadeira contrabalançada",
    aisle: 3.6,
    doubleRows: 2,
    text: "Corredores mais largos e uma faixa livre para receber e conferir.",
  },
  reach: {
    label: "Empilhadeira retrátil",
    aisle: 2.8,
    doubleRows: 3,
    text: "Corredores mais estreitos abrem espaço para mais uma fileira dupla.",
  },
};
type PlanKey = keyof typeof plans;

/** Posição das fileiras e dos corredores, em metros, a partir da parede de cima. */
function buildPlan({ aisle, doubleRows }: { aisle: number; doubleRows: number }) {
  let y = 0.1;
  const rows = [y];
  const aisles: number[] = [];
  y += RACK_DEPTH;
  for (let i = 0; i < doubleRows; i++) {
    aisles.push(y + aisle / 2);
    y += aisle;
    rows.push(y, y + RACK_DEPTH + 0.2);
    y += 2 * RACK_DEPTH + 0.2;
  }
  aisles.push(y + aisle / 2);
  y += aisle;
  rows.push(y);
  return { rows, aisles, end: y + RACK_DEPTH };
}

export function LayoutComparison() {
  const [selected, setSelected] = useState<PlanKey>("counterbalance");
  const plan = plans[selected];
  const { rows, aisles, end } = buildPlan(plan);
  const pallets = rows.length * BAYS * 2;
  const text = { textAnchor: "middle", fontSize: 11, fill: INK } as const;

  return (
    <Section>
      <div className="split mid">
        <div>
          <Heading
            eyebrow="O LAYOUT DECIDE"
            title="O mesmo galpão, dois projetos"
            text="Trocar o equipamento muda a largura do corredor. E o corredor muda quanto cabe."
          />
          <div className="chips opc" role="group" aria-label="Equipamento">
            {(Object.keys(plans) as PlanKey[]).map((key) => (
              <button
                key={key}
                type="button"
                className="chip"
                aria-pressed={key === selected}
                onClick={() => setSelected(key)}
              >
                {plans[key].label}
              </button>
            ))}
          </div>
          <p className="conta">
            <output>{pallets}</output> paletes por nível
          </p>
          <p className="plan-text">{plan.text}</p>
          <p className="fino">
            Estudo ilustrativo: galpão de 30 × 22 m. O corredor real depende do modelo do
            equipamento e da carga.
          </p>
        </div>
        <div className="planta">
          <svg
            viewBox="0 0 336 262"
            role="img"
            aria-label={`Planta com ${pallets} paletes por nível`}
          >
            <rect
              x={LEFT}
              y={TOP}
              width="300"
              height="220"
              fill="#fff"
              stroke="#22252a"
              strokeWidth="3"
            />
            <path d={`M${LEFT + 300} ${TOP + 80}v60`} stroke="#fff" strokeWidth="5" />
            {rows.map((row) =>
              Array.from({ length: BAYS }, (_, bay) => {
                const x = 0.6 + bay * BAY;
                return (
                  <g key={`${row}-${bay}`}>
                    <rect
                      x={LEFT + x * SCALE}
                      y={TOP + row * SCALE}
                      width={BAY * SCALE}
                      height={RACK_DEPTH * SCALE}
                      fill="none"
                      stroke="#e2571f"
                    />
                    {[0, 1].map((slot) => (
                      <rect
                        key={slot}
                        x={LEFT + (x + 0.12 + slot * 1.13) * SCALE}
                        y={TOP + (row + 0.12) * SCALE}
                        width="10"
                        height="9.6"
                        fill="#d3a876"
                      />
                    ))}
                  </g>
                );
              }),
            )}
            {aisles.map((aisle) => (
              <text key={aisle} x={LEFT + 126} y={TOP + aisle * SCALE + 4} {...text}>
                corredor {String(plan.aisle).replace(".", ",")} m
              </text>
            ))}
            {selected === "counterbalance" && (
              <text
                x={LEFT + 126}
                y={TOP + ((end + 22) / 2) * SCALE + 4}
                {...text}
                fontWeight="700"
              >
                área livre
              </text>
            )}
            <text transform={`translate(${LEFT + 274} ${TOP + 110}) rotate(90)`} {...text}>
              circulação e doca
            </text>
            <path
              d={`M${LEFT} 246h300M${LEFT} 242v8M${LEFT + 300} 242v8M12 ${TOP}v220M8 ${TOP}h8M8 ${TOP + 220}h8`}
              stroke={INK}
            />
            <rect x={LEFT + 128} y="238" width="44" height="16" fill="#fbfbfb" />
            <text x={LEFT + 150} y="250" {...text}>
              30 m
            </text>
            <rect x="4" y={TOP + 90} width="16" height="40" fill="#fbfbfb" />
            <text transform={`translate(16 ${TOP + 110}) rotate(-90)`} {...text}>
              22 m
            </text>
          </svg>
        </div>
      </div>
    </Section>
  );
}
