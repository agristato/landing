// Declaração da dor. Momento 1 (word-highlight) aplicado só ao título: as palavras
// passam de cinza a tinta, uma a uma, e as duas palavras-problema acendem em
// vermelho (tom de erro da marca). O resto do desenho não muda. Sem script, no
// celular e em reduced-motion o título aparece inteiro, com o vermelho fixo.
export function Dor() {
  return (
    <section className="section dor" data-moment="word-highlight" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap">
        <h2 className="dor__type">
          Uma <strong>planilha</strong>, uma <strong>pessoa</strong>.
        </h2>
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
