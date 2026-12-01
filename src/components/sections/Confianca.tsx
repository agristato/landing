import { Trail } from "@/components/product/Product";
import { conferencia } from "@/content/site";
import { formatNumber } from "@/lib/format";

// Com dados reais e autorizados (content/site.ts → conferencia), mostra a
// tabela planilha × Agristato. Sem eles, mostra a trilha do cálculo, que
// afirma só o que o produto já exibe.
export function Confianca() {
  const temConferencia = conferencia !== null;
  return (
    <section id="confianca" className="section ground-surface" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="grid content-start gap-5 lg:col-span-5">
          <h2 className="t-h2">
            {temConferencia ? "Os números batem com a planilha do agrônomo." : "Cada dose mostra de onde vem."}
          </h2>
          <p className="t-lead hide-sm">
            {temConferencia
              ? "A calagem foi conferida contra uma planilha real de planejamento, talhão a talhão."
              : "Cada termo da fórmula aparece com o valor usado e a origem dele, sem caixa-preta. O agrônomo revisa antes de aprovar."}
          </p>
          <p className="t-small">Metodologia: Boletim IAC 100 (2022).</p>
        </div>

        <div data-ui className="frame-app frame-pad lg:col-span-6 lg:col-start-7" style={{ padding: 40 }}>
          {conferencia ? (
            <table className="num" style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <caption className="sr-only">Conferência entre a planilha e o Agristato</caption>
              <thead>
                <tr style={{ textAlign: "right", color: "var(--muted)", fontSize: 13 }}>
                  <th scope="col" style={{ textAlign: "left", padding: 8, fontWeight: 500 }}>Talhão</th>
                  <th scope="col" style={{ padding: 8, fontWeight: 500 }}>Planilha (t/ha)</th>
                  <th scope="col" style={{ padding: 8, fontWeight: 500 }}>Agristato (t/ha)</th>
                  <th scope="col" style={{ padding: 8, fontWeight: 500 }}>Diferença</th>
                </tr>
              </thead>
              <tbody>
                {conferencia.rows.map((r) => (
                  <tr key={r.talhao} style={{ borderTop: "1px solid var(--line)", textAlign: "right" }}>
                    <th scope="row" style={{ textAlign: "left", padding: 12, fontWeight: 500 }}>{r.talhao}</th>
                    <td style={{ padding: 12 }}>{formatNumber(r.planilha, 2)}</td>
                    <td style={{ padding: 12 }}>{formatNumber(r.agristato, 2)}</td>
                    <td style={{ padding: 12, fontWeight: 600, color: "var(--accent)" }}>
                      {formatNumber(r.agristato - r.planilha, 2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Trail />
          )}
        </div>
      </div>
    </section>
  );
}
