// Declaração da dor. Momento 1 (word-highlight): as palavras passam de cinza a
// tinta, uma a uma, conforme a frase cruza o meio da tela. Sem script, no
// celular e em reduced-motion o texto aparece inteiro em tinta.
export function Dor() {
  return (
    <section className="section" data-moment="word-highlight" style={{ "--h": 1 } as React.CSSProperties}>
      <div className="wrap">
        <h2 className="sr-only">Uma planilha, uma pessoa</h2>
        <p className="mo-wh__text">
          O laudo chega do laboratório; a recomendação sai de{" "}
          <strong>uma planilha que só uma pessoa entende</strong>. Quando ela sai da empresa, o
          conhecimento sai junto. Toda safra repete o caminho: copiar o laudo, recalcular cada
          talhão e comprar.
        </p>
      </div>
    </section>
  );
}
