import { describe, expect, it } from "vitest";

import { parseUtm, utmReference } from "@/lib/tracking";
import { UNDECIDED, buildWhatsAppUrl, productMessage, quoteMessage } from "@/lib/whatsapp";

describe("WhatsApp", () => {
  it("retorna null quando não há número", () => {
    expect(buildWhatsAppUrl("", "oi")).toBeNull();
    expect(buildWhatsAppUrl("  ( ) - ", "oi")).toBeNull();
  });

  it("usa só os dígitos do número e codifica a mensagem", () => {
    const url = buildWhatsAppUrl("+55 (86) 99999-0000", "Olá! Tudo bem?");
    expect(url).toMatch(/^https:\/\/wa\.me\/5586999990000\?text=/);
    expect(new URL(url!).searchParams.get("text")).toBe("Olá! Tudo bem?");
  });

  it("cita o produto só quando ele foi escolhido", () => {
    expect(productMessage("Mezanino")).toContain("orçamento de Mezanino");
    expect(productMessage(UNDECIDED)).toMatch(/quero um orçamento\.$/);
  });

  it("monta o pedido e omite detalhes vazios", () => {
    const request = { name: " Ana ", phone: "86999990000", city: "Cidade/UF", product: "Mezanino" };
    expect(quoteMessage({ ...request, details: " " })).not.toContain("Detalhes");
    expect(quoteMessage({ ...request, details: "80 paletes" })).toContain("Detalhes: 80 paletes");
  });

  it("acrescenta a origem do anúncio", () => {
    const utm = parseUtm("?utm_source=google&utm_campaign=mini&outro=1");
    expect(utm).toEqual({ utm_source: "google", utm_campaign: "mini" });
    expect(utmReference(utm)).toBe("\nRef.: google / mini");
    expect(utmReference({})).toBe("");
  });
});
