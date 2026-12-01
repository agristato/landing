import { LaudoCta } from "@/components/LaudoCta";
import { offer } from "@/content/site";

const RECEBE = [
  "A análise da fazenda com os dados de vocês",
  "Relatório por talhão",
  "Uma conversa por semana com o time",
  "Ajustes no produto em dias, não em meses",
];

export function Piloto() {
  const etapas = [
    { quando: "Dia 0", texto: "Você manda o laudo de uma área da última safra, pode ser sem nome." },
    { quando: `Até ${offer.prazoDiasUteis} dias úteis`, texto: "Devolvemos a análise para você comparar com o que foi feito." },
    { quando: "Toda semana", texto: "Uma conversa com o time e os ajustes que o piloto pedir." },
  ];
  return (
    <section id="piloto" className="section" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="grid content-start gap-5 lg:col-span-5">
          <h2 className="t-h2">Teste numa safra real, com a gente do lado.</h2>
          <p className="t-lead">
            Estamos abrindo o Agristato para {offer.vagas} empresas nesta safra. Vocês usam numa
            fazenda, a gente acompanha toda semana e ajusta o que for preciso.
          </p>
          <ul className="rows hide-sm" style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
            {RECEBE.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="t-small">{offer.priceLine}</p>
          <div>
            <LaudoCta location="piloto" />
          </div>
        </div>

        <ol
          data-ui className="card grid gap-0 lg:col-span-6 lg:col-start-7"
          style={{ listStyle: "none", margin: 0, padding: 40 }}
          aria-label="Como o piloto começa"
        >
          {etapas.map((e, i) => (
            <li key={e.quando} className="grid grid-cols-[28px_1fr] gap-4">
              <div className="flex flex-col items-center" aria-hidden>
                <span className="dot" style={{ width: 14, height: 14, background: i === 0 ? "var(--accent-fill)" : "#fff", border: "2px solid var(--accent-fill)" }} />
                {i < etapas.length - 1 && <span style={{ flex: 1, width: 2, background: "var(--line)", minHeight: 40 }} />}
              </div>
              <div style={{ paddingBottom: i < etapas.length - 1 ? 48 : 0 }}>
                <p className="t-label">{e.quando}</p>
                <p style={{ color: "var(--ink)", fontSize: 20, lineHeight: 1.4, maxWidth: "34ch" }}>{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
