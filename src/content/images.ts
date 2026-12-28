/**
 * Fotos do site. Cada foto tem dois arquivos em `src/assets/images`:
 * `nome.webp` (grande) e `nome-p.webp` (pequena, usada no celular).
 */
const files = import.meta.glob<string>("../assets/images/*.webp", {
  eager: true,
  import: "default",
});

const sizes = {
  "porta-pallet-carregado": { width: 1067, height: 1520, smallWidth: 640 },
  "mezanino-antes": { width: 1200, height: 900, smallWidth: 640 },
  "mezanino-em-porta-pallet": { width: 1200, height: 900, smallWidth: 640 },
  "mini-porta-pallet-caixas": { width: 900, height: 1500, smallWidth: 640 },
  "mini-porta-pallet-cinza": { width: 1150, height: 1300, smallWidth: 640 },
  "mini-porta-pallet-corredor": { width: 900, height: 1250, smallWidth: 640 },
  "mini-porta-pallet-loja": { width: 1200, height: 900, smallWidth: 640 },
  "mini-porta-pallet-montado": { width: 900, height: 1300, smallWidth: 640 },
  "mini-porta-pallet-planos": { width: 900, height: 1300, smallWidth: 640 },
  "porta-pallet-cargas-volumosas": { width: 1000, height: 640, smallWidth: 640 },
  "porta-pallet-corredor": { width: 900, height: 1200, smallWidth: 640 },
  "porta-pallet-galpao-alto": { width: 900, height: 1315, smallWidth: 640 },
  "porta-pallet-montantes": { width: 780, height: 1020, smallWidth: 640 },
  "porta-pallet-pneus": { width: 1200, height: 800, smallWidth: 640 },
  "porta-pallet-protetor": { width: 900, height: 1150, smallWidth: 640 },
  "projeto-galpao-3d-celular": { width: 1200, height: 922, smallWidth: 640 },
  "projeto-galpao-3d": { width: 2560, height: 1440, smallWidth: 1280 },
  "projeto-layout-3d": { width: 1200, height: 912, smallWidth: 640 },
} as const;

export type PhotoName = keyof typeof sizes;

export type Photo = { src: string; srcSet: string; width: number; height: number };

export function getPhoto(name: PhotoName): Photo {
  const src = files[`../assets/images/${name}.webp`];
  const small = files[`../assets/images/${name}-p.webp`];
  if (!src || !small) throw new Error(`Foto não encontrada em src/assets/images: ${name}`);
  const { width, height, smallWidth } = sizes[name];
  const srcSet = width > smallWidth ? `${small} ${smallWidth}w, ${src} ${width}w` : "";
  return { src, srcSet, width, height };
}

export function isPhotoName(name: string): name is PhotoName {
  return name in sizes;
}
