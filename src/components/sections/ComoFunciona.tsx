import { MapPanel, PurchasePanel, UploadPanel } from "@/components/product/Product";

const STEPS = [
  {
    title: "Envie o laudo e o mapa",
    text: "O arquivo do laboratório (CSV ou XLSX) e o KML dos talhões. Se o formato for diferente, a gente ajusta.",
    visual: <UploadPanel />,
  },
  {
    title: "Revise a recomendação",
    text: "Dose de calcário e de adubo por talhão, para cada cultura da rotação, no mapa da fazenda.",
    visual: <MapPanel />,
  },
  {
    title: "Aprove e compre",
    text: "Lista de compra com quantidade e custo, pronta para levar à reunião.",
    visual: <PurchasePanel />,
  },
];

// Momento 2 (pinned-chapters): a seção fica fixa por uma tela de rolagem
// enquanto os passos abrem um a um. Abaixo de 1024 px, em reduced-motion e sem
// script, cada passo aparece inteiro com o seu visual.
export function ComoFunciona() {
  return (
    <section id="como-funciona" className="section" data-moment="pinned-chapters" style={{ "--h": 2 } as React.CSSProperties}>
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 className="t-h2">Do laudo à lista de compra, em três passos</h2>
          <ol className="mo-pc__steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {STEPS.map((s) => (
              <li key={s.title} className="mo-pc__step">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <figure className="mo-pc__visual mo-pc__visual--lit">{s.visual}</figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}
