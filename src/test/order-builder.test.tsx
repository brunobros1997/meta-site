import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { OrderBuilder } from "@/components/interactive/order-builder";
import { siteConfig } from "@/config/site";

describe("OrderBuilder", () => {
  it("leva as respostas para o WhatsApp da empresa", async () => {
    render(<OrderBuilder />);
    await userEvent.type(screen.getByLabelText(/quantos paletes/i), "80");
    await userEvent.selectOptions(screen.getByLabelText(/incluir mezanino/i), "Quero avaliar");

    const link = screen.getByRole("link", { name: /enviar pelo whatsapp/i });
    const url = new URL(link.getAttribute("href") ?? "");
    expect(url.pathname).toBe(`/${siteConfig.whatsappNumber}`);
    expect(url.searchParams.get("text")).toMatch(/Paletes: 80\nMezanino: Quero avaliar$/);
  });
});
