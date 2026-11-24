// Declaração da dor: título gigante e dois parágrafos. Sem momento de movimento
// por enquanto (ver sugestões ao time); a seção é estática.
export function Dor() {
  return (
    <section className="section" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap">
        <h2 className="dor__type">Uma planilha, uma pessoa.</h2>
        <p className="dor__sub">
          O laudo chega do laboratório e a recomendação sai de uma planilha que só uma pessoa
          entende. Quando essa pessoa sai da empresa, o conhecimento sai junto.
        </p>
        <p className="dor__sub" style={{ marginTop: "var(--s-4)" }}>
          Todo planejamento de safra passa pelo mesmo caminho: copiar o laudo, recalcular a dose
          talhão a talhão, cruzar com o preço do adubo e montar a lista de compra.
        </p>
      </div>
    </section>
  );
}
