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
  points: string; // polígono no viewBox 600x400
  label: [number, number];
};

export const TALHOES: Talhao[] = [
  { id: "A-01", cultura: "Soja", area: 82.4, v1: 48, v2: 60, ctc: 64, ca: 28, mg: 12, points: "20,24 196,16 220,148 34,170", label: [118, 92] },
  { id: "A-02", cultura: "Milho", area: 64.0, v1: 35, v2: 70, ctc: 81, ca: 18, mg: 8, points: "238,18 408,30 392,156 258,148", label: [326, 92] },
  { id: "B-01", cultura: "Soja", area: 120.5, v1: 72, v2: 60, ctc: 58, ca: 52, mg: 22, points: "424,34 584,58 566,190 408,164", label: [496, 118] },
  { id: "B-02", cultura: "Trigo", area: 47.3, v1: 41, v2: 60, ctc: 70, ca: 22, mg: 9, points: "34,190 246,164 270,340 50,360", label: [152, 268] },
  { id: "C-01", cultura: "Algodão", area: 95.1, v1: 52, v2: 70, ctc: 66, ca: 30, mg: 11, points: "288,174 566,212 544,384 306,342", label: [426, 288] },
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
