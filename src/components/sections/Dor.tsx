// Declaração da dor. Momento 1 (letters-assemble): as letras do título se
// juntam conforme a seção sobe; sem script, no celular e em reduced-motion
// o texto fica como está escrito.
export function Dor() {
  return (
    <section className="section" data-moment="letters-assemble" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap">
        <h2 className="mo-la__type">Uma planilha, uma pessoa.</h2>
        <p className="mo-la__sub">
          O laudo chega do laboratório e a recomendação sai de uma planilha que só uma pessoa
          entende. Quando essa pessoa sai da empresa, o conhecimento sai junto.
        </p>
        <p className="mo-la__sub" style={{ marginTop: "var(--s-4)" }}>
          Todo planejamento de safra passa pelo mesmo caminho: copiar o laudo, recalcular a dose
          talhão a talhão, cruzar com o preço do adubo e montar a lista de compra.
        </p>
      </div>
    </section>
  );
}
