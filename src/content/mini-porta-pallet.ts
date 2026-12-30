/** Textos da página Mini Porta Pallet. */
import type { Item } from "@/components/layout/section";
import type { Question } from "@/components/sections/faq";
import type { GalleryItem } from "@/components/sections/gallery";

export const seo = {
  title: "Mini Porta Pallet em Goiânia e região | Meta Porta Pallet",
  description:
    "Mini porta pallet novo, direto da fábrica, para organizar seu estoque em Goiânia e região. De 1 a 3 m de altura, com forração em madeira ou metal.",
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
  ["Altura", "1 a 3 m", "2 a 12 m"],
  ["Uso comum", "Lojas, oficinas, separação", "Galpões e centrais"],
];

export const gallery: GalleryItem[] = [
  { photo: "mini-porta-pallet-corredor", alt: "Corredor com estruturas dos dois lados" },
  { photo: "mini-porta-pallet-loja-tintas", alt: "Mini porta pallet em loja de tintas" },
  { photo: "mini-porta-pallet-cinza", alt: "Mini porta pallet com acabamento cinza" },
  { photo: "mini-porta-pallet-planos-brancos", alt: "Mini porta pallet com planos brancos" },
  { photo: "mini-porta-pallet-ferragens", alt: "Mini porta pallet em loja de ferragens" },
  { photo: "mini-porta-pallet-varios-niveis", alt: "Vários níveis em pé-direito baixo" },
  { photo: "mini-porta-pallet-loja", alt: "Mini porta pallet com prateleiras de loja" },
  { photo: "mini-porta-pallet-exposicao", alt: "Estoque em cima e exposição embaixo" },
];

export const questions: Question[] = [
  {
    question: "A estrutura é nova ou usada?",
    answer: "Nova. As estruturas vêm direto da fábrica.",
  },
  {
    question: "Quanto custa?",
    answer: "Depende das medidas, da carga por nível e da quantidade de módulos.",
  },
  {
    question: "Quanto peso aguenta?",
    answer:
      "250 kg ou 500 kg por nível, conforme a versão. Informe o peso do que vai guardar para indicarmos a certa.",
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
