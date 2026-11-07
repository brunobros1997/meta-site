import { siteConfig } from "@/config/site";

/**
 * O logo oficial é carregado de `src/assets/brand/logo.(svg|png|webp)`.
 * Enquanto o arquivo não existir, mostramos o símbolo + nome em texto.
 */
const logoFiles = import.meta.glob<string>("../../assets/brand/logo.{svg,png,webp}", {
  eager: true,
  import: "default",
});
const logoUrl = Object.values(logoFiles)[0];

export function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label={`${siteConfig.name} — início`}>
      {logoUrl ? (
        <img src={logoUrl} alt={siteConfig.name} className="brand-logo" width="428" height="132" />
      ) : (
        <>
          <img src="/favicon.png" alt="" className="brand-mark" width="32" height="32" />
          <span className="brand-wordmark">
            OTIMIZA<span>PORTA PALLET</span>
          </span>
        </>
      )}
    </a>
  );
}
