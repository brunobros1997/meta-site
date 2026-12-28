/** Textos da página Projetos. */
import type { Item } from "@/components/layout/section";

export const seo = {
  title: "Projetos de armazenagem por arquiteto | Meta Porta Pallet",
  description:
    "Projeto de armazenagem feito por arquiteto com mais de 10 anos de experiência em verticalização de estoque. O layout é definido antes da estrutura.",
};

export const considerations: Item[] = [
  { title: "O espaço", text: "Área útil, altura livre, pilares, portas, docas e rotas de saída." },
  { title: "A carga", text: "Medidas, peso, variedade de itens e tipo de palete." },
  {
    title: "O fluxo",
    text: "Por onde a mercadoria entra, onde espera, como é separada e por onde sai.",
  },
  { title: "O equipamento", text: "Altura de elevação e espaço de manobra." },
  { title: "O crescimento", text: "O que precisa mudar se o estoque aumentar." },
];

export const steps: Item[] = [
  { title: "Levantamento", text: "Medidas, fotos, planta existente e rotina da operação." },
  { title: "Estudo de layout", text: "Alternativas de disposição, com corredores e posições." },
  { title: "Definição da estrutura", text: "Tipo, níveis e módulos conforme a carga." },
  { title: "Proposta", text: "Escopo, quantitativos e próximas etapas." },
];
