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
  { id: "A-01", cultura: "Soja", area: 82.4, v1: 48, v2: 60, ctc: 65, ca: 19, mg: 9.4, points: "26,31 192,26 186,221 32,220", label: [109, 124] },
  { id: "A-02", cultura: "Milho", area: 64.0, v1: 35, v2: 70, ctc: 80, ca: 17, mg: 8.8, points: "205,25 323,32 328,221 198,220", label: [263, 125] },
  { id: "B-01", cultura: "Soja", area: 120.5, v1: 72, v2: 60, ctc: 60, ca: 27, mg: 12.8, points: "333,30 577,29 571,222 339,217", label: [455, 125] },
  { id: "B-02", cultura: "Trigo", area: 47.3, v1: 41, v2: 60, ctc: 70, ca: 17.5, mg: 8.7, points: "27,235 207,230 201,334 33,333", label: [117, 283] },
  { id: "C-01", cultura: "Algodão", area: 95.1, v1: 52, v2: 70, ctc: 65, ca: 20.5, mg: 10.3, points: "222,229 569,236 574,334 215,333", label: [395, 283] },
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
