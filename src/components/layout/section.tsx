import type { ReactNode } from "react";

type SectionProps = { children: ReactNode; tone?: "light" | "soft" | "dark"; id?: string };

/** Faixa da página, com fundo claro, cinza ou escuro. */
export function Section({ children, tone = "light", id }: SectionProps) {
  const toneClass = tone === "light" ? "" : ` sec-${tone}`;
  return (
    <section className={`sec${toneClass}`} id={id}>
      <div className="wrap">{children}</div>
    </section>
  );
}

type HeadingProps = { eyebrow?: string; title: string; text?: string };

export function Heading({ eyebrow, title, text }: HeadingProps) {
  return (
    <header className="head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="sub">{text}</p>}
    </header>
  );
}

export type Item = { title: string; text: string };

export function ItemList({ items, columns = false }: { items: Item[]; columns?: boolean }) {
  return (
    <ul className={columns ? "lista quatro" : "lista"}>
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Arrow() {
  return <span aria-hidden="true">→</span>;
}
