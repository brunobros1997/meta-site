import type { PhotoName } from "./images";

/** Segmentos atendidos, exibidos na página inicial. Os que têm foto viram cartões. */
export type Segment = {
  name: string;
  challenge: string;
  priority: string;
  start: string;
  photo?: PhotoName;
};

export const segments: Segment[] = [
  {
    name: "Operações logísticas",
    photo: "segmento-logistica",
    challenge: "Cargas de vários clientes, com giros diferentes no mesmo galpão.",
    priority: "Endereçamento por cliente e corredores compatíveis com o equipamento.",
    start: "Porta Pallet e mezanino",
  },
  {
    name: "Atacado e distribuição",
    photo: "segmento-atacado",
    challenge: "Palete fechado na reserva e caixa avulsa na separação.",
    priority: "Reserva e separação próximas, para encurtar o caminho de quem repõe.",
    start: "Porta Pallet e Mini Porta Pallet",
  },
  {
    name: "Autopeças",
    photo: "segmento-autopecas",
    challenge: "Muitos códigos, peças pequenas e consulta o dia todo.",
    priority: "Itens de maior saída na altura das mãos e endereço por posição.",
    start: "Mini Porta Pallet",
  },
  {
    name: "Têxtil e confecção",
    photo: "segmento-textil",
    challenge: "Volumes leves, com muita variação de cor e tamanho.",
    priority: "Níveis na medida da caixa, para não desperdiçar altura.",
    start: "Mini Porta Pallet ou porta pallet com mezanino",
  },
  {
    name: "Indústria metalúrgica",
    photo: "segmento-metalurgica",
    challenge: "Cargas pesadas e concentradas em pouca área.",
    priority: "Peso por nível e resistência do piso avaliados desde o início.",
    start: "Porta Pallet",
  },
  {
    name: "Alimentos e bebidas",
    photo: "segmento-alimentos",
    challenge: "Prazo de validade e reposição frequente.",
    priority: "Ordem de saída por validade e acesso para limpeza.",
    start: "Porta Pallet",
  },
  {
    name: "Frigoríficos",
    challenge: "Área refrigerada, em que cada metro custa mais.",
    priority: "Aproveitamento do volume e materiais adequados à baixa temperatura.",
    start: "Projeto de armazenagem",
  },
  {
    name: "Farmacêutico e saúde",
    challenge: "Controle de lote, validade e áreas separadas.",
    priority: "Segregação de itens e identificação clara das posições.",
    start: "Porta Pallet e Mini Porta Pallet",
  },
  {
    name: "Órgãos públicos",
    challenge: "Almoxarifados e arquivos, com compra por processo formal.",
    priority: "Especificação e quantitativos claros para o processo.",
    start: "Mini Porta Pallet e projeto",
  },
];
