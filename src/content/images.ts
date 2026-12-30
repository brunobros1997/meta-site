/**
 * Fotos do site. Cada foto tem dois arquivos em `src/assets/images`:
 * `nome.webp` (grande) e `nome-p.webp` (pequena, usada no celular).
 */
const files = import.meta.glob<string>("../assets/images/*.webp", {
  eager: true,
  import: "default",
});

const sizes = {
  "aplicacao-distribuidora": { width: 1100, height: 1082, smallWidth: 480 },
  "aplicacao-industria": { width: 900, height: 1050, smallWidth: 480 },
  "aplicacao-logistica": { width: 900, height: 1060, smallWidth: 480 },
  "aplicacao-varejo": { width: 840, height: 1200, smallWidth: 480 },
  "mezanino-antes": { width: 1200, height: 900, smallWidth: 640 },
  "mezanino-em-porta-pallet": { width: 1200, height: 900, smallWidth: 640 },
  "mini-porta-pallet-caixas": { width: 900, height: 1500, smallWidth: 640 },
  "mini-porta-pallet-cinza": { width: 1150, height: 1300, smallWidth: 640 },
  "mini-porta-pallet-corredor": { width: 900, height: 1250, smallWidth: 640 },
  "mini-porta-pallet-exposicao": { width: 900, height: 1350, smallWidth: 480 },
  "mini-porta-pallet-ferragens": { width: 1100, height: 770, smallWidth: 480 },
  "mini-porta-pallet-loja-tintas": { width: 1100, height: 825, smallWidth: 480 },
  "mini-porta-pallet-loja": { width: 1200, height: 900, smallWidth: 640 },
  "mini-porta-pallet-montado": { width: 900, height: 1300, smallWidth: 640 },
  "mini-porta-pallet-planos-brancos": { width: 900, height: 1300, smallWidth: 480 },
  "mini-porta-pallet-planos": { width: 900, height: 1300, smallWidth: 640 },
  "mini-porta-pallet-varios-niveis": { width: 820, height: 1600, smallWidth: 480 },
  "obra-caixas-escada": { width: 900, height: 1400, smallWidth: 480 },
  "obra-corredor-tintas": { width: 1100, height: 1320, smallWidth: 480 },
  "obra-fardos": { width: 800, height: 1220, smallWidth: 480 },
  "obra-galpao-vazio": { width: 900, height: 1190, smallWidth: 480 },
  "obra-loja-montagem": { width: 1100, height: 705, smallWidth: 480 },
  "obra-loja-utensilios": { width: 1002, height: 1500, smallWidth: 480 },
  "obra-mini-cinza": { width: 1100, height: 1499, smallWidth: 480 },
  "obra-porta-pallet-alto": { width: 900, height: 1350, smallWidth: 480 },
  "porta-pallet-bobinas": { width: 580, height: 1160, smallWidth: 480 },
  "porta-pallet-cargas-volumosas": { width: 1000, height: 640, smallWidth: 640 },
  "porta-pallet-carregado": { width: 1067, height: 1520, smallWidth: 640 },
  "porta-pallet-corredor-central": { width: 700, height: 1050, smallWidth: 480 },
  "porta-pallet-corredor": { width: 900, height: 1200, smallWidth: 640 },
  "porta-pallet-galpao-alto": { width: 900, height: 1315, smallWidth: 640 },
  "porta-pallet-longarinas": { width: 1067, height: 1600, smallWidth: 480 },
  "porta-pallet-montantes": { width: 780, height: 1020, smallWidth: 640 },
  "porta-pallet-parede": { width: 840, height: 1080, smallWidth: 480 },
  "porta-pallet-pneus": { width: 1200, height: 800, smallWidth: 640 },
  "porta-pallet-protetor": { width: 900, height: 1150, smallWidth: 640 },
  "projeto-altura": { width: 700, height: 1071, smallWidth: 480 },
  "projeto-corredor": { width: 900, height: 1064, smallWidth: 480 },
  "projeto-desenho-corte": { width: 1200, height: 900, smallWidth: 640 },
  "projeto-piso": { width: 1400, height: 788, smallWidth: 640 },
  "projeto-pontas": { width: 900, height: 1210, smallWidth: 480 },
  "segmento-alimentos": { width: 900, height: 1250, smallWidth: 480 },
  "segmento-atacado": { width: 1100, height: 1146, smallWidth: 480 },
  "segmento-autopecas": { width: 1067, height: 1350, smallWidth: 480 },
  "segmento-logistica": { width: 900, height: 1100, smallWidth: 480 },
  "segmento-metalurgica": { width: 900, height: 1600, smallWidth: 480 },
  "segmento-textil": { width: 1100, height: 980, smallWidth: 480 },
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

/** Recorte deitado da foto de abertura, para o celular não baixar a foto em pé inteira. */
export function getHeroCrop(name: PhotoName) {
  return files[`../assets/images/${name}-abertura.webp`];
}

export function isPhotoName(name: string): name is PhotoName {
  return name in sizes;
}
