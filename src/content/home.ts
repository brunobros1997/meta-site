/**
 * Textos e listas da página inicial.
 * Para editar o conteúdo do site, comece por aqui: os componentes só exibem estes dados.
 */
import {
  Boxes,
  Expand,
  Layers3,
  MessagesSquare,
  PencilRuler,
  Ruler,
  Settings2,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

import heroImage from "@/assets/images/warehouse-hero.jpg";
import mezzanineImage from "@/assets/images/mezzanine-racks.jpg";
import miniRacksImage from "@/assets/images/mini-racks.jpg";
import palletRacksImage from "@/assets/images/pallet-racks.jpg";
import rackDetailImage from "@/assets/images/rack-detail.jpg";
import storageProjectImage from "@/assets/images/storage-project.jpg";

export type NavLink = { href: `#${string}`; label: string };

export const navLinks: NavLink[] = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export const seo = {
  title: "Otimiza Porta Pallet | Porta Pallets, Mezaninos e Projetos de Armazenagem",
  description:
    "Porta pallets, mini porta pallets, mezaninos e projetos de armazenagem para organizar sua operação e aproveitar seu espaço. Solicite uma proposta à Otimiza Porta Pallet.",
  ogTitle: "Otimiza Porta Pallet — Soluções de Armazenagem",
  ogDescription:
    "Estruturas porta pallets, mini porta pallets e projetos planejados para as necessidades da sua operação. Entre em contato e solicite um orçamento.",
  ogImage: heroImage,
};

export const hero = {
  eyebrow: "INTELIGÊNCIA EM ARMAZENAGEM",
  image: {
    src: heroImage,
    alt: "Galpão com estruturas porta pallets, longarinas laranja e mercadorias armazenadas — imagem ilustrativa",
    width: 1920,
    height: 1024,
  },
};

export type Specialty = { icon: LucideIcon; label: string };

export const specialties: Specialty[] = [
  { icon: Layers3, label: "Porta pallets" },
  { icon: Boxes, label: "Mini porta pallets" },
  { icon: Warehouse, label: "Mezaninos" },
  { icon: Ruler, label: "Soluções de armazenagem" },
];

export const specialtiesNote = "ESTRUTURAS QUE ORGANIZAM. SOLUÇÕES QUE OTIMIZAM.";

export type Product = {
  title: string;
  image: string;
  alt: string;
  description: string;
  cta: string;
};

export const products: Product[] = [
  {
    title: "Porta Pallet",
    image: palletRacksImage,
    alt: "Imagem ilustrativa de porta pallets com montantes, longarinas e cargas paletizadas em um galpão",
    description:
      "Soluções de armazenagem vertical para organizar estoques, aproveitar o espaço disponível e facilitar o acesso às mercadorias.",
    cta: "ORÇAR PORTA PALLET",
  },
  {
    title: "Mini Porta Pallet",
    image: miniRacksImage,
    alt: "Imagem ilustrativa de mini porta pallets com caixas e pequenos produtos em prateleiras para acesso manual",
    description:
      "Estruturas para organizar produtos, caixas e mercadorias com acesso prático e melhor aproveitamento do espaço.",
    cta: "ORÇAR MINI PORTA PALLET",
  },
  {
    title: "Mezanino",
    image: mezzanineImage,
    alt: "Imagem ilustrativa de mezanino industrial com estrutura metálica, escada e porta pallets instalados no pavimento inferior",
    description:
      "Estruturas mezanino que multiplicam a área útil do galpão, aproveitando a altura do pé-direito para ampliar o espaço de armazenagem ou de trabalho.",
    cta: "ORÇAR MEZANINO",
  },
  {
    title: "Soluções de Armazenagem",
    image: storageProjectImage,
    alt: "Representação tridimensional ilustrativa de um layout de armazenagem com corredores e estruturas porta pallets",
    description:
      "Projetos de armazenagem planejados conforme o espaço disponível, as características da operação e as necessidades do seu negócio.",
    cta: "SOLICITAR PROJETO",
  },
];

export type Advantage = { icon: LucideIcon; title: string; text: string };

export const advantages: Advantage[] = [
  {
    icon: MessagesSquare,
    title: "Atendimento consultivo",
    text: "Entendemos sua necessidade antes de recomendar uma solução.",
  },
  {
    icon: PencilRuler,
    title: "Orientação técnica",
    text: "Auxiliamos na escolha das estruturas adequadas ao seu projeto.",
  },
  {
    icon: Settings2,
    title: "Soluções personalizadas",
    text: "Consideramos o espaço, as mercadorias e a dinâmica da sua operação.",
  },
  {
    icon: Expand,
    title: "Aproveitamento do espaço",
    text: "Buscamos uma organização de estoque mais eficiente para seu negócio.",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  label: string;
};

export const projectGallery: GalleryItem[] = [
  {
    src: storageProjectImage,
    alt: "Estudo ilustrativo de layout tridimensional de um galpão com corredores de armazenagem",
    width: 1200,
    height: 912,
    caption: "Planejamento do espaço",
    label: "VISUALIZAÇÃO 3D ILUSTRATIVA",
  },
  {
    src: rackDetailImage,
    alt: "Detalhe ilustrativo de montantes metálicos e longarinas de uma estrutura porta pallet",
    width: 700,
    height: 800,
    caption: "Estruturas e detalhes",
    label: "IMAGEM ILUSTRATIVA",
  },
];

export const processSteps: string[] = [
  "Entendimento da necessidade.",
  "Levantamento das informações do espaço e da operação.",
  "Definição da solução e elaboração da proposta.",
  "Alinhamento do fornecimento e das próximas etapas conforme o escopo contratado.",
];
