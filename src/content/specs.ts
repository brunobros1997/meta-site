/** Medidas de cada produto, informadas pelo Bruno em 29/12/2026. Aparecem no balão da abertura. */
import {
  Layers,
  MoveHorizontal,
  MoveVertical,
  PaintRoller,
  Weight,
  type LucideIcon,
} from "lucide-react";

export type Spec = { icon: LucideIcon; label: string; value: string; note?: string };

export const portaPalletSpecs: Spec[] = [
  { icon: MoveVertical, label: "Altura", value: "2 a 12 metros" },
  {
    icon: Weight,
    label: "Capacidade",
    value: "1.000 a 3.500\u00a0kg",
    note: "por par de longarinas",
  },
  { icon: MoveHorizontal, label: "Profundidade", value: "1 metro" },
  { icon: PaintRoller, label: "Acabamento", value: "Pintura eletrostática" },
];

export const miniPortaPalletSpecs: Spec[] = [
  { icon: MoveVertical, label: "Altura", value: "1 a 3 metros" },
  { icon: Weight, label: "Capacidade", value: "250 ou 500 kg", note: "por nível" },
  { icon: MoveHorizontal, label: "Profundidade", value: "60 ou 80 cm" },
  { icon: Layers, label: "Forração", value: "Madeira ou metal" },
];
