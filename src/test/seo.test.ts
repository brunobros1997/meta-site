import { describe, expect, it } from "vitest";

import { absoluteUrl } from "@/lib/seo";

describe("absoluteUrl", () => {
  it("omite a URL enquanto o domínio não estiver configurado", () => {
    expect(absoluteUrl("/", "")).toBeNull();
  });

  it("monta URLs absolutas com ou sem barra final no domínio", () => {
    expect(absoluteUrl("/assets/hero.jpg", "https://exemplo.com.br")).toBe(
      "https://exemplo.com.br/assets/hero.jpg",
    );
    expect(absoluteUrl("/", "https://exemplo.com.br/")).toBe("https://exemplo.com.br/");
  });
});
