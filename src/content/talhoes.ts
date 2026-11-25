// Dados de exemplo usados nas molduras do produto. Uma fonte só: o mapa, a
// tabela, o saldo, o custo e a trilha mostram sempre os mesmos números.
// Fórmula: NC (t/ha) = (V2 - V1) × CTC / (10 × PRNT), CTC em mmolc/dm³.

export const PRNT = 90;

export type Talhao = {
  id: string;
  cultura: string;
  area: number; // ha
  v1: number; // %
  v2: number; // %
  ctc: number; // mmolc/dm³
  ca: number;
  mg: number;
  k: number; // mmolc/dm³
  p: number; // mg/dm³
  ph: number; // CaCl₂
  points: string; // polígono no VIEWBOX
  label: [number, number];
};

// Fazenda de demonstração (KML do Google Maps + laudo gerado em demo-assets/).
export const VIEWBOX = "0 0 546 548";
export const VIEWBOX_W = 546;
export const VIEWBOX_H = 548;

export const TALHOES: Talhao[] = [
  { id: "T01", cultura: "Soja", area: 44.0, v1: 48, v2: 60, ctc: 65, ca: 19, mg: 9.4, k: 2.8, p: 13, ph: 5.1, points: "37,188 144,222 202,38 90,14", label: [119, 115] },
  { id: "T02", cultura: "Milho", area: 46.2, v1: 35, v2: 70, ctc: 80, ca: 17, mg: 8.8, k: 2.2, p: 9, ph: 4.7, points: "144,222 251,254 313,60 202,38", label: [228, 144] },
  { id: "T03", cultura: "Soja", area: 48.5, v1: 72, v2: 60, ctc: 60, ca: 27, mg: 12.8, k: 3.4, p: 22, ph: 5.7, points: "251,254 359,289 420,83 313,60", label: [336, 172] },
  { id: "T04", cultura: "Trigo", area: 51.7, v1: 41, v2: 60, ctc: 70, ca: 17.5, mg: 8.7, k: 2.5, p: 11, ph: 4.8, points: "359,289 465,323 532,107 420,83", label: [445, 200] },
  { id: "T05", cultura: "Algodão", area: 51.8, v1: 52, v2: 70, ctc: 65, ca: 20.5, mg: 10.3, k: 3, p: 15, ph: 5.1, points: "402,534 465,323 359,289 293,503", label: [380, 413] },
  { id: "T06", cultura: "Soja", area: 53.5, v1: 58, v2: 60, ctc: 75, ca: 27, mg: 13.4, k: 3.1, p: 18, ph: 5.4, points: "293,503 359,289 251,254 183,469", label: [271, 379] },
  { id: "T07", cultura: "Milho", area: 52.2, v1: 30, v2: 70, ctc: 85, ca: 15.5, mg: 8.1, k: 1.9, p: 7, ph: 4.3, points: "144,222 76,434 183,469 251,254", label: [164, 345] },
  { id: "T08", cultura: "Soja", area: 32.5, v1: 66, v2: 60, ctc: 70, ca: 28.5, mg: 14.1, k: 3.6, p: 20, ph: 5.5, points: "37,188 14,261 48,323 76,434 144,222", label: [92, 300] },
];

export function nc(t: Pick<Talhao, "v1" | "v2" | "ctc">, prnt = PRNT): number {
  return Math.max(0, ((t.v2 - t.v1) * t.ctc) / (10 * prnt));
}

export type Faixa = "sem" | "moderada" | "alta";
export function faixa(dose: number): Faixa {
  if (dose <= 0) return "sem";
  return dose <= 1.5 ? "moderada" : "alta";
}

export const FAIXA_COR: Record<Faixa, string> = {
  sem: "#39833c",
  moderada: "#f2c14e",
  alta: "#f2994a",
};
export const FAIXA_TEXTO: Record<Faixa, string> = {
  sem: "Sem calagem",
  moderada: "Até 1,5 t/ha",
  alta: "Acima de 1,5 t/ha",
};

export const AREA_TOTAL = TALHOES.reduce((s, t) => s + t.area, 0);

// Preços informados pelo usuário (R$/t) para a lista de compra de exemplo.
export const PRECO_CALCARIO = 190;
export const TOTAL_CALCARIO = TALHOES.reduce((s, t) => s + nc(t) * t.area, 0);
