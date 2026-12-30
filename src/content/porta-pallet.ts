/** Textos da página Porta Pallet. */
import type { Item } from "@/components/layout/section";
import type { Question } from "@/components/sections/faq";
import type { GalleryItem } from "@/components/sections/gallery";
import type { PhotoName } from "./images";

export const seo = {
  title: "Porta Pallet em Goiânia e região | Meta Porta Pallet",
  description:
    "Porta pallet novo, direto da fábrica, sob medida para o seu galpão em Goiânia e região. De 2 a 12 m de altura, até 3.500 kg por par de longarinas.",
};

export const benefits: Item[] = [
  { title: "Corredor livre", text: "Os paletes saem do chão e a circulação fica desimpedida." },
  {
    title: "Menos carga sobre carga",
    text: "Cada palete apoia na estrutura, e não na mercadoria de baixo.",
  },
  {
    title: "Endereço para cada palete",
    text: "Com posições definidas, fica mais fácil localizar e contar.",
  },
  {
    title: "Estrutura para a sua carga",
    text: "Níveis e módulos definidos conforme peso e medidas.",
  },
];

export const applications: (Item & { photo: PhotoName })[] = [
  {
    photo: "aplicacao-industria",
    title: "Indústrias",
    text: "Matéria-prima e produto acabado.",
  },
  {
    photo: "aplicacao-distribuidora",
    title: "Distribuidoras e atacados",
    text: "Grande volume e reposição frequente.",
  },
  {
    photo: "aplicacao-logistica",
    title: "Operadores logísticos",
    text: "Cargas de vários clientes, bem identificadas.",
  },
  {
    photo: "aplicacao-varejo",
    title: "Centrais de varejo",
    text: "Estoque que abastece as lojas.",
  },
];

export const gallery: GalleryItem[] = [
  { photo: "porta-pallet-pneus", alt: "Pneus em paletes, com corredor livre" },
  { photo: "porta-pallet-cargas-volumosas", alt: "Cargas volumosas em vários níveis" },
  { photo: "porta-pallet-corredor-central", alt: "Corredor central em galpão alto" },
  { photo: "porta-pallet-protetor", alt: "Protetor de coluna e proteção lateral" },
  { photo: "segmento-alimentos", alt: "Sacaria paletizada em porta pallet" },
  { photo: "porta-pallet-bobinas", alt: "Bobinas de cabo em eixo na estrutura" },
  { photo: "porta-pallet-parede", alt: "Fileira de porta pallet encostada na parede" },
  { photo: "porta-pallet-longarinas", alt: "Paletes apoiados nas longarinas" },
];

export const questions: Question[] = [
  {
    question: "A estrutura é nova ou usada?",
    answer: "Nova. As estruturas vêm direto da fábrica.",
  },
  {
    question: "Quanto custa um porta pallet?",
    answer:
      "O valor depende das medidas, da altura, do peso por palete e da quantidade de posições. Por isso cada orçamento é calculado para o projeto.",
  },
  {
    question: "Preciso de empilhadeira?",
    answer:
      "Você precisa de um equipamento que leve o palete até o nível. O modelo também define a largura do corredor.",
  },
  {
    question: "Serve para qualquer piso?",
    answer:
      "O piso precisa suportar a carga da estrutura. Conte como é o seu para que isso seja avaliado.",
  },
  {
    question: "Posso mudar a altura dos níveis depois?",
    answer:
      "Só com avaliação técnica. Mudar a posição das longarinas pode alterar a capacidade da estrutura.",
  },
];
