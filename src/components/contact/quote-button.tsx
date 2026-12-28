import type { ReactNode } from "react";

import { useQuote } from "./quote-context";

type Props = { children: ReactNode; product?: string; details?: string; className?: string };

/** Botão que leva ao formulário de orçamento da página. */
export function QuoteButton({ children, product, details, className = "btn" }: Props) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      className={className}
      data-go="form"
      onClick={() => openQuote(product, details)}
    >
      {children}
    </button>
  );
}
