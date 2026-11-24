// Molduras do produto em HTML/SVG vivo. Sem estado: servem de visual de seção
// e das abas de Resultados. Todos os números vêm de content/talhoes.ts.
import { formatNumber } from "@/lib/format";
import {
  AREA_TOTAL,
  VIEWBOX,
  FAIXA_COR,
  FAIXA_TEXTO,
  PRECO_CALCARIO,
  PRNT,
  TALHOES,
  TOTAL_CALCARIO,
  faixa,
  nc,
  type Faixa,
  type Talhao,
} from "@/content/talhoes";

export function Legend({ onDark = false }: { onDark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]" style={{ color: onDark ? "#a9c0b0" : "var(--muted)" }}>
      {(Object.keys(FAIXA_TEXTO) as Faixa[]).map((f) => (
        <li key={f} className="flex items-center gap-2">
          <span className="dot" style={{ background: FAIXA_COR[f] }} aria-hidden />
          {FAIXA_TEXTO[f]}
        </li>
      ))}
    </ul>
  );
}

export function FarmMap({ selected, className = "", maxHeight }: { selected?: string; className?: string; maxHeight?: number }) {
  return (
    <svg
      viewBox={VIEWBOX}
      role="img"
      aria-label="Mapa de talhões coloridos pela dose de calcário recomendada"
      className={className}
      style={{ display: "block", width: "100%", height: "auto", maxHeight }}
    >
      <rect width="100%" height="100%" fill="#eef4f0" />
      {TALHOES.map((t) => {
        const dose = nc(t);
        const f = faixa(dose);
        const on = selected === t.id;
        return (
          <g key={t.id}>
            <polygon
              points={t.points}
              fill={FAIXA_COR[f]}
              stroke={on ? "#0f1a14" : "#ffffff"}
              strokeWidth={on ? 4 : 3}
              strokeLinejoin="round"
            />
            <text
              x={t.label[0]}
              y={t.label[1] - 4}
              textAnchor="middle"
              fontSize="26"
              fontWeight="600"
              fill={f === "sem" ? "#fff" : "#0f1a14"}
              fontFamily="var(--font-geist-sans), sans-serif"
            >
              {t.id}
            </text>
            <text
              className="map-dose"
              x={t.label[0]}
              y={t.label[1] + 24}
              textAnchor="middle"
              fontSize="19"
              fill={f === "sem" ? "#fff" : "#0f1a14"}
              fontFamily="var(--font-geist-mono), monospace"
            >
              {dose > 0 ? `${formatNumber(dose, 2)} t/ha` : "sem cal."}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ResultCard({ t }: { t: Talhao }) {
  const dose = nc(t);
  return (
    <div className="loop-card card" style={{ padding: 16, fontSize: 14 }}>
      <div className="loop-row t-label" style={{ marginBottom: 8 }}>
        {t.id} · {t.cultura}
      </div>
      <div className="loop-row num" style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
        <span>V2% desejado</span>
        <span>{t.v2}%</span>
      </div>
      <div className="loop-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 6 }}>
        <span style={{ fontWeight: 500 }}>Calcário</span>
        <span className="num" style={{ fontSize: 22, fontWeight: 600, color: "var(--accent)" }}>
          {formatNumber(dose, 2)} <span style={{ fontSize: 14, fontWeight: 400 }}>t/ha</span>
        </span>
      </div>
    </div>
  );
}

export function ResultStrip({ t }: { t: Talhao }) {
  const dose = nc(t);
  return (
    <div className="loop-card hide-sm" style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, padding: "14px 16px", borderTop: "1px solid var(--line)", fontSize: 14 }}>
      <span className="loop-row t-label">{t.id} · {t.cultura}</span>
      <span className="loop-row num" style={{ color: "var(--ink-2)" }}>V2% desejado {t.v2}%</span>
      <span className="loop-row" style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ fontWeight: 500 }}>Calcário</span>
        <span className="num" style={{ fontSize: 20, fontWeight: 600, color: "var(--accent)" }}>
          {formatNumber(dose, 2)} <span style={{ fontSize: 14, fontWeight: 400 }}>t/ha</span>
        </span>
      </span>
    </div>
  );
}

export function DoseTable({ onDark = false }: { onDark?: boolean }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="num" style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14 }}>
        <caption className="sr-only">Dose de calcário por talhão</caption>
        <thead>
          <tr style={{ textAlign: "right", color: "var(--muted)", fontSize: 13 }}>
            <th scope="col" style={{ textAlign: "left", padding: "8px 8px", fontWeight: 500 }}>Talhão</th>
            <th scope="col" style={{ padding: "8px 8px", fontWeight: 500 }}>Área (ha)</th>
            <th scope="col" style={{ padding: "8px 8px", fontWeight: 500 }}>V1%</th>
            <th scope="col" style={{ padding: "8px 8px", fontWeight: 500 }}>CTC</th>
            <th scope="col" style={{ padding: "8px 8px", fontWeight: 500 }}>Dose (t/ha)</th>
            <th scope="col" style={{ padding: "8px 8px", fontWeight: 500 }}>Total (t)</th>
          </tr>
        </thead>
        <tbody>
          {TALHOES.map((t) => {
            const dose = nc(t);
            return (
              <tr key={t.id} style={{ borderTop: "1px solid var(--line)", textAlign: "right" }}>
                <th scope="row" style={{ textAlign: "left", padding: "12px 8px", fontWeight: 500 }}>
                  <span className="dot" style={{ display: "inline-block", marginRight: 8, background: FAIXA_COR[faixa(dose)] }} aria-hidden />
                  {t.id} <span style={{ color: onDark ? "#a9c0b0" : "var(--muted)", fontWeight: 400 }}>{t.cultura}</span>
                </th>
                <td style={{ padding: "12px 8px" }}>{formatNumber(t.area, 1)}</td>
                <td style={{ padding: "12px 8px" }}>{t.v1}</td>
                <td style={{ padding: "12px 8px" }}>{t.ctc}</td>
                <td style={{ padding: "12px 8px", fontWeight: 600 }}>{formatNumber(dose, 2)}</td>
                <td style={{ padding: "12px 8px" }}>{formatNumber(dose * t.area, 1)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div style={{ height: 8, borderRadius: 999, background: "rgba(15,26,20,0.10)", overflow: "hidden" }}>
      <div style={{ width: `${Math.min(100, (value / max) * 100)}%`, height: "100%", background: color, borderRadius: 999 }} />
    </div>
  );
}

export function NutrientBars() {
  const st = (v: number, ok: number, mid: number) => (v >= ok ? "#1f8a4c" : v >= mid ? "#f2c14e" : "#b41c2b");
  return (
    <div style={{ display: "grid", gap: 14 }}>
      {TALHOES.map((t) => (
        <div key={t.id} style={{ display: "grid", gridTemplateColumns: "56px 1fr 1fr", gap: 16, alignItems: "center" }}>
          <span className="num" style={{ fontWeight: 600 }}>{t.id}</span>
          <div>
            <div className="num t-label" style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span>Ca</span><span>{formatNumber(t.ca, 1)} mmolc/dm³</span>
            </div>
            <Bar value={t.ca} max={40} color={st(t.ca, 20, 14)} />
          </div>
          <div>
            <div className="num t-label" style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span>Mg</span><span>{formatNumber(t.mg, 1)} mmolc/dm³</span>
            </div>
            <Bar value={t.mg} max={20} color={st(t.mg, 9, 6)} />
          </div>
        </div>
      ))}
    </div>
  );
}

const FONTES_P = [
  { nome: "MAP", teor: 52, preco: 5100 },
  { nome: "Superfosfato triplo", teor: 46, preco: 4700 },
  { nome: "Superfosfato simples", teor: 18, preco: 2700 },
]
  .map((f) => ({ ...f, porKg: f.preco / (f.teor * 10) }))
  .sort((a, b) => a.porKg - b.porKg);

export function CostRank() {
  const max = FONTES_P[FONTES_P.length - 1].porKg;
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <p className="t-label">Custo por kg de P₂O₅, com os preços que você informa</p>
      {FONTES_P.map((f, i) => (
        <div key={f.nome} style={{ display: "grid", gridTemplateColumns: "28px 1fr auto", gap: 12, alignItems: "center" }}>
          <span className="num" style={{ fontWeight: 600, color: i === 0 ? "var(--accent)" : "var(--muted)" }}>{i + 1}º</span>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 15 }}>
              <span>{f.nome} <span className="t-small">({f.teor}% P₂O₅)</span></span>
            </div>
            <Bar value={f.porKg} max={max} color={i === 0 ? "#1f8a4c" : "#8fa89a"} />
          </div>
          <span className="num" style={{ fontWeight: 600 }}>R$ {formatNumber(f.porKg, 2)}</span>
        </div>
      ))}
    </div>
  );
}

export function Trail({ t = TALHOES[0] }: { t?: Talhao }) {
  const dif = t.v2 - t.v1;
  const rows: [string, string, string][] = [
    ["V2% desejado", `${t.v2} %`, "Definido por cultura"],
    ["V1% do laudo", `${t.v1} %`, "Laudo do laboratório"],
    ["Diferença", `${dif} pontos`, `${t.v2} − ${t.v1}`],
    ["CTC", `${t.ctc} mmolc/dm³`, "Laudo do laboratório"],
    ["PRNT do calcário", `${PRNT} %`, "Informado por você"],
  ];
  const row = { display: "grid", gridTemplateColumns: "1.2fr 1fr 1.2fr", gap: 12, alignItems: "baseline" } as const;
  return (
    <div style={{ fontSize: 18 }}>
      <p className="t-label" style={{ marginBottom: 16 }}>
        {t.id} · {t.cultura} · necessidade de calagem
      </p>
      {rows.map(([termo, valor, origem]) => (
        <div key={termo} className="trail-row" style={{ ...row, padding: "20px 0", borderTop: "1px solid var(--line)" }}>
          <span>{termo}</span>
          <span className="num" style={{ fontWeight: 600 }}>{valor}</span>
          <span className="t-small num">{origem}</span>
        </div>
      ))}
      <div style={{ ...row, padding: "24px 0 0", borderTop: "2px solid var(--ink)" }}>
        <span style={{ fontWeight: 600 }}>Dose de calcário</span>
        <span className="num" style={{ fontWeight: 700, fontSize: 22, color: "var(--accent)" }}>{formatNumber(nc(t), 2)} t/ha</span>
        <span className="t-small num">{dif} × {t.ctc} ÷ (10 × {PRNT})</span>
      </div>
    </div>
  );
}

export function UploadPanel() {
  const files = [
    { nome: "laudo-safra.xlsx", info: `${TALHOES.length} talhões lidos`, ext: "XLSX" },
    { nome: "talhoes.kml", info: `${formatNumber(AREA_TOTAL, 1)} ha mapeados`, ext: "KML" },
  ];
  return (
    <div data-ui className="frame-app" style={{ width: "100%" }}>
      <div data-ui className="frame-app__bar"><span>Importar</span><span className="chip">Aceita CSV, XLSX e KML</span></div>
      <div style={{ padding: 20, display: "grid", gap: 12 }}>
        {files.map((f) => (
          <div key={f.nome} className="card" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", boxShadow: "none" }}>
            <span className="num" style={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: 10, background: "#e6f1e8", color: "#1a3320", fontSize: 13, fontWeight: 700 }}>
              {f.ext}
            </span>
            <span style={{ display: "grid" }}>
              <span style={{ fontWeight: 500 }}>{f.nome}</span>
              <span className="t-small">{f.info}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MapPanel() {
  const sel = TALHOES[6];
  return (
    <div data-ui className="frame-app" style={{ width: "100%" }}>
      <div data-ui className="frame-app__bar"><span>Mapa da fazenda</span><span className="num">{formatNumber(AREA_TOTAL, 1)} ha</span></div>
      <FarmMap selected={sel.id} maxHeight={260} />
      <div style={{ padding: "12px 16px" }}><Legend /></div>
    </div>
  );
}

export function PurchasePanel() {
  const itens = [
    { nome: "Calcário dolomítico", qtd: TOTAL_CALCARIO, un: "t", preco: PRECO_CALCARIO },
  ];
  const total = itens.reduce((s, i) => s + i.qtd * i.preco, 0);
  return (
    <div data-ui className="frame-app" style={{ width: "100%" }}>
      <div data-ui className="frame-app__bar"><span>Lista de compra</span><span className="chip">Preço informado por você</span></div>
      <div style={{ padding: 20, display: "grid", gap: 14 }}>
        {itens.map((i) => (
          <div key={i.nome} className="num" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "baseline" }}>
            <span style={{ fontFamily: "var(--font-text)", fontWeight: 500 }}>{i.nome}</span>
            <span style={{ fontWeight: 600 }}>{formatNumber(i.qtd, 1)} {i.un}</span>
            <span className="t-small" style={{ fontFamily: "var(--font-text)" }}>R$ {formatNumber(i.preco, 2)} por tonelada</span>
            <span className="t-small">R$ {formatNumber(i.qtd * i.preco, 2)}</span>
          </div>
        ))}
        <div className="num" style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid var(--ink)", paddingTop: 12, fontWeight: 700 }}>
          <span style={{ fontFamily: "var(--font-text)" }}>Total da safra</span>
          <span style={{ color: "var(--accent)" }}>R$ {formatNumber(total, 2)}</span>
        </div>
      </div>
    </div>
  );
}
