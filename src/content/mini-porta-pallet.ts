/** Textos da página Mini Porta Pallet. */
import type { Item } from "@/components/layout/section";
import type { Question } from "@/components/sections/faq";
import type { GalleryItem } from "@/components/sections/gallery";

export const seo = {
  title: "Mini Porta Pallet para estoques | Meta Porta Pallet",
  description:
    "Mini porta pallet para caixas, peças e pequenos volumes, com acesso manual e sem empilhadeira. Cada item no seu lugar. Peça um orçamento.",
};

export const audiences: Item[] = [
  { title: "Lojas e autopeças", text: "Reposição rápida a partir do estoque de apoio." },
  { title: "E-commerce", text: "Pedidos separados com os produtos à vista." },
  { title: "Oficinas e almoxarifados", text: "Ferramentas e peças identificadas." },
  { title: "Depósitos e arquivos", text: "Caixas organizadas e fora do chão." },
];

export const benefits: Item[] = [
  { title: "Tudo ao alcance", text: "O item sai direto da prateleira, sem máquina." },
  { title: "Estoque à vista", text: "Fica mais fácil conferir, contar e repor." },
  {
    title: "Cada coisa em um nível",
    text: "Pesados embaixo, itens de maior saída na altura das mãos.",
  },
  {
    title: "Do tamanho do seu espaço",
    text: "Medidas e quantidade definidas conforme o que você guarda.",
  },
];

/** Linhas da tabela: característica, mini porta pallet, porta pallet. */
export const comparison: [string, string, string][] = [
  ["O que guarda", "Caixas, peças, itens avulsos", "Paletes carregados"],
  ["Como acessa", "Com as mãos", "Com empilhadeira"],
  ["Uso comum", "Lojas, oficinas, separação", "Galpões e centrais"],
];

export const gallery: GalleryItem[] = [
  { photo: "mini-porta-pallet-corredor", caption: "Corredor com estruturas dos dois lados" },
  { photo: "mini-porta-pallet-cinza", caption: "Acabamento em cinza" },
  { photo: "mini-porta-pallet-loja", caption: "Combinado com prateleiras de loja" },
];

export const questions: Question[] = [
  {
    question: "Quanto custa?",
    answer: "Depende das medidas, da carga por nível e da quantidade de módulos.",
  },
  {
    question: "Quanto peso aguenta?",
    answer:
      "Depende da estrutura escolhida. Informe o peso aproximado por nível para que isso entre no orçamento.",
  },
  {
    question: "Preciso de empilhadeira?",
    answer: "Não. O acesso é manual, direto na prateleira.",
  },
  {
    question: "Não sei se preciso de mini ou de porta pallet. E agora?",
    answer:
      "Conte o que guarda e como movimenta. Se a mercadoria sai em paletes, o caminho é o porta pallet. Se sai item por item, é o mini.",
  },
];
