/** Textos da página inicial. */
import type { Item } from "@/components/layout/section";
import type { GalleryItem } from "@/components/sections/gallery";

export const seo = {
  title: "Meta Porta Pallet | Porta pallets, mini porta pallets e mezaninos",
  description:
    "Porta pallets, mini porta pallets, mezaninos e projetos de armazenagem em Goiânia, Aparecida de Goiânia, Senador Canedo, Anápolis e Brasília.",
};

export const advantages: Item[] = [
  {
    title: "Atendimento consultivo",
    text: "Entendemos sua necessidade antes de recomendar uma solução.",
  },
  {
    title: "Orientação técnica",
    text: "Auxiliamos na escolha das estruturas adequadas ao seu projeto.",
  },
  {
    title: "Soluções personalizadas",
    text: "Consideramos o espaço, as mercadorias e a dinâmica da operação.",
  },
  {
    title: "Aproveitamento do espaço",
    text: "Buscamos uma organização de estoque mais eficiente.",
  },
];

/** Faixa de obras. As descrições (`alt`) não aparecem na página. */
export const works: GalleryItem[] = [
  { photo: "obra-porta-pallet-alto", alt: "Porta pallet montado até perto da cobertura" },
  { photo: "obra-caixas-escada", alt: "Mini porta pallet com caixas pretas e escada móvel" },
  { photo: "obra-corredor-tintas", alt: "Corredor com baldes de tinta em porta pallets" },
  { photo: "obra-loja-montagem", alt: "Estruturas de loja em montagem" },
  { photo: "obra-mini-cinza", alt: "Mini porta pallet cinza encostado na parede" },
  { photo: "obra-fardos", alt: "Porta pallet com fardos e caixas" },
  { photo: "obra-loja-utensilios", alt: "Mini porta pallet em loja de utensílios" },
  { photo: "obra-galpao-vazio", alt: "Porta pallets montados em galpão vazio" },
];
