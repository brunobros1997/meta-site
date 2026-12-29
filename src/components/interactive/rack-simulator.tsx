import { useState } from "react";

import { Heading, Section } from "@/components/layout/section";

const PER_LEVEL = 4;
const GROUND = 310;
const LEVEL_HEIGHT = 54;
const LEFT = 20;
const BAY = 180;

/** Desenho do porta pallet que cresce conforme o número de níveis. */
export function RackSimulator() {
  const [levels, setLevels] = useState(3);
  const total = levels * PER_LEVEL;
  return (
    <Section>
      <div className="split mid">
        <div>
          <Heading
            eyebrow="O mesmo piso, mais paletes"
            title="Veja o que muda quando você sobe um nível"
          />
          <label className="faixa">
            Níveis de armazenagem
            <input
              type="range"
              min={1}
              max={5}
              value={levels}
              onChange={(event) => setLevels(Number(event.target.value))}
            />
          </label>
          <p className="conta">
            <output>{total}</output> paletes na mesma área de piso
          </p>
          <p className="fino">
            Exemplo ilustrativo com quatro paletes por nível. O número real depende da altura livre,
            do peso, do piso e do corredor.
          </p>
        </div>
        <div className="rack">
          <svg
            viewBox="0 0 400 330"
            role="img"
            aria-label={`${levels} ${levels > 1 ? "níveis" : "nível"}, ${total} paletes`}
          >
            <rect x="0" y={GROUND} width="400" height="6" fill="#c9cacc" />
            {Array.from({ length: levels }, (_, level) => {
              const y = GROUND - level * LEVEL_HEIGHT;
              return (
                <g key={level}>
                  {Array.from({ length: PER_LEVEL }, (_, slot) => {
                    const x = LEFT + 8 + Math.floor(slot / 2) * BAY + (slot % 2) * 84;
                    return (
                      <g key={slot}>
                        <rect x={x} y={y - 41} width="74" height="33" fill="#d3a876" />
                        <path d={`M${x + 37} ${y - 41}v33`} stroke="#b98c59" strokeWidth="3" />
                        <rect x={x} y={y - 8} width="74" height="4" fill="#8a6238" />
                        <path
                          d={`M${x + 5} ${y - 2}h8M${x + 33} ${y - 2}h8M${x + 61} ${y - 2}h8`}
                          stroke="#8a6238"
                          strokeWidth="4"
                        />
                      </g>
                    );
                  })}
                  {level > 0 && <rect x={LEFT} y={y} width={2 * BAY} height="8" fill="#e2571f" />}
                </g>
              );
            })}
            {levels > 1 &&
              [0, 1, 2].map((post) => (
                <rect
                  key={post}
                  x={LEFT - 4 + post * BAY}
                  y={GROUND - levels * LEVEL_HEIGHT}
                  width="8"
                  height={levels * LEVEL_HEIGHT}
                  fill="#33383f"
                />
              ))}
          </svg>
        </div>
      </div>
    </Section>
  );
}
