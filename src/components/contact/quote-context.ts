import { createContext, useContext } from "react";

export type QuoteState = {
  product: string;
  details: string;
  setProduct: (product: string) => void;
  setDetails: (details: string) => void;
  /** Leva ao formulário já com o produto e os detalhes preenchidos. */
  openQuote: (product?: string, details?: string) => void;
};

export const QuoteContext = createContext<QuoteState | null>(null);

export function useQuote(): QuoteState {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote precisa estar dentro de PageLayout");
  return value;
}
