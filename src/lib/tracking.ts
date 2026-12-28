import { trackingConfig } from "@/config/site";

type Params = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const UTM_KEY = "utm";
const CONSENT_KEY = "consentimento-cookies";

/** localStorage e sessionStorage podem falhar (modo privado, bloqueio do navegador). */
function read(storage: "localStorage" | "sessionStorage", key: string) {
  try {
    return window[storage].getItem(key);
  } catch {
    return null;
  }
}
function write(storage: "localStorage" | "sessionStorage", key: string, value: string) {
  try {
    window[storage].setItem(key, value);
  } catch {
    // Sem armazenamento, a origem vale só para esta página.
  }
}

export function parseUtm(search: string): Params {
  const utm: Params = {};
  new URLSearchParams(search).forEach((value, key) => {
    if (key.startsWith("utm_") && value) utm[key] = value.slice(0, 100);
  });
  return utm;
}

/** Guarda as UTMs do anúncio para acompanhar a visita inteira. */
export function rememberUtm() {
  const utm = parseUtm(window.location.search);
  if (Object.keys(utm).length) write("sessionStorage", UTM_KEY, JSON.stringify(utm));
}

export function getUtm(): Params {
  const current = parseUtm(window.location.search);
  if (Object.keys(current).length) return current;
  try {
    return JSON.parse(read("sessionStorage", UTM_KEY) ?? "{}") as Params;
  } catch {
    return {};
  }
}

/** Linha de referência acrescentada à mensagem do WhatsApp quando a visita veio de um anúncio. */
export function utmReference(utm: Params) {
  const source = utm["utm_source"];
  return source ? `\nRef.: ${source} / ${utm["utm_campaign"] ?? "-"}` : "";
}

export const hasTracking = Object.values(trackingConfig).some(Boolean);

export type Consent = "sim" | "nao" | null;
export function getConsent(): Consent {
  const value = read("localStorage", CONSENT_KEY);
  return value === "sim" || value === "nao" ? value : null;
}
export function saveConsent(value: "sim" | "nao") {
  write("localStorage", CONSENT_KEY, value);
}

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

let loaded = false;

/** Carrega os códigos configurados. Só é chamado depois do aceite dos cookies. */
export function loadTracking() {
  if (loaded || !hasTracking) return;
  loaded = true;
  const { gtmId, ga4Id, adsId, metaPixelId } = trackingConfig;
  const layer = (window.dataLayer ??= []);

  if (gtmId) {
    layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${gtmId}`);
    return;
  }
  if (ga4Id || adsId) {
    window.gtag = function gtag() {
      // O gtag exige o objeto `arguments`, não um array.
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    };
    window.gtag("js", new Date());
    if (ga4Id) window.gtag("config", ga4Id, { send_page_view: false });
    if (adsId) window.gtag("config", adsId);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${ga4Id || adsId}`);
  }
  if (metaPixelId) {
    const queue: unknown[][] = [];
    const fbq = Object.assign(
      (...args: unknown[]) => {
        const pixel = fbq as unknown as { callMethod?: (...a: unknown[]) => void };
        if (pixel.callMethod) pixel.callMethod(...args);
        else queue.push(args);
      },
      { queue, loaded: true, version: "2.0" },
    );
    window.fbq = fbq;
    fbq("init", metaPixelId);
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

const PIXEL_EVENTS: Record<string, string> = {
  page_view: "PageView",
  whatsapp_click: "Contact",
  generate_lead: "Lead",
};

/** Eventos do site: page_view, orcamento_click, whatsapp_click e generate_lead. */
export function track(event: string, params: Params = {}) {
  const data = { pagina: window.location.pathname, ...getUtm(), ...params };
  if (trackingConfig.gtmId || !window.gtag) (window.dataLayer ??= []).push({ event, ...data });
  else window.gtag("event", event, data);

  const { adsId, adsLabel } = trackingConfig;
  if (window.gtag && adsId && adsLabel && (event === "generate_lead" || event === "whatsapp_click"))
    window.gtag("event", "conversion", { send_to: `${adsId}/${adsLabel}` });

  const pixelEvent = PIXEL_EVENTS[event];
  if (window.fbq && pixelEvent) window.fbq("track", pixelEvent, params);
}
