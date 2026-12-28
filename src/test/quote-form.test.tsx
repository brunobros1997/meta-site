import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { QuoteContext } from "@/components/contact/quote-context";
import { QuoteForm } from "@/components/contact/quote-form";
import { siteConfig } from "@/config/site";

function Page() {
  const [product, setProduct] = useState("Porta Pallet");
  const [details, setDetails] = useState("");
  return (
    <QuoteContext value={{ product, details, setProduct, setDetails, openQuote: () => {} }}>
      <QuoteForm title="Título" text="Texto" />
    </QuoteContext>
  );
}

afterEach(() => vi.restoreAllMocks());

describe("QuoteForm", () => {
  it("avisa quando faltam campos e não abre o WhatsApp", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Page />);
    await userEvent.click(screen.getByRole("button", { name: /enviar pelo whatsapp/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/preencha os campos/i);
    expect(screen.getByLabelText("Nome")).toHaveFocus();
    expect(open).not.toHaveBeenCalled();
  });

  it("abre o WhatsApp da empresa com o pedido montado", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue({} as Window);
    render(<Page />);
    await userEvent.type(screen.getByLabelText("Nome"), "Ana");
    await userEvent.type(screen.getByLabelText("WhatsApp com DDD"), "86999990000");
    await userEvent.type(screen.getByLabelText("Cidade / UF"), "Cidade/UF");
    await userEvent.selectOptions(screen.getByLabelText("Produto"), "Mezanino");
    await userEvent.click(screen.getByRole("button", { name: /enviar pelo whatsapp/i }));

    const url = new URL(String(open.mock.calls[0]?.[0]));
    expect(url.pathname).toBe(`/${siteConfig.whatsappNumber}`);
    expect(url.searchParams.get("text")).toContain("Produto: Mezanino");
  });
});
