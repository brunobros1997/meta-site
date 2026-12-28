/** Textos da página Porta Pallet. */
import type { Item } from "@/components/layout/section";
import type { Question } from "@/components/sections/faq";
import type { GalleryItem } from "@/components/sections/gallery";

export const seo = {
  title: "Porta Pallet para galpões | Meta Porta Pallet",
  description:
    "Porta pallet para guardar mais paletes no mesmo piso, com acesso direto a cada um. Inclui opção de mezanino na própria estrutura. Peça um orçamento.",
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

export const applications: Item[] = [
  { title: "Indústrias", text: "Matéria-prima e produto acabado." },
  { title: "Distribuidoras e atacados", text: "Grande volume e reposição frequente." },
  { title: "Operadores logísticos", text: "Cargas de vários clientes, bem identificadas." },
  { title: "Centrais de varejo", text: "Estoque que abastece as lojas." },
];

export const gallery: GalleryItem[] = [
  { photo: "porta-pallet-pneus", caption: "Pneus em paletes, com corredor livre" },
  { photo: "porta-pallet-cargas-volumosas", caption: "Cargas volumosas em vários níveis" },
  { photo: "porta-pallet-protetor", caption: "Protetor de coluna e proteção lateral" },
];

export const questions: Question[] = [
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
