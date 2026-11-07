import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl } from "@/lib/whatsapp";

describe("buildWhatsAppUrl", () => {
  it("retorna null quando não há número", () => {
    expect(buildWhatsAppUrl("")).toBeNull();
    expect(buildWhatsAppUrl("  ( ) - ")).toBeNull();
  });

  it("usa só os dígitos do número", () => {
    expect(buildWhatsAppUrl("+55 (86) 99999-0000")).toMatch(
      /^https:\/\/wa\.me\/5586999990000\?text=/,
    );
  });

  it("cita o produto na mensagem", () => {
    const url = buildWhatsAppUrl("5586999990000", "Mezanino");
    const text = new URL(url!).searchParams.get("text");
    expect(text).toContain("orçamento para Mezanino");
  });
});
