import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
};
const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
};
const SEND_TO = "AW-18661061163/ReaBCM7QptcdEKvkpMJF";

/** Comandos enviados ao gtag, na ordem. */
const commands = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as IArguments));
const conversions = () => commands().filter(([, name]) => name === "conversion");

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  delete window.dataLayer;
  delete window.gtag;
  document.head.innerHTML = "";
});

describe("Google Ads com Consent Mode v2", () => {
  it("nega o consentimento antes de configurar a tag", async () => {
    const { startTracking } = await import("@/lib/tracking");
    startTracking();
    startTracking();
    expect(commands()[0]).toEqual(["consent", "default", DENIED]);
    expect(commands().map(([name]) => name)).toEqual(["consent", "js", "config"]);
    expect(document.head.querySelectorAll('script[src*="gtag/js?id=AW-18661061163"]')).toHaveLength(
      1,
    );
  });

  it("libera no aceite e lembra a resposta na visita seguinte", async () => {
    const first = await import("@/lib/tracking");
    first.startTracking();
    first.answerConsent("sim");
    expect(commands().at(-1)).toEqual(["consent", "update", GRANTED]);

    vi.resetModules();
    delete window.dataLayer;
    const next = await import("@/lib/tracking");
    next.startTracking();
    expect(commands().slice(0, 2)).toEqual([
      ["consent", "default", DENIED],
      ["consent", "update", GRANTED],
    ]);
  });

  it("continua negado na recusa", async () => {
    const { answerConsent, startTracking } = await import("@/lib/tracking");
    startTracking();
    answerConsent("nao");
    expect(commands().filter(([, action]) => action === "update")).toHaveLength(0);
  });

  it("volta a negar quando a pessoa pede para mudar a escolha", async () => {
    const { answerConsent, getConsent, reopenConsent, startTracking } =
      await import("@/lib/tracking");
    startTracking();
    answerConsent("sim");
    reopenConsent();
    expect(commands().at(-1)).toEqual(["consent", "update", DENIED]);
    expect(getConsent()).toBeNull();
  });

  it("envia uma conversão por clique no WhatsApp", async () => {
    const { startTracking } = await import("@/lib/tracking");
    const { WhatsAppLink } = await import("@/components/contact/whatsapp-link");
    startTracking();
    render(<WhatsAppLink>Orçamento</WhatsAppLink>);
    const link = screen.getByRole("link");

    fireEvent.click(link, { detail: 1 });
    fireEvent.click(link, { detail: 2 });
    expect(conversions()).toEqual([["event", "conversion", { send_to: SEND_TO }]]);
    expect(commands().filter(([, name]) => name === "whatsapp_click")).toHaveLength(1);
  });
});
