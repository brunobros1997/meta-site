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
function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** Os quatro sinais do Consent Mode v2 do Google. */
function consentSignals(status: "granted" | "denied") {
  return {
    ad_storage: status,
    ad_user_data: status,
    ad_personalization: status,
    analytics_storage: status,
  };
}

let googleLoaded = false;

/**
 * Carrega as tags do Google em toda visita, com o consentimento negado por padrão: sem o aceite, elas
 * não gravam cookies. A ordem importa: consentimento, depois `config`, depois o script.
 */
function loadGoogle() {
  const { gtmId, ga4Id, adsId } = trackingConfig;
  if (googleLoaded || !(gtmId || ga4Id || adsId)) return;
  googleLoaded = true;

  const layer = (window.dataLayer ??= []);
  const gtag = (window.gtag = function gtag() {
    // O gtag exige o objeto `arguments`, não um array.
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  } as (...args: unknown[]) => void);

  gtag("consent", "default", consentSignals("denied"));
  if (getConsent() === "sim") gtag("consent", "update", consentSignals("granted"));

  if (gtmId) {
    layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${gtmId}`);
    return;
  }
  gtag("js", new Date());
  // A visita é enviada por `track("page_view")`, também nas trocas de página.
  for (const id of [ga4Id, adsId]) if (id) gtag("config", id, { send_page_view: false });
  addScript(`https://www.googletagmanager.com/gtag/js?id=${ga4Id || adsId}`);
}

/** O Pixel da Meta não tem modo de consentimento: só é carregado depois do aceite. */
function loadPixel() {
  const { gtmId, metaPixelId } = trackingConfig;
  if (window.fbq || gtmId || !metaPixelId) return;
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

/** Chamado uma vez, na abertura do site. */
export function startTracking() {
  loadGoogle();
  if (getConsent() === "sim") loadPixel();
}

/** Guarda a resposta do aviso de cookies e avisa as tags. */
export function answerConsent(value: "sim" | "nao") {
  write("localStorage", CONSENT_KEY, value);
  if (value === "nao") return; // O padrão já é negado.
  window.gtag?.("consent", "update", consentSignals("granted"));
  loadPixel();
  window.fbq?.("track", "PageView");
}

export const CONSENT_REOPENED = "consentimento-reaberto";

/** Apaga a resposta, volta a negar o consentimento e mostra o aviso de novo. */
export function reopenConsent() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Sem armazenamento, não há resposta guardada.
  }
  window.gtag?.("consent", "update", consentSignals("denied"));
  window.dispatchEvent(new Event(CONSENT_REOPENED));
}

const PIXEL_EVENTS: Record<string, string> = {
  page_view: "PageView",
  whatsapp_click: "Contact",
};

/** Eventos do site: page_view e whatsapp_click (o contato, contado como conversão). */
export function track(event: string, params: Params = {}) {
  const data = { pagina: window.location.pathname, ...getUtm(), ...params };
  if (trackingConfig.gtmId || !window.gtag) (window.dataLayer ??= []).push({ event, ...data });
  else window.gtag("event", event, data);

  const { gtmId, adsId, adsLabel } = trackingConfig;
  if (window.gtag && !gtmId && adsId && adsLabel && event === "whatsapp_click")
    window.gtag("event", "conversion", { send_to: `${adsId}/${adsLabel}` });

  const pixelEvent = PIXEL_EVENTS[event];
  if (window.fbq && pixelEvent) window.fbq("track", pixelEvent, params);
}
