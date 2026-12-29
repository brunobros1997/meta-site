import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";

import {
  answerConsent,
  getConsent,
  hasTracking,
  rememberUtm,
  startTracking,
  track,
} from "@/lib/tracking";

/** Registra as visitas e mostra o aviso de cookies quando houver algum código configurado. */
export function Tracking() {
  const { pathname } = useLocation();
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    rememberUtm();
    if (!hasTracking) return;
    startTracking();
    setAsking(getConsent() === null);
  }, []);

  useEffect(() => {
    track("page_view");
  }, [pathname]);

  function answer(value: "sim" | "nao") {
    answerConsent(value);
    setAsking(false);
  }

  if (!asking) return null;
  return (
    <div className="cookies" role="region" aria-label="Aviso de cookies">
      <p>Usamos cookies para medir visitas e anúncios.</p>
      <div>
        <button type="button" className="btn recusar" onClick={() => answer("nao")}>
          Recusar
        </button>
        <button type="button" className="btn" onClick={() => answer("sim")}>
          Aceitar
        </button>
      </div>
    </div>
  );
}
