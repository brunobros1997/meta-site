import { Link } from "@tanstack/react-router";
import { Boxes, Factory, Layers, Ruler, Warehouse } from "lucide-react";

import type { Spec } from "@/content/specs";

/** Balão da página inicial: atalhos para cada solução. */
export function ProductLinks() {
  return (
    <div className="wrap balao">
      <Link to="/porta-pallet/">
        <Layers aria-hidden="true" />
        Porta pallets
      </Link>
      <Link to="/mini-porta-pallet/">
        <Boxes aria-hidden="true" />
        Mini porta pallets
      </Link>
      <Link to="/porta-pallet/" hash="mezanino">
        <Warehouse aria-hidden="true" />
        Mezaninos
      </Link>
      <Link to="/projetos/">
        <Ruler aria-hidden="true" />
        Soluções de armazenagem
      </Link>
      <p>Estruturas que organizam. Soluções que otimizam.</p>
    </div>
  );
}

/** Balão das páginas de produto: medidas e origem da estrutura. */
export function Specs({ items }: { items: Spec[] }) {
  return (
    <dl className="wrap balao medidas">
      {items.map(({ icon: Icon, label, value, note }) => (
        <div key={label}>
          <Icon aria-hidden="true" />
          <dt>{label}</dt>
          <dd>
            {value}
            {note && <small>{note}</small>}
          </dd>
        </div>
      ))}
      <div className="origem">
        <Factory aria-hidden="true" />
        <dt className="sr-only">Origem</dt>
        <dd>Estrutura nova, direto da fábrica</dd>
      </div>
    </dl>
  );
}
