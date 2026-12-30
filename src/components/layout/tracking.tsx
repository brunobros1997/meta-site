import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";

import {
  CONSENT_REOPENED,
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
    const ask = () => setAsking(true);
    window.addEventListener(CONSENT_REOPENED, ask);
    return () => window.removeEventListener(CONSENT_REOPENED, ask);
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
      <p>
        Usamos cookies para medir anúncios. <Link to="/politica-de-privacidade/">Saiba mais</Link>
      </p>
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
