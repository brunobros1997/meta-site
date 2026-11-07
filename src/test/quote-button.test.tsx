import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { QuoteButton } from "@/components/contact/quote-button";
import { siteConfig } from "@/config/site";

const originalNumber = siteConfig.whatsappNumber;

afterEach(() => {
  siteConfig.whatsappNumber = originalNumber;
});

describe("QuoteButton", () => {
  it("mostra o aviso quando o WhatsApp ainda não foi configurado", async () => {
    siteConfig.whatsappNumber = "";
    render(<QuoteButton />);

    await userEvent.click(screen.getByRole("button", { name: /solicitar orçamento/i }));

    expect(await screen.findByText("WhatsApp em breve")).toBeInTheDocument();
  });

  it("vira um link para o WhatsApp quando há número", () => {
    siteConfig.whatsappNumber = "5586999990000";
    render(<QuoteButton product="Porta Pallet">ORÇAR</QuoteButton>);

    const link = screen.getByRole("link", { name: /orçar/i });
    expect(link).toHaveAttribute("href", expect.stringContaining("https://wa.me/5586999990000"));
    expect(link).toHaveAttribute("target", "_blank");
  });
});
