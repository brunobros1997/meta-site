import { describe, expect, it } from "vitest";

import { parseUtm, utmReference } from "@/lib/tracking";
import { PROJECT, buildWhatsAppUrl, productMessage } from "@/lib/whatsapp";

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

  it("cita o produto só quando ele é informado", () => {
    expect(productMessage("Mezanino")).toMatch(/quero um orçamento de Mezanino\.$/);
    expect(productMessage()).toMatch(/quero um orçamento\.$/);
    expect(productMessage(PROJECT)).toMatch(/quero um projeto de armazenagem para o meu galpão\.$/);
  });

  it("acrescenta as respostas do visitante, uma por linha", () => {
    expect(productMessage("Porta Pallet", ["Paletes: 80", "Mezanino: Não"])).toMatch(
      /\.\nPaletes: 80\nMezanino: Não$/,
    );
  });

  it("acrescenta a origem do anúncio", () => {
    const utm = parseUtm("?utm_source=google&utm_campaign=mini&outro=1");
    expect(utm).toEqual({ utm_source: "google", utm_campaign: "mini" });
    expect(utmReference(utm)).toBe("\nRef.: google / mini");
    expect(utmReference({})).toBe("");
  });
});
