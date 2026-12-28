import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";

import {
  getConsent,
  hasTracking,
  loadTracking,
  rememberUtm,
  saveConsent,
  track,
} from "@/lib/tracking";

/** Registra as visitas e mostra o aviso de cookies quando houver algum código configurado. */
export function Tracking() {
  const { pathname } = useLocation();
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    rememberUtm();
    if (!hasTracking) return;
    const consent = getConsent();
    if (consent === "sim") loadTracking();
    setAsking(consent === null);
  }, []);

  useEffect(() => {
    track("page_view");
  }, [pathname]);

  function answer(value: "sim" | "nao") {
    saveConsent(value);
    setAsking(false);
    if (value === "sim") {
      loadTracking();
      track("page_view");
    }
  }

  if (!asking) return null;
  return (
    <div className="cookies" role="region" aria-label="Aviso de cookies">
      <p>Usamos cookies para medir visitas e anúncios. Você aceita?</p>
      <div>
        <button type="button" className="btn ghost" onClick={() => answer("nao")}>
          Recusar
        </button>
        <button type="button" className="btn" onClick={() => answer("sim")}>
          Aceitar
        </button>
      </div>
    </div>
  );
}
