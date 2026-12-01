import { ResultTabs } from "@/components/ResultTabs";
import { CostRank, DoseTable, FarmMap, Legend, NutrientBars } from "@/components/product/Product";

const TABS = [
  {
    id: "mapa",
    label: "Mapa",
    sentence: "Cada talhão colorido pela dose de calcário recomendada, direto no mapa da fazenda.",
    panel: (
      <>
        <FarmMap maxHeight={400} />
        <div style={{ paddingTop: 12 }}>
          <Legend />
        </div>
      </>
    ),
  },
  {
    id: "tabela",
    label: "Tabela",
    sentence: "V1%, CTC e dose por talhão, com o total de toneladas para comprar.",
    panel: <DoseTable />,
  },
  {
    id: "nutrientes",
    label: "Nutrientes",
    sentence: "Cálcio e magnésio de cada talhão no laudo, em faixas de baixo a adequado.",
    panel: <NutrientBars />,
  },
  {
    id: "custo",
    label: "Custo",
    sentence: "Fontes de fósforo ordenadas pelo custo por kg de P₂O₅, com os preços da CONAB do seu estado.",
    panel: <CostRank />,
  },
];

export function Resultados() {
  return (
    <section id="resultados" className="section ground-night has-furrow-flip" style={{ "--h": 1 } as React.CSSProperties}>
            <div className="wrap">
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-x-6">
          <h2 className="t-h2 lg:col-span-6" style={{ maxWidth: "28ch" }}>
            Cada talhão com a sua dose, e o custo da safra inteira.
          </h2>
          <div className="conab lg:col-span-6 lg:col-start-7">
            <p className="conab__title">Preços da CONAB, por estado, atualizados automaticamente</p>
            <p className="conab__text hide-sm">
              O Agristato busca sozinho os preços de insumos da CONAB de cada estado e calcula o
              custo da safra com eles. Se você tem uma cotação melhor, é só informar o seu preço.
            </p>
          </div>
        </div>
        <div style={{ marginTop: 32 }}>
          <ResultTabs tabs={TABS} />
        </div>
      </div>
    </section>
  );
}
