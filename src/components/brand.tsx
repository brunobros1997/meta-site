import logoAsset from "@/assets/otimiza-logo.png.asset.json";

export function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Otimiza Porta Pallet — início">
      <img src={logoAsset.url} alt="Otimiza Porta Pallet" className="brand-logo" width="428" height="132" />
    </a>
  );
}
