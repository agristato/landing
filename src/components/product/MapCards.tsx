// Cartões que flutuam sobre o mapa do hero. A escala é ilustrativa: as cores do
// mapa são uma simulação, não a rampa exata do produto. Para mudar a métrica
// mostrada, edite MAPA_ESCALA.
import type { CSSProperties } from "react";
import { AREA_TOTAL, TALHOES, nc, type Talhao } from "@/content/talhoes";
import { formatNumber } from "@/lib/format";

export const MAPA_ESCALA = { titulo: "Saturação por bases (V%)", min: "30%", max: "72%" };

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function MapSummary() {
  return (
    <div className="map-card map-card--summary hide-sm" style={delay(600)}>
      Safra 26/27 · {TALHOES.length} talhões · <span className="num">{formatNumber(AREA_TOTAL, 1)} ha</span>
    </div>
  );
}

export function MapScale() {
  return (
    <div className="map-card map-card--scale hide-sm" style={delay(800)}>
      <p className="t-label" style={{ color: "#46564e" }}>{MAPA_ESCALA.titulo}</p>
      <div className="map-ramp" aria-hidden />
      <div className="num map-ramp__ends">
        <span>{MAPA_ESCALA.min}</span>
        <span>{MAPA_ESCALA.max}</span>
      </div>
    </div>
  );
}

function Cell({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="map-cell">
      <span className="map-cell__label">{label}</span>
      <span className="num map-cell__value">
        {value}
        {unit && <small>{unit}</small>}
      </span>
    </div>
  );
}

export function TalhaoDataCard({ t }: { t: Talhao }) {
  return (
    <div className="map-card map-card--data hide-sm" style={delay(1000)}>
      <div className="map-card__head">
        <strong>{t.id} · {t.cultura}</strong>
        <span className="num">{formatNumber(t.area, 1)} ha</span>
      </div>
      <div className="map-cells">
        <Cell label="V%" value={formatNumber(t.v1, 0)} />
        <Cell label="pH (CaCl₂)" value={formatNumber(t.ph, 1)} />
        <Cell label="P" value={formatNumber(t.p, 0)} />
        <Cell label="K" value={formatNumber(t.k, 1)} />
        <Cell label="Ca" value={formatNumber(t.ca, 1)} />
        <Cell label="Mg" value={formatNumber(t.mg, 1)} />
        <Cell label="CTC" value={formatNumber(t.ctc, 0)} />
        <Cell label="Calcário" value={formatNumber(nc(t), 2)} unit=" t/ha" />
      </div>
      <p className="map-card__foot">P em mg/dm³; K, Ca, Mg e CTC em mmolc/dm³</p>
    </div>
  );
}
